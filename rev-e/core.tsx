import { ProcessorPads } from "./ProcessorPads"
import { Fragment } from "react"
import { X322512MSB4SI } from "../rp2040/imports/X322512MSB4SI"
import { SKRPACE010 } from "../rp2040/imports/SKRPACE010"

// RP2354B QFN-80, counterclockwise from the upper left. QSPI SD and SCLK
// stay local to the stacked flash. SS is sampled on reset for USB recovery.
const pins = [
  "GP4","GP5","GP6","GP7","V33","GP8","GP9","GP10","GP11","CORE_1V1",
  "GP12","GP13","GP14","GP15","V33","GP16","GP17","GP18","GP19","GP20",
  "GP21","GP22","GP23","V33","GP24","GP25","GP26","GP27","V33","MCU_XIN",
  "MCU_XOUT","CORE_1V1","SWCLK_MCU","SWDIO_MCU","MCU_RUN","GP28","GP29","GP30","GP31","GP32",
  "V33","GP33","GP34","GP35","GP36","GP37","GP38","GP39","GP40","V33",
  "CORE_1V1","GP41","GP42","GP43","GP44","GP45","GP46","GP47","V33","V33",
  "REG_AVDD","GND","REG_LX","V33","CORE_1V1","MCU_DM","MCU_DP","V33","V33","",
  "","","","","MCU_SS","V33","GP0","GP1","GP2","GP3","GND",
]
const labels = [
  "GPIO4","GPIO5","GPIO6","GPIO7","IOVDD1","GPIO8","GPIO9","GPIO10","GPIO11","DVDD1",
  "GPIO12","GPIO13","GPIO14","GPIO15","IOVDD2","GPIO16","GPIO17","GPIO18","GPIO19","GPIO20",
  "GPIO21","GPIO22","GPIO23","IOVDD3","GPIO24","GPIO25","GPIO26","GPIO27","IOVDD4","XIN",
  "XOUT","DVDD2","SWCLK","SWDIO","RUN","GPIO28","GPIO29","GPIO30","GPIO31","GPIO32",
  "IOVDD5","GPIO33","GPIO34","GPIO35","GPIO36","GPIO37","GPIO38","GPIO39","GPIO40_ADC0","IOVDD6",
  "DVDD3","GPIO41_ADC1","GPIO42_ADC2","GPIO43_ADC3","GPIO44_ADC4","GPIO45_ADC5","GPIO46_ADC6","GPIO47_ADC7","ADC_AVDD","IOVDD7",
  "VREG_AVDD","VREG_PGND","VREG_LX","VREG_VIN","VREG_FB","USB_DM","USB_DP","USB_OTP_VDD","QSPI_IOVDD","QSPI_SD3",
  "QSPI_SCLK","QSPI_SD0","QSPI_SD2","QSPI_SD1","QSPI_SS","IOVDD8","GPIO0","GPIO1","GPIO2","GPIO3",
  "GND",
]
const sheet = { schSheetName: "Processor" }
const supply = {...sheet, schSectionName:"CorePower"}
const clock = {...sheet, schSectionName:"CoreClock"}
const debug = {...sheet, schSectionName:"CoreDebug"}
const bypass = [
  [-12.5,12.2],[-12.5,8.2],[-8.6,3.55],[-6.75,3.55],
  [0.5,6.2],[0.5,9.6],[0.65,13.85],[-8.2,16.5],
  [0.65,12.45],[-5.3,16.5],[-6.45,16.5],
  [-12.5,10.2],[-4.7,3.55],[0.5,10.8],
]

