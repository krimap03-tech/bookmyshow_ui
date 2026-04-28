<template>
  <Teleport to="body">
    <div class="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
      <div
        class="bg-white text-gray-800 rounded-2xl shadow-2xl w-[500px] relative overflow-hidden max-h-[calc(100vh-100px)] overflow-y-auto"
      >
        <!-- Close -->
        <button
          class="absolute top-3 right-3 text-gray-500 hover:text-red-500 text-xl"
          @click="$emit('close')"
        >
          ✖
        </button>

        <!-- Header -->
        <div class="bg-gradient-to-r from-green-500 to-green-600 text-white p-5 rounded-t-2xl">
          <h2 class="text-2xl font-bold">Payment</h2>
          <p class="text-sm opacity-90">
            {{ bookingDetails.movie }}
          </p>
        </div>

        <!-- Content -->
        <div class="p-6">
          <!-- Summary -->
          <div class="bg-gray-100 rounded-lg p-4 mb-5">
            <p><b>Movie:</b> {{ bookingDetails.movie }}</p>
            <p><b>Date:</b> {{ bookingDetails.date }}</p>
            <p><b>Time:</b> {{ bookingDetails.time }}</p>
            <p>
              <b>Seats:</b>
              {{ bookingDetails.seats }} × {{ bookingDetails.tickets }}
            </p>
            <p class="font-bold text-lg mt-2">
              Total: ₹{{ bookingDetails.total }}
            </p>
          </div>

          <!-- Payment Method -->
          <label class="block mb-2 font-semibold">Payment Method</label>
          <select
            v-model="paymentMethod"
            class="w-full p-3 border rounded-lg mb-4"
          >
            <option value="upi">UPI</option>
            <option value="card">Card</option>
            <option value="netbanking">Net Banking</option>
          </select>

          <!-- Pay -->
          <button
            class="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 disabled:opacity-50"
            :disabled="loading"
            @click="makePayment"
          >
            {{ loading ? "Processing..." : `Pay ₹${bookingDetails.total}` }}
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { ref } from "vue"

const emit = defineEmits(["close", "success"])

const props = defineProps({
  bookingDetails: {
    type: Object,
    required: true
  }
})

const paymentMethod = ref("upi")
const loading = ref(false)
const config = useRuntimeConfig()

const makePayment = async () => {
  if (loading.value) return

  const token = localStorage.getItem("auth_token")

  // 🔒 User not authenticated
  if (!token) {
    alert("Please sign up to continue payment")
    return
  }

  loading.value = true

  try {
    const res = await fetch(`${config.public.apiBase}/payments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({
        movie_id: props.bookingDetails.movie_id,
        time: props.bookingDetails.time,
        seats: props.bookingDetails.seats,
        total: props.bookingDetails.total,
        payment_method: paymentMethod.value
      })
    })

    // 🔴 Unauthenticated (expired / invalid token)
    if (res.status === 401) {
      localStorage.removeItem("auth_token")
      alert("Session expired. Please sign up again.")
      return
    }

    const data = await res.json()

    if (!res.ok) {
      alert(data.message || "Payment failed")
      return
    }

    // ✅ SUCCESS
    emit("success", data.ticket)
    emit("close")

  } catch (err) {
    console.error("Payment error:", err)
    alert("Server error. Please try again.")
  } finally {
    loading.value = false
  }
}
</script>
