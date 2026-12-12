
import mongoose from "mongoose";

const workflowSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      default: ""
    },

    nodes: {
      type: Array,
      required: true,
      default: []
    },

    edges: {
      type: Array,
      required: true,
      default: []
    },

    isActive: {
      type: Boolean,
      default: false
    },

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "inactive"
    }
  },
  {
    timestamps: true
  }
);

const Workflow = mongoose.model("Workflow", workflowSchema);

export default Workflow;
