'use client'
import { motion } from 'framer-motion'
import Image from 'next/image'
import './globals.css'

export default function Page() {
  return (
    <main className="wrap">
      <motion.div
        className="moon"
        aria-hidden
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
      >
        🌕
      </motion.div>

      <motion.div
        className="stars"
        aria-hidden
        animate={{ y: [0, -16, 0] }}
        transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
      >
        <span>✨</span><span>✨</span><span>✨</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, -18, 0] }}
        transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
      >
        <Image
          src="/orange-dino.png"
          alt="NoReachCoin Dino"
          className="dino"
          width={800}
          height={800}
          priority
        />
      </motion.div>

      <h1 className="h1">NoReachCoin (NRC)</h1>
      <p className="lead">Short arms. Long dreams.</p>
      <p className="sub">The memecoin that can’t reach the moon — but keeps trying. 🌕💪</p>

      <div className="buttons">
        <button className="button" disabled>🚀 Buy on Pump.fun</button>
        <button className="button" disabled>🐦 Follow on X</button>
      </div>

      <p className="footer">Built by degen hands too short to rug. 😂</p>
    </main>
  )
}