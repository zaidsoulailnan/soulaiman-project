import { useEffect, useState } from 'react';
export default function Chat(){
  const [ws,setWs]=useState(null);
  const [messages,setMessages]=useState([]);
  const [text,setText]=useState('');
  useEffect(()=>{
    const socket=new WebSocket('ws://localhost:4001/ws');
    socket.onmessage=(e)=>{setMessages(prev=>[...prev,e.data])};
    setWs(socket);
    return ()=>socket.close();
  },[]);
  const send=()=>{if(ws){ws.send(text); setText('');}}
  return (<div className="p-10">
    <h1 className="text-2xl font-bold mb-4">Chat</h1>
    <div className="border p-2 h-64 overflow-auto mb-2">
      {messages.map((m,i)=><div key={i}>{m}</div>)}
    </div>
    <input value={text} onChange={e=>setText(e.target.value)} className="border p-1 mr-2"/>
    <button onClick={send} className="bg-blue-500 text-white p-1">Send</button>
  </div>)
}
