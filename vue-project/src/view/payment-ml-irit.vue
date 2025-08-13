<template>
    <div class="dark:bg-primary bg-gray-100 transition-all duration-300">
    <header class="dark:text-white  transition-all duration-300 bg-backdropblack pb-1 fixed w-full top-0 z-100 text-sm">
      <main class="container justify-center flex m-auto h-20">
        <div class="flex items-center gap-5 ">
          <div class="">
            <img class="w-20 h-20" src="../assets/img/logoMee.png" alt="">
          </div>
          <div class="flex border-gray-500 rounded-lg pl-2 py-1.5 bg-gray-200 transition-all duration-300 dark:bg-secondary">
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
  
    <!-- Content Gambar -->
     <div class="pt-27">
        <img class="w-full h-100 object-cover" src="../assets/img/iklanMLBB.jpg">
     </div>
  </div>
  <section class=" bg-gray-200 dark:bg-utama transition-all duration-300 w-full h-50 relative dark:border-b-2 dark:border-black">
    <!-- <div class="absolute inset-0 bg-gradient-to-br from-[#5492c1] to-[#3b4ab8]"></div> -->
    <div class="absolute  inset-0 bg-[repeating-linear-gradient(135deg,rgba(255,255,255,222)_0px,rgba(255,255,255,222)_4px,transparent_4px,transparent_150px)] dark:bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.08)_0px,rgba(255,255,255,0.08)_4px,transparent_4px,transparent_150px)]" ></div>
    <main class="mx-100 flex gap-15 justify-start items-center-safe transition-all duration-300 dark:text-white">
      <img class="relative -top-15 hover:transition-all hover:duration-300 duration-300 ease-in-out cursor-pointer translate-z-0 rotate-x-0 rotate-z-0 hover:origin-bottom hover:-rotate-12 hover:-translate-6 rounded-2xl w-50 h-50 object-cover" src="../assets/img/logoMl.webp" alt="">
      <div class="flex flex-col gap-6">
        <div class="flex flex-col">
          <h1 class="font-bold">Mobile Legends</h1>
          <h1 class="text-sm">Moonton</h1>
        </div>
        <div class="flex gap-10 text-sm z-100">
          <h1 class="flex items-center"><img class="w-6" src="../assets/img/lightning.gif" alt="">Proses Cepat</h1>
          <h1 class="flex items-center"><img class="w-6" src="../assets/img/contact-support.gif" alt="">Layanan Chat 24/7</h1>
          <h1 class="flex items-center"><img class="w-5" src="../assets/img/secure.gif" alt="">Pembayaran Aman</h1>
        </div>
      </div>
    </main>
  </section>

  <section class="dark:bg-primary transition-all duration-300 bg-gray-100 px-95 dark:text-white">
    <main class="flex gap-5">
      <div class="space-y-5">
        <div class=" flex flex-col transition-all duration-300 bg-gray-200 dark:bg-card-two rounded-xl">
          <div class="dark:bg-card-one bg-gray-300 transition-all duration-300 gap-5 rounded-t-xl items-center w-200 h-10 flex">
            <h1 class="bg-three px-4 py-2 rounded-tl-xl font-bold text-white">1</h1>
            <h1 class="dark:text-white text-sm transition-all duration-300 font-bold">Masukan Data Akun</h1>
          </div>
          <div class="flex gap-10 items-center justify-center mt-5 pb-5">
            <div class="flex flex-col gap-1">
              <div class="flex gap-2 items-center">
                <span class="text-sm dark:text-white transition-all duration-300">ID</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-4 cursor-pointer"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" /></svg>
              </div>
              <input v-model="userId" type="number" placeholder="Masukan ID Akun" class="text-white w-80 text-sm py-2 pl-3 focus:outline-0 border rounded-lg border-card-one bg-card-one">
            </div>
            <div class="flex flex-col gap-1">
              <span class="text-sm dark:text-white transition-all duration-300">Server</span>
              <input v-model="server" type="number" placeholder="Masukan Server" class="text-white w-80 pl-3 text-sm py-2 focus:outline-0 border rounded-lg border-card-one bg-card-one">
            </div>
          </div>
        </div>
        <div class=" flex flex-col transition-all duration-300 bg-gray-200 dark:bg-card-two rounded-xl">
          <div class="dark:bg-card-one bg-gray-300 gap-5 transition-all duration-300 rounded-t-xl items-center w-200 h-10 flex">
            <h1 class="bg-three transition-all duration-300 px-4 py-2 rounded-tl-xl font-bold text-white">2</h1>
            <h1 class="dark:text-white transition-all duration-300 text-sm font-bold">Pilih Nominal</h1>
          </div>
          <div class="gap-10 items-center justify-center mt-5 pb-5 ">
            <h1 class="pl-5 pb-5 transition-all duration-300 dark:text-white">Special Items ✨</h1>
            <div class="grid grid-cols-3 gap-5 mx-5">
              <div class="bg-backdropblack h-30 shadow-xl shadow-gray-500 rounded-xl cursor-pointer" @click="setActive(item)" :class="activeButton?.name === item.name ? 'border-three border-2' : ''"  v-for="(item, index) in items" :key="item.id" >
                <div class="bg-card-one pl-3 py-4 shadow-lg rounded-t-xl">
                  <span class="text-xs font-bold text-white">{{ item.name }}</span>
                  <div class="flex items-center gap-3">
                    <img class="w-10" :src="item.icon" alt="">
                    <span class="text-sm text-three font-bold ">Rp {{ item.price.toLocaleString() }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="gap-10 items-center justify-center mt-5 pb-5">
            <h1 class="pl-5 pb-5">Top Up Instant✨</h1>
            <div class="grid grid-cols-3 gap-5 mx-5 ">
              <div class="bg-backdropblack h-30 shadow-xl shadow-gray-500 rounded-xl cursor-pointer" @click="setActive(item)" :class="activeButton?.name === item.name ? 'border-three border-2' : ''" v-for="(item, index) in diamond" :key="item.id">
                <div class="bg-card-one pl-3 py-4 shadow-lg rounded-t-xl ">
                  <span class="text-xs font-bold">{{ item.name }}</span>
                  <div class="flex items-center gap-3">
                    <img class="w-10" :src="item.icon" alt="">
                    <span class="text-sm text-three font-bold">Rp {{ item.price.toLocaleString() }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class=" flex flex-col bg-gray-200 dark:bg-card-two rounded-xl">
          <div class="dark:bg-card-one gap-5 bg-gray-300 rounded-t-xl items-center w-200 h-10 flex">
            <h1 class="bg-three px-4 py-2 rounded-tl-xl font-bold text-white">3</h1>
            <h1 class="dark:text-white text-sm font-bold">Masukan Jumlah Pembelian</h1>
          </div>
          <div class="flex gap-5 mt-5 pb-5 mx-7">
            <div class="flex flex-col gap-1">
              <input v-model="quantity" type="number" placeholder="Masukan Jumlah Pembelian" class="text-white w-155 text-sm py-2 pl-3 focus:outline-0 border rounded-lg border-card-one bg-card-one">
            </div>
            <div class="flex gap-5 items-center">
              <div class="bg-three px-2 py-1.5 rounded-lg cursor-pointer" @click="quantity++">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
              </div>
              <div class="bg-three px-2 py-1.5 rounded-lg cursor-pointer" @click="quantity--">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14" /></svg>
              </div>
            </div>
          </div>
        </div>
        <div class=" flex flex-col bg-gray-200 transition-all duration-300 dark:bg-card-two rounded-xl pb-5">
          <div class="dark:bg-card-one gap-5 transition-all duration-300 bg-gray-300 rounded-t-xl items-center w-200 h-10 flex">
            <h1 class="bg-three px-4 py-2 rounded-tl-xl font-bold text-white">4</h1>
            <h1 class="dark:text-white transition-all duration-300 text-sm font-bold">Masukan Nomer Hp</h1>
          </div>
          <div class="flex gap-5 mt-5 pb-5 mx-7">
            <strong class="text-sm">**Nomer ini nantinya akan digunakan saat mengalami kendala dalam pengisian</strong>
          </div>
          <div class="pl-6 flex items-center relative">
    <div>
      <div 
        @click="pilih = !pilih" 
        class="border flex items-center gap-2 px-3 py-1.5 w-28 rounded-lg text-white border-card-one cursor-pointer bg-card-one"
              >
                <img class="w-5 h-3" :src="selectedNegara.flag" :alt="selectedNegara.country">
                <p>{{ selectedNegara.dial_code }}</p>
              </div>
              <div 
                v-if="pilih" 
                class="absolute mt-1 rounded-lg bg-card-two shadow-md w-28 z-10">
                <div 
                  v-for="item in negara" 
                  :key="item.country"
                  @click="pilihNegara(item)"
                  class="flex gap-2 items-center px-3 py-1 hover:bg-utama cursor-pointer"
                >
                  <img class="w-5 h-3" :src="item.flag" :alt="item.country">
                  <span>{{ item.dial_code }}</span>
                </div>
              </div>
            </div>
            <input
            v-model="phoneNumber"
              type="number" 
              placeholder="Masukkan Nomor Anda" 
              class="w-150 text-white text-sm py-2 pl-3 ml-2 focus:outline-0 border rounded-lg border-card-one bg-card-one"
            >
          </div>
        </div>
        <div v-if="activeButton">
          <button @click="submitToCart" class="bg-three px-8 py-2 rounded-xl">Tambahkan</button>
        </div>
      </div>
      <div v-if="modal" class="fixed rounded-lg text-center bg-red-500 px-7 py-3 top-27 z-100 left-200">
        <h2 class="text-sm">Tidak ada User Id dan Server</h2>
        <span class="text-sm">Periksa lagi user id dan server anda</span>
      </div>
      <div v-if="modal1" class="fixed rounded-lg text-center bg-red-500 px-7 py-3 top-27 z-100 left-200">
        <h2 class="text-sm">Mohon isi user Id dan server</h2>
      </div>
      
      <div class="space-y-5" :class="activeIndex ? 'right-86 top-27 fixed w-90' : ''" :style="{ transform: `translateY(${activeY}px)` }">
        <div class="bg-gray-200 shadow-xl dark:bg-card-two px-6 py-4 rounded-2xl">
          <h1 class="font-bold text-2xl pb-2">Ulasan Rating</h1>
          <div class="flex flex-col gap-2">
            <div class="flex gap-5">
              <h1 class="text-4xl font-bold">4.99</h1>
              <div class="flex text-yellow-300">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" class="siz-10 xl:size-11 text-warning"><path fill-rule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z" clip-rule="evenodd"></path></svg>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" class="siz-10 xl:size-11 text-warning"><path fill-rule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z" clip-rule="evenodd"></path></svg>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" class="siz-10 xl:size-11 text-warning"><path fill-rule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z" clip-rule="evenodd"></path></svg>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" class="siz-10 xl:size-11 text-warning"><path fill-rule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z" clip-rule="evenodd"></path></svg>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" class="siz-10 xl:size-11 text-warning"><path fill-rule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z" clip-rule="evenodd"></path></svg>
              </div>
            </div>
            <span class="pl-25 font-bold text-sm">Berdasarkan total 5.88jt rating</span>
          </div>
        </div>
        <div class="flex gap-7 rounded-xl items-center transition-all duration-300 bg-gray-200 shadow-xl dark:bg-card-two py-8 px-4 text-sm">
          <div>
            <svg class="fill-white size-10" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M20 12v-1.707c0-4.442-3.479-8.161-7.755-8.29-2.204-.051-4.251.736-5.816 2.256A7.933 7.933 0 0 0 4 10v2c-1.103 0-2 .897-2 2v4c0 1.103.897 2 2 2h2V10a5.95 5.95 0 0 1 1.821-4.306 5.977 5.977 0 0 1 4.363-1.691C15.392 4.099 18 6.921 18 10.293V20h2c1.103 0 2-.897 2-2v-4c0-1.103-.897-2-2-2z"></path><path d="M7 12h2v8H7zm8 0h2v8h-2z"></path></svg>
          </div>
          <div class="">
            <h1 class="font-bold">Butuh Bantuan?</h1>
            <span>Kamu bisa menghubungi admin disini</span>
          </div>
        </div>
        <div v-if="cartStore.cart.length > 0" :class="activeSize.length > 0 ? 'h-150 overflow-y-scroll scrollbar-hide' : ''" class="mt-5 p-4 border overflow-x-hidden rounded ">
          <h3 class="font-bold mb-3">Produk yang dipilih</h3>
          <div 
            v-for="c in cartStore.cart" 
            :key="c.id" 
            class="flex justify-between border-b py-1 items-center ">
            <div>
              <p>{{ c.name }}</p>
              <small>NickName: {{ c.nameUser }}</small>
            </div>
            <div class="flex items-center gap-3">
              <div>
                <span>{{ c.qty }}x</span>
                <span class="ml-2">Rp {{ (c.price * c.qty).toLocaleString() }}</span>
              </div>
              <button 
                @click="cartStore.removeFromCart(c.id)" 
                class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-xs"
              >
                Hapus
              </button>
            </div>
          </div>
          <p class="mt-3 font-bold">
            Total: Rp {{ cartStore.totalPrice.toLocaleString() }}
          </p>

          <div @click="paymentDiamond()" class="bg-three items-center justify-center mt-3 w-80 py-2 rounded-lg text-sm flex">
            <div class="w-6">
              <svg class="hover:rotate-3 content2" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 512 512" width="512" height="512" preserveAspectRatio="xMidYMid meet" style="width: 100%; height: 100%; transform: translate3d(0px, 0px, 0px); content-visibility: visible;"><defs><clipPath id="__lottie_element_2"><rect width="512" height="512" x="0" y="0"></rect></clipPath></defs><g clip-path="url(#__lottie_element_2)"><g transform="matrix(1,0,0,1,255.9499969482422,300.70001220703125)" opacity="1" style="display: block;"><path stroke-linecap="round" stroke-linejoin="round" fill-opacity="0" stroke="rgb(255,255,255)" stroke-opacity="1" stroke-width="30.72" d=" M82.3,-140.01 C82.3,-140.01 -82.4,-140.01 -82.4,-140.01 C-139.8,-140.01 -175.8,-99.4 -175.8,-41.8 C-175.8,-41.8 -175.8,51.2 -175.8,51.2 C-175.8,108.7 -140,149.4 -82.4,149.4 C-82.4,149.4 82.3,149.4 82.3,149.4 C139.9,149.4 175.7,108.8 175.7,51.2 C175.7,51.2 175.7,-41.8 175.7,-41.8 C175.8,-99.4 139.9,-140.01 82.3,-140.01z"></path><g opacity="1" transform="matrix(1,0,0,1.0000078678131104,0,-0.0010986328125)"><g opacity="1" transform="matrix(1.0000066757202148,0,0,1,0,0)"></g></g></g><g transform="matrix(1,0,0,1,255.84999084472656,139.60000610351562)" opacity="0.4" style="display: block;"><path stroke-linecap="round" stroke-linejoin="round" fill-opacity="0" stroke="rgb(255,255,255)" stroke-opacity="1" stroke-width="30.72" d=" M79.3,21.01 C79.3,-22.79 43.8,-58.29 0,-58.29 C-43.8,-58.29 -79.3,-22.79 -79.3,21.01"></path><g opacity="1" transform="matrix(1,0,0,1.0000078678131104,0,-0.00238037109375)"><g opacity="1" transform="matrix(1.0000066757202148,0,0,1,0,0)"></g></g></g><g transform="matrix(1,0,0,1,256,256)" opacity="0.4" style="display: block;"><path stroke-linecap="round" stroke-linejoin="round" fill-opacity="0" stroke="rgb(255,255,255)" stroke-opacity="1" stroke-width="30.72" d=" M-63.8,-7.25 C-62.3,7.55 -55.4,20.85 -45.6,30.95 C-33.8,42.55 -17.7,49.75 0,49.75 C33.1,49.75 60.2,24.85 63.8,-7.25"></path><g opacity="1" transform="matrix(1,0,0,1.0000078678131104,0,-0.0014495849609375)"><g opacity="0.4" transform="matrix(1.0000066757202148,0,0,1,0,0)"><g opacity="1" transform="matrix(1,0,0,1,0,0)"></g></g></g></g></g></svg>
            </div>
            <button class="">Pesan Sekarang!</button>
          </div>
          <div class="mt-5" id="snap-container"></div>
        </div>
        <div v-else class="">
          <div class="border justify-center items-center flex border-dashed h-30">
            <span class="text-xs">Belum ada produk yang dipilih</span>
          </div>
          <div class="bg-three items-center justify-center mt-3 w-90 py-2 rounded-lg text-sm flex">
            <div class="w-6">
              <svg class="hover:rotate-3 content2" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 512 512" width="512" height="512" preserveAspectRatio="xMidYMid meet" style="width: 100%; height: 100%; transform: translate3d(0px, 0px, 0px); content-visibility: visible;"><defs><clipPath id="__lottie_element_2"><rect width="512" height="512" x="0" y="0"></rect></clipPath></defs><g clip-path="url(#__lottie_element_2)"><g transform="matrix(1,0,0,1,255.9499969482422,300.70001220703125)" opacity="1" style="display: block;"><path stroke-linecap="round" stroke-linejoin="round" fill-opacity="0" stroke="rgb(255,255,255)" stroke-opacity="1" stroke-width="30.72" d=" M82.3,-140.01 C82.3,-140.01 -82.4,-140.01 -82.4,-140.01 C-139.8,-140.01 -175.8,-99.4 -175.8,-41.8 C-175.8,-41.8 -175.8,51.2 -175.8,51.2 C-175.8,108.7 -140,149.4 -82.4,149.4 C-82.4,149.4 82.3,149.4 82.3,149.4 C139.9,149.4 175.7,108.8 175.7,51.2 C175.7,51.2 175.7,-41.8 175.7,-41.8 C175.8,-99.4 139.9,-140.01 82.3,-140.01z"></path><g opacity="1" transform="matrix(1,0,0,1.0000078678131104,0,-0.0010986328125)"><g opacity="1" transform="matrix(1.0000066757202148,0,0,1,0,0)"></g></g></g><g transform="matrix(1,0,0,1,255.84999084472656,139.60000610351562)" opacity="0.4" style="display: block;"><path stroke-linecap="round" stroke-linejoin="round" fill-opacity="0" stroke="rgb(255,255,255)" stroke-opacity="1" stroke-width="30.72" d=" M79.3,21.01 C79.3,-22.79 43.8,-58.29 0,-58.29 C-43.8,-58.29 -79.3,-22.79 -79.3,21.01"></path><g opacity="1" transform="matrix(1,0,0,1.0000078678131104,0,-0.00238037109375)"><g opacity="1" transform="matrix(1.0000066757202148,0,0,1,0,0)"></g></g></g><g transform="matrix(1,0,0,1,256,256)" opacity="0.4" style="display: block;"><path stroke-linecap="round" stroke-linejoin="round" fill-opacity="0" stroke="rgb(255,255,255)" stroke-opacity="1" stroke-width="30.72" d=" M-63.8,-7.25 C-62.3,7.55 -55.4,20.85 -45.6,30.95 C-33.8,42.55 -17.7,49.75 0,49.75 C33.1,49.75 60.2,24.85 63.8,-7.25"></path><g opacity="1" transform="matrix(1,0,0,1.0000078678131104,0,-0.0014495849609375)"><g opacity="0.4" transform="matrix(1.0000066757202148,0,0,1,0,0)"><g opacity="1" transform="matrix(1,0,0,1,0,0)"></g></g></g></g></g></svg>
            </div>
            <button class="">Pesan Sekarang!</button>
          </div>
        </div>
      </div>
    </main>
  </section>
  <!-- Footer -->
  <section>
    <main class="dark:bg-primary transition-all duration-300 bg-gray-100 pt-10 px-95">
        <div class=" flex flex-col rounded-xl">
          <div class="dark:bg-card-one bg-gray-300 transition-all duration-300 gap-5 rounded-t-xl items-center w-295 h-10 flex">
            <h1 class="bg-three px-4 py-2 rounded-tl-xl font-bold text-white">Info</h1>
            <h1 class="dark:text-white transition-all duration-300 text-sm font-bold">Deskripsi Mobile Legends</h1>
          </div>
          <div class="pt-5 space-y-2 text-sm rounded-b-xl transition-all duration-300 dark:bg-card-two bg-gray-200 dark:text-white w-295 pb-5 mb-10">
            <h1 class="pl-8">Top up Diamond Mobile Legends harga paling murah. Cara topup :</h1>
            <ul class="pl-8 flex flex-col gap-2">
              <li>1) Masukkan Data Akun</li>
              <li>2) Pilih Nominal</li>
              <li>3) Masukkan Jumlah</li>
              <li>4) Masukkan Nomer Hp</li>
              <li>5) Click Tambah Pesanan</li>
            </ul>
          </div>
        </div>
    </main>
  </section>

  <main class="px-100 bg-gray-100 transition-all duration-300 dark:bg-utama pt-20">
        <img class="w-20" src="../assets/img/logoMee.png" alt="">
        <div class="dark:text-white flex justify-between">
            <div class="w-100">
                <span class="dark:text-white text-sm">LYNXX STORE adalah tempat top up games yang aman, murah dan terpercaya. Proses cepat 1-3 Detik. Open 24 jam. Payment terlengkap. Jika ada kendala silahkan klik logo CS pada kanan bawah di website ini.</span>
                <div class="flex gap-5 pt-4">
                    <img src="../assets/img/ig.webp" alt="">
                    <img src="../assets/img/tt.webp" alt="">
                    <img src="../assets/img/em.webp" alt="">
                    <img src="../assets/img/yt.webp" alt="">
                </div>
            </div>
            <div class="relative bottom-5">
                <h1 class="text-three font-bold hover:opacity-45 cursor-pointer">Peta Situs</h1>
                <div class="grid gap-7 grid-rows-4 mt-6 text-sm">
                    <span>Beranda</span>
                    <span>Cek Transaksi</span>
                    <span>Hubungi Kami</span>
                    <span>Ulasan</span>
                </div>
            </div>
            <div class="relative bottom-5">
                <h1 class="text-three font-bold hover:opacity-45 cursor-pointer">Dukungan</h1>
                <div class="grid gap-7 grid-rows-4 mt-6 text-sm">
                    <span>Whatsapp</span>
                    <span>Instagram</span>
                    <span>Email</span>
                </div>
            </div>
            <div class="relative bottom-5">
                <h1 class="text-three font-bold hover:opacity-45 cursor-pointer">Legalitas</h1>
                <div class="grid gap-7 grid-rows-4 mt-6 text-sm">
                    <span>Kebijakan Pribadi</span>
                    <span>Syarat dan Ketentuan</span>
                </div>
            </div>
        </div>
    </main>
    <main class="dark:bg-utama transition-all duration-300 bg-gray-100 dark:text-white text-sm px-100 py-20">
        <div class="flex justify-between items-center">
           <span>@ 2025 LYNXXSTORE</span>
           <div>
            <button class="flex border p-2 rounded-xl cursor-pointer" @click="darkMode.darkMode1()">
                <!-- Sun -->
                  <svg v-if="darkMode.dark" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" /></svg>
                <!-- Moon -->
                  <svg v-else xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6"><path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" /></svg>
            </button>
           </div>
        </div>
    </main>

    <!-- Customer Service -->
    <div class="fixed bottom-0 right-40">
        <button class="bg-three text-white fill-white flex gap-2 px-3 py-1 rounded-t-lg cursor-pointer"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path d="M20 12v-1.707c0-4.442-3.479-8.161-7.755-8.29-2.204-.051-4.251.736-5.816 2.256A7.933 7.933 0 0 0 4 10v2c-1.103 0-2 .897-2 2v4c0 1.103.897 2 2 2h2V10a5.95 5.95 0 0 1 1.821-4.306 5.977 5.977 0 0 1 4.363-1.691C15.392 4.099 18 6.921 18 10.293V20h2c1.103 0 2-.897 2-2v-4c0-1.103-.897-2-2-2z"></path><path d="M7 12h2v8H7zm8 0h2v8h-2z"></path></svg>Chat Cs</button>
    </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue';
