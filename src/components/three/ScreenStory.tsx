import { RoundedBox } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { type RefObject, useMemo, useRef } from "react";
import { Color, type Group, MathUtils, type MeshStandardMaterial } from "three";
import { Block, type Clay, Cursor, Rocket, Stick, useClay } from "./Objects";

const { clamp, damp, lerp, smoothstep } = MathUtils;

/*
 * One app screen that changes with the steps beside it:
 * a design being arranged, then lines of code, then the finished website and phone app.
 */

type Part = {
  color: Clay;
  /** Place and size on the screen. */
  at: [x: number, y: number];
  size: [width: number, height: number];
  /** The same block as a line of code: distance from the left, and length. */
  code: [indent: number, length: number];
};

const PARTS: Part[] = [
  { color: "blue", at: [0, 0.98], size: [3.1, 0.28], code: [0, 1.3] },
  { color: "teal", at: [-0.78, 0.23], size: [1.54, 0.96], code: [0.3, 1.6] },
  { color: "violet", at: [0.8, 0.58], size: [1.4, 0.22], code: [0.6, 1] },
  { color: "blue", at: [0.66, 0.26], size: [1.12, 0.14], code: [0.6, 1.5] },
  { color: "violet", at: [0.45, -0.1], size: [0.7, 0.28], code: [0.9, 0.8] },
  { color: "blue", at: [-1.06, -0.74], size: [0.98, 0.62], code: [0.6, 1.2] },
  { color: "violet", at: [0, -0.74], size: [0.98, 0.62], code: [0.3, 0.9] },
  { color: "teal", at: [1.06, -0.74], size: [0.98, 0.62], code: [0, 0.6] },
];
const HERO = 1; // the block being moved in the design
const BUTTON = 4;

const DEPTH = 0.14;
const FRONT = 0.2; // just above the panel
const LINE = { left: -1.5, top: 0.94, gap: 0.27, height: 0.13 };
const CHANGE = 0.3; // how long a change takes before and after a step, in steps
const STAGGER = 0.3; // how far apart the first and last block change
const TURNS = [-0.42, 0.34, -0.32]; // the angle of the screen in each step
const FITS = 4.6; // the width that has to fit in the scene
const TYPED = 4.5; // seconds at which all code is typed

const CORNERS = [-1, 1].flatMap((x) => [-1, 1].map((y) => [x, y] as const));
const EDGES = [-1, 1];

/** 0 before a change, 1 after it. */
const changed = (position: number, at: number, delay = 0) =>
  smoothstep(position - delay, at - CHANGE, at + CHANGE);

type Props = { playing: boolean; progress: RefObject<number> };

