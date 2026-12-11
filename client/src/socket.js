import { io } from "socket.io-client";
export const socket = io("http://localhost:5000");

socket.on("connect", () => console.log("Socket connected:", socket.id));
socket.on("connect_error", (e) => console.log("Socket error:", e.message));