
import Alert from "../models/Alert.js";

export const createAlert = async ({
  workflowId,
  nodeId,
  sensorId,
  message,
  severity = "medium",
  value
}) => {
  if (!workflowId || !nodeId || !sensorId || !message) {
    throw new Error("Required alert details are missing");
  }

  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new Error("Alert value must be a valid number");
  }

  const alert = await Alert.create({
    workflowId,
    nodeId,
    sensorId,
    message,
    severity,
    value
  });

  return alert;
};

export const getRecentAlerts = async (limit = 20) => {
  return Alert.find()
    .sort({ createdAt: -1 })
    .limit(Math.max(1, Math.min(Number(limit) || 20, 100)));
};
