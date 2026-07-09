import { useEffect, useState } from "react";
import { WS_URL } from "../app/config";

export function useSocket() {
    const [loading, setLoading] = useState(true);
    const [socket, setSocket] = useState<WebSocket>();

    useEffect(() => {
        const ws = new WebSocket(`${WS_URL}?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIwZmQxNWRlNS0zOGY5LTRiZGEtYmE3NC01NWQ1MTJjNDE1NDIiLCJpYXQiOjE3ODEwMTUyNzh9.PxytbGLxeHr7iggp_7im4ufp4GUR1E7J1VsbpQACM90`);
        ws.onopen = () => {
            setLoading(false);
            setSocket(ws);
        }
    }, []); 

    return {
        socket,
        loading
    }

}