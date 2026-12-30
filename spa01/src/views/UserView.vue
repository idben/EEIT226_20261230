<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router';

</script>

<script setup></script>
<template>
    <div>
        <h1>使用者中心</h1>
        <RouterLink to="/user">個人資料</RouterLink> | 
        <RouterLink to="/user/posts">我的文章</RouterLink> | 
        <RouterLink to="/user/settings">設定</RouterLink>
        <RouterView />
    </div>
</template>
<style scoped></style>