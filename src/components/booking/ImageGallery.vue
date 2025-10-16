<template>
  <div class="relative">
    <!-- Main Image -->
    <div class="relative h-96 md:h-[500px] overflow-hidden">
      <img
        :src="currentImage"
        :alt="alt"
        class="w-full h-full object-cover"
      />

      <!-- Navigation Arrows -->
      <button
        @click="prevImage"
        class="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition"
      >
        ←
      </button>
      <button
        @click="nextImage"
        class="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition"
      >
        →
      </button>

      <!-- Image Counter -->
      <div class="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
        {{ currentIndex + 1 }} / {{ images.length }}
      </div>
    </div>

    <!-- Thumbnails -->
    <div class="flex gap-2 mt-4 overflow-x-auto pb-2">
      <img
        v-for="(image, index) in images"
        :key="index"
        :src="image"
        :alt="`${alt} ${index + 1}`"
        @click="currentIndex = index"
        class="w-24 h-24 object-cover rounded-lg cursor-pointer border-2 transition"
        :class="currentIndex === index ? 'border-primary-500' : 'border-transparent hover:border-gray-300'"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const props = defineProps<{
  images: string[]
  alt: string
}>()

const currentIndex = ref(0)

const currentImage = computed(() => props.images[currentIndex.value])

function nextImage() {
  currentIndex.value = (currentIndex.value + 1) % props.images.length
}

function prevImage() {
  currentIndex.value = currentIndex.value === 0 ? props.images.length - 1 : currentIndex.value - 1
}
</script>

