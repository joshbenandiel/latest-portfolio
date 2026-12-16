"use client";

import { useEffect, useRef, useState } from "react";
import { BLUEPRINT } from "@/constants/text";
import type { BlueprintPart } from "@/constants/blueprint";
import { inspect, useBlueprint } from "@/hooks/useBlueprint";
import styles from "./BlueprintTag.module.css";

type Props = { part: BlueprintPart; className?: string };

/** Outlines its parent in blueprint mode, with a label that opens the details. The parent must be positioned. */
export function BlueprintTag(props: Props) {
  return useBlueprint().on && <Frame {...props} />;
}

function Frame({ part, className = "" }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLButtonElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const { inspected, explored } = useBlueprint();

  useEffect(() => {
    if (!frame.current) return;
    const observer = new ResizeObserver(([{ target }]) => {
      const { offsetWidth: width, offsetHeight: height } = target.parentElement ?? document.body;
      setSize({ width, height });
    });
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);

  const open = () => {
    const element = frame.current?.parentElement;
    if (element && label.current) inspect({ part, element, label: label.current });
  };

  return (
    <div
      ref={frame}
      className={`${styles.frame} ${className}`}
      data-inspected={inspected !== undefined && inspected.element === frame.current?.parentElement}
    >
      <button ref={label} type="button" className={styles.label} data-new={!explored} onClick={open}>
        {part} <span>{BLUEPRINT.size(size.width, size.height)}</span>
      </button>
    </div>
  );
}
