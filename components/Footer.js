export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white mt-12">
      <div className="max-w-6xl mx-auto px-4 py-8">
        
        {/* 上半部分：链接区域 */}
        <div className="flex justify-between items-start mb-6">
          
          {/* 左侧：关于 */}
          <div>
            <h3 className="font-bold mb-2">关于本站</h3>
            <p className="text-gray-400 text-sm">
              一个用Next.js搭建的个人博客
            </p>
          </div>

          {/* 右侧：社交链接 */}
          <div>
            <h3 className="font-bold mb-2">关注我</h3>
            <div className="flex gap-4">
              <a href="https://github.com" target="_blank" 
                 className="text-gray-400 hover:text-white">
                GitHub
              </a>
              <a href="https://twitter.com" target="_blank"
                 className="text-gray-400 hover:text-white">
                Twitter
              </a>
            </div>
          </div>

        </div>

        {/* 下半部分：版权信息 */}
        <div className="border-t border-gray-700 pt-6 text-center text-gray-400 text-sm">
          © 2025 我的博客. All rights reserved.
        </div>

      </div>
    </footer>
  )
}