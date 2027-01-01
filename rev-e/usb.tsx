import { AO3400A } from "./AO3400A";
import { GT_USB_7010AN } from "./GT_USB_7010AN";
import { TMUX1574PWR } from "./TMUX1574PWR";
import { CH334F } from "./usb-parts/CH334F";
import { TPS25821DSSR } from "./usb-parts/TPS25821DSSR";
import { X322512MSB4SI } from "./usb-parts/X322512MSB4SI";

const sheet = "USB";
const ground = "net.GND";
const ports = [
	{ name: "JH", x: -47, schX: -17 },
	{ name: "JD", x: -30, schX: 17 },
] as const;

// Name, value, supplier ID, nets, footprint position, schematic position
const resistors = [
	["RCC0", "5.1k", "C25905", "JH_CC1", "GND", -51, 30, -19, 2],
	["RCC1", "5.1k", "C25905", "JH_CC2", "GND", -43, 30, -15, 2],
	["RHL", "10k", "C25744", "JH_VBUS", "GND", -57, 29, -19, -1],
	["RHS", "10k", "C25744", "HUB33", "HOST_ABSENT", -57, 19, -15, -1],
	["ROC", "10k", "C25744", "HUB33", "HUB_OC_N", -51, 20, -11, 2],
	["RSELF", "10k", "C25744", "HUB33", "HUB_SELF", -51, 25, -7, 2],
	["RDO", "4.7k", "C25900", "V33", "GP34", -37, 26, 2, 2],
	["RDE", "4.7k", "C25900", "GP35", "GND", -26, 18, 16, -5],
	["RDR", "100k", "C852472", "UP_REF", "GND", -26, 21, 16, -7],
	["RJDFAULT", "10k", "C25744", "V33", "GP46", -26, 16, 16, -9],
	["RDATAU", "18k", "C25762", "JD_VBUS", "GP40", -25, 30, 15, 2],
	["RDATAL", "10k", "C25744", "GP40", "GND", -25, 28, 19, 2],
] as const;

const caps = [
	["CHB", "4.7uF", "C19666", "0603", "V5", -51.7, 23, -11, -3],
	["CHU", "1uF", "C15849", "0603", "HUB33", -51.7, 21.35, -8, -3],
	["CHY0", "18pF", "C1549", "0402", "HUB_XI", -44, 16, -11, -7],
	["CHY1", "18pF", "C1549", "0402", "HUB_XO", -50, 16, -8, -7],
	["CUD", "100nF", "C1525", "0402", "V33", -39, 26, 5, 2],
	["CDI", "100nF", "C1525", "0402", "V5", -31, 16, 8, -8],
	["CDO", "4.7uF", "C19666", "0603", "JD_VBUS", -33, 30, 12, 2],
	["CDATAF", "10nF", "C15195", "0402", "GP40", -25, 26, 19, -1],
] as const;

