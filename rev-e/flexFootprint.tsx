import { Fragment } from "react"

// G-Switch bottom-contact footprints from tsci import --use-exact-footprint.
// Mechanical pads are electrically floating. J16 and J24 number them oppositely.
export function flexFootprint(count: number) {
  const tabX = count * 0.25 + 0.635
  return (
    <footprint>
      {Array.from({ length: count }, (_, i) => (
        <Fragment key={i}><smtpad shape="rect" portHints={[`pin${i + 1}`]}
          width={0.3} height={0.65} pcbX={(i - (count - 1) / 2) * 0.5} pcbY={1.53} /></Fragment>
      ))}
      {[-1, 1].map(side => (
        <Fragment key={side}><smtpad shape="rect" portHints={[`pin${count + (side === (count === 16 ? 1 : -1) ? 1 : 2)}`]}
          width={0.3} height={1.15} pcbX={side * tabX} pcbY={-1.28} /></Fragment>
      ))}
      <silkscreencircle pcbX={-(count - 1) / 4} pcbY={2.25} radius={0.13} />
      <silkscreenpath route={[{ x: -tabX, y: -2.23 }, { x: tabX, y: -2.23 }]} />
      <courtyardoutline outline={[
        { x: -tabX - 0.55, y: 2.8 }, { x: tabX + 0.55, y: 2.8 },
        { x: tabX + 0.55, y: -2.65 }, { x: -tabX - 0.55, y: -2.65 },
        { x: -tabX - 0.55, y: 2.8 },
      ]} />
    </footprint>
  )
}
