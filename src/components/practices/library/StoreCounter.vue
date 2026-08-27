<script setup>
import { useCounterStore } from '../../../stores/counter'

const counterStore = useCounterStore()
</script>

<template>
  <div>
    <p>count: {{ counterStore.count }}</p>
    <p>doubleCount: {{ counterStore.doubleCount }}</p>
    <button @click="counterStore.increment()">+1</button>
  </div>
</template>
