// One art pixel on screen, and the desktop's monospaced cell, in CSS pixels.
export const UNIT = 4
export const CELL_W = 7.8
export const CELL_H = 18

// The art spans x -6..10 (laptop to right arm) and y -4..8 (hop to feet).
export const MIN_X = -6
export const MIN_Y = -4
export const COLUMNS = (16 * UNIT) / CELL_W
export const ROWS = (12 * UNIT) / CELL_H
