<template>
  <div>
    <Header />

    <div class="container mx-auto px-4 py-16 text-center">
      <div class="max-w-md mx-auto">
        <div class="text-8xl mb-8">🧭</div>
        <h1 class="text-4xl font-bold text-gray-900 mb-4">404</h1>
        <p class="text-xl text-gray-600 mb-8">抱歉，页面未找到</p>
        <router-link to="/" class="btn-primary inline-block">
          返回首页
        </router-link>
      </div>
    </div>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import Header from '@/components/common/Header.vue'
import Footer from '@/components/common/Footer.vue'
</script>