import { useCartStore, useDarkMode } from '../stores/counter'
import axios from 'axios';
import Icon from '../assets/img/icondm.webp'
import Icons from '../assets/img/icon1.webp'
import Diamond from '../assets/img/dm.webp'
import Diamond1 from '../assets/img/dm1.webp'
import Diamond2 from '../assets/img/dm2.webp'
import Diamond3 from '../assets/img/dm3.webp'
import Diamond4 from '../assets/img/dm4.webp'

const items = ref([
  {id: 1, name: 'Weekly Diamond Pass', price: 28499, icon: Icon},
  {id: 2, name: '2x Weekly Diamond Pass', price: 56998, icon: Icon},
  {id: 3, name: '3x Weekly Diamond Pass', price: 85497, icon: Icon},
  {id: 4, name: '4x Weekly Diamond Pass', price: 113996, icon: Icon},
  {id: 5, name: '5x Weekly Diamond Pass', price: 142495, icon: Icon},
  {id: 6, name: 'Twilight Pass', price: 153547, icon: Icons},
])

const diamond = ref([
  {id: 1, name: '5 (5+0) Diamonds', price: 1539, icon: Diamond},
  {id: 2, name: '10 (9+1) Diamonds', price: 3120, icon: Diamond},
  {id: 3, name: '12 (11+1) Diamonds', price: 3590, icon: Diamond},
  {id: 4, name: '36 (33+3) Diamonds', price: 10397, icon: Diamond},
  {id: 5, name: '50 (46+4) Diamonds', price: 14364, icon: Diamond},
  {id: 6, name: '60 (55+5) Diamonds', price: 17675, icon: Diamond},
  {id: 7, name: '71 (64+7) Diamonds', price: 19998, icon: Diamond1},
  {id: 8, name: '148 (134+14) Diamonds', price: 41586, icon: Diamond1},
  {id: 9, name: '170 (154+16) Diamonds', price: 47174, icon: Diamond1},
  {id: 10, name: '184 (167+17) Diamonds', price: 53193, icon: Diamond1},
  {id: 11, name: '222 (200+22) Diamonds', price: 62378, icon: Diamond1},
  {id: 12, name: '240 (217+23) Diamonds', price: 66159, icon: Diamond1},
  {id: 13, name: '241 (218+23) Diamonds', price: 68076, icon: Diamond2},
  {id: 14, name: '284 (257+27) Diamonds', price: 78826, icon: Diamond2},
  {id: 15, name: '518 (467+51) Diamonds', price: 145549, icon: Diamond2},
  {id: 16, name: '568 (503+65) Diamonds', price: 153527, icon: Diamond2},
  {id: 17, name: '305 (276+29) Diamonds', price: 86291, icon: Diamond2},
  {id: 18, name: '296 (256+40) Diamonds', price: 81855, icon: Diamond2},
  {id: 19, name: '716 (637+79) Diamonds', price: 195132, icon: Diamond3},
  {id: 20, name: '790 (703+87) Diamonds', price: 215925, icon: Diamond3},
  {id: 21, name: '966 (836+130) Diamonds', price: 259908, icon: Diamond3},
  {id: 22, name: '1067 (953+114) Diamonds', price: 293897, icon: Diamond3},
  {id: 23, name: '1358 (1206+152) Diamonds', price: 369471, icon: Diamond3},
  {id: 24, name: '1704 (1509+195) Diamonds', price: 460639, icon: Diamond3},
  {id: 25, name: '5398 (4506+892) Diamonds', price: 1381353, icon: Diamond4},
  {id: 26, name: '6030 (5124+906) Diamonds', price: 1534900, icon: Diamond4},
  {id: 28, name: '7210 (6044+1166) Diamonds', price: 1843403, icon: Diamond4},
  {id: 29, name: '8040 (6832+1208) Diamonds', price: 2046533, icon: Diamond4},
  {id: 30, name: '9660 (8006+1654) Diamonds', price: 2455613, icon: Diamond4},
  {id: 31, name: '20100 (17080+3020) Diamonds', price: 5116333, icon: Diamond4},
])

