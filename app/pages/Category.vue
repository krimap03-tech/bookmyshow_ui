<script setup>
import { useRoute } from 'vue-router'
import { watch, ref, computed, onMounted } from 'vue'
import MovieCard from '@/components/MovieCard.vue'

const route = useRoute()
const categoryData = ref([])
const loading = ref(false)
const error = ref(null)

const activeType = computed(() => route.query.type || 'movies')

// 🔁 Fetch from backend
const loadCategory = async () => {
  try {
    loading.value = true
    error.value = null

    const data = await $fetch(
      `http://localhost:8000/api/movies?type=${activeType.value}`
    )

    categoryData.value = data

  } catch (err) {
    error.value = 'Failed to load data'
    console.error(err)
  } finally {
    loading.value = false
  }
}


// first load
onMounted(loadCategory)

// watch query change
watch(() => route.query.type, loadCategory)
</script>

<template>
  <div class="p-8 bg-gradient-to-b from-blue-900 to-blue-700 min-h-screen">

    <h1 class="text-2xl text-white font-bold mb-6 capitalize">
      {{ activeType }} Now Showing
    </h1>

    <!-- Loading -->
    <p v-if="loading" class="text-white text-center">
      Loading...
    </p>

    <!-- Error -->
    <p v-else-if="error" class="text-red-400 text-center">
      {{ error }}
    </p>

    <!-- Cards -->
    <div
      v-else-if="categoryData.length"
      class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6"
    >
      <MovieCard
        v-for="movie in categoryData"
        :key="movie.id"
        :movie="movie"
      />
    </div>

    <!-- Empty -->
    <p v-else class="text-white text-center mt-10">
      No data found
    </p>

  </div>
</template>
