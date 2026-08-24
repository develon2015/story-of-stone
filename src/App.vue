<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import AppHeader from '@/components/AppHeader.vue'
import { useT } from '@/composables/useT'
import { Analytics } from '@vercel/analytics/vue'

const st = useT()
</script>

<template>
  <Analytics />
  <div class="app-shell">
    <AppHeader />

    <RouterView v-slot="{ Component }">
      <Transition name="fade" mode="out-in">
        <component :is="Component" :key="$route.path" />
      </Transition>
    </RouterView>

    <footer class="app-footer">
      <RouterLink to="/" class="seal foot-seal">石</RouterLink>
      <p class="foot-line">
        {{ st('字字看來皆是血 · 十年辛苦不尋常') }}
      </p>
    </footer>
  </div>
</template>

<style scoped lang="scss">
.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-footer {
  margin-top: auto;
  text-align: center;
  padding: 2.4rem 1rem 2.8rem;
  border-top: 1px solid var(--line);

  .foot-seal {
    width: 1.9rem;
    height: 1.9rem;
    font-size: 1rem;
  }

  .foot-line {
    margin: 0.9rem 0 0;
    font-family: var(--font-kai);
    font-size: 0.82rem;
    letter-spacing: 0.3em;
    color: var(--ink-faint);
  }
}
</style>
