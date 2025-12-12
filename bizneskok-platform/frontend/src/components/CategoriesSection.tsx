'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { 
  Cpu, 
  Building, 
  Tractor, 
  Plane, 
  Heart, 
  ShoppingBag, 
  BookOpen, 
  Zap 
} from 'lucide-react'

const categories = [
  { name: 'Technology', icon: Cpu, color: 'from-blue-500 to-purple-600', projects: 156 },
  { name: 'Real Estate', icon: Building, color: 'from-green-500 to-teal-600', projects: 89 },
  { name: 'Agriculture', icon: Tractor, color: 'from-yellow-500 to-orange-600', projects: 234 },
  { name: 'Tourism', icon: Plane, color: 'from-pink-500 to-red-600', projects: 67 },
  { name: 'Healthcare', icon: Heart, color: 'from-red-500 to-pink-600', projects: 123 },
  { name: 'Retail', icon: ShoppingBag, color: 'from-indigo-500 to-blue-600', projects: 98 },
  { name: 'Education', icon: BookOpen, color: 'from-green-500 to-emerald-600', projects: 145 },
  { name: 'Energy', icon: Zap, color: 'from-yellow-500 to-amber-600', projects: 76 },
]

export function CategoriesSection() {
  const t = useTranslations('home')

  return (
    <section className="py-20 bg-luxury-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-gradient mb-4">
            {t('categories.title')}
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            {t('categories.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="card-luxury p-6 text-center cursor-pointer group"
            >
              <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br ${category.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <category.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-luxury-white mb-2">
                {category.name}
              </h3>
              <p className="text-sm text-text-secondary">
                {category.projects} {t('categories.projects')}
              </p>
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
            {t('categories.explore')}
          </button>
        </motion.div>
      </div>
    </section>
  )
}