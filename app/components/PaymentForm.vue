<template>
  <div class="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
    <div class="bg-white text-gray-800 rounded-2xl shadow-2xl  max-h-[calc(100vh-100px)] overflow-y-auto relative overflow-hidden">
      
      <!-- Close Button -->
      <button 
        class="absolute top-3 right-3 text-gray-500 hover:text-red-500 text-xl"
        @click="$emit('close')"
      >
        ✖
      </button>

      <!-- Payment Header -->
      <div class="bg-gradient-to-r from-green-500 to-green-600 text-white p-5 rounded-t-2xl">
        <h2 class="text-2xl font-bold">Payment</h2>
        <p class="opacity-90 text-sm">Complete your booking for {{ bookingDetails.movie?.title }}</p>
      </div>

      <!-- Payment Details -->
      <div class="p-6">
        <!-- Booking Summary -->
        <div class="bg-gray-100 rounded-lg p-4 mb-5">
          <h3 class="font-semibold mb-2">Booking Summary</h3>
          <p><span class="font-semibold">Movie:</span> {{ bookingDetails.movie?.title }}</p>
          <p><span class="font-semibold">Date:</span> {{ bookingDetails.date }}</p>
          <p><span class="font-semibold">Time:</span> {{ bookingDetails.time }}</p>
          <p><span class="font-semibold">Seats:</span> {{ bookingDetails.seatType }} × {{ bookingDetails.tickets }}</p>
          <p class="font-bold text-lg mt-2">
            Total: ₹{{ bookingDetails.total }}
          </p>
        </div>

        <!-- Payment Options -->
        <label class="block mb-2 font-semibold">Payment Method</label>
        <select 
          v-model="paymentMethod"
          class="w-full p-3 border rounded-lg mb-4 focus:ring-2 focus:ring-green-500"
        >
          <option value="card">Credit / Debit Card</option>
          <option value="upi">UPI</option>
          <option value="netbanking">Net Banking</option>
          <option value="wallet">Wallet</option>
        </select>

        <!-- Card Payment Fields -->
        <div v-if="paymentMethod === 'card'" class="space-y-3 mb-4">
          <input type="text" placeholder="Card Number" class="w-full p-3 border rounded-lg" />
          <div class="flex gap-2">
            <input type="text" placeholder="MM/YY" class="w-1/2 p-3 border rounded-lg" />
            <input type="text" placeholder="CVV" class="w-1/2 p-3 border rounded-lg" />
          </div>
          <input type="text" placeholder="Card Holder Name" class="w-full p-3 border rounded-lg" />
        </div>

        <!-- UPI -->
        <div v-if="paymentMethod === 'upi'" class="mb-4">
          <input type="text" placeholder="Enter UPI ID (e.g. name@upi)" class="w-full p-3 border rounded-lg" />
        </div>

        <!-- Net Banking -->
        <div v-if="paymentMethod === 'netbanking'" class="mb-4">
          <select class="w-full p-3 border rounded-lg">
            <option>SBI</option>
            <option>HDFC</option>
            <option>ICICI</option>
            <option>Axis Bank</option>
          </select>
        </div>

        <!-- Pay Button -->
        <button
          class="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-lg font-semibold hover:from-green-600 hover:to-green-700 transition"
          @click="makePayment"
        >
          Pay ₹{{ bookingDetails.total }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue"

defineProps({
  bookingDetails: Object
})

const paymentMethod = ref("card")

const makePayment = () => {
  console.log("Processing payment for:", bookingDetails)
  alert("✅ Payment Successful! Enjoy your movie 🎬")
  // Here you can integrate Razorpay/Stripe etc.
}
</script>
