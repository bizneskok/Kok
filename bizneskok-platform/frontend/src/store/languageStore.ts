import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface Language {
  code: string
  name: string
  flag: string
}

interface LanguageState {
  language: string
  languages: Language[]
  setLanguage: (language: string) => void
  detectLanguage: () => void
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set, get) => ({
      language: 'tk', // Default to Turkmen
      languages: [
        { code: 'tk', name: 'Türkmençe', flag: '🇹🇲' },
        { code: 'ru', name: 'Русский', flag: '🇷🇺' },
        { code: 'en', name: 'English', flag: '🇺🇸' },
      ],

      setLanguage: (language: string) => {
        set({ language })
        
        // Update HTML lang attribute
        if (typeof document !== 'undefined') {
          document.documentElement.lang = language
        }
      },

      detectLanguage: () => {
        if (typeof navigator !== 'undefined') {
          const browserLang = navigator.language.split('-')[0]
          const supportedLanguages = get().languages.map(l => l.code)
          
          if (supportedLanguages.includes(browserLang)) {
            set({ language: browserLang })
          }
        }
      }
    }),
    {
      name: 'language-storage'
    }
  )
)