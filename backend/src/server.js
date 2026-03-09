import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import path from "path"
import { fileURLToPath } from "url"

import { connectDB } from "./config/database.js"
import companyRoutes from "./routes/companyRoutes.js"
import imageRoutes from "./routes/imageRoutes.js"

// Fix __dirname for ES modules
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Load environment variables
dotenv.config({ path: path.join(__dirname, "../.env") })

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:3000",
    credentials: true,
  })
)

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Serve uploaded images
app.use("/uploads", express.static(path.join(__dirname, "uploads")))

// Health check route
app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    message: "Server is running",
    timestamp: new Date().toISOString(),
  })
})

// Routes
app.use("/api/companies", companyRoutes)
app.use("/api/images", imageRoutes)

// Global error handler
app.use((err, req, res, next) => {
  console.error("Error:", err)

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  })
})

// Start server
const startServer = async () => {
  try {
    console.log("Connecting to MongoDB...")
    await connectDB()

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`)
    })
  } catch (error) {
    console.error("Server failed to start:", error)
    process.exit(1)
  }
}

startServer()