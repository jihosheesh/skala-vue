<script setup>
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

// 마운트 시 존재하지 않는 경로로 진입했음을 로그로 남긴다
onMounted(() => {
  console.log('[NotFoundView] mount됨 - 존재하지 않는 경로 진입:', route.fullPath)
})
</script>

<template>
  <div class="practice-section">
    <h2>404 - 페이지를 찾을 수 없습니다</h2>
    <!-- 클릭 시 로그를 남기고 메인 페이지로 이동하는 링크 -->
    <RouterLink to="/" @click="console.log('[NotFoundView] 메인으로 돌아가기 클릭')"
      >메인으로 돌아가기</RouterLink
    >
  </div>
</template>
