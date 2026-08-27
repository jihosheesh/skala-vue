<script setup>
import { useCartStore } from '../../../stores/cart'

const cartStore = useCartStore()
</script>

<template>
  <div class="cart-debug">
    <h3>디버깅 연습 - 장바구니</h3>

    <ul class="item-list">
      <li v-for="(item, index) in cartStore.items" :key="item.name">
        <span>{{ item.name }} - {{ item.price }}원 x {{ item.qty }}개</span>
        <button @click="cartStore.increaseQty(index)">수량 +1</button>
      </li>
    </ul>

    <p class="total">합계: {{ cartStore.totalPrice }}원</p>

    <p class="hint">
      수량 +1을 여러 번 눌러서 합계가 예상대로 바뀌는지 확인해보세요. 이상하다 싶으면 Devtools의
      Pinia 탭에서 <code>cart</code> store를 열어 <code>state.items</code>와
      <code>getters.totalPrice</code>를 같이 비교해보세요.
    </p>
  </div>
</template>

<style scoped>
.cart-debug {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.item-list {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.item-list li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  background: #f4f7fc;
  border-radius: 8px;
  font-size: 14px;
}
.item-list button {
  border: 1px solid #d7e2f0;
  border-radius: 6px;
  padding: 4px 10px;
  background: #fff;
  cursor: pointer;
}
.total {
  font-weight: 600;
  color: #2f3b52;
}
.hint {
  font-size: 12.5px;
  color: #6b7a94;
  line-height: 1.6;
}
.hint code {
  background: #eef5f7;
  padding: 1px 5px;
  border-radius: 4px;
  color: #1c7a94;
}
</style>
