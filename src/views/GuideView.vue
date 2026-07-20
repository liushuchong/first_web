<script setup>
import guideRaw from '../content/guide.md?raw'
import MarkdownPage from '../components/MarkdownPage.vue'
</script>

<template>
  <MarkdownPage :raw="guideRaw" />
</template>
