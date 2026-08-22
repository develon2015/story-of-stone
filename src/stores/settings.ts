import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import type { LayoutMode, ScriptVariant, ThemeId } from '@/data/types'

const STORAGE_KEY = 'sos-settings'

interface Persisted {
  theme: ThemeId
  script: ScriptVariant
  layout: LayoutMode
  fontScale: number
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

  const theme = ref<ThemeId>(saved.theme ?? 'ink')
  const script = ref<ScriptVariant>(saved.script ?? 'trad')
  const layout = ref<LayoutMode>(saved.layout ?? 'vertical')
  const fontScale = ref<number>(saved.fontScale ?? 1)

  const themeName = computed(
    () =>
      ({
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
        }),
      )
    },
    { immediate: true },
  )

  return { theme, script, layout, fontScale, themeName, setTheme: applyTheme }
})
