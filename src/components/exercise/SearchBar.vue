<script setup>
import { watch } from 'vue'

const query = defineModel()

watch(query, (newValue) => {
  console.log('[SearchBar] 검색어 변경:', newValue)
})
</script>

<template>
  <div class="search-bar">
    <h3>도시 검색</h3>
    <el-input v-model="query" placeholder="도시 입력" clearable />
    <p>검색 중인 도시: {{ query }}</p>
  </div>
</template>

<style scoped>
.search-bar p {
  margin-top: 8px;
  color: #666;
  font-size: 13px;
}
</style>
