'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { Mail, ArrowRight, CheckCircle } from 'lucide-react'

const forgotPasswordSchema = z.object({
  email: z.string().email('Invalid email address')
})

type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>

export default function ForgotPasswordPage() {
  const router = useRouter()
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema)
  })

  const onSubmit = async (data: ForgotPasswordFormData) => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      setIsSubmitted(true)
      toast.success('Password reset instructions sent to your email!')
    } catch (error) {
      toast.error('Failed to send reset instructions. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-luxury-black via-luxury-charcoal to-luxury-black py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full"
      >
        <div className="text-center mb-8">
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="inline-block p-4 bg-luxury-gold rounded-full mb-4"
          >
            {isSubmitted ? (
              <CheckCircle className="h-8 w-8 text-luxury-black" />
            ) : (
              <Mail className="h-8 w-8 text-luxury-black" />
            )}
          </motion.div>
          <h2 className="text-3xl font-display font-bold text-gradient mb-2">
            {isSubmitted ? 'Check Your Email' : 'Reset Password'}
          </h2>
          <p className="text-text-secondary">
            {isSubmitted 
              ? 'We\'ve sent password reset instructions to your email address.'
              : 'Enter your email address and we\'ll send you a link to reset your password.'
            }
          </p>
        </div>

        <div className="card-luxury p-8">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-luxury-white mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-text-muted" />
                  <input
                    {...register('email')}
                    type="email"
                    id="email"
                    className="input-luxury pl-10"
                    placeholder="Enter your email"
                  />
                </div>
                {errors.email && (
                  <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="btn-luxury w-full"
              >
                {isLoading ? 'Sending...' : 'Send Reset Instructions'}
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </form>
          ) : (
            <div className="text-center space-y-6">
              <div className="bg-luxury-gold/10 border border-luxury-gold/30 rounded-lg p-4">
                <p className="text-luxury-white text-sm">
                  If you don't see the email in your inbox, please check your spam folder or try again.
                </p>
              </div>
              
              <button
                onClick={() => setIsSubmitted(false)}
                className="btn-secondary w-full"
              >
                Try Another Email
              </button>
            </div>
          )}

          {/* Back to Login */}
          <div className="mt-8 text-center">
            <p className="text-text-secondary">
              Remember your password?{' '}
              <Link
                href="/auth/login"
                className="text-luxury-gold hover:text-luxury-champagne font-medium"
              >
                Sign in here
              </Link>
            </p>
          </div>

          {/* Contact Support */}
          <div className="mt-6 pt-6 border-t border-luxury-platinum/20 text-center">
            <p className="text-sm text-text-muted">
              Still having trouble?{' '}
              <a
                href="mailto:support@bizneskok.gt.tc"
                className="text-luxury-gold hover:text-luxury-champagne"
              >
                Contact support
              </a>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}