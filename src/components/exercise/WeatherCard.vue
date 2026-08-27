<script setup>
import { computed } from 'vue'
import { useConfigStore } from '../../stores/configStore'

// 날씨 상태별 배경 영상 (public 폴더가 아니라 src/assets 안에 있어서 import로 가져와야
// Vite가 빌드 시 실제 경로로 변환해 줌)
import clearDayVideo from '../../assets/weathervideo/clear-day.mp4'
import clearNightVideo from '../../assets/weathervideo/clear-night.mp4'
import cloudyVideo from '../../assets/weathervideo/cloudy.mp4'
import rainVideo from '../../assets/weathervideo/rain.mp4'
import snowVideo from '../../assets/weathervideo/snowing.mp4'

// city.status(한글 상태값) + city.isNight(밤 여부)에 따라 재생할 영상을 고르는 매핑표
// 뇌우는 준비된 영상이 없어서 매핑에서 빠짐 -> 기존 그라디언트 배경이 그대로 보임
const VIDEO_MAP = {
  맑음: { day: clearDayVideo, night: clearNightVideo },
  구름: { day: cloudyVideo, night: cloudyVideo },
  비: { day: rainVideo, night: rainVideo },
  눈: { day: snowVideo, night: snowVideo },
}

// 부모로부터 전달받는 도시 정보
const props = defineProps({
  city: { type: Object, required: true },
})
// 카드 선택, 상세보기 클릭 이벤트 정의
const emit = defineEmits(['select-card', 'click-detail'])

// 온도 단위 설정을 담고 있는 전역 store
const configStore = useConfigStore()

// 현재 카드의 날씨 상태/낮밤에 맞는 배경 영상 경로 (매핑에 없으면 null -> 그라디언트 배경 사용)
const backgroundVideo = computed(() => {
  const entry = VIDEO_MAP[props.city.status]
  if (!entry) return null
  return props.city.isNight ? entry.night : entry.day
})

// 날씨 상태별 영상 재생 속도 (1이 원본 속도, 값이 작을수록 느려짐)
// 여기 없는 상태는 기본값 1(원본 속도)로 재생됨
const VIDEO_PLAYBACK_RATE = {
  비: 0.5,
}
const videoPlaybackRate = computed(() => VIDEO_PLAYBACK_RATE[props.city.status] ?? 1)

// 영상의 메타데이터(길이 등)가 로드된 시점에 재생 속도를 적용
// (video 태그에 speed 관련 attribute가 따로 없어서 JS로 playbackRate를 지정해야 함)
const onVideoLoaded = (event) => {
  event.target.playbackRate = videoPlaybackRate.value
}

// [추가] 섭씨 원본 데이터를 configStore의 단위 설정에 맞게 변환해서 보여준다
const toFahrenheit = (celsius) => Math.round((celsius * 9) / 5 + 32)

// 설정된 단위에 맞춰 변환한 현재 기온
const displayTemp = computed(() => {
  const rawTemp = props.city.temp
  return configStore.unit === 'fahrenheit' ? toFahrenheit(rawTemp) : rawTemp
})
// 설정된 단위에 맞춰 변환한 최고 기온
const displayH = computed(() => {
  const rawH = props.city.h
  return configStore.unit === 'fahrenheit' ? toFahrenheit(rawH) : rawH
})
// 설정된 단위에 맞춰 변환한 최저 기온
const displayL = computed(() => {
  const rawL = props.city.l
  return configStore.unit === 'fahrenheit' ? toFahrenheit(rawL) : rawL
})

// 카드 전체 클릭 핸들러 (포매터가 세미콜론을 지워도 깨지지 않도록 이름 붙은 함수로 분리)
const onCardClick = () => {
  console.log('[WeatherCard] 카드 클릭:', props.city.name)
  emit('select-card', props.city.name)
}

// 상세보기 버튼 클릭 핸들러
const onDetailClick = () => {
  console.log('[WeatherCard] 상세보기 버튼 클릭:', props.city.name, props.city.status)
  emit('click-detail', props.city.name, props.city.status)
}
</script>

