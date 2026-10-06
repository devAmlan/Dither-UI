import claudeLogo from "@lobehub/icons-static-svg/icons/claude-color.svg"
import deepseekLogo from "@lobehub/icons-static-svg/icons/deepseek-color.svg"
import geminiLogo from "@lobehub/icons-static-svg/icons/gemini-color.svg"
import metaLogo from "@lobehub/icons-static-svg/icons/meta-color.svg"
import openaiLogo from "@lobehub/icons-static-svg/icons/openai.svg"

/** How hard the model thinks before answering — more effort, better answers, slower and pricier. */
export const Level = { Low: "Low", Medium: "Medium", High: "High", Max: "Max" } as const
export type ModelLevel = (typeof Level)[keyof typeof Level]
export const LEVEL_ORDER = Object.values(Level)

export type ModelOption = {
  id: string
  name: string
  provider: string
  description: string
  logo: string
  /** Single-color logos are tinted with the text color so they work in dark mode. */
  monoLogo?: boolean
  /** Reasoning levels the model supports. Empty = no adjustable reasoning. */
  levels: ModelLevel[]
  defaultLevel?: ModelLevel
  /** 1–5 ratings shown in detail views. */
  intelligence: number
  speed: number
  context: string
}

const ALL_LEVELS = LEVEL_ORDER
const UP_TO_HIGH = [Level.Low, Level.Medium, Level.High]

export const DEFAULT_MODELS: ModelOption[] = [
  { id: "claude-opus", name: "Claude Opus 5.5", provider: "Anthropic", description: "Deepest reasoning for hard problems", logo: claudeLogo, levels: ALL_LEVELS, defaultLevel: Level.High, intelligence: 5, speed: 2, context: "200K" },
  { id: "claude-sonnet", name: "Claude Sonnet 5.5", provider: "Anthropic", description: "Balanced speed and intelligence", logo: claudeLogo, levels: UP_TO_HIGH, defaultLevel: Level.Medium, intelligence: 4, speed: 3, context: "200K" },
  { id: "claude-haiku", name: "Claude Haiku 4.5", provider: "Anthropic", description: "Instant answers, lowest cost", logo: claudeLogo, levels: [], intelligence: 3, speed: 5, context: "200K" },
  { id: "gpt", name: "GPT-5", provider: "OpenAI", description: "Flagship general-purpose model", logo: openaiLogo, monoLogo: true, levels: UP_TO_HIGH, defaultLevel: Level.Medium, intelligence: 5, speed: 3, context: "400K" },
  { id: "gpt-mini", name: "GPT-5 mini", provider: "OpenAI", description: "Fast and affordable for everyday tasks", logo: openaiLogo, monoLogo: true, levels: [Level.Low, Level.Medium], defaultLevel: Level.Low, intelligence: 3, speed: 5, context: "400K" },
  { id: "gemini-pro", name: "Gemini 2.5 Pro", provider: "Google", description: "Long context and strong multimodal", logo: geminiLogo, levels: UP_TO_HIGH, defaultLevel: Level.High, intelligence: 5, speed: 3, context: "1M" },
  { id: "gemini-flash", name: "Gemini 2.5 Flash", provider: "Google", description: "Low-latency, high-volume work", logo: geminiLogo, levels: [], intelligence: 3, speed: 5, context: "1M" },
  { id: "deepseek", name: "DeepSeek R1", provider: "DeepSeek", description: "Open reasoning model", logo: deepseekLogo, levels: [Level.Medium, Level.High], defaultLevel: Level.Medium, intelligence: 4, speed: 3, context: "128K" },
  { id: "llama", name: "Llama 4 Maverick", provider: "Meta", description: "Open weights, run anywhere", logo: metaLogo, levels: [], intelligence: 3, speed: 4, context: "1M" },
]

