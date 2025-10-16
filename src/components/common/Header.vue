<template>
  <header class="bg-white shadow-md sticky top-0 z-50">
    <nav class="container mx-auto px-4 py-4">
      <div class="flex items-center justify-between">
        <!-- Logo -->
        <router-link to="/" class="flex items-center space-x-2">
          <span class="text-2xl font-bold text-primary-600">🌏 探索世界</span>
        </router-link>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center space-x-8">
          <router-link to="/" class="text-gray-700 hover:text-primary-600 transition">首页</router-link>
          <a href="#destinations" class="text-gray-700 hover:text-primary-600 transition">目的地</a>
          <a href="#about" class="text-gray-700 hover:text-primary-600 transition">关于我们</a>
          <a href="#contact" class="text-gray-700 hover:text-primary-600 transition">联系方式</a>
        </div>

        <!-- User Actions -->
        <div class="hidden md:flex items-center space-x-4">
          <button class="text-primary-600 hover:text-primary-700 transition">登录</button>
          <button class="btn-primary">注册</button>
        </div>

        <!-- Mobile Menu Button -->
        <button @click="mobileMenuOpen = !mobileMenuOpen" class="md:hidden text-gray-700">
          <svg v-if="!mobileMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- Mobile Menu -->
      <div v-if="mobileMenuOpen" class="md:hidden mt-4 pb-4 border-t pt-4">
        <div class="flex flex-col space-y-4">
          <router-link to="/" class="text-gray-700 hover:text-primary-600">首页</router-link>
          <a href="#destinations" class="text-gray-700 hover:text-primary-600">目的地</a>
          <a href="#about" class="text-gray-700 hover:text-primary-600">关于我们</a>
          <a href="#contact" class="text-gray-700 hover:text-primary-600">联系方式</a>
          <div class="flex flex-col space-y-2 pt-4 border-t">
            <button class="text-primary-600">登录</button>
            <button class="btn-primary">注册</button>
          </div>
        </div>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const mobileMenuOpen = ref(false)
</script>

