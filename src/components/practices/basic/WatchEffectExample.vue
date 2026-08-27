<script setup>
import { ref, watchEffect } from 'vue'
const username = ref('홍길동')
const age = ref(20)
const logMessage = ref('대기중...')

// watchEffect 가동: 감시 대상을 지정하는 파라미터가 없습니다!
watchEffect(() => {
  // Vue가 이 내부 코드를 읽고 'username'과 'age'를 자동으로 감시 리스트에 등록합니다.
  logMessage.value = `[자동 감지] 이름: ${username.value} / 나이: ${age.value}세`
  console.log('🤖 watchEffect가 내부 변수 변경을 감지하여 실행되었습니다.')
})
</script>

<template>
  <div class="practice-section">
    <h2>자동 감시자 watchEffect()</h2>
    <p>이름: {{ username }} / 나이: {{ age }}세</p>
    <button @click="username = '이순신'">이름을 '이순신'으로 변경</button>
    <button @click="age++">나이 한 살 추가(age++)</button>
    <div class="monitor">
      <h3>watchEffect 자동 모니터링 시스템</h3>
      <p>{{ logMessage }}</p>
    </div>
  </div>
</template>
