"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { type Group, MathUtils } from "three";
import { DRINKS } from "@/content/demos";
import { DemoCanvas, easing, useRedraw, useView } from "./DemoCanvas";
import { Ball, Block, type Clay, Cylinder, profile, Spun, Stick } from "./Objects";

type Props = {
  playing: boolean;
  /** The drinks in the crate, by their place in DRINKS */
  cart: number[];
  /** The crate is on its way out. */
  leaving: boolean;
  onGone: () => void;
  onReady: () => void;
};

export default function StoreScene({ onReady, ...store }: Props) {
  return (
    <DemoCanvas playing={store.playing} onReady={onReady}>
      <Store {...store} />
    </DemoCanvas>
  );
}

const VIEW = { from: [0, 3.5, 10], at: [0, 1.15, 0] } as const;
const SHELF = { y: 1.35, z: -1.3 };
const CRATE = { width: 2.9, height: 0.72, depth: 1.8, z: 1.1 };
/** Off the screen */
const AWAY = 9;

const shelfX = (drink: number) => (drink - (DRINKS.length - 1) / 2) * 1.5;

function Store({ playing, cart, leaving, onGone }: Omit<Props, "onReady">) {
  const crate = useRef<Group>(null);
  const trip = useRef({ time: 0, gone: false });
  useView(playing, VIEW, 1.75);
  useRedraw(playing, cart);

  useEffect(() => {
    trip.current = { time: 0, gone: false };
  }, [leaving]);

  useFrame((_, delta) => {
    if (!crate.current) return;
    const now = trip.current;
    if (leaving && playing) {
      now.time += Math.min(delta, 0.1);
      // Wait for the last drink, lean back, then speed off.
      const drive = Math.max(0, now.time - 0.8);
      crate.current.position.x = drive * drive * 9 - Math.sin(Math.min(drive / 0.35, 1) * Math.PI) * 0.4;
      crate.current.rotation.z = Math.min(drive, 0.5) * 0.25;
      if (crate.current.position.x > AWAY && !now.gone) {
        now.gone = true;
        // The next one comes in from the other side.
        crate.current.position.x = -AWAY;
        onGone();
      }
      return;
    }
    const ease = easing(playing, delta, 4);
    crate.current.position.x = MathUtils.lerp(crate.current.position.x, 0, ease);
    crate.current.rotation.z = MathUtils.lerp(crate.current.rotation.z, 0, ease);
  });

  return (
    <>
      <Block size={[30, 0.2, 9]} at={[0, -0.1, 1.8]} color="ink" />
      <Block size={[6.8, 0.16, 1.1]} at={[0, SHELF.y - 0.08, SHELF.z]} color="violet" />
      <Block size={[6.4, 0.1, 0.9]} at={[0, 0.35, SHELF.z]} color="violet" />
      {[-3.1, 3.1].map((x) => (
        <Block key={x} size={[0.16, SHELF.y, 0.9]} at={[x, SHELF.y / 2, SHELF.z]} color="violet" />
      ))}
      {DRINKS.map(({ name, color }, drink) => (
        <group key={name} position={[shelfX(drink), SHELF.y, SHELF.z]}>
          <OnShelf taken={cart.filter((item) => item === drink).length} turn={drink} playing={playing}>
            <Drink drink={drink} color={color} />
          </OnShelf>
        </group>
      ))}
      <group ref={crate} position={[0, 0, CRATE.z]}>
        <Crate />
        {cart.map((drink, slot) => (
          <InCrate key={slot} drink={drink} slot={slot} playing={playing} />
        ))}
      </group>
    </>
  );
}

type OnShelfProps = { taken: number; turn: number; playing: boolean; children: React.ReactNode };

/** A drink on the shelf. When one is taken, the next one pops up. */
function OnShelf({ taken, turn, playing, children }: OnShelfProps) {
  const group = useRef<Group>(null);
  const size = useRef(1);
  useEffect(() => {
    if (taken > 0) size.current = 0.01;
  }, [taken]);
  useFrame(({ clock }, delta) => {
    if (!group.current) return;
    size.current = MathUtils.lerp(size.current, 1, easing(playing, delta, 7));
    group.current.scale.setScalar(size.current);
    group.current.rotation.y = playing ? Math.sin(clock.elapsedTime * 0.9 + turn) * 0.35 : 0;
  });
  return <group ref={group}>{children}</group>;
}

