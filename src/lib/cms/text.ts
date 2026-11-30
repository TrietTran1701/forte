export function linesFromDescription(description?: string): string[] {
  if (!description) return []
  return description
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
}
