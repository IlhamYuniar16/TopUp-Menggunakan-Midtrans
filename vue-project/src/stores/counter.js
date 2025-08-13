import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const cart = ref([])
  function addToCart(product, qty = 1) {
  const existing = cart.value.find(item => item.id === product.id)

  if (existing) {
    existing.qty += qty
  } else {
    cart.value.push({
      id: product.id,
      name: product.name,
      price: product.price,
      icon: product.icon,
      qty,
      userId: product.userId,
      server: product.server,
      nameUser: product.nameUser
    })
  }
}
  function removeFromCart(productId) {
    cart.value = cart.value.filter(item => item.id !== productId)
  }
  function clearCart() {
    cart.value = []
  }
  const totalPrice = computed(() =>
    cart.value.reduce((sum, item) => sum + item.price * item.qty, 0)
  )
  const totalItems = computed(() =>
    cart.value.reduce((sum, item) => sum + item.qty, 0)
  )

  return {
    cart,
    addToCart,
    removeFromCart,
    clearCart,
    totalPrice,
    totalItems,
  }
})


export const useDarkMode = defineStore('dark', () => {
  const dark = ref(localStorage.theme === 'dark')
  if (dark.value) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
  function darkMode1() {
    dark.value = !dark.value
  }
  watch(dark, (val) => {
    if (val) {
      localStorage.theme = 'dark'
      document.documentElement.classList.add('dark')
    } else {
      localStorage.theme = 'light'
      document.documentElement.classList.remove('dark')
    }
  })

  return {
    dark,
    darkMode1
  }
})