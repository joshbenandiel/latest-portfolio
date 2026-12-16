import { RoundedBox } from "@react-three/drei";
import { type Group, Shape, SplineCurve, Vector2 } from "three";
import { Moving } from "./Moving";
import { useTokens } from "./Studio";

/* Smooth, clay-like objects built in code. All are about 2 to 3 units wide and centered. */

const CLAY = ["mist", "violet", "blue", "teal", "ink"] as const;
export type Clay = (typeof CLAY)[number];
type Triple = [x: number, y: number, z: number];

export const useClay = () => useTokens("clay", CLAY);

function Material({ color }: { color: Clay }) {
  return <meshStandardMaterial color={useClay()[color]} roughness={0.45} />;
}

type BlockProps = { size: Triple; at?: Triple; turn?: Triple; color: Clay; radius?: number };

export function Block({ size, at, turn, color, radius = 0.06 }: BlockProps) {
  const limit = Math.min(...size) / 2 - 0.001;
  return (
    <RoundedBox args={size} radius={Math.min(radius, limit)} smoothness={6} position={at} rotation={turn} castShadow receiveShadow>
      <Material color={color} />
    </RoundedBox>
  );
}

export function Ball({ radius, at, color }: { radius: number; at: Triple; color: Clay }) {
  return (
    <mesh position={at} castShadow receiveShadow>
      <sphereGeometry args={[radius, 32, 32]} />
      <Material color={color} />
    </mesh>
  );
}

type StickProps = { length: number; radius: number; at: Triple; angle: number; color: Clay };

export function Stick({ length, radius, at, angle, color }: StickProps) {
  return (
    <mesh position={at} rotation={[0, 0, angle]} castShadow receiveShadow>
      <capsuleGeometry args={[radius, length, 12, 24]} />
      <Material color={color} />
    </mesh>
  );
}

const BEVEL = { bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 6 };

export function Extruded({ shape, depth, color }: { shape: Shape; depth: number; color: Clay }) {
  return (
    <mesh castShadow receiveShadow>
      <extrudeGeometry args={[shape, { depth, ...BEVEL }]} />
      <Material color={color} />
    </mesh>
  );
}

export function polygon(points: [number, number][]) {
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

export function Cursor({ color }: { color: Clay }) {
  return <Extruded shape={CURSOR} depth={0.14} color={color} />;
}

type CylinderProps = { radius: number; height: number; at: Triple; color: Clay };

export function Cylinder({ radius, height, at, color }: CylinderProps) {
  return (
    <mesh position={at} castShadow receiveShadow>
      <cylinderGeometry args={[radius, radius, height, 40]} />
      <Material color={color} />
    </mesh>
  );
}

type ConeProps = CylinderProps & { /** 4 makes a roof. */ sides?: number; /** The point is at the bottom. */ down?: boolean };

export function Cone({ radius, height, at, color, sides = 32, down = false }: ConeProps) {
  return (
    <mesh position={at} rotation={[down ? Math.PI : 0, Math.PI / 4, 0]} castShadow receiveShadow>
      <coneGeometry args={[radius, height, sides]} />
      <meshStandardMaterial color={useClay()[color]} roughness={0.45} flatShading={sides < 8} />
    </mesh>
  );
}

/** A ring that faces the camera. `half` keeps the upper part only. */
export function Ring({ radius, thickness, color, half = false }: { radius: number; thickness: number; color: Clay; half?: boolean }) {
  return (
    <mesh castShadow>
      <torusGeometry args={[radius, thickness, 12, 48, half ? Math.PI : Math.PI * 2]} />
      <Material color={color} />
    </mesh>
  );
}

export const HEART = new Shape()
  .moveTo(0, -0.46)
  .bezierCurveTo(-0.3, -0.22, -0.52, -0.04, -0.52, 0.18)
  .bezierCurveTo(-0.52, 0.48, -0.14, 0.52, 0, 0.24)
  .bezierCurveTo(0.14, 0.52, 0.52, 0.48, 0.52, 0.18)
  .bezierCurveTo(0.52, -0.04, 0.3, -0.22, 0, -0.46) as Shape;

/** A solid made by spinning an outline. */
export function Spun({ outline, color }: { outline: Vector2[]; color: Clay }) {
  return (
    <mesh castShadow receiveShadow>
      <latheGeometry args={[outline, 40]} />
      <Material color={color} />
    </mesh>
  );
}

/** A smooth outline through [radius, height] points, for spinning into a solid. */
export function profile(points: [number, number][]) {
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
