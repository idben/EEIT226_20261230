<script setup>
import { watchEffect } from 'vue';
import { RouterLink, useRoute } from 'vue-router';

const route = useRoute()

watchEffect(()=>{
    console.log(`透過AJAX技術, 呼叫API, 傳入參數 ${route.params.id}, 取得相對應文章`);
    
})
</script>
<template>
    <div>
        <h1>文章詳情</h1>
        <h3>文章 ID：{{ route.params.id }}</h3>
        <p>目前路徑：{{ route.path }}</p>
        <hr>
        <nav>
            <RouterLink :to="{name: 'article', params: {id: 1}}">文章 1</RouterLink>
            <span> | </span>
            <RouterLink :to="{name: 'article', params: {id: 2}}">文章 2</RouterLink>
            <span> | </span>
            <RouterLink :to="{name: 'article', params: {id: 3}}">文章 3</RouterLink>
        </nav>
    </div>
</template>
<style scoped></style>