const dataUser = ref([
  {userId: 123456, server: 2222, name: 'Lynxx'},
  {userId: 654321, server: 2323, name: 'Angga'},
  {userId: 980921, server: 4444, name: 'Bestari'},
  {userId: 123101, server: 1234, name: 'Clara'},
  {userId: 123456, server: 2222, name: 'Cristian'},
])

const negara = ref([
  {
    country: "Indonesia",
    flag: "https://flagcdn.com/w40/id.png",
    dial_code: "+62"
  },
  {
    country: "Malaysia",
    flag: "https://flagcdn.com/w40/my.png",
    dial_code: "+60"
  },
  {
    country: "Singapura",
    flag: "https://flagcdn.com/w40/sg.png",
    dial_code: "+65"
  },
  {
    country: "Amerika Serikat",
    flag: "https://flagcdn.com/w40/us.png",
    dial_code: "+1"
  },
  {
    country: "Jepang",
    flag: "https://flagcdn.com/w40/jp.png",
    dial_code: "+81"
  }
])


const activeIndex = ref(false) 
const scrollActive = ref(570)
const scrollActive2 = ref(1463)
const activeY = ref(0)
const quantity = ref(1)
const activeButton = ref(null)
const userId = ref('')
const server = ref('')
const cartStore = useCartStore()
const pilih = ref(false) 
const selectedNegara = ref(negara.value[0])
const modal = ref(false)
const modal1 = ref(false)
const phoneNumber = ref(null)
const darkMode = useDarkMode()
const activeSize = ref(false) 

