// import { useState } from 'react'
// import { useNavigate } from 'react-router-dom'

// function PDFUpload() {

//   // file — user ne jo PDF select ki hai
//   const [file, setFile] = useState(null)

//   // result — AI ka analysis yahan dikhega
//   const [result, setResult] = useState('')

//   // loading — jab AI analyse kar raha ho
//   const [loading, setLoading] = useState(false)

//   // navigate — back button ke liye
//   const navigate = useNavigate()

//   const uploadAndAnalyse = async () => {

//     // Agar file select nahi ki toh kuch mat karo
//     if (!file) return

//     setLoading(true)

//     try {
//       // FormData — file server ko bhejne ke liye
//       // JSON mein file nahi bhej sakte — isliye FormData use karte hain
//       const formData = new FormData()
//       formData.append('pdf', file)

//       // Server ko PDF bhej rahe hain
//       const response = await fetch('http://localhost:5000/api/upload', {
//         method: 'POST',
//         body: formData
//       })

//       const data = await response.json()

//       // AI ka analysis result mein store kar rahe hain
//       setResult(data.reply)

//     } catch (error) {
//       setResult('Kuch gadbad ho gayi — dobara try karo!')
//     }

//     setLoading(false)
//   }

//   return (
//     <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
//       <div className="bg-white w-full max-w-lg rounded-xl shadow-lg p-6">

//         {/* Header */}
//         <div className="flex items-center gap-3 mb-6">
//           <button
//             onClick={() => navigate('/')}
//             className="text-gray-400 hover:text-gray-600"
//           >
//             ← Back
//           </button>
//           <h1 className="text-2xl font-bold text-orange-600">PDF Analyser</h1>
//         </div>

//         {/* File upload area */}
//         <div className="mb-6">
//           <label className="text-sm text-gray-500 mb-1 block">
//             PDF ya Invoice upload karo
//           </label>

//           {/* File input */}
//           <input
//             type="file"
//             accept=".pdf"
//             onChange={(e) => setFile(e.target.files[0])}
//             className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:border-orange-400"
//           />

//           {/* File name dikhao agar select hua */}
//           {file && (
//             <p className="text-sm text-green-600 mt-2">
//               Selected: {file.name}
//             </p>
//           )}
//         </div>

//         {/* Upload button */}
//         <button
//           onClick={uploadAndAnalyse}
//           disabled={loading || !file}
//           className="w-full bg-orange-600 text-white py-3 rounded-xl hover:bg-orange-700 disabled:opacity-50"
//         >
//           {loading ? 'Analyse ho raha hai...' : 'PDF Analyse Karo'}
//         </button>

//         {/* Result — AI ka analysis yahan dikhega */}
//         {result && (
//           <div className="mt-6 bg-orange-50 border border-orange-200 rounded-xl p-4">
//             <p className="text-sm text-gray-700 whitespace-pre-wrap">{result}</p>
//           </div>
//         )}

//       </div>
//     </div>
//   )
// }

// export default PDFUpload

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
    const over = (e) => setHovered(!!e.target.closest('button, a, input, [data-hover]'))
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
        className="fixed pointer-events-none z-[9999] w-8 h-8 rounded-full border border-orange-400/60 mix-blend-difference"
      />
      <motion.div
        style={{ left: cursorX, top: cursorY, translateX: '-50%', translateY: '-50%' }}
        animate={{ scale: clicked ? 0.5 : 1 }}
        className="fixed pointer-events-none z-[9999] w-2 h-2 rounded-full bg-orange-400"
      />
    </>
  )
}

