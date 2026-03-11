import { WebSocketServer,WebSocket } from "ws";

const wss = new WebSocketServer({ port: 8000 });

interface User {
   socket:WebSocket,
   room:string,
}

let allSocket : User [] = [];

wss.on("connection", (socket) => {
         

    socket.on("message",(message)=>{
        const parseMessage = JSON.parse(message as unknown as string);
        console.log("User Connected");
         if(parseMessage.type === "join"){
            allSocket.push({
              socket,
              room:parseMessage.payload.room,
            })
         }

         if(parseMessage.type === "chat"){
              let SameRoomId = null;

              for(let i = 0;i<allSocket.length;i++){
                  if(allSocket[i]?.socket === socket){
                      SameRoomId = allSocket[i]?.room;
                  }
              }

              for(let i = 0;i<allSocket.length;i++){
                 if(SameRoomId === allSocket[i]?.room){
                  allSocket[i]?.socket.send(parseMessage.payload.message);
                 }
              }
         }
    })


});
