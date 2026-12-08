import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

import { COLUMNS, ROWS } from './size'

const moved = atom({ plugin: 'crab-mascot', key: 'offset' } as const, null)

export const register: Register = on => {
  // Where the person left it last, in any session.
  on('session.start', async ($, e, next) => {
    const saved = await $.store.get('offset')

    if (typeof saved === 'number') {
      await update($, moved, () => saved)
    }

    return next(e)
  })

  // A cell of width 0 takes no room; the crab floats from it, with no
  // background, standing on the top edge of the prompt box.
  on('ui.render', { component: 'BesidePrompt' }, async ($, e, next) => {
    if (e.surface !== 'desktop') {
      return next(e)
    }

    const { Box, Client } = $.ui.resolve(e)
    const { floatColumns, maxColumns, isWorking } = e.props
    // The message box is the pane less the two gutters beside it.
    const maxOffset = Math.max(0, floatColumns - 2 * maxColumns - COLUMNS)
    // Until it is moved: near the left end of the box.
    const offset = Math.min(maxOffset, (await read($, moved)) ?? Math.max(0, maxOffset - 6))

    return (
      <Box width={0}>
        <Box position="absolute" anchor="above" right={offset} width={COLUMNS} height={ROWS}>
          <Client key="scene" module="./scene.tsx" props={{ isWorking, offset, maxOffset }} width={COLUMNS} height={ROWS} />
        </Box>
      </Box>
    )
  })

  on('ui.message', async ($, e, next) => {
    const data = e.data as { offset?: unknown; isDropped?: unknown } | null

    if (e.element !== 'scene' || typeof data?.offset !== 'number') {
      return next(e)
    }

    const offset = data.offset
    await update($, moved, () => offset)

    if (data.isDropped === true) {
      await $.store.set('offset', offset)
    }

    return {}
  })
}
