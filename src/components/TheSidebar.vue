<script setup>
defineProps({
  nav: { type: Array, required: true }
})
const emit = defineEmits(['navigate'])

function onNavigate() {
  emit('navigate')
}
</script>

<template>
  <aside
    class="w-64 shrink-0 border-r border-ink-200 bg-white flex flex-col h-screen sticky top-0"
  >
    <!-- 品牌区 -->
    <div class="flex items-center gap-3 px-5 h-16 border-b border-ink-100">
      <div
        class="w-9 h-9 rounded-xl bg-brand-600 text-white grid place-items-center text-lg shadow-sm"
        aria-hidden="true"
      >
        🧠
      </div>
      <div class="leading-tight">
        <div class="font-semibold text-ink-900">AI 学习中心</div>
        <div class="text-xs text-ink-400">系统学 AI · 走向训练师</div>
      </div>
    </div>

    <!-- 导航 -->
    <nav class="flex-1 overflow-y-auto px-3 py-4" aria-label="主导航">
      <ul class="space-y-1">
        <li v-for="item in nav" :key="item.to">
          <RouterLink
            :to="item.to"
            class="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink-600 transition-colors hover:bg-ink-50 hover:text-ink-900 focus-visible:ring-2 focus-visible:ring-brand-500"
            active-class="!bg-brand-50 !text-brand-700"
            @click="onNavigate"
          >
            <svg
              class="w-5 h-5 shrink-0 opacity-80"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <template v-if="item.icon === 'home'">
                <path d="M3 10.5 12 3l9 7.5" />
                <path d="M5 9.5V21h14V9.5" />
                <path d="M9.5 21v-6h5v6" />
              </template>
              <template v-else-if="item.icon === 'guide'">
                <path d="M4 5a2 2 0 0 1 2-2h7v16H6a2 2 0 0 0-2 2z" />
                <path d="M13 3h5a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2h-5" />
                <path d="M8 7h5M8 10h5M8 13h3" />
              </template>
              <template v-else-if="item.icon === 'video'">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M10 9.5v5l4-2.5z" />
              </template>
              <template v-else-if="item.icon === 'mindmap'">
                <circle cx="12" cy="12" r="2.5" />
                <circle cx="5" cy="5" r="2" />
                <circle cx="19" cy="5" r="2" />
                <circle cx="5" cy="19" r="2" />
                <circle cx="19" cy="19" r="2" />
                <path d="M10.5 10.5 6.5 6.5M13.5 10.5l3.5-4M10.5 13.5 6.5 17.5M13.5 13.5l3.5 4" />
              </template>
              <template v-else-if="item.icon === 'glossary'">
                <path d="M4 5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v15H6a2 2 0 0 0-2 2z" />
                <path d="M8 3v16" />
                <path d="M11 8h6M11 12h6M11 16h4" />
              </template>
            </svg>
            <span class="truncate">{{ item.label }}</span>
          </RouterLink>
        </li>
      </ul>
    </nav>

    <!-- 底部提示 -->
    <div class="px-5 py-4 border-t border-ink-100">
      <p class="text-xs text-ink-400 leading-relaxed">
        资料更新于 2026-07-19 · 配合《AI 使用与 AI 训练师指南》食用更佳
      </p>
    </div>
  </aside>
</template>
