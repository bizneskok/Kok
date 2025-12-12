'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Menu, 
  X, 
  Search, 
  Bell, 
  User, 
  Globe, 
  ChevronDown,
  Briefcase,
  DollarSign,
  Settings,
  LogOut,
  UserPlus,
  Login,
  Home,
  Grid,
  BarChart3
} from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import { useLanguageStore } from '@/store/languageStore'

export function Navigation() {
  const router = useRouter()
  const t = useTranslations('navigation')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [isLanguageOpen, setIsLanguageOpen] = useState(false)
  const [hasNotifications, setHasNotifications] = useState(true)
  
  const { user, isAuthenticated, logout } = useAuthStore()
  const { language, setLanguage, languages } = useLanguageStore()

  const handleLogout = async () => {
    await logout()
    router.push('/')
  }

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang)
    setIsLanguageOpen(false)
  }

  const navigationItems = [
    { href: '/', label: t('home'), icon: Home, auth: false },
    { href: '/projects', label: t('projects'), icon: Grid, auth: false },
    { href: '/dashboard', label: t('dashboard'), icon: BarChart3, auth: true },
    { href: '/investors', label: t('investors'), icon: DollarSign, auth: false },
  ]

  const profileItems = [
    { 
      href: '/profile', 
      label: t('profile'), 
      icon: User,
      action: () => router.push('/profile')
    },
    { 
      href: '/settings', 
      label: t('settings'), 
      icon: Settings,
      action: () => router.push('/settings')
    },
    { 
      label: t('logout'), 
      icon: LogOut,
      action: handleLogout
    },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-luxury-black/90 backdrop-blur-md border-b border-luxury-platinum/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-3 cursor-pointer"
            onClick={() => router.push('/')}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-luxury-gold to-luxury-champagne rounded-lg flex items-center justify-center">
              <Briefcase className="h-6 w-6 text-luxury-black" />
            </div>
            <span className="text-xl font-display font-bold text-gradient">
              BiznesKok
            </span>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navigationItems.map((item) => {
              if (item.auth && !isAuthenticated) return null
              
              return (
                <motion.a
                  key={item.href}
                  href={item.href}
                  whileHover={{ scale: 1.05 }}
                  className="flex items-center space-x-2 text-text-secondary hover:text-luxury-gold transition-colors"
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </motion.a>
              )
            })}
          </div>

          {/* Right side actions */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 text-text-secondary hover:text-luxury-gold transition-colors"
              onClick={() => router.push('/search')}
            >
              <Search className="h-5 w-5" />
            </motion.button>

            {/* Language Selector */}
            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                className="flex items-center space-x-1 p-2 text-text-secondary hover:text-luxury-gold transition-colors"
              >
                <Globe className="h-5 w-5" />
                <span className="text-sm font-medium">{language.toUpperCase()}</span>
                <ChevronDown className="h-4 w-4" />
              </motion.button>

              <AnimatePresence>
                {isLanguageOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 mt-2 w-32 bg-luxury-charcoal border border-luxury-platinum/30 rounded-lg shadow-luxury-lg py-2 z-50"
                  >
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => handleLanguageChange(lang.code)}
                        className="w-full px-4 py-2 text-left hover:bg-luxury-gold hover:text-luxury-black transition-colors"
                      >
                        {lang.name}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Notifications */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="relative p-2 text-text-secondary hover:text-luxury-gold transition-colors"
              onClick={() => router.push('/notifications')}
            >
              <Bell className="h-5 w-5" />
              {hasNotifications && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
              )}
            </motion.button>

            {/* Authentication */}
            {isAuthenticated ? (
              <div className="relative">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center space-x-2 p-2 rounded-lg hover:bg-luxury-charcoal transition-colors"
                >
                  <div className="w-8 h-8 bg-luxury-gold rounded-full flex items-center justify-center">
                    <User className="h-5 w-5 text-luxury-black" />
                  </div>
                  <span className="hidden sm:block text-sm font-medium">{user?.firstName || 'User'}</span>
                  <ChevronDown className="h-4 w-4" />
                </motion.button>

                <AnimatePresence>
                  {isProfileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute right-0 mt-2 w-48 bg-luxury-charcoal border border-luxury-platinum/30 rounded-lg shadow-luxury-lg py-2 z-50"
                    >
                      {profileItems.map((item) => (
                        <button
                          key={item.label}
                          onClick={item.action}
                          className="w-full flex items-center space-x-3 px-4 py-2 text-left hover:bg-luxury-gold hover:text-luxury-black transition-colors"
                        >
                          <item.icon className="h-4 w-4" />
                          <span>{item.label}</span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="hidden sm:flex items-center space-x-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => router.push('/auth/login')}
                  className="btn-secondary px-4 py-2 text-sm"
                >
                  <Login className="h-4 w-4 mr-2" />
                  {t('login')}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => router.push('/auth/register')}
                  className="btn-luxury px-4 py-2 text-sm"
                >
                  <UserPlus className="h-4 w-4 mr-2" />
                  {t('register')}
                </motion.button>
              </div>
            )}

            {/* Mobile menu button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="lg:hidden p-2 text-text-secondary hover:text-luxury-gold transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-luxury-platinum/20 mt-4 pt-4"
            >
              <div className="space-y-4">
                {navigationItems.map((item) => {
                  if (item.auth && !isAuthenticated) return null
                  
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center space-x-3 p-2 text-text-secondary hover:text-luxury-gold hover:bg-luxury-charcoal rounded-lg transition-colors"
                    >
                      <item.icon className="h-5 w-5" />
                      <span>{item.label}</span>
                    </a>
                  )
                })}
                
                {!isAuthenticated && (
                  <div className="flex flex-col space-y-3 pt-4 border-t border-luxury-platinum/20">
                    <button
                      onClick={() => {
                        router.push('/auth/login')
                        setIsMenuOpen(false)
                      }}
                      className="btn-secondary w-full"
                    >
                      {t('login')}
                    </button>
                    <button
                      onClick={() => {
                        router.push('/auth/register')
                        setIsMenuOpen(false)
                      }}
                      className="btn-luxury w-full"
                    >
                      {t('register')}
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  )
}