import { Header } from "@/components/Header"
import { SkillList } from "@/components/SkillList"

export const dynamic = "force-dynamic"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-4xl px-6 py-8">
        <SkillList />
        <footer className="mt-16 border-t border-[var(--color-border)] pt-8 pb-12 text-center text-xs text-[var(--color-text-secondary)]">
          <p>WeSKILL — Claude Code SKILL Catalog</p>
          <p className="mt-1">
            SKILLは{" "}
            <code className="text-[var(--color-accent)]">~/.claude/</code>{" "}
            に保存されます
          </p>
        </footer>
      </main>
    </div>
  )
}
