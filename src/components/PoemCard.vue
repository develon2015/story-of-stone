<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useT } from '@/composables/useT'
import type { Poem } from '@/data/types'

const props = defineProps<{ poem: Poem }>()
const st = useT()

const preview = computed(() => {
  const first = props.poem.lines.find((l) => l.trim() !== '') ?? ''
  return st(first.length > 22 ? first.slice(0, 22) + '……' : first)
})
</script>

<template>
  <RouterLink :to="`/poem/${poem.id}`" class="poem-card">
    <div class="card-top">
      <span class="seal form-seal" :title="st('文體')">{{ st(poem.form.charAt(0)) }}</span>
      <div class="titles">
        <h3 class="title">{{ st(poem.title) }}</h3>
        <p class="meta">
          {{ st(`第${poem.chapter}回`) }}
          <span v-if="poem.author" class="dot">·</span>
          {{ poem.author ? st(poem.author) : '' }}
        </p>
      </div>
    </div>
    <p class="preview">{{ preview }}</p>
    <span class="form-tag">{{ st(poem.form) }}</span>
  </RouterLink>
</template>

<style scoped lang="scss">
.poem-card {
  position: relative;
  display: block;
  background: var(--card);
  border: var(--frame-border);
  border-radius: var(--card-radius);
  padding: 1.2rem 1.3rem 1.4rem;
  box-shadow: var(--shadow);
  transition: transform 0.28s ease, box-shadow 0.28s ease;

  &:hover {
    transform: translateY(-3px);
    box-shadow: var(--shadow-hover);

    .title {
      color: var(--accent);
    }
  }
}

.card-top {
  display: flex;
  align-items: flex-start;
  gap: 0.85rem;
}

.form-seal {
  flex: none;
  width: 2rem;
  height: 2rem;
  font-size: 1.05rem;
  margin-top: 0.15rem;
}

.titles {
  min-width: 0;
}

.title {
  margin: 0;
  font-family: var(--font-kai);
  font-size: 1.18rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--ink);
  transition: color 0.25s ease;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.meta {
  margin: 0.2rem 0 0;
  font-size: 0.84rem;
  color: var(--ink-faint);
  letter-spacing: 0.06em;

  .dot {
    margin-inline: 0.3em;
  }
}

.preview {
  margin: 0.8rem 0 0;
  font-family: var(--font-kai);
  font-size: 0.92rem;
  color: var(--ink-soft);
  letter-spacing: 0.1em;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.form-tag {
  position: absolute;
  right: 1.05rem;
  bottom: 0.95rem;
  font-size: 0.74rem;
  letter-spacing: 0.15em;
  color: var(--ink-faint);
  border: 1px solid var(--line);
  border-radius: 2px;
  padding: 0.1em 0.55em;
}
</style>
