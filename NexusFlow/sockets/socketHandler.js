import { handleTelemetryEvent } from "./telemetryEvents.js";

export const registerSocketHandlers = (io) => {
  io.on("connection", (socket) => {
    console.log("Client connected:", socket.id);

    socket.on("telemetry:send", async (telemetry) => {
      console.log("Telemetry received from frontend:", telemetry);

      await handleTelemetryEvent(io, telemetry);
    });

    socket.on("disconnect", () => {
      console.log("Client disconnected:", socket.id);
    });
  });
};