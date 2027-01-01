import { TMUX1574PWR } from "./TMUX1574PWR";
import {
	StandardJstSwdResetSide,
	StandardJstSwdSide,
	StandardJstUartSide,
} from "../connectors";

const sheet = { schSheetName: "JST" };
const fet = {
	...sheet,
	manufacturerPartNumber: "AO3400",
	supplierPartNumbers: { jlcpcb: ["C20634976"] },
	footprint: "sot23",
	pinLabels: { pin1: ["G"], pin2: ["S"], pin3: ["D"] },
};
const control = {
	...sheet,
	footprint: "0402",
	resistance: "4.7k",
	supplierPartNumbers: { jlcpcb: ["C25900"] },
};
const ports = {
	...sheet,
	pcbY: -36.6,
	pcbStyle: { silkscreenTextVisibility: "hidden" as const },
};

export function Jst() {
	return (
		<>
			<schematicsheet name="JST" displayName="SWD and UART isolation" />
			{/* Only J3 supplies TARGET. J1 and J3 share SWD, use one at a time. */}
			<StandardJstSwdSide
				{...ports}
				name="J1"
				pcbX={-49.4}
				schX={10}
				schY={6}
				connections={{ SWCLK: "net.JCLK", GND: "net.GND", SWDIO: "net.JDIO" }}
			/>
			<StandardJstSwdResetSide
				{...ports}
				name="J3"
				pcbX={-41}
				schX={10}
				schY={0}
				connections={{
					VOUT: "net.TARGET",
					SWDIO: "net.JDIO",
					GND: "net.GND",
					SWCLK: "net.JCLK",
					NRST: "net.JRST",
				}}
			/>
			<StandardJstUartSide
				{...ports}
				name="J5"
				role="host"
				pcbX={-32.5}
				schX={10}
				schY={-5}
				connections={{ TX: "net.JTX", GND: "net.GND", RX: "net.JRX" }}
			/>
			<silkscreentext text="J1 SWD" pcbX={-49.4} pcbY={-32} fontSize={0.8} />
			<silkscreentext
				text="J3 PWR + SWD"
				pcbX={-41}
				pcbY={-32}
				fontSize={0.8}
			/>
			<silkscreentext
				text="J5 TX G RX"
				pcbX={-32.5}
				pcbY={-32}
				fontSize={0.8}
			/>

			{/* TI PW0016A land pattern. SEL low connects the A inputs. */}
			<TMUX1574PWR
				{...sheet}
				name="UJ"
				pcbRotation={270}
				pcbX={-43.5}
				pcbY={-20}
				schX={-4}
				schY={3}
				connections={{
					SEL: "net.GND",
					N_EN: "net.GP29",
					VDD: "net.V33",
					GND: "net.GND",
					S1A: "net.GP26",
					D1: "net.CLK_OUT",
					S2A: "net.GP27",
					D2: "net.DIO_OUT",
					S3A: "net.GP24",
					D3: "net.TX_OUT",
					S4A: "net.GP25",
					D4: "net.RX_IN",
				}}
			/>
			<capacitor
				{...sheet}
				name="CUJ"
				footprint="0402"
				capacitance="100nF"
				supplierPartNumbers={{ jlcpcb: ["C1525"] }}
				pcbX={-38.8}
				pcbY={-17.725}
				pcbRotation={90}
				schX={-10}
				schY={6}
				schRotation={270}
				connections={{ pin1: "net.V33", pin2: "net.GND" }}
			/>
			<resistor
				{...control}
				name="RJoff"
				pcbX={-38.5}
				pcbY={-20}
				schX={-10}
				schY={2}
				schRotation={270}
				connections={{ pin1: "net.V33", pin2: "net.GP29" }}
			/>
			{[
				["CLK_OUT", "JCLK", -49, -22],
				["DIO_OUT", "JDIO", -49, -24],
				["TX_OUT", "JTX", -38, -23],
				["RX_IN", "JRX", -38, -21.5],
				["RST_OD", "JRST", -43, -29],
			].map(([from, to, x, y], i) => (
				<resistor
					{...sheet}
					name={`RJ${i}`}
					key={from}
					footprint="0402"
					resistance="100"
					supplierPartNumbers={{ jlcpcb: ["C25076"] }}
					pcbRotation={i < 2 ? 180 : 0}
					pcbX={Number(x)}
					pcbY={Number(y)}
					schX={3}
					schY={7 - i * 3}
					connections={{ pin1: `net.${from}`, pin2: `net.${to}` }}
				/>
			))}
			{/* GP28 high asserts reset. GP29 high clamps the gate and releases reset. */}
			<resistor
				{...control}
				name="RJgate"
				pcbX={-52}
				pcbY={-25}
				schX={-10}
				schY={-3}
				connections={{ pin1: "net.GP28", pin2: "net.JGATE" }}
			/>
			<resistor
				{...sheet}
				name="RJdown"
				footprint="0402"
				resistance="100k"
				supplierPartNumbers={{ jlcpcb: ["C852472"] }}
				pcbX={-49}
				pcbY={-25.5}
				schX={-10}
				schY={-6}
				schRotation={270}
				connections={{ pin1: "net.JGATE", pin2: "net.GND" }}
			/>
			<chip
				{...fet}
				name="QJlock"
				pcbX={-52}
				pcbY={-28}
				schX={-6}
				schY={-5}
				connections={{ G: "net.GP29", S: "net.GND", D: "net.JGATE" }}
			/>
			<chip
				{...fet}
				name="QJreset"
				pcbX={-46.9}
				pcbY={-28}
				schX={-2}
				schY={-5}
				connections={{ G: "net.JGATE", S: "net.GND", D: "net.RST_OD" }}
			/>
		</>
	);
}
