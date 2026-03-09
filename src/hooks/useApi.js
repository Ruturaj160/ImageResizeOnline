import { useCallback } from 'react'

export function useApi() {
  const getApiUrl = useCallback(() => {
    return import.meta.env.VITE_API_URL || 'http://localhost:5000'
  }, [])

  const request = useCallback(async (endpoint, options = {}) => {
    const apiUrl = getApiUrl()
    const url = `${apiUrl}${endpoint}`

    try {
      const response = await fetch(url, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error || `API error: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error('[v0] API request error:', error)
      throw error
    }
  }, [getApiUrl])

  const get = useCallback((endpoint) => {
    return request(endpoint, { method: 'GET' })
  }, [request])

  const post = useCallback((endpoint, data) => {
    return request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }, [request])

  const put = useCallback((endpoint, data) => {
    return request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }, [request])

  const delete_ = useCallback((endpoint) => {
    return request(endpoint, { method: 'DELETE' })
  }, [request])

  const uploadFile = useCallback(async (endpoint, file, additionalData = {}) => {
    const apiUrl = getApiUrl()
    const url = `${apiUrl}${endpoint}`

    const formData = new FormData()
    formData.append('file', file)

    Object.entries(additionalData).forEach(([key, value]) => {
      formData.append(key, value)
    })

    try {
      const response = await fetch(url, {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error || `Upload failed: ${response.status}`)
      }

      return await response.blob()
    } catch (error) {
      console.error('[v0] File upload error:', error)
      throw error
    }
  }, [getApiUrl])

  return {
    get,
    post,
    put,
    delete: delete_,
    uploadFile,
    getApiUrl,
  }
}
