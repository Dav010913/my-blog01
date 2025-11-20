export default function Footer() {
  const currentYear = new Date().getFullYear()
  
  return (
    <footer className="bg-gray-800 text-white mt-12">
      <div className="max-w-6xl mx-auto px-4 py-8">
        
        {/* 上半部分：信息区域 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
          
          {/* 左侧：关于本站 */}
          <div>
            <h3 className="font-bold text-lg mb-3">关于本站</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              这是一个用 Next.js 和 Tailwind CSS 搭建的个人博客，
              记录学习笔记和生活感悟。
            </p>
          </div>

          {/* 右侧：社交链接 */}
          <div>
            <h3 className="font-bold text-lg mb-3">关注我</h3>
            <div className="flex gap-4">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors duration-200"
              >
                GitHub
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors duration-200"
              >
                Twitter
              </a>
              <a 
                href="mailto:your-email@example.com"
                className="text-gray-400 hover:text-white transition-colors duration-200"
              >
                Email
              </a>
            </div>
          </div>

        </div>

        {/* 下半部分：版权信息 */}
        <div className="border-t border-gray-700 pt-6 text-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} 我的博客. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  )
}