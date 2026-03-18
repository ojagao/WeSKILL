export interface Skill {
  readonly id: string
  readonly name: string
  readonly description: string
  readonly filename: string
  readonly code: string
  readonly createdAt: string
}

export interface CreateSkillInput {
  readonly name: string
  readonly description: string
  readonly code: string
}
