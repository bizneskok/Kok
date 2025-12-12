import { Request, Response, NextFunction } from 'express'
import { validationResult } from 'express-validator'
import crypto from 'crypto'
import jwt from 'jsonwebtoken'
import { logger } from '../utils/logger'
import User from '../models/User'
import { sendEmail } from '../services/emailService'

// Generate JWT token
const generateToken = (userId: string): string => {
  return jwt.sign(
    { userId },
    process.env.JWT_SECRET as string,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  )
}

// Generate refresh token
const generateRefreshToken = (userId: string): string => {
  return jwt.sign(
    { userId },
    process.env.JWT_REFRESH_SECRET as string,
    { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '30d' }
  )
}

// @desc    Register new user
// @route   POST /api/auth/register
// @access  Public
export const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      })
    }

    const { email, password, firstName, lastName, role, location, phone } = req.body

    // Check if user already exists
    const existingUser = await User.findOne({ email: email.toLowerCase() })
    if (existingUser) {
      return res.status(400).json({
        success: false,
        error: 'User with this email already exists'
      })
    }

    // Create user
    const user = await User.create({
      email,
      password,
      firstName,
      lastName,
      role,
      location,
      phone
    })

    // Generate verification token
    const verificationToken = user.generateVerificationToken()
    await user.save()

    // Send verification email
    const verificationUrl = `${process.env.CLIENT_URL}/auth/verify/${verificationToken}`
    await sendEmail({
      to: user.email,
      subject: 'Verify Your Account - BiznesKok',
      template: 'verification',
      data: {
        name: user.fullName,
        verificationUrl
      }
    })

    // Generate tokens
    const token = generateToken(user._id.toString())
    const refreshToken = generateRefreshToken(user._id.toString())

    res.status(201).json({
      success: true,
      message: 'User registered successfully. Please check your email to verify your account.',
      data: {
        user: user.getPublicProfile(),
        token,
        refreshToken
      }
    })

  } catch (error) {
    logger.error('Registration error:', error)
    next(error)
  }
}

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      })
    }

    const { email, password } = req.body

    // Find user with password
    const user = await User.findOne({ email: email.toLowerCase() }).select('+password')
    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'Invalid credentials'
      })
    }

    // Check if user is blocked
    if (user.isBlocked()) {
      return res.status(403).json({
        success: false,
        error: 'Account is blocked. Please contact support.'
      })
    }

    // Verify password
    const isPasswordValid = await user.comparePassword(password)
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        error: 'Invalid credentials'
      })
    }

    // Check if email is verified
    if (!user.isVerified) {
      return res.status(401).json({
        success: false,
        error: 'Please verify your email before logging in'
      })
    }

    // Update last login
    user.lastLogin = new Date()
    await user.save()

    // Generate tokens
    const token = generateToken(user._id.toString())
    const refreshToken = generateRefreshToken(user._id.toString())

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        user: user.getPublicProfile(),
        token,
        refreshToken
      }
    })

  } catch (error) {
    logger.error('Login error:', error)
    next(error)
  }
}

// @desc    Logout user
// @route   POST /api/auth/logout
// @access  Private
export const logout = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // In a real implementation, you might want to blacklist the token
    // or handle logout on the client side
    res.json({
      success: true,
      message: 'Logout successful'
    })
  } catch (error) {
    logger.error('Logout error:', error)
    next(error)
  }
}

// @desc    Refresh token
// @route   POST /api/auth/refresh
// @access  Public
export const refreshToken = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { refreshToken } = req.body

    if (!refreshToken) {
      return res.status(401).json({
        success: false,
        error: 'Refresh token required'
      })
    }

    // Verify refresh token
    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET as string) as any
    
    // Find user
    const user = await User.findById(decoded.userId)
    if (!user) {
      return res.status(401).json({
        success: false,
        error: 'Invalid refresh token'
      })
    }

    // Generate new tokens
    const newToken = generateToken(user._id.toString())
    const newRefreshToken = generateRefreshToken(user._id.toString())

    res.json({
      success: true,
      data: {
        token: newToken,
        refreshToken: newRefreshToken
      }
    })

  } catch (error) {
    logger.error('Token refresh error:', error)
    res.status(401).json({
      success: false,
      error: 'Invalid refresh token'
    })
  }
}

// @desc    Forgot password
// @route   POST /api/auth/forgot-password
// @access  Public
export const forgotPassword = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email } = req.body

    const user = await User.findOne({ email: email.toLowerCase() })
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      })
    }

    // Generate reset token
    const resetToken = user.generateResetToken()
    await user.save()

    // Send reset email
    const resetUrl = `${process.env.CLIENT_URL}/auth/reset-password/${resetToken}`
    await sendEmail({
      to: user.email,
      subject: 'Password Reset - BiznesKok',
      template: 'password-reset',
      data: {
        name: user.fullName,
        resetUrl,
        expiresIn: '10 minutes'
      }
    })

    res.json({
      success: true,
      message: 'Password reset instructions sent to email'
    })

  } catch (error) {
    logger.error('Forgot password error:', error)
    next(error)
  }
}

// @desc    Reset password
// @route   POST /api/auth/reset-password
// @access  Public
export const resetPassword = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { token, password } = req.body

    // Find user with reset token
    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: new Date() }
    })

    if (!user) {
      return res.status(400).json({
        success: false,
        error: 'Invalid or expired reset token'
      })
    }

    // Update password and clear reset token
    user.password = password
    user.resetPasswordToken = undefined
    user.resetPasswordExpires = undefined
    await user.save()

    res.json({
      success: true,
      message: 'Password reset successful'
    })

  } catch (error) {
    logger.error('Reset password error:', error)
    next(error)
  }
}

// @desc    Verify email
// @route   GET /api/auth/verify/:token
// @access  Public
export const verifyEmail = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { token } = req.params

    const user = await User.findOne({
      verificationToken: token
    })

    if (!user) {
      return res.status(400).json({
        success: false,
        error: 'Invalid verification token'
      })
    }

    // Verify user
    user.isVerified = true
    user.verificationToken = undefined
    await user.save()

    res.json({
      success: true,
      message: 'Email verified successfully'
    })

  } catch (error) {
    logger.error('Email verification error:', error)
    next(error)
  }
}

// @desc    Resend verification email
// @route   POST /api/auth/resend-verification
// @access  Public
export const resendVerification = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email } = req.body

    const user = await User.findOne({ email: email.toLowerCase() })
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      })
    }

    if (user.isVerified) {
      return res.status(400).json({
        success: false,
        error: 'Email already verified'
      })
    }

    // Generate new verification token
    const verificationToken = user.generateVerificationToken()
    await user.save()

    // Send verification email
    const verificationUrl = `${process.env.CLIENT_URL}/auth/verify/${verificationToken}`
    await sendEmail({
      to: user.email,
      subject: 'Verify Your Account - BiznesKok',
      template: 'verification',
      data: {
        name: user.fullName,
        verificationUrl
      }
    })

    res.json({
      success: true,
      message: 'Verification email sent'
    })

  } catch (error) {
    logger.error('Resend verification error:', error)
    next(error)
  }
}