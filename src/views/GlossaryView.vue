<script setup>
import { ref, computed } from 'vue'
import { categories, terms } from '../content/glossary'
import TermCard from '../components/TermCard.vue'

const keyword = ref('')
const activeCat = ref('all') // 'all' 或 categories[].id

// 前端过滤：先按分类，再按关键词（命中 术语名/别名/一句话/标签）
const filtered = computed(() => {
  const kw = keyword.value.trim().toLowerCase()
  return terms.filter((t) => {
    if (activeCat.value !== 'all' && t.category !== activeCat.value) return false
    if (!kw) return true
    const hay = [t.term, ...(t.alias || []), t.oneLiner, ...(t.tags || [])]
      .join(' ')
      .toLowerCase()
    return hay.includes(kw)
  })
})

function resetFilters() {
  keyword.value = ''
  activeCat.value = 'all'
}

// 费曼学习法四步，用于顶部说明小卡
const feynmanSteps = [
  { n: '1', title: '选一个概念', desc: '挑出想搞懂的 AI 术语，越具体越好。' },
  { n: '2', title: '教给小孩', desc: '用自己的话、不堆术语，把它讲给小学生听。' },
  { n: '3', title: '发现盲区', desc: '哪里卡壳、只能糊弄，就回去查资料补上。' },
  { n: '4', title: '简化与类比', desc: '打比方、讲故事，直到一句话就能说清。' }
]
</script>

<template>
  <div class="mx-auto max-w-5xl px-4 sm:px-6 py-8">
    <!-- 标题区 -->
    <header class="mb-6">
      <h2 class="text-xl sm:text-2xl font-bold text-ink-900">AI 名词解释 · 费曼学习法</h2>
      <p class="mt-1 text-sm text-ink-500">
        每个概念用四层讲清：① 一句话 ② 生活类比 ③ 图解 ④ 进阶。点开卡片逐级展开，照着费曼法自己讲一遍，才是真懂。
      </p>
    </header>

    <!-- 费曼四步说明小卡 -->
    <section class="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      <div
        v-for="s in feynmanSteps"
        :key="s.n"
        class="rounded-2xl bg-white border border-ink-100 shadow-card p-4"
      >
        <div class="flex items-center gap-2">
          <span class="w-6 h-6 rounded-full bg-brand-600 text-white text-xs font-semibold grid place-items-center">{{ s.n }}</span>
          <span class="text-sm font-semibold text-ink-900">{{ s.title }}</span>
        </div>
        <p class="mt-2 text-xs leading-relaxed text-ink-500">{{ s.desc }}</p>
      </div>
    </section>

    <!-- 搜索 + 分类筛选（吸顶） -->
    <div
      class="sticky top-20 z-10 -mx-4 px-4 sm:-mx-6 sm:px-6 py-3 mb-2 bg-ink-50/85 backdrop-blur supports-[backdrop-filter]:bg-ink-50/70"
    >
      <div class="relative">
        <svg
          class="w-5 h-5 text-ink-400 absolute left-3 top-1/2 -translate-y-1/2"
          viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
          stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"
        ><circle cx="11" cy="11" r="7" /><path d="m20 20-3-3" /></svg>
        <input
          v-model="keyword"
          type="search"
          placeholder="搜索术语或关键词，如 Token、RAG、微调…"
          class="w-full rounded-xl border border-ink-200 bg-white pl-10 pr-4 py-2.5 text-sm text-ink-800 placeholder:text-ink-400 shadow-card focus:border-brand-400 focus-visible:ring-2 focus-visible:ring-brand-500"
        />
      </div>

      <div class="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          @click="activeCat = 'all'"
          :class="[
            'rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
            activeCat === 'all'
              ? 'bg-brand-600 text-white'
              : 'bg-white border border-ink-200 text-ink-600 hover:bg-ink-50'
          ]"
        >全部</button>
        <button
          v-for="c in categories"
          :key="c.id"
          type="button"
          @click="activeCat = c.id"
          :class="[
            'rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
            activeCat === c.id ? 'text-white' : 'bg-white border border-ink-200 text-ink-600 hover:bg-ink-50'
          ]"
          :style="activeCat === c.id ? { background: c.color } : null"
        >{{ c.label }}</button>
      </div>
    </div>

    <!-- 结果计数 -->
    <p class="mt-4 text-sm text-ink-400">共 {{ filtered.length }} 个术语</p>

    <!-- 卡片网格：2 列，items-start 避免展开后高度错位 -->
    <div class="mt-3 grid gap-4 md:grid-cols-2 items-start">
      <TermCard
        v-for="t in filtered"
        :key="t.id"
        :term="t"
        :category="categories.find((c) => c.id === t.category)"
      />
    </div>

    <!-- 空态 -->
    <div
      v-if="filtered.length === 0"
      class="mt-8 rounded-2xl border border-dashed border-ink-200 bg-white px-6 py-10 text-center"
    >
      <p class="text-sm text-ink-500">没有匹配的术语，换个关键词或</p>
      <button
        type="button"
        @click="resetFilters"
        class="mt-2 text-sm font-medium text-brand-600 hover:text-brand-700"
      >重置筛选</button>
    </div>
  </div>
</template>
