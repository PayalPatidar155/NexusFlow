
import Workflow from "../models/Workflow.js";

export const getActiveWorkflowsForSensor = async (sensorId) => {
  if (!sensorId) {
    throw new Error("Sensor ID is required");
  }

  const workflows = await Workflow.find({
    isActive: true
  });

  return workflows.filter((workflow) => {
    return (workflow.nodes || []).some((node) => {
      return (
        node.type === "sensor" &&
        node.data?.sensorId === sensorId
      );
    });
  });
};
