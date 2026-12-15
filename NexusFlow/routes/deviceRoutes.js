
import express from "express";
import Device from "../models/Device.js";

const router = express.Router();

// GET all devices
router.get("/", async (req, res) => {
  try {
    const devices = await Device.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: devices.length,
      data: devices
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch devices",
      error: error.message
    });
  }
});

export default router;
