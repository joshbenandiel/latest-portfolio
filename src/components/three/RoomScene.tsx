"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { type Group, MathUtils } from "three";
import { Reaction, SEATS, YOU } from "@/content/demos";
import type { Sent } from "../demos/VoiceRoom";
import { DemoCanvas, easing, useRedraw, useView } from "./DemoCanvas";
import { Ball, Block, type Clay, Cylinder, Extruded, HEART, polygon, Ring, Stick } from "./Objects";

type Props = {
  playing: boolean;
  /** The seat of whoever is talking */
  speaker: number;
  flying: Sent[];
  /** How many reactions were sent. Everyone hops when it goes up. */
  count: number;
  onLand: (id: number) => void;
  onReady: () => void;
};

export default function RoomScene({ onReady, ...room }: Props) {
  return (
    <DemoCanvas playing={room.playing} onReady={onReady}>
      <Room {...room} />
    </DemoCanvas>
  );
}

const VIEW = { from: [0, 2.5, 10], at: [0, 1.4, 0] } as const;

const seatAt = (seat: number) => {
  const x = (seat - (SEATS.length - 1) / 2) * 1.75;
  return { x, z: x * x * 0.1 - 0.4 };
};

function Room({ playing, speaker, flying, count, onLand }: Omit<Props, "onReady">) {
  useView(playing, VIEW, 1.75);
  useRedraw(playing, speaker, flying);
  const you = seatAt(YOU);
  return (
    <>
      <Cylinder radius={4.4} height={0.3} at={[0, -0.15, 0]} color="ink" />
      <Cylinder radius={4.5} height={0.1} at={[0, -0.28, 0]} color="violet" />
      {SEATS.map(({ color }, seat) => {
        const { x, z } = seatAt(seat);
        return (
          <group key={color} position={[x, 0, z]} rotation={[0, -x * 0.12, 0]}>
            <Guest color={color} seat={seat} talking={seat === speaker} count={count} playing={playing} />
          </group>
        );
      })}
      <group position={[you.x, 2.3, you.z + 0.3]}>
        {flying.map(({ id, kind }) => (
          <Flying key={id} id={id} kind={kind} playing={playing} onLand={onLand} />
        ))}
      </group>
    </>
  );
}

type GuestProps = { color: Clay; seat: number; talking: boolean; count: number; playing: boolean };

/** Someone in the room, with headphones on. A ring moves around whoever is talking. */
function Guest({ color, seat, talking, count, playing }: GuestProps) {
  const all = useRef<Group>(null);
  const head = useRef<Group>(null);
  const mouth = useRef<Group>(null);
  const smile = useRef<Group>(null);
  const ring = useRef<Group>(null);
  const eyes = useRef<Group>(null);
  const hop = useRef(1);
  const voice = useRef(0);

  useEffect(() => {
    // One after the other, like a wave
    if (count > 0) hop.current = -seat * 0.12;
  }, [count, seat]);

  useFrame(({ clock }, delta) => {
    if (!all.current || !head.current || !mouth.current || !smile.current || !ring.current || !eyes.current) return;
    const time = playing ? clock.elapsedTime + seat * 2.1 : 0;
    voice.current = MathUtils.lerp(voice.current, talking ? 1 : 0, easing(playing, delta, 8));
    hop.current = playing ? Math.min(1, hop.current + delta * 2) : 1;

    // Two waves of different length sound less regular than one.
    const sound = playing ? Math.abs(Math.sin(time * 9) * Math.sin(time * 5.3)) : 0.5;
    mouth.current.scale.set(voice.current + 0.001, voice.current * (0.3 + sound * 1.4) + 0.001, 1);
    smile.current.scale.setScalar(1.001 - voice.current);
    ring.current.scale.setScalar(Math.max(0.001, voice.current * (1 + sound * 0.14)));
    ring.current.visible = voice.current > 0.02;

    all.current.position.y = Math.sin(Math.PI * Math.max(0, hop.current)) * 0.4;
    head.current.rotation.set(voice.current * sound * 0.12, Math.sin(time * 0.6) * 0.16, Math.sin(time * 0.9) * 0.05);
    eyes.current.scale.y = playing && Math.sin(time * 1.3) > 0.985 ? 0.1 : 1;
  });

  return (
    <group ref={all}>
      <Stick length={0.42} radius={0.44} at={[0, 0.62, 0]} angle={0} color={color} />
      {[-1, 1].map((side) => (
        <Stick key={side} length={0.4} radius={0.13} at={[side * 0.52, 0.62, 0.05]} angle={side * 0.28} color={color} />
      ))}
      <group position={[0, 1.72, 0]}>
        <group ref={ring}>
          <Ring radius={0.86} thickness={0.045} color="teal" />
        </group>
        <group ref={head}>
          <Ball radius={0.56} at={[0, 0, 0]} color={color} />
          <Ring radius={0.6} thickness={0.06} color="ink" half />
          {[-1, 1].map((side) => (
            <group key={side} position={[side * 0.58, -0.02, 0]} rotation={[0, 0, Math.PI / 2]}>
              <Cylinder radius={0.2} height={0.16} at={[0, 0, 0]} color="ink" />
            </group>
          ))}
          <group ref={eyes} position={[0, 0.06, 0.5]}>
            {[-1, 1].map((side) => (
              <Ball key={side} radius={0.06} at={[side * 0.19, 0, 0]} color="ink" />
            ))}
          </group>
          <group ref={mouth} position={[0, -0.18, 0.5]}>
            <Ball radius={0.08} at={[0, 0, 0]} color="ink" />
          </group>
          <group position={[0, -0.12, 0.54]} rotation={[0.2, 0, Math.PI]}>
            <group ref={smile}>
              <Ring radius={0.12} thickness={0.024} color="ink" half />
            </group>
          </group>
        </group>
      </group>
      {seat === YOU && <Block size={[0.5, 0.14, 0.1]} at={[0, 0.72, 0.42]} color="mist" />}
    </group>
  );
}

