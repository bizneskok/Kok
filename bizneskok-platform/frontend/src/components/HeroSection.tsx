'use client'

import { useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import Typed from 'react-typed'
import { motion } from 'framer-motion'
import { ArrowRight, Play, Star } from 'lucide-react'
import anime from 'animejs'

export function HeroSection() {
  const router = useRouter()
  const t = useTranslations('home')
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!heroRef.current) return

    // Animate background particles
    anime({
      targets: '.hero-particle',
      translateY: [0, -20, 0],
      translateX: [0, 10, 0],
      opacity: [0.3, 0.7, 0.3],
      duration: 4000,
      easing: 'easeInOutSine',
      loop: true,
      delay: anime.stagger(200),
    })

    // Animate text elements
    anime({
      targets: '.hero-text',
      translateY: [50, 0],
      opacity: [0, 1],
      duration: 1000,
      easing: 'easeOutExpo',
      delay: anime.stagger(200, { start: 500 }),
    })
  }, [])

  const handleGetStarted = () => {
    router.push('/auth/register')
  }

  const handleWatchDemo = () => {
    // Demo video modal would open here
    console.log('Open demo video')
  }

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden hero-bg">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="hero-particle absolute w-2 h-2 bg-luxury-gold rounded-full opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="mb-6"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold leading-tight">
                <span className="hero-text text-gradient block">
                  {t('hero.title.part1')}
                </span>
                <span className="hero-text block text-luxury-white">
                  {t('hero.title.part2')}
                </span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="mb-8"
            >
              <p className="text-xl text-text-secondary leading-relaxed">
                <Typed
                  strings={[
                    t('hero.subtitle.line1'),
                    t('hero.subtitle.line2'),
                    t('hero.subtitle.line3'),
                  ]}
                  typeSpeed={50}
                  backSpeed={30}
                  backDelay={2000}
                  loop
                />
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <button
                onClick={handleGetStarted}
                className="btn-luxury group inline-flex items-center justify-center px-8 py-4 text-lg font-semibold"
              >
                {t('hero.cta.start')}
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button
                onClick={handleWatchDemo}
                className="btn-secondary group inline-flex items-center justify-center px-8 py-4 text-lg font-semibold"
              >
                <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                {t('hero.cta.demo')}
              </button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9, ease: "easeOut" }}
              className="mt-12 grid grid-cols-3 gap-8 pt-8 border-t border-luxury-platinum/20"
            >
              <div className="text-center">
                <div className="text-2xl font-bold text-gradient">10K+</div>
                <div className="text-sm text-text-muted">{t('hero.stats.entrepreneurs')}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gradient">5K+</div>
                <div className="text-sm text-text-muted">{t('hero.stats.investors')}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gradient">$50M+</div>
                <div className="text-sm text-text-muted">{t('hero.stats.funding')}</div>
              </div>
            </motion.div>
          </div>

          {/* Right content - Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative w-full max-w-lg mx-auto">
              {/* Main visual element */}
              <div className="relative z-10">
                <div className="card-luxury p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-luxury-gold rounded-full flex items-center justify-center">
                        <Star className="h-6 w-6 text-luxury-black" />
                      </div>
                      <div>
                        <div className="font-semibold">{t('hero.featured.project')}</div>
                        <div className="text-sm text-text-muted">{t('hero.featured.category')}</div>
                      </div>
                    </div>
                    <div className="premium-badge">{t('hero.featured.premium')}</div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="h-4 bg-luxury-platinum/20 rounded w-3/4"></div>
                    <div className="h-4 bg-luxury-platinum/20 rounded w-1/2"></div>
                    <div className="flex items-center justify-between pt-4">
                      <div>
                        <div className="text-sm text-text-muted">{t('hero.featured.investment')}</div>
                        <div className="text-lg font-bold text-gradient">$500K</div>
                      </div>
                      <div>
                        <div className="text-sm text-text-muted">{t('hero.featured.equity')}</div>
                        <div className="text-lg font-bold text-luxury-white">25%</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-luxury-gold/10 rounded-full animate-pulse"></div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-luxury-gold/5 rounded-full animate-pulse-slow"></div>
            </div>

            {/* Side notification */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 1.2, ease: "easeOut" }}
              className="absolute top-0 right-0 -mr-4 -mt-4 card-luxury p-4 max-w-xs"
            >
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
                <div>
                  <div className="text-sm font-semibold">{t('hero.notification.title')}</div>
                  <div className="text-xs text-text-muted">{t('hero.notification.message')}</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-luxury-gold rounded-full flex justify-center">
          <div className="w-1 h-3 bg-luxury-gold rounded-full mt-2 animate-bounce"></div>
        </div>
      </motion.div>
    </section>
  )
}