import book from '../data/xqc.json'

export const xqcTitle = 'xQc 书 · Vibe Coding'
export const xqcDescription = '拆解 xQc 做游戏时的 12 句口头禅。看现场、懂用法，再把中文提示词带回自己的项目。'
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
  return xqcChapters.some(ch => ch.slug === target) ? `/xqc/${target}` : '/xqc'
}
