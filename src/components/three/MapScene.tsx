"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { type Group, MathUtils } from "three";
import { type Home, HOMES, HomeKind } from "@/content/demos";
import { DemoCanvas, easing, useRedraw, useView, type View } from "./DemoCanvas";
import { Ball, Block, type Clay, Cone, Stick } from "./Objects";

type Props = {
  playing: boolean;
  /** Whether each home passes the filters */
  matches: boolean[];
  /** The home to look at from close by */
  chosen?: number;
  onReady: () => void;
};

export default function MapScene({ onReady, ...map }: Props) {
  return (
    <DemoCanvas playing={map.playing} onReady={onReady}>
      <Town {...map} />
    </DemoCanvas>
  );
}

const COLUMNS = 3;
const GAP = { x: 2.7, z: 2 };
const placeOf = (home: number) => ({
  x: ((home % COLUMNS) - 1) * GAP.x,
  z: (Math.floor(home / COLUMNS) - 1) * GAP.z,
});

const OVERVIEW: View = { from: [2.6, 6.8, 10.7], at: [0, 0, 0.3] };
const closeTo = (home: number): View => {
  const { x, z } = placeOf(home);
  return { from: [x + 2.6, 3.6, z + 6.4], at: [x, 1.15, z] };
};

const COLORS: Clay[] = ["violet", "mist", "blue"];
const ROADS = [-0.5, 0.5];
const TREES = [
  [-3.95, -1],
  [-1.35, 2.75],
  [1.35, -2.7],
  [3.95, 1],
  [3.95, -2.6],
  [-3.95, 2.6],
];

function Town({ playing, matches, chosen }: Omit<Props, "onReady">) {
  useView(playing, chosen === undefined ? OVERVIEW : closeTo(chosen), 1.95);
  useRedraw(playing, matches, chosen);
  return (
    <>
      <Block size={[8.8, 0.3, 6.5]} at={[0, -0.15, 0]} color="ink" radius={0.14} />
      <Block size={[9, 0.12, 6.7]} at={[0, -0.3, 0]} color="teal" />
      {ROADS.map((road) => (
        <group key={road}>
          <Block size={[0.5, 0.03, 6.4]} at={[road * GAP.x, 0.01, 0]} color="blue" />
          <Block size={[8.7, 0.03, 0.45]} at={[0, 0.015, road * GAP.z]} color="blue" />
        </group>
      ))}
      {TREES.map(([x, z]) => (
        <group key={`${x} ${z}`} position={[x, 0, z]} scale={0.42}>
          <Stick length={0.5} radius={0.12} at={[0, 0.3, 0]} angle={0} color="mist" />
          <Cone radius={0.62} height={1.1} at={[0, 1.05, 0]} color="teal" />
          <Cone radius={0.46} height={0.9} at={[0, 1.6, 0]} color="teal" />
        </group>
      ))}
      {HOMES.map((home, index) => {
        const { x, z } = placeOf(index);
        return (
          <group key={index} position={[x, 0, z]}>
            <OnMap home={home} color={COLORS[index % COLORS.length]} match={matches[index]} chosen={chosen === index} playing={playing} />
          </group>
        );
      })}
    </>
  );
}

type OnMapProps = { home: Home; color: Clay; match: boolean; chosen: boolean; playing: boolean };

/** A home that sinks into the ground when it does not match, and gets a pin when it does. */
function OnMap({ home, color, match, chosen, playing }: OnMapProps) {
  const building = useRef<Group>(null);
  const pin = useRef<Group>(null);
  const shown = useRef(0);
  const height = home.kind === HomeKind.Condo ? 1.75 : 1.2;

  useFrame(({ clock }, delta) => {
    if (!building.current || !pin.current) return;
    shown.current = MathUtils.lerp(shown.current, match ? 1 : 0, easing(playing, delta, 6));
    building.current.scale.set(1, 0.04 + shown.current * 0.96, 1);
    const bob = playing ? Math.sin(clock.elapsedTime * 2.2 + home.price) * 0.07 : 0;
    pin.current.position.y = height * shown.current + 0.42 + bob;
    pin.current.scale.setScalar(Math.max(0.001, shown.current * (chosen ? 1.25 : 0.8)));
  });

  return (
    <>
      <group ref={building}>{home.kind === HomeKind.Condo ? <Condo color={color} /> : <House color={color} />}</group>
      <group ref={pin}>
        <Cone radius={0.17} height={0.36} at={[0, 0, 0]} down color="teal" />
        <Ball radius={0.2} at={[0, 0.26, 0]} color="teal" />
      </group>
    </>
  );
}

const SIDES = [-1, 1];

function House({ color }: { color: Clay }) {
  return (
    <>
      <Block size={[1.15, 0.62, 0.9]} at={[0, 0.31, 0]} color={color} />
      <Cone radius={0.92} height={0.55} at={[0, 0.88, 0]} sides={4} color={color === "violet" ? "blue" : "violet"} />
      <Block size={[0.2, 0.36, 0.05]} at={[0, 0.2, 0.45]} color="ink" radius={0.02} />
      {SIDES.map((side) => (
        <Block key={side} size={[0.2, 0.2, 0.05]} at={[side * 0.36, 0.36, 0.45]} color="teal" radius={0.02} />
      ))}
      <Block size={[0.14, 0.4, 0.14]} at={[0.32, 0.95, -0.1]} color="mist" radius={0.02} />
    </>
  );
}

const FLOORS = [0.5, 0.86, 1.22, 1.56];

function Condo({ color }: { color: Clay }) {
  return (
    <>
      <Block size={[1, 1.75, 0.86]} at={[0, 0.875, 0]} color={color} />
      <Block size={[1.08, 0.08, 0.94]} at={[0, 1.76, 0]} color="ink" />
      <Block size={[0.3, 0.26, 0.05]} at={[0, 0.15, 0.43]} color="ink" radius={0.02} />
      {FLOORS.map((y) =>
        SIDES.map((side) => (
          <Block key={`${y} ${side}`} size={[0.28, 0.18, 0.05]} at={[side * 0.24, y, 0.43]} color="teal" radius={0.02} />
        )),
      )}
    </>
  );
}
