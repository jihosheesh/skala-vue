<template>
  <!-- 카드 형태의 공통 레이아웃 wrapper, 내부 내용은 slot으로 받는다 -->
  <div class="dashboard-card">
    <slot></slot>
  </div>
</template>

<style scoped>
/* 카드 테두리, 둥근 모서리, 그림자 등 공통 카드 스타일 */
.dashboard-card {
  border: 1px solid #3d3939;
  border-radius: 10px;
  padding: 20px;
  margin-bottom: 20px;
  background: #fff;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
}
</style>
