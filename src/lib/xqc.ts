import book from '../data/xqc.json'

export const xqcTitle = 'xQc 书 · Vibe Coding'
export const xqcDescription = '从脚踏板听写到亲自试车，跟着 xQc 看一段口述怎样变成游戏，又怎样在试玩时被他推翻。'
export const xqcChapters = book.chapters.map((chapter, index) => {
  const video = book.recordings[chapter.recording as keyof typeof book.recordings]
  return {
    ...chapter,
    number: String(index + 1).padStart(2, '0'),
    video,
    searchText: [video, chapter.lead, ...chapter.moments.flat(), chapter.heading, chapter.note, chapter.prompt].join(' '),
  }
})

const oldChapters = new Map(Object.entries({
  opening: 'return', 'first-trip': 'street', 'spoken-brief': 'cars', forest: 'arches',
  rarity: 'roadside', reveal: 'lid', ready: 'return', tuning: 'dial',
  replay: 'lid', parallel: 'street', notebook: 'translator', vocabulary: 'translator',
}))

export function xqcPath(slug?: string) {
  if (!slug) return '/xqc'
  const target = oldChapters.get(slug) ?? slug
  return xqcChapters.some(ch => ch.slug === target) ? `/xqc/${target}` : '/xqc'
}
