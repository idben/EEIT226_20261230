<script setup>
import { useCartStore } from '@/stores/cart';


const cartStore = useCartStore()
</script>
<template>
  <div>
    <h1>購物車測試</h1>
    <p>商品數：{{ cartStore.totalItems }}</p>
    <p>總金額：{{ cartStore.totalMoney }}</p>
    <p>是否為空：{{ cartStore.isEmpty }}</p>

    <button @click="cartStore.addItem({id: 2, name: 'bala', price: 45, quintity: 2})">加入商品</button>
    <button @click="cartStore.clearCart()">清空</button>

    <ul>
      <li v-for="item in cartStore.items" :key="item.id">
        {{item.name}} × {{ item.quintity }} = {{ item.price * item.quintity }}
      </li>
    </ul>
  </div>
</template>

<style scoped></style>