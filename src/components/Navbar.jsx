import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const menu = [
    { name: 'Home', to: '/' },
    { name: 'Destinations', to: '#destinations' },
    { name: 'Testimonials', to: '#testimonials' },
    { name: 'Contact', to: '#contact' },
    { name: 'Login', to: '/login' }
  ]

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-emerald-600">Exploreza</Link>
        <div className="hidden md:flex space-x-6 items-center">
          {menu.map(item => (
            <a key={item.name} href={item.to} className="text-gray-600 hover:text-emerald-600">{item.name}</a>
          ))}
        </div>
        <div className="md:hidden">
          <button onClick={() => setOpen(!open)} className="text-gray-700 focus:outline-none">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={open ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 pt-2 pb-4 space-y-2">
            {menu.map(item => (
              <a key={item.name} href={item.to} onClick={() => setOpen(false)} className="block text-gray-700 py-2">{item.name}</a>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}
