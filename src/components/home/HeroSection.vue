<template>
  <section class="relative h-screen flex items-center justify-center overflow-hidden">
    <!-- Background Image -->
    <div class="absolute inset-0">
      <img
        src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920&q=80"
        alt="Travel Background"
        class="w-full h-full object-cover"
      />
      <div class="absolute inset-0 bg-gradient-to-b from-black/40 to-black/20"></div>
    </div>

    <!-- Content -->
    <div class="relative z-10 text-center text-white px-4">
      <h1 class="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
        探索世界，从这里开始
      </h1>
      <p class="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
        发现令人惊叹的目的地，创造难忘的回忆
      </p>
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <a href="#destinations" class="btn-primary text-lg px-8 py-4">
          浏览目的地
        </a>
        <a href="#search" class="bg-white/20 backdrop-blur-sm text-white px-8 py-4 rounded-lg font-medium hover:bg-white/30 transition">
          开始搜索
        </a>
      </div>
    </div>

    <!-- Scroll Indicator -->
    <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
      <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
    </div>
  </section>
</template>

<script setup lang="ts">
</script>

<style scoped>
@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fade-in 1s ease-out;
}
</style>

