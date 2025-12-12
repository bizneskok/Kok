import mongoose, { Document, Schema } from 'mongoose'

export interface IProject extends Document {
  title: string
  description: string
  category: string
  subcategory?: string
  location: string
  coordinates?: {
    lat: number
    lng: number
  }
  investmentAmount: number
  offeredPercentage: number
  currentInvestment: number
  minInvestment?: number
  maxInvestment?: number
  images: string[]
  video?: string
  presentation?: string
  documents: {
    name: string
    url: string
    type: string
    size: number
  }[]
  entrepreneur: mongoose.Types.ObjectId
  status: 'draft' | 'pending' | 'approved' | 'rejected' | 'funded' | 'closed'
  rejectionReason?: string
  tags: string[]
  businessModel: string
  marketSize: string
  competitiveAdvantage: string
  financialProjections: {
    year: number
    revenue: number
    profit: number
  }[]
  team: {
    name: string
    role: string
    experience: string
    avatar?: string
  }[]
  milestones: {
    title: string
    description: string
    deadline: Date
    completed: boolean
  }[]
  risks: {
    title: string
    description: string
    mitigation: string
  }[]
  analytics: {
    views: number
    likes: number
    saves: number
    contacts: number
    shares: number
    uniqueViews: number
    viewDuration: number
    conversionRate: number
  }
  social: {
    website?: string
    linkedin?: string
    twitter?: string
    facebook?: string
    instagram?: string
  }
  isFeatured: boolean
  featuredUntil?: Date
  featuredBy?: mongoose.Types.ObjectId
  isPremium: boolean
  premiumUntil?: Date
  searchScore: number
  createdAt: Date
  updatedAt: Date
}

const ProjectSchema: Schema = new Schema({
  title: {
    type: String,
    required: [true, 'Project title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  description: {
    type: String,
    required: [true, 'Project description is required'],
    maxlength: [5000, 'Description cannot exceed 5000 characters']
  },
  category: {
    type: String,
    required: [true, 'Project category is required'],
    enum: [
      'Technology', 'Real Estate', 'Agriculture', 'Tourism', 'Healthcare',
      'Retail', 'Education', 'Energy', 'Manufacturing', 'Finance',
      'Transportation', 'Food & Beverage', 'Entertainment', 'Other'
    ]
  },
  subcategory: {
    type: String,
    trim: true
  },
  location: {
    type: String,
    required: [true, 'Project location is required'],
    trim: true
  },
  coordinates: {
    lat: {
      type: Number,
      min: [-90, 'Latitude must be between -90 and 90'],
      max: [90, 'Latitude must be between -90 and 90']
    },
    lng: {
      type: Number,
      min: [-180, 'Longitude must be between -180 and 180'],
      max: [180, 'Longitude must be between -180 and 180']
    }
  },
  investmentAmount: {
    type: Number,
    required: [true, 'Investment amount is required'],
    min: [1000, 'Investment amount must be at least $1,000']
  },
  offeredPercentage: {
    type: Number,
    required: [true, 'Offered percentage is required'],
    min: [1, 'Offered percentage must be at least 1%'],
    max: [100, 'Offered percentage cannot exceed 100%']
  },
  currentInvestment: {
    type: Number,
    default: 0,
    min: 0
  },
  minInvestment: {
    type: Number,
    min: [100, 'Minimum investment must be at least $100']
  },
  maxInvestment: {
    type: Number
  },
  images: [{
    type: String,
    required: true
  }],
  video: String,
  presentation: String,
  documents: [{
    name: {
      type: String,
      required: true
    },
    url: {
      type: String,
      required: true
    },
    type: {
      type: String,
      required: true
    },
    size: {
      type: Number,
      required: true
    }
  }],
  entrepreneur: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['draft', 'pending', 'approved', 'rejected', 'funded', 'closed'],
    default: 'draft'
  },
  rejectionReason: String,
  tags: [String],
  businessModel: {
    type: String,
    maxlength: [1000, 'Business model cannot exceed 1000 characters']
  },
  marketSize: {
    type: String,
    maxlength: [500, 'Market size cannot exceed 500 characters']
  },
  competitiveAdvantage: {
    type: String,
    maxlength: [1000, 'Competitive advantage cannot exceed 1000 characters']
  },
  financialProjections: [{
    year: {
      type: Number,
      required: true
    },
    revenue: {
      type: Number,
      required: true,
      min: 0
    },
    profit: {
      type: Number,
      required: true
    }
  }],
  team: [{
    name: {
      type: String,
      required: true
    },
    role: {
      type: String,
      required: true
    },
    experience: {
      type: String,
      required: true
    },
    avatar: String
  }],
  milestones: [{
    title: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    deadline: {
      type: Date,
      required: true
    },
    completed: {
      type: Boolean,
      default: false
    }
  }],
  risks: [{
    title: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    mitigation: {
      type: String,
      required: true
    }
  }],
  analytics: {
    views: {
      type: Number,
      default: 0
    },
    likes: {
      type: Number,
      default: 0
    },
    saves: {
      type: Number,
      default: 0
    },
    contacts: {
      type: Number,
      default: 0
    },
    shares: {
      type: Number,
      default: 0
    },
    uniqueViews: {
      type: Number,
      default: 0
    },
    viewDuration: {
      type: Number,
      default: 0
    },
    conversionRate: {
      type: Number,
      default: 0
    }
  },
  social: {
    website: String,
    linkedin: String,
    twitter: String,
    facebook: String,
    instagram: String
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  featuredUntil: Date,
  featuredBy: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  },
  isPremium: {
    type: Boolean,
    default: false
  },
  premiumUntil: Date,
  searchScore: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
})

