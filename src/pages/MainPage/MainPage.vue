<script setup lang="ts">
import { downloadJson, EPages, Loader, useGetStyles, useGetVariables } from '@/shared'
import { computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const exportFilename = (name: string) =>
  `${name}-${new Date().toISOString().replace(/:/g, '-')}.json`

const variables = useGetVariables((data) => downloadJson(data, exportFilename('variables')))
const styles = useGetStyles((data) => downloadJson(data, exportFilename('styles')))
const isLoading = computed(() => variables.isLoading.value || styles.isLoading.value)
</script>

<template>
  <div class="MainPage">
    <div class="MainPage__Header">
      Основная страница
      <button @click="router.push(EPages.SETTINGS_PAGE)">настройки</button>
    </div>

    <Loader :displayed="isLoading" />

    <template v-if="!isLoading">
      <div class="Button">
        <button @click="variables.fetch">Скачать JSON переменных</button>
        <p v-if="variables.error.value">{{ variables.error.value }}</p>
      </div>

      <div class="Button">
        <button @click="styles.fetch">Скачать JSON стилей</button>
        <p v-if="styles.error.value">{{ styles.error.value }}</p>
      </div>
    </template>
  </div>
</template>

<style scoped>
.MainPage {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 300px;
}

.MainPage__Header {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  align-items: center;
}

.Button {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.Button p {
  margin: 0;
}
</style>
