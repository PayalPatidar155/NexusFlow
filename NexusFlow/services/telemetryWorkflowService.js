
import { executeWorkflow } from "../engine/ruleExecutor.js";
import { getActiveWorkflowsForSensor } from "./workflowSubscription.js";
import { createAlert } from "./alertService.js";

export const processTelemetry = async (telemetry) => {
  const workflows = await getActiveWorkflowsForSensor(
    telemetry.sensorId
  );

  const results = [];

  for (const workflow of workflows) {
    try {
      const execution = await executeWorkflow(
        workflow,
        telemetry
      );

      const savedAlerts = [];

      // Save generated alerts in MongoDB
      for (const item of execution.results || []) {
        if (item.type === "alert") {
          const savedAlert = await createAlert({
            workflowId: workflow._id,
            nodeId: item.nodeId,
            sensorId: telemetry.sensorId,
            message: item.message || "NexusFlow alert",
            severity: item.severity || "medium",
            value: item.value ?? telemetry.value
          });

          savedAlerts.push(savedAlert);

          console.log("Alert saved:", savedAlert._id);
        }
      }

      results.push({
        workflowId: workflow._id,
        success: true,
        execution,
        savedAlerts
      });

    } catch (error) {
      console.error(
        "Workflow execution failed:",
        error.message
      );

      results.push({
        workflowId: workflow._id,
        success: false,
        error: error.message
      });
    }
  }

  return results;
};
