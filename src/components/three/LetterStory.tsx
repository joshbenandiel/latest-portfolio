import { useFrame, useThree } from "@react-three/fiber";
import { type ReactNode, type RefObject, useEffect, useRef } from "react";
import { type Group, MathUtils } from "three";
import { Ball, Block, type Clay, Extruded, polygon, Stick, useClay } from "./Objects";

const { clamp, damp, lerp, smoothstep } = MathUtils;

/*
 * An envelope that follows the contact form: closed at first, then a letter comes out
 * and is written as questions are answered. Opening the email sends it flying.
 */

const TOP = 0.92; // where the flap is hinged
const POCKET = polygon([
  [-1.4, -0.9],
  [1.4, -0.9],
  [1.4, 0.84],
  [0, -0.16],
  [-1.4, 0.84],
]);
const FLAP = polygon([
  [-1.38, 0],
  [1.38, 0],
  [0, -1.16],
]);

/** How far the letter is out, in each step of the form. */
const LIFT = [0, 0.5, 0.8];

type Line = { color: Clay; y: number; width: number; /** The step that writes it. */ step: number };
const LINES: Line[] = [
  { color: "violet", y: 0.54, width: 0.9, step: 1 },
  { color: "blue", y: 0.28, width: 2, step: 1 },
  { color: "blue", y: 0.06, width: 1.8, step: 2 },
];
const LEFT = -1;

const ORBIT = { radius: 2.35, tilt: 0.36, speed: 0.28 };
const FITS = { width: 5.9, height: 4.6 }; // the room the whole scene needs
const FLIGHT = { away: 1.1, gone: 1.6, back: 2.6 }; // seconds after the envelope closes

export type LetterStoryProps = {
  playing: boolean;
  /** The step of the form: one per question, then the finished message. */
  step: number;
  /** Goes up each time the visitor opens the email. */
  sent: number;
  /** From 0 to 1 as the section scrolls into view. */
  progress: RefObject<number>;
  /** Where the mouse is over the section, from -1 to 1. */
  pointer: RefObject<{ x: number; y: number }>;
};

