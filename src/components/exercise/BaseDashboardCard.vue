<template>
  <!-- 카드 형태의 공통 레이아웃 wrapper, 내부 내용은 slot으로 받는다 -->
  <!-- 카드 테두리/둥근 모서리/그림자는 el-card가 자체적으로 그려줌 -->
  <el-card><slot></slot></el-card>
</template>
