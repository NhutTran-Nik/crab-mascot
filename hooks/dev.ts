// The developer: stands behind the crab, facing left, with a whip.
// Same units as the crab's art; the feet stand on y = 8.
import type { Pixel } from './art'

const HAIR = '#3a2a20'
const FACE = '#f0c29a'
const HOODIE = '#3b4a6b'
const SLEEVE = '#52648c'
const JEANS = '#2f3340'
const SHOE = '#161616'
const INK = '#000000'
const LENS = '#e8f2ff'
export const LEATHER = '#7a4522'
const SPARK = '#f2b134'

const body: Pixel[] = [
  // Head: hair, face, glasses.
  [16, -4, 6, 2, HAIR],
  [16, -2, 5, 3, FACE],
  [21, -2, 1, 2.5, HAIR],
  [16.4, -1.2, 1.8, 1.5, INK],
  [16.7, -0.9, 1.2, 0.9, LENS],
  [16.7, -0.7, 0.5, 0.5, INK],
  [18.8, -1.2, 1.8, 1.5, INK],
  [19.1, -0.9, 1.2, 0.9, LENS],
  [19.1, -0.7, 0.5, 0.5, INK],
  [18.2, -0.8, 0.6, 0.3, INK],
  // Hoodie, jeans, shoes.
  [16, 1, 6, 4, HOODIE],
  [16.5, 5, 2, 2, JEANS],
  [19.5, 5, 2, 2, JEANS],
  [15.8, 7, 2.7, 1, SHOE],
  [18.8, 7, 2.7, 1, SHOE],
]

// Standing still, the whip coiled in the hand.
export const idle: Pixel[] = [
  ...body,
  [15, 1.5, 1.2, 3, SLEEVE],
  [15, 4.5, 1.2, 1, FACE],
  [13.4, 5, 2, 0.5, LEATHER],
  [13.4, 5, 0.5, 2.2, LEATHER],
  [13.4, 6.7, 2, 0.5, LEATHER],
  [14.9, 5.5, 0.5, 1.7, LEATHER],
]

// Hand up, the whip thrown back over the head.
export const raised: Pixel[] = [
  ...body,
  [14.6, -2.5, 1.4, 4.5, SLEEVE],
  [14.6, -4, 1.4, 1.5, FACE],
  [15, -6, 0.6, 2, LEATHER],
  [15.4, -6.8, 2.4, 0.8, LEATHER],
  [17.8, -7.4, 3.4, 0.7, LEATHER],
  [21.2, -6.8, 1.6, 0.6, LEATHER],
  [22.8, -6.2, 0.6, 3.4, LEATHER],
]

// Coming forward over the top.
export const swing: Pixel[] = [
  ...body,
  [13.6, 0.4, 2.4, 1.4, SLEEVE],
  [12.4, -0.6, 1.4, 1.4, FACE],
  [11.6, -2.8, 0.6, 2.4, LEATHER],
  [12, -3.8, 1.4, 1, LEATHER],
  [13.4, -4.4, 1.8, 0.7, LEATHER],
  [9.6, -3.2, 2, 0.6, LEATHER],
  [8.4, -2.6, 1.2, 0.6, LEATHER],
]

// The crack: arm and whip flat out toward the crab.
export const strike: Pixel[] = [
  ...body,
  [13, 1.8, 3, 1.3, SLEEVE],
  [11.8, 1.8, 1.3, 1.3, FACE],
  [7, 2.2, 4.8, 0.6, LEATHER],
  [6, 0.6, 0.8, 0.8, SPARK],
  [5.2, 2.1, 1.2, 0.8, SPARK],
  [6, 3.6, 0.8, 0.8, SPARK],
]

// One lash, counted in ticks from its start.
export const IMPACT = 9
export const LASH_TICKS = 15

export const lash = (t: number): Pixel[] => {
  if (t < 0 || t >= LASH_TICKS) return idle
  if (t < 7) return raised
  if (t < IMPACT) return swing
  return strike
}
