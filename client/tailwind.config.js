/** @type {import('tailwindcss').Config} */
module.exports = {

  // content — Tailwind ko bata rahe hain ki
  // src folder ki saari .js aur .jsx files mein
  // Tailwind classes use hongi
  // Bina iske Tailwind classes kaam nahi karengi
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],

  // theme — agar custom colors ya fonts chahiye toh yahan likhenge
  // Abhi ke liye empty hai — default Tailwind colors use honge
  theme: {
    extend: {},
  },

  // plugins — extra features chahiye toh yahan add karte hain
  // Abhi koi plugin nahi chahiye
  plugins: [],
}