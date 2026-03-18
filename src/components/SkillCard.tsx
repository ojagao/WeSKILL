"use client"

import { Package } from "lucide-react"
import type { Skill } from "@/data/types"
import { InstallCommand } from "./InstallCommand"
import { CodeBlock } from "./CodeBlock"

interface SkillCardProps {
  readonly skill: Skill
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}

export function SkillCard({ skill }: SkillCardProps) {
  return (
    <article className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-colors duration-200 hover:bg-[var(--color-surface-hover)]">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--color-accent)]/10">
            <Package size={20} className="text-[var(--color-accent)]" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[var(--color-text)]">
              {skill.name}
            </h2>
            <span className="text-xs text-[var(--color-text-secondary)]">
              {skill.filename} &middot; {formatDate(skill.createdAt)}
            </span>
          </div>
        </div>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
        {skill.description}
      </p>

      <InstallCommand filename={skill.filename} code={skill.code} />

      <CodeBlock code={skill.code} filename={skill.filename} />
    </article>
  )
}
