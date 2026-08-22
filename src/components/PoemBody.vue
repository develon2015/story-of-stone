<script setup lang="ts">
import { computed } from 'vue'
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
</script>

<template>
  <!-- 豎排：列自右向左，容器高度由父級給定，超寬橫向捲動 -->
  <div v-if="isVertical" class="poem-body vertical" :style="{ '--scale': settings.fontScale }">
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
