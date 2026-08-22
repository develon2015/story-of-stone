import { storeToRefs } from 'pinia'
import { useSettingsStore } from '@/stores/settings'
import { toScript } from '@/utils/script'

/**
 * 界面文案簡繁轉換：模板中以 st('繁體文案') 呼叫，
 * 依設置即時呈現繁體或簡體。
 */
export function useT() {
  const { script } = storeToRefs(useSettingsStore())
  return (text: string): string => toScript(text, script.value)
}
