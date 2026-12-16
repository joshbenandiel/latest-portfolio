import { type RefObject, useEffect, useState } from "react";
import { MEDIA } from "@/constants/media";
import { useMediaQuery } from "./useMediaQuery";

export function supportsWebGL() {
  const context = document.createElement("canvas").getContext("webgl2");
  context?.getExtension("WEBGL_lose_context")?.loseContext();
  return context !== null;
}

/**
 * Decides when a 3D scene should exist and when it should be drawing.
 * `live` turns on once the container is within a screen of the viewport.
 */
export function useLive3D(container: RefObject<HTMLElement | null>) {
  const allowed = useMediaQuery(MEDIA.live3D);
  const [supported, setSupported] = useState(false);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => setSupported(supportsWebGL()), []);

  useEffect(() => {
    if (!container.current) return;
    const nearby = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), {
      rootMargin: "100%",
    });
    const onScreen = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    nearby.observe(container.current);
    onScreen.observe(container.current);
    return () => {
      nearby.disconnect();
      onScreen.disconnect();
    };
  }, [container]);

  return { live: allowed && supported && near, visible };
}
