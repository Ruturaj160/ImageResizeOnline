import sharp from 'sharp'
import fs from 'fs/promises'
import path from 'path'

export async function processImage(inputPath, company, outputDir) {
  try {
    const filename = `processed_${Date.now()}.${company.outputFormat}`
    const outputPath = path.join(outputDir, filename)

    // Read the input image
    let image = sharp(inputPath)

    // Get metadata
    const metadata = await image.metadata()

    // Calculate resize parameters
    const { width: targetWidth, height: targetHeight } = company

    // Resize with cover fit (crops to exact dimensions)
    image = image.resize(targetWidth, targetHeight, {
      fit: 'cover',
      position: 'center',
    })

    // Handle background color if needed
    if (company.backgroundColor && company.outputFormat === 'png') {
      image = image.flatten({
        background: company.backgroundColor,
      })
    }

    // Convert to target format with quality optimization
    switch (company.outputFormat) {
      case 'jpg':
        image = image.jpeg({ quality: 90, progressive: true })
        break
      case 'png':
        image = image.png({ compressionLevel: 9 })
        break
      case 'webp':
        image = image.webp({ quality: 90 })
        break
    }

    // Remove metadata for privacy
    image = image.withMetadata(false)

    // Save the file
    await image.toFile(outputPath)

    // Get file stats
    const stats = await fs.stat(outputPath)

    return {
      filename,
      path: outputPath,
      size: stats.size,
      format: company.outputFormat,
      dimensions: {
        width: targetWidth,
        height: targetHeight,
      },
      originalDimensions: {
        width: metadata.width,
        height: metadata.height,
      },
    }
  } catch (error) {
    throw new Error(`Image processing failed: ${error.message}`)
  }
}

export async function validateImageFile(file, company) {
  const errors = []

  // Check file size
  if (file.size > company.maxFileSize) {
    errors.push(`File size exceeds maximum of ${company.maxFileSize / 1024}KB`)
  }

  // Check MIME type
  if (!file.mimetype.startsWith('image/')) {
    errors.push('Invalid file type. Please upload an image.')
  }

  return errors
}

export async function cleanupFile(filePath) {
  try {
    await fs.unlink(filePath)
  } catch (error) {
    console.error('[v0] Error cleaning up file:', error)
  }
}
