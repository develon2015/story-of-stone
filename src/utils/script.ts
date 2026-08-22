import * as OpenCC from 'opencc-js'
import type { ScriptVariant } from '@/data/types'

const t2s = OpenCC.Converter({ from: 't', to: 'cn' })

/** 依目標字體系轉換文本；數據以繁體存儲，繁體直出。 */
export function toScript(text: string, target: ScriptVariant): string {
  return target === 'simp' ? t2s(text) : text
}
