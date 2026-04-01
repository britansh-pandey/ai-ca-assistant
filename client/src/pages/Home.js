import { useNavigate } from 'react-router-dom'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

// Custom cursor component
function CustomCursor() {
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const springX = useSpring(cursorX, { stiffness: 300, damping: 20 })
  const springY = useSpring(cursorY, { stiffness: 300, damping: 20 })
  const [clicked, setClicked] = useState(false)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    const move = (e) => { cursorX.set(e.clientX); cursorY.set(e.clientY) }
    const down = () => setClicked(true)
    const up = () => setClicked(false)
    const over = (e) => setHovered(!!e.target.closest('button, a, [data-hover]'))
    window.addEventListener('mousemove', move)
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)
    window.addEventListener('mouseover', over)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
      window.removeEventListener('mouseover', over)
    }
  }, [])

  return (
    <>
      {/* Outer ring */}
      <motion.div
        style={{ left: springX, top: springY, translateX: '-50%', translateY: '-50%' }}
        animate={{ scale: hovered ? 2 : clicked ? 0.8 : 1, opacity: hovered ? 0.6 : 1 }}
        transition={{ duration: 0.15 }}
        className="fixed pointer-events-none z-[9999] w-8 h-8 rounded-full border border-blue-400/60 mix-blend-difference"
      />
      {/* Inner dot */}
      <motion.div
        style={{ left: cursorX, top: cursorY, translateX: '-50%', translateY: '-50%' }}
        animate={{ scale: clicked ? 0.5 : 1 }}
        className="fixed pointer-events-none z-[9999] w-2 h-2 rounded-full bg-blue-400"
      />
    </>
  )
}

// 3D tilt card
function TiltCard({ children, className, onClick, color }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useTransform(y, [-50, 50], [8, -8])
  const rotateY = useTransform(x, [-50, 50], [-8, 8])

  const glowMap = {
    blue:   'rgba(59,130,246,0.15)',
    green:  'rgba(34,197,94,0.15)',
    purple: 'rgba(168,85,247,0.15)',
    orange: 'rgba(249,115,22,0.15)',
  }

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    x.set(e.clientX - rect.left - rect.width / 2)
    y.set(e.clientY - rect.top - rect.height / 2)
  }

  const handleLeave = () => { x.set(0); y.set(0) }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      data-hover
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 800 }}
      whileHover={{ scale: 1.04, boxShadow: `0 20px 60px ${glowMap[color]}` }}
      whileTap={{ scale: 0.97 }}
      className={className}
    >
      {/* Shine effect */}
      <motion.div
        style={{ rotateX, rotateY }}
        className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 to-transparent pointer-events-none"
      />
      {children}
    </motion.div>
  )
}

