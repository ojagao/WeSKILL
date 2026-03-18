import matter from "gray-matter"

const REPO_OWNER = "ojagao"
const REPO_NAME = "ClaudeCode_SKILLS"
const SKILLS_DIR = "SKILLS"
const GITHUB_API = "https://api.github.com"

interface GitHubContent {
  readonly name: string
  readonly path: string
  readonly type: "file" | "dir"
  readonly download_url: string | null
}

interface SkillFrontmatter {
  readonly name?: string
  readonly description?: string
  readonly author?: string
  readonly version?: string
}

export interface GitHubSkill {
  readonly id: string
  readonly name: string
  readonly description: string
  readonly author: string
  readonly version: string
  readonly content: string
  readonly dirName: string
  readonly repoUrl: string
}

async function fetchGitHub<T>(path: string): Promise<T> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github.v3+json",
    "User-Agent": "WeSKILL-App",
  }

  const token = process.env.GITHUB_TOKEN
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const res = await fetch(`${GITHUB_API}${path}`, {
    headers,
    next: { revalidate: 300 },
  })

  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status} ${res.statusText}`)
  }

  return res.json() as Promise<T>
}

async function fetchRawFile(url: string): Promise<string> {
  const headers: Record<string, string> = {
    "User-Agent": "WeSKILL-App",
  }

  const token = process.env.GITHUB_TOKEN
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const res = await fetch(url, {
    headers,
    next: { revalidate: 300 },
  })

  if (!res.ok) {
    throw new Error(`Failed to fetch file: ${res.status}`)
  }

  return res.text()
}

export async function fetchSkillsFromGitHub(): Promise<readonly GitHubSkill[]> {
  const dirs = await fetchGitHub<readonly GitHubContent[]>(
    `/repos/${REPO_OWNER}/${REPO_NAME}/contents/${SKILLS_DIR}`
  )

  const skillDirs = dirs.filter((item) => item.type === "dir")

  const skills = await Promise.allSettled(
    skillDirs.map(async (dir): Promise<GitHubSkill> => {
      const files = await fetchGitHub<readonly GitHubContent[]>(
        `/repos/${REPO_OWNER}/${REPO_NAME}/contents/${dir.path}`
      )

      const skillFile = files.find(
        (f) => f.name === "SKILL.md" && f.download_url
      )

      if (!skillFile?.download_url) {
        throw new Error(`SKILL.md not found in ${dir.path}`)
      }

      const rawContent = await fetchRawFile(skillFile.download_url)
      const { data, content } = matter(rawContent)
      const frontmatter = data as SkillFrontmatter

      return {
        id: `github-${dir.name}`,
        name: frontmatter.name ?? dir.name,
        description: frontmatter.description ?? "",
        author: frontmatter.author ?? "unknown",
        version: frontmatter.version ?? "0.0.0",
        content: content.trim(),
        dirName: dir.name,
        repoUrl: `https://github.com/${REPO_OWNER}/${REPO_NAME}/tree/main/${dir.path}`,
      }
    })
  )

  return skills
    .filter(
      (result): result is PromiseFulfilledResult<GitHubSkill> =>
        result.status === "fulfilled"
    )
    .map((result) => result.value)
}
