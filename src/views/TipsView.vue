<script setup>
import { computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useWeatherStore } from '../stores/weatherStore'

const weatherStore = useWeatherStore()

// SKALA 판교 캠퍼스 좌표
const PANGYO_LAT = 37.4058453
const PANGYO_LON = 127.0998294

// 대기질 등급(1~5)을 텍스트로 변환
const aqiLabel = computed(() => {
  const level = weatherStore.airQuality?.aqi
  const labels = { 1: '매우 좋음', 2: '좋음', 3: '보통', 4: '나쁨', 5: '매우 나쁨' }
  return level ? labels[level] : '조회 중'
})

// 대기질 등급에 따라 el-tag 색상을 다르게 지정
const aqiTagType = computed(() => {
  const level = weatherStore.airQuality?.aqi
  const typeMap = { 1: 'success', 2: 'success', 3: 'warning', 4: 'danger', 5: 'danger' }
  return level ? typeMap[level] : 'info'
})

// API 응답의 오염물질 농도를 그래프용 배열로 변환
const pollutants = computed(() => {
  const components = weatherStore.airQuality?.components
  if (!components) return []
  return [
    { key: 'pm2_5', label: 'PM2.5', value: components.pm2_5 },
    { key: 'pm10', label: 'PM10', value: components.pm10 },
    { key: 'o3', label: '오존', value: components.o3 },
    { key: 'no2', label: '이산화질소', value: components.no2 },
    { key: 'so2', label: '아황산가스', value: components.so2 },
    { key: 'co', label: '일산화탄소', value: components.co },
    { key: 'nh3', label: '암모니아', value: components.nh3 },
  ]
})

// 막대 높이 계산을 위한 최댓값 (일산화탄소 농도가 다른 값보다 훨씬 크기 때문에 기준으로 사용)
const maxPollutant = computed(() => Math.max(...pollutants.value.map((p) => p.value), 1))

// 마운트 시 실시간 대기질 정보를 요청
onMounted(() => {
  console.log('[TipsView] mount됨 - 실시간 대기질 리포트 화면 진입')
  weatherStore.fetchAirQuality(PANGYO_LAT, PANGYO_LON)
})
</script>

<template>
  <div class="tips-view">
    <h2>나만의 페이지 - 실시간 대기질 리포트</h2>
    <p class="desc">
      SKALA 판교 캠퍼스 기준, OpenWeatherMap 실시간 대기질 데이터를 그래프로 확인합니다.
    </p>

    <!-- 데이터를 아직 못 받아온 경우 -->
    <p v-if="!weatherStore.airQuality">실시간 대기질 정보를 불러오는 중입니다...</p>

    <!-- 오염물질별 농도: el-progress로 표시 -->
    <section class="chart-block" v-else>
      <h3>
        종합 등급:
        <el-tag :type="aqiTagType" effect="dark" round>{{ aqiLabel }}</el-tag>
      </h3>
      <div class="progress-list">
        <div class="progress-row" v-for="item in pollutants" :key="item.key">
          <span class="label">{{ item.label }}</span>
          <el-progress
            :percentage="Math.min((item.value / maxPollutant) * 100, 100)"
            :format="() => item.value + ' µg/m³'"
            :stroke-width="14"
            color="#3fb0a0"
            class="progress-bar"
          />
        </div>
      </div>
      <p class="unit-note">단위: ㎍/m³ (마이크로그램 매 세제곱미터)</p>
    </section>

    <RouterLink to="/" class="back-link">대시보드로 돌아가기</RouterLink>
  </div>
</template>

<style scoped>
/* 전체 페이지 여백 */
.tips-view {
  padding: 20px 24px;
}
.desc {
  color: #6b7a94;
  margin-bottom: 24px;
}
.chart-block {
  margin-bottom: 32px;
}
.chart-block h3 {
  margin-bottom: 12px;
  font-size: 15px;
  color: #2f3b52;
}
/* 오염물질별 진행바 목록: 세로로 쌓아서 라벨 + el-progress를 나란히 배치 */
.progress-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 8px 4px;
}
.progress-row {
  display: flex;
  align-items: center;
  gap: 12px;
}
.progress-row .label {
  flex: 0 0 76px;
  font-size: 13px;
  color: #4a5b78;
}
.progress-row .progress-bar {
  flex: 1;
}
.unit-note {
  margin-top: 10px;
  font-size: 12px;
  color: #6b7a94;
}
.back-link {
  display: inline-block;
  margin-top: 8px;
  color: #1c7a94;
  text-decoration: none;
  font-weight: 600;
}
</style>
