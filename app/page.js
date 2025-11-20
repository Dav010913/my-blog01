import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      
      {/* 导航栏 */}
      <Header />

      {/* 主要内容区域 */}
      <main className="flex-1 max-w-6xl mx-auto px-4 py-12 w-full">
        
        {/* 欢迎横幅 */}
        <section className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            欢迎来到我的博客 👋
          </h1>
          <p className="text-gray-600 text-xl">
            分享技术、记录生活、探索世界
          </p>
        </section>

        {/* 占位区域（明天会替换成文章列表） */}
        <section className="bg-white rounded-lg shadow-md p-12">
          <div className="text-center">
            <div className="text-6xl mb-4">📝</div>
            <h2 className="text-2xl font-semibold text-gray-700 mb-2">
              文章列表即将呈现
            </h2>
            <p className="text-gray-500">
              明天我们会在这里展示所有博客文章
            </p>
          </div>
        </section>

        {/* 功能预告区域（可选） */}
        <section className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="bg-blue-50 rounded-lg p-6 text-center">
            <div className="text-3xl mb-2">📚</div>
            <h3 className="font-semibold text-gray-800 mb-2">技术文章</h3>
            <p className="text-gray-600 text-sm">
              分享编程学习心得
            </p>
          </div>

          <div className="bg-green-50 rounded-lg p-6 text-center">
            <div className="text-3xl mb-2">💡</div>
            <h3 className="font-semibold text-gray-800 mb-2">随笔感悟</h3>
            <p className="text-gray-600 text-sm">
              记录生活点滴瞬间
            </p>
          </div>

          <div className="bg-purple-50 rounded-lg p-6 text-center">
            <div className="text-3xl mb-2">🎨</div>
            <h3 className="font-semibold text-gray-800 mb-2">创意设计</h3>
            <p className="text-gray-600 text-sm">
              展示有趣的项目作品
            </p>
          </div>

        </section>

      </main>

      {/* 页脚 */}
      <Footer />

    </div>
  )
}