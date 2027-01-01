import { flexFootprint } from "./flexFootprint"
import { switchBank } from "./switchBank"

const sheet = "Flex"
const first = ["GND", "VT", "P0", "P1", "P2", "P3", "P4"]
const last = ["P5", "P6", "P7", "P8", "P9", "VT", "GND"]
const sockets = [
  { x: -10, part: "C22380683", pins: [...first, "H0", "H1", ...last] },
  { x: 9, part: "C22380687", pins: [...first, "P10", "P11", "P12", "H2", "H0", "H1", "H3", "P13", "P14", "P15", ...last] },
]

export function Flex() {
  return (
    <>
      <schematicsheet name={sheet} displayName="Flex cable and driver isolation" sheetIndex={3} />
      {sockets.map(({ pins, x, part }) => (
        <chip key={part} name={`J${pins.length}`}
          manufacturerPartNumber={`GT-F0501SR10-${pins.length}S1101`}
          supplierPartNumbers={{ jlcpcb: [part] }}
          footprint={flexFootprint(pins.length)} pcbX={x} pcbY={-37}
          schSheetName={sheet} schX={Math.sign(x) * 3} schY={-6}
          pinLabels={Object.fromEntries(pins.map((net, i) => [`pin${i + 1}`, [`${net}_${i + 1}`]]))}
          connections={Object.fromEntries(pins.map((net, i) => [`pin${i + 1}`, `net.${net}`]))} />
      ))}
      {[0, 1, 2, 3].map(switchBank)}
      <resistor name="RIO0" footprint="0402" resistance="4.7k"
        supplierPartNumbers={{ jlcpcb: ["C25900"] }}
        pcbX={0} pcbY={-10} schSheetName={sheet} schX={10} schY={-6} schRotation={270}
        connections={{ pin1: "net.V33", pin2: "net.GP30" }} />
    </>
  )
}
