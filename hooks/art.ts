// The mascot as pixel rectangles [x, y, width, height, colour].
// One unit is one "pixel" of the original art; the feet stand on y = 8.

export type Pixel = [number, number, number, number, string?]

const SHADE = '#b7604c'
const GREY = '#8a8a8a'
const INK = '#000000'
export const SKIN = '#cd6e58'

const legs: Pixel[] = [0, 2, 5, 7].map(x => [x, 6, 1, 2])
const eyes: Pixel[] = [
  [1, 1, 1, 1, INK],
  [6, 1, 1, 1, INK],
]
const body: Pixel[] = [[0, 0, 8, 6], [8, 2, 2, 2], ...legs]

// Facing front, arms out.
export const stand: Pixel[] = [...body, [-2, 2, 2, 2], ...eyes]

export const blink: Pixel[] = [...body, [-2, 2, 2, 2], [1, 1.6, 1, 0.5, INK], [6, 1.6, 1, 0.5, INK]]

// Ducks a little, tilts its arms and winks.
export const wink: Pixel[] = [
  [0, 0.5, 8, 5.5],
  [-1.5, 3.5, 1.5, 1.8],
  [8, 1.3, 2, 2],
  ...legs,
  [1, 2.5, 1, 1, INK],
  [5.7, 2.9, 1.5, 0.5, INK],
]

// Holding the closed laptop up, just taken out.
export const lift: Pixel[] = [
  ...body,
  [-2, -0.5, 2, 2],
  ...eyes,
  [-3.5, -3.5, 0.6, 3, GREY],
  [-3.5, -1, 3, 0.6, GREY],
]

// Laptop seen from the side: screen leaning back, then the keyboard.
const laptop: Pixel[] = [
  [-6, 4.5, 0.8, 0.8, GREY],
  [-5.4, 5.1, 0.8, 0.8, GREY],
  [-4.8, 5.7, 0.8, 0.8, GREY],
  [-4.2, 6.4, 3, 0.6, GREY],
]

// Turned toward the laptop, sitting: the body keeps its standing height and
// sinks, the legs fold under it.
const sitting: Pixel[] = [
  [-1, 1, 6, 6],
  [5, 1, 2, 6, SHADE],
  ...[-0.5, 1.3, 4, 5.8].flatMap((x, i): Pixel[] => {
    const fill = i === 3 ? SHADE : SKIN
    return [
      [x, 7, 0.8, 0.6, fill],
      [x + 0.4, 7.4, 1, 0.6, fill],
    ]
  }),
  [-1, 2, 1, 1, INK],
  [3, 2, 1, 1, INK],
]

// The typing hand: resting, raised, on the keys.
const hands: Pixel[][] = [
  [[-2.6, 4, 1.8, 1.8]],
  [
    [-2.6, 3.2, 1.8, 2, SHADE],
    [-1.8, 5, 1.8, 1],
  ],
  [
    [-1.6, 3.8, 1.6, 1.6],
    [-2.4, 5.6, 1.8, 1.2, SHADE],
  ],
]

export const typing: Pixel[][] = hands.map(hand => [...sitting, ...laptop, ...hand])

export const raise = (pixels: Pixel[], by: number): Pixel[] =>
  pixels.map(([x, y, w, h, fill]) => [x, y - by, w, h, fill])
