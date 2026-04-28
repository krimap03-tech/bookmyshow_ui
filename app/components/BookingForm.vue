<template>
   <Teleport to="body">
      <div class="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
    <div class="bg-white text-gray-800 rounded-2xl shadow-2xl w-[500px] relative overflow-hidden max-h-[calc(100vh-100px)] overflow-y-auto">
      
      <!-- Close Button -->
      <button 
        class="absolute top-3 right-3 text-gray-500 hover:text-red-500 text-xl"
        @click="$emit('close')"
      >
        ✖
      </button>

      <!-- Movie Header -->
      <div class="flex items-center gap-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-4 rounded-t-2xl">
        <img 
          :src="selectedMovie?.poster" 
          alt="poster"
          class="w-16 h-20 object-cover rounded-lg shadow-lg"
        />
        <div>
          <h2 class="text-xl font-bold">{{ selectedMovie?.title  || 'Movie Title'}}</h2>
          <p class="text-sm opacity-90">{{ selectedMovie?.genre || 'genre'}}</p>
        </div>
      </div>

      <!-- Booking Form -->
      <div class="p-6">
        <!-- Date -->
        <label class="block mb-2 font-semibold">Select Date</label>
        <input 
          v-model="date" 
          type="date" 
          class="w-full p-3 border rounded-lg mb-4 focus:ring-2 focus:ring-indigo-500"
        />

        <!-- Timing -->
        <label class="block mb-2 font-semibold">Show Time</label>
        <select 
          v-model="showTime" 
          class="w-full p-3 border rounded-lg mb-4 focus:ring-2 focus:ring-indigo-500"
        >
          <option>10:00 AM</option>
          <option>2:00 PM</option>
          <option>6:00 PM</option>
          <option>9:30 PM</option>
        </select>

        <!-- Seats -->
        <label class="block mb-2 font-semibold">Seat Type</label>
        <select 
          v-model="seats" 
          class="w-full p-3 border rounded-lg mb-4 focus:ring-2 focus:ring-indigo-500"
        >
          <option value="Silver">Silver (₹150)</option>
          <option value="Gold">Gold (₹250)</option>
          <option value="Platinum">Platinum (₹400)</option>
        </select>

        <!-- Tickets -->
        <label class="block mb-2 font-semibold">Number of Tickets</label>
        <input
          v-model.number="tickets"
          type="number"
          min="1"
          class="w-full p-3 border rounded-lg mb-4 focus:ring-2 focus:ring-indigo-500"
        />

        <!-- Summary Card -->
        <div class="bg-gray-100 rounded-lg p-4 mb-4">
          <h3 class="font-bold mb-2">Booking Summary</h3>
          <p><span class="font-semibold">Movie:</span> {{ selectedMovie?.title}}</p>
          <p><span class="font-semibold">Date:</span> {{ date || "Not selected" }}</p>
          <p><span class="font-semibold">Time:</span> {{ showTime }}</p>
          <p><span class="font-semibold">Seats:</span> {{ seats }} × {{ tickets }}</p>
          <p class="font-bold text-lg mt-2">
            Total: ₹{{ totalPrice }}
          </p>
        </div>

        <!-- Proceed -->
        <button
          class="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-lg font-semibold hover:from-green-600 hover:to-green-700 transition"
          @click="proceed"
        >
          Proceed to Payment
        </button>
      </div>
    </div>
  </div>
  </Teleport>
</template>

<script setup>
import { ref, computed } from "vue"

const props = defineProps({
  selectedMovie: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(["close", "proceed"])

const date = ref("")
const showTime = ref("10:00 AM")
const seatType = ref("Silver")
const tickets = ref(1)

const seatPrices = {
  Silver: 150,
  Gold: 250,
  Platinum: 400
}

const totalPrice = computed(() => {
  return seatPrices[seatType.value] * tickets.value
})

// ✅ ALWAYS RETURN ARRAY
const generateSeats = () => {
  return Array.from({ length: tickets.value }, (_, i) => {
    return `${seatType.value[0]}${i + 1}` // S1, S2, G1...
  })
}

const proceed = () => {
  if (!props.selectedMovie?.id) {
    alert("Movie ID missing")
    return
  }

  const bookingDetails = {
    movie: {
      id: props.selectedMovie.id,
      title: props.selectedMovie.title
    },
    time: showTime.value,
    seats: generateSeats(),   // ✅ ARRAY (FIX)
    total: totalPrice.value
  }

  console.log("Proceeding with booking:", bookingDetails)

  emit("proceed", bookingDetails)
}
</script>
