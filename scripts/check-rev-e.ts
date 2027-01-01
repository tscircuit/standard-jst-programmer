import { cju } from "@tscircuit/circuit-json-util"
import { strict as assert } from "node:assert"
import { readFileSync } from "node:fs"
import type { AnyCircuitElement } from "circuit-json"

const elements: AnyCircuitElement[] = JSON.parse(readFileSync(process.argv[2], "utf8"))
const db = cju(elements)
const parts = db.source_component.list()
const ports = db.source_port.list()
const nets = db.source_net.list()
assert.equal(new Set(parts.map(p => p.name)).size, parts.length)
for (const part of parts) {
  if (part.name.startsWith("TPMC")) continue // bare copper test pads
  assert.match(part.supplier_part_numbers?.jlcpcb?.[0] ?? "", /^C\d+$/, part.name)
}

function netAt(ref: string, pin: number) {
  const id = parts.find(p => p.name === ref)?.source_component_id
  const port = ports.find(p => p.source_component_id === id && p.pin_number === pin)
  assert(port?.subcircuit_connectivity_map_key, ref + "." + pin)
  return nets.find(n => n.subcircuit_connectivity_map_key === port.subcircuit_connectivity_map_key)?.name
}

// Rev D.2, Figure 2, component side with both cable exits down.
for (const [ref, order] of Object.entries({
  J1: "JCLK GND JDIO",
  J3: "TARGET JDIO GND JCLK JRST",
  J5: "JTX GND JRX",
  J16: "GND VT P0 P1 P2 P3 P4 H0 H1 P5 P6 P7 P8 P9 VT GND",
  J24: "GND VT P0 P1 P2 P3 P4 P10 P11 P12 H2 H0 H1 H3 P13 P14 P15 P5 P6 P7 P8 P9 VT GND",
})) {
  order.split(" ").forEach((name,i) => assert.equal(netAt(ref,i+1), name, ref+"."+(i+1)))
}

const gpioPins = [77,78,79,80,1,2,3,4,6,7,8,9,11,12,13,14,16,17,18,19,20,21,22,23,25,26,27,28,36,37,38,39,40,42,43,44,45,46,47,48,49,52,53,54,55,56,57,58]
gpioPins.forEach((pin,i) => {
  assert.equal(netAt("UMCU",pin), "GP"+i)
  const key = nets.find(n => n.name === "GP"+i)?.subcircuit_connectivity_map_key
  assert(ports.filter(p => p.subcircuit_connectivity_map_key === key).length > 1, "open GP"+i)
  if (i >= 16) return
  const bank = "US"+Math.floor(i/4)
  assert.equal(netAt(bank,1),"GND")
  assert.equal(netAt(bank,15),"GP30")
  assert.equal(netAt(bank,[2,5,11,14][i%4]),"GP"+i)
  assert.equal(netAt(bank,[4,7,9,12][i%4]),"FLEX"+i)
  assert.equal(netAt("RP"+i,1),"FLEX"+i)
  assert.equal(netAt("RP"+i,2),"P"+i)
  assert.equal(netAt("RT"+i,1),"P"+i)
})
for (let i=0; i<4; i++) {
  assert.equal(netAt("RH"+i,1), "H"+i)
  assert.equal(netAt("RH"+i,2), "HADC"+i)
  assert.equal(netAt("UADH",4+i), "HADC"+i)
  assert.equal(netAt("UADP",4+i), "PADC"+i)
}
assert.equal(netAt("UEVT",6),"VT")
assert.equal(netAt("UEVT",1),"GP33")
assert.equal(netAt("UMCU",81),"GND")
// Check the emitted copper, including the pad IDs at both ends.
const padNames = new Map(db.pcb_port.list().map(pad => {
  const port = ports.find(p => p.source_port_id === pad.source_port_id)
  const ref = parts.find(p => p.source_component_id === port?.source_component_id)?.name
  return [pad.pcb_port_id, ref + "." + port?.pin_number]
}))
const expected = new Set([
  ...[5,15,24,29,41,50,60,76,59,68,69,10,32,51].map((pin,i) => `UMCU.${pin} CMC${i+1}.1`),
  "UMCU.61 CMR2.1", "UMCU.62 CMR0.2", "UMCU.63 LMCU.1", "UMCU.64 CMR0.1",
  "UMCU.65 CMR1.1", "CMR1.1 LMCU.2", "CMR0.2 CMR1.2", "CMR2.1 RMCAV.2",
])
for (const trace of db.pcb_trace.list()) {
  const first = trace.route[0], last = trace.route[trace.route.length-1]
  if (first?.route_type !== "wire" || last?.route_type !== "wire" ||
      !first.start_pcb_port_id || !last.end_pcb_port_id) continue
  const pair = padNames.get(first.start_pcb_port_id) + " " + padNames.get(last.end_pcb_port_id)
  if (!expected.delete(pair)) continue
  const source = db.source_trace.list().find(t => t.source_trace_id === trace.source_trace_id)
  assert(source && trace.trace_length && trace.trace_length <= (source.max_length ?? 5), pair)
}
assert.deepEqual([...expected], [], "missing processor traces")
console.log(parts.length,"references, 48 GPIOs, 40 flex contacts, 16 isolation paths and 22 processor traces checked")
assert.deepEqual(elements.filter(e => e.type.endsWith("_error")).map(e => "message" in e && e.message),[])
