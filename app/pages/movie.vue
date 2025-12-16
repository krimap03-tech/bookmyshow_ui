<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const movies = ref([])

onMounted(async () => {
  const res = await axios.get('http://127.0.0.1:8000/api/movies')
  console.log(res.data)
  movies.value = res.data
})
</script>

<template>
  <div>
    <h1 class="text-xl font-bold">🎬 Movies</h1>
    <div class="grid grid-cols-3 gap-4">
      <div v-for="movie in movies" :key="movie.id" class="p-4 border rounded">
        <img :src="movie.poster" alt="Poster" />
        <h2>{{ movie.title }}</h2>
        <p>{{ movie.genre }}</p>
      </div>
    </div>
  </div>
</template>




<!-- <template>
  <AdminLayout>
    <MovieForm :movie="selectedMovie" @saved="refreshMovies" />
    <MovieTable :movies="movies" @deleted="refreshMovies" @edit="editMovie" />
  </AdminLayout>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import ajax from '~/api/ajax';
import MovieForm from '~/components/MovieForm.vue';
import MovieTable from '~/components/MovieTable.vue';

const movies = ref([]);
const selectedMovie = ref(null);

const refreshMovies = async () => {
  const res = await ajax.get('admin/movies');
  movies.value = res.data;
  selectedMovie.value = null;
};

const editMovie = (movie: any) => {
  selectedMovie.value = movie;
};

onMounted(refreshMovies);
</script> -->
