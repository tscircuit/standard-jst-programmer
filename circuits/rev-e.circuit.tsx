import { Fragment } from "react"
import { Core } from "../rev-e/core"
import { Jst } from "../rev-e/jst"
import { Flex } from "../rev-e/flex"
import { Analog } from "../rev-e/analog"
import { Target } from "../rev-e/target"
import { Buck } from "../rev-e/buck"
import { Usb } from "../rev-e/usb"
import { Pd } from "../rev-e/pd"

export default function RevE({ placement = false, pcbOnly = false } = {}) {
  return (
    <board schematicDisabled={pcbOnly} routingDisabled={placement} width={120} height={80} layers={6} autorouter="auto-local"
      minTraceWidth={0.1} defaultTraceWidth={0.125}
      minViaPadDiameter={0.45} minViaHoleDiameter={0.2}>
      {[-56,56].flatMap(x => [-36,36].map(y =>
        <Fragment key={x + ":" + y}><hole diameter={3.2} pcbX={x} pcbY={y} /></Fragment>
      ))}
      <silkscreentext text="JST PROGRAMMER   /   REV E" layer="bottom" pcbX={0} pcbY={0} fontSize={1.6} />
      <net name="GND" isGroundNet />
      <net name="V33" isPowerNet nominalTraceWidth={0.16} />
      <net name="V5" isPowerNet nominalTraceWidth={0.35} />
      <copperpour connectsTo="net.V33" layer="inner2" clearance={0.2} />
      <copperpour connectsTo="net.V5" layer="inner3" clearance={0.2} />
      <silkscreentext text="1   J16" pcbX={-12} pcbY={-32} fontSize={0.85} />
      <silkscreentext text="1   J24" pcbX={5} pcbY={-32} fontSize={0.85} />
      {["JST33","TARGET","VT","RAW","PD_SRC"].map(name =>
        <Fragment key={name}><net name={name} isPowerNet nominalTraceWidth={0.5} /></Fragment>
      )}
      <Core />
      <Flex />
      <Analog />
      <Jst />
      <Target />
      <Buck />
      <Usb />
      <Pd />
      <copperpour connectsTo="net.GND" layer="inner1" clearance={0.2} />
      <copperpour connectsTo="net.GND" layer="inner4" clearance={0.2} />
    </board>
  )
}
