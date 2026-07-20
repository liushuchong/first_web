<script setup>
import { ref, onMounted } from 'vue'
import { mindmapDefinition, mindmapLegend, mindmapNote } from '../content/mindmap'

const svg = ref('')
const status = ref('loading') // loading | ready | error
const errorMsg = ref('')

onMounted(async () => {
  try {
    const mermaid = (await import('mermaid')).default
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'strict',
      theme: 'base',
      themeVariables: {
        fontFamily: '"PingFang SC","Microsoft YaHei",sans-serif',
        fontSize: '15px',
        primaryColor: '#eef2ff',
        primaryTextColor: '#1e293b',
        primaryBorderColor: '#a5b4fc',
        lineColor: '#94a3b8',
        secondaryColor: '#f1f5f9',
        tertiaryColor: '#ffffff'
      }
    })
    const { svg: rendered } = await mermaid.render('ai-mindmap', mindmapDefinition)
    svg.value = rendered
    status.value = 'ready'
  } catch (e) {
    status.value = 'error'
    errorMsg.value = e?.message || String(e)
  }
})
</script>

<template>
  <div class="mx-auto max-w-5xl px-4 sm:px-6 py-8">
    <!-- 标题与图例 -->
    <section class="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
      <div>
        <h2 class="text-xl sm:text-2xl font-bold text-ink-900">AI 领域动态 · 思维导图</h2>
        <p class="mt-1 text-sm text-ink-500">2026-07-19 · 聚焦具身智能与 AI Coding 双主线</p>
      </div>
      <div class="flex flex-wrap gap-3 text-xs text-ink-600">
        <span v-for="(l, i) in mindmapLegend" :key="i" class="inline-flex items-center gap-1.5 bg-white border border-ink-100 rounded-full px-3 py-1.5">
          <i class="w-3 h-3 rounded-full inline-block" :style="{ background: l.color }"></i>
          {{ l.label }}
        </span>
      </div>
    </section>

    <!-- 画布 -->
    <div class="bg-white border border-ink-100 rounded-2xl shadow-card overflow-hidden">
      <div class="relative min-h-[420px]">
        <!-- 加载态 -->
        <div v-if="status === 'loading'" class="absolute inset-0 grid place-items-center text-ink-400 text-sm">
          <span class="inline-flex items-center gap-2">
            <svg class="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a9 9 0 1 0 9 9" stroke-linecap="round" /></svg>
            正在生成思维导图…
          </span>
        </div>
        <!-- 错误态 -->
        <div v-else-if="status === 'error'" class="absolute inset-0 grid place-items-center text-center px-6">
          <div class="text-ink-500">
            <p class="font-medium text-ink-700">思维导图渲染失败</p>
            <p class="mt-1 text-sm text-ink-400 break-all">{{ errorMsg }}</p>
          </div>
        </div>
        <!-- SVG 容器 -->
        <div
          v-show="status === 'ready'"
          class="p-4 sm:p-8 overflow-auto"
          v-html="svg"
        ></div>
      </div>
    </div>

    <!-- 说明 -->
    <div class="mt-6 bg-white border border-ink-100 rounded-2xl p-6 shadow-card">
      <p class="text-sm text-ink-600 leading-relaxed whitespace-pre-line">{{ mindmapNote }}</p>
    </div>
  </div>
</template>
