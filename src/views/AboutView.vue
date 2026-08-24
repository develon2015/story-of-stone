<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { allPoems } from '@/data/poems'
import { useT } from '@/composables/useT'
import { useSettingsStore } from '@/stores/settings'

const st = useT()
const settings = useSettingsStore()
</script>

<template>
  <div class="about container">
    <header class="about-head">
      <h1 class="about-title">{{ st('關於本鑑') }}</h1>
      <p class="about-sub">{{ st('石上偈曰 · 一段陳跡') }}</p>
    </header>

    <section class="about-body">
      <p>
        {{
          st(
            '本鑑輯錄《紅樓夢》前八十回之全部韻文，凡詩、詞、曲、賦、誄、偈、聯、謎、酒令諸體，共計',
          )
        }}{{ allPoems.length }}{{ st('篇。') }}
      </p>
      <p>
        {{ st('正文以繁體錄入為本，可一鍵轉換簡體；排版仿古籍，豎排右起，亦可橫排。') }}
      </p>
      <p>
        {{ st('今提供四卷裝幀，可隨意更替：') }}
      </p>
      <ul class="themes">
        <li @click="settings.theme = 'danqing'">{{ st('丹青古豔 —— 赭石鋪底，青綠疊峰，金碧輝映') }}</li>
        <li @click="settings.theme = 'ink'">{{ st('水墨留白 —— 宣紙素白，濃墨朱砂，疏朗極簡') }}</li>
        <li @click="settings.theme = 'gongbi'">{{ st('工筆重彩 —— 絳底泥金，織錦暗紋，夜宴華彩') }}</li>
        <li @click="settings.theme = 'thread'">{{ st('古籍線裝 —— 舊紙黃卷，青墨雙欄，紙纖紋理') }}</li>
      </ul>
      <p>
        {{
          st(
            '脂批有云：「事則實事，然亦敘得有間架、有曲折、有順逆、有映帶。」詩詞之於本書，正其間架曲折所在。願覽者於字裏行間，得窺大觀園中人物之性情命運。',
          )
        }}
      </p>
    </section>

    <footer class="about-foot">
      <RouterLink to="/poems" class="btn-ghost">{{ st('檢閱總目') }}</RouterLink>
    </footer>
  </div>
</template>

<style scoped lang="scss">
.about {
  padding-block: 3.2rem 4.5rem;
  min-height: 70vh;
}

.about-head {
  text-align: center;
  margin-bottom: 2.6rem;
}

.about-title {
  margin: 0;
  font-family: var(--font-kai);
  font-size: 2rem;
  letter-spacing: 0.5em;
  text-indent: 0.5em;
  color: var(--ink);
}

.about-sub {
  margin: 0.5rem 0 0;
  font-family: var(--font-kai);
  font-size: 0.9rem;
  letter-spacing: 0.2em;
  color: var(--ink-faint);
}

.about-body {
  max-width: 40rem;
  margin-inline: auto;
  font-family: var(--font-kai);
  font-size: 1.02rem;
  line-height: 2.2;
  letter-spacing: 0.08em;
  color: var(--ink-soft);
  text-align: justify;

  p {
    margin: 0 0 1.2em;
    text-indent: 2em;
  }
}

.themes {
  list-style: none;
  margin: 0 0 1.2em;
  padding: 0;

  li {
    padding: 0.45em 1.2em;
    border: 1px dashed var(--line-strong);
    border-radius: 3px;
    margin-bottom: 0.6em;
    cursor: pointer;
    text-indent: 0;
    transition: all 0.25s ease;

    &:hover {
      border-color: var(--accent);
      color: var(--accent);
      border-style: solid;
    }
  }
}

.about-foot {
  text-align: center;
  margin-top: 3rem;
}
</style>
