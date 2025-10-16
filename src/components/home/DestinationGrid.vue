<template>
  <section id="destinations" class="py-16 bg-gray-50">
    <div class="container mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="text-4xl font-bold text-gray-900 mb-4">热门目的地</h2>
        <p class="text-gray-600 text-lg">探索世界各地最受欢迎的旅游胜地</p>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div v-for="i in 6" :key="i" class="card h-96 animate-pulse">
          <div class="bg-gray-300 h-64"></div>
          <div class="p-6 space-y-3">
            <div class="h-4 bg-gray-300 rounded w-3/4"></div>
            <div class="h-4 bg-gray-300 rounded w-1/2"></div>
          </div>
        </div>
      </div>

      <!-- Destinations Grid -->
      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <DestinationCard
          v-for="destination in destinations"
          :key="destination.id"
          :destination="destination"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useDestinationStore } from '@/stores/destination'
import DestinationCard from './DestinationCard.vue'

const destinationStore = useDestinationStore()
const { destinations, loading } = storeToRefs(destinationStore)

onMounted(() => {
  destinationStore.fetchDestinations()
})
</script>

