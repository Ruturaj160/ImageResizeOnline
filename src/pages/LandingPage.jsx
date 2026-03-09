import { Button } from '../components/ui/button.jsx'
import { Card } from '../components/ui/card.jsx'

export default function LandingPage({ onGetStarted, onAdminClick }) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-100 via-blue-50 to-purple-100 px-6 py-16">

      {/* Background Blur */}
      <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-blue-400/20 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-purple-400/20 blur-3xl"></div>

      <div className="relative w-full max-w-6xl">

        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="mb-4 text-6xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            ImageResizeOnline
          </h1>

          <p className="mx-auto max-w-2xl text-lg text-gray-600">
            Professional image resizing and format conversion for official
            compliance standards like passports, social media and job portals.
          </p>
        </div>

        {/* CTA Buttons (Moved Up) */}
        <div className="mb-16 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">

          <Button
            onClick={onGetStarted}
            size="lg"
            className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 text-white shadow-lg transition hover:scale-105 hover:shadow-xl"
          >
            Get Started
          </Button>

          <Button
            onClick={onAdminClick}
            variant="outline"
            size="lg"
            className="rounded-xl border-gray-300 px-8 shadow-sm hover:bg-gray-50"
          >
            Admin Panel
          </Button>

        </div>

        {/* Feature Cards */}
        <div className="mb-16 grid gap-8 md:grid-cols-3">

          <Card className="group cursor-pointer rounded-2xl border bg-white/70 p-8 text-center shadow-lg backdrop-blur-md transition hover:-translate-y-2 hover:shadow-xl">
            <div className="mb-4 text-5xl transition group-hover:scale-110">📐</div>
            <h3 className="mb-2 text-lg font-semibold">Smart Resizing</h3>
            <p className="text-sm text-gray-600">
              Automatically resize images to exact specifications.
            </p>
          </Card>

          <Card className="group cursor-pointer rounded-2xl border bg-white/70 p-8 text-center shadow-lg backdrop-blur-md transition hover:-translate-y-2 hover:shadow-xl">
            <div className="mb-4 text-5xl transition group-hover:scale-110">🎨</div>
            <h3 className="mb-2 text-lg font-semibold">Format Conversion</h3>
            <p className="text-sm text-gray-600">
              Convert images to PNG, JPG and WebP with compression.
            </p>
          </Card>

          <Card className="group cursor-pointer rounded-2xl border bg-white/70 p-8 text-center shadow-lg backdrop-blur-md transition hover:-translate-y-2 hover:shadow-xl">
            <div className="mb-4 text-5xl transition group-hover:scale-110">⚡</div>
            <h3 className="mb-2 text-lg font-semibold">Instant Processing</h3>
            <p className="text-sm text-gray-600">
              Fast processing with instant preview before download.
            </p>
          </Card>

        </div>

        {/* Supported Platforms */}
        <div className="text-center">
          <h2 className="mb-4 text-3xl font-bold text-gray-900">
            Supported Compliance Standards
          </h2>

          <p className="mx-auto mb-6 max-w-xl text-gray-600">
            Resize images perfectly for popular platforms and official documents.
          </p>

          <div className="flex flex-wrap justify-center gap-3 text-sm text-gray-700">
            <span className="rounded-full bg-white px-4 py-2 shadow">LinkedIn</span>
            <span className="rounded-full bg-white px-4 py-2 shadow">Passport</span>
            <span className="rounded-full bg-white px-4 py-2 shadow">Driving License</span>
            <span className="rounded-full bg-white px-4 py-2 shadow">Facebook</span>
            <span className="rounded-full bg-white px-4 py-2 shadow">Instagram</span>
          </div>
        </div>

      </div>
    </div>
  )
}