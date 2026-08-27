<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useConfigStore } from '../stores/configStore'
import { useWeatherStore } from '../stores/weatherStore'

const route = useRoute()
const router = useRouter()
// 화씨/섭씨 단위 설정을 위한 전역 store
const configStore = useConfigStore()
// 실제 날씨 데이터를 들고 있는 store (WeatherHomeView와 공유)
const weatherStore = useWeatherStore()

const PANGYO_LAT = 37.4058453
const PANGYO_LON = 127.0998294

// 라우트 파라미터로 찾은 현재 도시 정보
const city = ref(null)

// cityId로 store에서 도시를 찾아 반영한다
const loadCity = () => {
  const cityId = route.params.cityId
  console.log('[WeatherDetailView] 도시 조회 시도, cityId:', cityId)
  city.value = weatherStore.findCityById(cityId)
  if (city.value) {
    console.log('[WeatherDetailView] 도시 찾음:', city.value)
  } else {
    console.log('[WeatherDetailView] 해당 cityId의 도시를 찾지 못함:', cityId)
  }
}

// 마운트 시: 홈 화면을 거치지 않고 이 주소로 바로 들어온 경우를 대비해
// store가 비어 있으면 먼저 데이터를 받아온 뒤 도시를 찾는다
onMounted(async () => {
  if (weatherStore.cities.length === 0) {
    await weatherStore.fetchAllCities()
  }
  loadCity()
  weatherStore.fetchSunTimes(PANGYO_LAT, PANGYO_LON)
})

// store의 도시 목록이 갱신될 때마다(예: 새로고침 없이 데이터가 새로 들어온 경우) 다시 조회
watch(
  () => weatherStore.cities,
  () => loadCity(),
)

// 화씨 변환 함수
const toFahrenheit = (celsius) => Math.round((celsius * 9) / 5 + 32)

// 설정된 단위에 맞춰 변환한 현재 기온
const displayTemp = computed(() => {
  if (!city.value) return null
  return configStore.unit === 'fahrenheit' ? toFahrenheit(city.value.temp) : city.value.temp
})
// 설정된 단위에 맞춰 변환한 최고 기온
const displayH = computed(() => {
  if (!city.value) return null
  return configStore.unit === 'fahrenheit' ? toFahrenheit(city.value.h) : city.value.h
})
// 설정된 단위에 맞춰 변환한 최저 기온
const displayL = computed(() => {
  if (!city.value) return null
  return configStore.unit === 'fahrenheit' ? toFahrenheit(city.value.l) : city.value.l
})
// 일몰 시각을 한국 시간으로 변환
const sunsetKST = computed(() => {
  if (!weatherStore.sunTimes) return ''
  return new Date(weatherStore.sunTimes.sunset).toLocaleTimeString('ko-KR')
})

// 대시보드로 돌아가기 버튼 핸들러 (포매터가 세미콜론을 지워도 깨지지 않도록 이름 붙은 함수로 분리)
const goBackToDashboard = () => {
  console.log('[WeatherDetailView] 대시보드로 돌아가기 클릭')
  router.push('/')
}
</script>

<template>
  <div
    class="practice-section"
    v-loading="weatherStore.loading"
    element-loading-text="실시간 날씨 정보를 불러오는 중입니다..."
  >
    <!-- 클릭 시 로그를 남기고 메인 대시보드로 이동 -->
    <el-button
      type="primary"
      @click="goBackToDashboard"
    >
      ← 대시보드로 돌아가기
    </el-button>

    <!-- 요청 실패 시 -->
    <el-alert
      v-if="weatherStore.errorMessage"
      :title="weatherStore.errorMessage"
      type="error"
      show-icon
      :closable="false"
      class="detail-alert"
    />

    <!-- 도시를 찾은 경우 상세 정보를 표시 -->
    <div v-else-if="city">
      <h2>{{ city.name }} 상세 기상정보</h2>
      <el-descriptions :column="1" border class="detail-descriptions">
        <el-descriptions-item label="현재 상태">{{ city.status }}</el-descriptions-item>
        <el-descriptions-item label="현재 기온">
          {{ displayTemp }}{{ configStore.unitSymbol }}
        </el-descriptions-item>
        <el-descriptions-item label="최고/최저">
          {{ displayH }}{{ configStore.unitSymbol }} / {{ displayL }}{{ configStore.unitSymbol }}
        </el-descriptions-item>
        <el-descriptions-item v-if="sunsetKST" label="일몰">{{ sunsetKST }}</el-descriptions-item>
      </el-descriptions>
    </div>
    <!-- 도시를 찾지 못한 경우 안내 문구 표시 -->
    <div v-else>
      <p>해당 도시({{ route.params.cityId }})를 찾을 수 없습니다.</p>
    </div>
  </div>
</template>

<style scoped>
.detail-alert {
  margin-top: 16px;
}
.detail-descriptions {
  margin-top: 12px;
}
</style>
