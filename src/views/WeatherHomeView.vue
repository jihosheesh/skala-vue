<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import BaseDashboardCard from '../components/exercise/BaseDashboardCard.vue'
import SearchBar from '../components/exercise/SearchBar.vue'
import WeatherCard from '../components/exercise/WeatherCard.vue'
import { useWeatherStore } from '../stores/weatherStore'

// 페이지 이동을 위한 router 인스턴스
const router = useRouter()

// 실제 날씨 데이터를 들고 있는 store (여러 화면이 공유)
const weatherStore = useWeatherStore()

// 검색창에 입력된 검색어
const searchKeyword = ref('')
// 카드 클릭으로 선택된 도시 이름
const selectedCity = ref('')

// 검색어로 도시 목록을 필터링한 결과 (원본 데이터는 store가 들고 있음)
const filteredWeatherList = computed(() => {
  return weatherStore.cities.filter((city) => city.name.includes(searchKeyword.value))
})

// WeatherCard 클릭 시 선택된 도시를 저장하는 핸들러
const onSelectCard = (cityName) => {
  console.log('[WeatherHomeView] 카드 선택:', cityName)
  selectedCity.value = cityName
}

// 상세보기 버튼 클릭 시 해당 도시의 상세 페이지로 이동
const showDetail = (cityId) => {
  console.log('[WeatherHomeView] 상세보기 클릭 - 이동할 도시 ID:', cityId)
  router.push('/weather/' + cityId)
}

// 화면에 처음 들어왔을 때, 아직 데이터가 없으면 실제 날씨 데이터를 요청한다
// (이미 다른 화면에서 불러온 적이 있으면 다시 요청하지 않는다)
onMounted(() => {
  if (weatherStore.cities.length === 0) {
    weatherStore.fetchAllCities()
  }
})
</script>

<template>
  <div class="practice-section">
    <h2>날씨 대시보드</h2>

    <!-- 검색 영역: v-model로 SearchBar와 searchKeyword를 양방향으로 연결한다 -->
    <BaseDashboardCard>
      <SearchBar v-model="searchKeyword" />
    </BaseDashboardCard>

    <!-- 로딩 중 안내 -->
    <BaseDashboardCard v-if="weatherStore.loading">
      <p>실시간 날씨 정보를 불러오는 중입니다...</p>
    </BaseDashboardCard>

    <!-- 요청 실패 시 오류 안내 -->
    <BaseDashboardCard v-else-if="weatherStore.errorMessage">
      <p class="error-text">{{ weatherStore.errorMessage }}</p>
    </BaseDashboardCard>

    <!-- 필터링된 도시 목록을 카드로 나열 -->
    <BaseDashboardCard v-else>
      <div class="weather-list-area" v-if="filteredWeatherList.length > 0">
        <WeatherCard
          v-for="city in filteredWeatherList"
          :key="city.id"
          :city="city"
          @select-card="onSelectCard"
          @click-detail="showDetail(city.id)"
        />
      </div>
      <el-empty v-else description="검색 결과가 없습니다" />
    </BaseDashboardCard>
  </div>
</template>

<style scoped>
/* WeatherParent.vue의 스타일과 동일 */
.practice-section {
  padding: 16px;
}
.weather-list-area {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.error-text {
  color: #c0392b;
}
</style>
