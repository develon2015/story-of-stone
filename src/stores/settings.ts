import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import type { LayoutMode, ScriptVariant, ThemeId } from '@/data/types'

const STORAGE_KEY = 'sos-settings'

// 可選字號：小 1 / 中 1.5（默認）/ 大 2
const FONT_SCALES: number[] = [1, 1.5, 2]
const FONT_SCALE_DEFAULT = 1.5

interface Persisted {
  theme: ThemeId
  script: ScriptVariant
  layout: LayoutMode
  fontScale: number
  version?: number
}

function load(): Partial<Persisted> {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
  } catch {
    return {}
  }
}

export const useSettingsStore = defineStore('settings', () => {
  const saved = load()

  const theme = ref<ThemeId>(saved.theme ?? 'danqing')
  const script = ref<ScriptVariant>(saved.script ?? 'trad')
  const layout = ref<LayoutMode>(saved.layout ?? 'vertical')
  // 舊版數據（無 version）並無字號切換 UI，其 fontScale 恒為當時默認值 1，
  // 非用戶主動選擇，故一律遷移至新默認「中」
  const fontScale = ref<number>(
    saved.version === 2 &&
      saved.fontScale !== undefined &&
      FONT_SCALES.includes(saved.fontScale)
      ? saved.fontScale
      : FONT_SCALE_DEFAULT,
  )

  const themeName = computed(
    () =>
      ({
        danqing: '丹青古豔',
        ink: '水墨留白',
        gongbi: '工筆重彩',
        thread: '古籍線裝',
      })[theme.value],
  )

  function applyTheme(id: ThemeId) {
    document.documentElement.dataset.theme = id
  }

  watch(
    [theme, script, layout, fontScale],
    () => {
      applyTheme(theme.value)
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          theme: theme.value,
          script: script.value,
          layout: layout.value,
          fontScale: fontScale.value,
          version: 2,
        }),
      )
    },
    { immediate: true },
  )

  return { theme, script, layout, fontScale, themeName, setTheme: applyTheme }
})
