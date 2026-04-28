<template>
  <div class="p-4 bg-gradient-to-b from-blue-900 min-h-screen text-white">
    <h1 class="text-3xl text-center mb-6 font-bold">Now Showing</h1>

    <div v-if="movies.length === 0" class="text-center text-gray-300">
      Loading movies...
    </div>

    <div
      v-else
      class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6"
    >
      <MovieCard
        v-for="movie in movies"
        :key="movie.id"
        :movie="movie"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import MovieCard from '@/components/MovieCard.vue'

const movies = ref([])
const config = useRuntimeConfig()

onMounted(async () => {
  try {
    const res = await fetch(`${config.public.apiBase}/movies`)
    const json = await res.json()

    movies.value = Array.isArray(json) ? json : json.data
    console.log('Movies:', movies.value)
  } catch (err) {
    console.error('Error loading movies:', err)
  }
})
</script>
