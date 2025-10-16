<template>
  <div class="card p-6 sticky top-24">
    <h3 class="text-2xl font-bold text-gray-900 mb-6">选择套餐</h3>

    <div class="space-y-4">
      <div
        v-for="pkg in packages"
        :key="pkg.id"
        @click="selectPackage(pkg.type)"
        class="border-2 rounded-lg p-4 cursor-pointer transition"
        :class="selectedPackage === pkg.type ? 'border-primary-500 bg-primary-50' : 'border-gray-200 hover:border-primary-300'"
      >
        <div class="flex justify-between items-start mb-3">
          <div>
            <h4 class="text-lg font-bold text-gray-900">{{ pkg.name }}</h4>
            <p class="text-sm text-gray-500">{{ pkg.type }}</p>
          </div>
          <div class="text-right">
            <div class="text-2xl font-bold text-primary-600">¥{{ pkg.price.toLocaleString() }}</div>
            <div class="text-xs text-gray-500">起/人</div>
          </div>
        </div>

        <ul class="space-y-2">
          <li v-for="(feature, index) in pkg.features" :key="index" class="flex items-start gap-2 text-sm">
            <span class="text-secondary-500 mt-0.5">✓</span>
            <span class="text-gray-700">{{ feature }}</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

interface Package {
  id: number
  name: string
  type: string
  price: number
  features: string[]
}

const props = defineProps<{
  basePrice: number
}>()

const emit = defineEmits<{
  select: [packageType: string]
}>()

const selectedPackage = ref('standard')

const packages: Package[] = [
  {
    id: 1,
    name: '经济型',
    type: 'economy',
    price: props.basePrice * 0.8,
    features: ['标准酒店住宿', '基础餐饮', '团队出行', '中文导游']
  },
  {
    id: 2,
    name: '标准型',
    type: 'standard',
    price: props.basePrice,
    features: ['舒适酒店住宿', '特色餐饮', '小团队出行', '专业导游', '部分景点门票']
  },
  {
    id: 3,
    name: '豪华型',
    type: 'luxury',
    price: props.basePrice * 1.5,
    features: ['五星级酒店', '精致餐饮', '私人定制', 'VIP导游', '所有门票', '专车接送']
  }
]

function selectPackage(type: string) {
  selectedPackage.value = type
  emit('select', type)
}
</script>

