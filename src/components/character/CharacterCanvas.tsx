"use client";

import { type RefObject, useEffect, useRef } from "react";
import { ART } from "@/constants/routes";
import { FRAGMENT_SHADER, VERTEX_SHADER } from "./shader";

const BLINK_EVERY = 4; // seconds
const BLINK_LENGTH = 0.22; // seconds
const MAX_PIXELS = 1400;
const ART_SIZE = 1024; // the shader measures in pixels of the artwork
const TALK_LENGTH = 1.8; // seconds
const REACT_LENGTH = 1.6; // seconds
const BUBBLE_LENGTH = 3; // seconds, long enough to read a line
const FOCUS_LENGTH = 1.4; // seconds until the character types alone again
const KEYBOARD = { top: 915, left: 227, right: 752 };
/** Keys struck by each finger, from left to right as seen on screen. */
const FINGER_KEYS = ["1QAZ", "2WSX", "3EDC", "45RTFGVB", "67YUHJNM", "8IK", "9OL", "0P"];

const UNIFORMS = ["picture", "time", "look", "blink", "joy", "typed", "mouth", "hits", "focus", "ripple", "blueprint", "rise", "glowA", "glowB"] as const;
type Uniforms = Record<(typeof UNIFORMS)[number], WebGLUniformLocation | null>;

async function loadImage(src: string) {
  const image = new Image();
  image.src = src;
  await image.decode();
  return image;
}

/** Whether a point of the artwork is on the person: head, or shoulders widening to the elbows. */
function onPerson(x: number, y: number) {
  const onHead = ((x - 515) / 185) ** 2 + ((y - 250) / 200) ** 2 < 1;
  return onHead || (y > 430 && y < 995 && Math.abs(x - 530) < Math.min(415, 130 + (y - 430) * 0.75));
}

function fingerFor(event: KeyboardEvent) {
  const finger = FINGER_KEYS.findIndex((keys) => keys.includes(event.code.slice(-1)) && /^(Key|Digit)/.test(event.code));
  return finger >= 0 ? finger : event.code.length % FINGER_KEYS.length;
}

function createProgram(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX_SHADER],
    [gl.FRAGMENT_SHADER, FRAGMENT_SHADER],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

function addTexture(gl: WebGL2RenderingContext, image: HTMLImageElement) {
  // Keeps the cut-out edge clean when the picture is scaled
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
}

/** Reads a hex color token as red, green and blue from 0 to 1. */
function readColor(token: string): [number, number, number] {
  const value = Number.parseInt(getComputedStyle(document.documentElement).getPropertyValue(token).trim().slice(1), 16);
  return [((value >> 16) & 255) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255];
}

/** What made the character talk: a hover or tap, the contact button, or blueprint mode. */
export type Talk = "greeting" | "contact" | "blueprint";

type Props = {
  playing: boolean;
  excited: boolean;
  /** Draws the character as lines. */
  blueprint: boolean;
  /** Scroll progress from 0 to 1, which turns the head from side to side. */
  progress: RefObject<number>;
  onReady: () => void;
  onTalk: (about: Talk) => void;
  onQuiet: () => void;
};

