import { expect, test } from 'claude-code/testing'

const cell = (isWorking: boolean) =>
  ({
    plugin: 'crab-mascot',
    component: 'BesidePrompt',
    surface: 'desktop',
    props: { maxColumns: 10, floatRows: 20, floatColumns: 120, isWorking, view: {} },
  }) as const

const GREY = '#8a8a8a'

const hasLaptop = async (ui: any) =>
  (await ui.findAll({ type: 'Box', in: 'crab' })).some((box: any) => box.props.backgroundColor === GREY)

test('types on the laptop while Claude works', async ($, on) => {
  on('state.get', () => ({ value: { value: null, version: 0 } }))

  const idle = await $.ui.mount(cell(false))
  expect(await hasLaptop(idle)).toBe(false)
  await idle.unmount()

  const busy = await $.ui.mount(cell(true))
  await busy.advance(1000)
  expect(await hasLaptop(busy)).toBe(true)
  await busy.unmount()
})

test('a click plays the laptop once; a drag moves and saves the spot', async ($, on) => {
  let offset: number | null = null
  let saved: unknown

  on('state.get', () => ({ value: { value: offset, version: 0 } }))
  on('state.set', (_, e) => {
    offset = e.value as number
    return { value: { isSet: true, version: 1 } }
  })
  on('store.set', (_, e) => {
    saved = e.value
    return { value: undefined }
  })

  const ui = await $.ui.mount(cell(false))

  await ui.pointer({ type: 'down', x: 4, y: 1, button: 'left' })
  await ui.pointer({ type: 'up', x: 4, y: 1, button: 'left' })
  await ui.advance(1000)
  expect(await hasLaptop(ui)).toBe(true)
  await ui.advance(4000)
  expect(await hasLaptop(ui)).toBe(false)
  expect(saved).toBe(undefined)

  await ui.pointer({ type: 'down', x: 4, y: 1, button: 'left' })
  await ui.pointer({ type: 'move', x: 14, y: 1, button: 'left' })
  await ui.advance(100)
  await ui.pointer({ type: 'up', x: 4, y: 1, button: 'left' })
  await ui.advance(100)
  expect(typeof saved).toBe('number')
  await ui.unmount()
})
