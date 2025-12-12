import mongoose, { Document, Schema } from 'mongoose'

export interface IUser extends Document {
  email: string
  password: string
  firstName: string
  lastName: string
  avatar?: string
  phone?: string
  location: string
  bio?: string
  company?: string
  position?: string
  role: 'entrepreneur' | 'investor' | 'admin'
  isVerified: boolean
  verificationToken?: string
  resetPasswordToken?: string
  resetPasswordExpires?: Date
  isBlocked: boolean
  blockedUntil?: Date
  lastLogin?: Date
  subscription: {
    type: 'free' | 'premium'
    expiresAt: Date
    stripeCustomerId?: string
    stripeSubscriptionId?: string
  }
  preferences: {
    language: string
    notifications: {
      email: boolean
      sms: boolean
      push: boolean
    }
    privacy: {
      profileVisible: boolean
      showContactInfo: boolean
    }
  }
  social: {
    googleId?: string
    facebookId?: string
    linkedinId?: string
  }
  stats: {
    projectsCreated: number
    projectsInvested: number
    totalInvestment: number
    averageRating: number
    reviewCount: number
  }
  createdAt: Date
  updatedAt: Date
}

const UserSchema: Schema = new Schema({
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters'],
    select: false
  },
  firstName: {
    type: String,
    required: [true, 'First name is required'],
    trim: true,
    maxlength: [50, 'First name cannot exceed 50 characters']
  },
  lastName: {
    type: String,
    required: [true, 'Last name is required'],
    trim: true,
    maxlength: [50, 'Last name cannot exceed 50 characters']
  },
  avatar: {
    type: String,
    default: null
  },
  phone: {
    type: String,
    trim: true,
    match: [/^\+?[1-9]\d{1,14}$/, 'Please enter a valid phone number']
  },
  location: {
    type: String,
    required: [true, 'Location is required'],
    trim: true
  },
  bio: {
    type: String,
    maxlength: [1000, 'Bio cannot exceed 1000 characters']
  },
  company: {
    type: String,
    trim: true,
    maxlength: [100, 'Company name cannot exceed 100 characters']
  },
  position: {
    type: String,
    trim: true,
    maxlength: [100, 'Position cannot exceed 100 characters']
  },
  role: {
    type: String,
    enum: ['entrepreneur', 'investor', 'admin'],
    required: [true, 'Role is required'],
    default: 'entrepreneur'
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  verificationToken: {
    type: String,
    select: false
  },
  resetPasswordToken: {
    type: String,
    select: false
  },
  resetPasswordExpires: {
    type: Date,
    select: false
  },
  isBlocked: {
    type: Boolean,
    default: false
  },
  blockedUntil: {
    type: Date
  },
  lastLogin: {
    type: Date
  },
  subscription: {
    type: {
      type: String,
      enum: ['free', 'premium'],
      default: 'free'
    },
    expiresAt: {
      type: Date,
      default: () => new Date(Date.now() + 365 * 24 * 60 * 60 * 1000) // 1 year from now
    },
    stripeCustomerId: String,
    stripeSubscriptionId: String
  },
  preferences: {
    language: {
      type: String,
      default: 'tk',
      enum: ['tk', 'ru', 'en']
    },
    notifications: {
      email: {
        type: Boolean,
        default: true
      },
      sms: {
        type: Boolean,
        default: false
      },
      push: {
        type: Boolean,
        default: true
      }
    },
    privacy: {
      profileVisible: {
        type: Boolean,
        default: true
      },
      showContactInfo: {
        type: Boolean,
        default: false
      }
    }
  },
  social: {
    googleId: String,
    facebookId: String,
    linkedinId: String
  },
  stats: {
    projectsCreated: {
      type: Number,
      default: 0
    },
    projectsInvested: {
      type: Number,
      default: 0
    },
    totalInvestment: {
      type: Number,
      default: 0
    },
    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5
    },
    reviewCount: {
      type: Number,
      default: 0
    }
  }
}, {
  timestamps: true
})

// Indexes for better query performance
UserSchema.index({ email: 1 })
UserSchema.index({ role: 1 })
UserSchema.index({ isVerified: 1 })
UserSchema.index({ 'subscription.type': 1 })
UserSchema.index({ 'social.googleId': 1 })
UserSchema.index({ 'social.facebookId': 1 })
UserSchema.index({ 'social.linkedinId': 1 })

// Virtual for full name
UserSchema.virtual('fullName').get(function() {
  return `${this.firstName} ${this.lastName}`
})

// Virtual for subscription status
UserSchema.virtual('isPremium').get(function() {
  return this.subscription.type === 'premium' && this.subscription.expiresAt > new Date()
})

// Method to check if user is blocked
UserSchema.methods.isBlocked = function(): boolean {
  if (!this.isBlocked) return false
  if (!this.blockedUntil) return true
  return this.blockedUntil > new Date()
}

// Method to generate password reset token
UserSchema.methods.generateResetToken = function(): string {
  const resetToken = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
  this.resetPasswordToken = resetToken
  this.resetPasswordExpires = new Date(Date.now() + 10 * 60 * 1000) // 10 minutes
  return resetToken
}

// Method to generate verification token
UserSchema.methods.generateVerificationToken = function(): string {
  const verificationToken = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
  this.verificationToken = verificationToken
  return verificationToken
}

// Pre-save middleware to handle password hashing
UserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next()
  
  try {
    const bcrypt = require('bcryptjs')
    const salt = await bcrypt.genSalt(12)
    this.password = await bcrypt.hash(this.password, salt)
    next()
  } catch (error) {
    next(error as Error)
  }
})

// Method to compare password
UserSchema.methods.comparePassword = async function(candidatePassword: string): Promise<boolean> {
  const bcrypt = require('bcryptjs')
  return await bcrypt.compare(candidatePassword, this.password)
}

// Method to get public profile
UserSchema.methods.getPublicProfile = function() {
  const user = this.toObject()
  delete user.password
  delete user.verificationToken
  delete user.resetPasswordToken
  delete user.resetPasswordExpires
  return user
}

// Static method to find by email
UserSchema.statics.findByEmail = function(email: string) {
  return this.findOne({ email: email.toLowerCase() })
}

// Static method to find verified users
UserSchema.statics.findVerified = function() {
  return this.find({ isVerified: true })
}

export default mongoose.model<IUser>('User', UserSchema)