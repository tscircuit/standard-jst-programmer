import { expect, test } from "bun:test";
import finishingPaths from "../routing/signal-finishing-paths.json";
import { RoutedTrace } from "../routing/RoutedTrace";

test("RoutedTrace preserves explicit schDisplayLabel and matches saved paths in either endpoint order", () => {
  const custom = RoutedTrace({
    from: ".U1 > .GPIO8",
    to: ".R_UART_TX > .pin1",
    schDisplayLabel: "CUSTOM_UART_TX",
  });
  expect(custom.props.schDisplayLabel).toBe("CUSTOM_UART_TX");

  const firstSaved = finishingPaths[0];
  expect(firstSaved).toBeDefined();
  if (firstSaved) {
    const reversed = RoutedTrace({ from: firstSaved.to, to: firstSaved.from });
    expect(reversed.props.routingPhaseIndex).toBe(3);
  }
});
