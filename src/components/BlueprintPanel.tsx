"use client";

import { useEffect, useRef, useState } from "react";
import { CONTACT_LINK, ROUTE } from "@/constants/routes";
import { MEDIA } from "@/constants/media";
import { BLUEPRINT } from "@/constants/text";
import { BLUEPRINT_SOURCE, type BlueprintPart } from "@/constants/blueprint";
import { inspect, useBlueprint } from "@/hooks/useBlueprint";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import styles from "./BlueprintPanel.module.css";

enum Token {
  Comment = "comment",
  Text = "text",
  Keyword = "keyword",
  Number = "number",
}

/** Where the panel opens on larger screens. */
enum Side {
  Left = "left",
  Right = "right",
}

const PATTERN =
  /(?<comment>\/\/.*|\/\*[\s\S]*?\*\/)|(?<text>"[^"]*"|`[^`]*`)|(?<keyword>\b(?:const|if|else|return|export|function|async|await|for|of|new|undefined|true|false)\b|@media)|(?<number>(?<![\w-])-?\d+(?:\.\d+)?(?:px|svh|vw|%)?)/g;

/** Colors a few lines of code. Enough for our own excerpts, so no library is needed. */
function highlight(code: string) {
  const pieces: { text: string; token?: Token }[] = [];
  let end = 0;
  for (const match of code.matchAll(PATTERN)) {
    pieces.push({ text: code.slice(end, match.index) });
    pieces.push({ text: match[0], token: Object.values(Token).find((name) => match.groups?.[name]) });
    end = match.index + match[0].length;
  }
  return [...pieces, { text: code.slice(end) }];
}

/** Reads what the browser is really drawing, like the inspect panel of a design tool. */
function measure(element: HTMLElement) {
  const { paddingTop, paddingLeft, rowGap, borderTopLeftRadius } = getComputedStyle(element);
  const title = element.querySelector("h1, h2:not([tabindex]), h3");
  const pixels = (value = "0") => {
    const number = Math.round(Number.parseFloat(value));
    return number > 0 ? BLUEPRINT.pixels(number) : undefined;
  };
  return [
    { label: BLUEPRINT.measures.size, value: BLUEPRINT.size(element.offsetWidth, element.offsetHeight) },
    { label: BLUEPRINT.measures.padding, value: pixels(paddingTop) ?? pixels(paddingLeft) },
    { label: BLUEPRINT.measures.gap, value: pixels(rowGap) },
    { label: BLUEPRINT.measures.radius, value: pixels(borderTopLeftRadius) },
    { label: BLUEPRINT.measures.title, value: title && pixels(getComputedStyle(title).fontSize) },
  ].filter(({ value }) => value);
}

/** Explains the part that the visitor picked: what it does, its measurements and its code. */
export default function BlueprintPanel() {
  const { inspected, explored } = useBlueprint();
  const mouse = useMediaQuery(MEDIA.mouse);
  const heading = useRef<HTMLHeadingElement>(null);
  const [code, setCode] = useState<Partial<Record<BlueprintPart, string>>>({});

  useEffect(() => {
    fetch(ROUTE.blueprintCode)
      .then((response) => response.json())
      .then(setCode)
      // The panel still works without it, and links to the file.
      .catch(() => {});
  }, []);

  const close = () => {
    inspect();
    inspected?.label.focus({ preventScroll: true });
  };

  useEffect(() => {
    if (inspected) heading.current?.focus({ preventScroll: true });
  }, [inspected]);

  // The details go when their part scrolls out of view, or is removed with its page.
  useEffect(() => {
    if (!inspected) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) inspect();
    });
    observer.observe(inspected.element);
    return () => observer.disconnect();
  }, [inspected]);

  if (!inspected) {
    return (
      !explored && (
        <p className={styles.hint} role="status">
          {mouse ? BLUEPRINT.hintMouse : BLUEPRINT.hintTouch}
        </p>
      )
    );
  }

  const { part, element } = inspected;
  const { file } = BLUEPRINT_SOURCE[part];
  const { about, tools } = BLUEPRINT.parts[part];
  const excerpt = code[part];
  // Opens on the other side of a part that only fills the right of the screen
  const onRight = element.getBoundingClientRect().left > window.innerWidth / 2;
  return (
    <aside
      className={styles.panel}
      aria-label={BLUEPRINT.switch}
      data-side={onRight ? Side.Left : Side.Right}
      onKeyDown={(event) => {
        if (event.key === "Escape") close();
      }}
    >
      <div className={styles.top}>
        <h2 ref={heading} tabIndex={-1} className={styles.title}>
          {part}
        </h2>
        <button type="button" className={styles.close} aria-label={BLUEPRINT.close} onClick={close} />
      </div>
      <p>{about}</p>
      <ul className={styles.tools} aria-label={BLUEPRINT.tools}>
        {tools.map((tool) => (
          <li key={tool}>{tool}</li>
        ))}
      </ul>
      <dl className={styles.measures}>
        {measure(element).map(({ label, value }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      {excerpt && (
        <pre className={styles.code}>
          <code>
            {highlight(excerpt).map(({ text, token }, index) => (
              <span key={index} data-token={token}>
                {text}
              </span>
            ))}
          </code>
        </pre>
      )}
      <a href={`${CONTACT_LINK.source}/${file}`}>{BLUEPRINT.source}</a>
    </aside>
  );
}
