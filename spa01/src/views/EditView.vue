<script setup>
import { ref } from 'vue';
import { onBeforeRouteLeave } from 'vue-router';


const formData = ref('')
const isSaved = ref(true)

const handleInput = (event) => {
    // 事件觸發的對象
    // event.target
    // 事件註冊的對象
    // event.currentTartget
    // 事件觸發的對象 .value 取得欄位值
    formData.value = event.target.value
    isSaved.value = false
}

const handleSave = () => {
    isSaved.value = true
    alert('已儲存')
}

// (元件內)導航守衛
onBeforeRouteLeave(() => {
    if(!isSaved.value){
        const answer = confirm('有未儲存的變更，確定離開？')
        if(!answer) return false
    }
})
</script>
<template>
    <div>
        <h1>編輯頁面</h1>
        <input :value="formData" @input="handleInput" type="text" placeholder="輸入一些內容" />
        <button @click="handleSave">儲存</button>
        <p v-if="!isSaved" class="text-red">尚未儲存...</p>
    </div>
</template>
<style scoped>
.text-red{
    color: red;
}
</style>