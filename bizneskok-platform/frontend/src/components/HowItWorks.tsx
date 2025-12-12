'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { UserPlus, Search, MessageCircle, DollarSign } from 'lucide-react'

const steps = [
  {
    icon: UserPlus,
    title: 'Register & Create Profile',
    description: 'Sign up as an entrepreneur or investor and complete your profile with relevant information.',
    color: 'from-blue-500 to-purple-600'
  },
  {
    icon: Search,
    title: 'Discover Opportunities',
    description: 'Browse through verified projects or find potential investors that match your criteria.',
    color: 'from-green-500 to-teal-600'
  },
  {
    icon: MessageCircle,
    title: 'Connect & Communicate',
    description: 'Use our secure messaging system to discuss details and negotiate terms.',
    color: 'from-pink-500 to-red-600'
  },
  {
    icon: DollarSign,
    title: 'Secure Investment',
    description: 'Complete the investment process with our secure payment and legal documentation system.',
    color: 'from-yellow-500 to-orange-600'
  }
]

export function HowItWorks() {
  const t = useTranslations('home')

  return (
    <section className="py-20 bg-luxury-charcoal">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-gradient mb-4">
            {t('howItWorks.title')}
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            {t('howItWorks.subtitle')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Step number */}
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                <div className="w-8 h-8 bg-luxury-gold text-luxury-black rounded-full flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </div>
              </div>

              <div className="card-luxury p-8 text-center">
                <div className={`w-16 h-16 mx-auto mb-6 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center`}>
                  <step.icon className="h-8 w-8 text-white" />
                </div>
                
                <h3 className="text-xl font-semibold text-luxury-white mb-4">
                  {step.title}
                </h3>
                
                <p className="text-text-secondary leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-24 -right-4 w-8 h-px bg-luxury-platinum/30"></div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button className="btn-luxury">
            {t('howItWorks.getStarted')}
          </button>
        </motion.div>
      </div>
    </section>
  )
}