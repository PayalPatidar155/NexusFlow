
import express from "express";
import Device from "../models/Device.js";
import Workflow from "../models/Workflow.js";
import Alert from "../models/Alert.js";

const router = express.Router();

router.get("/summary", async (req, res) => {
  try {
    const [
      totalSensors,
      activeSensors,
      activeRules,
      criticalAlerts
    ] = await Promise.all([
      Device.countDocuments(),
      Device.countDocuments({ status: "active" }),
      Workflow.countDocuments({ isActive: true }),
      Alert.countDocuments({ severity: "critical" })
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalSensors,
        activeSensors,
        activeRules,
        criticalAlerts
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch dashboard summary",
      error: error.message
    });
  }
});

export default router;
