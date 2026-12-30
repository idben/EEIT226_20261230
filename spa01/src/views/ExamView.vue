<script setup>
import { useRoute } from 'vue-router';

const route = useRoute()
</script>
<template>
    <div>
        <h1>自己44看</h1>
        <h2>sub: {{route.params.sub}}</h2>
        <h3>ch:  {{route.params.ch}}</h3>
    </div>
</template>
<style scoped></style>