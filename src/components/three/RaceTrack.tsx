import { useFrame } from "@react-three/fiber";
import { type RefObject, useLayoutEffect, useMemo, useRef } from "react";
import { Color, type Group, type InstancedMesh, MathUtils, Object3D, Vector3 } from "three";
import { HORSES } from "@/content/demos";
import { DISTANCE, type Runner, distanceAt, lastFinish } from "../demos/race";
import { easing, useRedraw } from "./DemoCanvas";
import { Ball, Block, type Clay, Stick, useClay } from "./Objects";
import { type HorsePose, RaceHorse } from "./RaceHorse";

export type RaceTrackProps = {
  playing: boolean;
  /** Seconds since the start, kept by the game. */
  clock: RefObject<number>;
  runners?: Runner[];
  pick?: number;
  finished: boolean;
};

type Place = [x: number, y: number, z: number];

const LANE = 1.35;
const EDGE = LANE * 2 + 0.3;
/** The horses' noses are this far in front of their middle. */
const NOSE = 1.5;
/** Where the track begins and ends, with room on both sides of the race. */
const FROM = -24;
const TO = DISTANCE + 34;
const LENGTH = TO - FROM;
const MIDDLE = (FROM + TO) / 2;

const laneOf = (horse: number) => (horse - (HORSES.length - 1) / 2) * LANE;
const every = (step: number) => Array.from({ length: Math.floor(LENGTH / step) }, (_, i) => FROM + i * step);

/** Where the camera stands, and the height it looks at. */
const VIEW = {
  start: { from: new Vector3(5.5, 2.8, 10.5), at: 0.9 },
  race: { from: new Vector3(2.4, 4, 13), at: 0.7 },
  winner: { from: new Vector3(4.5, 2.2, 8.2), at: 1.1 },
};

export function RaceTrack({ playing, clock, runners, pick, finished }: RaceTrackProps) {
  const world = useRef<Group>(null);
  const hills = useRef<Group>(null);
  const poses = useRef<HorsePose[]>(HORSES.map(() => ({ distance: 0, speed: 0 })));
  const look = useRef({ from: VIEW.start.from.clone(), at: VIEW.start.at });
  useRedraw(playing, runners, finished);

  useFrame(({ camera, size }, delta) => {
    if (!world.current || !hills.current) return;
    const time = clock.current;
    let first = 0;
    let last = Infinity;
    poses.current.forEach((pose, horse) => {
      const runner = runners?.[horse];
      pose.distance = runner ? distanceAt(runner, time) : 0;
      pose.speed = runner ? (distanceAt(runner, time + 0.02) - pose.distance) / 0.02 : 0;
      first = Math.max(first, pose.distance);
      last = Math.min(last, pose.distance);
    });
    // In the middle of the group, then on the winner
    const won = runners ? MathUtils.smoothstep(time - lastFinish(runners), 0, 1.5) : 0;
    const focus = first - (Math.min(first - last, 6) / 2) * (1 - won);

    // The world moves and the camera stays, so the light and shadows stay with the horses.
    world.current.position.x = -focus;
    hills.current.position.x = focus * 0.85;

    const view = time < 0 ? VIEW.start : finished ? VIEW.winner : VIEW.race;
    const ease = easing(playing, delta, 2.2);
    look.current.from.lerp(view.from, ease);
    look.current.at = MathUtils.lerp(look.current.at, view.at, ease);
    // Step back on narrow screens, so the horses still fit.
    const room = MathUtils.clamp((1.7 * size.height) / size.width, 0.85, 1.25);
    camera.position.copy(look.current.from).multiplyScalar(room);
    camera.lookAt(0, look.current.at, 0);
    // Before the horses, which read their poses in the same frame
  }, -1);

  const winner = runners?.findIndex(({ place }) => place === 0) ?? -1;
  return (
    <group ref={world}>
      <Ground />
      <group ref={hills}>
        <Hills />
      </group>
      <Block size={[0.12, 0.02, EDGE * 2]} at={[NOSE, 0.02, 0]} color="mist" />
      <Finish />
      {HORSES.map(({ name, color }, horse) => (
        <group key={name} position={[0, 0, laneOf(horse)]}>
          <RaceHorse color={color} index={horse} poses={poses} playing={playing} winner={finished && winner === horse} />
        </group>
      ))}
      {finished && winner === pick && playing && <Confetti at={[DISTANCE + 10, 0, laneOf(winner)]} />}
    </group>
  );
}

type FlatProps = { width: number; at: number; y: number; color: Clay; dim: number };

/** A strip of ground along the whole track. `dim` mixes in the dark color. */
function Flat({ width, at, y, color, dim }: FlatProps) {
  const clay = useClay();
  const mixed = useMemo(() => new Color(clay[color]).lerp(new Color(clay.ink), dim), [clay, color, dim]);
  return (
    <mesh position={[MIDDLE, y, at]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[LENGTH + 60, width]} />
      <meshStandardMaterial color={mixed} roughness={0.9} />
    </mesh>
  );
}

