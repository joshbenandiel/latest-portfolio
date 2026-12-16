"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { BlueprintPart } from "@/constants/blueprint";
import { ART } from "@/constants/routes";
import { STORE } from "@/constants/text";
import { DRINKS } from "@/content/demos";
import { type DemoProps, useDemo } from "@/hooks/useDemo";
import { Choice, DemoPanel } from "./DemoPanel";
import panel from "./DemoPanel.module.css";

const StoreScene = dynamic(() => import("../three/StoreScene"), { ssr: false });

/** A crate holds this many. */
const ROOM = 6;

/** Fill a crate with drinks and send it off. Nothing is really ordered. */
export function DrinkStore({ covered, onClose }: DemoProps) {
  const demo = useDemo(covered);
  /** The drinks in the crate, in the order they were added */
  const [cart, setCart] = useState<number[]>([]);
  const [message, setMessage] = useState<string>(STORE.ask);
  const [leaving, setLeaving] = useState(false);
  const full = cart.length === ROOM;
  const total = cart.reduce((sum, drink) => sum + DRINKS[drink].price, 0);

  const add = (drink: number) => {
    setCart([...cart, drink]);
    setMessage(cart.length + 1 === ROOM ? STORE.full : STORE.added(DRINKS[drink].name));
  };

  const order = () => {
    if (cart.length === 0 || leaving) return;
    setMessage(STORE.ordered(cart.length));
    if (demo.animated) setLeaving(true);
    else setCart([]);
  };

  return (
    <DemoPanel
      part={BlueprintPart.DrinkStore}
      demo={demo}
      message={message}
      note={STORE.note}
      art={ART.store}
      onClose={onClose}
      scene={
        <StoreScene
          playing={demo.playing}
          cart={cart}
          leaving={leaving}
          onGone={() => {
            setCart([]);
            setLeaving(false);
          }}
          onReady={demo.onReady}
        />
      }
      footer={
        <button type="button" className={panel.action} aria-disabled={cart.length === 0 || leaving} onClick={order}>
          {STORE.order(total)}
        </button>
      }
    >
      <ul className={panel.choices}>
        {DRINKS.map(({ name, color, price }, drink) => (
          <Choice
            key={name}
            badge={STORE.add}
            color={color}
            name={name}
            detail={STORE.price(price, cart.filter((item) => item === drink).length)}
            disabled={full || leaving}
            onClick={() => add(drink)}
          />
        ))}
      </ul>
    </DemoPanel>
  );
}
