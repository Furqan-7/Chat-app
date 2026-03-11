import { useEffect, useRef, useState } from "react";
import "./index.css";

function App() {


  const [messages,setMessage] = useState(["Hi there","Hello"]);
  const wsRef = useRef();
  const InputRef = useRef();
  
  

  useEffect(()=>{
     const ws = new WebSocket("ws://localhost:8000");
    ws.onmessage = (event) =>{
        setMessage(m => [...m,event.data]);
    }

    wsRef.current = ws;

    ws.onopen = ()=>{
        ws.send(JSON.stringify({
          type:"join",
          payload:{
            room:"red",
          }
        }))
    }



    return ()=>{
       ws.close();
    }
  },[]);
  
  
   return  <div className="bg-black w-screen h-screen">
         <div className="h-[93vh] pt-10" >

        {messages.map(message =>
           <div className="bg-white rounded-[5px] w-fit p-2 m-4">
             {message}
              </div> 
        )}



            
         </div>

         <div className="bg-white">
            <input ref={InputRef} className="w-[90vw] h-10 pl-10 rounded-[5px]" type="text" placeholder="Enter message"></input>

            <button onClick={() =>{
              const message = InputRef.current.value;
              if(message == ""){
                return;
              }
              wsRef.current.send(JSON.stringify({
                type:"chat",
                payload:{
                  message:message
                }
              }))
            }} className="pl-10 rounded-[5px]">Send</button>
         </div>
    </div>
}

export default App;
