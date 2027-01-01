import { Fragment } from "react"
import { INA219AIDCNR } from "../footprints/INA219AIDCNR"
import { ProtectedRail, rails, sheet } from "./ProtectedRail"
import { pair } from "./pair"

export function Target() {
  const common = {schSheetName:sheet,schSectionName:"TargetSense"}
  return <>
    <schematicsheet name={sheet} displayName="Target power and current" sheetSize="ANSI_B" />
      {rails.map(r=><Fragment key={r.id}><schematicsection name={"Rail"+r.id} displayName={r.inhibit ? "JST "+r.input : "Flex VT"} /></Fragment>)}
      <schematicsection name="TargetSense" displayName="Target current and voltage" />

    {rails.map(r=><ProtectedRail key={r.id} {...r} />)}
    {/* VT power-good rises near 3 V (1.2 V × 25/10). */}
    <resistor name="RVTPH" {...common} pcbX={-3.5} pcbY={37.6} schX={9} schY={-8}
      resistance="15k" footprint="0402" supplierPartNumbers={{jlcpcb:["C25756"]}} connections={pair("VT","VT_PGTH")} />
    <resistor name="RVTPL" {...common} pcbX={-0.7} pcbY={37.6} schX={14} schY={-8}
      resistance="10k" footprint="0402" supplierPartNumbers={{jlcpcb:["C25744"]}} connections={pair("VT_PGTH")} />
    <resistor name="RVTPG" {...common} pcbX={-5} pcbY={30} schX={17} schY={-4}
      resistance="10k" footprint="0402" supplierPartNumbers={{jlcpcb:["C25744"]}} connections={pair("V33","GP47")} />
    <INA219AIDCNR name="UI" {...common} pcbX={5.5} pcbY={34.4} schX={12} schY={0}
      connections={{pin1:"net.JST_OUT",pin2:"net.TARGET",pin3:"net.GND",pin4:"net.V33",pin5:"net.GP21",pin6:"net.GP20",pin7:"net.GND",pin8:"net.GND"}} />
    <resistor name="RS" {...common} pcbX={5.5} pcbY={30.7} schX={12} schY={4}
      footprint="1206" resistance="0.02" manufacturerPartNumber="WSL1206R0200FEA" supplierPartNumbers={{jlcpcb:["C844895"]}} connections={pair("JST_OUT","TARGET")} />
    <capacitor name="CI" {...common} pcbX={6.7} pcbY={36.7} schX={17} schY={0}
      footprint="0402" capacitance="100nF" supplierPartNumbers={{jlcpcb:["C1525"]}} connections={pair("V33")} />
    <capacitor name="CT" {...common} pcbX={5.5} pcbY={28.3} schX={17} schY={4}
      footprint="0805" capacitance="10uF" supplierPartNumbers={{jlcpcb:["C1713"]}} connections={pair("TARGET")} />
    <capacitor name="CVT" {...common} pcbX={-1.7} pcbY={35.5} schX={12} schY={-4}
      footprint="0603" capacitance="1uF" supplierPartNumbers={{jlcpcb:["C15849"]}} connections={pair("VT")} />
  </>
}
