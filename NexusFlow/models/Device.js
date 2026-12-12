
import mongoose from "mongoose";

const deviceSchema = new mongoose.Schema(
  {
    sensorId: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "inactive"
    },
    lastSeen: {
      type: Date,
      default: null
    }
  },
  { timestamps: true }
);

const Device = mongoose.model("Device", deviceSchema);

export default Device;
