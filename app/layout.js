import "./globals.css";

export const metadata = {
  title: "我的博客",
  description: "用Next.js搭建的个人博客",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body className="bg-gray-50">
        {children}
      </body>
    </html>
  );
}