<template>
  <div class="dark:bg-primary bg-gray-100 transition-all duration-300">
    <header class="dark:text-white transition-all duration-300 bg-backdropblack pb-1 lg:sticky lg:top-0 lg:z-100 text-sm">
      <main class="container justify-center flex m-auto h-20">
        <div class="flex items-center gap-5 ">
          <div class="">
            <img class="w-20 h-20" src="../assets/img/logoMee.png" alt="">
          </div>
          <div class="flex border-gray-500 rounded-lg pl-2 py-1.5 transition-all duration-300 bg-gray-200 dark:bg-secondary">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6"><path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" /></svg>
            <input class="w-230 outline-none pl-4" type="text" placeholder="Cari game atau diamond" v-model="search">
          </div>
          <div>
            <button class="flex items-center gap-2 border px-4 py-1.5 rounded-lg"><img class="w-5 h-3" src="https://flagcdn.com/w40/id.png" alt="Bendera Indonesia"><p>🇮🇩</p></button>
          </div>
        </div>
      </main>
      <main class="font-semibold">
        <div class="gap-20 container m-auto justify-around flex">
          <div class="flex gap-10">
            <div>
              <h1 class="cursor-pointer flex items-center gap-1 content1 hover:text-three">
                <div class="w-6 h-6 hover:rotate-3">
                  <svg class="hover:rotate-3 content2" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 512 512" width="512" height="512" preserveAspectRatio="xMidYMid meet" style="width: 100%; height: 100%; transform: translate3d(0px, 0px, 0px); content-visibility: visible;"><defs><clipPath id="__lottie_element_2"><rect width="512" height="512" x="0" y="0"></rect></clipPath></defs><g clip-path="url(#__lottie_element_2)"><g transform="matrix(1,0,0,1,255.9499969482422,300.70001220703125)" opacity="1" style="display: block;"><path stroke-linecap="round" stroke-linejoin="round" fill-opacity="0" stroke="rgb(255,255,255)" stroke-opacity="1" stroke-width="30.72" d=" M82.3,-140.01 C82.3,-140.01 -82.4,-140.01 -82.4,-140.01 C-139.8,-140.01 -175.8,-99.4 -175.8,-41.8 C-175.8,-41.8 -175.8,51.2 -175.8,51.2 C-175.8,108.7 -140,149.4 -82.4,149.4 C-82.4,149.4 82.3,149.4 82.3,149.4 C139.9,149.4 175.7,108.8 175.7,51.2 C175.7,51.2 175.7,-41.8 175.7,-41.8 C175.8,-99.4 139.9,-140.01 82.3,-140.01z"></path><g opacity="1" transform="matrix(1,0,0,1.0000078678131104,0,-0.0010986328125)"><g opacity="1" transform="matrix(1.0000066757202148,0,0,1,0,0)"></g></g></g><g transform="matrix(1,0,0,1,255.84999084472656,139.60000610351562)" opacity="0.4" style="display: block;"><path stroke-linecap="round" stroke-linejoin="round" fill-opacity="0" stroke="rgb(255,255,255)" stroke-opacity="1" stroke-width="30.72" d=" M79.3,21.01 C79.3,-22.79 43.8,-58.29 0,-58.29 C-43.8,-58.29 -79.3,-22.79 -79.3,21.01"></path><g opacity="1" transform="matrix(1,0,0,1.0000078678131104,0,-0.00238037109375)"><g opacity="1" transform="matrix(1.0000066757202148,0,0,1,0,0)"></g></g></g><g transform="matrix(1,0,0,1,256,256)" opacity="0.4" style="display: block;"><path stroke-linecap="round" stroke-linejoin="round" fill-opacity="0" stroke="rgb(255,255,255)" stroke-opacity="1" stroke-width="30.72" d=" M-63.8,-7.25 C-62.3,7.55 -55.4,20.85 -45.6,30.95 C-33.8,42.55 -17.7,49.75 0,49.75 C33.1,49.75 60.2,24.85 63.8,-7.25"></path><g opacity="1" transform="matrix(1,0,0,1.0000078678131104,0,-0.0014495849609375)"><g opacity="0.4" transform="matrix(1.0000066757202148,0,0,1,0,0)"><g opacity="1" transform="matrix(1,0,0,1,0,0)"></g></g></g></g></g></svg>
                </div>
              TopUp</h1>
            </div>
            <div>
              <h1 class="cursor-pointer flex items-center gap-1 hover:text-three">
                <div class="w-6 h-6 hover:rotate-3">
                  <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 512 512" width="512" height="512" preserveAspectRatio="xMidYMid meet" style="width: 100%; height: 100%; transform: translate3d(0px, 0px, 0px); content-visibility: visible;"><defs><clipPath id="__lottie_element_13"><rect width="512" height="512" x="0" y="0"></rect></clipPath><clipPath id="__lottie_element_24"><path fill="#ffffff" clip-rule="nonzero" d=" M-57.91999816894531,-221 C-57.91999816894531,-221 -274.9200134277344,-221 -274.9200134277344,-221 C-274.9200134277344,-221 -274.9200134277344,227 -274.9200134277344,227 C-274.9200134277344,227 -57.91999816894531,227 -57.91999816894531,227 C-57.91999816894531,227 -57.91999816894531,-221 -57.91999816894531,-221" fill-opacity="1"></path></clipPath></defs><g clip-path="url(#__lottie_element_13)"><g clip-path="url(#__lottie_element_24)" transform="matrix(1,0,0,1,252.9199981689453,256)" opacity="1" style="display: block;"><g opacity="1" transform="matrix(1,0,0,1,0,0)"><path stroke-linecap="round" stroke-linejoin="round" fill-opacity="0" stroke="rgb(255,255,255)" stroke-opacity="1" stroke-width="29.6" d=" M-86.71099853515625,-183.90199279785156 C-86.71099853515625,-183.90199279785156 85.83599853515625,-184.32000732421875 85.83599853515625,-184.32000732421875 C146.14500427246094,-184.45899963378906 183.78399658203125,-141.98399353027344 183.92300415039062,-81.71499633789062 C183.92300415039062,-81.71499633789062 184.3000030517578,80.83799743652344 184.3000030517578,80.83799743652344 C184.43899536132812,141.10899353027344 147.02000427246094,183.76300048828125 86.69200134277344,183.90199279785156 C86.69200134277344,183.90199279785156 -85.83499908447266,184.32000732421875 -85.83499908447266,184.32000732421875 C-146.16400146484375,184.45899963378906 -183.78199768066406,141.98399353027344 -183.92100524902344,81.71499633789062 C-183.92100524902344,81.71499633789062 -184.3000030517578,-80.86000061035156 -184.3000030517578,-80.86000061035156 C-184.43899536132812,-141.10899353027344 -146.83999633789062,-183.76300048828125 -86.71099853515625,-183.90199279785156z"></path><g opacity="1" transform="matrix(1,0,0,1,0,0)"></g></g></g><g transform="matrix(1,0,0,1,252.9199981689453,256)" opacity="1" style="display: block;"><g opacity="1" transform="matrix(1,0,0,1,0,0)"><path stroke-linecap="round" stroke-linejoin="round" fill-opacity="0" stroke="rgb(255,255,255)" stroke-opacity="1" stroke-width="30.72" d=" M-7.0329999923706055,184.12899780273438 C-47.53900146484375,184.2270050048828 -85.83499908447266,184.32000732421875 -85.83499908447266,184.32000732421875 C-146.16400146484375,184.45899963378906 -183.78199768066406,141.98399353027344 -183.92100524902344,81.71499633789062 C-183.92100524902344,81.71499633789062 -184.3000030517578,-80.86000061035156 -184.3000030517578,-80.86000061035156 C-184.43899536132812,-141.10899353027344 -146.83999633789062,-183.76300048828125 -86.71099853515625,-183.90199279785156 C-86.71099853515625,-183.90199279785156 -86.71099853515625,-183.90199279785156 -86.71099853515625,-183.90199279785156 C-86.71099853515625,-183.90199279785156 85.83599853515625,-184.32000732421875 85.83599853515625,-184.32000732421875 C146.14500427246094,-184.45899963378906 183.78399658203125,-141.98399353027344 183.92300415039062,-81.71499633789062 C183.92300415039062,-81.71499633789062 183.9720001220703,-60.584999084472656 184.03500366210938,-33.5620002746582"></path><g opacity="1" transform="matrix(1,0,0,1,0,0)"></g></g></g><g transform="matrix(1,0,0,1,252.8979949951172,150.09100341796875)" opacity="0.4" style="display: block;"><g opacity="1" transform="matrix(1,0,0,1,0,0)"><path stroke-linecap="round" stroke-linejoin="round" fill-opacity="0" stroke="rgb(255,255,255)" stroke-opacity="1" stroke-width="30.72" d=" M57.91999816894531,-78.41100311279297 C57.91999816894531,-78.41100311279297 58.257999420166016,58.073001861572266 58.257999420166016,58.073001861572266 C58.257999420166016,58.073001861572266 0.2590000033378601,39.185001373291016 0.2590000033378601,39.185001373291016 C0.2590000033378601,39.185001373291016 -58.07899856567383,58.4109992980957 -58.07899856567383,58.4109992980957 C-58.07899856567383,58.4109992980957 -58.257999420166016,-77.89299774169922 -58.257999420166016,-77.89299774169922"></path><g opacity="1" transform="matrix(1,0,0,1,0,0)"></g></g></g><g transform="matrix(0.7071067690849304,-0.7071067690849304,0.7071067690849304,0.7071067690849304,219.64642333984375,360.39306640625)" opacity="1" style="display: block;"><path stroke-linecap="round" stroke-linejoin="round" fill-opacity="0" stroke="rgb(255,255,255)" stroke-opacity="1" stroke-width="30.72" d=" M107.65499877929688,150.28700256347656 C71.5260009765625,150.28700256347656 42.233001708984375,120.99400329589844 42.233001708984375,84.86499786376953 C42.220001220703125,48.722999572753906 71.51300048828125,19.43000030517578 107.65499877929688,19.44300079345703 C143.78399658203125,19.44300079345703 173.07699584960938,48.736000061035156 173.07699584960938,84.86499786376953 C173.07699584960938,120.99400329589844 143.78399658203125,150.28700256347656 107.65499877929688,150.28700256347656z M107.6449966430664,150.27699279785156 C107.6449966430664,150.27699279785156 107.64800262451172,200.41200256347656 107.64800262451172,200.41200256347656"></path><g opacity="1" transform="matrix(1,0,0,1,0,0)"></g></g></g></svg>
                </div>
              CekTransaksi</h1>
            </div>
            <div>
              <h1 class="cursor-pointer flex items-center gap-1 hover:text-three">
                <div class="w-6 h-6 hover:rotate-3">
                  <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 512 512" width="512" height="512" preserveAspectRatio="xMidYMid meet" style="width: 100%; height: 100%; transform: translate3d(0px, 0px, 0px); content-visibility: visible;"><defs><clipPath id="__lottie_element_27"><rect width="512" height="512" x="0" y="0"></rect></clipPath></defs><g clip-path="url(#__lottie_element_27)"><g transform="matrix(1,0,0,1,255.99000549316406,133.4010009765625)" opacity="0.4" style="display: block;"><path stroke-linecap="round" stroke-linejoin="round" fill-opacity="0" stroke="rgb(255,255,255)" stroke-opacity="1" stroke-width="30.72" d=" M-8.01,-56.9 C-8.01,-56.9 -21.21,-30.4 -21.21,-30.4 C-22.51,-27.8 -25.01,-26 -27.91,-25.6 C-27.91,-25.6 -57.61,-21.3 -57.61,-21.3 C-62.41,-20.7 -65.81,-16.3 -65.21,-11.4 C-64.91,-9.4 -64.01,-7.6 -62.61,-6.2 C-62.61,-6.2 -41.11,14.4 -41.11,14.4 C-39.01,16.4 -38.01,19.3 -38.51,22.2 C-38.51,22.2 -43.61,51.3 -43.61,51.3 C-44.41,56.2 -41.11,60.7 -36.21,61.5 C-34.31,61.8 -32.31,61.5 -30.61,60.6 C-30.61,60.6 -4.11,46.8 -4.11,46.8 C-1.51,45.4 1.59,45.4 4.19,46.8 C4.19,46.8 30.69,60.6 30.69,60.6 C34.99,62.9 40.39,61.2 42.69,56.9 C43.59,55.2 43.89,53.2 43.59,51.3 C43.59,51.3 38.49,22.2 38.49,22.2 C37.99,19.3 38.99,16.4 41.09,14.4 C41.09,14.4 62.59,-6.2 62.59,-6.2 C66.09,-9.6 66.19,-15.1 62.79,-18.6 C61.39,-20 59.59,-21 57.59,-21.2 C57.59,-21.2 27.89,-25.5 27.89,-25.5 C24.99,-25.9 22.49,-27.7 21.19,-30.3 C21.19,-30.3 7.89,-56.8 7.89,-56.8 C5.59,-61.2 0.19,-62.9 -4.21,-60.6 C-5.81,-59.9 -7.11,-58.5 -8.01,-56.9z"></path><g opacity="1" transform="matrix(1,0,0,1,0,0)"><g opacity="1" transform="matrix(1,0,0,1,0,0)"><g opacity="1" transform="matrix(-1,0,0,1,0,0)"></g></g></g></g><g transform="matrix(1,0,0,1,256,256)" opacity="1" style="display: block;"><path stroke-linecap="round" stroke-linejoin="round" fill-opacity="0" stroke="rgb(255,255,255)" stroke-opacity="1" stroke-width="30.72" d=" M-57.79999923706055,54.20000076293945 C-57.79999923706055,54.20000076293945 -144.5,54.20000076293945 -144.5,54.20000076293945 C-160.5,54.20000076293945 -173.5,67.19999694824219 -173.5,83.19999694824219 C-173.5,83.19999694824219 -173.5,155.39999389648438 -173.5,155.39999389648438 C-173.5,171.3000030517578 -160.5,184.39999389648438 -144.5,184.39999389648438 C-144.5,184.39999389648438 144.5,184.39999389648438 144.5,184.39999389648438 C160.39999389648438,184.39999389648438 173.5,171.39999389648438 173.5,155.39999389648438 C173.5,155.39999389648438 173.5,121.69999694824219 173.5,121.69999694824219 C173.5,105.69999694824219 160.5,92.69999694824219 144.5,92.69999694824219 C144.5,92.69999694824219 57.79999923706055,92.69999694824219 57.79999923706055,92.69999694824219 M57.79999923706055,184.3000030517578 C57.79999923706055,184.3000030517578 57.79999923706055,20.5 57.79999923706055,20.5 C57.79999923706055,4.5 44.79999923706055,-8.5 28.799999237060547,-8.5 C28.799999237060547,-8.5 -28.899999618530273,-8.5 -28.899999618530273,-8.5 C-44.79999923706055,-8.5 -57.900001525878906,4.5 -57.900001525878906,20.5 C-57.900001525878906,20.5 -57.900001525878906,184.3000030517578 -57.900001525878906,184.3000030517578"></path><g opacity="1" transform="matrix(1,0,0,1,0,0)"></g></g></g></svg>
                </div>
              Leaderboard</h1>
            </div>
          </div>
          <div class="flex gap-10">
            <h1 class="flex gap-2"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
    <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 9V5.25A2.25 2.25 0 0 1 10.5 3h6a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 16.5 21h-6a2.25 2.25 0 0 1-2.25-2.25V15M12 9l3 3m0 0-3 3m3-3H2.25" />
  </svg>Masuk</h1>
            <h1 class="flex gap-2"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
    <path stroke-linecap="round" stroke-linejoin="round" d="M18 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0ZM3 19.235v-.11a6.375 6.375 0 0 1 12.75 0v.109A12.318 12.318 0 0 1 9.374 21c-2.331 0-4.512-.645-6.374-1.766Z" />
  </svg>Daftar</h1>
          </div>
        </div>
      </main>
    </header>
  
    <!-- Content gambar -->
    <div class="h-150 bg-gray-100 transition-all duration-300 dark:bg-primary justify-center items-center flex">
      <div class="relative w-[1400px] object-cover h-[520px] overflow-hidden rounded-xl">
        <div class="flex h-full transition-transform duration-500 ease-in-out" :style="{ transform: `translateX(-${currentIndex * 100}%)` }">
          <div v-for="(img, index) in images" :key="index" class="w-full flex-shrink-0">
            <img :src="img" class="w-full h-full object-cover" />
          </div>
        </div>
          <button @click="prevImage" class="absolute cursor-pointer left-2 top-1/2 -translate-y-1/2 bg-white/50 p-2 rounded-full hover:bg-white">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" /></svg>
          </button>
          <button @click="nextImage" class="absolute right-2 cursor-pointer top-1/2 -translate-y-1/2 bg-white/50 p-2 rounded-full hover:bg-white">
           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6"><path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" /></svg>
          </button>
      </div>
    </div>
    <div>
      <Page1/>
    </div>
  </div>

</template>

<script setup>
import Page1 from '@/components/page1.vue'
import { ref, onMounted, onUnmounted } from 'vue'
import img1 from '../assets/img/iklan1.jpg'
import img2 from '../assets/img/iklan2.jpg'
import img3 from '../assets/img/iklan3.jpeg'

const images = [img1, img2, img3]

const currentIndex = ref(0)
let intervalId = null

const nextImage = () => {
  currentIndex.value = (currentIndex.value + 1) % images.length
}

const prevImage = () => {
  currentIndex.value = (currentIndex.value - 1 + images.length) % images.length
}

const startAutoSlide = () => {
  intervalId = setInterval(nextImage, 3000)
}

const stopAutoSlide = () => {
  clearInterval(intervalId)
}

onMounted(startAutoSlide)
onUnmounted(stopAutoSlide)


</script>