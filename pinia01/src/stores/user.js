import { defineStore } from "pinia";
import { ref } from "vue";



export const useUserStore = defineStore('user', () => {
    const isLogIn = ref(false)
    const user = ref(null)

    function login(userData){
        if(userData){
            isLogIn.value = true
            user.value = userData
        }
    }

    function logout(){
        isLogIn.value = false
        user.value = null
    }

    return {isLogIn, user, login, logout}
})