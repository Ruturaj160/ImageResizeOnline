import { useState, useEffect } from 'react'
import LandingPage from './pages/LandingPage'
import CompanySelector from './pages/CompanySelector'
import ImageUploader from './pages/ImageUploader'
import AdminPanel from './pages/AdminPanel'

export default function App() {
  const [currentPage, setCurrentPage] = useState('landing')
  const [companies, setCompanies] = useState([])
  const [selectedCompany, setSelectedCompany] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchCompanies()
  }, [])

  const fetchCompanies = async () => {
    setLoading(true)
    setError(null)
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000'
      const response = await fetch(`${apiUrl}/api/companies`)
      if (!response.ok) {
        throw new Error('Failed to fetch companies')
      }
      const data = await response.json()
      setCompanies(data)
    } catch (err) {
      console.error('[v0] Failed to fetch companies:', err)
      setError('Unable to connect to the server. Make sure the backend is running.')
    } finally {
      setLoading(false)
    }
  }

  const handleCompanySelect = (company) => {
    setSelectedCompany(company)
    setCurrentPage('upload')
  }

  const renderPage = () => {
    if (error && currentPage !== 'landing') {
      return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
          <div className="max-w-md text-center">
            <h2 className="mb-4 text-2xl font-bold text-red-600">Connection Error</h2>
            <p className="mb-6 text-gray-600">{error}</p>
            <button
              onClick={() => {
                setCurrentPage('landing')
                fetchCompanies()
              }}
              className="rounded-lg bg-blue-600 px-6 py-2 text-white hover:bg-blue-700"
            >
              Return Home & Retry
            </button>
          </div>
        </div>
      )
    }

    switch (currentPage) {
      case 'landing':
        return (
          <LandingPage
            onGetStarted={() => setCurrentPage('companies')}
            onAdminClick={() => setCurrentPage('admin')}
          />
        )
      case 'companies':
        return (
          <CompanySelector
            companies={companies}
            loading={loading}
            onSelectCompany={handleCompanySelect}
            onBack={() => setCurrentPage('landing')}
          />
        )
      case 'upload':
        return (
          <ImageUploader
            company={selectedCompany}
            onBack={() => setCurrentPage('companies')}
          />
        )
      case 'admin':
        return (
          <AdminPanel
            companies={companies}
            loading={loading}
            onCompaniesUpdate={fetchCompanies}
            onBack={() => setCurrentPage('landing')}
          />
        )
      default:
        return <LandingPage onGetStarted={() => setCurrentPage('companies')} />
    }
  }

  return <div className="min-h-screen bg-background">{renderPage()}</div>
}
