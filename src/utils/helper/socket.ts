import { io } from "socket.io-client";

export const Socket = io(import.meta.env.VITE_URLS, { autoConnect: false });
