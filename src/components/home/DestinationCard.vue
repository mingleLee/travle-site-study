<template>
  <div class="card group cursor-pointer" @click="goToBooking">
    <div class="relative overflow-hidden h-64">
      <img
        :src="destination.imageUrl"
        :alt="destination.name"
        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
      />
      <div class="absolute top-4 right-4 bg-secondary-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
        ¥{{ destination.price.toLocaleString() }}起
      </div>
    </div>

    <div class="p-6">
      <h3 class="text-xl font-bold text-gray-900 mb-2">{{ destination.name }}</h3>
      <p class="text-gray-600 text-sm mb-4">📍 {{ destination.country }}</p>
      <p class="text-gray-700 mb-4 line-clamp-2">{{ destination.shortDescription }}</p>

      <div class="flex items-center justify-between">
        <div class="flex items-center space-x-1">
          <span class="text-yellow-500">⭐</span>
          <span class="font-semibold">{{ destination.rating }}</span>
          <span class="text-gray-500 text-sm">({{ destination.reviews }}评价)</span>
        </div>
        <button class="text-primary-600 hover:text-primary-700 font-medium">
          查看详情 →
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import type { Destination } from '@/types/destination'

const props = defineProps<{
  destination: Destination
}>()

const router = useRouter()

function goToBooking() {
  router.push(`/booking/${props.destination.id}`)
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>

