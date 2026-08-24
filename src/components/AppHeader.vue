<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useSettingsStore } from '@/stores/settings'
import { useT } from '@/composables/useT'
import type { LayoutMode, ScriptVariant, ThemeId } from '@/data/types'

const settings = useSettingsStore()
const st = useT()
const route = useRoute()

const themeOptions: { id: ThemeId; label: string }[] = [
  { id: 'danqing', label: '丹青' },
  { id: 'ink', label: '水墨' },
  { id: 'gongbi', label: '工筆' },
  { id: 'thread', label: '線裝' },
]

const scriptOptions: { id: ScriptVariant; label: string }[] = [
  { id: 'trad', label: '繁' },
  { id: 'simp', label: '簡' },
]

const layoutOptions: { id: LayoutMode; label: string }[] = [
  { id: 'vertical', label: '豎排' },
  { id: 'horizontal', label: '橫排' },
]

const fontOptions: { value: number; label: string }[] = [
  { value: 1, label: '小' },
  { value: 1.5, label: '中' },
  { value: 2, label: '大' },
]

const navItems = computed(() => [
  { to: '/', label: st('卷首') },
  { to: '/poems', label: st('總目') },
  { to: '/about', label: st('關於') },
])

function isActive(to: string): boolean {
  if (to === '/') return route.path === '/'
  return route.path.startsWith(to)
}
</script>

<template>
  <header class="app-header">
    <div class="container header-inner">
      <RouterLink to="/" class="brand">
        <span class="seal brand-seal">石</span>
        <span class="brand-name">{{ st('紅樓夢詩詞') }}</span>
      </RouterLink>

      <nav class="nav">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="nav-link"
          :class="{ active: isActive(item.to) }"
        >
          {{ item.label }}
        </RouterLink>
      </nav>

      <div class="switchers">
        <div class="seg" role="group" :aria-label="st('主題')">
          <button
            v-for="opt in themeOptions"
            :key="opt.id"
            type="button"
            class="seg-btn"
            :class="{ on: settings.theme === opt.id }"
            @click="settings.theme = opt.id"
          >
            {{ st(opt.label) }}
          </button>
        </div>

        <div class="seg" role="group" :aria-label="st('字體')">
          <button
            v-for="opt in scriptOptions"
            :key="opt.id"
            type="button"
            class="seg-btn"
            :class="{ on: settings.script === opt.id }"
            @click="settings.script = opt.id"
          >
            {{ opt.label }}
          </button>
        </div>

        <div class="seg" role="group" :aria-label="st('排版')">
          <button
            v-for="opt in layoutOptions"
            :key="opt.id"
            type="button"
            class="seg-btn"
            :class="{ on: settings.layout === opt.id }"
            @click="settings.layout = opt.id"
          >
            {{ st(opt.label) }}
          </button>
        </div>

        <div class="seg" role="group" :aria-label="st('字號')">
          <button
            v-for="opt in fontOptions"
            :key="opt.value"
            type="button"
            class="seg-btn"
            :class="{ on: settings.fontScale === opt.value }"
            @click="settings.fontScale = opt.value"
          >
            {{ st(opt.label) }}
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped lang="scss">
.app-header {
  // position: sticky;
  top: 0;
  z-index: 50;
  background: color-mix(in srgb, var(--bg) 88%, transparent);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--line);
}

.header-inner {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding-block: 0.65rem;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;

  .brand-seal {
    width: 2rem;
    height: 2rem;
    font-size: 1.15rem;
  }

  .brand-name {
    font-family: var(--font-kai);
    font-size: 1.2rem;
    letter-spacing: 0.22em;
    color: var(--ink);
  }
}

.nav {
  display: flex;
  gap: 1.4rem;
  margin-left: auto;
}

.nav-link {
  font-family: var(--font-kai);
  font-size: 1rem;
  letter-spacing: 0.2em;
  color: var(--ink-soft);
  padding-block: 0.2rem;
  border-bottom: 2px solid transparent;
  transition: color 0.25s ease, border-color 0.25s ease;

  &:hover,
  &.active {
    color: var(--accent);
    border-bottom-color: var(--accent);
  }
}

.switchers {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0.5rem;
}

.seg {
  display: inline-flex;
  border: 1px solid var(--line-strong);
  border-radius: 3px;
  overflow: hidden;
}

.seg-btn {
  background: transparent;
  border: none;
  color: var(--ink-faint);
  font-family: var(--font-kai);
  font-size: 0.82rem;
  letter-spacing: 0.08em;
  padding: 0.28em 0.7em;
  transition: all 0.22s ease;

  & + & {
    border-inline-start: 1px solid var(--line);
  }

  &:hover {
    color: var(--ink);
  }

  &.on {
    background: var(--accent);
    color: var(--accent-ink);
  }
}

@media (max-width: 860px) {
  .header-inner {
    flex-wrap: wrap;
    gap: 0.6rem 1rem;
  }

  .nav {
    margin-left: 0;
    order: 3;
    width: 100%;
    justify-content: center;
    gap: 1.8rem;
  }

  .switchers {
    margin-left: auto;
  }
}
</style>