export default function Home() {
  const navigate = useNavigate()

  const features = [
    { icon: '💬', title: 'GST Sawaal Poochho', desc: 'AI se seedha GST ke baare mein poochho — instant jawab Hindi mein!', link: '/chat', color: 'blue', tag: 'Most Popular' },
    { icon: '🧮', title: 'GST Calculator', desc: 'Amount daalo — AI GST slab aur exact tax amount calculate karega!', link: '/gst', color: 'green', tag: 'Save Time' },
    { icon: '📋', title: 'ITR Form Helper', desc: 'Income type batao — AI suggest karega kaunsa ITR form bharna hai!', link: '/itr', color: 'purple', tag: 'Tax Season' },
    { icon: '📄', title: 'PDF Analyser', desc: 'Invoice ya PDF upload karo — AI poora analyse karke summary dega!', link: '/pdf', color: 'orange', tag: 'Smart Scan' },
  ]

  const colorMap = {
    blue:   { border: 'hover:border-blue-400/40',   tag: 'bg-blue-500/20 text-blue-300',    arrow: 'text-blue-400' },
    green:  { border: 'hover:border-green-400/40',  tag: 'bg-green-500/20 text-green-300',  arrow: 'text-green-400' },
    purple: { border: 'hover:border-purple-400/40', tag: 'bg-purple-500/20 text-purple-300',arrow: 'text-purple-400' },
    orange: { border: 'hover:border-orange-400/40', tag: 'bg-orange-500/20 text-orange-300',arrow: 'text-orange-400' },
  }

  return (
    <div className="min-h-screen bg-[#050810] overflow-hidden cursor-none">
      <CustomCursor />

      {/* Animated grid background */}
      <div className="fixed inset-0 pointer-events-none"
        style={{ backgroundImage: 'linear-gradient(rgba(59,130,246,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.03) 1px, transparent 1px)', backgroundSize: '60px 60px' }}
      />

      {/* Glowing orbs */}
      <motion.div
        animate={{ x: [0, 80, 0], y: [0, -60, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="fixed top-[-200px] left-[-200px] w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)' }}
      />
      <motion.div
        animate={{ x: [0, -80, 0], y: [0, 60, 0], scale: [1, 1.3, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
        className="fixed bottom-[-200px] right-[-200px] w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.08) 0%, transparent 70%)' }}
      />
      <motion.div
        animate={{ x: [0, 40, 0], y: [0, 40, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 6 }}
        className="fixed top-[40%] right-[10%] w-[300px] h-[300px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(34,197,94,0.05) 0%, transparent 70%)' }}
      />

      {/* Floating particles */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: Math.random() > 0.7 ? '3px' : '2px',
              height: Math.random() > 0.7 ? '3px' : '2px',
              background: ['rgba(59,130,246,0.4)', 'rgba(168,85,247,0.4)', 'rgba(34,197,94,0.4)', 'rgba(249,115,22,0.3)'][Math.floor(Math.random() * 4)]
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, Math.random() > 0.5 ? 20 : -20, 0],
              opacity: [0, 1, 0],
              scale: [0.5, 1.5, 0.5],
            }}
            transition={{
              duration: 4 + Math.random() * 6,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: 'easeInOut'
            }}
          />
        ))}
      </div>

      {/* Navbar */}
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="flex justify-between items-center px-8 py-4 border-b border-white/5 backdrop-blur-md sticky top-0 z-50 bg-[#050810]/70"
      >
        <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2 cursor-none" data-hover>
          <span className="text-2xl">🧾</span>
          <span className="text-white font-bold text-lg">AI CA Assistant</span>
        </motion.div>
        <div className="flex items-center gap-2">
          <motion.span
            animate={{ scale: [1, 1.6, 1], opacity: [1, 0.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-2 h-2 bg-green-400 rounded-full"
          />
          <span className="text-green-400 text-sm">Live — Groq AI</span>
        </div>
      </motion.nav>

      <div className="max-w-5xl mx-auto px-6 py-16 relative">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex justify-center mb-6"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs px-4 py-2 rounded-full cursor-none"
            data-hover
          >
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
              className="w-1.5 h-1.5 bg-blue-400 rounded-full"
            />
            India ka pehla Free AI CA Assistant
          </motion.div>
        </motion.div>

        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="text-center mb-16"
        >
          <h1 className="text-6xl font-bold text-white mb-4 leading-tight">
            Apna AI
            <motion.span
              animate={{ opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400"
            > CA Assistant</motion.span>
          </h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-slate-400 text-lg max-w-xl mx-auto mb-2"
          >
            GST aur ITR ke sawaal — CA ke paas jaane ki zaroorat nahi!
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-slate-600 text-sm"
          >
            AI se poochho — seedha, free mein, Hindi mein!
          </motion.p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-2 gap-5 mb-16">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.12, duration: 0.5 }}
            >
              <TiltCard
                color={f.color}
                onClick={() => navigate(f.link)}
                className={`relative bg-white/[0.03] cursor-none rounded-2xl p-6 border border-white/10 ${colorMap[f.color].border} transition-colors duration-300 overflow-hidden h-full`}
              >
                {/* Tag */}
                <div className={`absolute top-4 right-4 text-xs px-2 py-1 rounded-full ${colorMap[f.color].tag}`}>
                  {f.tag}
                </div>

                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: [0, -15, 15, 0], scale: 1.3 }}
                  transition={{ duration: 0.5 }}
                  className="text-4xl mb-4 w-fit"
                >
                  {f.icon}
                </motion.div>

                <h3 className="text-white font-bold text-lg mb-2">{f.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">{f.desc}</p>

                <motion.div
                  className={`flex items-center gap-1 text-sm font-medium ${colorMap[f.color].arrow}`}
                  whileHover={{ x: 6 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  Shuru karo <span>→</span>
                </motion.div>

              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-16">
          {[
            { num: '100%', label: 'Free — Hamesha' },
            { num: '24/7', label: 'Available' },
            { num: 'AI',   label: 'Powered' },
          ].map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 + i * 0.1 }}
              whileHover={{ scale: 1.06, borderColor: 'rgba(59,130,246,0.3)' }}
              data-hover
              className="bg-white/[0.03] border border-white/10 rounded-2xl p-5 text-center cursor-none transition-colors"
            >
              <motion.div
                animate={{ opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                className="text-white font-bold text-2xl mb-1"
              >
                {s.num}
              </motion.div>
              <div className="text-slate-500 text-sm">{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="text-center text-slate-600 text-xs"
        >
          ⚠️ Yeh general information hai — financial decisions ke liye apne CA se verify karein
        </motion.div>

      </div>
    </div>
  )
}