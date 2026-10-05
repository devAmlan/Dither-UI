export const QuestionKind = { Single: "single", Multiple: "multiple" } as const
export type QuestionKind = (typeof QuestionKind)[keyof typeof QuestionKind]

export type QuestionOption = { id: string; label: string; hint?: string }

export type Question = {
  id: string
  title: string
  description?: string
  kind: QuestionKind
  options: QuestionOption[]
}

/** Selected option ids per question id. */
export type Answers = Record<string, string[]>
