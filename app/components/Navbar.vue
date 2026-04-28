<template>
  <header class="shadow bg-white px-6 py-3 flex items-center justify-between relative">
   <!-- Logo -->
     <NuxtLink to="/">
<div class="flex items-center gap-1">

 
  <span class="font-bold text-lg flex">
    <span class="text-black">book</span><img src="/var/www/html/bookmyshow_ui/public/icon.png" alt="my" class="w-6 h-6 rotate-[-15deg]" /><span class="text-black">show</span>
  </span>
</div>
      </NuxtLink> 
    <!-- Search -->
    <div class="flex-1 mx-6">
      <input
        type="text"
        placeholder="Search for Movies, Events, Plays, Sports and Activities"
        class="w-full px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-1 focus:ring-red-500"
      />
    </div>

    <!-- Location Dropdown -->
    <div class="relative">
      <button @click="toggleDropdown" class="text-sm font-medium text-gray-700 flex items-center gap-1">
        {{ selectedCity }} <span>⌄</span>
      </button>
      <div
        v-if="showDropdown"
        class="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded shadow z-50"
      >
        <ul>
          <li
            v-for="city in cities"
            :key="city"
            @click="selectCity(city)"
            class="px-4 py-2 hover:bg-gray-100 cursor-pointer"
          >
            {{ city }}
          </li>
        </ul>
      </div>
    </div>

    <!-- Sign in & Menu -->
    <div class="flex items-center gap-4 ml-4">
  
    <NuxtLink
  to="/signup"
  class="text-gray-700 font-medium hover:text-red-500 bg-red-500  px-4 py-1 rounded-md"
>
  Sign up
</NuxtLink>


      <!-- <NuxtLink to="/login" class="text-sm font-medium text-gray-700 hover:text-red-500">Login</NuxtLink> -->

      <button class="text-gray-700 text-2xl font-bold">☰</button>
    </div>
  </header>

  <!-- Sub-nav -->
<nav class="bg-gray-100 px-6 py-2 text-sm font-medium text-gray-700 flex gap-6">
  <NuxtLink to="/category?type=movies">Movies</NuxtLink>
  <NuxtLink to="/category?type=stream">Stream</NuxtLink>
  <NuxtLink to="/category?type=events">Events</NuxtLink>
  <NuxtLink to="/category?type=plays">Plays</NuxtLink>
  <NuxtLink to="/category?type=sports">Sports</NuxtLink>
  <NuxtLink to="/category?type=activities">Activities</NuxtLink>

  <div class="ml-auto flex gap-6">
    <NuxtLink to="/category?type=listyourshow">ListYourShow</NuxtLink>
    <NuxtLink to="/category?type=corporates">Corporates</NuxtLink>
    <NuxtLink to="/category?type=offers">Offers</NuxtLink>
    <NuxtLink to="/category?type=giftcards">Gift Cards</NuxtLink>
  </div>
</nav>

</template>

<script setup>
import { ref } from 'vue'

const selectedCity = ref('Ahmedabad')
const showDropdown = ref(false)

const cities = ['Ahmedabad', 'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Kolkata']

const toggleDropdown = () => {
  showDropdown.value = !showDropdown.value
}

const selectCity = (city) => {
  selectedCity.value = city
  showDropdown.value = false
}
</script>
