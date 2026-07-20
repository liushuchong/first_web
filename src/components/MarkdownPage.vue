<script setup>
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'
import { renderMarkdown, extractToc } from '../lib/markdown'

const props = defineProps({
  raw: { type: String, required: true }
})

const html = computed(() => renderMarkdown(props.raw))
const toc = computed(() => extractToc(html.value))

const activeId = ref('')
let observer = null

function scrollTo(id) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

onMounted(async () => {
  await nextTick()
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) activeId.value = e.target.id
      })
    },
    { rootMargin: '0px 0px -68% 0px', threshold: 0 }
  )
  toc.value.forEach((t) => {
    const el = document.getElementById(t.id)
    if (el) observer.observe(el)
  })
})

onUnmounted(() => {
  if (observer) observer.disconnect()
})
</script>

<template>
  <div class="mx-auto max-w-6xl px-4 sm:px-6 py-8">
    <div class="lg:flex lg:gap-10">
      <article class="min-w-0 flex-1">
        <!-- 移动端目录 -->
        <details class="lg:hidden mb-6 bg-white border border-ink-100 rounded-xl p-4 shadow-card">
          <summary class="cursor-pointer font-semibold text-ink-800 flex items-center gap-2">
            <svg class="w-5 h-5 text-brand-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
            本页目录
          </summary>
          <ul class="mt-3 space-y-1 text-sm">
            <li v-for="t in toc" :key="t.id">
              <a
                :href="'#' + t.id"
                @click.prevent="scrollTo(t.id)"
                :class="[
                  'block rounded px-2 py-1',
                  t.level === 3 ? 'pl-6 text-ink-500' : 'text-ink-700 font-medium',
                  activeId === t.id ? '!text-brand-700 bg-brand-50' : 'hover:bg-ink-50'
                ]"
                >{{ t.text }}</a
              >
            </li>
          </ul>
        </details>

        <div class="prose-content bg-white border border-ink-100 rounded-2xl shadow-card px-5 sm:px-10 py-8 sm:py-10" v-html="html"></div>
      </article>

      <!-- 桌面端 TOC -->
      <aside class="hidden lg:block w-64 shrink-0">
        <div class="sticky top-24">
          <p class="text-xs font-semibold uppercase tracking-wide text-ink-400 mb-3">本页目录</p>
          <nav aria-label="目录">
            <ul class="space-y-0.5 text-sm border-l border-ink-200">
              <li v-for="t in toc" :key="t.id">
                <a
                  :href="'#' + t.id"
                  @click.prevent="scrollTo(t.id)"
                  :class="[
                    'block border-l-2 -ml-px py-1 transition-colors',
                    t.level === 3 ? 'pl-6 text-ink-500' : 'pl-4 text-ink-700 font-medium',
                    activeId === t.id
                      ? '!border-brand-500 !text-brand-700 bg-brand-50/60'
                      : 'border-transparent hover:border-ink-300 hover:text-ink-900'
                  ]"
                  >{{ t.text }}</a
                >
              </li>
            </ul>
          </nav>
        </div>
      </aside>
    </div>
  </div>
</template>
