import Link from 'next/link';
export default function Home() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-4">Titan Frontend</h1>
      <div className="flex gap-4">
        <Link href="/login"><a className="text-blue-500">Login</a></Link>
        <Link href="/register"><a className="text-green-500">Register</a></Link>
      </div>
    </div>
  )
}
