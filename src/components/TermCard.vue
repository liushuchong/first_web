<script setup>
import { ref, computed } from 'vue'
import { renderMarkdown } from '../lib/markdown'
import { getMermaid } from '../lib/mermaidLazy'

const props = defineProps({
  term: { type: Object, required: true },
  category: { type: Object, default: null }
})

// ④ 进阶说明：用现有 markdown-it 渲染（已 html:false，安全）
const advancedHtml = computed(() => renderMarkdown(props.term.advanced || ''))

// ③ 图解：懒渲染，仅在首次展开该层时触发
const svg = ref('')
const diagramStatus = ref('idle') // idle | loading | ready | error
const diagramDone = ref(false)

// 每次渲染用唯一 id，避免筛选后卡片重建时与 body 中残留的旧元素撞 id（mermaid 会报 already exists）
let renderSeq = 0

async function ensureDiagram() {
  if (!props.term.diagram || diagramDone.value) return
  diagramDone.value = true
  diagramStatus.value = 'loading'
  try {
    const mermaid = await getMermaid()
    const { svg: out } = await mermaid.render('m-' + props.term.id + '-' + ++renderSeq, props.term.diagram)
    svg.value = out
    diagramStatus.value = 'ready'
  } catch (e) {
    diagramStatus.value = 'error'
  }
}
</script>

<template>
  <!-- 外层卡片：group + open: 变体驱动 chevron 旋转 -->
  <details class="group bg-white border border-ink-100 rounded-2xl shadow-card overflow-hidden hover:shadow-soft hover:-translate-y-0.5 transition-all">
    <summary class="flex cursor-pointer items-start justify-between gap-3 px-5 py-4">
      <div class="min-w-0">
        <div class="flex items-center gap-2">
          <h3 class="font-semibold text-ink-900 truncate">{{ term.term }}</h3>
          <span
            v-if="category"
            class="shrink-0 rounded-full px-2 py-0.5 text-xs font-medium"
            :style="{ background: category.color + '1a', color: category.color }"
          >{{ category.label }}</span>
        </div>
        <p v-if="term.alias?.length" class="mt-0.5 text-xs text-ink-400">{{ term.alias.join(' · ') }}</p>
        <p class="mt-1.5 text-sm text-ink-500 line-clamp-2">{{ term.oneLiner }}</p>
      </div>
      <svg
        class="mt-1 w-5 h-5 shrink-0 text-ink-400 transition-transform group-open:rotate-180"
        viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
        stroke-linecap="round" stroke-linejoin="round"
        aria-hidden="true"
      ><path d="m6 9 6 6 6-6" /></svg>
    </summary>

    <!-- 内层四层：原生 details 逐级展开（费曼四步） -->
    <div class="space-y-2 border-t border-ink-100 px-5 py-4">
      <!-- ① 一句话讲清 -->
      <details class="rounded-lg bg-ink-50/60 px-3">
        <summary class="cursor-pointer py-2 text-sm font-medium text-ink-700">
          ① 一句话讲清 <span class="text-xs font-normal text-ink-400">· 费曼：用最简单的语言说清</span>
        </summary>
        <p class="pb-3 text-sm leading-relaxed text-ink-600 whitespace-pre-line">{{ term.oneLiner }}</p>
      </details>

      <!-- ② 生活类比 -->
      <details class="rounded-lg bg-ink-50/60 px-3">
        <summary class="cursor-pointer py-2 text-sm font-medium text-ink-700">
          ② 生活类比 <span class="text-xs font-normal text-ink-400">· 费曼：用比喻建立连接</span>
        </summary>
        <p class="pb-3 text-sm leading-relaxed text-ink-600 whitespace-pre-line">{{ term.analogy }}</p>
      </details>

      <!-- ③ 图解（懒渲染） -->
      <details class="rounded-lg bg-ink-50/60 px-3" @toggle="ensureDiagram">
        <summary class="cursor-pointer py-2 text-sm font-medium text-ink-700">
          ③ 图解 <span class="text-xs font-normal text-ink-400">· 建立直观</span>
        </summary>
        <div class="pb-3">
          <template v-if="term.diagram">
            <div v-if="diagramStatus === 'loading'" class="text-sm text-ink-400">图解生成中…</div>
            <div v-else-if="diagramStatus === 'error'" class="text-sm text-ink-400">图解渲染失败，请刷新重试</div>
            <div v-else class="overflow-auto" v-html="svg"></div>
          </template>
          <p v-else class="text-sm text-ink-400">（该术语暂无图解）</p>
        </div>
      </details>

      <!-- ④ 进阶说明（markdown 渲染，支持列表/代码/公式文本） -->
      <details class="rounded-lg bg-ink-50/60 px-3">
        <summary class="cursor-pointer py-2 text-sm font-medium text-ink-700">
          ④ 进阶说明 <span class="text-xs font-normal text-ink-400">· 回头补盲区</span>
        </summary>
        <div
          class="prose-content !max-w-none !p-0 !border-0 !shadow-none pb-3 text-sm"
          v-html="advancedHtml"
        ></div>
      </details>
    </div>
  </details>
</template>
