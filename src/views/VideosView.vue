<script setup>
import videosRaw from '../content/videos.md?raw'
import MarkdownPage from '../components/MarkdownPage.vue'
</script>

<template>
  <MarkdownPage :raw="videosRaw" />
</template>
