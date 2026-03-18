"use client"

import { useState } from "react"
import { ChevronDown, ChevronRight, Code } from "lucide-react"

interface CodeBlockProps {
  readonly code: string
  readonly filename: string
}

export function CodeBlock({ code, filename }: CodeBlockProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="mt-3">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="
          inline-flex items-center gap-2 text-sm
          text-[var(--color-text-secondary)] hover:text-[var(--color-text)]
          transition-colors duration-200 cursor-pointer
        "
      >
        {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
        <Code size={14} />
        {filename} のソースコードを{isOpen ? "閉じる" : "表示"}
      </button>

      {isOpen && (
        <div className="code-block mt-2">
          <div className="flex items-center justify-between px-4 py-2 border-b border-[var(--color-border)]">
            <span className="text-xs text-[var(--color-text-secondary)]">
              {filename}
            </span>
          </div>
          <pre>
            <code>{code}</code>
          </pre>
        </div>
      )}
    </div>
  )
}