const FLIGHT = 0.7;

/** A drink that jumps from the shelf to its place in the crate. */
function InCrate({ drink, slot, playing }: { drink: number; slot: number; playing: boolean }) {
  const group = useRef<Group>(null);
  const time = useRef(0);
  const end = { x: ((slot % 3) - 1) * 0.86, z: slot < 3 ? -0.4 : 0.4 };

  useFrame((_, delta) => {
    if (!group.current) return;
    time.current = playing ? Math.min(time.current + Math.min(delta, 0.1), FLIGHT) : FLIGHT;
    const part = MathUtils.smoothstep(time.current / FLIGHT, 0, 1);
    group.current.position.set(
      MathUtils.lerp(shelfX(drink), end.x, part),
      MathUtils.lerp(SHELF.y, 0.1, part) + Math.sin(Math.PI * part) * 1.1,
      MathUtils.lerp(SHELF.z - CRATE.z, end.z, part),
    );
    group.current.rotation.set(0, part * Math.PI * 2, Math.sin(Math.PI * part) * 0.5);
    group.current.scale.setScalar(MathUtils.lerp(1, 0.86, part));
  });

  return (
    <group ref={group}>
      <Drink drink={drink} color={DRINKS[drink].color} />
    </group>
  );
}

function Crate() {
  const { width, height, depth } = CRATE;
  const planks = [0.2, 0.55];
  return (
    <>
      <Block size={[width, 0.1, depth]} at={[0, 0.06, 0]} color="blue" />
      {planks.map((y) => (
        <group key={y}>
          {[-1, 1].map((side) => (
            <group key={side}>
              <Block size={[width, 0.24, 0.09]} at={[0, y, (side * depth) / 2]} color="blue" />
              <Block size={[0.09, 0.24, depth]} at={[(side * width) / 2, y, 0]} color="blue" />
            </group>
          ))}
        </group>
      ))}
      {[-1, 1].map((x) =>
        [-1, 1].map((z) => (
          <Block
            key={`${x}${z}`}
            size={[0.14, height, 0.14]}
            at={[(x * width) / 2, height / 2, (z * depth) / 2]}
            color="mist"
          />
        )),
      )}
    </>
  );
}

const BOTTLE = profile([
  [0.27, 0],
  [0.31, 0.12],
  [0.3, 0.6],
  [0.2, 0.82],
  [0.12, 0.98],
  [0.12, 1.16],
]);
const CUP = profile([
  [0.22, 0],
  [0.25, 0.1],
  [0.33, 0.95],
]);
const ROUND = profile([
  [0.2, 0],
  [0.34, 0.2],
  [0.34, 0.5],
  [0.16, 0.76],
  [0.13, 0.95],
]);

/** One shape for each drink, all about 1.2 tall and standing on the ground. */
function Drink({ drink, color }: { drink: number; color: Clay }) {
  switch (drink) {
    case 0:
      return (
        <>
          <Spun outline={BOTTLE} color={color} />
          <Cylinder radius={0.32} height={0.3} at={[0, 0.36, 0]} color="mist" />
          <Ball radius={0.1} at={[0, 0.36, 0.28]} color="violet" />
          <Cylinder radius={0.15} height={0.12} at={[0, 1.2, 0]} color="violet" />
        </>
      );
    case 1:
      return (
        <>
          <Cylinder radius={0.3} height={0.9} at={[0, 0.5, 0]} color={color} />
          <Cylinder radius={0.26} height={1.02} at={[0, 0.51, 0]} color="mist" />
          <Cylinder radius={0.306} height={0.2} at={[0, 0.5, 0]} color="teal" />
        </>
      );
    case 2:
      return (
        <>
          <Spun outline={CUP} color={color} />
          <Cylinder radius={0.305} height={0.3} at={[0, 0.45, 0]} color="ink" />
          <Cylinder radius={0.36} height={0.09} at={[0, 0.97, 0]} color="violet" />
          <Stick length={0.5} radius={0.04} at={[0.08, 1.2, 0]} angle={-0.18} color="teal" />
        </>
      );
    default:
      return (
        <>
          <Spun outline={ROUND} color={color} />
          <Cylinder radius={0.355} height={0.16} at={[0, 0.36, 0]} color="mist" />
          <Cylinder radius={0.16} height={0.14} at={[0, 1, 0]} color="teal" />
        </>
      );
  }
}
