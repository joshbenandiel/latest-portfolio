import { RoundedBox } from "@react-three/drei";
import { type Group, Shape, SplineCurve, Vector2 } from "three";
import { Moving } from "./Moving";
import { useTokens } from "./Studio";

/* Smooth, clay-like objects built in code. All are about 2 to 3 units wide and centered. */

const CLAY = ["mist", "violet", "blue", "teal", "ink"] as const;
type Clay = (typeof CLAY)[number];
type Triple = [x: number, y: number, z: number];

const useClay = () => useTokens("clay", CLAY);

function Material({ color }: { color: Clay }) {
  return <meshStandardMaterial color={useClay()[color]} roughness={0.45} />;
}

type BlockProps = { size: Triple; at?: Triple; turn?: Triple; color: Clay; radius?: number };

function Block({ size, at, turn, color, radius = 0.06 }: BlockProps) {
  const limit = Math.min(...size) / 2 - 0.001;
  return (
    <RoundedBox args={size} radius={Math.min(radius, limit)} smoothness={6} position={at} rotation={turn} castShadow receiveShadow>
      <Material color={color} />
    </RoundedBox>
  );
}

function Ball({ radius, at, color }: { radius: number; at: Triple; color: Clay }) {
  return (
    <mesh position={at} castShadow receiveShadow>
      <sphereGeometry args={[radius, 32, 32]} />
      <Material color={color} />
    </mesh>
  );
}

type StickProps = { length: number; radius: number; at: Triple; angle: number; color: Clay };

function Stick({ length, radius, at, angle, color }: StickProps) {
  return (
    <mesh position={at} rotation={[0, 0, angle]} castShadow receiveShadow>
      <capsuleGeometry args={[radius, length, 12, 24]} />
      <Material color={color} />
    </mesh>
  );
}

const BEVEL = { bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 6 };

function Extruded({ shape, depth, color }: { shape: Shape; depth: number; color: Clay }) {
  return (
    <mesh castShadow receiveShadow>
      <extrudeGeometry args={[shape, { depth, ...BEVEL }]} />
      <Material color={color} />
    </mesh>
  );
}

function polygon(points: [number, number][]) {
  return new Shape(points.map(([x, y]) => new Vector2(x, y)));
}

const CURSOR = polygon([
  [0, 0],
  [0, -1],
  [0.24, -0.78],
  [0.4, -1.14],
  [0.58, -1.06],
  [0.43, -0.71],
  [0.75, -0.68],
]);

function wander(cursor: Group, time: number) {
  cursor.position.set(Math.sin(time * 1.3) * 0.1, Math.sin(time * 2.6) * 0.05, 0);
}

/** A browser window with a cursor over it. */
export function BrowserWindow() {
  return (
    <group>
      <Block size={[2.7, 1.95, 0.22]} color="mist" radius={0.1} />
      <Block size={[2.7, 0.4, 0.28]} at={[0, 0.78, 0.07]} color="violet" radius={0.1} />
      {(["mist", "teal", "blue"] as const).map((color, i) => (
        <Ball key={color} radius={0.075} at={[-1.1 + i * 0.22, 0.78, 0.23]} color={color} />
      ))}
      <Block size={[1.05, 1.05, 0.16]} at={[-0.65, -0.12, 0.15]} color="blue" />
      <Ball radius={0.24} at={[-0.65, -0.12, 0.2]} color="teal" />
      <Block size={[0.95, 0.16, 0.12]} at={[0.62, 0.28, 0.15]} color="ink" />
      <Block size={[0.95, 0.16, 0.12]} at={[0.62, 0, 0.15]} color="ink" />
      <Block size={[0.55, 0.26, 0.16]} at={[0.42, -0.44, 0.15]} color="violet" radius={0.08} />
      <Moving pose={wander}>
        <group position={[0.75, -0.35, 0.5]} rotation={[0, 0, 0.1]}>
          <Extruded shape={CURSOR} depth={0.14} color="teal" />
        </group>
      </Moving>
    </group>
  );
}

