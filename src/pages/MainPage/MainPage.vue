<script setup lang="ts">
import { EPages } from '@/shared'
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<template>
  <button @click="() => router.push(EPages.SETTINGS_PAGE)">настройки</button>
  Основная страница
</template>
