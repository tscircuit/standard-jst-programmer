import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["CC21"],
  pin2: ["VBUS"],
  pin3: ["VDD1"],
  pin4: ["VDD2"],
  pin5: ["INT_N"],
  pin6: ["SCL"],
  pin7: ["SDA"],
  pin8: ["GND1"],
  pin9: ["GND2"],
  pin10: ["CC11"],
  pin11: ["CC12"],
  pin12: ["VCONN1"],
  pin13: ["VCONN2"],
  pin14: ["CC22"],
  pin15: ["EP"]
} as const

const pinAttributes = {
  pin2: {isInput: true},
  pin8: {requiresGround: true},
  pin9: {requiresGround: true},
  pin1: {isBidirectional: true, providesPower: true},
  pin3: {requiresPower: true, shouldHaveDecouplingCapacitor: true},
  pin4: {requiresPower: true, shouldHaveDecouplingCapacitor: true},
  pin5: {isOutput: true, needsExternalPullup: true, canUseOpenDrain: true},
  pin6: {isInput: true, capabilities: ["i2c_scl"], needsExternalPullup: true},
  pin7: {isBidirectional: true, capabilities: ["i2c_sda"], needsExternalPullup: true, canUseOpenDrain: true},
  pin10: {isBidirectional: true, providesPower: true},
  pin11: {isBidirectional: true, providesPower: true},
  pin12: {requiresPower: true},
  pin13: {requiresPower: true},
  pin14: {isBidirectional: true, providesPower: true},
  pin15: {requiresGround: true}
} satisfies NonNullable<ChipProps["pinAttributes"]>

export const FUSB302BMPX = (props: ChipProps<typeof pinLabels>) => {
  return (
    <chip
      pinLabels={pinLabels}
      pinAttributes={pinAttributes}
      supplierPartNumbers={{
  "jlcpcb": [
    "C132291"
  ]
}}
      manufacturerPartNumber="FUSB302BMPX"
      footprint={<footprint>
        <smtpad portHints={["pin1"]} pcbX="-0.499872mm" pcbY="-1.177544mm" width="0.2800096mm" height="0.5050028mm" shape="rect" />
<smtpad portHints={["pin2"]} pcbX="0mm" pcbY="-1.177544mm" width="0.2800096mm" height="0.5050028mm" shape="rect" />
<smtpad portHints={["pin3"]} pcbX="0.500126mm" pcbY="-1.177544mm" width="0.2800096mm" height="0.5050028mm" shape="rect" />
<smtpad portHints={["pin4"]} pcbX="1.177544mm" pcbY="-0.750062mm" width="0.5050028mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin5"]} pcbX="1.177544mm" pcbY="-0.249936mm" width="0.5050028mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin6"]} pcbX="1.177544mm" pcbY="0.249936mm" width="0.5050028mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin7"]} pcbX="1.177544mm" pcbY="0.750062mm" width="0.5050028mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin8"]} pcbX="0.500126mm" pcbY="1.177544mm" width="0.2800096mm" height="0.5050028mm" shape="rect" />
<smtpad portHints={["pin9"]} pcbX="0mm" pcbY="1.177544mm" width="0.2800096mm" height="0.5050028mm" shape="rect" />
<smtpad portHints={["pin10"]} pcbX="-0.499872mm" pcbY="1.177544mm" width="0.2800096mm" height="0.5050028mm" shape="rect" />
<smtpad portHints={["pin11"]} pcbX="-1.177544mm" pcbY="0.750062mm" width="0.5050028mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin12"]} pcbX="-1.177544mm" pcbY="0.249936mm" width="0.5050028mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin13"]} pcbX="-1.177544mm" pcbY="-0.249936mm" width="0.5050028mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin14"]} pcbX="-1.177544mm" pcbY="-0.750062mm" width="0.5050028mm" height="0.2800096mm" shape="rect" />
<smtpad portHints={["pin15"]} pcbX="0mm" pcbY="0mm" width="1.3750036mm" height="1.3750036mm" shape="rect" />
<silkscreenpath route={[{"x":-1.326210200000105,"y":1.0804906000000756},{"x":-1.326210200000105,"y":1.326210200000105},{"x":-0.830503799999974,"y":1.326210200000105}]} />
<silkscreenpath route={[{"x":1.3262101999999913,"y":1.0804906000000756},{"x":1.3262101999999913,"y":1.326210200000105},{"x":0.830503799999974,"y":1.326210200000105}]} />
<silkscreenpath route={[{"x":-1.326210200000105,"y":-1.0804906000000756},{"x":-1.326210200000105,"y":-1.326210200000105},{"x":-0.830503799999974,"y":-1.326210200000105}]} />
<silkscreenpath route={[{"x":1.3262101999999913,"y":-1.0804906000000756},{"x":1.3262101999999913,"y":-1.326210200000105},{"x":0.830503799999974,"y":-1.326210200000105}]} />
<silkscreencircle pcbX="-0.499872mm" pcbY="-1.729994mm" radius="0.07493mm" />
<silkscreentext text="{NAME}" pcbX="0.0127mm" pcbY="2.4224mm" anchorAlignment="center" fontSize="1mm" />
<courtyardoutline outline={[{"x":-1.68004540000004,"y":1.68004540000004},{"x":1.68004540000004,"y":1.68004540000004},{"x":1.68004540000004,"y":-1.68004540000004},{"x":-1.68004540000004,"y":-1.68004540000004},{"x":-1.68004540000004,"y":1.68004540000004}]} />
      </footprint>}
      cadModel={{
        objUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C132291.obj?uuid=15f87957851c46e8a4907d2de7265707",
        stepUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C132291.step?uuid=15f87957851c46e8a4907d2de7265707",
        pcbRotationOffset: 0,
        modelOriginPosition: { x: 0, y: 0.000012700000070253736, z: 0 },
      }}
      {...props}
    />
  )
}