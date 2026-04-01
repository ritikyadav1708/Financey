const express = require("express")
const app = express()
const dotenv = require("dotenv")
const connectDB = require("./config/db")
app.use(express.json()); // ✅ MUST BE BEFORE routes
dotenv.config()
connectDB()
const PORT = 5000
app.use("/api/auth" , require("./routes/authRoutes"))

app.listen(5000, ()=>{
  console.log("server is running `${PORT}`")
})

