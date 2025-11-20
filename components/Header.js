import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          
          {/* 左侧：网站Logo */}
          <Link 
            href="/" 
            className="text-2xl font-bold text-gray-800 hover:text-blue-600 transition-colors duration-200"
          >
            ✨ 我的博客
          </Link>

          {/* 右侧：导航菜单 */}
          <div className="flex gap-6">
            <Link 
              href="/" 
              className="text-gray-600 hover:text-blue-600 transition-colors duration-200"
            >
              首页
            </Link>
            <Link 
              href="/about" 
              className="text-gray-600 hover:text-blue-600 transition-colors duration-200"
            >
              关于
            </Link>
          </div>

        </div>
      </nav>
    </header>
  )
}