/** Draws the animated character. Draws nothing, and never calls onReady, without WebGL 2. */
export function CharacterCanvas({ playing, excited, blueprint, progress, onReady, onTalk, onQuiet }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null);
  // The drawing loop reads the latest values from here, so it never has to restart.
  const input = useRef({ playing, excited, blueprint, onReady, onTalk, onQuiet });
  const resume = useRef<() => void>(() => {});

  useEffect(() => {
    input.current = { playing, excited, blueprint, onReady, onTalk, onQuiet };
    resume.current();
  }, [playing, excited, blueprint, onReady, onTalk, onQuiet]);

  useEffect(() => {
    const element = canvas.current;
    const gl = element?.getContext("webgl2", { antialias: false, premultipliedAlpha: true });
    if (!element || !gl) return;

    let stopped = false;
    let frame = 0;
    let last = 0;
    const pointer = { x: 0, y: 0 };
    const state = { time: 0, typed: 0, x: 0, y: 0, joy: 0, mouth: 0, focus: 0, rise: 0 };
    const ripple = { x: 0, y: 0, age: 1 };
    const hits = new Float32Array(FINGER_KEYS.length);
    // Seconds left of each reaction
    const left = { talk: 0, react: 0, focus: 0, blink: 0, bubble: 0 };
    let talking = false;
    let hovered = false;
    let wasExcited = false;
    let wasBlueprint = false;

    const talk = (about: Talk) => {
      left.talk = TALK_LENGTH;
      left.bubble = BUBBLE_LENGTH;
      talking = true;
      input.current.onTalk(about);
    };
    const strike = (finger: number) => {
      hits[finger] = 1;
      left.focus = FOCUS_LENGTH;
    };
    const toArt = (event: MouseEvent) => {
      const box = element.getBoundingClientRect();
      return {
        x: ((event.clientX - box.left) / box.width) * ART_SIZE,
        y: ((event.clientY - box.top) / box.height) * ART_SIZE,
      };
    };
    const onKey = (event: KeyboardEvent) => {
      if (!input.current.playing || event.ctrlKey || event.metaKey || event.altKey) return;
      strike(fingerFor(event));
    };
    // Touch has no hover, so it only gets the reaction to a tap.
    const onHover = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const { x, y } = toArt(event);
      const inside = input.current.playing && onPerson(x, y);
      if (inside && !hovered) talk("greeting");
      hovered = inside;
      element.style.cursor = inside ? "pointer" : "";
    };
    const onLeave = () => {
      hovered = false;
    };
    const onClick = (event: MouseEvent) => {
      const { x, y } = toArt(event);
      if (!input.current.playing || !onPerson(x, y)) return;
      Object.assign(ripple, { x, y, age: 0 });
      if (y > KEYBOARD.top) {
        const along = (x - KEYBOARD.left) / (KEYBOARD.right - KEYBOARD.left);
        strike(Math.min(hits.length - 1, Math.max(0, Math.floor(along * hits.length))));
        return;
      }
      left.react = REACT_LENGTH;
      talk("greeting");
      left.blink = BLINK_LENGTH;
    };
    window.addEventListener("keydown", onKey);
    element.addEventListener("pointermove", onHover, { passive: true });
    element.addEventListener("pointerleave", onLeave);
    element.addEventListener("click", onClick);

    const onMove = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const resize = new ResizeObserver(([entry]) => {
      const pixels = Math.min(MAX_PIXELS, Math.round(entry.contentRect.width * Math.min(2, window.devicePixelRatio)));
      element.width = element.height = pixels;
      gl.viewport(0, 0, pixels, pixels);
      // Resizing clears the canvas, so draw again even while paused.
      resume.current();
    });

    const start = (uniforms: Uniforms) => {
      const draw = (now: number) => {
        frame = 0;
        // Long gaps, such as after a pause, must not make the character jump.
        const delta = input.current.playing ? Math.min((now - last) / 1000, 0.05) : 0;
        last = now;
        const ease = (from: number, to: number, speed: number) => from + (to - from) * (1 - Math.exp(-speed * delta));

        const turn = Math.sin(progress.current * Math.PI * 2) * 1.2;
        state.time += delta;
        state.typed += delta * (1 + state.joy * 0.6);
        // Looks around a little by itself, which is all that phones get
        state.x = ease(state.x, pointer.x + turn + Math.sin(state.time * 0.5) * 0.25, 6);
        state.y = ease(state.y, pointer.y + Math.sin(state.time * 0.37) * 0.15, 6);

        const { excited, blueprint } = input.current;
        if (blueprint && !wasBlueprint && input.current.playing) talk("blueprint");
        wasBlueprint = blueprint;
        gl.uniform1f(uniforms.blueprint, blueprint ? 1 : 0);
        if (excited && !wasExcited) talk("contact");
        wasExcited = excited;
        for (const name of ["talk", "react", "focus", "blink", "bubble"] as const) {
          left[name] = Math.max(0, left[name] - delta);
        }
        if (talking && !left.bubble && !hovered && !excited) {
          talking = false;
          input.current.onQuiet();
        }
        const happy = excited || hovered || left.react > 0;
        state.joy = ease(state.joy, happy ? 1 : 0, 7);
        state.focus = ease(state.focus, left.focus > 0 ? 1 : 0, 12);
        for (let i = 0; i < hits.length; i++) hits[i] = ease(hits[i], 0, 9);

        state.rise = ease(state.rise, progress.current, 6);
        ripple.age = Math.min(1, ripple.age + delta * 1.1);

        // Two waves of different speeds look like syllables. Afterwards the smile stays open.
        const syllable = Math.abs(Math.sin(state.time * 10) * Math.sin(state.time * 3.7 + 1));
        state.mouth = ease(state.mouth, left.talk > 0 ? 0.2 + syllable * 0.8 : happy ? 0.45 : 0, 18);

        const phase = left.blink
          ? BLINK_LENGTH - left.blink
          : (state.time % BLINK_EVERY) - (BLINK_EVERY - BLINK_LENGTH);
        gl.uniform1f(uniforms.time, state.time);
        gl.uniform1f(uniforms.typed, state.typed);
        gl.uniform2f(uniforms.look, state.x, state.y);
        gl.uniform1f(uniforms.joy, state.joy);
        gl.uniform1f(uniforms.mouth, state.mouth);
        gl.uniform1f(uniforms.focus, state.focus);
        gl.uniform1fv(uniforms.hits, hits);
        gl.uniform1f(uniforms.rise, state.rise);
        gl.uniform3f(uniforms.ripple, ripple.x, ripple.y, ripple.age);
        gl.uniform1f(uniforms.blink, phase > 0 ? Math.sin((phase / BLINK_LENGTH) * Math.PI) : 0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        if (input.current.playing) frame = requestAnimationFrame(draw);
      };
      resume.current = () => {
        if (!frame) frame = requestAnimationFrame(draw);
      };
      resume.current();
    };

    loadImage(ART.developer)
      .then((picture) => {
        const program = createProgram(gl);
        if (stopped || !program) return;
        gl.useProgram(program);
        const uniforms = Object.fromEntries(
          UNIFORMS.map((name) => [name, gl.getUniformLocation(program, name)]),
        ) as Uniforms;

        // One triangle large enough to cover the whole canvas
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        const corner = gl.getAttribLocation(program, "corner");
        gl.enableVertexAttribArray(corner);
        gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

        addTexture(gl, picture);
        gl.uniform1i(uniforms.picture, 0);
        gl.uniform3fv(uniforms.glowA, readColor("--clay-teal"));
        gl.uniform3fv(uniforms.glowB, readColor("--clay-violet"));

        start(uniforms);
        resize.observe(element);
        input.current.onReady();
      })
      // The still image stays in place if the picture cannot be loaded.
      .catch(() => {});

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      resume.current = () => {};
      resize.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("keydown", onKey);
      element.removeEventListener("pointermove", onHover);
      element.removeEventListener("pointerleave", onLeave);
      element.removeEventListener("click", onClick);
    };
  }, [progress]);

  return <canvas ref={canvas} />;
}
