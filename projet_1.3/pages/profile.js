import { useEffect, useState } from 'react';
import axios from 'axios';
export default function Profile(){
  const [user,setUser]=useState({});
  useEffect(()=>{axios.get('http://localhost:4000/users/1').then(r=>setUser(r.data))},[]);
  return (<div className="p-10">
    <h1 className="text-2xl font-bold mb-4">Profile</h1>
    <p>Name: {user.name}</p>
    <p>Email: {user.email}</p>
  </div>)
}
