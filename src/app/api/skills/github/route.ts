import { NextResponse } from "next/server"
import { fetchSkillsFromGitHub } from "@/lib/github"

export async function GET() {
  try {
    const skills = await fetchSkillsFromGitHub()
    return NextResponse.json(skills)
  } catch (error) {
    console.error("Failed to fetch GitHub skills:", error)
    return NextResponse.json(
      { error: "GitHubからのSKILL取得に失敗しました" },
      { status: 500 }
    )
  }
}
