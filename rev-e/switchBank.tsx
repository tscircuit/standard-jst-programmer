import { TMUX1574PWR } from "./TMUX1574PWR"
import { Fragment } from "react"

const sheet = "Flex"

export function switchBank(bank: number) {
  const x = (bank - 1.5) * 10
  const sx = (bank - 1.5) * 7
  const base = 4 * bank
  return (
    <Fragment key={bank}>
      <TMUX1574PWR name={`US${bank}`}
        pcbX={x} pcbY={-15} schSheetName={sheet} schX={sx} schY={6}
        connections={{
          SEL: "net.GND", GND: "net.GND", VDD: "net.V33", N_EN: "net.GP30",
          S1A: `net.GP${base}`, D1: `net.FLEX${base}`,
          S2A: `net.GP${base + 1}`, D2: `net.FLEX${base + 1}`,
          S3A: `net.GP${base + 2}`, D3: `net.FLEX${base + 2}`,
          S4A: `net.GP${base + 3}`, D4: `net.FLEX${base + 3}`,
        }} />
      <capacitor name={`CUS${bank}`} capacitance="100nF" footprint="0402"
        supplierPartNumbers={{ jlcpcb: ["C1525"] }}
        pcbX={x - 2.0} pcbY={-10.35} schSheetName={sheet} schX={(bank - 1.5) * 1.4} schY={9} schRotation={270}
        connections={{ pin1: "net.V33", pin2: "net.GND" }} />
      {[0, 1, 2, 3].map(i => (
        <resistor key={i} name={`RP${base + i}`} footprint="0402" resistance="100"
          supplierPartNumbers={{ jlcpcb: ["C25076"] }}
          pcbX={x + (i - 1.5) * 1.4} pcbY={-21} pcbRotation={270}
          schSheetName={sheet} schX={sx} schY={2.7 - i * 1.4}
          connections={{ pin1: `net.FLEX${base + i}`, pin2: `net.P${base + i}` }} />
      ))}
    </Fragment>
  )
}
