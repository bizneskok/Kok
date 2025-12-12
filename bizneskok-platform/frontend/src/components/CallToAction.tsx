'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import { ArrowRight, Star } from 'lucide-react'

export function CallToAction() {
  const router = useRouter()
  const t = useTranslations('home')

  const handleGetStarted = () => {
    router.push('/auth/register')
  }

  return (
    <section className="py-20 bg-gradient-to-r from-luxury-gold via-luxury-champagne to-luxury-gold">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-luxury-black mb-6">
            {t('cta.title')}
          </h2>
          
          <p className="text-xl text-luxury-black/80 max-w-2xl mx-auto mb-8">
            {t('cta.subtitle')}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleGetStarted}
              className="bg-luxury-black text-luxury-white px-8 py-4 rounded-lg font-semibold text-lg inline-flex items-center hover:bg-luxury-charcoal transition-colors"
            >
              {t('cta.startNow')}
              <ArrowRight className="ml-2 h-5 w-5" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-luxury-black text-luxury-black px-8 py-4 rounded-lg font-semibold text-lg hover:bg-luxury-black hover:text-luxury-champagne transition-colors"
            >
              {t('cta.learnMore')}
            </motion.button>
          </div>

          <div className="flex items-center justify-center space-x-8 text-luxury-black/70">
            <div className="flex items-center">
              <Star className="h-5 w-5 text-luxury-black fill-current" />
              <span className="ml-2">{t('cta.trusted')}</span>
            </div>
            <div className="flex items-center">
              <Star className="h-5 w-5 text-luxury-black fill-current" />
              <span className="ml-2">{t('cta.secure')}</span>
            </div>
            <div className="flex items-center">
              <Star className="h-5 w-5 text-luxury-black fill-current" />
              <span className="ml-2">{t('cta.premium')}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}