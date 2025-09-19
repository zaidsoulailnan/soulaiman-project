import { useEffect, useState } from 'react';
import axios from 'axios';
export default function Feed(){
  const [posts,setPosts]=useState([]);
  useEffect(()=>{axios.get('http://localhost:4000/posts').then(r=>setPosts(r.data))},[]);
  return (<div className="p-10">
    <h1 className="text-2xl font-bold mb-4">Feed</h1>
    {posts.map(p=>(<div key={p.id} className="border p-2 mb-2">{p.content}</div>))}
  </div>)
}
