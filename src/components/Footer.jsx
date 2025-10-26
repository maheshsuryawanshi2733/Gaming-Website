import React from "react"
import 'boxicons/css/boxicons.min.css'

const Footer = ({ id }) => {
  const year = new Date().getFullYear()

  return (
    <footer id={id} className="bg-gradient-to-t from-black to-[#071018] text-zinc-200 py-10">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
        {/* Brand */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-red-500 flex items-center justify-center text-black font-extrabold" style={{fontFamily: 'VALORANT'}}>
            V
          </div>
          <div>
            <h3 className="text-lg font-bold" style={{fontFamily: 'VALORANT'}}>VALORANT HUB</h3>
            <p className="text-sm text-zinc-400">Competitive maps, skins & more</p>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex flex-wrap gap-4 justify-center md:justify-start">
          <a href="#" className="text-zinc-300 hover:text-white text-sm">Home</a>
          <a href="#" className="text-zinc-300 hover:text-white text-sm">Maps</a>
          <a href="#" className="text-zinc-300 hover:text-white text-sm">Agents</a>
          <a href="#" className="text-zinc-300 hover:text-white text-sm">Store</a>
          <a href="#" className="text-zinc-300 hover:text-white text-sm">Support</a>
        </nav>

        {/* Socials */}
        <div className="flex items-center gap-3">
          <a href="#" className="p-2 rounded-md hover:bg-red-500/20 transition">
            <i className="bx bxl-youtube text-2xl"></i>
          </a>
          <a href="#" className="p-2 rounded-md hover:bg-red-500/20 transition">
            <i className="bx bxl-discord text-2xl"></i>
          </a>
          <a href="#" className="p-2 rounded-md hover:bg-red-500/20 transition">
            <i className="bx bxl-twitter text-2xl"></i>
          </a>
          <a href="#" className="p-2 rounded-md hover:bg-red-500/20 transition">
            <i className="bx bxl-instagram text-2xl"></i>
          </a>
        </div>
      </div>

      <div className="mt-8 border-t border-zinc-800 pt-6 text-center text-sm text-zinc-500">
        © {year} VALORANT HUB. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer