<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="bg-white p-8 rounded shadow-md w-full max-w-md">
      <h2 class="text-2xl font-bold mb-6 text-center text-gray-700">
        Create an Account
      </h2>

      <form @submit.prevent="signup">
        <div class="mb-4">
          <label class="block text-gray-600 mb-1">Name</label>
          <input
            v-model="name"
            type="text"
            class="w-full border px-3 py-2 rounded"
            placeholder="Your Name"
            required
          />
        </div>

        <div class="mb-4">
          <label class="block text-gray-600 mb-1">Email</label>
          <input
            v-model="email"
            type="email"
            class="w-full border px-3 py-2 rounded"
            placeholder="you@example.com"
            required
          />
        </div>

        <div class="mb-4">
          <label class="block text-gray-600 mb-1">Password</label>
          <input
            v-model="password"
            type="password"
            class="w-full border px-3 py-2 rounded"
            placeholder="••••••••"
            required
          />
        </div>

        <button
          class="w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded"
          :disabled="loading"
        >
          {{ loading ? 'Creating...' : 'Sign Up' }}
        </button>
      </form>

      <p v-if="error" class="text-red-500 mt-4 text-center">
        {{ error }}
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const name = ref('')
const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

const router = useRouter()
const config = useRuntimeConfig()

const signup = async () => {
  error.value = ''
  loading.value = true

  try {
    const res = await fetch(`${config.public.apiBase}/auth/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name: name.value,
        email: email.value,
        password: password.value
      })
    })

    const data = await res.json()

    if (!res.ok) {
      throw new Error(data.message || 'Signup failed')
    }

    // ✅ STORE TOKEN (IMPORTANT)
    localStorage.setItem('auth_token', data.token)

    // redirect to home or movie page
    router.push('/')
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}
</script>
