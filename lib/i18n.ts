export type Locale = 'en' | 'zh'

export const defaultLocale: Locale = 'en'

export const locales: Locale[] = ['en', 'zh']

export function getLocalizedPath(path: string, locale: Locale): string {
  if (locale === defaultLocale) {
    return path === '/' ? '/en' : `/en${path}`
  }
  return path === '/' ? `/${locale}` : `/${locale}${path}`
}

export function isValidLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale)
}

export const translations = {
  en: {
    hero: {
      title: "Let Your Voice Flow",
      subtitle: "Let Your Happiness Be Kept",
      description: "EchoJar Diary makes journaling as natural as breathing. Simply speak, and AI instantly transcribes and polishes your words, turning speech into flowing text.",
      cta: "Download on App Store",
      learnMore: "Learn More"
    },
    features: {
      title: "Gentle & Intelligent Features",
      subtitle: "Designed for everyone, especially those who find typing challenging",
      voice: {
        title: "Voice-First Design",
        description: "Record your thoughts with just a tap. Advanced AI transcribes and polishes your speech into beautiful, readable text."
      },
      happiness: {
        title: "Jar of Happiness",
        description: "AI automatically identifies joyful moments from your entries and places them in your personal happiness jar for easy access."
      },
      accessibility: {
        title: "Built for Accessibility",
        description: "Full VoiceOver support, high contrast mode, and large buttons make journaling accessible to everyone."
      }
    },
    accessibility: {
      title: "Inclusive by Design",
      subtitle: "EchoJar Diary welcomes everyone",
      description: "Specially designed for users with visual impairments, ADHD, elderly users, and anyone who finds typing difficult.",
      features: [
        "Full VoiceOver and screen reader support",
        "High contrast and customizable text size",
        "Large, easily tappable buttons",
        "Simple, intuitive interface",
        "Works great with assistive technologies"
      ]
    },
    cta: {
      title: "Start Your Gentle Journey",
      description: "Join thousands who have made journaling a natural daily habit",
      button: "Download EchoJar Diary"
    },
    footer: {
      description: "A voice-first diary app that makes recording life's moments as natural as breathing.",
      links: {
        privacy: "Privacy Policy",
        terms: "Terms of Service", 
        support: "Support"
      },
      contact: "Contact us: support@echojardiary.com"
    }
  },
  zh: {
    hero: {
      title: "让声音流淌",
      subtitle: "让幸福留存",
      description: "EchoJar Diary 让记录像呼吸一样自然。只需开口说话，AI 就能即时转录并润色，把口语变为流畅的文字。",
      cta: "App Store 下载",
      learnMore: "了解更多"
    },
    features: {
      title: "温柔而智能的功能",
      subtitle: "为每个人设计，特别是那些打字困难的用户",
      voice: {
        title: "语音优先设计",
        description: "轻触即可录音。先进的 AI 技术将您的话语转录并润色为优美、可读的文字。"
      },
      happiness: {
        title: "幸福罐",
        description: "AI 自动从您的日记中识别快乐瞬间，并将它们放入您的专属幸福罐中，方便随时回味。"
      },
      accessibility: {
        title: "无障碍设计",
        description: "完整的 VoiceOver 支持、高对比度模式和大按钮，让每个人都能轻松记录日记。"
      }
    },
    accessibility: {
      title: "包容性设计",
      subtitle: "EchoJar Diary 欢迎每一个人",
      description: "特别为视障人士、ADHD 用户、老年人以及打字困难的用户设计。",
      features: [
        "完整的 VoiceOver 和屏幕阅读器支持",
        "高对比度和可自定义文字大小",
        "大按钮，易于点击",
        "简单直观的界面",
        "与辅助技术完美配合"
      ]
    },
    cta: {
      title: "开始您的温柔旅程",
      description: "加入数千名用户，让记录日记成为自然的日常习惯",
      button: "下载 EchoJar Diary"
    },
    footer: {
      description: "一款语音优先的日记应用，让记录生活瞬间像呼吸一样自然。",
      links: {
        privacy: "隐私政策",
        terms: "用户协议",
        support: "支持"
      },
      contact: "联系我们：support@echojardiary.com"
    }
  }
}