import dotenv from 'dotenv'
import { connectDB, disconnectDB } from '../config/database.js'
import { Company } from '../models/Company.js'

dotenv.config()

const defaultCompanies = [
  {
    name: 'LinkedIn',
    width: 200,
    height: 200,
    aspectRatio: '1:1',
    maxFileSize: 512000, // 500KB
    backgroundColor: '#FFFFFF',
    outputFormat: 'jpg',
    category: 'social-media',
  },
  {
    name: 'Passport',
    width: 354,
    height: 413,
    aspectRatio: '6:7',
    maxFileSize: 307200, // 300KB
    backgroundColor: '#F5F5F5',
    outputFormat: 'jpg',
    category: 'travel',
  },
  {
    name: 'Driving License',
    width: 220,
    height: 140,
    aspectRatio: '11:7',
    maxFileSize: 409600, // 400KB
    backgroundColor: '#FFFFFF',
    outputFormat: 'jpg',
    category: 'identity',
  },
  {
    name: 'Facebook',
    width: 600,
    height: 315,
    aspectRatio: '1.91:1',
    maxFileSize: 1048576, // 1MB
    backgroundColor: '#FFFFFF',
    outputFormat: 'png',
    category: 'social-media',
  },
  {
    name: 'Instagram',
    width: 1080,
    height: 1080,
    aspectRatio: '1:1',
    maxFileSize: 819200, // 800KB
    backgroundColor: '#FFFFFF',
    outputFormat: 'jpg',
    category: 'social-media',
  },
]

async function seedDatabase() {
  try {
    await connectDB()
    console.log('[v0] Connected to MongoDB')

    // Clear existing companies
    await Company.deleteMany({})
    console.log('[v0] Cleared existing companies')

    // Insert default companies
    const created = await Company.insertMany(defaultCompanies)
    console.log(`[v0] Created ${created.length} companies:`)
    created.forEach((company) => {
      console.log(`  - ${company.name} (${company.width}x${company.height})`)
    })

    console.log('[v0] Database seeding completed successfully')
  } catch (error) {
    console.error('[v0] Seeding error:', error)
  } finally {
    disconnectDB()
  }
}

seedDatabase()
