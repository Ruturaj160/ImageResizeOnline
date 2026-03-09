import mongoose from 'mongoose'

const companySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    width: {
      type: Number,
      required: true,
    },
    height: {
      type: Number,
      required: true,
    },
    aspectRatio: {
      type: String,
      default: null,
    },
    maxFileSize: {
      type: Number,
      required: true,
    },
    backgroundColor: {
      type: String,
      default: '#FFFFFF',
    },
    outputFormat: {
      type: String,
      enum: ['jpg', 'png', 'webp'],
      default: 'jpg',
    },
    category: {
      type: String,
      default: 'compliance',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
)

export const Company = mongoose.model('Company', companySchema)
