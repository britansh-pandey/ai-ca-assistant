// Express router import kar rahe hain
const express = require('express')
const router = express.Router()

// Groq SDK import kar rahe hain — yeh free AI service hai
const Groq = require('groq-sdk')

// Groq client bana rahe hain — .env se API key le raha hai
const client = new Groq({
  apiKey: process.env.GROQ_API_KEY
})

// POST route — jab frontend message bhejega tab yeh chalega
router.post('/', async (req, res) => {
  try {

    // Frontend ne jo message bheja woh nikaal rahe hain
    const { message } = req.body

    // Groq API call kar rahe hain
    const response = await client.chat.completions.create({

      // Free aur powerful model — Claude jaisa kaam karta hai
      model: 'llama-3.3-70b-versatile',

      // Maximum words mein jawab
      max_tokens: 1024,

      messages: [
        {
          // System prompt — AI ko CA ki role dete hain
          role: 'system',
          content: `Tu ek expert Indian CA (Chartered Accountant) hai. 
                   Tera kaam hai GST aur ITR ke sawaalon ka 
                   simple Hindi/English mein jawab dena. 
                   Hamesha yeh disclaimer do: "Yeh general 
                   information hai, apne CA se verify karein.
                   sarcasm mai answer karna aur thodi bakchodi bhi karo"`
        },
        {
          // User ka actual message
          role: 'user',
          content: message
        }
      ]
    })

    // Groq ka jawab frontend ko bhej rahe hain
    res.json({
      reply: response.choices[0].message.content
    })

  } catch (error) {
    // Error aaye toh terminal mein dikhao
    console.error('Full error:', error.message)
    res.status(500).json({ error: 'Kuch gadbad ho gayi!' })
  }
})

// Router export kar rahe hain — index.js use karega
module.exports = router