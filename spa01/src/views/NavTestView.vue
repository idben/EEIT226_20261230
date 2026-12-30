<script setup>
import { useRouter } from 'vue-router';


const router = useRouter()

const goAbout = () => {
    router.push('/about')
}

const goBack = () => {
    router.back()
}

const goArticle = () => {
    router.push({name: 'article', params: {id: 99}})
}
</script>
<template>
    <div>
        <h1>程式化導航測試</h1>
        <button @click="goAbout">用 JS 跳到關於頁</button>
        <button @click="goBack">返回上一頁</button>
        <button @click="goArticle">跳到文章 99</button>
        <button @click="router.push({name: 'article', params: {id: 666}})">跳到文章 666</button>
    </div>
</template>
<style scoped></style>