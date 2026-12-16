import { readFile } from "node:fs/promises";
import path from "node:path";
import { type Excerpt, BLUEPRINT_SOURCE } from "@/constants/blueprint";

export const dynamic = "force-static";

async function read({ file, from, lines }: Excerpt) {
  const all = (await readFile(path.join(process.cwd(), file), "utf8")).split(/\r?\n/);
  const starts = all.flatMap((line, index) => (line.trimStart().startsWith(from) ? [index] : []));
  if (starts.length !== 1) throw new Error(`Expected "${from}" once in ${file}, found ${starts.length}.`);
  const found = all.slice(starts[0], starts[0] + lines);
  const indent = Math.min(...found.filter((line) => line.trim()).map((line) => line.search(/\S/)));
  return found.map((line) => line.slice(indent)).join("\n");
}

/** The code shown in blueprint mode, read from our own source files during the build. */
export async function GET() {
  const entries = Object.entries(BLUEPRINT_SOURCE).map(async ([part, excerpt]) => [part, await read(excerpt)]);
  return Response.json(Object.fromEntries(await Promise.all(entries)));
}
