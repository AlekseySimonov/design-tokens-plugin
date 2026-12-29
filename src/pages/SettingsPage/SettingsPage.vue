<script lang="ts" setup>
import { useRouter } from 'vue-router'
import { EPages } from '@/shared'

const router = useRouter()
</script>

<template>
  <button @click="() => router.push(EPages.MAIN_PAGE)">Вернуться назад</button>
  Настройки
</template>
