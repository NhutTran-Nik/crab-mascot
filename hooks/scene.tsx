// Draws and animates the crab and the developer on the drawing surface, and hears the pointer.
import type { ClientModule } from 'claude-code'

import { blink, lift, raise, SKIN, stand, typing, wink } from './art'
import type { Pixel } from './art'
import { IMPACT, lash } from './dev'
import { CELL_H, CELL_W, COLUMNS, MIN_X, MIN_Y, ROWS, UNIT } from './size'

type Props = { isWorking: boolean; offset: number; maxOffset: number }

// Times are counted in ticks of TICK milliseconds.
const TICK = 80
const CLICK_TICKS = 40
const DONE_TICKS = 14
// While Claude works the developer cracks the whip once in every WHIP_EVERY ticks.
const WHIP_EVERY = 28
const WHIP_WAIT = 12
// Art x from which a click is on the developer rather than the crab.
const DEV_X = 11.5

type Memory = {
  props: Props
  t: number
  grab: number | null
  isDragging: boolean
  isHovered: boolean
  wasWorking: boolean
  workAt: number
  doneAt: number
  clickAt: number
  whipAt: number
  drawn: Pixel[]
}

const typingAt = (t: number) => typing[Math.floor(t / 2) % typing.length]!

const crabPose = (m: Memory): Pixel[] => {
  const { t } = m

  if (m.isDragging) {
    return raise(stand, 1)
  }

  if (m.props.isWorking) {
    return t - m.workAt < 4 ? lift : typingAt(t)
  }

  const done = t - m.doneAt

  if (done < DONE_TICKS) {
    return done < 4 ? lift : raise(stand, [3, 0, 2, 0][Math.floor((done - 4) / 3)] ?? 0)
  }

  // A click: hop, take the laptop out, type, put it away.
  const click = t - m.clickAt

  if (click < CLICK_TICKS) {
    if (click < 3) return raise(stand, 3)
    if (click < 6 || click >= CLICK_TICKS - 3) return lift
    return typingAt(t)
  }

  if (m.isHovered) {
    return wink
  }

  return t % 56 < 2 ? blink : stand
}

// Ticks into the developer's current lash; outside one, no lash is drawn.
const lashTime = (m: Memory) => {
  if (m.isDragging) return -1
  if (m.props.isWorking) return ((m.t - m.workAt) % WHIP_EVERY) - WHIP_WAIT
  return m.t - m.whipAt
}

// The crab flinches as the whip lands; the developer is drawn over it.
const pose = (m: Memory): Pixel[] => {
  const at = lashTime(m)
  const crab = crabPose(m)
  return [...(at >= IMPACT && at < IMPACT + 3 ? raise(crab, 1) : crab), ...lash(at)]
}

const Crab: ClientModule<Props, { m: Memory; frame: number }> = (props, surface) => {
  const { Box } = surface.elements
  let held = surface.state

  if (held === undefined) {
    const m: Memory = {
      props,
      t: 0,
      grab: null,
      isDragging: false,
      isHovered: false,
      wasWorking: false,
      workAt: 0,
      doneAt: -1000,
      clickAt: -1000,
      whipAt: -1000,
      drawn: stand,
    }
    let frame = 0

    const redraw = () => {
      const next = pose(m)

      // Poses built on the fly are compared by value, so a still crab stays still.
      if (JSON.stringify(next) !== JSON.stringify(m.drawn)) {
        surface.setState({ m, frame: ++frame })
      }
    }

    surface.every(TICK, () => {
      m.t += 1
      redraw()
    })

    surface.onPointer(event => {
      const at = event.fine?.x ?? event.x + 0.5

      if (event.type === 'enter') {
        m.isHovered = true
      } else if (event.type === 'leave') {
        m.isHovered = false
      } else if (event.type === 'down' && event.button === 'left') {
        m.grab = at
      } else if (m.grab !== null && (event.type === 'move' || event.type === 'up')) {
        // The region follows the crab, so the distance from where it was
        // grabbed is what is still left to travel.
        const delta = at - m.grab
        m.isDragging = m.isDragging || Math.abs(delta) > 0.6

        if (m.isDragging) {
          const offset = Math.min(m.props.maxOffset, Math.max(0, m.props.offset - delta))
          surface.post({ offset, isDropped: event.type === 'up' })
        } else if (event.type === 'up') {
          if ((at * CELL_W) / UNIT + MIN_X > DEV_X) {
            m.whipAt = m.t
          } else {
            m.clickAt = m.t
          }
        }

        if (event.type === 'up') {
          m.grab = null
          m.isDragging = false
        }
      }

      redraw()
    })

    held = { m, frame }
    surface.setState(held)
  }

  const { m } = held
  m.props = props

  if (props.isWorking !== m.wasWorking) {
    m.wasWorking = props.isWorking

    if (props.isWorking) {
      m.workAt = m.t
    } else {
      m.doneAt = m.t
    }
  }

  m.drawn = pose(m)

  return (
    <Box width={COLUMNS} height={ROWS} position="relative">
      {m.drawn.map(([x, y, w, tall, fill]) => (
        <Box
          position="absolute"
          left={((x - MIN_X) * UNIT) / CELL_W}
          top={((y - MIN_Y) * UNIT) / CELL_H}
          width={(w * UNIT) / CELL_W}
          height={(tall * UNIT) / CELL_H}
          backgroundColor={fill ?? SKIN}
        />
      ))}
    </Box>
  )
}

export default Crab
