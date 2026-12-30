import { onUnmounted, ref, shallowRef } from 'vue'

type Response<T> = { type: 'get-variables' | 'get-styles' } & ({ data: T } | { error: string })

export const usePluginRequest = <T>(type: Response<T>['type'], onSuccess: (data: T) => void) => {
  const state = shallowRef<T | null>(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  const fetch = () => {
    if (window.parent === window) {
      error.value = 'Откройте плагин в Figma для экспорта.'
      return
    }

    state.value = null
    error.value = null
    isLoading.value = true
    window.parent.postMessage({ pluginMessage: type }, '*')
  }

  const onMessage = (event: MessageEvent<{ pluginMessage?: Response<T> }>) => {
    const message = event.data?.pluginMessage
    if (!isLoading.value || message?.type !== type) return

    isLoading.value = false
    if ('error' in message) {
      error.value = message.error
      return
    }

    state.value = message.data
    onSuccess(message.data)
  }

  window.addEventListener('message', onMessage)
  onUnmounted(() => window.removeEventListener('message', onMessage))

  return { state, isLoading, error, fetch }
}
