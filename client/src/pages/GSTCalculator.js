import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'

function CustomCursor() {
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const springX = useSpring(cursorX, { stiffness: 300, damping: 20 })
  const springY = useSpring(cursorY, { stiffness: 300, damping: 20 })
  const [clicked, setClicked] = useState(false)
  const [hovered, setHovered] = useState(false)

  // eslint-disable-next-line
  useEffect(() => {
    const move = (e) => { cursorX.set(e.clientX); cursorY.set(e.clientY) }
    const down = () => setClicked(true)
    const up = () => setClicked(false)
    const over = (e) => setHovered(!!e.target.closest('button, a, input, select, [data-hover]'))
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
      <motion.div
        style={{ left: springX, top: springY, translateX: '-50%', translateY: '-50%' }}
        animate={{ scale: hovered ? 2 : clicked ? 0.8 : 1, opacity: hovered ? 0.6 : 1 }}
        transition={{ duration: 0.15 }}
        className="fixed pointer-events-none z-[9999] w-8 h-8 rounded-full border border-green-400/60 mix-blend-difference"
      />
      <motion.div
        style={{ left: cursorX, top: cursorY, translateX: '-50%', translateY: '-50%' }}
        animate={{ scale: clicked ? 0.5 : 1 }}
        className="fixed pointer-events-none z-[9999] w-2 h-2 rounded-full bg-green-400"
      />
    </>
  )
}

export default function GSTCalculator() {
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const categories = [
    { value: 'Electronics', label: '💻 Electronics', gst: '18%' },
    { value: 'Food', label: '🍕 Food', gst: '5%' },
    { value: 'Clothing', label: '👕 Clothing', gst: '12%' },
    { value: 'Services', label: '🛠️ Services', gst: '18%' },
    { value: 'Medicine', label: '💊 Medicine', gst: '0-12%' },
    { value: 'Gold', label: '🥇 Gold', gst: '3%' },
  ]

  const calculateGST = async () => {
    if (!amount || !category) return
    setLoading(true)
    setResult('')
    try {
      const response = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `Mera ${category} ka amount hai Rs. ${amount}. GST calculate karo. GST slab batao, GST amount batao, aur total amount batao. Short aur clear rakho.`
        })
      })
      const data = await response.json()
      setResult(data.reply)
    } catch (error) {
      setResult('Kuch gadbad ho gayi — dobara try karo!')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-[#050810] cursor-none">
      <CustomCursor />

      {/* Background */}
      <div className="fixed inset-0 pointer-events-none"
        style={{ backgroundImage: 'linear-gradient(rgba(34,197,94,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(34,197,94,0.03) 1px, transparent 1px)', backgroundSize: '60px 60px' }}
      />
      <motion.div
        animate={{ x: [0, 60, 0], y: [0, -40, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="fixed top-[-200px] left-[-200px] w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(34,197,94,0.07) 0%, transparent 70%)' }}
      />
      <motion.div
        animate={{ x: [0, -60, 0], y: [0, 40, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
        className="fixed bottom-[-200px] right-[-200px] w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)' }}
      />

      {/* Navbar */}
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-4 px-6 py-4 border-b border-white/5 backdrop-blur-md bg-[#050810]/80 sticky top-0 z-50"
      >
        <motion.button
          whileHover={{ scale: 1.1, x: -3 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/')}
          className="text-slate-400 hover:text-white transition-colors text-lg"
        >
          ←
        </motion.button>
        <span className="text-xl">🧮</span>
        <div>
          <h1 className="text-white font-bold text-base">GST Calculator</h1>
          <p className="text-slate-500 text-xs">Amount daalo — AI calculate karega</p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <motion.span
            animate={{ scale: [1, 1.6, 1], opacity: [1, 0.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-2 h-2 bg-green-400 rounded-full"
          />
          <span className="text-green-400 text-xs">Live</span>
        </div>
      </motion.nav>

      <div className="max-w-2xl mx-auto px-6 py-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-10"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-5xl mb-4 inline-block"
          >
            🧮
          </motion.div>
          <h2 className="text-white font-bold text-3xl mb-2">GST Calculator</h2>
          <p className="text-slate-400 text-sm">Category aur amount daalo — AI exact GST batayega!</p>
        </motion.div>

        {/* GST Slab info cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-4 gap-2 mb-8"
        >
          {[
            { slab: '0%', label: 'Essential', color: 'text-green-400' },
            { slab: '5%', label: 'Basic', color: 'text-blue-400' },
            { slab: '12%', label: 'Standard', color: 'text-yellow-400' },
            { slab: '18%', label: 'Regular', color: 'text-orange-400' },
          ].map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + i * 0.08 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white/[0.03] border border-white/10 rounded-xl p-3 text-center"
            >
              <div className={`font-bold text-lg ${s.color}`}>{s.slab}</div>
              <div className="text-slate-500 text-xs">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Calculator card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 mb-4"
        >
          {/* Amount input */}
          <div className="mb-5">
            <label className="text-slate-400 text-sm mb-2 block">Amount (Rs.)</label>
            <motion.div whileFocus={{ borderColor: 'rgba(34,197,94,0.5)' }} className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm">₹</span>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Jaise: 10000"
                className="w-full bg-white/[0.05] border border-white/10 text-white placeholder-slate-500 rounded-xl pl-8 pr-4 py-3 text-sm focus:outline-none focus:border-green-500/50 transition-colors"
              />
            </motion.div>
          </div>

          {/* Category */}
          <div className="mb-6">
            <label className="text-slate-400 text-sm mb-2 block">Category</label>
            <div className="grid grid-cols-3 gap-2">
              {categories.map((c, i) => (
                <motion.button
                  key={i}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setCategory(c.value)}
                  className={`p-3 rounded-xl border text-xs transition-all ${
                    category === c.value
                      ? 'bg-green-500/20 border-green-500/50 text-green-300'
                      : 'bg-white/[0.03] border-white/10 text-slate-400 hover:border-white/20'
                  }`}
                >
                  <div>{c.label}</div>
                  <div className="text-xs opacity-60 mt-0.5">GST: {c.gst}</div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Calculate button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={calculateGST}
            disabled={loading || !amount || !category}
            className="w-full bg-green-600 hover:bg-green-500 text-white py-3 rounded-xl text-sm font-medium disabled:opacity-40 transition-colors"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                >
                  ⟳
                </motion.span>
                Calculate ho raha hai...
              </span>
            ) : 'Calculate GST →'}
          </motion.button>
        </motion.div>

        {/* Result */}
        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="bg-green-500/5 border border-green-500/20 rounded-2xl p-6"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">✅</span>
                <span className="text-green-400 font-medium text-sm">AI ka Result</span>
              </div>
              <p className="text-slate-200 text-sm leading-relaxed whitespace-pre-wrap">{result}</p>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  )
}