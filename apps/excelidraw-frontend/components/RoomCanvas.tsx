"use client";

import { WS_URL } from "@/config";
import { useEffect, useState } from "react";
import { Canvas } from "./Canvas";

export function RoomCanvas({roomId}: {roomId: string}) {
    const [socket, setSocket] = useState<WebSocket | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let shouldReconnect = true;
        const token = localStorage.getItem("token");

        setError(null);

        if (!token) {
            setError("Please sign in before opening a canvas.");
            return;
        }

        const ws = new WebSocket(`${WS_URL}?token=${token}`)

        ws.onopen = () => {
            setSocket(ws);
            const data = JSON.stringify({
                type: "join_room",
                roomId
            });
            ws.send(data)
        }

        ws.onclose = (event) => {
            if (!shouldReconnect) {
                return;
            }

            setSocket(null);
            setError(`Disconnected from drawing server. ${event.reason || `Code: ${event.code}`}`);
        }

        ws.onerror = () => {
            setError("Could not connect to drawing server.");
        }

        return () => {
            shouldReconnect = false;
            if (ws.readyState === WebSocket.OPEN) {
                ws.send(JSON.stringify({
                    type: "leave_room",
                    roomId
                }));
            }
            ws.close(1000, "canvas closed");
        }
        
    }, [roomId])
   
    if (error) {
        return <div>
            {error}
        </div>
    }

    if (!socket) {
        return <div>
            Connecting to server....
        </div>
    }

    return <div>
        <Canvas roomId={roomId} socket={socket} />
    </div>
}
