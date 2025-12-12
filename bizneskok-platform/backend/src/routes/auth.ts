import express from 'express'
import { register, login, logout, refreshToken, forgotPassword, resetPassword, verifyEmail, resendVerification } from '../controllers/authController'
import { authenticate } from '../middleware/auth'

const router = express.Router()

// Public routes
router.post('/register', register)
router.post('/login', login)
router.post('/refresh', refreshToken)
router.post('/forgot-password', forgotPassword)
router.post('/reset-password', resetPassword)
router.get('/verify/:token', verifyEmail)
router.post('/resend-verification', resendVerification)

// Protected routes
router.post('/logout', authenticate, logout)

export default router