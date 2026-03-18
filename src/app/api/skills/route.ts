import { NextResponse } from "next/server"
import { Resource } from "sst"
import { ScanCommand, PutCommand } from "@aws-sdk/lib-dynamodb"
import { docClient } from "@/lib/dynamo"
import type { CreateSkillInput } from "@/data/types"

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

function toFilename(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .concat(".md")
}

function validateInput(
  body: unknown
): { valid: true; data: CreateSkillInput } | { valid: false; error: string } {
  if (!body || typeof body !== "object") {
    return { valid: false, error: "リクエストボディが不正です" }
  }

  const { name, description, code } = body as Record<string, unknown>

  if (!name || typeof name !== "string" || name.trim().length === 0) {
    return { valid: false, error: "SKILL名は必須です" }
  }
  if (
    !description ||
    typeof description !== "string" ||
    description.trim().length === 0
  ) {
    return { valid: false, error: "説明は必須です" }
  }
  if (!code || typeof code !== "string" || code.trim().length === 0) {
    return { valid: false, error: "SKILLの中身は必須です" }
  }

  return {
    valid: true,
    data: {
      name: name.trim(),
      description: description.trim(),
      code: code.trim(),
    },
  }
}

export async function GET() {
  try {
    const result = await docClient.send(
      new ScanCommand({
        TableName: Resource.Skills.name,
      })
    )

    const skills = (result.Items ?? []).sort(
      (a, b) =>
        new Date(b.createdAt as string).getTime() -
        new Date(a.createdAt as string).getTime()
    )

    return NextResponse.json(skills)
  } catch (error) {
    console.error("Failed to fetch skills:", error)
    return NextResponse.json(
      { error: "SKILLの取得に失敗しました" },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json()
    const validation = validateInput(body)

    if (!validation.valid) {
      return NextResponse.json({ error: validation.error }, { status: 400 })
    }

    const { data } = validation
    const id = generateId()
    const filename = toFilename(data.name)
    const createdAt = new Date().toISOString()

    const item = {
      id,
      name: data.name,
      description: data.description,
      filename,
      code: data.code,
      createdAt,
    }

    await docClient.send(
      new PutCommand({
        TableName: Resource.Skills.name,
        Item: item,
      })
    )

    return NextResponse.json(item, { status: 201 })
  } catch (error) {
    console.error("Failed to create skill:", error)
    return NextResponse.json(
      { error: "SKILLの登録に失敗しました" },
      { status: 500 }
    )
  }
}