export function Core() {
  return <>
    <schematicsheet name="Processor" sheetSize="ANSI_B" displayName="RP2354B controller">
      <schematicsection name="CorePower" displayName="1.1 V buck and bypass"/>
      <schematicsection name="CoreClock" displayName="12 MHz oscillator"/>
      <schematicsection name="CoreDebug" displayName="USB, boot and debug"/>
    </schematicsheet>
    <chip {...sheet} name="UMCU" manufacturerPartNumber="RP2354B"
      supplierPartNumbers={{jlcpcb:["C39843328"]}} pcbX={-6} pcbY={10}
      schX={-8} schY={0} footprint={<ProcessorPads/>}
      pinLabels={Object.fromEntries(labels.map((label,i)=>[`pin${i+1}`,[label]]))}
      noConnect={["pin70","pin71","pin72","pin73","pin74"]}
      connections={Object.fromEntries(pins.flatMap((net,i)=>net ? [[`pin${i+1}`,`net.${net}`]]:[]))}/>
    {bypass.map(([pcbX,pcbY], i)=><capacitor {...supply} key={i} maxDecouplingTraceLength={i===4?4:2.5} name={`CMC${i+1}`}
      pcbX={pcbX} pcbY={pcbY} pcbRotation={pcbY<5?270:pcbY>15?90:pcbX>0?0:180}
      schX={i%7*2} schY={8-3*Math.floor(i/7)} schRotation={270}
      footprint="0402" capacitance="100nF" supplierPartNumbers={{jlcpcb:["C1525"]}}
      connections={{pin2:"net.GND"}}/>)}
    {/* Escape from the QFN first, then fan out to the local capacitors.
        Coordinates here are relative to UMCU, not to individual pads. */}
    {[
      [5,1,-5.8,2.2],[15,2,-5.8,-1.8],[24,3,-2.6,-5.8],
      [29,4,-0.6,-5.79],[41,5,5.8,-3.8],[50,6,5.59,-0.2],
      [60,7,5.59,3.8],[76,8,-2.2,5.8],[59,9,5.5,3.4],
      [68,10,1,5.45],[69,11,0.6,5.4],[10,12,-5.8,0.2],
      [32,13,0.6,-5.4],[51,14,5.39,0.2],
    ].map(([pin,cap,x,y])=><Fragment key={pin}><trace from={`UMCU.pin${pin}`} to={`CMC${cap}.pin1`}
      thickness={0.14} maxLength={2.5} pcbPath={[{x,y}]}/></Fragment>)}
    <trace from="UMCU.pin61" to="CMR2.pin1" thickness={0.14} maxLength={5}
      pcbPath={[{x:3.8,y:5.4},{x:4.6,y:5.4},{x:4.8,y:5.6},{x:4.8,y:7.03}]}/>
    <trace from="UMCU.pin62" to="CMR0.pin2" thickness={0.18} maxLength={2}
      pcbPath={[{x:3.4,y:5.55},{x:3.51,y:5.66}]}/>
    <trace from="UMCU.pin63" to="LMCU.pin1" thickness={0.18}
      pcbPath={[{x:3,y:7.97},{x:4,y:8.97}]}/>
    <trace from="UMCU.pin64" to="CMR0.pin1" thickness={0.18} maxLength={2}
      pcbPath={[{x:2.6,y:5.55},{x:2.49,y:5.66}]}/>
    <trace from="UMCU.pin65" to="CMR1.pin1" thickness={0.13} maxLength={4}
      pcbPath={[{x:2.2,y:5.43},{x:1.98,y:5.65},{x:1.98,y:6.75}]}/>
    <trace from="CMR1.pin1" to="LMCU.pin2" thickness={0.25} maxLength={3}
      pcbPath={[{x:-0.51,y:0.58},{x:-1,y:1.07}]}/>
    <trace from="CMR0.pin2" to="CMR1.pin2" thickness={0.25} maxLength={2}
      pcbPath={[{x:0.51,y:0.61}]}/>
    <trace from="CMR2.pin1" to="RMCAV.pin2" thickness={0.15} maxLength={2}
      pcbPath={[{x:-1,y:0}]}/>
    {/* RP2350 datasheet §6.3.8, figures 26–27. Keep LX between CIN
        and COUT pads. Marked end faces COUT positive (left), not LX. */}
    <keepout shape="rect" layers={["inner1"]} allowPlacements
      pcbX={-3} pcbY={16.65} width={0.65} height={2.9}/>
    <keepout shape="rect" layers={["inner1"]} allowPlacements
      pcbX={-3} pcbY={19.1} width={3.4} height={2.1}/>
    {/* Two adjacent switching return vias, independent RC filter return,
        and ground access immediately outside the exposed pad. */}
    {[[1.87,6.2],[-1.78,16.04],[-1.78,17.26],[0.55,16.59],[-6.5,12.25],[-5.5,12.25]].map(([x,y]) =>
      <Fragment key={y+":"+x}><via connectsTo="net.GND" pcbX={x} pcbY={y}
        holeDiameter={0.2} outerDiameter={0.45} fromLayer="top" toLayer="bottom" tented/></Fragment>)}
    <inductor {...supply} name="LMCU" inductance="3.3uH" pcbX={-3} pcbY={19.1} pcbRotation={180}
      schX={5} schY={2} manufacturerPartNumber="AOTA-B201610S3R3-101-T"
      supplierPartNumbers={{jlcpcb:["C42411119"]}}
      footprint={<footprint>
        <smtpad portHints={["pin1"]} pcbX={-1} pcbY={0} width={1} height={1.6} shape="rect"/>
        <smtpad portHints={["pin2"]} pcbX={1} pcbY={0} width={1} height={1.6} shape="rect"/>
        <silkscreencircle pcbX={0.9} pcbY={1.1} radius={0.13}/>
      </footprint>} connections={{pin1:"net.REG_LX",pin2:"net.CORE_1V1"}}/>
    <resistor {...supply} name="RMCAV" schRotation={270} resistance="33" footprint="0402" pcbX={-0.62} pcbY={19.3} pcbRotation={270}
      schX={0} schY={2} supplierPartNumbers={{jlcpcb:["C25105"]}}
      connections={{pin1:"net.V33",pin2:"net.REG_AVDD"}}/>
    {[0,1,2,3].map(i=>
      <capacitor {...supply} key={i} maxDecouplingTraceLength={i===2?5:3} name={`CMR${i}`} capacitance="4.7uF" footprint="0402" manufacturerPartNumber="CL05A475MP5NRNC"
        pcbX={[-3,-3,-0.62,-3][i]} pcbY={[16.04,17.26,17.1,3.65][i]} pcbRotation={i===2?270:0}
        schX={7+i*2} schY={2} schRotation={270} supplierPartNumbers={{jlcpcb:["C23733"]}}
        connections={{...(i===3 ? {pin1:"net.CORE_1V1"} : {}),pin2:"net.GND"}}/>)}
    <X322512MSB4SI {...clock} name="YMCU" pcbX={-6} pcbY={0} schX={2} schY={-2}
      connections={{pin1:"net.MCU_XIN",pin2:"net.GND",pin3:"net.MCU_XTAL",pin4:"net.GND"}}/>
    <resistor {...clock} name="RMCX" schRotation={180} footprint="0402" resistance="1k" pcbX={-3.2} pcbY={2.2}
      schX={5} schY={-2} supplierPartNumbers={{jlcpcb:["C11702"]}}
      connections={{pin1:"net.MCU_XOUT",pin2:"net.MCU_XTAL"}}/>
    {["MCU_XIN","MCU_XTAL"].map((net,i)=>
      <capacitor {...clock} key={net} name={`CMX${i}`} capacitance="18pF" footprint="0402"
        pcbX={-9+i*6} pcbY={0} schX={7+i*2} schY={-2} schRotation={270}
        supplierPartNumbers={{jlcpcb:["C1549"]}} connections={{pin1:`net.${net}`,pin2:"net.GND"}}/>)}
    {["DM","DP"].map((line,i)=>
      <resistor {...debug} key={line} name={`RMC${line}`} resistance="27" footprint="0402"
        pcbX={-4.1-i*1.1} pcbY={22.5} pcbRotation={90} schX={i*3} schY={-7}
        supplierPartNumbers={{jlcpcb:["C25100"]}}
        connections={{pin1:`net.MCU_${line}`,pin2:`net.USB_${line}`}}/>)}
    <resistor {...debug} name="RMCB" pcbRotation={180} resistance="1k" footprint="0402" pcbX={-9.8} pcbY={16.5}
      schX={6} schY={-7} supplierPartNumbers={{jlcpcb:["C11702"]}}
      connections={{pin1:"net.MCU_SS",pin2:"net.MCU_BOOT"}}/>
    {["BOOT","RUN"].map((action,i)=>
      <SKRPACE010 {...debug} key={action} name={`S${action}`} pcbX={-17} pcbY={21-6*i}
        schX={9+3*i} schY={-7}
        connections={{pin1:`net.MCU_${action}`,pin3:"net.GND"}}/>)}
    {["SWCLK_MCU","SWDIO_MCU","GND"].map((net,i)=>
      <testpoint {...debug} key={net} name={`TPMC${i}`} pcbX={-1+i*2.54} pcbY={2.5}
        schX={i*3} schY={-10} footprintVariant="pad" padShape="circle" padDiameter="1mm"
        connections={{pin1:`net.${net}`}}/>)}
  </>
}
