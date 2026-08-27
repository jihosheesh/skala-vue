<script setup>
import { ref, computed } from 'vue'
import BaseDashboardCard from './BaseDashboardCard.vue'
import SearchBar from './SearchBar.vue'
import WeatherCard from './WeatherCard.vue'

// 도시별 날씨 mock 데이터 (id, 이름, 현재기온, 상태, 최고/최저기온)
const weatherList = ref([
  { id: 'city_01', name: '서울', temp: 28, status: '구름', h: 30, l: 22 },
  { id: 'city_02', name: '대전', temp: 22, status: '뇌우', h: 24, l: 18 },
  { id: 'city_03', name: '강릉', temp: -2, status: '눈', h: 1, l: -5 },
  { id: 'city_04', name: '대구', temp: 40, status: '맑음', h: 42, l: 31 },
])
// 검색창에 입력된 검색어
const searchKeyword = ref('')
// 카드 클릭으로 선택된 도시 이름
const selectedCity = ref('')

// 검색어로 도시 목록을 필터링한 결과
const filteredWeatherList = computed(() => {
  return weatherList.value.filter((city) => city.name.includes(searchKeyword.value))
})

// 상세보기 버튼 클릭 시 도시명과 상태를 알림창으로 표시
const showDetail = (cityName, status) => {
  window.alert(`${cityName}의 현재 날씨는 [${status}] 상태입니다.`)
}
</script>

<template>
  <div class="practice-section">
    <h2>과제 1: 날씨 (Mockup)</h2>

    <!-- 검색 영역: 카드 안에 SearchBar를 넣어서 검색어를 부모(searchKeyword)로 올려받는다 -->
    <BaseDashboardCard>
      <SearchBar :query="searchKeyword" @update-query="searchKeyword = $event" />
    </BaseDashboardCard>

    <!-- 필터링된 도시 목록을 카드로 나열 -->
    <BaseDashboardCard>
      <div class="weather-list-area">
        <WeatherCard
          v-for="city in filteredWeatherList"
          :key="city.id"
          :city="city"
          @select-card="selectedCity = $event"
          @click-detail="showDetail"
        />
      </div>
    </BaseDashboardCard>

    <!-- 선택된 도시 이름을 슬롯머신처럼 애니메이션과 함께 표시 -->
    <div class="status-area">
      <div class="reel">
        <Transition name="slot" mode="out-in">
          <p :key="selectedCity">{{ selectedCity }}이(가) 선택되었습니다.</p>
        </Transition>
      </div>
    </div>
  </div>
</template>

<style scoped>
.practice-section {
  padding: 16px;
}
.weather-list-area {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.status-area {
  margin-top: 16px;
  border: 1px solid #ddd;
  border-radius: 10px;
  padding: 16px;
  background: #fff;
}
.reel {
  overflow: hidden;
  height: 24px;
}
/* 선택된 도시 텍스트가 위아래로 슬라이드되며 전환되는 애니메이션 */
.slot-enter-active,
.slot-leave-active {
  transition: all 0.25s ease;
}
.slot-enter-from {
  transform: translateY(100%);
  opacity: 0;
}
.slot-leave-to {
  transform: translateY(-100%);
  opacity: 0;
}
</style>
