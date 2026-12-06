
import test from "node:test";
import assert from "node:assert/strict";

import {
  publishTelemetry,
  subscribeToTelemetry
} from "../services/telemetryService.js";

test("Should publish valid telemetry data", () => {
  const data = publishTelemetry({
    sensorId: "TURBINE_01",
    value: 95
  });

  assert.equal(data.sensorId, "TURBINE_01");
  assert.equal(data.value, 95);
  assert.ok(data.timestamp instanceof Date);
});

test("Should reject telemetry without sensor ID", () => {
  assert.throws(
    () => publishTelemetry({ value: 95 }),
    /Sensor ID is required/
  );
});

test("Should reject invalid telemetry value", () => {
  assert.throws(
    () => publishTelemetry({
      sensorId: "TURBINE_01",
      value: "high"
    }),
    /valid number/
  );
});

test("Should deliver published telemetry to subscribers", async () => {
  let received;

  const subscription = subscribeToTelemetry((data) => {
    received = data;
  });

  publishTelemetry({
    sensorId: "TURBINE_02",
    value: 88
  });

  assert.equal(received.sensorId, "TURBINE_02");
  assert.equal(received.value, 88);

  subscription.unsubscribe();
});
