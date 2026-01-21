export function parsePromptMarkdown(md: string): string[] {
    return md
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .filter((l) => !l.startsWith('#'))
  }
  