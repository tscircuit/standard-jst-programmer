import type { InductorProps } from "@tscircuit/props"

export const XR0630_4R7M = (props: Omit<InductorProps, "inductance">) => {
  return (
    <inductor
      inductance="4.7uH"
      supplierPartNumbers={{
  "jlcpcb": [
    "C5307631"
  ]
}}
      manufacturerPartNumber="XR0630-4R7M"
      footprint={<footprint>
        <smtpad portHints={["pin1"]} pcbX="-2.999994mm" pcbY="0mm" width="2.3999952mm" height="3.1999936mm" shape="rect" />
<smtpad portHints={["pin2"]} pcbX="2.999994mm" pcbY="0mm" width="2.3999952mm" height="3.1999936mm" shape="rect" />
<silkscreenpath route={[{"x":-3.5000946000000113,"y":2.0811489999998685},{"x":-3.5000946000000113,"y":3.2999933999999485},{"x":3.4799015999999483,"y":3.2999933999999485},{"x":3.499891400000024,"y":3.2800035999999864}]} />
<silkscreenpath route={[{"x":3.499891400000024,"y":-2.081148999999982},{"x":3.499891400000024,"y":-3.2999933999999485},{"x":-3.490087000000017,"y":-3.2999933999999485},{"x":-3.5000946000000113,"y":-3.2999933999999485},{"x":-3.5000946000000113,"y":-2.081148999999982}]} />
<silkscreenpath route={[{"x":3.499891400000024,"y":3.2999933999999485},{"x":3.499891400000024,"y":2.0811489999998685}]} />
<silkscreentext text="{NAME}" pcbX="-0.00381mm" pcbY="4.302mm" anchorAlignment="center" fontSize="1mm" />
<courtyardoutline outline={[{"x":-4.449991599999862,"y":3.5499933999999485},{"x":4.449991599999862,"y":3.5499933999999485},{"x":4.449991599999862,"y":-3.5499933999999485},{"x":-4.449991599999862,"y":-3.5499933999999485},{"x":-4.449991599999862,"y":3.5499933999999485}]} />
      </footprint>}
      cadModel={{
        objUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C5307631.obj?uuid=d792f813c1054fc4ac994ff75db25e02",
        stepUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C5307631.step?uuid=d792f813c1054fc4ac994ff75db25e02",
        pcbRotationOffset: 0,
        modelOriginPosition: { x: 0.00010159999987990886, y: 0.000500000000000167, z: 0 },
      }}
      {...props}
    />
  )
}