export default function PDFUpload() {
  const [file, setFile] = useState(null)
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [dragOver, setDragOver] = useState(false)
  const navigate = useNavigate()

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    const dropped = e.dataTransfer.files[0]
    if (dropped && dropped.type === 'application/pdf') {
      setFile(dropped)
    }
  }

  const uploadAndAnalyse = async () => {
    if (!file) return
    setLoading(true)
    setResult('')
    try {
      const formData = new FormData()
      formData.append('pdf', file)
      const response = await fetch('http://localhost:5000/api/upload', {
        method: 'POST',
        body: formData
      })
      const data = await response.json()
      setResult(data.reply)
    } catch (error) {
      setResult('Kuch gadbad ho gayi — dobara try karo!')
    }
    setLoading(false)
  }

  const features = [
    { icon: '🔍', text: 'GST amount detect karta hai' },
    { icon: '📊', text: 'Invoice summary banata hai' },
    { icon: '⚠️', text: 'Errors aur issues batata hai' },
    { icon: '💡', text: 'Tax saving tips deta hai' },
  ]

  return (
    <div className="min-h-screen bg-[#050810] cursor-none">
      <CustomCursor />

      {/* Background */}
      <div className="fixed inset-0 pointer-events-none"
        style={{ backgroundImage: 'linear-gradient(rgba(249,115,22,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.03) 1px, transparent 1px)', backgroundSize: '60px 60px' }}
      />
      <motion.div
        animate={{ x: [0, 60, 0], y: [0, -40, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="fixed top-[-200px] left-[-200px] w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(249,115,22,0.07) 0%, transparent 70%)' }}
      />
      <motion.div
        animate={{ x: [0, -60, 0], y: [0, 40, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
        className="fixed bottom-[-200px] right-[-200px] w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.06) 0%, transparent 70%)' }}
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
        <span className="text-xl">📄</span>
        <div>
          <h1 className="text-white font-bold text-base">PDF Analyser</h1>
          <p className="text-slate-500 text-xs">Invoice upload karo — AI analyse karega</p>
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
            📄
          </motion.div>
          <h2 className="text-white font-bold text-3xl mb-2">PDF Analyser</h2>
          <p className="text-slate-400 text-sm">Invoice ya PDF upload karo — AI poora analyse karke summary dega!</p>
        </motion.div>

        {/* Features row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-4 gap-2 mb-8"
        >
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + i * 0.08 }}
              whileHover={{ scale: 1.05 }}
              className="bg-white/[0.03] border border-white/10 rounded-xl p-3 text-center"
            >
              <div className="text-xl mb-1">{f.icon}</div>
              <div className="text-slate-400 text-xs leading-tight">{f.text}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Upload area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-4"
        >
          {/* Drag and drop zone */}
          <motion.div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            animate={{
              borderColor: dragOver ? 'rgba(249,115,22,0.6)' : file ? 'rgba(34,197,94,0.4)' : 'rgba(255,255,255,0.1)',
              backgroundColor: dragOver ? 'rgba(249,115,22,0.05)' : file ? 'rgba(34,197,94,0.03)' : 'rgba(255,255,255,0.02)'
            }}
            className="border-2 border-dashed rounded-2xl p-10 text-center mb-4 transition-colors"
          >
            <AnimatePresence mode="wait">
              {!file ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-5xl mb-4"
                  >
                    📂
                  </motion.div>
                  <p className="text-white font-medium mb-1">PDF yahan drop karo</p>
                  <p className="text-slate-500 text-sm mb-4">ya neeche se select karo</p>
                  <label className="cursor-pointer">
                    <span className="bg-orange-600/80 hover:bg-orange-500 text-white text-sm px-6 py-2.5 rounded-xl transition-colors">
                      PDF Select Karo
                    </span>
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={(e) => setFile(e.target.files[0])}
                      className="hidden"
                    />
                  </label>
                </motion.div>
              ) : (
                <motion.div
                  key="selected"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center"
                >
                  <motion.div
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-5xl mb-3"
                  >
                    📑
                  </motion.div>
                  <p className="text-green-400 font-medium mb-1">{file.name}</p>
                  <p className="text-slate-500 text-xs mb-3">
                    {(file.size / 1024).toFixed(1)} KB
                  </p>
                  <button
                    onClick={() => { setFile(null); setResult('') }}
                    className="text-slate-500 hover:text-red-400 text-xs transition-colors"
                  >
                    ✕ Remove
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Analyse button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={uploadAndAnalyse}
            disabled={loading || !file}
            className="w-full bg-orange-600 hover:bg-orange-500 text-white py-3 rounded-xl text-sm font-medium disabled:opacity-40 transition-colors"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                >
                  ⟳
                </motion.span>
                Analyse ho raha hai...
              </span>
            ) : 'PDF Analyse Karo →'}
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
              className="bg-orange-500/5 border border-orange-500/20 rounded-2xl p-6"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">✅</span>
                <span className="text-orange-400 font-medium text-sm">AI ka Analysis</span>
              </div>
              <p className="text-slate-200 text-sm leading-relaxed whitespace-pre-wrap">{result}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Security note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-6 text-center"
        >
          <p className="text-slate-600 text-xs">
            🔒 Tera PDF server pe save nahi hota — sirf analyse hota hai
          </p>
        </motion.div>

      </div>
    </div>
  )
}