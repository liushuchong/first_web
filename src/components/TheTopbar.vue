<script setup>
defineProps({
  title: { type: String, default: '' },
  progress: { type: Number, default: 0 }
})
const emit = defineEmits(['toggle'])
</script>

<template>
  <header class="sticky top-0 z-20 bg-white/85 backdrop-blur border-b border-ink-100">
    <!-- 阅读进度条 -->
    <div
      class="h-0.5 bg-brand-500 origin-left transition-[width] duration-150 ease-out"
      :style="{ width: progress * 100 + '%' }"
      role="progressbar"
      :aria-valuenow="Math.round(progress * 100)"
      aria-valuemin="0"
      aria-valuemax="100"
      aria-label="阅读进度"
    ></div>

    <div class="h-16 px-4 sm:px-6 flex items-center gap-3">
      <!-- 移动端汉堡 -->
      <button
        type="button"
        class="lg:hidden -ml-1 inline-flex items-center justify-center w-10 h-10 rounded-lg text-ink-600 hover:bg-ink-50 focus-visible:ring-2 focus-visible:ring-brand-500"
        aria-label="打开导航菜单"
        @click="emit('toggle')"
      >
        <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>

      <h1 class="text-base sm:text-lg font-semibold text-ink-900 truncate">
        {{ title }}
      </h1>

      <div class="ml-auto hidden sm:flex items-center gap-2 text-xs text-ink-400">
        <span class="inline-flex items-center gap-1.5">
          <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
          资料已就绪
        </span>
      </div>
    </div>
  </header>
</template>
