<template>
  <div class="bg-white rounded-xl overflow-hidden shadow-md text-black hover:scale-105 transition duration-300">
    <img :src="movie.poster" alt="poster" class="w-full h-60 object-cover" />
    <div class="p-3">
      <h3 class="font-semibold text-lg truncate">{{ movie.title }}</h3>
      <p class="text-sm text-gray-600 truncate">{{ movie.genre }}</p>
      <button
        @click="$emit('book-now', movie)"
        class="mt-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
      >
        Book Now
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  movie: {
    type: Object,
    required: true,
  },
})
</script>
