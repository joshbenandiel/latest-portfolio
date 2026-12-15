import { useMemo } from "react";

const RIM = ["teal", "violet"] as const;

/** Lighting shared by every 3D scene, so all objects look like one set. */
export function StudioLights() {
  const { teal, violet } = useTokens("clay", RIM);
  return (
    <>
      <hemisphereLight intensity={1.5} />
      <directionalLight
        position={[-3, 4, 5]}
        intensity={2.2}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-normalBias={0.03}
      />
      {/* Rim lights, so dark objects stand out on a dark page */}
      <directionalLight position={[4, 4, -3]} intensity={4} color={violet} />
      <directionalLight position={[-4, 3, -3]} intensity={4} color={teal} />
    </>
  );
}

/** Reads design tokens such as --clay-violet, because WebGL cannot use CSS variables. */
export function useTokens<Name extends string>(prefix: string, names: readonly Name[]) {
  return useMemo(() => {
    const tokens = getComputedStyle(document.documentElement);
    return Object.fromEntries(
      names.map((name) => [name, tokens.getPropertyValue(`--${prefix}-${name}`).trim()]),
    ) as Record<Name, string>;
  }, [prefix, names]);
}
