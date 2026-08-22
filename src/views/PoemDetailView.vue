<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { getPoemById, neighborsOf } from '@/data/poems'
import { useT } from '@/composables/useT'
import { useSettingsStore } from '@/stores/settings'
import PoemBody from '@/components/PoemBody.vue'

const route = useRoute()
const st = useT()
const settings = useSettingsStore()

const poem = computed(() => getPoemById(String(route.params.id)))
const { prev, next } = computed(() => neighborsOf(String(route.params.id))).value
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

    <!-- 正文 -->
    <main class="reading-area" :class="{ vertical: settings.layout === 'vertical' }">
      <PoemBody :poem="poem" byline />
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
  font-size: calc(2.1rem * var(--scale, 1));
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
.reading-area {
  background: var(--card);
  border: var(--frame-border);
  border-radius: 4px;
  box-shadow: var(--shadow);
  padding: 2.2rem clamp(1.2rem, 4vw, 3rem);

  &.vertical {
    height: min(72vh, 780px);
    display: flex;
    justify-content: flex-end; // 豎排自右起讀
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
  border-radius: 4px;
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