export function LetterStory({ playing, step, sent, progress, pointer }: LetterStoryProps) {
  const clay = useClay();
  const { width, height } = useThree(({ viewport }) => viewport);

  const scene = useRef<Group>(null);
  const envelope = useRef<Group>(null);
  const flap = useRef<Group>(null);
  const seal = useRef<Group>(null);
  const letter = useRef<Group>(null);
  const check = useRef<Group>(null);
  const lines = useRef<(Group | null)[]>([]);
  const satellites = useRef<(Group | null)[]>([]);

  // The current pose. Every value eases toward what the step asks for.
  const pose = useRef({ time: 0, arrived: 0, x: 0, y: 0, open: 0, lift: 0, done: 0, hop: 0, written: LINES.map(() => 0) });
  /** Seconds since take-off. Undefined while at home, negative while still closing. */
  const flight = useRef<number>(undefined);

  useEffect(() => {
    if (sent > 0) flight.current ??= -1;
  }, [sent]);
  useEffect(() => {
    pose.current.hop = 1;
  }, [step]);

  useFrame((_, frameDelta) => {
    if (!playing) return;
    const delta = Math.min(frameDelta, 0.1);
    const now = pose.current;
    now.time += delta;
    now.arrived = damp(now.arrived, progress.current, 5, delta);
    now.x = damp(now.x, pointer.current.x, 4, delta);
    now.y = damp(now.y, pointer.current.y, 4, delta);
    now.hop = damp(now.hop, 0, 4, delta);

    // Open the flap before the letter comes out, and close it after the letter is back in.
    const sending = flight.current !== undefined && flight.current < FLIGHT.gone;
    const shown = sending ? 0 : step;
    now.open = damp(now.open, shown > 0 || now.lift > 0.12 ? 1 : 0, 6, delta);
    now.lift = damp(now.lift, LIFT[shown] * smoothstep(now.open, 0.6, 0.95), sending ? 9 : 5, delta);
    now.done = damp(now.done, shown === LIFT.length - 1 && now.lift > 0.7 ? 1 : 0, 8, delta);

    if (flight.current !== undefined) {
      if (flight.current >= 0) flight.current += delta;
      else if (now.open < 0.03) flight.current = 0;
      if (flight.current > FLIGHT.back) flight.current = undefined;
    }

    if (scene.current) {
      scene.current.rotation.set(0.1 + now.y * 0.14, now.x * 0.3, 0);
      scene.current.position.y = lerp(-1.4, 0, now.arrived);
    }

    if (envelope.current) {
      const trip = flight.current ?? 0;
      // Leans back, then shoots off into the distance. A new one rises in its place.
      const windUp = Math.sin(Math.PI * clamp(trip / 0.45, 0, 1));
      const back = smoothstep(trip, FLIGHT.gone, FLIGHT.back);
      const leaving = trip < FLIGHT.gone;
      const away = leaving ? smoothstep(trip, 0.3, FLIGHT.away) ** 1.6 : 0;
      const size = leaving ? 1 - away ** 4 : back;
      const float = Math.sin(now.time * 1.4) * 0.07;
      const rest = 0.12 - 0.5 * now.lift + float;
      envelope.current.position.set(
        -0.35 * windUp + away * 6,
        rest - 0.25 * windUp + away * 2.6 - (leaving ? 0 : (1 - back) * 1.6),
        away * -26,
      );
      show(envelope.current, size * (1 + now.hop * 0.06));
      envelope.current.rotation.set(
        Math.sin(now.time * 0.8) * 0.05,
        -0.26 + Math.sin(now.time * 0.7) * 0.14 - (1 - now.arrived) * 1.6 + away * 0.9,
        0.05 + windUp * 0.16 - away * 0.7,
      );
    }
    if (flap.current) {
      flap.current.rotation.x = -Math.PI * now.open;
      flap.current.position.z = lerp(0.27, -0.1, now.open);
    }
    if (seal.current) show(seal.current, (1 - smoothstep(now.open, 0, 0.35)) * (1 + Math.sin(now.time * 2.4) * 0.08));
    if (letter.current) letter.current.position.y = -0.06 + now.lift;
    if (check.current) show(check.current, now.done);

    lines.current.forEach((line, index) => {
      if (!line) return;
      const { step: writtenIn, width: full } = LINES[index];
      const before = index === 0 || now.written[index - 1] > 0.8;
      const write = shown >= writtenIn && before && now.lift > LIFT[writtenIn] * 0.7;
      if (write) now.written[index] = Math.min(1, now.written[index] + delta * (1.6 / full));
      else if (shown < writtenIn) now.written[index] = damp(now.written[index], 0, 8, delta);
      const amount = now.written[index];
      line.visible = amount > 0.02;
      line.scale.x = Math.max(amount, 0.001);
    });

    satellites.current.forEach((satellite, index) => {
      if (!satellite) return;
      const turns = (index / satellites.current.length) * Math.PI * 2;
      const angle = turns + now.time * ORBIT.speed + now.arrived * 2 + now.hop * 0.35;
      satellite.position.set(
        Math.cos(angle) * ORBIT.radius,
        Math.sin(now.time * 1.6 + turns) * 0.1,
        Math.sin(angle) * ORBIT.radius,
      );
      // Cancels the tilt of the orbit, so every object stays upright.
      satellite.rotation.set(-ORBIT.tilt, Math.sin(now.time * 0.9 + turns) * 0.45, Math.sin(now.time * 0.7 + turns) * 0.12);
      satellite.scale.setScalar(Math.max(now.arrived, 0.001) * 0.9);
    });
  });

  return (
    <group scale={Math.min(1.15, width / FITS.width, height / FITS.height)}>
      <group ref={scene}>
        <group ref={envelope}>
          <Block size={[2.9, 1.9, 0.12]} at={[0, 0, -0.2]} color="ink" />
          <Block size={[0.1, 1.74, 0.32]} at={[-1.39, -0.06, -0.04]} color="blue" />
          <Block size={[0.1, 1.74, 0.32]} at={[1.39, -0.06, -0.04]} color="blue" />
          <Block size={[2.86, 0.1, 0.32]} at={[0, -0.89, -0.04]} color="blue" />
          <group ref={letter}>
            <Block size={[2.5, 1.6, 0.06]} color="mist" />
            {LINES.map(({ color, y, width: full }, index) => (
              <group
                key={y}
                position={[LEFT, y, 0.04]}
                ref={(node) => {
                  lines.current[index] = node;
                }}
              >
                <Block size={[full, 0.11, 0.06]} at={[full / 2, 0, 0]} color={color} />
              </group>
            ))}
            <group position={[1.16, 0.74, 0.12]}>
              <group ref={check}>
                <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
                  <cylinderGeometry args={[0.34, 0.34, 0.1, 48]} />
                  <meshStandardMaterial color={clay.teal} roughness={0.45} />
                </mesh>
                <Stick length={0.11} radius={0.038} at={[-0.1, -0.04, 0.07]} angle={0.8} color="ink" />
                <Stick length={0.26} radius={0.038} at={[0.05, 0.01, 0.07]} angle={-0.65} color="ink" />
              </group>
            </group>
          </group>
          <group position={[0, 0, 0.1]}>
            <Extruded shape={POCKET} depth={0.04} color="blue" />
          </group>
          <group ref={flap} position={[0, TOP, 0.27]}>
            <Extruded shape={FLAP} depth={0.02} color="violet" />
          </group>
          <group position={[0, -0.2, 0.36]}>
            <group ref={seal}>
              <Ball radius={0.24} at={[0, 0, 0]} color="teal" />
            </group>
          </group>
        </group>

        <group rotation={[ORBIT.tilt, 0, 0]}>
          {/* A little lower than the objects, so it never crosses them */}
          <mesh position={[0, -0.55, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[ORBIT.radius, 0.012, 8, 128]} />
            <meshBasicMaterial color={clay.blue} transparent opacity={0.45} />
          </mesh>
          {SATELLITES.map((model, index) => (
            <group
              key={index}
              ref={(node) => {
                satellites.current[index] = node;
              }}
            >
              {model}
            </group>
          ))}
        </group>
      </group>
    </group>
  );
}

const TAIL = polygon([
  [-0.2, 0],
  [0.08, 0],
  [-0.2, -0.24],
]);

/** A chat bubble, a website and a phone. */
const SATELLITES: ReactNode[] = [
  <group key="chat">
    <Block size={[0.94, 0.62, 0.2]} color="violet" radius={0.099} />
    <group position={[-0.1, -0.26, -0.04]}>
      <Extruded shape={TAIL} depth={0.04} color="violet" />
    </group>
    {[-0.24, 0, 0.24].map((x) => (
      <Ball key={x} radius={0.075} at={[x, 0, 0.1]} color="mist" />
    ))}
  </group>,
  <group key="website">
    <Block size={[1, 0.76, 0.12]} color="mist" />
    <Block size={[0.88, 0.1, 0.06]} at={[0, 0.27, 0.06]} color="ink" radius={0.02} />
    <Block size={[0.38, 0.38, 0.06]} at={[-0.25, -0.06, 0.06]} color="teal" radius={0.03} />
    <Block size={[0.4, 0.1, 0.06]} at={[0.23, 0.08, 0.06]} color="violet" radius={0.02} />
    <Block size={[0.4, 0.1, 0.06]} at={[0.23, -0.1, 0.06]} color="blue" radius={0.02} />
  </group>,
  <group key="phone">
    <Block size={[0.5, 0.94, 0.12]} color="teal" />
    <Block size={[0.4, 0.82, 0.06]} at={[0, 0, 0.05]} color="ink" radius={0.03} />
    <Block size={[0.28, 0.24, 0.05]} at={[0, 0.2, 0.09]} color="violet" radius={0.02} />
    <Block size={[0.28, 0.08, 0.05]} at={[0, -0.04, 0.09]} color="mist" radius={0.02} />
    <Block size={[0.28, 0.08, 0.05]} at={[0, -0.2, 0.09]} color="blue" radius={0.02} />
  </group>,
];

/** Grows a group into view, and skips drawing it while it is too small to see. */
function show(group: Group, amount: number) {
  group.visible = amount > 0.01;
  group.scale.setScalar(Math.max(amount, 0.001));
}