export function Usb() {
	return (
		<>
			<schematicsheet
				name={sheet}
				displayName="USB hub and switched data port"
				sheetSize="ANSI_B"
			/>
			{ports.map(({ name, x, schX }) => (
				<GT_USB_7010AN
					key={name}
					name={name}
					pcbX={x}
					pcbY={35.8}
					pcbRotation={180}
					schSheetName={sheet}
					schX={schX}
					schY={8}
					connections={{
						GND1: ground,
						GND2: ground,
						GND3: ground,
						GND4: ground,
						GND5: ground,
						GND6: ground,
						VBUS1: `net.${name}_VBUS`,
						VBUS2: `net.${name}_VBUS`,
						CC1: `net.${name}_CC1`,
						CC2: `net.${name}_CC2`,
						DP1: `net.${name}_DP`,
						DP2: `net.${name}_DP`,
						DN1: `net.${name}_DM`,
						DN2: `net.${name}_DM`,
					}}
				/>
			))}
			{/* Self-powered hub. Its 3.3 V LDO output stays separate from the fixture regulator. */}
			<CH334F
				name="UH"
				pcbX={-47}
				pcbY={22}
				schSheetName={sheet}
				schX={-8}
				schY={8}
				connections={{
					GND: ground,
					V5: "net.V5",
					VDD33: "net.HUB33",
					PSELF: "net.HUB_SELF",
					N_OVCUR: "net.HUB_OC_N",
					N_RESET: "net.HUB_RESET_N",
					XI: "net.HUB_XI",
					XO: "net.HUB_XO",
					DPU: "net.JH_DP",
					DMU: "net.JH_DM",
					DP1: "net.USB_DP",
					DM1: "net.USB_DM",
					DP2: "net.HUB_DUT_DP",
					DM2: "net.HUB_DUT_DM",
				}}
			/>
			<X322512MSB4SI
				name="YH"
				loadCapacitance="12pF"
				pcbX={-47}
				pcbY={16}
				pcbRotation={180}
				schSheetName={sheet}
				schX={-9.5}
				schY={-5}
				connections={{
					pin1: "net.HUB_XI",
					pin3: "net.HUB_XO",
					pin2: ground,
					pin4: ground,
				}}
			/>
			{/* Keep UH in reset with upstream VBUS absent. JH never powers V5. */}
			<AO3400A
				name="QHS"
				pcbX={-55}
				pcbY={26}
				schSheetName={sheet}
				schX={-19}
				schY={-4}
				connections={{ G: "net.JH_VBUS", S: ground, D: "net.HOST_ABSENT" }}
			/>
			<AO3400A
				name="QHR"
				pcbX={-55}
				pcbY={22}
				schSheetName={sheet}
				schX={-15}
				schY={-4}
				connections={{ G: "net.HOST_ABSENT", S: ground, D: "net.HUB_RESET_N" }}
			/>
			<TMUX1574PWR
				name="UD"
				pcbX={-38}
				pcbY={22}
				pcbRotation={90}
				schSheetName={sheet}
				schX={3}
				schY={8}
				connections={{
					VDD: "net.V33",
					GND: ground,
					SEL: ground,
					N_EN: "net.GP34",
					D1: "net.HUB_DUT_DP",
					D2: "net.HUB_DUT_DM",
					S1A: "net.JD_DP",
					S2A: "net.JD_DM",
				}}
			/>
			{/* CHG low advertises default current. Monitor JD separately from hub-wide OC. */}
			<TPS25821DSSR
				name="UP"
				pcbX={-30}
				pcbY={19}
				schSheetName={sheet}
				schX={10}
				schY={-3}
				connections={{
					IN1: "net.V5",
					IN2: "net.V5",
					CHG: ground,
					EN: "net.GP35",
					N_FAULT: "net.GP46",
					REF: "net.UP_REF",
					CC1: "net.JD_CC1",
					CC2: "net.JD_CC2",
					GND1: ground,
					GND2: ground,
					OUT: "net.JD_VBUS",
				}}
			/>
			{resistors.map(([name, resistance, id, a, b, pcbX, pcbY, schX, schY]) => (
				<resistor
					key={name}
					name={name}
					footprint="0402"
					resistance={resistance}
					supplierPartNumbers={{ jlcpcb: [id] }}
					pcbX={pcbX}
					pcbY={pcbY}
					schSheetName={sheet}
					schX={schX}
					schY={schY}
					connections={{ pin1: `net.${a}`, pin2: `net.${b}` }}
				/>
			))}
			{caps.map(
				([name, capacitance, id, footprint, net, pcbX, pcbY, schX, schY]) => (
					<capacitor
						key={name}
						name={name}
						footprint={footprint}
						capacitance={capacitance}
						supplierPartNumbers={{ jlcpcb: [id] }}
						pcbX={pcbX}
						pcbY={pcbY}
						schSheetName={sheet}
						schX={schX}
						schY={schY}
						connections={{ pin1: `net.${net}`, pin2: ground }}
					/>
				),
			)}
			{/* TPS25821 section 8.2.1.1 recommends 120 uF on IN. Check effective C at 5 V. */}
			{Array.from({ length: 6 }, (_, i) => (
				<capacitor
					key={i}
					name={`CUSBIN${i}`}
					capacitance="22uF"
					footprint="1206"
					supplierPartNumbers={{ jlcpcb: ["C12891"] }}
					pcbX={-35 + 5 * (i % 3)}
					pcbY={13 - 3 * Math.floor(i / 3)}
					schSheetName={sheet}
					schX={-7 + i * 3}
					schY={-11}
					connections={{ pin1: "net.V5", pin2: ground }}
				/>
			))}
		</>
	);
}
