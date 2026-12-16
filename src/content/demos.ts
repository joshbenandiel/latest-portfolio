/* What the demos show. All of it is made up. */

/** A horse with twice the chance wins twice as often. */
export const HORSES = [
  { name: "Hot Reload", color: "teal", chance: 4, points: 25 },
  { name: "Dark Mode", color: "violet", chance: 3, points: 35 },
  { name: "Semicolon", color: "blue", chance: 2, points: 50 },
  { name: "Null Pointer", color: "mist", chance: 1, points: 100 },
] as const;

/** Drinks in the store, with their price in dollars. */
export const DRINKS = [
  { name: "Mango soda", color: "teal", price: 3 },
  { name: "Grape cola", color: "violet", price: 2 },
  { name: "Iced coffee", color: "mist", price: 4 },
  { name: "Blue lemonade", color: "blue", price: 3 },
] as const;

/** Where everyone sits in the voice room, from left to right. The visitor is `YOU`. */
export const YOU = 1;
export const SEATS = [{ color: "violet" }, { color: "teal" }, { color: "blue" }, { color: "mist" }] as const;

export enum Reaction {
  Heart = "heart",
  Star = "star",
  Note = "note",
  Spark = "spark",
}

export const REACTIONS = [
  { kind: Reaction.Heart, badge: "♥︎", color: "violet" },
  { kind: Reaction.Star, badge: "★︎", color: "teal" },
  { kind: Reaction.Note, badge: "♪︎", color: "blue" },
  { kind: Reaction.Spark, badge: "✦︎", color: "mist" },
] as const;

export enum HomeKind {
  House = "house",
  Condo = "condo",
}

export type Home = { kind: HomeKind; bedrooms: number; /** In thousands of dollars */ price: number };

/** Homes on the map, row by row from the back left. */
export const HOMES: Home[] = [
  { kind: HomeKind.Condo, bedrooms: 2, price: 260 },
  { kind: HomeKind.House, bedrooms: 3, price: 340 },
  { kind: HomeKind.Condo, bedrooms: 1, price: 150 },
  { kind: HomeKind.House, bedrooms: 2, price: 210 },
  { kind: HomeKind.Condo, bedrooms: 3, price: 390 },
  { kind: HomeKind.House, bedrooms: 4, price: 480 },
  { kind: HomeKind.House, bedrooms: 1, price: 120 },
  { kind: HomeKind.House, bedrooms: 3, price: 290 },
  { kind: HomeKind.House, bedrooms: 2, price: 180 },
];

export const PRICE = { lowest: 100, highest: 500, step: 20, start: 300 } as const;
