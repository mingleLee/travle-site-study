<template>
  <section id="search" class="bg-white py-12 -mt-20 relative z-20">
    <div class="container mx-auto px-4">
      <div class="card p-6 md:p-8">
        <h2 class="text-2xl font-bold text-gray-900 mb-6">搜索您的理想目的地</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">目的地</label>
            <input
              type="text"
              placeholder="输入目的地"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">出发日期</label>
            <input
              type="date"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">人数</label>
            <select class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
              <option>1人</option>
              <option>2人</option>
              <option>3-4人</option>
              <option>5人以上</option>
            </select>
          </div>
          <div class="flex items-end">
            <button class="w-full btn-primary">
              🔍 搜索
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
</script>

