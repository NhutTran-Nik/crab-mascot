// One art pixel on screen, and the desktop's monospaced cell, in CSS pixels.
export const UNIT = 4
export const CELL_W = 7.8
export const CELL_H = 18

// The art spans x -6..24 (laptop to the developer) and y -8..8 (whip to feet).
export const MIN_X = -6
export const MIN_Y = -8
export const COLUMNS = (30 * UNIT) / CELL_W
export const ROWS = (16 * UNIT) / CELL_H
