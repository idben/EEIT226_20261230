import { defineStore } from "pinia";
import { computed, ref } from "vue";



export const useUserStore = defineStore('user', () => {

    const storeKey = 'vue05Test04User'
    const savedUser = localStorage.getItem(storeKey)
    const user = ref(savedUser ? JSON.parse(savedUser) : null)
    const isLogIn = computed(() => user.value)
    

    function login(userData){
        if(userData){
            user.value = userData
            localStorage.setItem(storeKey, JSON.stringify(userData))
        }
    }

    function logout(){
        user.value = null
        localStorage.removeItem(storeKey)
    }

    return {isLogIn, user, login, logout}
})