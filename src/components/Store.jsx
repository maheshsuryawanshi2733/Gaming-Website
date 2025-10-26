import React from "react"
import { motion } from "framer-motion"

const products = [
  { id: 1, name: "Valorant Knife", img: "/Images/store1.jpeg", price: 9.99, oldPrice: 19.99, discount: 50 },
  { id: 2, name: "Operator Skin", img: "/Images/store2.jpeg", price: 14.99, oldPrice: 29.99, discount: 50 },
  { id: 3, name: "Agent Bundle", img: "/Images/store3.jpeg", price: 4.99, oldPrice: 9.99, discount: 50 },
  { id: 4, name: "Map Voucher", img: "/Images/store4.jpeg", price: 2.99, oldPrice: 5.99, discount: 50 },
  { id: 5, name: "Weapon Charm", img: "/Images/store5.jpeg", price: 1.99, oldPrice: 3.99, discount: 50 },
  { id: 6, name: "Starter Pack", img: "/Images/store6.jpeg", price: 7.99, oldPrice: 15.99, discount: 50 },
]

// container variants
const container = {
  initial: {},
  animate: { transition: { staggerChildren: 0.06 } },
}

// card variants
const cardVariants = {
  initial: { opacity: 0, y: 20, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 280, damping: 28 } },
}

const Store = ({ id }) => {
  return (
    // Make container relative so the absolute video can sit behind content
    <section id={id}>
      <div className="relative overflow-hidden px-4 py-12 text-zinc-50">
        {/* Background video (place file at public/Videos/store-bg.mp4) */}
        <video
          className="absolute inset-0 w-full h-full object-cover pointer-events-none opacity-60"
          src="/Videos/store background.mp4"
          autoPlay
          loop
          muted
          playsInline
        />

        {/* Overlay to improve readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/60 z-10" />

        {/* Main content should be above video/overlay */}
        <div className="relative z-20 max-w-6xl mx-auto">
          <h2 className="text-4xl mb-8 font-bold tracking-wider" style={{ fontFamily: "VALORANT" }}>
            GAME STORE
          </h2>

          <motion.div
            variants={container}
            initial="initial"
            animate="animate"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {products.map((p) => (
              <motion.div
                key={p.id}
                variants={cardVariants}
                whileHover={{
                  scale: 1.03,
                  y: -8,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.6), 0 0 30px rgba(255,70,85,0.18)",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-zinc-900/60 to-zinc-900/40 backdrop-blur-sm"
                style={{ border: "none" }}
              >
                {/* Image - animate slightly on hover */}
                <motion.div className="w-full h-56 bg-black overflow-hidden">
                  <motion.img
                    src={p.img}
                    alt={p.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.5 }}
                  />
                </motion.div>

                {/* Discount badge */}
                <div className="absolute top-3 left-3 bg-red-500/95 text-white text-sm font-semibold px-3 py-1 rounded-full shadow-sm">
                  -{p.discount}%
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="text-lg font-bold mb-2" style={{ fontFamily: "VALORANT" }}>{p.name}</h3>

                  <div className="flex items-end justify-between">
                    <div>
                      <div className="text-sm text-zinc-400 line-through">${p.oldPrice.toFixed(2)}</div>
                      <div className="text-2xl font-extrabold text-white">${p.price.toFixed(2)}</div>
                    </div>

                    <button className="ml-4 inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-gradient-to-r from-red-500 to-red-600 px-4 py-2 text-sm font-semibold text-white hover:brightness-110 transition">
                      Buy
                    </button>
                  </div>
                </div>

                {/* Subtle top glow */}
                <div className="pointer-events-none absolute inset-0" style={{ boxShadow: "inset 0 80px 120px -60px rgba(0,0,0,0.6)" }} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Store