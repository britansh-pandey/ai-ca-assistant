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
        className="fixed pointer-events-none z-[9999] w-8 h-8 rounded-full border border-purple-400/60 mix-blend-difference"
      />
      <motion.div
        style={{ left: cursorX, top: cursorY, translateX: '-50%', translateY: '-50%' }}
        animate={{ scale: clicked ? 0.5 : 1 }}
        className="fixed pointer-events-none z-[9999] w-2 h-2 rounded-full bg-purple-400"
      />
    </>
  )
}

export default function ITRHelper() {
  const [incomeType, setIncomeType] = useState('')
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const incomeTypes = [
    { value: 'Salaried Employee', icon: '💼', label: 'Salaried', desc: 'Job karta hoon', form: 'ITR-1', color: 'blue' },
    { value: 'Freelancer', icon: '💻', label: 'Freelancer', desc: 'Apna kaam karta hoon', form: 'ITR-4', color: 'cyan' },
    { value: 'Business Owner', icon: '🏪', label: 'Business', desc: 'Mera business hai', form: 'ITR-3', color: 'green' },
    { value: 'Student', icon: '🎓', label: 'Student', desc: 'Part time income hai', form: 'ITR-1', color: 'yellow' },
    { value: 'Retired', icon: '👴', label: 'Retired', desc: 'Pension aati hai', form: 'ITR-1', color: 'orange' },
    { value: 'Investor', icon: '📈', label: 'Investor', desc: 'Stocks/Mutual funds', form: 'ITR-2', color: 'pink' },
  ]

  const colorMap = {
    blue:   { active: 'from-blue-500/20 to-blue-900/20 border-blue-500/50 shadow-blue-500/10',   badge: 'bg-blue-500/30 text-blue-300',   icon: 'bg-blue-500/20 border-blue-500/30' },
    cyan:   { active: 'from-cyan-500/20 to-cyan-900/20 border-cyan-500/50 shadow-cyan-500/10',   badge: 'bg-cyan-500/30 text-cyan-300',   icon: 'bg-cyan-500/20 border-cyan-500/30' },
    green:  { active: 'from-green-500/20 to-green-900/20 border-green-500/50 shadow-green-500/10', badge: 'bg-green-500/30 text-green-300', icon: 'bg-green-500/20 border-green-500/30' },
    yellow: { active: 'from-yellow-500/20 to-yellow-900/20 border-yellow-500/50 shadow-yellow-500/10', badge: 'bg-yellow-500/30 text-yellow-300', icon: 'bg-yellow-500/20 border-yellow-500/30' },
    orange: { active: 'from-orange-500/20 to-orange-900/20 border-orange-500/50 shadow-orange-500/10', badge: 'bg-orange-500/30 text-orange-300', icon: 'bg-orange-500/20 border-orange-500/30' },
    pink:   { active: 'from-pink-500/20 to-pink-900/20 border-pink-500/50 shadow-pink-500/10',   badge: 'bg-pink-500/30 text-pink-300',   icon: 'bg-pink-500/20 border-pink-500/30' },
  }

  const steps = [
    { num: '01', title: 'Type select karo', desc: 'Apni income category' },
    { num: '02', title: 'AI suggest karega', desc: 'Sahi ITR form' },
    { num: '03', title: 'Filing karo', desc: 'incometax.gov.in pe' },
  ]

  const getITRSuggestion = async () => {
    if (!incomeType) return
    setLoading(true)
    setResult('')
    try {
      const response = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `Meri income type hai: ${incomeType}. Kaunsa ITR form bharna chahiye? Form ka naam, kyon bharna hai, deadline, aur 2-3 important tips do. Short rakho.`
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
        style={{ backgroundImage: 'linear-gradient(rgba(168,85,247,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(168,85,247,0.03) 1px, transparent 1px)', backgroundSize: '60px 60px' }}
      />
      <motion.div
        animate={{ x: [0, 60, 0], y: [0, -40, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="fixed top-[-200px] left-[-200px] w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.07) 0%, transparent 70%)' }}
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
        <span className="text-xl">📋</span>
        <div>
          <h1 className="text-white font-bold text-base">ITR Form Helper</h1>
          <p className="text-slate-500 text-xs">Kaunsa form bharna hai — AI batayega</p>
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
            📋
          </motion.div>
          <h2 className="text-white font-bold text-3xl mb-2">ITR Form Helper</h2>
          <p className="text-slate-400 text-sm">Income type batao — AI sahi ITR form suggest karega!</p>
        </motion.div>

        {/* Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex justify-between mb-10 relative"
        >
          <div className="absolute top-4 left-[15%] right-[15%] h-px bg-white/10" />
          {steps.map((s, i) => (
            <div key={i} className="flex flex-col items-center gap-2 z-10 w-1/3">
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="w-8 h-8 rounded-full bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400 text-xs font-bold"
              >
                {s.num}
              </motion.div>
              <div className="text-center">
                <div className="text-white text-xs font-medium">{s.title}</div>
                <div className="text-slate-500 text-xs">{s.desc}</div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Income type cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-4"
        >
          <p className="text-slate-400 text-sm mb-4">Apni income type select karo:</p>

          <div className="grid grid-cols-3 gap-3 mb-6">
            {incomeTypes.map((t, i) => (
              <motion.button
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.08 }}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setIncomeType(t.value)}
                className={`relative p-4 rounded-2xl border text-left transition-all overflow-hidden ${
                  incomeType === t.value
                    ? `bg-gradient-to-br ${colorMap[t.color].active} shadow-lg`
                    : 'bg-white/[0.02] border-white/10 hover:border-white/20 hover:bg-white/[0.05]'
                }`}
              >
                {/* Selected checkmark */}
                <AnimatePresence>
                  {incomeType === t.value && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      className="absolute top-2 right-2 w-5 h-5 bg-white/20 rounded-full flex items-center justify-center text-white text-xs"
                    >
                      ✓
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.4 }}
                  className={`w-10 h-10 rounded-xl border flex items-center justify-center text-xl mb-3 ${
                    incomeType === t.value ? colorMap[t.color].icon : 'bg-white/5 border-white/10'
                  }`}
                >
                  {t.icon}
                </motion.div>

                {/* Label */}
                <div className={`font-semibold text-sm mb-0.5 ${incomeType === t.value ? 'text-white' : 'text-slate-300'}`}>
                  {t.label}
                </div>

                {/* Desc */}
                <div className="text-slate-500 text-xs mb-2">{t.desc}</div>

                {/* Form badge */}
                <div className={`text-xs font-bold px-2 py-0.5 rounded-full w-fit ${
                  incomeType === t.value ? colorMap[t.color].badge : 'bg-white/5 text-slate-500'
                }`}>
                  {t.form}
                </div>

              </motion.button>
            ))}
          </div>

          {/* Submit button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={getITRSuggestion}
            disabled={loading || !incomeType}
            className="w-full bg-purple-600 hover:bg-purple-500 text-white py-3 rounded-xl text-sm font-medium disabled:opacity-40 transition-colors"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                >
                  ⟳
                </motion.span>
                Soch raha hoon...
              </span>
            ) : 'Kaunsa ITR Form Bharna Hai? →'}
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
              className="bg-purple-500/5 border border-purple-500/20 rounded-2xl p-6"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">✅</span>
                <span className="text-purple-400 font-medium text-sm">AI ka Suggestion</span>
              </div>
              <p className="text-slate-200 text-sm leading-relaxed whitespace-pre-wrap">{result}</p>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  )
}