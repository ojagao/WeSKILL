"use client"

import { Terminal } from "lucide-react"
import { CopyButton } from "./CopyButton"

interface InstallCommandProps {
  readonly filename: string
  readonly code: string
}

function buildInstallCommand(filename: string, code: string): string {
  const escaped = code.replace(/'/g, "'\\''")
  return `mkdir -p ~/.claude && cat > ~/.claude/${filename} << 'SKILL_EOF'\n${escaped}\nSKILL_EOF`
}

export function InstallCommand({ filename, code }: InstallCommandProps) {
  const command = buildInstallCommand(filename, code)

  return (
    <div className="mt-4 rounded-lg bg-[#0d0d0d] border border-[var(--color-border)]">
      <div className="flex items-center justify-between px-4 py-2 border-b border-[var(--color-border)]">
        <div className="flex items-center gap-2 text-xs text-[var(--color-text-secondary)]">
          <Terminal size={12} />
          インストールコマンド
        </div>
        <CopyButton text={command} label="コマンドをコピー" />
      </div>
      <div className="px-4 py-3 overflow-x-auto">
        <code className="text-sm text-[var(--color-success)] whitespace-pre">
          mkdir -p ~/.claude &amp;&amp; cat &gt; ~/.claude/{filename} &lt;&lt;
          &apos;SKILL_EOF&apos;
        </code>
      </div>
    </div>
  )
}
