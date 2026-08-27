<script setup>
import { computed } from 'vue'
import { useConfigStore } from '../../stores/configStore'

// 온도 단위 설정을 담고 있는 전역 store
const configStore = useConfigStore()

// el-switch는 boolean 값으로 동작하므로, 화씨 여부를 get/set이 있는 computed로 연결한다
// 스위치를 켜고 끌 때마다 store의 toggleUnit()을 호출해 실제 단위를 바꾼다
const isFahrenheit = computed({
  get: () => configStore.unit === 'fahrenheit',
  set: () => {
    console.log('[UnitToggler] 단위변경 클릭, 변경 전:', configStore.unit)
    configStore.toggleUnit()
    console.log('[UnitToggler] 변경 후:', configStore.unit)
  },
})
</script>

<template>
  <div class="unit-toggler">
    <span class="unit-label">날씨단위</span>
    <el-switch v-model="isFahrenheit" inactive-text="섭씨(℃)" active-text="화씨(℉)" />
  </div>
</template>

<style scoped>
.unit-toggler {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-left: auto;
}
.unit-label {
  font-size: 13px;
  color: #4a5b78;
  white-space: nowrap;
}
</style>
