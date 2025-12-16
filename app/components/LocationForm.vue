<template>
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
    <div class="bg-white text-black rounded-lg shadow-lg p-6 w-96 relative">
      <button class="absolute top-2 right-2" @click="$emit('close')">✖</button>

      <h2 class="text-xl font-bold mb-4">
        Select Location for: {{ selectedMovie?.title }}
      </h2>

      <!-- Location -->
      <label class="block mb-2">Location</label>
      <select v-model="location" class="w-full p-2 border rounded mb-4">
        <option>Ahmedabad</option>
        <option>Gandhinagar</option>
        <option>Mumbai</option>
        <option>Delhi</option>
      </select>

      <!-- Cinema -->
      <label class="block mb-2">Cinema</label>
      <select v-model="cinema" class="w-full p-2 border rounded mb-4">
        <option>PVR Cinemas</option>
        <option>INOX</option>
        <option>Cinepolis</option>
      </select>

      <button
        class="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        @click="$emit('next', { location, cinema })"
      >
        Book Now
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  selectedMovie: Object
})

const location = ref('Ahmedabad')
const cinema = ref('PVR Cinemas')
</script>
