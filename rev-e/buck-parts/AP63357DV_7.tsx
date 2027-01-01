import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["VIN"],
  pin2: ["EN"],
  pin3: ["FB"],
  pin4: ["COMP"],
  pin5: ["PG"],
  pin6: ["BST"],
  pin7: ["NC"],
  pin8: ["GND"],
  pin9: ["SW"]
} as const

const pinAttributes = {
  pin1: {requiresPower: true},
  pin7: {doNotConnect: true},
  pin8: {requiresGround: true}
} as const

export const AP63357DV_7 = (props: ChipProps<typeof pinLabels>) => {
  return (
    <chip
      pinLabels={pinLabels}
      pinAttributes={pinAttributes}
      supplierPartNumbers={{
  "jlcpcb": [
    "C2158014"
  ]
}}
      manufacturerPartNumber="AP63357DV-7"
      footprint={<footprint>
        <smtpad portHints={["pin1"]} pcbX="-0.5349494mm" pcbY="-0.749935mm" width="1.499997mm" height="0.7500112mm" shape="rect" />
<smtpad portHints={["pin2"]} pcbX="0.5150866mm" pcbY="-0.850011mm" width="0.1999996mm" height="0.5999988mm" shape="rect" />
<smtpad portHints={["pin3"]} pcbX="0.9651746mm" pcbY="-0.850011mm" width="0.1999996mm" height="0.5999988mm" shape="rect" />
<smtpad portHints={["pin4"]} pcbX="1.4150086mm" pcbY="-0.850011mm" width="0.1999996mm" height="0.5999988mm" shape="rect" />
<smtpad portHints={["pin5"]} pcbX="1.4150086mm" pcbY="0.850011mm" width="0.1999996mm" height="0.5999988mm" shape="rect" />
<smtpad portHints={["pin6"]} pcbX="0.9651746mm" pcbY="0.850011mm" width="0.1999996mm" height="0.5999988mm" shape="rect" />
<smtpad portHints={["pin7"]} pcbX="0.5150866mm" pcbY="0.850011mm" width="0.1999996mm" height="0.5999988mm" shape="rect" />
<smtpad portHints={["pin8"]} pcbX="-0.5349494mm" pcbY="0.749935mm" width="1.499997mm" height="0.7500112mm" shape="rect" />
<smtpad portHints={["pin9"]} pcbX="-0.6500114mm" pcbY="-0.000127mm" width="1.729994mm" height="0.350012mm" shape="rect" />
<silkscreenpath route={[{"x":1.740026999999941,"y":1.1430000000001428},{"x":1.740026999999941,"y":-1.1429999999999154}]} />
<silkscreenpath route={[{"x":-1.4649704000000838,"y":-1.0159999999999627},{"x":-1.4649704000000838,"y":-1.1429999999999154}]} />
<silkscreenpath route={[{"x":-1.4649704000000838,"y":-0.3791457999999466},{"x":-1.4649704000000838,"y":-1.0159999999999627},{"x":-1.4641067999999677,"y":-1.0159999999999627}]} />
<silkscreenpath route={[{"x":-1.4649704000000838,"y":1.1430000000001428},{"x":-1.4649704000000838,"y":0.37914580000006026}]} />
<silkscreencircle pcbX="-1.7974056mm" pcbY="-1.4048232mm" radius="0.212471mm" />
<silkscreentext text="{NAME}" pcbX="-0.1285494mm" pcbY="2.156589mm" anchorAlignment="center" fontSize="1mm" />
<courtyardoutline outline={[{"x":-1.7650083999999424,"y":1.400010400000042},{"x":1.8935578000000532,"y":1.400010400000042},{"x":1.8935578000000532,"y":-1.400010400000042},{"x":-1.7650083999999424,"y":-1.400010400000042},{"x":-1.7650083999999424,"y":1.400010400000042}]} />
      </footprint>}
      cadModel={{
        objUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C2158014.obj?uuid=a70b1172a08348aba9bc533cc3c99f79",
        stepUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C2158014.step?uuid=a70b1172a08348aba9bc533cc3c99f79",
        pcbRotationOffset: 0,
        modelOriginPosition: { x: -0.14406079999993193, y: 0, z: -0.02 },
      }}
      {...props}
    />
  )
}