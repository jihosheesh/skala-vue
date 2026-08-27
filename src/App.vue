<script setup>
import { ref } from 'vue'
import { RouterLink, RouterView, useRouter, useRoute } from 'vue-router'

import SampleOne from './components/practices/SampleOne.vue'
import SampleTwo from './components/practices/SampleTwo.vue'

import WeatherMockup from './components/practices/basic/WeatherMockup.vue'
import WeatherParent from './components/practices/basic/WeatherParent.vue'
import UnitToggler from './components/exercise/UnitToggler.vue'

import ComputedExample from './components/practices/basic/ComputedExample.vue'
import WatchExample from './components/practices/basic/WatchExample.vue'
import WatchMultiSource from './components/practices/basic/WatchMultiSource.vue'
import WatchDeep from './components/practices/basic/WatchDeep.vue'
import WatchReactive from './components/practices/basic/WatchReactive.vue'
import WatchEffectExample from './components/practices/basic/WatchEffectExample.vue'

import LifecycleHookExample from './components/practices/basic/LifecycleHookExample.vue'

import PropsEmitsParent from './components/practices/basic/PropsEmitsParent.vue'

import StoreCounter from './components/practices/library/StoreCounter.vue'
import CartDebug from './components/practices/library/CartDebug.vue'

const router = useRouter()
const route = useRoute()
const currentPage = ref('practice')
const showLifecycleDemo = ref(true)
</script>

<template>
  <div style="padding: 20px">
    <div class="tab-nav">
      <button
        class="tab-button"
        :class="{ 'tab-button--active': currentPage === 'practice' }"
        @click="currentPage = 'practice'"
      >
        Practice
      </button>
      <button
        class="tab-button"
        :class="{ 'tab-button--active': currentPage === 'weather' }"
        @click="currentPage = 'weather'"
      >
        Weather Mockup
      </button>
      <button
        class="tab-button"
        :class="{ 'tab-button--active': currentPage === 'weather-component' }"
        @click="currentPage = 'weather-component'"
      >
        Weather Component
      </button>
      <!-- [추가] Weather Router 실습용 탭 버튼 -->
      <button
        class="tab-button"
        :class="{ 'tab-button--active': currentPage === 'weather-router' }"
        @click="currentPage = 'weather-router'"
      >
        Weather Router
      </button>
    </div>

    <section v-if="currentPage === 'practice'">
      <SampleOne />
      <SampleTwo />
      <ComputedExample />
      <WatchExample />
      <WatchMultiSource />
      <WatchDeep />
      <WatchReactive />
      <WatchEffectExample />
      <StoreCounter />
      <CartDebug />

      <div class="lifecycle-toggle-box">
        <button @click="showLifecycleDemo = !showLifecycleDemo">
          {{ showLifecycleDemo ? '컴포넌트 떼어내기(Unmount)' : '컴포넌트 다시 붙이기(Mount)' }}
        </button>
        <LifecycleHookExample v-if="showLifecycleDemo" />
      </div>

      <PropsEmitsParent />
    </section>

    <section v-else-if="currentPage === 'weather'">
      <WeatherMockup />
    </section>

    <section v-else-if="currentPage === 'weather-component'">
      <WeatherParent />
    </section>

    <!-- [추가] Weather Router 실습 화면 - 내비게이션 바 + RouterView -->
    <section v-else-if="currentPage === 'weather-router'" class="router-section">
      <div class="router-topbar">
        <nav class="nav-bar">
          <RouterLink to="/" class="nav-link">홈</RouterLink>
          <button
            type="button"
            class="nav-link nav-link--button"
            :class="{ 'router-link-active': route.path === '/tips' }"
            @click="router.push('/tips')"
          >
            대기질 리포트
          </button>
          <RouterLink to="/about" class="nav-link">소개</RouterLink>
        </nav>
        <UnitToggler v-if="route.path === '/'" />
      </div>
      <main class="router-content">
        <RouterView />
      </main>
    </section>
  </div>
</template>

<style scoped>
.tab-nav {
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
  border-bottom: 1px solid #d7e2f0;
  padding-bottom: 12px;
}

.tab-button {
  border: 1px solid #d7e2f0;
  border-radius: 999px;
  padding: 8px 18px;
  background: #ffffff;
  color: #4a5b78;
  cursor: pointer;
  font-size: 14px;
}

.tab-button--active {
  background: #2f6feb;
  border-color: #2f6feb;
  color: #ffffff;
}

section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

section > * {
  display: block;
  background: #ffffff;
  border: 1px solid #d7e2f0;
  border-radius: 12px;
  padding: 20px 24px;
  box-shadow: 0 1px 2px rgba(22, 35, 61, 0.05);
}

.lifecycle-toggle-box button {
  border: 1px solid #d7e2f0;
  border-radius: 6px;
  padding: 6px 14px;
  background: #f4f7fc;
  cursor: pointer;
  margin-bottom: 12px;
}

/* [추가] Weather Router 탭 전용 스타일 - router-section 안은 카드 스타일을 적용하지 않음 */
.router-section {
  display: block;
  padding: 0;
  background: transparent;
  border: none;
  box-shadow: none;
}
.router-section > * {
  all: unset;
  display: block;
}

.router-topbar {
  display: flex;
  align-items: center;
  padding: 12px 20px;
  border-bottom: 1px solid #d7e2f0;
  margin-bottom: 16px;
}
.nav-bar {
  display: flex;
  gap: 8px;
}
.nav-link {
  padding: 6px 14px;
  border-radius: 999px;
  text-decoration: none;
  color: #4a5b78;
  font-size: 14px;
  cursor: pointer;
}
.nav-link.router-link-active {
  background: #1c7a94;
  color: #fff;
}
.nav-link--button {
  border: none;
  background: transparent;
  font: inherit;
}
.router-content {
  padding: 0 4px;
}
</style>
