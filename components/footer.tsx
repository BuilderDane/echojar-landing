'use client'

import Link from "next/link"
import { translations, type Locale } from "@/lib/i18n"
import { Heart } from "lucide-react"

interface FooterProps {
  locale: Locale
}

export default function Footer({ locale }: FooterProps) {
  const t = translations[locale].footer

  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container px-4 mx-auto">
        <div className="max-w-6xl mx-auto">
          
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold">EchoJar Diary</span>
              </div>
              <p className="text-gray-300 leading-relaxed">
                {t.description}
              </p>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-semibold">
                {locale === 'en' ? 'Legal' : '法律信息'}
              </h3>
              <div className="space-y-3">
                <Link 
                  href={`/${locale}/privacy`}
                  className="block text-gray-300 hover:text-pink-400 transition-colors duration-200"
                >
                  {t.links.privacy}
                </Link>
                <Link 
                  href={`/${locale}/terms`}
                  className="block text-gray-300 hover:text-pink-400 transition-colors duration-200"
                >
                  {t.links.terms}
                </Link>
                <Link 
                  href={`/${locale}/support`}
                  className="block text-gray-300 hover:text-pink-400 transition-colors duration-200"
                >
                  {t.links.support}
                </Link>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-semibold">
                {locale === 'en' ? 'Contact' : '联系我们'}
              </h3>
              <div className="space-y-3">
                <a 
                  href="mailto:support@echojardiary.com"
                  className="block text-gray-300 hover:text-pink-400 transition-colors duration-200"
                >
                  support@echojardiary.com
                </a>
                <div className="flex space-x-4 pt-2">
                  <Link 
                    href={locale === 'en' ? '/zh' : '/en'}
                    className="text-sm bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg transition-colors duration-200"
                  >
                    {locale === 'en' ? '中文' : 'English'}
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400">
              © 2025 EchoJar Diary. {locale === 'en' ? 'All rights reserved.' : '保留所有权利。'}
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}