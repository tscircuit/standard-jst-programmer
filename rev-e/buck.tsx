import { AP2112K_3_3TRG1 } from "./buck-parts/AP2112K_3_3TRG1"
import { AP63200WU_7 } from "./buck-parts/AP63200WU_7"
import { AP63205WU_7 } from "./buck-parts/AP63205WU_7"
import { AP63357DV_7 } from "./buck-parts/AP63357DV_7"
import { XR0630_4R7M } from "./buck-parts/XR0630_4R7M"
import { XR0630_6R8M } from "./buck-parts/XR0630_6R8M"
import { AO3400 } from "./AO3400"
import { at } from "./buck-parts/at"
import { Cap } from "./buck-parts/Cap"
import { pair } from "./pair"

const resistors = [
  ["RFBT","31.6k","C11463","JST33","FB3",[40,7.5],[-5,0]],
  ["RFBB","10k","C25744","FB3","GND",[40,6.2],[-5,-3]],
  ["RPT","105k","C25742","PD_SRC","FBP",[58.55,7.5],[5,4]],
  ["RPB","20k","C25765","FBP","GND",[58.55,6.2],[5,1]],
  ["RPF9","21k","C25766","FBP","D9",[54,5],[8,1]],
  ["RPF15","14k","C54831","FBP","D15",[57,5],[12,1]],
  ["RPL9","4.7k","C25900","GP36","GND",[53,-1],[6,-6]],
  ["RPL15","4.7k","C25900","GP37","GND",[57,-1],[11,-6]],
  ["RPREU","18k","C25762","PD_SRC","GP43",[46,0],[15,4]],
  ["RPREL","2.2k","C25879","GP43","GND",[46,-1.5],[15,1]],
] as const

export function Buck() {
  return <>
    <schematicsheet name="Conversion" displayName="Power conversion" sheetSize="ANSI_B" />
    <schematicsection name="LocalRails" displayName="Local and JST rails" />
    <schematicsection name="SourceRail" displayName="Programmable PD source" />
    <AP63205WU_7 name="U5" {...at([23.3,10.5],[-14,7])} pcbRotation={90}
      connections={{VIN:"net.RAW",EN:"net.RAW",GND:"net.GND",BST:"net.B5",SW:"net.S5",FB:"net.V5"}} />
    <AP63200WU_7 name="U3" {...at([39.3,10.5],[-14,-1])}
      connections={{VIN:"net.RAW",EN:"net.RAW",GND:"net.GND",BST:"net.B3",SW:"net.S3",FB:"net.FB3"}} />
    <AP63357DV_7 name="UDC" {...at([55.3,10.5],[4,8])}
      connections={{VIN:"net.RAW",EN:"net.RAW",COMP:"net.GND",GND:"net.GND",BST:"net.BP",SW:"net.SP",FB:"net.FBP"}} />
    <XR0630_4R7M name="LB5" {...at([16,10.5],[-9,7])} pcbRotation={180} connections={pair("S5","V5")} />
    <XR0630_6R8M name="LB3" {...at([32,10.5],[-9,0.503])} pcbRotation={180} connections={pair("S3","JST33")} />
    <XR0630_6R8M name="LP" {...at([48,10.5],[9,8])} pcbRotation={180} connections={pair("SP","PD_SRC")} />
    <Cap name="CBS5" part="bootstrap" pcb={[22,8]} sch={[-11,10]} a="B5" b="S5" />
    <Cap name="CBS3" part="bootstrap" pcb={[38,8]} sch={[-11,2]} a="B3" b="S3" />
    <Cap name="CBST" part="bootstrap" pcb={[56,12.8]} sch={[7,11]} a="BP" b="SP" />
    <Cap name="CIN5" part="input" pcb={[23.3,14]} sch={[-18,7]} a="RAW" />
    <Cap name="CIN3" part="input" pcb={[39.3,14]} sch={[-18,5.6]} a="RAW" />
    <Cap name="CINP" part="input" pcb={[54.8,7.8]} sch={[-18,4.2]} a="RAW" />
    {[0,1].map(i=><Cap key={i} name={"COUT5"+i} part="output" pcb={[14,5.3-i*2.4]} sch={[-6+i*1.4,7]} a="V5" />)}
    {[0,1].map(i=><Cap key={i} name={"COUT3"+i} part="output" pcb={[30,5.3-i*2.4]} sch={[-2+i*2,-1]} a="JST33" />)}
    {[0,1].map(i=><Cap key={i} name={"CPRE"+i} part="highVoltage" pcb={[46,5-i*2.5]} sch={[12+i*2,8]} a="PD_SRC" />)}
    <AP2112K_3_3TRG1 name="UL" {...at([20,1],[-13,-8])}
      connections={{VIN:"net.V5",EN:"net.V5",GND:"net.GND",VOUT:"net.V33"}} />
    <Cap name="CLI" part="bypass" pcb={[23.4,0]} sch={[-3.2,7]} a="V5" />
    <Cap name="CLO" part="bypass" pcb={[16.1,0]} sch={[-9,-8]} a="V33" />
    {resistors.map(([name,resistance,code,a,b,pcb,sch])=>
      <resistor key={name} name={name} resistance={resistance} footprint="0402"
        supplierPartNumbers={{jlcpcb:[code]}} {...at([...pcb],[...sch])}
        schRotation={270} connections={pair(a,b)} />)}
    {/* Q15 has no path to ground unless Q9 conducts. GP36/37 = 00,01,10,11 give 5,5,9,15 V. */}
    <AO3400 name="Q9" {...at([52.5,2],[8,-4])} connections={{G:"net.GP36",S:"net.GND",D:"net.D9"}} />
    <AO3400 name="Q15" {...at([56.8,2],[12,-2])} connections={{G:"net.GP37",S:"net.D9",D:"net.D15"}} />
  </>
}
