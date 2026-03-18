import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "WeSKILL - Claude Code SKILL Catalog",
  description:
    "ClaudeCodeの拡張機能（SKILL）を簡単に発見・導入できるカタログサイト",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  )
}
