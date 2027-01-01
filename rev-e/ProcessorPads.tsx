import { Fragment } from "react"

// Rounded JLC C39843328 land dimensions from tsci import --use-exact-footprint.
export function ProcessorPads() {
  return <footprint>
    {Array.from({length:80}, (_, i) => {
      const side = Math.floor(i / 20)
      const offset = 3.8 - (i % 20) * 0.4
      return <Fragment key={i}><smtpad portHints={[`pin${i+1}`]} shape="rect"
        pcbX={[-4.9075, -offset, 4.9075, offset][side]}
        pcbY={[offset, -4.9075, -offset, 4.9075][side]}
        width={side%2 ? 0.2 : 0.665} height={side%2 ? 0.665 : 0.2}/></Fragment>
    })}
    <smtpad portHints={["pin81"]} shape="rect" pcbX={0} pcbY={0} width={3.4} height={3.4}/>
    <silkscreencircle pcbX={-5.1} pcbY={4.65} radius={0.2}/>
  </footprint>
}
