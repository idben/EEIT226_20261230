<script setup>
// 匯入 Vue 功能與 Axios
import { onMounted, ref } from 'vue';
import { getProduct, getProducts } from './api/products';

// 宣告響應式狀態
const products = ref([])
const selectedProduct = ref(null)

// 定義取得商品的函式
const fetchProducts = async () => {
    products.value = await getProducts()
    console.log(products);
}

const showBig = async (id) => {
    selectedProduct.value = await getProduct(id)
    console.log(selectedProduct.value);
    
}

// 元件掛載後呼叫 API
onMounted(() => {
    fetchProducts()
})

</script>

<template>
    <!-- 標題與商品列表 -->
    <h1>商品列表</h1>
    <div class="all">
        <ul>
            <li @click="showBig(item.id)" v-for="item in products.products" :key="item.id">
                <img :src="item.thumbnail" alt=""><br>
                {{ item.title }}
            </li>
        </ul>
        <div v-if="selectedProduct" class="big">
            <img :src="selectedProduct.images[0]" alt="">
            <h2>{{ selectedProduct.title }}</h2>
            <h3>${{ selectedProduct.price }}</h3>
            <h3>category: {{ selectedProduct.category }}</h3>
        </div>
    </div>

</template>

<style scoped>
.all{
    display: flex;
}
ul img{
    width: 100px;
    height: 100px;
    object-fit: cover;
}
.big img{
    height: 300px;
}
</style>
