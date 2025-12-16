<template>
  <div class="min-h-screen bg-gray-100 flex items-center justify-center">
    <div class="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
      <h2 class="text-2xl font-bold text-center mb-6 text-gray-800">Sign In to Your Account</h2>
      
      <form @submit.prevent="handleLogin">
        <div class="mb-4">
          <label class="block text-sm font-medium mb-1">Email</label>
          <input v-model="email" type="email" required
            class="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring focus:border-red-500" />
        </div>

        <div class="mb-6">
          <label class="block text-sm font-medium mb-1">Password</label>
          <input v-model="password" type="password" required
            class="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring focus:border-red-500" />
        </div>

        <button type="submit"
          class="w-full bg-red-500 hover:bg-red-600 text-white font-medium py-2 rounded-md transition duration-200">
          Log In
        </button>
      </form>

      <p class="text-center text-sm text-gray-600 mt-4">
        Don't have an account?
        <NuxtLink to="/signup" class="text-red-500 hover:underline">Sign up</NuxtLink>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const email = ref('')
const password = ref('')

const handleLogin = () => {
  // Dummy logic – replace with real API call
  if (email.value === 'test@example.com' && password.value === 'password') {
    alert('Login successful ✅')
  } else {
    alert('Invalid credentials ❌')
  }
}

</script>
