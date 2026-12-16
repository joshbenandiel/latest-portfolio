/* The rules of the race. The result is drawn at the start, and everything on screen follows from the time alone. */

/** From the start to the finish line, in 3D units. A horse is about 2 long. */
export const DISTANCE = 70;
/** The horses wait this long at the start line, in seconds. */
export const COUNTDOWN = 1.4;
/** Everyone has stopped this long after the last horse finished. */
const COOLDOWN = 5;

export type Runner = {
  /** 0 is the winner. */
  place: number;
  /** When it crosses the finish line, in seconds. */
  finish: number;
  /** How far it pulls ahead or drops back along the way. */
  surge: number;
  swing: number;
};

const between = (low: number, high: number) => low + Math.random() * (high - low);

/** Draws a result. A horse with twice the chance wins twice as often. */
export function drawRace(horses: readonly { chance: number }[]): Runner[] {
  const runners: Runner[] = [];
  let finish = between(9, 10);
  horses
    .map(({ chance }, horse) => ({ horse, luck: -Math.log(1 - Math.random()) / chance }))
    .sort((a, b) => a.luck - b.luck)
    .forEach(({ horse }, place) => {
      runners[horse] = { place, finish, surge: between(-0.03, 0.03), swing: between(-0.02, 0.02) };
      finish += between(0.08, 0.35);
    });
  return runners;
}

export const lastFinish = (runners: Runner[]) => Math.max(...runners.map(({ finish }) => finish));
export const raceEnd = (runners: Runner[]) => lastFinish(runners) + COOLDOWN;

const GETAWAY = 12;
const TOP_SPEED = 1 / (1 - (1 - Math.exp(-GETAWAY)) / GETAWAY);

/** How far a horse has run at a moment of the race. */
export function distanceAt({ place, finish, surge, swing }: Runner, time: number) {
  if (time <= 0) return 0;
  if (time < finish) {
    const part = time / finish;
    const steady = (part - (1 - Math.exp(-GETAWAY * part)) / GETAWAY) * TOP_SPEED;
    const bend = Math.sin(Math.PI * part);
    return DISTANCE * (steady + surge * bend ** 2 + swing * bend * Math.sin(2 * Math.PI * part));
  }
  // Slow down after the line. Better places run on further, so nobody is overtaken.
  const room = 10 - place * 1.5;
  const speed = (DISTANCE * TOP_SPEED) / finish;
  return DISTANCE + room * (1 - Math.exp((-(time - finish) * speed) / room));
}
