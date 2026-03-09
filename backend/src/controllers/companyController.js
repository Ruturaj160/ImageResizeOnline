import { Company } from "../models/Company.js"

// Get all companies
export async function getCompanies(req, res) {
  try {
    const companies = await Company.find()
    res.json(companies)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// Get single company
export async function getCompany(req, res) {
  try {
    const company = await Company.findById(req.params.id)

    if (!company) {
      return res.status(404).json({ error: "Company not found" })
    }

    res.json(company)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// Create company
export async function createCompany(req, res) {
  try {
    const company = new Company(req.body)
    const saved = await company.save()

    res.status(201).json(saved)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// Update company
export async function updateCompany(req, res) {
  try {
    const updated = await Company.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )

    if (!updated) {
      return res.status(404).json({ error: "Company not found" })
    }

    res.json(updated)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

// Delete company
export async function deleteCompany(req, res) {
  try {
    const deleted = await Company.findByIdAndDelete(req.params.id)

    if (!deleted) {
      return res.status(404).json({ error: "Company not found" })
    }

    res.json({ message: "Company deleted successfully" })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}