const AIRTIME = 2.2;

/** A reaction that floats up from the visitor and disappears. */
function Flying({ id, kind, playing, onLand }: Sent & { playing: boolean; onLand: (id: number) => void }) {
  const group = useRef<Group>(null);
  const time = useRef(0);
  // Spreads them out, without two in a row on the same side
  const side = Math.sin(id * 2.4);

  useFrame((_, delta) => {
    if (!group.current) return;
    if (playing) time.current += Math.min(delta, 0.1);
    const part = playing ? time.current / AIRTIME : 0.3;
    if (part >= 1) return onLand(id);
    group.current.position.set(
      side * part * 1.5 + Math.sin(part * 7 + id) * 0.14,
      part * 1.3,
      Math.cos(id * 1.7) * 0.5 * part,
    );
    group.current.rotation.set(0, Math.sin(part * 6 + id) * 0.7, side * 0.25);
    // Grows fast and shrinks at the end
    group.current.scale.setScalar(Math.min(1, part * 9) * Math.min(1, (1 - part) * 4) * 0.62 + 0.001);
  });

  return <group ref={group}>{SHAPES[kind]}</group>;
}

/** A star with this many points, centered */
const star = (points: number, inner: number) =>
  polygon(
    Array.from({ length: points * 2 }, (_, i): [number, number] => {
      const angle = (i / (points * 2)) * Math.PI * 2 + Math.PI / 2;
      const radius = i % 2 ? inner : 0.5;
      return [Math.cos(angle) * radius, Math.sin(angle) * radius];
    }),
  );
const STAR = star(5, 0.23);
const SPARK = star(4, 0.15);

const SHAPES = {
  [Reaction.Heart]: <Extruded shape={HEART} depth={0.14} color="violet" />,
  [Reaction.Star]: <Extruded shape={STAR} depth={0.12} color="teal" />,
  [Reaction.Note]: (
    <>
      <Ball radius={0.19} at={[-0.16, -0.34, 0]} color="blue" />
      <Stick length={0.72} radius={0.055} at={[0.01, 0.04, 0]} angle={0} color="blue" />
      <Stick length={0.26} radius={0.075} at={[0.14, 0.32, 0]} angle={0.8} color="blue" />
    </>
  ),
  [Reaction.Spark]: <Extruded shape={SPARK} depth={0.12} color="mist" />,
};
