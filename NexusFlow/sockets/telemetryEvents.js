
import { publishTelemetry } from "../services/telemetryService.js";
import { processTelemetry } from "../services/telemetryWorkflowService.js";
import Device from "../models/Device.js";

export const handleTelemetryEvent = async (io, telemetry) => {
  try {
    // Publish telemetry
    const data = publishTelemetry(telemetry);
    
    // Register or update device in MongoDB
      await Device.findOneAndUpdate(
     { sensorId: data.sensorId },
    {
    $set: {
      status: "active",
      lastSeen: new Date()
    },
    $setOnInsert: {
      name: data.sensorId
    }
   },
    {
    upsert: true,
    new: true,
    runValidators: true
  }
);

    // Event 1: Send received telemetry
    io.emit("telemetry:received", data);

    // Execute matching workflows
    const results = await processTelemetry(data);

    // Event 2: Send workflow execution results
    io.emit("workflow:execution-result", {
      sensorId: data.sensorId,
      results
    });

    // Event 3: Send saved alerts
    for (const item of results) {
      if (item.success && item.savedAlerts) {
        for (const alert of item.savedAlerts) {
          io.emit("alert:new", alert);
        }
      }
    }

    return { success: true, results };

  } catch (error) {
    console.error("Telemetry processing failed:", error.message);

    io.emit("telemetry:processing-error", {
      message: error.message
    });

    return {
      success: false,
      message: error.message
    };
  }
};
