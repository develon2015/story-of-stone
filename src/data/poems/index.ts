import type { Poem } from '@/data/types'
import { ch0105 } from './ch01-05'
import { ch0828 } from './ch08-28'
import { ch3440 } from './ch34-40'
import { ch4552 } from './ch45-52'
import { ch5380 } from './ch53-80'

/** 前八十回全部韻文，按回目次序排列 */
export const allPoems: Poem[] = [ch0105, ch0828, ch3440, ch4552, ch5380]
  .flat()
  .sort((a, b) => a.chapter - b.chapter)

export function getPoemById(id: string): Poem | undefined {
  return allPoems.find((p) => p.id === id)
}

/** 回目 -> 該回詩詞列表 */
export function groupByChapter(): { chapter: number; poems: Poem[] }[] {
  const map = new Map<number, Poem[]>()
  for (const p of allPoems) {
    const list = map.get(p.chapter)
    if (list) list.push(p)
    else map.set(p.chapter, [p])
  }
  return [...map.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([chapter, poems]) => ({ chapter, poems }))
}

/** 相鄰篇目（按回目次序） */
export function neighborsOf(id: string): { prev?: Poem; next?: Poem } {
  const i = allPoems.findIndex((p) => p.id === id)
  if (i < 0) return {}
  return { prev: allPoems[i - 1], next: allPoems[i + 1] }
}
