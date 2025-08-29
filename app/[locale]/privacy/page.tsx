import Link from "next/link"
import { type Locale } from '@/lib/i18n'
import Footer from '@/components/footer'

interface PrivacyPageProps {
  params: { locale: Locale }
}

export default function PrivacyPage({ params }: PrivacyPageProps) {
  const { locale } = params
  
  return (
    <>
      <main className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-16 max-w-4xl">
          
          <div className="mb-8">
            <Link 
              href={`/${locale}`}
              className="text-pink-500 hover:text-pink-600 transition-colors duration-200 mb-4 inline-block"
            >
              ← {locale === 'en' ? 'Back to Home' : '返回首页'}
            </Link>
          </div>

          <div className="prose prose-lg max-w-none">
            <h1 className="text-4xl font-bold text-gray-900 mb-8">
              {locale === 'en' ? 'Privacy Policy' : '隐私政策'}
            </h1>
            
            <div className="bg-blue-50 p-6 rounded-lg mb-8">
              <p className="text-blue-800 font-medium">
                {locale === 'en' 
                  ? 'Last updated: August 2025' 
                  : '最后更新：2025年8月'
                }
              </p>
            </div>

            {locale === 'en' ? (
              <>
                <h2>Information We Collect</h2>
                <p>EchoJar Diary is designed with privacy at its core. We collect minimal information necessary to provide our service:</p>
                <ul>
                  <li><strong>Voice Recordings</strong>: Temporarily processed for transcription, then immediately deleted from our servers</li>
                  <li><strong>Diary Entries</strong>: Stored locally on your device and encrypted</li>
                  <li><strong>Account Information</strong>: Email address for account recovery (optional)</li>
                  <li><strong>Usage Analytics</strong>: Anonymous, aggregated data to improve the app experience</li>
                </ul>

                <h2>How We Use Your Information</h2>
                <ul>
                  <li>Transcribe your voice recordings into text using AI technology</li>
                  <li>Identify positive moments for your Jar of Happiness feature</li>
                  <li>Provide customer support when requested</li>
                  <li>Improve app functionality and user experience</li>
                </ul>

                <h2>Data Security</h2>
                <p>Your privacy is paramount to us:</p>
                <ul>
                  <li>All diary entries are encrypted and stored locally on your device</li>
                  <li>Voice recordings are processed securely and never permanently stored</li>
                  <li>Data transmission uses industry-standard HTTPS encryption</li>
                  <li>We never sell, rent, or share your personal information with third parties</li>
                </ul>

                <h2>Your Rights</h2>
                <p>You have complete control over your data:</p>
                <ul>
                  <li>Export all your diary entries at any time</li>
                  <li>Delete your account and all associated data</li>
                  <li>Request information about data we may have collected</li>
                  <li>Opt out of analytics collection</li>
                </ul>

                <h2>Third-Party Services</h2>
                <p>We use select third-party services to enhance your experience:</p>
                <ul>
                  <li><strong>AI Transcription</strong>: Secure, privacy-focused speech-to-text processing</li>
                  <li><strong>Analytics</strong>: Anonymous usage statistics to improve the app</li>
                </ul>

                <h2>Children&apos;s Privacy</h2>
                <p>EchoJar Diary is intended for users 13 years and older. We do not knowingly collect information from children under 13.</p>

                <h2>International Users</h2>
                <p>EchoJar Diary is available globally. Data processing occurs in secure facilities with appropriate privacy protections regardless of your location.</p>

                <h2>Changes to This Policy</h2>
                <p>We may update this privacy policy occasionally. Users will be notified of significant changes through the app or via email.</p>

                <h2>Contact Us</h2>
                <p>If you have questions about this privacy policy or your data, please contact us:</p>
                <p>Email: <a href="mailto:support@echojardiary.com" className="text-pink-500 hover:text-pink-600">support@echojardiary.com</a></p>
              </>
            ) : (
              <>
                <h2>我们收集的信息</h2>
                <p>EchoJar Diary 以隐私保护为核心设计。我们仅收集提供服务所必需的最少信息：</p>
                <ul>
                  <li><strong>语音录音</strong>：临时用于转录处理，随后立即从服务器删除</li>
                  <li><strong>日记内容</strong>：加密存储在您的设备本地</li>
                  <li><strong>账户信息</strong>：用于账户恢复的邮箱地址（可选）</li>
                  <li><strong>使用分析</strong>：匿名汇总数据，用于改善应用体验</li>
                </ul>

                <h2>我们如何使用您的信息</h2>
                <ul>
                  <li>使用AI技术将您的语音录音转录为文字</li>
                  <li>为您的幸福罐功能识别积极时刻</li>
                  <li>在您需要时提供客户支持</li>
                  <li>改善应用功能和用户体验</li>
                </ul>

                <h2>数据安全</h2>
                <p>您的隐私对我们至关重要：</p>
                <ul>
                  <li>所有日记内容均加密存储在您的设备本地</li>
                  <li>语音录音安全处理且从不永久存储</li>
                  <li>数据传输使用行业标准HTTPS加密</li>
                  <li>我们绝不向第三方出售、出租或分享您的个人信息</li>
                </ul>

                <h2>您的权利</h2>
                <p>您对自己的数据拥有完全控制权：</p>
                <ul>
                  <li>随时导出您的所有日记内容</li>
                  <li>删除您的账户及所有相关数据</li>
                  <li>请求查看我们可能收集的数据信息</li>
                  <li>选择退出分析数据收集</li>
                </ul>

                <h2>第三方服务</h2>
                <p>我们使用精选的第三方服务来增强您的体验：</p>
                <ul>
                  <li><strong>AI转录</strong>：安全、注重隐私的语音转文字处理</li>
                  <li><strong>分析服务</strong>：匿名使用统计，用于改善应用</li>
                </ul>

                <h2>儿童隐私</h2>
                <p>EchoJar Diary 适用于13岁及以上用户。我们不会故意收集13岁以下儿童的信息。</p>

                <h2>国际用户</h2>
                <p>EchoJar Diary 面向全球用户。无论您身在何处，数据处理都在具有适当隐私保护的安全设施中进行。</p>

                <h2>政策变更</h2>
                <p>我们可能会不时更新此隐私政策。重大变更将通过应用内通知或邮件告知用户。</p>

                <h2>联系我们</h2>
                <p>如果您对此隐私政策或您的数据有疑问，请联系我们：</p>
                <p>邮箱：<a href="mailto:support@echojardiary.com" className="text-pink-500 hover:text-pink-600">support@echojardiary.com</a></p>
              </>
            )}
          </div>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  )
}