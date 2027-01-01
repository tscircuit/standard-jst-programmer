import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin13: ["GND4"],
  pin14: ["GND3"],
  pin15: ["GND5"],
  pin16: ["GND6"],
  pin17: ["GND1","B1A12"],
  pin18: ["GND2","A1B12"],
  pin19: ["VBUS1","A4B9"],
  pin20: ["DP1","A6"],
  pin21: ["DN2","B7"],
  pin22: ["CC1","A5"],
  pin23: ["SBU2","B8"],
  pin24: ["DN1","A7"],
  pin25: ["DP2","B6"],
  pin26: ["SBU1","A8"],
  pin27: ["CC2","B5"],
  pin28: ["VBUS2","B4A9"]
} as const

const pinAttributes = {
  pin13: {requiresGround: true},
  pin14: {requiresGround: true},
  pin15: {requiresGround: true},
  pin16: {requiresGround: true}
} as const

export const GT_USB_7010AN = (props: ChipProps<typeof pinLabels>) => {
  return (
    <chip
      pinLabels={pinLabels}
      pinAttributes={pinAttributes}
      supplierPartNumbers={{
  "jlcpcb": [
    "C963370"
  ]
}}
      manufacturerPartNumber="GT-USB-7010AN"
      footprint={<footprint>
        <hole pcbX="-2.890012mm" pcbY="1.0449624mm" diameter="0.649986mm" />
<hole pcbX="2.890012mm" pcbY="1.0449624mm" diameter="0.649986mm" />
<platedhole  portHints={["pin14"]} pcbX="4.320032mm" pcbY="1.5450884mm" holeWidth="0.5999988mm" holeHeight="1.700022mm" outerWidth="0.999998mm" outerHeight="2.0999958mm" shape="pill" />
<platedhole  portHints={["pin13"]} pcbX="-4.320032mm" pcbY="1.5450884mm" holeWidth="0.5999988mm" holeHeight="1.6999966mm" outerWidth="0.999998mm" outerHeight="2.0999958mm" shape="pill" />
<platedhole  portHints={["pin15"]} pcbX="-4.320032mm" pcbY="-2.6349896mm" holeWidth="0.5999988mm" holeHeight="1.3999972mm" outerWidth="0.999998mm" outerHeight="1.7999964mm" shape="pill" />
<platedhole  portHints={["pin16"]} pcbX="4.320032mm" pcbY="-2.6349896mm" holeWidth="0.5999988mm" holeHeight="1.3999972mm" outerWidth="0.999998mm" outerHeight="1.7999964mm" shape="pill" />
<smtpad portHints={["pin17"]} pcbX="3.199892mm" pcbY="2.1099844mm" width="0.5999988mm" height="1.1500104mm" shape="rect" />
<smtpad portHints={["pin18"]} pcbX="-3.199892mm" pcbY="2.1099844mm" width="0.5999988mm" height="1.1500104mm" shape="rect" />
<smtpad portHints={["pin19"]} pcbX="-2.400046mm" pcbY="2.1099844mm" width="0.5999988mm" height="1.1500104mm" shape="rect" />
<smtpad portHints={["pin20"]} pcbX="-0.249936mm" pcbY="2.1099844mm" width="0.2999994mm" height="1.1500104mm" shape="rect" />
<smtpad portHints={["pin21"]} pcbX="-0.750062mm" pcbY="2.1099844mm" width="0.2999994mm" height="1.1500104mm" shape="rect" />
<smtpad portHints={["pin22"]} pcbX="-1.249934mm" pcbY="2.1099844mm" width="0.2999994mm" height="1.1500104mm" shape="rect" />
<smtpad portHints={["pin23"]} pcbX="-1.75006mm" pcbY="2.1099844mm" width="0.2999994mm" height="1.1500104mm" shape="rect" />
<smtpad portHints={["pin24"]} pcbX="0.249936mm" pcbY="2.1099844mm" width="0.2999994mm" height="1.1500104mm" shape="rect" />
<smtpad portHints={["pin25"]} pcbX="0.750062mm" pcbY="2.1099844mm" width="0.2999994mm" height="1.1500104mm" shape="rect" />
<smtpad portHints={["pin26"]} pcbX="1.249934mm" pcbY="2.1099844mm" width="0.2999994mm" height="1.1500104mm" shape="rect" />
<smtpad portHints={["pin27"]} pcbX="1.75006mm" pcbY="2.1099844mm" width="0.2999994mm" height="1.1500104mm" shape="rect" />
<smtpad portHints={["pin28"]} pcbX="2.400046mm" pcbY="2.1099844mm" width="0.5999988mm" height="1.1500104mm" shape="rect" />
<silkscreenpath route={[{"x":4.499990999999909,"y":-1.5263811999998325},{"x":4.499990999999909,"y":0.28649300000006406}]} />
<silkscreenpath route={[{"x":-4.499991000000023,"y":-3.7434964000000264},{"x":-4.499991000000023,"y":-5.234933599999977},{"x":4.499990999999909,"y":-5.234933599999977},{"x":4.499990999999909,"y":-3.7434964000000264}]} />
<silkscreenpath route={[{"x":-4.499991000000023,"y":0.28646760000003724},{"x":-4.499991000000023,"y":-1.5263811999998325}]} />
<silkscreentext text="{NAME}" pcbX="0mm" pcbY="3.7660664mm" anchorAlignment="center" fontSize="1mm" />
<courtyardoutline outline={[{"x":-5.070031000000085,"y":2.9349895999999944},{"x":5.070030999999972,"y":2.9349895999999944},{"x":5.070030999999972,"y":-5.432482600000071},{"x":-5.070031000000085,"y":-5.432482600000071},{"x":-5.070031000000085,"y":2.9349895999999944}]} />
      </footprint>}
      cadModel={{
        objUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C963370.obj?uuid=b21d4b26239b4251983cacb06d047e3c",
        stepUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C963370.step?uuid=b21d4b26239b4251983cacb06d047e3c",
        pcbRotationOffset: 0,
        modelOriginPosition: { x: 0, y: 1.5424915999999256, z: -1.6299892000000002 },
      }}
      {...props}
    />
  )
}