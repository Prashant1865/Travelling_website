import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-200">
      <div className="container mx-auto px-4 py-10 grid md:grid-cols-3 gap-6">
        <div>
          <div className="text-2xl font-bold text-white">Exploreza</div>
          <p className="mt-2 text-sm">Explore the world with curated trips and trusted guides.</p>
        </div>
        <div>
          <h4 className="font-semibold">Contact</h4>
          <p className="text-sm mt-2">Phone: 9122184685</p>
          <p className="text-sm">Email: prashantkumar@gmail.com</p>
          <p className="text-sm">Location: delhi,india</p>
        </div>
        <div>
          <h4 className="font-semibold">Follow Us</h4>
          <div className="flex space-x-3 mt-3">
            <a href="#" className="p-2 rounded bg-gray-700 hover:bg-gray-600" target="_blank" rel="noopener noreferrer">Twitter</a>
            <a href="https://www.instagram.com/prashantsk123/" className="p-2 rounded bg-gray-700 hover:bg-gray-600" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://www.facebook.com/prasant.kumar.186590" className="p-2 rounded bg-gray-700 hover:bg-gray-600" target="_blank" rel="noopener noreferrer">Facebook</a>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-700 text-center text-sm py-4">© {new Date().getFullYear()} Exploreza. All rights reserved.</div>
    </footer>
  )
}
