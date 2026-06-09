export type CircuitJsonSelector =
  | { kind: 'net'; net: string }
  | { kind: 'component-port'; component: string; port: string }
  | { kind: 'interface-port'; port: string }

export interface CircuitJsonCustomChipPort {
  name: string
  side: 'left' | 'right' | 'top' | 'bottom'
  order: number
}

export interface CircuitJsonCustomChip {
  kind: 'custom-chip'
  id: string
  name: string
  ports: CircuitJsonCustomChipPort[]
}

export interface CircuitJsonInterfacePort {
  kind: 'interface-port'
  id: string
  name: string
}

export interface CircuitJsonSubcircuit {
  kind: 'subcircuit'
  name: string
  ports: CircuitJsonInterfacePort[]
}

export interface CircuitJsonNet {
  kind: 'net'
  id: string
  name: string
  role?: string
  scope?: string
}

export interface CircuitJsonTrace {
  kind: 'trace'
  from: CircuitJsonSelector
  to: CircuitJsonSelector
}

export interface CircuitJsonExportDocument {
  schema: 'simple-svg-circuit-json/v1'
  components: CircuitJsonCustomChip[]
  interfacePorts: CircuitJsonInterfacePort[]
  subcircuits: CircuitJsonSubcircuit[]
  nets: CircuitJsonNet[]
  traces: CircuitJsonTrace[]
}
