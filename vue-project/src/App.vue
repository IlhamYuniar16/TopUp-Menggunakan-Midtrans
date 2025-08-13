<!-- <script setup>
import axios from 'axios'
import {onMounted, ref} from 'vue'

const dataMe = ref([])
const nama = ref('')
const harga = ref(0)
const stock = ref(0)

async function dataProduct() {
  const response = await axios.get('http://localhost:3000/product')
  dataMe.value = response.data.data
  console.log(response.data)
}

async function addProduct() {
  const addData = {name: nama.value, price: harga.value, stock:stock.value}
  const response = await axios.post('http://localhost:3000/product', addData)
  dataMe.value = response.data
  console.log(response.data)
  nama.value = ''
  harga.value = 0
  stock.value = 0
  dataProduct()
}

async function deleteProduct(name) {
  const response = await axios.delete(`http://localhost:3000/product/${name}`)
  dataMe.value = response.data
  console.log(response.data)
  await dataProduct()
}

onMounted(() => {
  dataProduct()
})

</script>

<template>
<main>
<h1 class="font-bold text-2xl mb-4">List Barang</h1>
<table border="1" class="border-collapse w-full">
  <thead>
    <tr>
      <th class="border p-2">ID</th>
      <th class="border p-2">Nama Barang</th>
      <th class="border p-2">Harga</th>
      <th class="border p-2">Stock</th>
      <th class="border p-2">Aksi</th>
    </tr>
  </thead>
  <tbody>
    <tr v-for="item in dataMe" :key="item.id">
      <td class="border p-2">{{ item.id }}</td>
      <td class="border p-2">{{ item.name }}</td>
      <td class="border p-2">{{ item.price }}</td>
      <td class="border p-2">{{ item.stock }}</td>
      <td class="border p-2 text-center">
        <button @click="deleteProduct(item.id)" class="bg-red-500 text-white px-2 py-1 rounded">
          Delete
        </button>
      </td>
    </tr>
  </tbody>
</table>

  <div>
    <h1>Tambah Barang</h1>
<form @submit.prevent="addProduct" class="flex flex-col items-start gap-2">
    <input type="text" placeholder="Nama Barang" v-model="nama">
    <input type="number" placeholder="Harga Barang" v-model="harga">
    <input type="number" placeholder="Stock Barang" v-model="stock">
    <button type="submit">Tambah</button>
  </form>
  </div>
</main>
</template>


 -->



<template>
  <RouterView/>
</template>