<template>
   <!-- <div class="text-3xl text-blue-500 font-bold">Tailwind is working!</div> -->
  <div class="p-4 bg-gradient-to-b from-blue-900 min-h-screen text-white">
    <h1 class="text-3xl text-center mb-6 font-bold">Now Showing</h1>

    <!-- Navigation Tabs -->
    <div class="flex justify-center gap-4 mb-6">
      <button
        v-for="tab in tabs"
        :key="tab"
        @click="activeTab = tab"
        :class="[
          'px-4 py-2 rounded-full transition',
          activeTab === tab ? 'bg-white text-[#163588] font-semibold' : 'bg-blue-700'
        ]"
      >
        {{ tab }}
      </button>
    </div>

    <!-- Movies Grid -->
    <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
      <MovieCard
        v-for="movie in filteredMovies"
        :key="movie.id"
        :movie="movie"
        @book-now="openLocationForm"
      />
    </div>                 

    <!-- LocationForm -->
     <LocationForm
     v-if="showLocationForm"
     :selectedMovie="selectedMovie"
     @close="showLocationForm = false"
     @next="openBookingForm(selectedMovie)"
     />    


    <!-- Booking Form Modal -->
   <BookingForm
  v-if="showBookingForm"
  :selectedMovie="selectedMovie"
  @close="showBookingForm = false"
  @proceed="handleProceed"
/>

<PaymentForm
  v-if="showPaymentForm"
  :booking-details="currentBooking"
  @close="showPaymentForm = false"
/>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import MovieCard from '@/components/MovieCard.vue'
import BookingForm from '@/components/BookingForm.vue'
import LocationForm from '~/components/LocationForm.vue'
import PaymentForm from '~/components/PaymentForm.vue'

const tabs = ['Home', 'Events', 'Plays']
const activeTab = ref('Home')
const items = ref([])

// ✅ BookingForm state
const showForm = ref(false)
const selectedMovie = ref(null)

const showLocationForm = ref(false)
const showBookingForm = ref(false)
const showPaymentForm = ref(false)   
const currentBooking = ref(null)
// Runtime config
const config = useRuntimeConfig()

// Fetch movies from API
onMounted(async () => {
  try {
    const res = await fetch(`${config.public.apiBase}/movies`)
    if (!res.ok) throw new Error('Failed to load movies')

    const data = await res.json()
    console.log('Fetched movies data:', data)
    items.value = data
  } catch (err) {
    console.error('Error fetching movies:', err)
  }
})

// ✅ Filter movies (later you can add categories)
const filteredMovies = computed(() => {
  if (activeTab.value === 'Home') return items.value
  // placeholder for future filters
  return items.value
})

// open locationform
const openLocationForm = (movie) =>{
  console.log("Movie selected for location:", movie)
  selectedMovie.value = movie
  showLocationForm.value = true
}

// ✅ Open Booking Form for a selected movie
const openBookingForm = (movie) => {
  selectedMovie.value = movie   // store clicked movie
  showBookingForm.value = true         // show booking form modal
}

const handleProceed = (details) => {
  alert("Proceeding to payment")
  currentBooking.value = details
  showBookingForm.value = false
  showPaymentForm.value = true
}

</script>
