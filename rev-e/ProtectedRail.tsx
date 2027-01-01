import { pair } from "./pair"
import { TPS259474LRPWR } from "./TPS259474LRPWR"
import { AO3400 } from "./AO3400"

export const rails = [
  { id: "3", input: "JST33", request: "GP31", inhibit: "GP32", x: -18, y: 9 },
  { id: "5", input: "V5", request: "GP32", inhibit: "GP31", x: -10, y: 0 },
  { id: "VT", input: "V33", request: "GP33", inhibit: null, x: -2, y: -9 },
]

export const sheet = "TargetPower"

export function ProtectedRail({id, input, request, inhibit, x, y}: typeof rails[number]) {
  const en = inhibit ? "JST_EN"+id : request
  const ov = "TOV"+id
  const dv = "TDV"+id
  const il = "TIL"+id
  const common = {schSheetName: sheet, schSectionName: "Rail"+id}
  return <>
    {/* ITIMER open for shortest blanking, only VT reports PG. OVLO is independent of the request. */}
    <TPS259474LRPWR name={"UE"+id} {...common} pcbX={x} pcbY={33} schX={-6} schY={y}
      connections={{pin1: "net."+en, pin2: "net."+ov, ...(!inhibit ? {pin3:"net.GP47"} : {}), pin4: inhibit ? "net.GND":"net.VT_PGTH", pin5: "net."+input,
        pin6: inhibit ? "net.JST_OUT" : "net.VT", pin7: "net."+dv, pin8: "net.GND", pin9: "net."+il}} />
    <resistor name={"REN"+id} {...common} pcbX={x-3} pcbY={35.7} schX={-18} schY={y+2.3}
      resistance="4.7k" footprint="0402" supplierPartNumbers={{jlcpcb:["C25900"]}} connections={pair(request)} />
    {inhibit && <>
      {/* Each raw request also inhibits the other channel. Firmware still waits for discharge. */}
      <resistor name={"RSEL"+id} {...common} pcbX={x-3} pcbY={34.5} schX={-13} schY={y+2.3}
        resistance="1k" footprint="0402" supplierPartNumbers={{jlcpcb:["C11702"]}} connections={pair(request,en)} />
      <AO3400 name={"QSTOP"+id} {...common} pcbX={x} pcbY={37.8} schX={-18} schY={y-1}
        connections={{pin1:"net."+inhibit,pin2:"net.GND",pin3:"net."+en}} />
    </>}
    <resistor name={"ROV"+id} {...common} pcbX={x-3} pcbY={33} schX={-13} schY={y}
      resistance={id==="5"?"36k":"20k"} footprint="0402" supplierPartNumbers={{jlcpcb:[id==="5"?"C43676":"C25765"]}} connections={pair(input,ov)} />
    <resistor name={"ROG"+id} {...common} pcbX={x-3} pcbY={31.6} schX={-13} schY={y-2.3}
      resistance="10k" footprint="0402" supplierPartNumbers={{jlcpcb:["C25744"]}} connections={pair(ov)} />
    <capacitor name={"CEI"+id} {...common} pcbX={x-0.2} pcbY={30.3} schX={-6} schY={y-2.9}
      capacitance="1uF" footprint="0603" supplierPartNumbers={{jlcpcb:["C15849"]}} connections={pair(input)} />
    <resistor name={"RIL"+id} {...common} pcbX={x+2.7} pcbY={33.6} pcbRotation={90} schX={0} schY={y+1.7}
      resistance="6.49k" footprint="0603" supplierPartNumbers={{jlcpcb:["C23088"]}} connections={pair(il)} />
    <capacitor name={"CDV"+id} {...common} pcbX={x+2.7} pcbY={31.4} schX={0} schY={y-1.7}
      capacitance="10nF" footprint="0402" supplierPartNumbers={{jlcpcb:["C15195"]}} connections={pair(dv)} />
  </>
}
