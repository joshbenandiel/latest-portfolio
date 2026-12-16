"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { BlueprintPart } from "@/constants/blueprint";
import { ART } from "@/constants/routes";
import { ROOM } from "@/constants/text";
import { REACTIONS, type Reaction } from "@/content/demos";
import { type DemoProps, useDemo } from "@/hooks/useDemo";
import { Choice, DemoPanel } from "./DemoPanel";
import panel from "./DemoPanel.module.css";

const RoomScene = dynamic(() => import("../three/RoomScene"), { ssr: false });

/** How long each line stays, in milliseconds. */
const PACE = 3400;
/** Older reactions go when there are more than this in the air. */
const MOST = 14;

export type Sent = { id: number; kind: Reaction };

/** Join a pretend voice room and send reactions. The guests follow a script. */
export function VoiceRoom({ covered, onClose }: DemoProps) {
  const demo = useDemo(covered);
  const { running, still } = demo;
  const [line, setLine] = useState(0);
  const [message, setMessage] = useState<string>(ROOM.joined);
  const [flying, setFlying] = useState<Sent[]>([]);
  const [count, setCount] = useState(0);
  const next = useRef(0);

  // The talk goes on by itself, except for visitors who prefer less movement. For them it follows their reactions.
  useEffect(() => {
    if (!running || still) return;
    const timer = setInterval(() => setLine((current) => current + 1), PACE);
    return () => clearInterval(timer);
  }, [running, still]);

  const send = (kind: Reaction) => {
    setMessage(ROOM.sent[kind]);
    setCount((total) => total + 1);
    if (still) setLine((current) => current + 1);
    setFlying((all) => [...(still ? [] : all), { id: next.current++, kind }].slice(-MOST));
  };
  const land = useCallback((id: number) => setFlying((all) => all.filter((reaction) => reaction.id !== id)), []);

  const { seat, says } = ROOM.talk[line % ROOM.talk.length];
  return (
    <DemoPanel
      part={BlueprintPart.VoiceRoom}
      demo={demo}
      message={message}
      note={ROOM.note}
      art={ART.social}
      onClose={onClose}
      scene={
        <RoomScene playing={demo.playing} speaker={seat} flying={flying} count={count} onLand={land} onReady={demo.onReady} />
      }
      caption={
        <>
          <b>{ROOM.guests[seat]}</b> {says}
        </>
      }
      footer={<p className={panel.total}>{ROOM.count(count)}</p>}
    >
      <ul className={panel.choices}>
        {REACTIONS.map(({ kind, badge, color }) => (
          <Choice key={kind} badge={badge} color={color} name={ROOM.reactions[kind]} onClick={() => send(kind)} />
        ))}
      </ul>
    </DemoPanel>
  );
}
