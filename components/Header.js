import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      {/* sticky top-0：滚动时导航栏固定在顶部 */}
      {/* z-50：确保导航栏在最上层 */}
      
      <nav className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          
          <Link href="/" className="text-2xl font-bold text-gray-800 hover:text-blue-600 transition">
            ✨ 我的博客
          </Link>

          <div className="flex gap-6">
            <Link href="/" className="text-gray-600 hover:text-blue-600 transition">
              首页
            </Link>
            <Link href="/about" className="text-gray-600 hover:text-blue-600 transition">
              关于
            </Link>
          </div>

        </div>
      </nav>
    </header>
  )
}