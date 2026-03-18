import { Sparkles } from "lucide-react"

export function Header() {
  return (
    <header className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="mx-auto max-w-4xl px-6 py-8">
        <div className="flex items-center gap-3">
          <Sparkles size={28} className="text-[var(--color-accent)]" />
          <h1 className="text-2xl font-bold tracking-tight">WeSKILL</h1>
        </div>
        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
          Claude Code の拡張機能（SKILL）カタログ — コマンドをコピーして
          ターミナルに貼り付けるだけで導入できます
        </p>
      </div>
    </header>
  )
}
