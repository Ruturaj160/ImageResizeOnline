import { useState } from 'react'
import { Button } from '../components/ui/button.jsx'
import { Card } from '../components/ui/card.jsx'
import { Input } from '../components/ui/input.jsx'
import { ArrowLeft, Search } from 'lucide-react'

export default function CompanySelector({ companies, loading, onSelectCompany, onBack }) {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredCompanies = companies.filter((company) =>
    company.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="mb-4 inline-block h-8 w-8 animate-spin rounded-full border-4 border-gray-300 border-t-blue-600"></div>
          <p className="text-gray-600">Loading companies...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 px-4 py-12">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8 flex items-center gap-4">
          <Button variant="ghost" onClick={onBack}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Select Company</h1>
            <p className="text-gray-600">Choose the compliance standard for your image</p>
          </div>
        </div>

        {/* Search */}
        <div className="mb-8 flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <Input
              placeholder="Search companies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Companies Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCompanies.map((company) => (
            <Card
              key={company._id}
              className="cursor-pointer transition-all hover:shadow-lg hover:scale-105"
              onClick={() => onSelectCompany(company)}
            >
              <div className="p-6">
                <h3 className="mb-4 text-xl font-bold">{company.name}</h3>
                <div className="mb-4 space-y-2 text-sm text-gray-600">
                  <p>
                    <span className="font-semibold">Size:</span> {company.width}x{company.height}px
                  </p>
                  <p>
                    <span className="font-semibold">Format:</span> {company.outputFormat.toUpperCase()}
                  </p>
                  <p>
                    <span className="font-semibold">Max Size:</span> {(company.maxFileSize / 1024).toFixed(0)}KB
                  </p>
                  {company.aspectRatio && (
                    <p>
                      <span className="font-semibold">Aspect Ratio:</span> {company.aspectRatio}
                    </p>
                  )}
                </div>
                <Button className="w-full">Select</Button>
              </div>
            </Card>
          ))}
        </div>

        {filteredCompanies.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600">No companies found matching your search</p>
          </div>
        )}
      </div>
    </div>
  )
}
