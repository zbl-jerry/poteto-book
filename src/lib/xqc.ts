import book from '../data/xqc.json'
import advanced from '../data/xqc-advanced.json'

export const xqcTitle = 'xQc 书 · Vibe Coding'
export const xqcDescription = '12 句直播提示词图鉴和 11 章进阶篇。跟着 xQc 试车、开箱、调手感，读土豆姐与 Thariq 的连麦现场课。'
export const xqcProfile = book.profile
export const xqcTimeline = book.timeline
export const xqcChapters = book.chapters.map((chapter, index) => ({
  ...chapter,
  number: String(index + 1).padStart(2, '0'),
  searchText: Object.values(chapter).join(' '),
}))

export const xqcMethods = book.methods.map(method => ({
  ...method,
  cards: method.cards.map(slug => xqcChapters.find(ch => ch.slug === slug)!),
}))

export interface XqcSection {
  heading: string
  paragraphs?: string[]
  table?: string[][]
  quote?: string[]
  prompts?: { label: string; text: string; note?: string }[]
  closing?: string[]
}

export const xqcAdvanced = advanced.map(page => {
  const sections: XqcSection[] = page.sections
  const text = sections.flatMap(s => [
    s.heading,
    ...(s.paragraphs ?? []),
    ...(s.table?.flat() ?? []),
    ...(s.quote ?? []),
    ...(s.prompts?.flatMap(p => [p.label, p.text, p.note]) ?? []),
    ...(s.closing ?? []),
  ])
  return { ...page, sections, searchText: [page.lead, ...text].join(' ') }
})

const oldChapters = new Map(Object.entries({
  opening: 'proof', 'first-trip': 'cook', 'spoken-brief': 'melt', forest: 'lock-in',
  rarity: 'slop', reveal: 'proof', ready: 'scale', tuning: 'instant',
  replay: 'proof', parallel: 'swarm', notebook: 'handoff', vocabulary: 'melt',
  pedal: 'burn', cars: 'melt', street: 'lock-in', arches: 'lock-in', roadside: 'slop',
  lid: 'proof', return: 'scale', translator: 'melt', dial: 'instant', whirlwind: 'fast',
}))

export function xqcPath(slug?: string) {
  if (!slug) return '/xqc'
  const target = oldChapters.get(slug) ?? slug
  if (['profile', 'timeline', 'summary'].includes(target)) return `/xqc/${target}`
  return xqcChapters.some(ch => ch.slug === target) || xqcAdvanced.some(ch => ch.slug === target)
    ? `/xqc/${target}` : '/xqc'
}
