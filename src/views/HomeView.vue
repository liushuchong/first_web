<script setup>
import { RouterLink } from 'vue-router'

const entries = [
  {
    to: '/guide',
    icon: 'guide',
    title: '使用指南',
    desc: '6 条核心心法、5 个可直接抄的 Prompt 模板、岗位地图与 90 天路线。',
    tag: '系统入门'
  },
  {
    to: '/videos',
    icon: 'video',
    title: '学习视频',
    desc: '按指南模块对齐的 B 站课程清单，从提示词到 RAG 实战一站直达。',
    tag: '边看边练'
  },
  {
    to: '/mindmap',
    icon: 'mindmap',
    title: '动态思维导图',
    desc: '一图看懂 2026-07-19 AI 动态：具身智能与 AI Coding 双主线。',
    tag: '全局视野'
  },
  {
    to: '/glossary',
    icon: 'glossary',
    title: 'AI 名词解释',
    desc: '用费曼学习法把 20 个核心概念讲成人话：一句话、类比、图解、进阶。',
    tag: '查词速记'
  }
]

const quickStart = [
  '先精练 5 类 Prompt 模板（指南第二部分），让 AI 听你指挥',
  '跑通 1 次大模型 API 调用，做出第一个能演示的小 demo',
  '搭一个本地知识库（RAG），把它写进简历当作品集'
]
</script>

<template>
  <div class="mx-auto max-w-5xl px-4 sm:px-6 py-10 sm:py-14">
    <!-- Hero -->
    <section class="relative overflow-hidden rounded-3xl bg-white border border-ink-100 shadow-soft px-6 sm:px-10 py-10 sm:py-14">
      <div
        class="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-brand-100 blur-3xl opacity-60"
        aria-hidden="true"
      ></div>
      <div class="relative">
        <span class="inline-flex items-center gap-2 text-xs font-medium text-brand-700 bg-brand-50 px-3 py-1 rounded-full">
          🧠 AI 学习中心
        </span>
        <h2 class="mt-4 text-2xl sm:text-4xl font-bold text-ink-900 leading-tight">
          系统学 AI，<br class="sm:hidden" />从"会用"走到"吃这碗饭"
        </h2>
        <p class="mt-4 text-ink-500 max-w-2xl leading-relaxed">
          一份指南、一列视频、一张思维导图，三者打通。这里把零散资料整理成可循序渐进的学习路径，
          帮你建立 AI 使用能力，并逐步具备 AI 训练师 / AI 应用类岗位的竞争力。
        </p>
        <div class="mt-7 flex flex-wrap gap-3">
          <RouterLink
            to="/guide"
            class="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-700 transition-colors focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            从指南开始
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </RouterLink>
          <RouterLink
            to="/mindmap"
            class="inline-flex items-center gap-2 rounded-xl bg-white border border-ink-200 px-5 py-2.5 text-sm font-semibold text-ink-700 hover:bg-ink-50 transition-colors focus-visible:ring-2 focus-visible:ring-brand-500"
          >
            先看全局思维导图
          </RouterLink>
        </div>
      </div>
    </section>

    <!-- 入口卡片 -->
    <section class="mt-8 grid gap-4 sm:grid-cols-3">
      <RouterLink
        v-for="item in entries"
        :key="item.to"
        :to="item.to"
        class="group bg-white border border-ink-100 rounded-2xl p-5 shadow-card hover:shadow-soft hover:-translate-y-0.5 transition-all focus-visible:ring-2 focus-visible:ring-brand-500"
      >
        <div class="flex items-center justify-between">
          <div class="w-11 h-11 rounded-xl bg-brand-50 text-brand-600 grid place-items-center">
            <svg v-if="item.icon === 'guide'" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h7v16H6a2 2 0 0 0-2 2z" /><path d="M13 3h5a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2h-5" /><path d="M8 7h5M8 10h5M8 13h3" /></svg>
            <svg v-else-if="item.icon === 'video'" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M10 9.5v5l4-2.5z" /></svg>
            <svg v-else-if="item.icon === 'glossary'" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v15H6a2 2 0 0 0-2 2z" /><path d="M8 3v16" /><path d="M11 8h6M11 12h6M11 16h4" /></svg>
            <svg v-else class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2.5" /><circle cx="5" cy="5" r="2" /><circle cx="19" cy="5" r="2" /><circle cx="5" cy="19" r="2" /><circle cx="19" cy="19" r="2" /><path d="M10.5 10.5 6.5 6.5M13.5 10.5l3.5-4M10.5 13.5 6.5 17.5M13.5 13.5l3.5 4" /></svg>
          </div>
          <span class="text-xs text-ink-400 bg-ink-50 px-2 py-1 rounded-full">{{ item.tag }}</span>
        </div>
        <h3 class="mt-4 font-semibold text-ink-900">{{ item.title }}</h3>
        <p class="mt-1.5 text-sm text-ink-500 leading-relaxed">{{ item.desc }}</p>
        <span class="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-600 group-hover:gap-2 transition-all">
          进入
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </span>
      </RouterLink>
    </section>

    <!-- 快速开始 -->
    <section class="mt-8 bg-white border border-ink-100 rounded-2xl p-6 shadow-card">
      <h3 class="font-semibold text-ink-900 flex items-center gap-2">
        <span class="text-brand-600">⚡</span> 明天就能动起来的 3 件事
      </h3>
      <ol class="mt-4 space-y-3">
        <li
          v-for="(t, i) in quickStart"
          :key="i"
          class="flex gap-3 items-start"
        >
          <span class="shrink-0 w-6 h-6 rounded-full bg-brand-600 text-white text-xs font-semibold grid place-items-center">{{ i + 1 }}</span>
          <span class="text-sm text-ink-600 leading-relaxed">{{ t }}</span>
        </li>
      </ol>
    </section>
  </div>
</template>
