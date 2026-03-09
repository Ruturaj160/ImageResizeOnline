import { useState } from "react"
import { Button } from "../components/ui/button.jsx"
import { Card } from "../components/ui/card.jsx"
import { ArrowLeft, Upload, Download, Check } from "lucide-react"

export default function ImageUploader({ company, onBack }) {

  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [processed, setProcessed] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const API_URL = "http://localhost:5000/api/images/process-image"

  const handleFile = (selectedFile) => {

    if (!selectedFile || !selectedFile.type.startsWith("image/")) {
      setError("Please select a valid image file")
      return
    }

    setFile(selectedFile)
    setError(null)
    setProcessed(null)

    const reader = new FileReader()

    reader.onload = (e) => {
      setPreview(e.target.result)
    }

    reader.readAsDataURL(selectedFile)
  }

  const handleDrop = (e) => {
    e.preventDefault()

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }

  const handleProcess = async () => {

    if (!file) {
      setError("Please upload an image first")
      return
    }

    setLoading(true)
    setError(null)

    try {

      const formData = new FormData()
      formData.append("file", file)
      formData.append("companyId", company._id)

      const response = await fetch(API_URL, {
        method: "POST",
        body: formData
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || "Image processing failed")
      }

      const blob = await response.blob()
      const imageUrl = URL.createObjectURL(blob)

      setProcessed(imageUrl)

    } catch (err) {

      console.error(err)
      setError(err.message)

    } finally {

      setLoading(false)

    }

  }

  const handleDownload = () => {

    if (!processed) return

    const a = document.createElement("a")

    a.href = processed
    a.download = `${company.name}_resized.${company.outputFormat}`

    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)

  }

  return (

    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 px-4 py-12">

      <div className="mx-auto max-w-4xl">

        {/* Header */}

        <div className="mb-8 flex items-center gap-4">

          <Button variant="ghost" onClick={onBack}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>

          <h1 className="text-3xl font-bold">{company.name}</h1>

        </div>

        <div className="grid gap-8 md:grid-cols-2">

          {/* Original Image */}

          <Card className="p-8">

            <h2 className="mb-4 font-semibold">Original Image</h2>

            <div
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
              className="relative mb-6 flex min-h-64 flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-gray-300 bg-white p-8 text-center"
            >

              {preview ? (

                <img
                  src={preview}
                  alt="Preview"
                  className="max-h-48 object-contain"
                />

              ) : (

                <>
                  <Upload className="h-8 w-8 text-gray-400" />
                  <p>Drag & drop image or click</p>
                </>

              )}

              <input
                type="file"
                accept="image/*"
                className="absolute inset-0 opacity-0 cursor-pointer"
                onChange={(e) => handleFile(e.target.files[0])}
              />

            </div>

            {file && (

              <div className="mb-6 text-sm">

                <p>{file.name}</p>
                <p>Size: {(file.size / 1024).toFixed(2)} KB</p>

              </div>

            )}

            {error && (

              <div className="mb-4 text-sm text-red-500">
                {error}
              </div>

            )}

            <Button
              onClick={handleProcess}
              disabled={loading}
              className="w-full"
            >

              {loading ? "Processing..." : "Process Image"}

            </Button>

          </Card>

          {/* Processed Image */}

          <Card className="p-8">

            <h2 className="mb-4 font-semibold">Processed Image</h2>

            <div className="mb-6 flex min-h-64 items-center justify-center rounded-lg border bg-white">

              {processed ? (

                <div className="text-center">

                  <img
                    src={processed}
                    alt="Processed"
                    className="max-h-48 mx-auto rounded-lg shadow"
                  />

                  <div className="mt-4 flex items-center justify-center gap-2 text-green-600">

                    <Check className="h-5 w-5" />
                    Ready to download

                  </div>

                </div>

              ) : (

                <p className="text-gray-400">
                  Processed image will appear here
                </p>

              )}

            </div>

            <Button
              onClick={handleDownload}
              disabled={!processed}
              variant="outline"
              className="w-full"
            >

              <Download className="mr-2 h-4 w-4" />
              Download Image

            </Button>

          </Card>

        </div>

      </div>

    </div>

  )
}