/**
 * A part of the app window that lifts out of the screen. `box` is its left, top, width and height
 * in the window, in percent, measured from docs/art/covers.html. `move` is how far it travels to
 * the right, down and toward the visitor, in percent of the picture's width.
 */
export type Piece = { box: [number, number, number, number]; move: [number, number, number] };

/** One size for all pictures: the window is drawn at 1010 by 730. */
const box = (x: number, y: number, width: number, height: number): Piece["box"] => [
  x / 10.1,
  y / 7.3,
  width / 10.1,
  height / 7.3,
];

/** Products and the banner rise off the shop. */
export const STORE_PIECES: Piece[] = [
  { box: box(30, 152, 950, 160), move: [0, -6, 7] },
  { box: box(30, 334, 224, 336), move: [-6, 3, 13] },
  { box: box(272, 334, 224, 336), move: [-2, 6, 21] },
  { box: box(514, 334, 224, 336), move: [1, 2, 11] },
];

/** The people in the video room come forward. */
export const SOCIAL_PIECES: Piece[] = [
  { box: box(24, 82, 320, 250), move: [-7, -7, 18] },
  { box: box(360, 82, 320, 250), move: [2, -9, 11] },
  { box: box(24, 348, 320, 250), move: [-4, 3, 9] },
  { box: box(360, 348, 320, 250), move: [0, 5, 20] },
];

/** The horses run, each at its own speed. */
export const GAMES_PIECES: Piece[] = [
  { box: box(96, 250, 152, 94), move: [22, -4, 8] },
  { box: box(427, 268, 166, 103), move: [11, -5, 12] },
  { box: box(222, 313, 180, 111), move: [25, 2, 20] },
  { box: box(548, 329, 188, 116), move: [5, 4, 24] },
];

/** The homes leave the list. */
export const PROPERTY_PIECES: Piece[] = [
  { box: box(30, 154, 271, 244), move: [-8, -7, 10] },
  { box: box(319, 154, 271, 244), move: [0, -10, 20] },
  { box: box(30, 416, 271, 244), move: [-5, 4, 22] },
  { box: box(319, 416, 271, 244), move: [2, 6, 9] },
];
