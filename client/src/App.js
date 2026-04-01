import { BrowserRouter, Routes, Route } from 'react-router-dom'

// BrowserRouter — poori app ko routing deta hai
// Routes — saare routes yahan define honge
// Route — ek ek page ka path yahan likhenge

// Saare pages import kar rahe hain
import Home from './pages/Home'
import GSTCalculator from './pages/GSTCalculator'
import ITRHelper from './pages/ITRHelper'
import Chat from './pages/Chat'
import PDFUpload from './pages/PDFUpload'

// App.js mein pehle wali Chat UI thi
// Ab usse alag file mein le jaayenge


function App() {
  return (

    // BrowserRouter — poori app wrap kar raha hai
    // Iske bina routing kaam nahi karegi
    <BrowserRouter>
      <Routes>

        {/* / — Home page — sabse pehle yahan aayega user */}
        <Route path="/" element={<Home />} />

        {/* /chat — Chat page — GST sawaal poochho */}
        <Route path="/chat" element={<Chat />} />

        {/* /gst — GST Calculator page */}
        <Route path="/gst" element={<GSTCalculator />} />

        {/* /itr — ITR Helper page */}
        <Route path="/itr" element={<ITRHelper />} />

         {/* PDF Upload page ka route */}
        <Route path="/pdf" element={<PDFUpload />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App