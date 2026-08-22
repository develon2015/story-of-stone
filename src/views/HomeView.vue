<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { allPoems, getPoemById } from '@/data/poems'
import { useT } from '@/composables/useT'
import { useSettingsStore } from '@/stores/settings'
import PoemCard from '@/components/PoemCard.vue'

const st = useT()
const settings = useSettingsStore()

const featuredIds = [
  'zanghua-yin',
  'furong-nver-lei',
  'tipa-sanjue',
  'qiuchuang-fengyuxi',
  'liuxu-tangduoling',
  'guihua-ci-baoyu',
]

const featured = computed(
  () => featuredIds.map((id) => getPoemById(id)).filter((p): p is NonNullable<typeof p> => !!p),
)

const epigraph = ref(['滿紙荒唐言，一把辛酸淚！', '都云作者癡，誰解其中味？'])
</script>

<template>
  <div class="home">
    <!-- 卷首 · 沉浸式大題 -->
    <section class="hero" :style="{ '--scale': settings.fontScale }">
      <div class="hero-wash" aria-hidden="true"></div>
      <span class="hero-bg-char" aria-hidden="true">夢</span>

      <div class="hero-main">
        <div class="hero-title-block">
          <h1 class="hero-title">{{ st('紅樓夢') }}</h1>
          <p class="hero-subtitle">{{ st('詩詞鑑賞') }}</p>
        </div>

        <div class="hero-epigraph" lang="zh-Hant">
          <p v-for="(line, i) in epigraph" :key="i">{{ st(line) }}</p>
          <p class="epigraph-author">── {{ st('曹雪芹 · 自題一絕') }}</p>
        </div>
      </div>

      <div class="hero-stats">
        <span>{{ st('前八十回') }}</span>
        <i></i>
        <span>{{ st(`${allPoems.length} 篇韻文`) }}</span>
        <i></i>
        <span>{{ st('詩 · 詞 · 曲 · 賦 · 誄 · 聯') }}</span>
      </div>
    </section>

    <!-- 名篇擷英 -->
    <section class="featured container">
      <header class="section-head">
        <h2 class="section-title">{{ st('名篇擷英') }}</h2>
        <RouterLink to="/poems" class="section-more">{{ st('檢閱全部 →') }}</RouterLink>
      </header>

      <div class="card-grid">
        <PoemCard v-for="poem in featured" :key="poem.id" :poem="poem" />
      </div>
    </section>

    <!-- 尾聲 -->
    <section class="coda">
      <p class="coda-line">{{ st('假作真時真亦假，無為有處有還無') }}</p>
      <RouterLink to="/poems" class="btn-ghost coda-btn">{{ st('入卷 · 檢閱總目') }}</RouterLink>
    </section>
  </div>
</template>

<style scoped lang="scss">
/* ── 卷首 ── */
.hero {
  position: relative;
  overflow: hidden;
  padding: clamp(4rem, 10vh, 7rem) 1.5rem 3.2rem;
  background: var(--bg) var(--hero-wash);

  .hero-wash {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }

  .hero-bg-char {
    position: absolute;
    right: -0.08em;
    bottom: -0.32em;
    font-family: var(--font-kai);
    font-size: clamp(16rem, 38vw, 30rem);
    line-height: 1;
    color: var(--ink);
    opacity: 0.045;
    pointer-events: none;
    user-select: none;
  }
}

.hero-main {
  position: relative;
  display: flex;
  justify-content: center;
  gap: clamp(2.5rem, 8vw, 7rem);
  align-items: stretch;
}

.hero-title-block {
  writing-mode: vertical-rl;
  text-orientation: upright;
  display: flex;
  gap: 1.6rem;
  padding: 1.2rem 0;
}

.hero-title {
  margin: 0;
  font-family: var(--font-kai);
  font-weight: 600;
  font-size: calc(clamp(3.4rem, 9vw, 5.6rem) * var(--scale, 1));
  letter-spacing: 0.18em;
  line-height: 1.25;
  color: var(--ink);
}

.hero-subtitle {
  margin: 0;
  font-family: var(--font-kai);
  font-size: calc(clamp(1.3rem, 3vw, 1.9rem) * var(--scale, 1));
  letter-spacing: 0.5em;
  color: var(--ink-soft);
  padding-top: 0.8em;
}

.hero-epigraph {
  writing-mode: vertical-rl;
  text-orientation: upright;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  gap: 0.2em;
  padding: 1.6rem 0 0;
  font-family: var(--font-kai);
  font-size: calc(1.05rem * var(--scale, 1));
  letter-spacing: 0.3em;
  line-height: 2;
  color: var(--ink-soft);

  .epigraph-author {
    padding-inline-start: 2.5em;
    font-size: 0.78em;
    letter-spacing: 0.2em;
    color: var(--ink-faint);
  }
}

.hero-stats {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 1.1rem;
  margin-top: 3.2rem;
  font-family: var(--font-kai);
  font-size: 0.92rem;
  letter-spacing: 0.28em;
  color: var(--ink-faint);

  i {
    width: 3.5em;
    height: 1px;
    background: var(--line-strong);
  }
}

/* ── 名篇擷英 ── */
.featured {
  padding-block: 4rem 3rem;
}

.section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 1.8rem;
}

.section-title {
  margin: 0;
  font-family: var(--font-kai);
  font-size: 1.6rem;
  letter-spacing: 0.3em;
  color: var(--ink);

  &::before {
    content: '';
    display: inline-block;
    width: 0.55em;
    height: 0.55em;
    margin-right: 0.6em;
    background: var(--accent);
    opacity: 0.85;
    transform: rotate(45deg) translateY(-0.08em);
  }
}

.section-more {
  font-family: var(--font-kai);
  font-size: 0.9rem;
  letter-spacing: 0.15em;
  color: var(--ink-faint);
  transition: color 0.25s ease;

  &:hover {
    color: var(--accent);
  }
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.3rem;
}

/* ── 尾聲 ── */
.coda {
  text-align: center;
  padding: 4.5rem 1.5rem 5.5rem;
  border-top: 1px solid var(--line);

  .coda-line {
    margin: 0 0 2.2rem;
    font-family: var(--font-kai);
    font-size: 1.15rem;
    letter-spacing: 0.35em;
    color: var(--ink-faint);
  }

  .coda-btn {
    font-size: 1rem;
    letter-spacing: 0.3em;
  }
}

@media (max-width: 640px) {
  .hero-main {
    flex-direction: row-reverse;
    gap: 2rem;
  }

  .hero-epigraph {
    display: none;
  }
}
</style>
