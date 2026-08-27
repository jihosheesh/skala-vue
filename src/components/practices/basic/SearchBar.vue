<script setup>
// 부모로부터 검색어(query)를 props로 전달받는다
defineProps({
  query: { type: String, required: true },
})
// 검색어가 바뀔 때 부모에게 알리기 위한 이벤트 정의
const emit = defineEmits(['update-query'])
</script>

<template>
  <div class="search-bar">
    <h3>도시 검색</h3>
    <input
      type="text"
      :value="query"
      @input="emit('update-query', $event.target.value)"
      placeholder="도시 입력"
    />
    <p>검색 중인 도시: {{ query }}</p>
  </div>
</template>

<style scoped>
.search-bar input {
  width: 100%;
  padding: 8px 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 14px;
}
.search-bar p {
  margin-top: 8px;
  color: #666;
  font-size: 13px;
}
</style>
