import { mkdirSync, writeFileSync } from "node:fs"
import { Circuit } from "tscircuit"
import RevE from "../circuits/rev-e.circuit"

const circuit = new Circuit()
circuit.schematicDisabled = true
circuit.add(<RevE placement />)
await circuit.renderUntilSettled()
mkdirSync("dist", { recursive: true })
writeFileSync("dist/rev-e.json", JSON.stringify(circuit.getCircuitJson()))