/** A keyboard key with code brackets on it. */
export function CodeKey() {
  return (
    <group>
      <Block size={[2.5, 2.5, 0.75]} color="blue" radius={0.34} />
      <Block size={[2.1, 2.1, 0.2]} at={[0, 0, 0.42]} color="ink" radius={0.098} />
      <Stick length={0.46} radius={0.1} at={[-0.58, 0.17, 0.58]} angle={-0.85} color="mist" />
      <Stick length={0.46} radius={0.1} at={[-0.58, -0.17, 0.58]} angle={0.85} color="mist" />
      <Stick length={0.85} radius={0.1} at={[0, 0, 0.6]} angle={-0.28} color="violet" />
      <Stick length={0.46} radius={0.1} at={[0.58, 0.17, 0.58]} angle={0.85} color="mist" />
      <Stick length={0.46} radius={0.1} at={[0.58, -0.17, 0.58]} angle={-0.85} color="mist" />
    </group>
  );
}

/** A smooth outline through [radius, height] points, for spinning into a solid. */
function profile(points: [number, number][]) {
  return new SplineCurve(points.map(([x, y]) => new Vector2(x, y))).getPoints(40);
}

const ROCKET_BODY = profile([
  [0.36, -0.95],
  [0.5, -0.55],
  [0.56, -0.1],
  [0.52, 0.35],
  [0.4, 0.75],
]);
const ROCKET_NOSE = profile([
  [0.41, 0.73],
  [0.3, 1],
  [0.16, 1.22],
  [0, 1.3],
]);
const ROCKET_FIN = polygon([
  [0, 0.4],
  [0.5, -0.1],
  [0.52, -0.55],
  [0, -0.25],
]);

function flicker(flame: Group, time: number) {
  flame.scale.y = 1 + Math.sin(time * 8) * 0.12;
}

export function Rocket() {
  return (
    <group>
      <mesh castShadow receiveShadow>
        <latheGeometry args={[ROCKET_BODY, 48]} />
        <Material color="mist" />
      </mesh>
      <mesh castShadow>
        <latheGeometry args={[ROCKET_NOSE, 48]} />
        <Material color="violet" />
      </mesh>
      <mesh position={[0, 0.2, 0.5]} rotation={[-0.08, 0, 0]} castShadow>
        <torusGeometry args={[0.23, 0.07, 16, 40]} />
        <Material color="ink" />
      </mesh>
      <mesh position={[0, 0.2, 0.5]} rotation={[-0.08, 0, 0]} scale={[1, 1, 0.35]}>
        <sphereGeometry args={[0.22, 32, 32]} />
        <Material color="blue" />
      </mesh>
      {[0, 1, 2].map((i) => (
        <group key={i} rotation={[0, (i * Math.PI * 2) / 3 + 0.5, 0]}>
          <group position={[0.42, -0.55, -0.05]}>
            <Extruded shape={ROCKET_FIN} depth={0.1} color="violet" />
          </group>
        </group>
      ))}
      <group position={[0, -0.95, 0]}>
        <Moving pose={flicker}>
          <mesh position={[0, -0.35, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.27, 0.75, 32]} />
            <Material color="teal" />
          </mesh>
        </Moving>
      </group>
    </group>
  );
}

const FLAP = polygon([
  [-1.35, 0.85],
  [1.35, 0.85],
  [0, -0.2],
]);

function pulse(seal: Group, time: number) {
  seal.scale.setScalar(1 + Math.sin(time * 2.4) * 0.12);
}

export function Envelope() {
  return (
    <group>
      <Block size={[2.9, 1.95, 0.3]} color="blue" radius={0.13} />
      <group position={[0, 0, 0.13]}>
        <Extruded shape={FLAP} depth={0.06} color="ink" />
      </group>
      <group position={[0, -0.12, 0.22]}>
        <Moving pose={pulse}>
          <Ball radius={0.27} at={[0, 0, 0]} color="violet" />
        </Moving>
      </group>
    </group>
  );
}
