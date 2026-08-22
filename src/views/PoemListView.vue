<script setup lang="ts">
import { computed, ref } from 'vue'
import { allPoems, groupByChapter } from '@/data/poems'
import { useT } from '@/composables/useT'
import { useSettingsStore } from '@/stores/settings'
import PoemCard from '@/components/PoemCard.vue'

const st = useT()
const settings = useSettingsStore()

const keyword = ref('')

const chapters = groupByChapter()

const normalized = (s: string) => s.toLowerCase().replace(/\s+/g, '')

/** 搜索命中：題名、作者、回目、詩行 */
const results = computed(() => {
  const kw = normalized(keyword.value.trim())
  if (!kw) return null
  return allPoems.filter((p) => {
    const hay = normalized(
      [p.title, p.author ?? '', p.chapterTitle, ...p.lines].join(' '),
    )
    // 繁體關鍵詞亦可比對簡體數據（數據為繁體，此處直接比對即可）
    return hay.includes(kw)
  })
})

const totalLabel = computed(() => st(`凡 ${allPoems.length} 篇`))
</script>

<template>
  <div class="poem-list container">
    <header class="list-head">
      <h1 class="list-title">{{ st('總目') }}</h1>
      <p class="list-sub">{{ totalLabel }} · {{ st('依回目次第編排') }}</p>

      <div class="search-box">
        <input
          v-model="keyword"
          type="search"
          class="search-input"
          :placeholder="st('檢索篇名、作者或詩句……')"
          :aria-label="st('檢索')"
        />
      </div>
    </header>

    <!-- 檢索結果 -->
    <section v-if="results" class="search-results">
      <p class="result-count">
        {{
          results.length
            ? st(`檢得 ${results.length} 篇`)
            : st('未檢得篇目，請更換關鍵詞')
        }}
      </p>
      <div class="card-grid">
        <PoemCard v-for="poem in results" :key="poem.id" :poem="poem" />
      </div>
    </section>

    <!-- 依回分列 -->
    <section v-else class="chapters">
      <div v-for="group in chapters" :key="group.chapter" class="chapter-block">
        <header class="chapter-head">
          <span class="seal chapter-seal">{{ st(`第${group.chapter}回`) }}</span>
          <h2 class="chapter-title">{{ st(group.poems[0]!.chapterTitle) }}</h2>
        </header>
        <div class="card-grid">
          <PoemCard v-for="poem in group.poems" :key="poem.id" :poem="poem" />
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped lang="scss">
.poem-list {
  padding-block: 3rem 4.5rem;
  min-height: 70vh;
}

.list-head {
  text-align: center;
  margin-bottom: 2.6rem;
}

.list-title {
  margin: 0;
  font-family: var(--font-kai);
  font-size: 2rem;
  letter-spacing: 0.5em;
  text-indent: 0.5em; // 視覺居中補償
  color: var(--ink);
}

.list-sub {
  margin: 0.5rem 0 0;
  font-family: var(--font-kai);
  font-size: 0.9rem;
  letter-spacing: 0.2em;
  color: var(--ink-faint);
}

.search-box {
  max-width: 30rem;
  margin: 1.8rem auto 0;
}

.search-input {
  width: 100%;
  background: var(--card);
  border: 1px solid var(--line-strong);
  border-radius: 3px;
  padding: 0.65em 1.1em;
  font-family: var(--font-kai);
  font-size: 0.95rem;
  letter-spacing: 0.08em;
  color: var(--ink);
  outline: none;
  transition: border-color 0.25s ease, box-shadow 0.25s ease;

  &::placeholder {
    color: var(--ink-faint);
  }

  &:focus {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 12%, transparent);
  }
}

.result-count {
  margin: 0 0 1.4rem;
  font-family: var(--font-kai);
  font-size: 0.95rem;
  letter-spacing: 0.15em;
  color: var(--ink-soft);
}

.chapter-block {
  margin-bottom: 3rem;
}

.chapter-head {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  margin-bottom: 1.3rem;
  border-bottom: 1px solid var(--line);
  padding-bottom: 0.8rem;
}

.chapter-seal {
  font-size: 0.82rem;
  letter-spacing: 0.1em;
  padding: 0.25em 0.7em;
  flex: none;
}

.chapter-title {
  margin: 0;
  font-family: var(--font-kai);
  font-size: 1.08rem;
  font-weight: 500;
  letter-spacing: 0.12em;
  color: var(--ink-soft);
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.3rem;
}
</style>
