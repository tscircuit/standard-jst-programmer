# RP2354B programmer · Rev E engineering build

Entry point [circuits/rev-e.circuit.tsx](../circuits/rev-e.circuit.tsx). The released programmer and its firmware stay separate. This design was reconstructed from the Standard JST Programmer v1.1 Rev D.2 datasheet. It needs new firmware. Do not use the existing RP2040 image.

## Local checks

Run each step from the repository root after dependency installation. The first command builds the netlist and placement only. The final command starts a separate, much heavier routing pass.

```sh
bun scripts/place-rev-e.tsx
bun scripts/check-rev-e.ts dist/rev-e.json
bun run typecheck
node_modules/.bin/tsci build circuits/rev-e.circuit.tsx --pcb-png --schematic-png
```

The check reads actual source port connectivity in generated Circuit JSON. It checks the two cable pinouts, JST signals, GPIO fanout, isolation paths, ADC inputs and presence of supplier IDs. It also checks the endpoints and lengths of 14 bypass traces and eight regulator traces in the PCB output. TPMC0–2 are exposed copper. Placement has no electrical continuity guarantee.

## Interface

| RP2354B GPIO | Function |
|---|---|
| 0–15 | P0–P15 via US0–3 and 100 Ω resistors |
| 16–19 | Separate SDA/SCL pairs for PD IN and PD DUT |
| 20–21 | Shared software or PIO I²C for INA219 and ADS1115s |
| 22–23 | PD interrupts |
| 24–27 | Probe TX, RX, SWCLK, SWDIO |
| 28–30 | Assert target reset high, JST isolation high, flex isolation high |
| 31–33 | Request 3.3 V, 5 V, flex VT |
| 34–35 | Disconnect USB data high, enable JD power high |
| 36–39 | Q9, Q15, PD output enable, PD discharge |
| 40–43 | JD, JO, RAW and pre-switch PD voltage dividers |
| 44–45 | P analog scan index, low bit first |
| 46–47 | JD fault active low, VT power good |

Use one lower-edge flex socket at a time. Pin 1 is on the left with the cable exiting down. J16 exposes P0–9 and H0–1. J24 exposes P0–15 and H0–3. Verify P0 continuity as well as VT and GND before energizing. J1 and J3 share SWD. Only J3 supplies TARGET. J2 and JP are omitted to avoid paralleling power outputs. Keep both VT and TARGET off for self-powered targets.

## Routing status

The processor has 22 explicit top-layer traces. The remaining connections require autorouting and copper checks. CMC5 has a ground via 0.86 mm from its return pad center. The 4 mm ground limit accommodates the router’s pad-to-pad preflight. Verify a short physical return to the via after routing. The supply-side limit remains 2.5 mm. Do not fabricate this placement.

## Open qualification work

The first layout uses a 120 × 80 mm six-layer board and four 3.2 mm mounting holes. This changes the mounting pattern, USB locations and enclosure. It retains P analog scanning and uses a single USB device behind the hub. The proposal's cost model does not describe this exact BOM.

Keep PD DUT disabled until controller startup, detach, short and recovery behavior is verified. Qualify the 6.8 µH PD converter network at 5/9/15 V. Verify 5 V rail headroom during initial 5 V input attach. The initial VT use budget is 100 mA and the breaker threshold is higher. Test cold start, live insertion, power-off sensing, loss of firmware and latch-off recovery. Do not infer a DUT reset from port discharge alone. Require actual target VDD sense. Check the RP2354B land pattern, regulator layout and USB differential impedance against the selected stackup. Verify lead-free components, finish, paste and rework solder before any release.
