<script setup>
import { ref } from 'vue'

// 도시별 날씨 mock 데이터 (id, 이름, 현재기온, 상태)
const weatherList = ref([
  { id: 'city_01', name: '서울', temp: 28, status: '맑음' },
  { id: 'city_02', name: '대전', temp: 22, status: '뇌우' },
  { id: 'city_03', name: '강릉', temp: -2, status: '눈' },
  { id: 'city_04', name: '대구', temp: 40, status: '구름' },
])
// 검색창에 입력된 검색어
const searchKeyword = ref('')
// 카드 클릭으로 선택된 도시 이름
const selectedCity = ref('')

// 상세보기 버튼 클릭 시 도시명과 상태를 알림창으로 표시
const showDetail = (cityName, status) => {
  window.alert(`${cityName}의 현재 날씨는 [${status}] 상태입니다.`)
}
</script>

<template>
  <div class="practice-section">
    <h2>과제 1: 날씨</h2>

    <!-- 검색 영역: v-model로 input과 searchKeyword를 양방향 바인딩 -->
    <div class="search-area">
      <h3>도시 검색</h3>
      <input type="text" v-model="searchKeyword" placeholder="도시 입력" />
      <p>검색 중인 도시: {{ searchKeyword }}</p>
    </div>

    <!-- weatherList를 순회하며 도시별 날씨 카드를 렌더링 -->
    <div class="weather-list-area">
      <div
        class="weather-card"
        v-for="city in weatherList"
        :key="city.id"
        @click="selectedCity = city.name"
      >
        <h4>{{ city.name }} ({{ city.status }})</h4>
        <p>현재 기온: {{ city.temp }}°C</p>

        <!-- 기온 구간에 따라 더움/보통/쌀쌀함 라벨을 다르게 표시 -->
        <span v-if="city.temp >= 30" class="hot">더움</span>
        <span v-else-if="city.temp >= 20" class="normal">보통</span>
        <span v-else class="cool">쌀쌀함</span>

        <!-- click.stop으로 카드 클릭 이벤트로 전파되지 않게 함 -->
        <button @click.stop="showDetail(city.name, city.status)">상세보기</button>

        <div class="hover-overlay"></div>
      </div>
    </div>

    <!-- 선택된 도시 이름을 슬롯머신처럼 애니메이션과 함께 표시 -->
    <div class="status-area">
      <div class="reel">
        <Transition name="slot" mode="out-in">
          <p :key="selectedCity">{{ selectedCity }}(이)가 선택되었습니다.</p>
        </Transition>
      </div>
    </div>
  </div>
</template>

<style scoped>
.practice-section {
  padding: 16px;
}

.search-area,
.status-area {
  background: #f4f7fc;
  border: 1px solid #d7e2f0;
  border-radius: 10px;
  padding: 14px 16px;
  margin-bottom: 16px;
}

.reel {
  overflow: hidden;
  position: relative;
}

.reel p {
  margin: 0;
}

/* 선택된 도시 텍스트가 위에서 아래로 튕기듯 나타나는 애니메이션 */
.slot-enter-active {
  animation: slot-in 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.slot-leave-active {
  animation: slot-out 0.2s ease-in;
}

@keyframes slot-in {
  from {
    transform: translateY(-100%);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

@keyframes slot-out {
  from {
    transform: translateY(0);
    opacity: 1;
  }
  to {
    transform: translateY(100%);
    opacity: 0;
  }
}

.weather-list-area {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 16px;
}

.weather-card {
  position: relative;
  flex: 1 1 200px;
  border: 1px solid #d7e2f0;
  border-radius: 10px;
  padding: 14px 16px;
  background: #ffffff;
  cursor: pointer;
}

.weather-card:hover {
  border-color: #2f6feb;
}

/* 카드 hover 시 살짝 덮이는 오버레이 효과 */
.hover-overlay {
  position: absolute;
  inset: 0;
  background: rgba(47, 111, 235, 0.18);
  border-radius: 10px;
  opacity: 0;
  transition: opacity 0.15s ease;
  pointer-events: none;
}

.weather-card:hover .hover-overlay {
  opacity: 1;
}

.weather-card span {
  display: inline-block;
  margin: 6px 0;
  padding: 3px 8px;
  border-radius: 999px;
  font-size: 13px;
}

.weather-card span.hot {
  background: #fdf0dc;
  color: #b45309;
}

.weather-card span.normal {
  background: #dcfce7;
  color: #15803d;
}

.weather-card span.cool {
  background: #dbeafe;
  color: #1d4ed8;
}

.weather-card button {
  border: 1px solid #d7e2f0;
  border-radius: 6px;
  padding: 4px 10px;
  background: #ffffff;
  cursor: pointer;
}
</style>
