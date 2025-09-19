import { useState } from 'react';
import axios from 'axios';
export default function Login() {
  const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const [msg,setMsg]=useState('');
  const submit = async (e)=>{e.preventDefault(); try{const r=await axios.post('http://localhost:4000/auth/login',{email,password}); setMsg('Login success '+r.data.access_token)}catch(e){setMsg('Error')}};
  return (<div className="p-10">
    <h1 className="text-2xl font-bold mb-4">Login</h1>
    <form onSubmit={submit} className="flex flex-col gap-2 w-64">
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} className="border p-1"/>
      <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} className="border p-1"/>
      <button type="submit" className="bg-blue-500 text-white p-1 mt-2">Login</button>
    </form>
    <p>{msg}</p>
  </div>)
}