<template>
  <!-- 카드 전체 클릭 시 select-card 이벤트 발생, 상태값으로 배경 클래스를 동적으로 지정 -->
  <div
    class="weather-card"
    :class="[`status-${city.status}`, { night: city.isNight }]"
    @click="onCardClick"
  >
    <!-- 날씨 상태에 맞는 배경 영상 (매핑이 없으면 렌더링 안 되고 그라디언트 배경만 보임) -->
    <video
      v-if="backgroundVideo"
      class="card-video"
      :src="backgroundVideo"
      autoplay
      muted
      loop
      playsinline
      @loadedmetadata="onVideoLoaded"
    ></video>
    <!-- 영상 위에서도 글씨가 잘 보이도록 어둡게 깔아주는 오버레이 -->
    <div v-if="backgroundVideo" class="video-overlay"></div>

    <!-- 상세보기 버튼: click.stop으로 카드 전체 클릭 이벤트로 전파되지 않게 함 -->
    <el-button
      class="detail-btn"
      circle
      size="small"
      title="상세보기"
      @click.stop="onDetailClick"
    >
      ⓘ
    </el-button>

    <!-- [추가] 오른쪽에 상세보기 버튼 자리를 비워두기 위한 wrapper -->
    <div class="card-content">
      <div class="top-row">
        <div class="place">
          <h4>{{ city.name }}</h4>
          <span class="condition">{{ city.status }}</span>
        </div>
        <div class="temp">{{ displayTemp }}{{ configStore.unitSymbol }}</div>
      </div>

      <div class="bottom-row">
        <el-tag v-if="city.temp >= 30" type="danger" effect="dark" round>폭염 주의</el-tag>
        <el-tag v-else-if="city.temp <= 0" type="primary" effect="dark" round>한파 주의</el-tag>
        <el-tag v-else type="info" effect="dark" round>쾌적</el-tag>

        <!-- 최고/최저 기온 데이터가 있을 때만 표시 -->
        <span class="range" v-if="city.h !== undefined && city.l !== undefined">
          H:{{ displayH }}{{ configStore.unitSymbol }} L:{{ displayL }}{{ configStore.unitSymbol }}
        </span>
      </div>
    </div>

    <div class="hover-overlay"></div>
  </div>
</template>

<style scoped>
.weather-card {
  position: relative;
  width: 100%;
  border-radius: 18px;
  padding: 16px 18px 14px;
  color: #ffffff;
  cursor: pointer;
  overflow: hidden;
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.18);
}

/* 배경 영상: 카드 전체를 꽉 채우고 맨 뒤(z-index 0)에 깔림 */
.card-video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 0;
}
/* 영상과 글씨 사이에 깔아서 대비를 확보하는 어두운 그라디언트 */
.video-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.15) 0%, rgba(0, 0, 0, 0.4) 100%);
  z-index: 1;
}
.weather-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.24);
}

/* 상태별 배경 그라디언트 - 애플 날씨 앱 톤을 참고 */
.status-맑음 {
  background: linear-gradient(160deg, #6fb3e0 0%, #4a86c9 55%, #3768ad 100%);
}
.status-뇌우 {
  background: linear-gradient(160deg, #4b5468 0%, #33394a 55%, #21242f 100%);
}
.status-눈 {
  background: linear-gradient(160deg, #7c8ba1 0%, #55647a 55%, #3c4657 100%);
}
.status-구름 {
  background: linear-gradient(160deg, #333a56 0%, #232840 55%, #14172a 100%);
}
/* [추가] 실제 API 데이터의 비/이슬비 상태값을 위한 배경 */
.status-비 {
  background: linear-gradient(160deg, #4a6580 0%, #34495e 55%, #212f3c 100%);
}

/* [추가] 밤 시간대 카드: 기존 배경을 어둡게 눌러서 낮과 구분되게 함 */
.weather-card.night {
  filter: brightness(0.62) saturate(1.1);
}
.weather-card.night::after {
  content: '🌙';
  position: absolute;
  top: 14px;
  right: 44px;
  font-size: 14px;
  opacity: 0.85;
}

/* [추가] 상세보기 버튼과 겹치지 않도록 텍스트 영역 오른쪽에 여백 확보 */
/* 영상/오버레이보다 위(z-index 2)에 있어야 텍스트가 가려지지 않음 */
.card-content {
  position: relative;
  z-index: 2;
  padding-right: 34px;
}
.top-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}
.place h4 {
  margin: 0;
  font-size: 40px;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.place .condition {
  display: block;
  margin-top: 2px;
  font-size: 25px;
  color: rgba(255, 255, 255, 0.75);
}
.temp {
  font-size: 34px;
  font-weight: 200;
  line-height: 1;
  white-space: nowrap;
}

.bottom-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 14px;
}

.range {
  font-size: 12.5px;
  color: rgba(255, 255, 255, 0.8);
  font-variant-numeric: tabular-nums;
}

/* 카드 오른쪽 가운데에 고정되는 상세보기 원형 버튼 */
.detail-btn {
  position: absolute;
  top: 50%;
  right: 12px;
  transform: translateY(-50%);
  width: 24px;
  height: 24px;
  border: none;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.18);
  color: #fff;
  font-size: 13px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 3;
}
.detail-btn:hover {
  background: rgba(255, 255, 255, 0.3);
}

/* 카드 hover 시 살짝 밝아지는 오버레이 효과 */
.hover-overlay {
  position: absolute;
  inset: 0;
  background: rgba(255, 255, 255, 0.05);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.15s ease;
  z-index: 2;
}
.weather-card:hover .hover-overlay {
  opacity: 1;
}
</style>
