export type ScriptVariant = 'trad' | 'simp'
export type ThemeId = 'danqing' | 'ink' | 'gongbi' | 'thread'
export type LayoutMode = 'vertical' | 'horizontal'

/**
 * 詩詞條目。文本一律以繁體存儲，簡體於渲染時經 OpenCC 轉換。
 * lines 中的空字符串表示節與節之間的空行。
 */
export interface Poem {
  /** URL 標識 */
  id: string
  /** 篇名（繁體） */
  title: string
  /** 回目數，1–80 */
  chapter: number
  /** 回目全名（繁體） */
  chapterTitle: string
  /** 作者（書中人物，如「林黛玉」）；無則缺省 */
  author?: string
  /** 文體：詩、詞、曲、賦、誄、偈、聯、謎、令、銘、讖語等 */
  form: string
  /** 詩行；空串表示空行分節。聯句、酒令等可於行首冠以人物 */
  lines: string[]
  /** 版本或語境按語（簡短） */
  note?: string
}
