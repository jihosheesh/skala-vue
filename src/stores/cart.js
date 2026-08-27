import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

// 디버깅 연습용 store - 장바구니
export const useCartStore = defineStore('cart', () => {
  const items = ref([
    { name: '사과', price: 1000, qty: 2 },
    { name: '바나나', price: 500, qty: 3 },
  ])

  const totalPrice = computed(() => {
    return items.value.reduce((sum, item) => sum + item.price, 0)
  })

  function increaseQty(index) {
    items.value[index].qty++
  }

  function addItem(name, price, qty) {
    items.value.push({ name, price, qty })
  }

  return { items, totalPrice, increaseQty, addItem }
})
