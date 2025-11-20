import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      
      {/* 导航栏 */}
      <Header />

      {/* 主要内容区域 */}
      <main className="flex-1 max-w-6xl mx-auto px-4 py-12 w-full">
        
        {/* 欢迎区域 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            欢迎来到我的博客
          </h1>
          <p className="text-gray-600 text-lg">
            分享技术、记录生活
          </p>
        </div>

        {/* 占位内容 */}
        <div className="bg-gray-100 rounded-lg p-8 text-center">
          <p className="text-gray-500">
            文章列表将在明天实现...
          </p>
        </div>

      </main>

      {/* 页脚 */}
      <Footer />

    </div>
  )
}