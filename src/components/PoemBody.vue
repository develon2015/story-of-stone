<script setup lang="ts">
import { computed, ref } from 'vue'
import { useSettingsStore } from '@/stores/settings'
import { useT } from '@/composables/useT'
import type { Poem } from '@/data/types'

const props = defineProps<{
  poem: Poem
  /** 是否在正文之後附落款（作者） */
  byline?: boolean
}>()

const settings = useSettingsStore()
const st = useT()

const isVertical = computed(() => settings.layout === 'vertical')

/** 依排版切成節；空行為節距 */
const sections = computed(() => {
  const out: string[][] = []
  let cur: string[] = []
  for (const raw of props.poem.lines) {
    const line = st(raw.trim())
    if (line === '') {
      if (cur.length) out.push(cur)
      cur = []
    } else {
      cur.push(line)
    }
  }
  if (cur.length) out.push(cur)
  return out
})

/* ── 豎排拖拽滾動：內容跟隨滑鼠左右移動 ──
   採「禁選擇·全區域拖動」方案（user-select: none）；
   僅攔截滑鼠指標，觸摸設備交由原生 pan-x 滾動。 */
const vBody = ref<HTMLElement | null>(null)
const dragging = ref(false)
let dragX = 0
let dragScroll = 0

function onPointerDown(e: PointerEvent) {
  if (e.pointerType !== 'mouse' || e.button !== 0) return
  const el = vBody.value
  if (!el || el.scrollWidth <= el.clientWidth) return // 內容未溢出，無需拖動
  dragging.value = true
  dragX = e.clientX
  dragScroll = el.scrollLeft
  // 捕獲指針：滑鼠移出容器仍持續跟蹤（合成事件無效指針 id 時容錯）
  try {
    el.setPointerCapture(e.pointerId)
  } catch {
    /* noop */
  }
}

function onPointerMove(e: PointerEvent) {
  if (!dragging.value) return
  const el = vBody.value
  if (!el) return
  // 實測：vertical-rl 之 scrollLeft 為負向區間 [-max, 0]，
  // 其增量語義與橫排一致——scrollLeft 減少 ⇒ 內容右移，故減 dx 使內容跟隨滑鼠
  el.scrollLeft = dragScroll - (e.clientX - dragX)
}

function endDrag(e: PointerEvent) {
  if (!dragging.value) return
  dragging.value = false
  try {
    vBody.value?.releasePointerCapture(e.pointerId)
  } catch {
    /* noop */
  }
}
</script>

<template>
  <!-- 豎排：列自右向左，容器高度由父級給定，超寬可拖拽橫向捲動 -->
  <div
    v-if="isVertical"
    ref="vBody"
    class="poem-body vertical"
    :class="{ dragging }"
    :style="{ '--scale': settings.fontScale }"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="endDrag"
    @pointercancel="endDrag"
  >
    <template v-for="(section, si) in sections" :key="si">
      <p v-for="(line, li) in section" :key="li" class="v-line">{{ line }}</p>
      <p v-if="si < sections.length - 1" class="v-gap" aria-hidden="true"></p>
    </template>
    <p v-if="byline && poem.author" class="v-byline">{{ st(poem.author) }}</p>
  </div>

  <!-- 橫排 -->
  <div v-else class="poem-body horizontal" :style="{ '--scale': settings.fontScale }">
    <template v-for="(section, si) in sections" :key="si">
      <p v-for="(line, li) in section" :key="li" class="h-line">{{ line }}</p>
      <p v-if="si < sections.length - 1" class="h-gap" aria-hidden="true"></p>
    </template>
    <p v-if="byline && poem.author" class="h-byline">── {{ st(poem.author) }}</p>
  </div>
</template>

<style scoped lang="scss">
.poem-body {
  font-family: var(--font-kai);
  color: var(--ink);
}

/* ── 豎排 ── */
.vertical {
  writing-mode: vertical-rl;
  text-orientation: upright;
  height: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  padding: 0.5rem;
  scrollbar-width: thin;
  scrollbar-color: var(--line-strong) transparent;
  font-size: calc(1.08rem * var(--scale, 1));
  line-height: 2.15; // 豎排中即列距
  letter-spacing: 0.12em;
  user-select: none; // 全區域可拖動之代價：豎排下不可選字（橫排不受影響）
  cursor: grab;

  &.dragging {
    cursor: grabbing;
  }

  .v-line {
    margin: 0;
    max-height: 100%;
  }

  .v-gap {
    margin: 0;
    width: 1em; // 豎排中此為一列之寬
  }

  .v-byline {
    margin: 0;
    padding-inline-start: 1.5em;
    font-size: 0.82em;
    color: var(--ink-faint);
    letter-spacing: 0.2em;
  }
}

/* ── 橫排 ── */
.horizontal {
  font-size: calc(1.12rem * var(--scale, 1));
  line-height: 2.1;
  letter-spacing: 0.1em;
  text-align: center;

  .h-line {
    margin: 0;
  }

  .h-gap {
    margin: 0;
    height: 0.9em;
  }

  .h-byline {
    margin: 1.4em 0 0;
    font-size: 0.88em;
    color: var(--ink-faint);
    letter-spacing: 0.15em;
  }
}
</style>
