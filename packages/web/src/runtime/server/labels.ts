// Short labels are presentation only. URLs remain the identity for every operation.
export function serverLabels<T extends string>(servers: { key: T; name: string }[]) {
  const labels = new Map<T, string>()
  if (servers.length < 2) return labels
  const used = new Set<string>()
  for (const { key, name } of servers) {
    const parts = name.toUpperCase().match(/\p{L}+|\p{N}+/gu) ?? []
    const first = parts[0] ?? "S"
    const last = parts.at(-1) ?? ""
    let short = Array.from(first).slice(0, 3).join("")
    if (/^\d+$/.test(last) && parts.length > 1) {
      short = /^\d+$/.test(first) ? last.slice(-3) : Array.from(first)[0] + last.slice(-2)
    }
    let label = short
    let suffix = 1
    while (used.has(label)) label = `${Array.from(short)[0]}${++suffix}`
    used.add(label)
    labels.set(key, label)
  }
  return labels
}
