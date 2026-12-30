import api from "./index.js";

// 取得產品列表
export const getProducts = async () => {
    const res = await api.get('/products')
    return res.data
}

// 取得產品
export const getProduct = async (id) => {
    const res = await api.get(`/products/${id}`)
    return res.data
}

// 取得分類列表
export const getCategories = async () => {
    const res = await api.get('/products/category-list')
    return res.data
}

// 由分類取得產品列表
export const getProductsByCategory = async (category) => {
    const res = await api.get(`/products/category/${category}`)
    return res.data
}