const RAIL = -EDGE - 0.25;
const DASHES = [-1, 0, 1].flatMap((lane) => every(2.4).map((x): Place => [x, 0.02, lane * LANE]));
const POSTS = every(2.4).map((x): Place => [x, 0.42, RAIL]);
const TREES = every(6.5).map((x, i) => ({ x: x + (i % 3) * 0.9, z: RAIL - 2 - (i % 4) * 0.9, size: 0.7 + (i % 3) * 0.2 }));

function Ground() {
  return (
    <>
      <Flat width={60} at={-12} y={-0.03} color="teal" dim={0.86} />
      <Flat width={EDGE * 2} at={0} y={0} color="blue" dim={0.93} />
      <Flat width={0.12} at={EDGE} y={0.01} color="mist" dim={0} />
      <Row places={DASHES} size={[0.9, 0.01, 0.06]} color="mist" />
      <Row places={POSTS} size={[0.09, 0.85, 0.09]} color="mist" />
      <Block size={[LENGTH, 0.12, 0.12]} at={[MIDDLE, 0.85, RAIL]} color="mist" />
      {TREES.map(({ x, z, size }, index) => (
        <group key={x} position={[x, 0, z]} scale={size}>
          <Stick length={0.9} radius={0.12} at={[0, 0.5, 0]} angle={0} color="ink" />
          <Ball radius={0.8} at={[0, 1.6, 0]} color={index % 2 ? "teal" : "blue"} />
        </group>
      ))}
    </>
  );
}

const HILLS = [-16, -5, 7, 19, 30].map((x, index) => ({ x, height: 3.4 + (index % 3) * 0.9 }));

function Hills() {
  const { ink } = useClay();
  return HILLS.map(({ x, height }) => (
    <mesh key={x} position={[x, -0.6, -26]} scale={[9, height, 4]}>
      <sphereGeometry args={[1, 32, 16]} />
      <meshStandardMaterial color={ink} roughness={1} />
    </mesh>
  ));
}

const SQUARE = EDGE / 5;
const squares = (shade: number) =>
  Array.from({ length: 20 }, (_, i) => ({ row: Math.floor(i / 10), column: i % 10 }))
    .filter(({ row, column }) => (row + column) % 2 === shade)
    .map(({ row, column }): Place => [DISTANCE + NOSE + row * SQUARE, 0.015, -EDGE + SQUARE * (column + 0.5)]);
const LIGHT_SQUARES = squares(0);
const DARK_SQUARES = squares(1);

function Finish() {
  const x = DISTANCE + NOSE + SQUARE / 2;
  return (
    <>
      <Row places={LIGHT_SQUARES} size={[SQUARE, 0.02, SQUARE]} color="mist" />
      <Row places={DARK_SQUARES} size={[SQUARE, 0.02, SQUARE]} color="ink" />
      {[-1, 1].map((side) => (
        <Stick key={side} length={3.6} radius={0.1} at={[x, 1.8, side * (EDGE + 0.1)]} angle={0} color="violet" />
      ))}
      <Block size={[0.16, 0.6, EDGE * 2 + 0.2]} at={[x, 3.4, 0]} color="violet" />
    </>
  );
}

const helper = new Object3D();

/** Many copies of one small block, drawn together. */
function Row({ places, size, color }: { places: Place[]; size: Place; color: Clay }) {
  const mesh = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    helper.rotation.set(0, 0, 0);
    places.forEach((place, index) => {
      helper.position.set(...place);
      helper.updateMatrix();
      mesh.current?.setMatrixAt(index, helper.matrix);
    });
    if (mesh.current) mesh.current.instanceMatrix.needsUpdate = true;
  }, [places]);
  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, places.length]} frustumCulled={false} receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={useClay()[color]} roughness={0.6} />
    </instancedMesh>
  );
}

const PAPER = ["violet", "mist", "teal"] as const;
const PIECES = 90;

/** A burst of paper over the winner, when the visitor picked it. */
function Confetti({ at }: { at: Place }) {
  const mesh = useRef<InstancedMesh>(null);
  const time = useRef(0);
  const clay = useClay();
  const pieces = useMemo(
    () =>
      Array.from({ length: PIECES }, () => ({
        x: (Math.random() - 0.5) * 6,
        z: (Math.random() - 0.5) * 4,
        lift: 5 + Math.random() * 4,
        spin: 3 + Math.random() * 6,
      })),
    [],
  );

  useLayoutEffect(() => {
    for (let i = 0; i < PIECES; i++) mesh.current?.setColorAt(i, new Color(clay[PAPER[i % PAPER.length]]));
  }, [clay]);

  useFrame((_, delta) => {
    if (!mesh.current) return;
    time.current += Math.min(delta, 0.1);
    const t = time.current;
    const spread = 1 - Math.exp(-2.5 * t);
    pieces.forEach(({ x, z, lift, spin }, index) => {
      helper.position.set(x * spread, Math.max(0.03, 1.5 + lift * spread * 0.6 - 1.3 * t), z * spread);
      const turn = helper.position.y > 0.03 ? spin * t : 0;
      helper.rotation.set(turn, turn * 0.7, 0);
      helper.updateMatrix();
      mesh.current?.setMatrixAt(index, helper.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, PIECES]} position={at} frustumCulled={false}>
      <boxGeometry args={[0.16, 0.01, 0.1]} />
      <meshStandardMaterial roughness={0.6} />
    </instancedMesh>
  );
}
