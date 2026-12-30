import { defineStore } from "pinia";
import { computed, ref, watch } from "vue";
import { useUserStore } from "./user";



export const useCartStore2 = defineStore('cart2', () => {
    // state, getter, action
    // return { state, getter, action }

    const userStore = useUserStore()

    const discount = computed(() => {
        return userStore.isLogIn ? 0.9 : 1
    })

    const fakeData = [
        {
            id: 1,
            name: 'apple',
            price: 35,
            quintity: 3
        }
    ]

    const storeKey = 'vue05Test04Cart'
    const savedCart = localStorage.getItem(storeKey)

    const items = ref(savedCart ? JSON.parse(savedCart): [])

    const totalItems = computed(() => {
        return items.value.reduce((sum, item) => {
            return sum + item.quintity
        }, 0)
    })

    const totalMoney = computed(() => {
        const subtotal = items.value.reduce((sum, item) => {
            return sum + item.quintity * item.price
        }, 0)

        return Math.round(subtotal * discount.value)
    })

    const isEmpty = computed(() => items.value.length === 0)

    function addItem(product){
        const existing = items.value.find((item) => item.id === product.id)
        if(existing){
            existing.quintity += product.quintity
        }else{
            items.value.push(product)
        }
    }

    function removeItem(productID){
        const index = items.value.findIndex((item) => item.id === productID)
        if(index > -1) items.value.splice(index, 1)
    }

    function increaseQuintity(productID){
        const item = items.value.find((item) => item.id === productID)
        if(item) item.quintity++
    }

    function decreaseQuintity(productID){
        const item = items.value.find((item) => item.id === productID)
        if(item && item.quintity > 1) item.quintity--
    }

    function clearCart(){
        items.value = []
    }

    watch(items, (newItems) => {
        localStorage.setItem(storeKey, JSON.stringify(newItems))
    }, {deep: true})

    return {
        items, totalItems, totalMoney, isEmpty, discount,
        addItem, removeItem, clearCart, increaseQuintity, decreaseQuintity
    }
})


// 購物車可能的架構
// [
//     {
//         id: 1,
//         name: 'apple',
//         price: 30,
//         quantity: 3
//     },
//     {
//         id: 2,
//         name: 'banana',
//         price: 10,
//         quantity: 3
//     }
// ]