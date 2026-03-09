import mongoose from "mongoose"

export async function connectDB() {
  try {
    const mongoURI = process.env.MONGODB_URI

    if (!mongoURI) {
      throw new Error("MONGODB_URI is not defined in .env file")
    }

    await mongoose.connect(mongoURI)

    console.log("[v0] MongoDB connected successfully")
  } catch (error) {
    console.error("[v0] MongoDB connection error:", error)
    process.exit(1)
  }
}

export function disconnectDB() {
  mongoose.connection.close(() => {
    console.log("[v0] MongoDB disconnected")
  })
}