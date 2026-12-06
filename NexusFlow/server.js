import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import http from "http";
import { Server } from "socket.io";
import workflowRoutes from "./routes/workflowRoutes.js";
import { registerSocketHandlers } from "./sockets/socketHandler.js";

import connectDB from "./config/db.js";

dotenv.config();

const app = express();

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL,
    methods: ["GET", "POST", "PUT", "DELETE"]
  }
});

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


// Socket connection

registerSocketHandlers(io);
// Start server
const startServer = async () => {
  await connectDB();

  const PORT = process.env.PORT || 5000;

  server.listen(PORT, () => {
    console.log(`NexusFlow server running on port ${PORT}`);
  });
};

startServer();







