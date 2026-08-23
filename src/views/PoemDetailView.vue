<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { getPoemById, neighborsOf } from '@/data/poems'
import { useT } from '@/composables/useT'
import { useSettingsStore } from '@/stores/settings'
import PoemBody from '@/components/PoemBody.vue'

const route = useRoute()
const router = useRouter()
const st = useT()
const settings = useSettingsStore()

const poem = computed(() => getPoemById(String(route.params.id)))
// 須保持 computed：同路由參數變化時組件復用，解構 .value 會丟失響應性
const prev = computed(() => neighborsOf(String(route.params.id)).prev)
const next = computed(() => neighborsOf(String(route.params.id)).next)

function goNeighbor(dir: 'prev' | 'next') {
  const target = dir === 'prev' ? prev.value : next.value
  if (target) router.push(`/poem/${target.id}`)
}

function onKeydown(e: KeyboardEvent) {
  // 輸入控件聚焦時不攔截方向鍵
  const el = e.target as HTMLElement | null
  if (el?.closest?.('input, textarea, select, [contenteditable="true"]')) return
  if (e.key === 'ArrowLeft') goNeighbor('prev')
  else if (e.key === 'ArrowRight') goNeighbor('next')
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <div v-if="poem" class="detail container" :style="{ '--scale': settings.fontScale }">
    <!-- 題箋 -->
    <header class="detail-head">
      <p class="detail-chapter">
        {{ st(`第${poem.chapter}回 · ${poem.chapterTitle}`) }}
      </p>
      <h1 class="detail-title">{{ st(poem.title) }}</h1>
      <p class="detail-meta">
        <span v-if="poem.author" class="author">{{ st(poem.author) }}</span>
        <span class="form-badge">{{ st(poem.form) }}</span>
      </p>
    </header>

    <!-- 正文（左右懸浮箭頭：hover 顯現，鍵盤 ←/→ 亦可翻篇） -->
    <main class="reading-wrap">
      <button
        v-if="prev"
        type="button"
        class="side-arrow left"
        :aria-label="st('前一篇')"
        :title="st(prev.title)"
        @click="goNeighbor('prev')"
      >
        ←
      </button>

      <div class="reading-area" :class="{ vertical: settings.layout === 'vertical' }">
        <PoemBody :poem="poem" byline />
      </div>

      <button
        v-if="next"
        type="button"
        class="side-arrow right"
        :aria-label="st('後一篇')"
        :title="st(next.title)"
        @click="goNeighbor('next')"
      >
        →
      </button>
    </main>

    <!-- 按語 -->
    <p v-if="poem.note" class="note">
      <span class="note-mark">{{ st('按') }}</span>
      {{ st(poem.note) }}
    </p>

    <!-- 前後篇 -->
    <nav class="neighbor-nav">
      <RouterLink v-if="prev" :to="`/poem/${prev.id}`" class="neighbor prev">
        <span class="neighbor-label">{{ st('← 前篇') }}</span>
        <span class="neighbor-title">{{ st(prev.title) }}</span>
      </RouterLink>
      <span v-else class="neighbor placeholder"></span>

      <RouterLink v-if="next" :to="`/poem/${next.id}`" class="neighbor next">
        <span class="neighbor-label">{{ st('後篇 →') }}</span>
        <span class="neighbor-title">{{ st(next.title) }}</span>
      </RouterLink>
      <span v-else class="neighbor placeholder"></span>
    </nav>
  </div>

  <!-- 無此篇 -->
  <div v-else class="missing container">
    <p class="missing-char">空</p>
    <p class="missing-text">{{ st('檢目無此篇') }}</p>
    <RouterLink to="/poems" class="btn-ghost">{{ st('返回總目') }}</RouterLink>
  </div>
</template>

<style scoped lang="scss">
.detail {
  padding-block: 2.8rem 4.5rem;
}

/* ── 題箋 ── */
.detail-head {
  text-align: center;
  margin-bottom: 2.4rem;
}

.detail-chapter {
  margin: 0;
  font-family: var(--font-kai);
  font-size: 0.85rem;
  letter-spacing: 0.2em;
  color: var(--ink-faint);
}

.detail-title {
  margin: 0.7rem 0 0;
  font-family: var(--font-kai);
  font-weight: 600;
  font-size: 2.1rem;
  line-height: normal;
  letter-spacing: 0.15em;
  color: var(--ink);
}

.detail-meta {
  margin: 1rem 0 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;

  .author {
    font-family: var(--font-kai);
    font-size: 1rem;
    letter-spacing: 0.2em;
    color: var(--ink-soft);
  }

  .form-badge {
    display: inline-block;
    border: 1px solid var(--line-strong);
    border-radius: 2px;
    font-family: var(--font-kai);
    font-size: 0.78rem;
    letter-spacing: 0.2em;
    color: var(--ink-faint);
    padding: 0.15em 0.7em;
  }
}

/* ── 正文 ── */
.reading-wrap {
  position: relative;
}

.reading-area {
  background: var(--card);
  border: var(--frame-border);
  border-radius: var(--card-radius);
  box-shadow: var(--shadow);
  padding: 2.2rem clamp(1.2rem, 4vw, 3rem);

  &.vertical {
    height: min(72vh, 780px);
    display: flex;
    justify-content: flex-end; // 豎排自右起讀
  }
}

/* 懸浮翻篇箭頭：半嵌於正文左右邊緣，hover 顯現 */
.side-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 5;
  width: 2.5rem;
  height: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--line-strong);
  border-radius: 50%;
  background: color-mix(in srgb, var(--card) 88%, transparent);
  backdrop-filter: blur(4px);
  color: var(--ink-soft);
  font-family: var(--font-kai);
  font-size: 1.25rem;
  line-height: 1;
  opacity: 0;
  transition: opacity 0.25s ease, color 0.25s ease, border-color 0.25s ease;

  &.left {
    left: -1.2rem;
  }

  &.right {
    right: -1.2rem;
  }

  &:hover {
    color: var(--accent);
    border-color: var(--accent);
  }

  &:focus-visible {
    opacity: 1;
  }
}

