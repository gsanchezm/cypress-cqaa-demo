export function parsePromptMarkdown(md: string): string[] {
    return md
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean)
      .filter((l) => !l.startsWith('#')) // ignore headings
  }
  
  export function renderPlaceholders(line: string, vars: Record<string, string>): string {
    return line.replace(/\{\{(\w+)\}\}/g, (_, key: string) => {
      const value = vars[key]
      return value === undefined ? '' : value
    })
  }
  
  /**
   * Optional: normalize spacing/quotes so handler matching is resilient.
   */
  export function normalizeStep(step: string): string {
    return step
      .replace(/\s+/g, ' ')
      .replace(/[“”]/g, '"')
      .replace(/[‘’]/g, "'")
      .trim()
  }  