export function ScreenStory({ playing, progress }: Props) {
  const clay = useClay();
  const colors = useMemo(() => ({ light: new Color(clay.mist), dark: new Color(clay.ink) }), [clay]);
  const width = useThree(({ viewport }) => viewport.width);

  const screen = useRef<Group>(null);
  const panel = useRef<MeshStandardMaterial>(null);
  const parts = useRef<(Group | null)[]>([]);
  const selection = useRef<Group>(null);
  const brackets = useRef<Group>(null);
  const phone = useRef<Group>(null);
  const rocket = useRef<Group>(null);
  const position = useRef<number>(undefined);
  const time = useRef(TYPED);

  useFrame((_, frameDelta) => {
    if (!playing) return;
    const delta = Math.min(frameDelta, 0.1);
    time.current += delta;
    const now = time.current;
    const target = progress.current * 3;
    position.current = damp(position.current ?? target, target, 7, delta);
    const at = position.current;

    const coded = changed(at, 1);
    const launched = changed(at, 2);
    const designing = 1 - coded;
    const dragX = Math.sin(now * 1.2) * 0.09 * designing;
    const dragY = Math.sin(now * 1.9) * 0.07 * designing;

    parts.current.forEach((part, index) => {
      if (!part) return;
      const { at: place, size, code } = PARTS[index];
      const delay = (index / (PARTS.length - 1) - 0.5) * STAGGER;
      const toCode = changed(at, 1, delay);
      const toApp = changed(at, 2, delay);
      const asCode = toCode - toApp;
      const flying = Math.sin(Math.PI * toCode) + Math.sin(Math.PI * toApp);

      // The code is typed and deleted line by line.
      const line = (0.5 - 0.5 * Math.cos((now * Math.PI) / TYPED)) * (PARTS.length + 4);
      const length = code[1] * clamp(line - index, 0.12, 1);

      const dragged = index === HERO;
      part.position.set(
        lerp(place[0] + (dragged ? dragX : 0), LINE.left + code[0] + length / 2, asCode),
        lerp(place[1] + (dragged ? dragY : 0), LINE.top - index * LINE.gap, asCode),
        FRONT + (dragged ? 0.12 * designing : 0) + flying * (0.5 + (index % 3) * 0.3),
      );
      const pulse = index === BUTTON ? 1 + Math.sin(now * 3) * 0.06 * launched : 1;
      part.scale.set(
        lerp(pulse, length / size[0], asCode),
        lerp(pulse, LINE.height / size[1], asCode),
        1,
      );
      // A full turn during each change, so every block lands facing forward.
      part.rotation.x = (toCode + toApp) * Math.PI * 2 * (index % 2 ? 1 : -1);
    });

    panel.current?.color.lerpColors(colors.light, colors.dark, coded);

    if (screen.current) {
      const turn = lerp(lerp(TURNS[0], TURNS[1], coded), TURNS[2], launched);
      screen.current.rotation.set(0.14 + Math.sin(now * 0.7) * 0.03, turn + Math.sin(now * 0.9) * 0.08, 0);
      // Steps back at the end, to make room for the phone and the rocket.
      screen.current.position.set(0.14 * launched, Math.sin(now * 1.5) * 0.06, 0);
      screen.current.scale.setScalar(1 - 0.13 * launched);
    }
    if (selection.current) {
      const [x, y] = PARTS[HERO].at;
      selection.current.position.set(x + dragX, y + dragY, FRONT + 0.14);
      show(selection.current, designing);
    }
    if (brackets.current) {
      show(brackets.current, coded - launched);
      brackets.current.rotation.y = Math.sin(now * 1.1) * 0.35;
    }
    if (phone.current) {
      show(phone.current, launched);
      phone.current.position.set(lerp(0.6, 1.62, launched), -0.5 + Math.sin(now * 1.7) * 0.05, lerp(-0.6, 0.75, launched));
    }
    if (rocket.current) {
      show(rocket.current, launched * 0.44);
      rocket.current.position.y = lerp(-1.9, 3.2, clamp((at - 2) / 1, 0, 1) ** 1.4);
    }
  });

  return (
    <group scale={Math.min(1, width / FITS)}>
      <group ref={screen}>
        <Block size={[3.66, 2.66, 0.2]} at={[0, 0, -0.08]} color="blue" radius={0.099} />
        <RoundedBox args={[3.46, 2.46, 0.22]} radius={0.1} smoothness={6} receiveShadow>
          <meshStandardMaterial ref={panel} roughness={0.45} />
        </RoundedBox>

        {PARTS.map(({ color, size }, index) => (
          <group
            key={index}
            ref={(node) => {
              parts.current[index] = node;
            }}
          >
            <Block size={[...size, DEPTH]} color={color} />
          </group>
        ))}

        {/* The frame around the selected block, and the cursor that moves it */}
        <group ref={selection}>
          {EDGES.map((side) => (
            <group key={side}>
              <Block size={[1.74, 0.03, 0.03]} at={[0, side * 0.58, 0]} color="ink" />
              <Block size={[0.03, 1.16, 0.03]} at={[side * 0.87, 0, 0]} color="ink" />
            </group>
          ))}
          {CORNERS.map(([x, y]) => (
            <Block key={`${x}${y}`} size={[0.13, 0.13, 0.08]} at={[x * 0.87, y * 0.58, 0]} color="violet" radius={0.02} />
          ))}
          <group position={[0.84, -0.54, 0.1]} scale={0.44}>
            <Cursor color="ink" />
          </group>
        </group>

        <group position={[1.3, 0.72, 0.75]}>
          <group ref={brackets}>
            <Stick length={0.36} radius={0.085} at={[-0.48, 0.13, 0]} angle={-0.85} color="mist" />
            <Stick length={0.36} radius={0.085} at={[-0.48, -0.13, 0]} angle={0.85} color="mist" />
            <Stick length={0.66} radius={0.085} at={[0, 0, 0]} angle={-0.28} color="violet" />
            <Stick length={0.36} radius={0.085} at={[0.48, 0.13, 0]} angle={0.85} color="mist" />
            <Stick length={0.36} radius={0.085} at={[0.48, -0.13, 0]} angle={-0.85} color="mist" />
          </group>
        </group>

        {/* The same screen as a phone app */}
        <group ref={phone}>
          <Block size={[0.98, 1.9, 0.18]} color="mist" radius={0.089} />
          <Block size={[0.86, 1.78, 0.12]} at={[0, 0, 0.06]} color="ink" radius={0.059} />
          <Block size={[0.7, 0.14, 0.08]} at={[0, 0.72, 0.14]} color="blue" />
          <Block size={[0.7, 0.52, 0.08]} at={[0, 0.32, 0.14]} color="teal" />
          <Block size={[0.7, 0.12, 0.08]} at={[0, -0.06, 0.14]} color="violet" />
          <Block size={[0.32, 0.36, 0.08]} at={[-0.19, -0.36, 0.14]} color="blue" />
          <Block size={[0.32, 0.36, 0.08]} at={[0.19, -0.36, 0.14]} color="violet" />
          <Block size={[0.7, 0.16, 0.08]} at={[0, -0.7, 0.14]} color="teal" />
        </group>

        <group position={[-1.95, 0, 0.9]} rotation={[0, 0, -0.16]}>
          <group ref={rocket}>
            <Rocket />
          </group>
        </group>
      </group>
    </group>
  );
}

/** Grows a group into view, and skips drawing it while it is too small to see. */
function show(group: Group, amount: number) {
  group.visible = amount > 0.01;
  group.scale.setScalar(Math.max(amount, 0.001));
}