// 僅指標設備 hover 顯現；觸屏無 hover，常顯半透明
@media (hover: hover) {
  .reading-wrap:hover .side-arrow,
  .side-arrow:focus-visible {
    opacity: 1;
  }
}

@media (hover: none) {
  .side-arrow {
    opacity: 0.75;
    background: color-mix(in srgb, var(--card) 92%, transparent);
  }
}

/* ── 按語 ── */
.note {
  margin: 2rem auto 0;
  max-width: 42rem;
  font-family: var(--font-kai);
  font-size: 0.92rem;
  line-height: 2;
  letter-spacing: 0.08em;
  color: var(--ink-soft);
  background: var(--bg-soft);
  border-inline-start: 3px solid var(--accent);
  padding: 0.9em 1.4em;
  border-radius: 0 3px 3px 0;

  .note-mark {
    display: inline-block;
    color: var(--accent);
    margin-right: 0.8em;
    font-weight: 600;
  }
}

/* ── 前後篇 ── */
.neighbor-nav {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.2rem;
  margin-top: 3rem;
}

.neighbor {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  background: var(--card);
  border: var(--frame-border);
  border-radius: var(--card-radius);
  padding: 1rem 1.3rem;
  transition: transform 0.25s ease, box-shadow 0.25s ease;

  &.next {
    text-align: right;
  }

  &.placeholder {
    visibility: hidden;
  }

  &:hover:not(.placeholder) {
    transform: translateY(-2px);
    box-shadow: var(--shadow);

    .neighbor-title {
      color: var(--accent);
    }
  }

  .neighbor-label {
    font-family: var(--font-kai);
    font-size: 0.78rem;
    letter-spacing: 0.2em;
    color: var(--ink-faint);
  }

  .neighbor-title {
    font-family: var(--font-kai);
    font-size: 1.02rem;
    letter-spacing: 0.1em;
    color: var(--ink);
    transition: color 0.25s ease;
  }
}

/* ── 無此篇 ── */
.missing {
  min-height: 60vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.2rem;

  .missing-char {
    margin: 0;
    font-family: var(--font-kai);
    font-size: 5rem;
    color: var(--ink-faint);
    opacity: 0.4;
  }

  .missing-text {
    margin: 0;
    font-family: var(--font-kai);
    letter-spacing: 0.25em;
    color: var(--ink-soft);
  }
}

@media (max-width: 640px) {
  .neighbor-nav {
    grid-template-columns: 1fr;
  }

  .neighbor.next {
    text-align: left;
  }
}
</style>
