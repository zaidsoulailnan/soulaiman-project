import { useState } from 'react';
import axios from 'axios';
export default function Register() {
  const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [name,setName]=useState('');
  const [msg,setMsg]=useState('');
  const submit = async (e)=>{e.preventDefault(); try{const r=await axios.post('http://localhost:4000/auth/register',{email,password,name}); setMsg('Registered '+r.data.user.email)}catch(e){setMsg('Error')}};
  return (<div className="p-10">
    <h1 className="text-2xl font-bold mb-4">Register</h1>
    <form onSubmit={submit} className="flex flex-col gap-2 w-64">
      <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} className="border p-1"/>
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} className="border p-1"/>
      <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} className="border p-1"/>
      <button type="submit" className="bg-green-500 text-white p-1 mt-2">Register</button>
    </form>
    <p>{msg}</p>
  </div>)
}
