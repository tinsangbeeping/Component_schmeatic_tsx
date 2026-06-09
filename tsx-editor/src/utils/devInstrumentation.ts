import type { FSMap, PlacedComponent, WireConnection } from '../types/catalog'

const DEV_MODE = typeof import.meta !== 'undefined' && !!import.meta.env?.DEV

type DevCounters = {
  fsMapBytes: number
  componentsBytes: number
  wiresBytes: number
  componentsCount: number
  wiresCount: number
  localStorageBytesWritten: number
  saveWorkspacesToStorageCalls: number
  buildWorkspaceComponentRegistryCalls: number
  buildWorkspaceSymbolRegistryCalls: number
}

const counters: DevCounters = {
  fsMapBytes: 0,
  componentsBytes: 0,
  wiresBytes: 0,
  componentsCount: 0,
  wiresCount: 0,
  localStorageBytesWritten: 0,
  saveWorkspacesToStorageCalls: 0,
  buildWorkspaceComponentRegistryCalls: 0,
  buildWorkspaceSymbolRegistryCalls: 0
}

let reporterStarted = false
let dirty = false

const jsonBytes = (value: unknown): number => {
  try {
    const serialized = JSON.stringify(value)
    return new TextEncoder().encode(serialized).length
  } catch {
    return -1
  }
}

const printCounters = () => {
  if (!DEV_MODE) return
  console.log('[dev-metrics] resource counters', { ...counters })
}

const ensureReporter = () => {
  if (!DEV_MODE) return
  if (reporterStarted) return
  if (typeof window === 'undefined') return

  reporterStarted = true
  ;(window as any).__EDITOR_DEV_METRICS__ = counters

  window.setInterval(() => {
    if (!dirty) return
    dirty = false
    printCounters()
  }, 2000)
}

const touch = () => {
  if (!DEV_MODE) return
  dirty = true
  ensureReporter()
}

export const trackEditorStateSizes = (state: {
  fsMap?: FSMap
  components?: PlacedComponent[]
  wires?: WireConnection[]
}) => {
  if (!DEV_MODE) return

  if (state.fsMap) {
    counters.fsMapBytes = jsonBytes(state.fsMap)
  }
  if (state.components) {
    counters.componentsCount = state.components.length
    counters.componentsBytes = jsonBytes(state.components)
  }
  if (state.wires) {
    counters.wiresCount = state.wires.length
    counters.wiresBytes = jsonBytes(state.wires)
  }

  touch()
}

export const trackLocalStorageWrite = (writtenBytes: number) => {
  if (!DEV_MODE) return
  counters.localStorageBytesWritten += Math.max(0, writtenBytes)
  touch()
}

export const incrementSaveWorkspacesToStorageCalls = () => {
  if (!DEV_MODE) return
  counters.saveWorkspacesToStorageCalls += 1
  touch()
}

export const incrementBuildWorkspaceComponentRegistryCalls = () => {
  if (!DEV_MODE) return
  counters.buildWorkspaceComponentRegistryCalls += 1
  touch()
}

export const incrementBuildWorkspaceSymbolRegistryCalls = () => {
  if (!DEV_MODE) return
  counters.buildWorkspaceSymbolRegistryCalls += 1
  touch()
}
