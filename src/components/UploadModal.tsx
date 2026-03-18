"use client"

import { useState, useCallback, type FormEvent } from "react"
import { X } from "lucide-react"

interface UploadModalProps {
  readonly isOpen: boolean
  readonly onClose: () => void
  readonly onSubmit: (data: {
    name: string
    description: string
    code: string
  }) => Promise<void>
}

export function UploadModal({ isOpen, onClose, onSubmit }: UploadModalProps) {
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [code, setCode] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState("")

  const resetForm = useCallback(() => {
    setName("")
    setDescription("")
    setCode("")
    setError("")
  }, [])

  const handleClose = useCallback(() => {
    resetForm()
    onClose()
  }, [onClose, resetForm])

  const handleSubmit = useCallback(
    async (e: FormEvent) => {
      e.preventDefault()
      setError("")

      if (!name.trim() || !description.trim() || !code.trim()) {
        setError("すべての項目を入力してください")
        return
      }

      setSubmitting(true)
      try {
        await onSubmit({
          name: name.trim(),
          description: description.trim(),
          code: code.trim(),
        })
        resetForm()
        onClose()
      } catch (err) {
        setError(err instanceof Error ? err.message : "登録に失敗しました")
      } finally {
        setSubmitting(false)
      }
    },
    [name, description, code, onSubmit, onClose, resetForm]
  )

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={handleClose}
      />
      <div className="relative w-full max-w-2xl mx-4 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-border)]">
          <h2 className="text-lg font-semibold">SKILL を登録</h2>
          <button
            onClick={handleClose}
            className="p-1 rounded-lg hover:bg-[var(--color-surface-hover)] transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="skill-name"
              className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5"
            >
              SKILL名
            </label>
            <input
              id="skill-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="例: Text Summarizer"
              className="
                w-full px-4 py-2.5 rounded-lg text-sm
                bg-[var(--color-bg)] border border-[var(--color-border)]
                text-[var(--color-text)] placeholder:text-[var(--color-text-secondary)]/50
                focus:outline-none focus:border-[var(--color-accent)]/50
                transition-colors
              "
            />
          </div>

          <div>
            <label
              htmlFor="skill-description"
              className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5"
            >
              説明
            </label>
            <textarea
              id="skill-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="このSKILLの機能や使い方を説明してください"
              rows={3}
              className="
                w-full px-4 py-2.5 rounded-lg text-sm resize-none
                bg-[var(--color-bg)] border border-[var(--color-border)]
                text-[var(--color-text)] placeholder:text-[var(--color-text-secondary)]/50
                focus:outline-none focus:border-[var(--color-accent)]/50
                transition-colors
              "
            />
          </div>

          <div>
            <label
              htmlFor="skill-code"
              className="block text-sm font-medium text-[var(--color-text-secondary)] mb-1.5"
            >
              SKILLの中身（コード）
            </label>
            <textarea
              id="skill-code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="SKILLのコードをここに貼り付けてください"
              rows={12}
              className="
                w-full px-4 py-2.5 rounded-lg text-sm font-mono resize-none
                bg-[var(--color-bg)] border border-[var(--color-border)]
                text-[var(--color-text)] placeholder:text-[var(--color-text-secondary)]/50
                focus:outline-none focus:border-[var(--color-accent)]/50
                transition-colors
              "
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="
                px-4 py-2.5 rounded-lg text-sm font-medium cursor-pointer
                text-[var(--color-text-secondary)] hover:text-[var(--color-text)]
                border border-[var(--color-border)] hover:bg-[var(--color-surface-hover)]
                transition-colors
              "
            >
              キャンセル
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="
                px-6 py-2.5 rounded-lg text-sm font-medium cursor-pointer
                bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)]
                text-white disabled:opacity-50 disabled:cursor-not-allowed
                transition-colors
              "
            >
              {submitting ? "登録中..." : "登録する"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
