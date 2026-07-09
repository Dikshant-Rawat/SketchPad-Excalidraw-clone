import "dotenv/config";
import { WebSocket, WebSocketServer } from 'ws';
import jwt, { JwtPayload } from "jsonwebtoken";
import { JWT_SECRET } from '@repo/backend-common/config';
import { prisma } from "@repo/db";

const wss = new WebSocketServer({ port: 8080 });

interface User {
  ws: WebSocket,
  rooms: string[],
  userId: string
}

const users: User[] = [];

async function ensureRoom(roomId: string, userId: string) {
  const numericRoomId = Number(roomId);

  if (!Number.isInteger(numericRoomId)) {
    return null;
  }

  const existingRoom = await prisma.room.findUnique({
    where: {
      id: numericRoomId
    }
  });

  if (existingRoom) {
    return existingRoom;
  }

  return prisma.room.create({
    data: {
      id: numericRoomId,
      slug: `room-${numericRoomId}`,
      adminId: userId
    }
  });
}

function checkUser(token: string): string | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    if (typeof decoded == "string") {
      return null;
    }

    if (!decoded || !decoded.userId) {
      return null;
    }

    return decoded.userId;
  } catch(e) {
    return null;
  }
  return null;
}

wss.on('connection', function connection(ws, request) {
  const url = request.url;
  if (!url) {
    return;
  }
  const queryParams = new URLSearchParams(url.split('?')[1]);
  const token = queryParams.get('token') || "";
  const userId = checkUser(token);

  if (userId == null) {
    ws.close(1008, "Invalid or expired token")
    return null;
  }

  users.push({
    userId,
    rooms: [],
    ws
  })

  ws.on('message', async function message(data) {
    try {
      let parsedData;
      if (typeof data !== "string") {
        parsedData = JSON.parse(data.toString());
      } else {
        parsedData = JSON.parse(data); // {type: "join-room", roomId: 1}
      }

      if (parsedData.type === "join_room") {
        const user = users.find(x => x.ws === ws);
        const room = await ensureRoom(parsedData.roomId, userId);

        if (!room) {
          ws.close(1008, "Invalid room id")
          return;
        }

        if (!user?.rooms.includes(parsedData.roomId)) {
          user?.rooms.push(parsedData.roomId);
        }
      }

      if (parsedData.type === "leave_room") {
        const user = users.find(x => x.ws === ws);
        if (!user) {
          return;
        }
        user.rooms = user.rooms.filter(x => x !== parsedData.roomId);
      }

      console.log("message received")
      console.log(parsedData);

      if (parsedData.type === "chat") {
        const roomId = parsedData.roomId;
        const message = parsedData.message;
        const room = await ensureRoom(roomId, userId);

        if (!room) {
          ws.close(1008, "Invalid room id")
          return;
        }

        await prisma.chat.create({
          data: {
            message,
            room: {
              connect: {
                id: Number(roomId)
              }
            },
            User: {
              connect: {
                id: userId
              }
            }
          }
        });

        users.forEach(user => {
          if (user.ws !== ws && user.rooms.includes(roomId)) {
            user.ws.send(JSON.stringify({
              type: "chat",
              message: message,
              roomId
            }))
          }
        })
      }
    } catch (error) {
      console.error("WebSocket message failed", error);
      ws.close(1011, "Server failed while joining or saving")
    }

  });

  ws.on('close', () => {
    const userIndex = users.findIndex(user => user.ws === ws);

    if (userIndex !== -1) {
      users.splice(userIndex, 1);
    }
  });

});
