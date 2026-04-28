<template>
  <div
    class="bg-white rounded-xl overflow-hidden shadow-md text-black hover:scale-105 transition duration-300"
  >
    <img :src="movie.poster" alt="poster" class="w-full h-60 object-cover" />

    <div class="p-3">
      <h3 class="font-semibold text-lg truncate">{{ movie.title }}</h3>
      <p class="text-sm text-gray-600 truncate">{{ movie.genre }}</p>

      <button
        @click="handleBookNow"
        class="mt-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition w-full"
      >
        Book Now
      </button>
    </div>

    <!-- 📍 Location Form -->
    <LocationForm
      v-if="showLocationForm"
      :selectedMovie="movie"
      @close="showLocationForm = false"
      @next="openBookingForm"
    />

    <!-- 🎟 Booking Form -->
    <BookingForm
      v-if="showBookingForm"
      :selectedMovie="movie"
      @close="showBookingForm = false"
      @proceed="handleProceed"
    />

    <!-- 💳 Payment Form -->
    <PaymentForm
      v-if="showPaymentForm"
      :bookingDetails="currentBooking"
      @close="showPaymentForm = false"
      @success="handleSuccess"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

import LocationForm from '@/components/LocationForm.vue'
import BookingForm from '@/components/BookingForm.vue'
import PaymentForm from '@/components/PaymentForm.vue'

const router = useRouter()

const props = defineProps({
  movie: {
    type: Object,
    required: true,
  },
})

const showLocationForm = ref(false)
const showBookingForm = ref(false)
const showPaymentForm = ref(false)
const currentBooking = ref(null)

/* 🔐 MAIN LOGIC */
const handleBookNow = () => {
  const token = localStorage.getItem('auth_token')

  if (!token) {
    // Not logged in → redirect to signup
    router.push({
      path: '/signup',
      query: {
        redirect: `/` // or any page you want
      }
    })
    return
  }

  // Logged in → open booking flow
  showLocationForm.value = true
}

// Open booking form after location
const openBookingForm = () => {
  showLocationForm.value = false
  showBookingForm.value = true
}

// Proceed to payment
const handleProceed = (details) => {
  currentBooking.value = {
     movie_id: props.movie.id,      // ✅ REQUIRED
    movie: props.movie.title,      // UI display
    date: details.date,
    time: details.time,
    seats: details.seats,
    total: details.total,
  }
  showBookingForm.value = false
  showPaymentForm.value = true
}

const handleSuccess = (ticket) => {
  console.log('Ticket:', ticket)
  showPaymentForm.value = false
  alert('🎟 Booking Confirmed!')
}
</script>
