<script setup>
// 부모로부터 전달받는 도시 정보
defineProps({
  city: { type: Object, required: true },
})
// 카드 선택, 상세보기 클릭 이벤트 정의
const emit = defineEmits(['select-card', 'click-detail'])
</script>

<template>
  <!-- 카드 전체 클릭 시 select-card 이벤트 발생, 상태값으로 배경 클래스를 동적으로 지정 -->
  <div
    class="weather-card"
    :class="`status-${city.status}`"
    @click="emit('select-card', city.name)"
  >
    <!-- 상세보기 버튼: click.stop으로 카드 전체 클릭 이벤트로 전파되지 않게 함 -->
    <button
      class="detail-btn"
      title="상세보기"
      @click.stop="emit('click-detail', city.name, city.status)"
    >
      ⓘ
    </button>

    <div class="card-content">
      <div class="top-row">
        <div class="place">
          <h4>{{ city.name }}</h4>
          <span class="condition">{{ city.status }}</span>
        </div>
        <div class="temp">{{ city.temp }}°</div>
      </div>

      <!-- 기온 구간에 따라 폭염/한파/쾌적 배지를 다르게 표시 -->
      <div class="bottom-row">
        <span v-if="city.temp >= 30" class="badge hot">폭염 주의</span>
        <span v-else-if="city.temp <= 0" class="badge cool">한파 주의</span>
        <span v-else class="badge normal">쾌적</span>

        <!-- 최고/최저 기온 데이터가 있을 때만 표시 -->
        <span class="range" v-if="city.h !== undefined && city.l !== undefined">
          H:{{ city.h }}° L:{{ city.l }}°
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

/* [추가] 상세보기 버튼과 겹치지 않도록 텍스트 영역 오른쪽에 여백 확보 */
.card-content {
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
.badge {
  font-size: 11.5px;
  font-weight: 600;
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.16);
  backdrop-filter: blur(2px);
}
.badge.hot {
  color: #ffd7b0;
}
.badge.cool {
  color: #bfe3ff;
}
.badge.normal {
  color: rgba(255, 255, 255, 0.85);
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
  z-index: 2;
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
}
.weather-card:hover .hover-overlay {
  opacity: 1;
}
</style>
