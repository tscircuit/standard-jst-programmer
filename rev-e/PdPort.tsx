import { AO3400 } from "./AO3400"
import { FUSB302BMPX } from "./FUSB302BMPX"
import { GT_USB_7010AN } from "./GT_USB_7010AN"
import { TPS259474LRPWR } from "./TPS259474LRPWR"

const gnd = "net.GND"
const parts = {
  "1k": "C11702", "2.2k": "C25879", "4.7k": "C25900", "10k": "C25744",
  "18k": "C25762", "133k": "C25753", "174k": "C26994", "470k": "C25790",
}
type R = [string, keyof typeof parts, string, string, number, number]
const caps = {
  "10nF": ["0402","C15195"], "100nF": ["0402","C1525"],
  "1uF": ["0603","C15849"], "4.7uF": ["1206","C12881"],
}
type C = [string, keyof typeof caps, string, number, number]

export function PdPort({input}: {input: boolean}) {
  const id = input ? "I" : "O"
  const x = input ? 22 : 45
  const schSheetName = input ? "PDIN" : "PDOUT"
  const onSheet = { schSheetName }
  const bus = input ? "net.PD_IN" : "net.PD_DUT"
  const vin = input ? bus : "net.PD_SRC"
  const vout = input ? "net.RAW" : bus
  const sense = input ? "net.GP42" : "net.GP41"
  const en = input ? "net.PDIN_EN" : "net.GP38"
  const ov = "net.PDOV" + id
  const il = "net.PDIL" + id
  const dv = "net.PDDV" + id
  const cc1 = "net.CC1" + id
  const cc2 = "net.CC2" + id
  const sda = input ? "net.GP16" : "net.GP18"
  const scl = input ? "net.GP17" : "net.GP19"
  const irq = input ? "net.GP22" : "net.GP23"
  const resistors: R[] = [
    ["SDA","4.7k","net.V33",sda,-9,29],
    ["SCL","4.7k","net.V33",scl,-9,27.4],
    ["INT","4.7k","net.V33",irq,-9,25.8],
    ["IL","1k",il,gnd,5.65,28.3],
    ["OV",input ? "174k" : "133k",vin,ov,0,27],
    ["OG","10k",ov,gnd,0,25.5],
    ["SNS","18k",vout,sense,6,24],
    ["GND","2.2k",sense,gnd,6,22.4],
  ]
  if(input) {
    // TPS25947 §6.3 note 2 recommends at least 350 kΩ from IN to EN above 5 V.
    resistors.push(["UV","470k",bus,en,0,30.3])
  } else {
    resistors.push(["EN","4.7k",en,gnd,0,29.5],["DIS","10k","net.GP39",gnd,1,21])
  }
  const capacitors: C[] = [
    ["DD","100nF","net.V33",-4,24],
    ["VC","1uF","net.V5",-4,30],
    ["DV","10nF",dv,5.65,26.6],
    ["SNS","10nF",sense,6,20.8],
    ["BUS","4.7uF",bus,7.8,31.2],
  ]
  return <>
    <schematicsheet name={schSheetName} displayName={input ? "PD input" : "PD target"} sheetSize="ANSI_B" />
    <GT_USB_7010AN {...onSheet} name={"J"+id} pcbX={x} pcbY={35.8} pcbRotation={180}
      schX={-16} schY={7} connections={{
        pin13:gnd,pin14:gnd,pin15:gnd,pin16:gnd,pin17:gnd,pin18:gnd,
        pin19:bus,pin28:bus,pin22:cc1,pin27:cc2
      }}/>
    {/* Use integrated dead-battery terminations on the input. Configure the output as source only. */}
    <FUSB302BMPX {...onSheet} name={"UF"+id} pcbX={x-4} pcbY={27}
      schX={-5} schY={7} connections={{
        pin1:cc2,pin2:bus,pin3:"net.V33",pin4:"net.V33",pin5:irq,pin6:scl,pin7:sda,
        pin8:gnd,pin9:gnd,pin10:cc1,pin11:cc1,pin12:"net.V5",pin13:"net.V5",pin14:cc2,pin15:gnd,
      }}/>
    {/* PG unused, ITIMER open for minimum overcurrent blanking. */}
    <TPS259474LRPWR {...onSheet} name={input?"UEIN":"UEOUT"} pcbX={x+3} pcbY={28}
      schX={8} schY={7} connections={{
        pin1:en,pin2:ov,pin4:gnd,pin5:vin,pin6:vout,pin7:dv,pin8:gnd,pin9:il
      }}/>
    {resistors.map(([suffix,value,a,b,dx,y],i)=>
      <resistor {...onSheet} key={suffix} name={"RPD"+id+suffix} resistance={value} footprint="0402"
        supplierPartNumbers={{jlcpcb:[parts[value]]}} connections={{pin1:a,pin2:b}}
        pcbX={x+dx} pcbY={y} schX={-17+i%6*6.5} schY={-Math.floor(i/6)*4}/>)}
    {capacitors.map(([suffix,value,a,dx,y],i)=>
      <capacitor {...onSheet} key={suffix} name={"CPD"+id+suffix} capacitance={value} footprint={caps[value][0]}
        supplierPartNumbers={{jlcpcb:[caps[value][1]]}} connections={{pin1:a,pin2:gnd}}
        pcbX={x+dx} pcbY={y} schX={-17+i*6.5} schY={-8}/>)}
    {!input && <>
      <resistor {...onSheet} name="RPD" resistance="680" footprint="2512"
        supplierPartNumbers={{jlcpcb:["C2999607"]}} connections={{pin1:bus,pin2:"net.PD_BLEED"}}
        pcbX={55.9} pcbY={27} schX={17} schY={8}/>
      <AO3400 {...onSheet} name="QPD" pcbX={55.5} pcbY={22} schX={17} schY={4}
        connections={{pin1:"net.GP39",pin2:gnd,pin3:"net.PD_BLEED"}}/>
    </>}
  </>
}
