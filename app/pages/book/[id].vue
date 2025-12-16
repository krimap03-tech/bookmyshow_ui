<template>
  <div class="p-4">
    <h1 class="text-2xl font-bold mb-4">Book Ticket for Movie #{{ id }}</h1>
    Add booking form or message here 
  </div>
</template>

<script setup>
const route = useRoute()
const id = route.params.id
</script> 
