<template>
  <Teleport to="body">
    <div class="fixed inset-0 z-50 flex items-center justify-center">
      
      <!-- Backdrop -->
      <div
        class="absolute inset-0 bg-black bg-opacity-60"
        @click="$emit('close')"
      ></div>

      <!-- Modal -->
      <div class="relative bg-white rounded-xl p-6 w-full max-w-md shadow-xl">
        <button
          class="absolute top-3 right-3 text-gray-500 hover:text-black"
          @click="$emit('close')"
        >
          ✕
        </button>

        <h2 class="text-lg font-semibold mb-4">
          Select Location for: {{ selectedMovie.title }}
        </h2>

        <div class="space-y-4">
          <select class="w-full border rounded p-2">
            <option>Ahmedabad</option>
          </select>

          <select class="w-full border rounded p-2">
            <option>PVR Cinemas</option>
          </select>

          <button
            class="w-full bg-blue-600 text-white py-2 rounded"
            @click="$emit('next')"
          >
            Book Now
          </button>
        </div>
      </div>

    </div>
  </Teleport>
</template>

<script setup>
defineProps({
  selectedMovie: Object
})
</script>
