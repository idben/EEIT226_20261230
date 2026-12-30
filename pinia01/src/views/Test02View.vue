<script setup>
import { useCartStore } from '@/stores/cart';


const cartStore = useCartStore()
</script>
<template>
  <div>
    <h1>購物車測試 2</h1>
    <!-- 狀態顯示：商品數與總金額 -->
    <h2>總商品數: {{ cartStore.totalItems }}</h2>
    <h2>總金額: {{ cartStore.totalMoney }}</h2>
    <!-- 操作按鈕：加入商品、清空 -->
    <button @click="cartStore.addItem({id: 2, name: 'bala', price: 45, quintity: 2})">加入bala</button>
    <button @click="cartStore.addItem({id: 1, name: 'apple', price: 35, quintity: 3})">加入apple</button>
    <button @click="cartStore.clearCart()">清空</button>
    <!-- 商品清單：列出購物車內容 -->
    <ul>
        <li v-for="item in cartStore.items" :key="item.id">
            {{ item.name }} x {{ item.quintity }} = {{ item.quintity * item.price }}
            <button @click="cartStore.increaseQuintity(item.id)">+</button>
            <button @click="cartStore.decreaseQuintity(item.id)">-</button>
            <button @click="cartStore.removeItem(item.id)">刪除</button>
        </li>
    </ul>
  </div>
</template>

<style scoped></style>