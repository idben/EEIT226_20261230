<script setup>
// 匯入 Vue 功能與 Axios
import axios from 'axios';
import { onMounted, ref } from 'vue';

// 宣告響應式狀態
const products = ref([])

// 定義取得商品的函式
const fetchProducts = async () => {
    const res = await axios.get('https://dummyjson.com/products')
    products.value = res.data
    console.log(products.value);
    
}

// 元件掛載後呼叫 API
onMounted(() => {
    fetchProducts()
})

</script>

<template>
    <!-- 標題與商品列表 -->
    <div>
        <h1>商品列表</h1>
        <ul>
            <li v-for="item in products.products" :key="item.id">
                <img :src="item.thumbnail" alt=""><br>
                {{ item.title }} - ${{ item.price }}
            </li>
        </ul>
    </div>
</template>

<style scoped>
img{
    width: 100px;
    height: 100px;
    object-fit: cover;
}
</style>
