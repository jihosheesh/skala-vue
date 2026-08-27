<script setup>
import { RouterLink } from 'vue-router'

// 소개 페이지에 표시할 주요 기능 목록 (제목 + 설명)
const highlights = [
  {
    title: '한눈에 보는 도시별 날씨',
    desc: '관심 있는 여러 도시의 현재 기온과 날씨 상태를 카드 형태로 모아 보여줍니다.',
  },
  { title: '도시 검색', desc: '도시 이름을 입력하면 원하는 도시만 빠르게 찾아볼 수 있습니다.' },
  {
    title: '상세 정보 확인',
    desc: '카드를 누르면 해당 도시의 최고/최저 기온 등 자세한 정보로 이동합니다.',
  },
  {
    title: '주간 대기 리포트',
    desc: '미세먼지, 습도, 강수량을 요일별로 확인해 외출 계획을 세울 수 있습니다.',
  },
]
</script>

<template>
  <div class="about-view">
    <!-- 서비스 소개 헤더 영역 -->
    <header class="about-header">
      <h2>Weather Router 소개</h2>
      <p class="lead">
        Weather Router는 여러 도시의 날씨를 한 곳에서 확인하고, 오늘 하루를 준비하는 데 필요한
        정보를 빠르게 찾을 수 있도록 만든 날씨 서비스입니다. 매일 아침 옷차림이나 외출 계획을 정할
        때, 도시별 기온과 대기 상태를 한눈에 비교해보세요.
      </p>
    </header>

    <!-- 주요 기능 목록을 highlights 배열로 반복 렌더링 -->
    <section class="about-section">
      <h3>이런 것을 할 수 있습니다</h3>
      <ul class="highlight-list">
        <li v-for="h in highlights" :key="h.title">
          <strong>{{ h.title }}</strong>
          <span>{{ h.desc }}</span>
        </li>
      </ul>
    </section>

    <!-- 서비스를 만든 이유를 설명하는 영역 -->
    <section class="about-section">
      <h3>왜 만들었나요</h3>
      <p class="body-text">
        하루에도 여러 도시의 날씨를 확인해야 하는 사람들을 위해, 검색 한 번으로 원하는 도시를 찾고
        상세 정보까지 바로 넘어갈 수 있게 만들었습니다. 기온뿐 아니라 미세먼지와 습도, 강수량 같은
        생활 밀착 정보도 함께 제공해서 하루 계획을 세우는 데 도움이 되고자 합니다.
      </p>
    </section>

    <!-- 메인 대시보드로 돌아가는 링크 -->
    <RouterLink to="/" class="back-link">메인 대시보드로 돌아가기</RouterLink>
  </div>
</template>

<style scoped>
/* 전체 소개 페이지 여백 */
.about-view {
  padding: 20px 24px;
}
.about-header {
  margin-bottom: 24px;
}
.lead {
  margin-top: 8px;
  color: #4a5b78;
  line-height: 1.7;
}
.about-section {
  margin-bottom: 28px;
}
.about-section h3 {
  margin-bottom: 12px;
  font-size: 15px;
  color: #2f3b52;
}
.body-text {
  color: #5a6a86;
  line-height: 1.7;
  font-size: 14px;
}
/* 주요 기능 목록 레이아웃 */
.highlight-list {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.highlight-list li {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 10px 14px;
  background: #f4f7fc;
  border-radius: 8px;
}
.highlight-list strong {
  color: #1c7a94;
  font-size: 14px;
}
.highlight-list span {
  font-size: 13px;
  color: #5a6a86;
}
.back-link {
  display: inline-block;
  margin-top: 8px;
  color: #1c7a94;
  font-weight: 600;
  text-decoration: none;
}
</style>
