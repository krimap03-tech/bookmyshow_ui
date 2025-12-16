<script setup>
import { useRoute } from 'vue-router'
import { watch, ref, onMounted } from 'vue'

const route = useRoute()
const categoryData = ref([])

// 🔁 Function to load data based on route query
const loadCategory = () => {
  const type = route.query.type || 'movies'
  // Example: dummy logic to update data
  categoryData.value = [`Loaded ${type} data`]
}

// ✅ Load once on page mount
onMounted(() => {
  loadCategory()
})

// ✅ Watch for query changes
watch(() => route.query.type, () => {
  loadCategory()
})
</script>

<template>
  <div>
    <h1 class="text-xl font-bold">Category: {{ route.query.type }}</h1>
    <ul>
      <li v-for="item in categoryData" :key="item">{{ item }}</li>
    </ul>
  </div>
</template>
