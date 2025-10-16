<template>
  <div v-if="destination" class="space-y-6">
    <!-- Basic Info -->
    <div>
      <h1 class="text-4xl font-bold text-gray-900 mb-2">{{ destination.name }}</h1>
      <p class="text-lg text-gray-600 mb-4">📍 {{ destination.country }}</p>

      <div class="flex items-center gap-6 flex-wrap">
        <div class="flex items-center gap-2">
          <span class="text-yellow-500 text-xl">⭐</span>
          <span class="font-semibold text-lg">{{ destination.rating }}</span>
          <span class="text-gray-500">({{ destination.reviews }} 评价)</span>
        </div>
        <div class="text-gray-700">⏱️ {{ destination.duration }}</div>
        <div class="text-gray-700">📈 难度: {{ difficultyText }}</div>
        <div class="text-gray-700">🌤️ 最佳时间: {{ destination.bestTime }}</div>
      </div>
    </div>

    <!-- Description -->
    <div class="bg-gray-50 p-6 rounded-lg">
      <h2 class="text-2xl font-bold text-gray-900 mb-3">目的地介绍</h2>
      <p class="text-gray-700 leading-relaxed">{{ destination.description }}</p>
    </div>

    <!-- Highlights -->
    <div>
      <h2 class="text-2xl font-bold text-gray-900 mb-4">行程亮点</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div
          v-for="(highlight, index) in destination.highlights"
          :key="index"
          class="flex items-center gap-3 bg-primary-50 p-4 rounded-lg"
        >
          <span class="text-primary-600 text-xl">✓</span>
          <span class="text-gray-800">{{ highlight }}</span>
        </div>
      </div>
    </div>

    <!-- Included & Not Included -->
    <div class="grid md:grid-cols-2 gap-6">
      <div class="bg-secondary-50 p-6 rounded-lg">
        <h3 class="text-xl font-bold text-gray-900 mb-4">✅ 费用包含</h3>
        <ul class="space-y-2">
          <li v-for="(item, index) in destination.included" :key="index" class="flex items-start gap-2">
            <span class="text-secondary-600 mt-1">•</span>
            <span class="text-gray-700">{{ item }}</span>
          </li>
        </ul>
      </div>

      <div class="bg-red-50 p-6 rounded-lg">
        <h3 class="text-xl font-bold text-gray-900 mb-4">❌ 费用不含</h3>
        <ul class="space-y-2">
          <li v-for="(item, index) in destination.notIncluded" :key="index" class="flex items-start gap-2">
            <span class="text-red-600 mt-1">•</span>
            <span class="text-gray-700">{{ item }}</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Destination } from '@/types/destination'

const props = defineProps<{
  destination: Destination
}>()

const difficultyText = computed(() => {
  const map = {
    easy: '简单',
    moderate: '中等',
    challenging: '挑战'
  }
  return map[props.destination.difficulty]
})
</script>

