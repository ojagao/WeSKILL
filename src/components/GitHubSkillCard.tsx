"use client"

import { Github, ExternalLink } from "lucide-react"
import type { GitHubSkill } from "@/lib/github"
import { CodeBlock } from "./CodeBlock"
import { CopyButton } from "./CopyButton"

interface GitHubSkillCardProps {
  readonly skill: GitHubSkill
}

function buildInstallCommand(skill: GitHubSkill): string {
  const filename = `${skill.dirName}.md`
  const rawUrl = `https://raw.githubusercontent.com/ojagao/ClaudeCode_SKILLS/main/SKILLS/${skill.dirName}/SKILL.md`
  return `mkdir -p ~/.claude && curl -sL "${rawUrl}" -o ~/.claude/${filename}`
}

export function GitHubSkillCard({ skill }: GitHubSkillCardProps) {
  const command = buildInstallCommand(skill)

  return (
    <article className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-colors duration-200 hover:bg-[var(--color-surface-hover)]">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-500/10">
            <Github size={20} className="text-gray-400" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-[var(--color-text)]">
              {skill.name}
            </h2>
            <span className="text-xs text-[var(--color-text-secondary)]">
              v{skill.version} &middot; by {skill.author}
            </span>
          </div>
        </div>
        <a
          href={skill.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="
            inline-flex items-center gap-1 px-2 py-1 rounded text-xs
            text-[var(--color-text-secondary)] hover:text-[var(--color-text)]
            transition-colors
          "
        >
          <ExternalLink size={12} />
          GitHub
        </a>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
        {skill.description}
      </p>

      <div className="mt-4 rounded-lg bg-[#0d0d0d] border border-[var(--color-border)]">
        <div className="flex items-center justify-between px-4 py-2 border-b border-[var(--color-border)]">
          <span className="text-xs text-[var(--color-text-secondary)]">
            インストールコマンド
          </span>
          <CopyButton text={command} label="コマンドをコピー" />
        </div>
        <div className="px-4 py-3 overflow-x-auto">
          <code className="text-sm text-[var(--color-success)] whitespace-pre break-all">
            {command}
          </code>
        </div>
      </div>

      {skill.content && (
        <CodeBlock code={skill.content} filename="SKILL.md" />
      )}
    </article>
  )
}