// Indexes for better query performance
ProjectSchema.index({ entrepreneur: 1 })
ProjectSchema.index({ category: 1 })
ProjectSchema.index({ status: 1 })
ProjectSchema.index({ location: 1 })
ProjectSchema.index({ investmentAmount: 1 })
ProjectSchema.index({ createdAt: -1 })
ProjectSchema.index({ 'analytics.views': -1 })
ProjectSchema.index({ 'analytics.likes': -1 })
ProjectSchema.index({ isFeatured: 1 })
ProjectSchema.index({ isPremium: 1 })
ProjectSchema.index({ searchScore: -1 })

// Text search index
ProjectSchema.index({
  title: 'text',
  description: 'text',
  category: 'text',
  tags: 'text'
})

// Compound indexes for complex queries
ProjectSchema.index({ status: 1, category: 1, createdAt: -1 })
ProjectSchema.index({ entrepreneur: 1, status: 1 })
ProjectSchema.index({ isFeatured: 1, featuredUntil: 1 })

// Virtual for funding progress
ProjectSchema.virtual('fundingProgress').get(function() {
  return Math.min((this.currentInvestment / this.investmentAmount) * 100, 100)
})

// Virtual for days remaining (if applicable)
ProjectSchema.virtual('daysRemaining').get(function() {
  if (!this.premiumUntil) return null
  const now = new Date()
  const diffTime = this.premiumUntil.getTime() - now.getTime()
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return Math.max(diffDays, 0)
})

// Method to increment analytics
ProjectSchema.methods.incrementAnalytics = function(field: string, value: number = 1) {
  if (this.analytics[field] !== undefined) {
    this.analytics[field] += value
    return this.save()
  }
}

// Method to check if project is fully funded
ProjectSchema.methods.isFullyFunded = function(): boolean {
  return this.currentInvestment >= this.investmentAmount
}

// Method to check if project is active
ProjectSchema.methods.isActive = function(): boolean {
  return this.status === 'approved' && !this.isFullyFunded()
}

// Static method to find active projects
ProjectSchema.statics.findActive = function() {
  return this.find({ 
    status: 'approved',
    currentInvestment: { $lt: this.investmentAmount }
  })
}

// Static method to find featured projects
ProjectSchema.statics.findFeatured = function() {
  return this.find({
    isFeatured: true,
    featuredUntil: { $gt: new Date() }
  })
}

// Static method to find premium projects
ProjectSchema.statics.findPremium = function() {
  return this.find({
    isPremium: true,
    premiumUntil: { $gt: new Date() }
  })
}

// Static method to search projects
ProjectSchema.statics.search = function(query: string, filters: any = {}) {
  const searchQuery = {
    $text: { $search: query },
    status: 'approved',
    ...filters
  }
  
  return this.find(searchQuery)
    .sort({ searchScore: { $meta: 'textScore' } })
    .limit(20)
}

// Pre-save middleware to calculate search score
ProjectSchema.pre('save', function(next) {
  // Simple search score calculation
  let score = 0
  
  // Premium projects get higher score
  if (this.isPremium) score += 10
  
  // Featured projects get higher score
  if (this.isFeatured) score += 5
  
  // Projects with more views get higher score
  score += Math.min(this.analytics.views / 100, 5)
  
  // Projects with more likes get higher score
  score += Math.min(this.analytics.likes / 50, 3)
  
  // New projects get a small boost
  const daysSinceCreated = (Date.now() - this.createdAt.getTime()) / (1000 * 60 * 60 * 24)
  if (daysSinceCreated < 7) score += 2
  
  this.searchScore = score
  next()
})

export default mongoose.model<IProject>('Project', ProjectSchema)