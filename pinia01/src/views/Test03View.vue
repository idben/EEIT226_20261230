<script setup>
import { useCartStore } from '@/stores/cart';
import { storeToRefs } from 'pinia';


const cartStore = useCartStore()
const { items, totalItems, totalMoney } = storeToRefs(cartStore)
const { addItem, removeItem, increaseQuintity, decreaseQuintity, clearCart} = cartStore
</script>
<template>
  <div>
    <h1>購物車測試 3: 解構 Store</h1>
    <!-- 狀態顯示：商品數與總金額 -->
    <h2>總商品數: {{ totalItems }}</h2>
    <h2>總金額: {{ totalMoney }}</h2>
    <!-- 操作按鈕：加入商品、清空 -->
    <button @click="addItem({id: 2, name: 'bala', price: 45, quintity: 2})">加入bala</button>
    <button @click="addItem({id: 1, name: 'apple', price: 35, quintity: 3})">加入apple</button>
    <button @click="clearCart()">清空</button>
    <!-- 商品清單：列出購物車內容 -->
    <ul>
        <li v-for="item in items" :key="item.id">
            {{ item.name }} x {{ item.quintity }} = {{ item.quintity * item.price }}
            <button @click="increaseQuintity(item.id)">+</button>
            <button @click="decreaseQuintity(item.id)">-</button>
            <button @click="removeItem(item.id)">刪除</button>
        </li>
    </ul>
  </div>
</template>

<style scoped></style>