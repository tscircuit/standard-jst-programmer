import { Fragment } from "react";
const sheet = { schSheetName: "Analog" };
const supply = { pin1: "net.V33", pin2: "net.GND" };
const passive = { ...sheet, footprint: "0402" };

export function Analog() {
	return (
		<>
			<schematicsheet
				name="Analog"
				displayName="Flex voltage measurement"
				sheetSize="ANSI_B"
			/>
			<schematicsection name="Scan" displayName="P0–P15 analog taps" />
			<schematicsection name="Sense" displayName="H0–H3 rail dividers" />

			{[0, 1].map((bank) => {
				const y = -14 - 16 * bank;
				const sy = 6 - 12 * bank;
				const base = bank * 8;
				const taps = Array.from({ length: 8 }, (_, i) => `net.TAP${base + i}`);
				return (
					<Fragment key={bank}>
						{Array.from({ length: 8 }, (_, i) => (
							<resistor
								key={i}
								{...passive}
								name={`RT${base + i}`}
								resistance="10k"
								supplierPartNumbers={{ jlcpcb: ["C25744"] }}
								pcbX={30 + (i % 4) * 3}
								pcbY={y + (i < 4 ? 5.6 : -5.6)}
								pcbRotation={90}
								schSectionName="Scan"
								schX={i < 4 ? -19 : -10}
								schY={sy + 3.6 - 2.4 * (i % 4)}
								connections={{ pin1: `net.P${base + i}`, pin2: taps[i] }}
							/>
						))}
						{/* S0 is the low bit. ADC input n reads P[4*n + select]. */}
						<chip
							{...sheet}
							name={`UM${bank}`}
							manufacturerPartNumber="74HC4052PW,118"
							supplierPartNumbers={{ jlcpcb: ["C5646"] }}
							footprint="tssop16_p0.65mm_w4mm_pw0.343mm_pl1.7315mm_rounded0.1715mm_pin1location(leftside,bottom)"
							pcbX={34.5}
							pcbY={y}
							schSectionName="Scan"
							schX={-14.5}
							schY={sy}
							pinLabels={{
								pin1: "2Y0",
								pin2: "2Y2",
								pin3: "2Z",
								pin4: "2Y3",
								pin5: "2Y1",
								pin6: "nE",
								pin7: "VEE",
								pin8: "GND",
								pin9: "S1",
								pin10: "S0",
								pin11: "1Y3",
								pin12: "1Y0",
								pin13: "1Z",
								pin14: "1Y1",
								pin15: "1Y2",
								pin16: "VCC",
							}}
							connections={{
								pin12: taps[0],
								pin14: taps[1],
								pin15: taps[2],
								pin11: taps[3],
								pin13: `net.PADC${bank * 2}`,
								pin1: taps[4],
								pin5: taps[5],
								pin2: taps[6],
								pin4: taps[7],
								pin3: `net.PADC${bank * 2 + 1}`,
								pin6: "net.GND",
								pin7: "net.GND",
								pin8: "net.GND",
								pin9: "net.GP45",
								pin10: "net.GP44",
								pin16: "net.V33",
							}}
						/>
						<capacitor
							{...passive}
							name={`CM${bank}`}
							capacitance="100nF"
							supplierPartNumbers={{ jlcpcb: ["C1525"] }}
							pcbRotation={180} pcbX={29.5}
							pcbY={y + 2.87}
							schX={-14.5}
							schY={sy+3.6}
							schRotation={270}
							connections={supply}
						/>
					</Fragment>
				);
			})}
			{[0, 1, 2, 3].map((i) => {
				const x = 43 + 2.7 * i;
				const sx = 6 + 4 * i;
				const input = `net.HADC${i}`;
				const shunt = { pin1: input, pin2: "net.GND" };
				return (
					<Fragment key={i}>
						<resistor
							{...passive}
							name={`RH${i}`}
							resistance="100k"
							supplierPartNumbers={{ jlcpcb: ["C25741"] }}
							pcbX={x}
							pcbY={-35}
							schSectionName="Sense"
							schX={sx}
							schY={-5}
							schRotation={270}
							connections={{ pin1: `net.H${i}`, pin2: input }}
						/>
						<resistor
							{...passive}
							name={`RL${i}`}
							resistance="15k"
							supplierPartNumbers={{ jlcpcb: ["C25756"] }}
							pcbX={x}
							pcbY={-32}
							schSectionName="Sense"
							schX={sx - 1}
							schY={-9}
							schRotation={270}
							connections={shunt}
						/>
						<capacitor
							{...passive}
							name={`CH${i}`}
							capacitance="10nF"
							supplierPartNumbers={{ jlcpcb: ["C15195"] }}
							pcbX={x}
							pcbY={-29}
							schSectionName="Sense"
							schX={sx + 1}
							schY={-9}
							schRotation={270}
							connections={shunt}
						/>
					</Fragment>
				);
			})}
			{["P", "H"].map((kind, index) => {
				const x = 45 + 9 * index;
				const sx = 1 + 10 * index;
				return (
					<Fragment key={kind}>
						{/* ADDR tied to SDA for 0x4A or VDD for 0x49. ALERT/RDY is unused. */}
						<chip
							{...sheet}
							name={`UAD${kind}`}
							manufacturerPartNumber="ADS1115IDGSR"
							supplierPartNumbers={{ jlcpcb: ["C37593"] }}
							footprint="dfn10_pillpads_p0.5mm_w5.84mm_pw0.28mm_pl1.62mm_pin1location(leftside,bottom)"
							pcbX={x}
							pcbY={-22}
							schX={sx}
							schY={3}
							pinLabels={{
								pin1: "ADDR",
								pin2: "ALERT",
								pin3: "GND",
								pin4: "AIN0",
								pin5: "AIN1",
								pin6: "AIN2",
								pin7: "AIN3",
								pin8: "VDD",
								pin9: "SDA",
								pin10: "SCL",
							}}
							connections={{
								pin1: kind === "P" ? "net.GP20" : "net.V33",
								pin3: "net.GND",
								pin4: `net.${kind}ADC0`,
								pin5: `net.${kind}ADC1`,
								pin6: `net.${kind}ADC2`,
								pin7: `net.${kind}ADC3`,
								pin8: "net.V33",
								pin9: "net.GP20",
								pin10: "net.GP21",
							}}
						/>
						<capacitor
							{...passive}
							name={`CAD${kind}`}
							capacitance="100nF"
							supplierPartNumbers={{ jlcpcb: ["C1525"] }}
							pcbX={x + 0.5}
							pcbY={-18}
							schX={sx}
							schY={8}
							schRotation={270}
							connections={supply}
						/>
						<resistor
							{...passive}
							name={index ? "RMAINSCL" : "RMAINSDA"}
							resistance="4.7k"
							supplierPartNumbers={{ jlcpcb: ["C25900"] }}
							pcbX={x}
							pcbY={-14}
							schX={sx + 4}
							schY={8}
							schRotation={270}
							connections={{
								pin1: "net.V33",
								pin2: index ? "net.GP21" : "net.GP20",
							}}
						/>
					</Fragment>
				);
			})}
		</>
	);
}
