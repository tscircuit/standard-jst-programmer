import { at, type XY } from "./at"
import { pair } from "../pair"

const caps = {
  input: ["10uF","1206","C13585"],
  output: ["22uF","0805","C296720"],
  highVoltage: ["22uF","1206","C12891"],
  bootstrap: ["100nF","0402","C1525"],
  bypass: ["1uF","0603","C15849"],
} as const
export function Cap({name,part,pcb,sch,a,b}:{
  name:string;part:keyof typeof caps;pcb:XY;sch:XY;a:string;b?:string
}) {
  const [capacitance,footprint,code]=caps[part]
  return <capacitor name={name} capacitance={capacitance} footprint={footprint}
    supplierPartNumbers={{jlcpcb:[code]}} {...at(pcb,sch)}
    pcbRotation={["CBST","CIN5","CIN3"].includes(name) ? 180 : 0} schRotation={270} connections={pair(a,b)} />
}
