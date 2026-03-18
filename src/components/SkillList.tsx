"use client"

import { useState, useEffect, useCallback } from "react"
import { Plus, RefreshCw, Loader2, Github, Database } from "lucide-react"
import type { Skill } from "@/data/types"
import type { GitHubSkill } from "@/lib/github"
import { SkillCard } from "./SkillCard"
import { GitHubSkillCard } from "./GitHubSkillCard"
import { UploadModal } from "./UploadModal"

type Tab = "github" | "user"

export function SkillList() {
  const [tab, setTab] = useState<Tab>("github")
  const [userSkills, setUserSkills] = useState<readonly Skill[]>([])
  const [githubSkills, setGithubSkills] = useState<readonly GitHubSkill[]>([])
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const fetchAll = useCallback(async () => {
    setLoading(true)
    try {
      const [userRes, ghRes] = await Promise.allSettled([
        fetch("/api/skills"),
        fetch("/api/skills/github"),
      ])

      if (userRes.status === "fulfilled" && userRes.value.ok) {
        const data: Skill[] = await userRes.value.json()
        setUserSkills(data)
      }

      if (ghRes.status === "fulfilled" && ghRes.value.ok) {
        const data: GitHubSkill[] = await ghRes.value.json()
        setGithubSkills(data)
      }
    } catch (error) {
      console.error("Failed to fetch skills:", error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchAll()
  }, [fetchAll])

  const handleSubmit = useCallback(
    async (data: { name: string; description: string; code: string }) => {
      const res = await fetch("/api/skills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.error ?? "登録に失敗しました")
      }

      await fetchAll()
    },
    [fetchAll]
  )

  const totalCount = githubSkills.length + userSkills.length
  const currentSkills = tab === "github" ? githubSkills : userSkills

  return (
    <>
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-[var(--color-text-secondary)]">
          {loading ? "読み込み中..." : `${totalCount} 件の SKILL が利用可能`}
        </p>
        <div className="flex items-center gap-2">
          <button
            onClick={fetchAll}
            disabled={loading}
            className="
              inline-flex items-center gap-2 px-3 py-2 rounded-lg text-sm
              text-[var(--color-text-secondary)] hover:text-[var(--color-text)]
              border border-[var(--color-border)] hover:bg-[var(--color-surface-hover)]
              transition-colors cursor-pointer disabled:opacity-50
            "
          >
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
          </button>
          <button
            onClick={() => setIsModalOpen(true)}
            className="
              inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium
              bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)]
              text-white transition-colors cursor-pointer
            "
          >
            <Plus size={14} />
            SKILL を登録
          </button>
        </div>
      </div>

      <div className="mb-6 flex gap-1 rounded-lg bg-[var(--color-bg)] border border-[var(--color-border)] p-1">
        <button
          onClick={() => setTab("github")}
          className={`
            flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md text-sm font-medium
            transition-colors cursor-pointer
            ${
              tab === "github"
                ? "bg-[var(--color-surface)] text-[var(--color-text)] shadow-sm"
                : "text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
            }
          `}
        >
          <Github size={14} />
          GitHub ({githubSkills.length})
        </button>
        <button
          onClick={() => setTab("user")}
          className={`
            flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md text-sm font-medium
            transition-colors cursor-pointer
            ${
              tab === "user"
                ? "bg-[var(--color-surface)] text-[var(--color-text)] shadow-sm"
                : "text-[var(--color-text-secondary)] hover:text-[var(--color-text)]"
            }
          `}
        >
          <Database size={14} />
          ユーザー投稿 ({userSkills.length})
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2
            size={32}
            className="animate-spin text-[var(--color-text-secondary)]"
          />
        </div>
      ) : currentSkills.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-[var(--color-text-secondary)]">
            {tab === "github"
              ? "GitHubリポジトリにSKILLが見つかりません"
              : "まだユーザー投稿のSKILLがありません"}
          </p>
          {tab === "user" && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="
                mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium
                bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)]
                text-white transition-colors cursor-pointer
              "
            >
              <Plus size={14} />
              最初のSKILLを登録する
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {tab === "github"
            ? githubSkills.map((skill) => (
                <GitHubSkillCard key={skill.id} skill={skill} />
              ))
            : userSkills.map((skill) => (
                <SkillCard key={skill.id} skill={skill} />
              ))}
        </div>
      )}

      <UploadModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
      />
    </>
  )
}