function pilihNegara(item) {
  selectedNegara.value = item
  pilih.value = false 
}

function setActive(item) {
  activeButton.value = activeButton.value?.name === item.name ? null : item
}

function submitToCart() {
  if (!activeButton.value) return alert("Pilih produk terlebih dahulu")

  if (!userId.value || !server.value) {
    modal1.value = true
    setTimeout(() => {
      modal1.value = false
    }, 2000)
    return
  }

  if (!quantity.value || quantity.value <= 0) return alert("Isi jumlah pembelian")

  const match = dataUser.value.find(
    u => u.userId === Number(userId.value) && u.server === Number(server.value)
  )

  if (!match) {
    modal.value = true
    setTimeout(() => {
      modal.value = false
    }, 2000)
    return 
  }

  cartStore.addToCart(
    {
      ...activeButton.value,
      userId: match.userId,
      server: match.server,
      nameUser: match.name
    },
    quantity.value
  )

  activeButton.value = null
  quantity.value = 1
}

async function paymentDiamond() {
  const param = {
    transaction_details: {
      order_id: "ORDER-" + new Date().getTime(),
      gross_amount: cartStore.cart.reduce((total, item) => total + (item.price * item.qty), 0),
    },
    customer_details: {
      first_name: cartStore.cart.map(item => item.nameUser).join(', '),
      phone: phoneNumber.value
    }
  }
  console.table(param)
  const response = await axios.post('http://localhost:3000/create_transaction', param, {
    headers: {
      'Content-Type': 'application/json',
    }
  })

  const token = response.data.token
  console.log("Token:", token)
  window.snap.embed(token, {
    embedId: 'snap-container',
    onSuccess: function(result) {
      console.log('✅ Pembayaran Berhasil:', result);
      alert('Pembayaran berhasil!');
    },
    onPending: function(result) {
      console.log('⏳ Pembayaran Pending:', result);
      alert('Pembayaran pending. Silakan selesaikan pembayaran Anda.');
    },
    onError: function(result) {
      console.error('❌ Pembayaran Gagal:', result);
      alert('Pembayaran gagal. Silakan coba lagi.');
    },
    onClose: function() {
      console.warn('🚪 Pembayaran dibatalkan oleh pengguna');
      alert('Anda menutup pembayaran sebelum selesai.');
    }
  });

}


function scroll() {
  const y = window.scrollY

  if (y < scrollActive.value) {
    // Belum aktif
    activeIndex.value = false
    activeY.value = 0
  } 
  else if (y >= scrollActive.value && y <= scrollActive2.value) {
    // Fixed dan mengikuti scroll
    activeIndex.value = true
    activeY.value = 0
  } 
  else if (y > scrollActive2.value) {
    // Diam di posisi terakhir
    activeIndex.value = false
    activeY.value = scrollActive2.value - scrollActive.value
  }
}

onMounted(() => {
  window.addEventListener('scroll', scroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', scroll)
})

</script>

