
import { Subject } from "rxjs";
import { filter, map } from "rxjs/operators";

export const telemetryStream = new Subject();

export const publishTelemetry = (telemetry) => {
  if (!telemetry || typeof telemetry !== "object") {
    throw new Error("Invalid telemetry data");
  }

  if (!telemetry.sensorId) {
    throw new Error("Sensor ID is required");
  }

  if (
    typeof telemetry.value !== "number" ||
    !Number.isFinite(telemetry.value)
  ) {
    throw new Error("Telemetry value must be a valid number");
  }

  const data = {
    sensorId: telemetry.sensorId,
    value: telemetry.value,
    values: Array.isArray(telemetry.values)
      ? telemetry.values
      : [telemetry.value],
    timestamp: telemetry.timestamp
      ? new Date(telemetry.timestamp)
      : new Date()
  };

  telemetryStream.next(data);

  return data;
};

export const subscribeToTelemetry = (callback) => {
  return telemetryStream
    .pipe(
      filter((data) => Boolean(data.sensorId)),
      map((data) => data)
    )
    .subscribe({
      next: callback,
      error: (error) => {
        console.error("Telemetry stream error:", error.message);
      }
    });
};
