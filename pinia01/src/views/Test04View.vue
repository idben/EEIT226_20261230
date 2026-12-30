<script setup>
import { useCartStore2 } from '@/stores/cart2';
import { useUserStore } from '@/stores/user';
import { storeToRefs } from 'pinia';


const cartStore = useCartStore2()
const userStore = useUserStore()
const { items, totalItems, totalMoney, discount } = storeToRefs(cartStore)
const { addItem, removeItem, increaseQuintity, decreaseQuintity, clearCart} = cartStore
const { login, logout } = userStore
const { user, isLogIn } = storeToRefs(userStore)
</script>
<template>
  <div>
    <h1>購物車測試 4: Store 中使用 另一個 Store</h1>
    <!-- 狀態顯示：商品數與總金額 -->
    <h3>登入狀態: {{ isLogIn ? '登入' : '未登入' }}</h3>
    <h3>折扣: {{ discount === 1 ? '無' : `${discount * 10}折` }}</h3>

    <button @click="login({name: '小明'})">登入</button>
    <button @click="logout()">登出</button>
    <hr>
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