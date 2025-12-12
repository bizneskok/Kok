'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import { Users, DollarSign, Briefcase, TrendingUp } from 'lucide-react'

export function StatisticsSection() {
  const t = useTranslations('home')
  const [stats, setStats] = useState({
    entrepreneurs: 0,
    investors: 0,
    projects: 0,
    funding: 0
  })

  useEffect(() => {
    // Animate statistics
    const duration = 2000
    const steps = 60
    const increment = {
      entrepreneurs: 12500 / steps,
      investors: 5800 / steps,
      projects: 3200 / steps,
      funding: 50000000 / steps
    }

    let currentStep = 0
    const timer = setInterval(() => {
      currentStep++
      setStats({
        entrepreneurs: Math.floor(increment.entrepreneurs * currentStep),
        investors: Math.floor(increment.investors * currentStep),
        projects: Math.floor(increment.projects * currentStep),
        funding: Math.floor(increment.funding * currentStep)
      })

      if (currentStep >= steps) {
        clearInterval(timer)
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [])

  const statItems = [
    {
      icon: Users,
      value: stats.entrepreneurs.toLocaleString(),
      label: t('stats.entrepreneurs'),
      suffix: '+',
      color: 'text-blue-400'
    },
    {
      icon: DollarSign,
      value: `$${(stats.funding / 1000000).toFixed(1)}M`,
      label: t('stats.funding'),
      suffix: '+',
      color: 'text-green-400'
    },
    {
      icon: Briefcase,
      value: stats.projects.toLocaleString(),
      label: t('stats.projects'),
      suffix: '+',
      color: 'text-purple-400'
    },
    {
      icon: TrendingUp,
      value: stats.investors.toLocaleString(),
      label: t('stats.investors'),
      suffix: '+',
      color: 'text-yellow-400'
    }
  ]

  return (
    <section className="py-20 bg-gradient-to-r from-luxury-charcoal to-luxury-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-gradient mb-4">
            {t('stats.title')}
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            {t('stats.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {statItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="card-luxury p-8 text-center"
            >
              <div className={`w-16 h-16 mx-auto mb-6 bg-luxury-charcoal border-2 border-luxury-gold/30 rounded-2xl flex items-center justify-center`}>
                <item.icon className={`h-8 w-8 ${item.color}`} />
              </div>
              
              <div className="text-3xl font-bold text-gradient mb-2">
                {item.value}{item.suffix}
              </div>
              
              <div className="text-text-secondary">
                {item.label}
              </div>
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
          <p className="text-lg text-text-secondary">
            {t('stats.description')}
          </p>
        </motion.div>
      </div>
    </section>
  )
}