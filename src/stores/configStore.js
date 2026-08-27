import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

// 날씨 단위(섭씨/화씨) 설정을 앱 전역에서 공유하는 store
export const useConfigStore = defineStore('config', () => {
  // 현재 선택된 온도 단위 ('celsius' 또는 'fahrenheit')
  const unit = ref('celsius')

  // 현재 단위에 맞는 기호(℃ 또는 ℉)
  const unitSymbol = computed(() => (unit.value === 'celsius' ? '℃' : '℉'))

  // 섭씨/화씨 단위를 서로 전환
  function toggleUnit() {
    unit.value = unit.value === 'celsius' ? 'fahrenheit' : 'celsius'
  }

  return { unit, unitSymbol, toggleUnit }
})
