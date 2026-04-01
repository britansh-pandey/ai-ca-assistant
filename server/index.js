// Express import kar rahe hain — yeh ek framework hai jo server banana aasaan banata hai
const express = require('express')

// CORS import kar rahe hain — yeh React (frontend) ko server se baat karne deta hai
// Bina iske browser block kar deta hai requests
const cors = require('cors')

// Dotenv import kar rahe hain — yeh .env file ki values padhta hai
// Jaise CLAUDE_API_KEY jo humne .env mein rakhi hai
const dotenv = require('dotenv')

// Yeh line actually .env file ko load karti hai memory mein
dotenv.config()

// Express app bana rahe hain — yeh hamara actual server hai
const app = express()

// Yeh middleware hai — har request pe CORS allow karta hai
// Matlab React frontend se aane wali requests accept hongi
app.use(cors())

// Yeh middleware hai — JSON data samajhne ke liye
// Jab frontend se data aayega, yeh usse readable banata hai
app.use(express.json())

// Yeh ek test route hai — browser mein localhost:5000 khologe toh yeh dikhega
// Bas confirm karne ke liye ki server chal raha hai
app.get('/', (req, res) => {
  res.json({ message: 'AI CA Assistant Server chal raha hai!' })
})

// Chat route alag file mein likha hai — wahan se import kar rahe hain
// Kyun alag file? Kyunki code clean aur organized rahe
const chatRoute = require('./routes/chat')

// Yeh line batati hai ki /api/chat pe aane wali requests
// chatRoute file handle karegi
app.use('/api/chat', chatRoute)
// PDF upload route — yahan PDF analyse hogi
const uploadRoute = require('./routes/upload')
app.use('/api/upload', uploadRoute)

// PORT variable — .env se aayega, nahi toh 5000 use hoga
const PORT = process.env.PORT || 5000

// Server start kar rahe hain is PORT pe
// Jab start hoga toh terminal mein message dikhega
app.listen(PORT, () => {
  console.log(`Server ${PORT} pe chal raha hai!`)
})