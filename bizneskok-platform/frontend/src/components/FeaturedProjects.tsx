'use client'

import { motion } from 'framer-motion'
import { useTranslations } from 'next-intl'
import { ProjectCard } from './ProjectCard'

const mockProjects = [
  {
    id: '1',
    title: 'Tech Startup Platform',
    category: 'Technology',
    investment: '$500K',
    equity: '25%',
    location: 'Ashgabat',
    image: '/api/placeholder/400/300',
    isPremium: true,
    likes: 125,
    views: 1200,
  },
  {
    id: '2',
    title: 'Eco Tourism Resort',
    category: 'Tourism',
    investment: '$1.2M',
    equity: '40%',
    location: 'Balkan',
    image: '/api/placeholder/400/300',
    isPremium: false,
    likes: 89,
    views: 856,
  },
  {
    id: '3',
    title: 'Smart Agriculture',
    category: 'Agriculture',
    investment: '$300K',
    equity: '30%',
    location: 'Mary',
    image: '/api/placeholder/400/300',
    isPremium: true,
    likes: 156,
    views: 2100,
  },
]

export function FeaturedProjects() {
  const t = useTranslations('home')

  return (
    <section className="py-20 bg-gradient-to-b from-luxury-black to-luxury-charcoal">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-gradient mb-4">
            {t('featured.title')}
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            {t('featured.subtitle')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <ProjectCard project={project} />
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
            {t('featured.viewAll')}
          </button>
        </motion.div>
      </div>
    </section>
  )
}