import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <div className='flex justify-center gap-5 p-10 bg-blue-400 text-white py-3 mb-5'>
      <Link to="/pageA">Page A</Link>
      <Link to="/pageB">Page B</Link>
      <Link to="/pageC">Page C</Link>
      <Link to="/pageD">Page D</Link>
    </div>
  )
}
