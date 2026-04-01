const express = require('express')
const router = express.Router()
const multer = require('multer')
// pdf-parse ko sahi tarike se import kar rahe hain
// pdf-parse ko default export ki tarah import kar rahe hain
const pdfParse = require('pdf-parse')

const Groq = require('groq-sdk')

// Groq client — AI se baat karne ke liye
const client = new Groq({
  apiKey: process.env.GROQ_API_KEY
})

// Multer setup — PDF file receive karne ke liye
// memoryStorage — file disk pe save nahi hogi, memory mein rahegi
const storage = multer.memoryStorage()
const upload = multer({ storage: storage })

// POST route — frontend se PDF aayegi yahan
router.post('/', upload.single('pdf'), async (req, res) => {
  try {

    // Agar file nahi aayi toh error do
    if (!req.file) {
      return res.status(400).json({ error: 'PDF file nahi mili!' })
    }

    // PDF se text nikaal rahe hain
    // req.file.buffer — file ka data memory mein hai
    const pdfData = await pdfParse(req.file.buffer)

    // PDF ka text nikal aaya
    const pdfText = pdfData.text

    // Groq ko PDF ka text de rahe hain analyse karne ke liye
    const response = await client.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      max_tokens: 1024,
      messages: [
        {
          role: 'system',
          // AI ko bata rahe hain ki CA ki role mein analyse kare
          content: `Tu ek expert Indian CA hai. 
                   PDF/Invoice analyse karke batao:
                   1. Total amount kitna hai
                   2. GST kitna laga hai
                   3. Koi important details
                   4. Koi issue hai toh batao
                   Simple Hindi/English mein batao.`
        },
        {
          role: 'user',
          // PDF ka text AI ko bhej rahe hain
          content: `Yeh invoice/PDF analyse karo:\n\n${pdfText}`
        }
      ]
    })

    // AI ka analysis frontend ko bhej rahe hain
    res.json({
      reply: response.choices[0].message.content
    })

  } catch (error) {
    console.error('Upload error:', error.message)
    res.status(500).json({ error: 'Kuch gadbad ho gayi!' })
  }
})

module.exports = router