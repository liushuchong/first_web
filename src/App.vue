<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import TheSidebar from './components/TheSidebar.vue'
import TheTopbar from './components/TheTopbar.vue'

const nav = [
  { to: '/', icon: 'home', label: '首页' },
  { to: '/guide', icon: 'guide', label: '使用指南' },
  { to: '/videos', icon: 'video', label: '学习视频' },
  { to: '/mindmap', icon: 'mindmap', label: '思维导图' },
  { to: '/glossary', icon: 'glossary', label: '名词解释' }
]

const route = useRoute()
const pageTitle = computed(() => route.meta.title || 'AI 学习中心')

const mobileOpen = ref(false)
const progress = ref(0)

function toggleDrawer() {
  mobileOpen.value = !mobileOpen.value
}
function closeDrawer() {
  mobileOpen.value = false
}
function onKey(e) {
  if (e.key === 'Escape') closeDrawer()
}

let ticking = false
function onScroll() {
  if (ticking) return
  ticking = true
  requestAnimationFrame(() => {
    const doc = document.documentElement
    const max = doc.scrollHeight - doc.clientHeight
    progress.value = max > 0 ? Math.min(1, doc.scrollTop / max) : 0
    ticking = false
  })
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
  onScroll()
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
})

// 路由切换时关闭移动端抽屉并回到顶部
watch(
  () => route.fullPath,
  () => closeDrawer()
)
</script>

<template>
  <div class="min-h-screen flex bg-ink-50">
    <!-- 桌面端固定侧边栏 -->
    <TheSidebar class="hidden lg:flex" :nav="nav" />

    <!-- 移动端抽屉 -->
    <Transition name="drawer">
      <TheSidebar
        v-if="mobileOpen"
        class="fixed inset-y-0 left-0 z-40 lg:hidden shadow-soft"
        :nav="nav"
        @navigate="closeDrawer"
      />
    </Transition>

    <!-- 遮罩 -->
    <Transition name="fade">
      <div
        v-if="mobileOpen"
        class="fixed inset-0 z-30 bg-ink-900/40 lg:hidden"
        aria-hidden="true"
        @click="closeDrawer"
      ></div>
    </Transition>

    <!-- 主区域 -->
    <div class="flex-1 min-w-0 flex flex-col">
      <TheTopbar :title="pageTitle" :progress="progress" @toggle="toggleDrawer" />

      <main class="flex-1">
        <RouterView v-slot="{ Component }">
          <Transition name="fade" mode="out-in">
            <component :is="Component" />
          </Transition>
        </RouterView>
      </main>

      <footer class="border-t border-ink-100 bg-white">
        <div
          class="mx-auto max-w-5xl px-4 sm:px-6 py-6 text-sm text-ink-400 flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between"
        >
          <p>AI 学习中心 · 整合指南 / 视频 / 思维导图，助力系统学 AI。</p>
          <p class="text-xs">内容来源：《AI 使用与 AI 训练师指南》与《AI 学习视频清单》</p>
        </div>
      </footer>
    </div>
  </div>
</template>
