<template>
  <section class="py-16 bg-white">
    <div class="container mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="text-4xl font-bold text-gray-900 mb-4">特色推荐</h2>
        <p class="text-gray-600 text-lg">为您精心挑选的旅行主题</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="relative overflow-hidden rounded-xl h-80 group cursor-pointer">
          <img
            src="https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800&q=80"
            alt="海滨度假"
            class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
            <div class="p-6 text-white">
              <h3 class="text-2xl font-bold mb-2">🏖️ 海滨度假</h3>
              <p class="text-sm">享受阳光、沙滩和海浪</p>
            </div>
          </div>
        </div>

        <div class="relative overflow-hidden rounded-xl h-80 group cursor-pointer">
          <img
            src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80"
            alt="山地探险"
            class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
            <div class="p-6 text-white">
              <h3 class="text-2xl font-bold mb-2">⛰️ 山地探险</h3>
              <p class="text-sm">征服高峰，挑战自我</p>
            </div>
          </div>
        </div>

        <div class="relative overflow-hidden rounded-xl h-80 group cursor-pointer">
          <img
            src="https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?w=800&q=80"
            alt="文化之旅"
            class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
            <div class="p-6 text-white">
              <h3 class="text-2xl font-bold mb-2">🏛️ 文化之旅</h3>
              <p class="text-sm">探索历史，感受文化</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
</script>

