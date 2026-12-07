declare module 'claude-code' {
  interface PluginState {
    // Columns from the prompt's right edge to the crab; null until it is moved.
    'crab-mascot': { offset: number | null }
  }
}

export type Offset = number | null
