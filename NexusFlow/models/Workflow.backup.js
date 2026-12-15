
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import http from "http";
import { Server } from "socket.io";

import workflowRoutes from "./routes/workflowRoutes.js";
import connectDB from "./config/db.js";
import { handleTelemetryEvent } from "./socket/telemetryEvents.js";

dotenv.config();

const app = express();

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL,
    methods: ["GET", "POST", "PUT", "DELETE"]
  }
});

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_URL
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check API
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "NexusFlow Backend is running",
    status: "healthy"
  });
});

// Workflow APIs
app.use("/api/workflows", workflowRoutes);

// Socket.IO connection
io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);

  // Receive telemetry from frontend or sensor
  socket.on("telemetry:send", async (telemetry) => {
    console.log("Telemetry received:", telemetry);

    const result = await handleTelemetryEvent(io, telemetry);

    console.log("Telemetry processing result:", result);
  });

  // Client disconnected
  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

// Start server
const startServer = async () => {
  try {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    server.listen(PORT, () => {
      console.log(`NexusFlow server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
