import { Company } from "../models/Company.js"
import {
  processImage,
  validateImageFile,
  cleanupFile
} from "../services/imageProcessingService.js"

export async function processImageUpload(req, res) {
  try {

    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" })
    }

    const { companyId } = req.body

    if (!companyId) {
      await cleanupFile(req.file.path)
      return res.status(400).json({ error: "Company ID is required" })
    }

    const company = await Company.findById(companyId)

    if (!company) {
      await cleanupFile(req.file.path)
      return res.status(404).json({ error: "Company not found" })
    }

    // ✅ PASS COMPANY HERE
    const validationErrors = await validateImageFile(req.file, company)

    if (validationErrors.length > 0) {
      await cleanupFile(req.file.path)
      return res.status(400).json({ errors: validationErrors })
    }

    const result = await processImage(
      req.file.path,
      company,
      req.file.destination
    )

    await cleanupFile(req.file.path)

    res.download(
      result.path,
      `${company.name.toLowerCase()}_resized.${company.outputFormat}`,
      async () => {
        await cleanupFile(result.path)
      }
    )

  } catch (error) {

    if (req.file) {
      await cleanupFile(req.file.path)
    }

    res.status(500).json({ error: error.message })
  }
}