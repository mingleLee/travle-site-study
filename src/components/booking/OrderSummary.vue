<template>
  <div class="card p-6 sticky top-24">
    <h3 class="text-2xl font-bold text-gray-900 mb-6">订单摘要</h3>

    <div class="space-y-4">
      <div class="flex justify-between text-gray-700">
        <span>套餐类型</span>
        <span class="font-medium">{{ packageName }}</span>
      </div>

      <div class="flex justify-between text-gray-700">
        <span>基础价格</span>
        <span>¥{{ basePrice.toLocaleString() }}</span>
      </div>

      <div class="flex justify-between text-gray-700">
        <span>成人 × {{ adults }}</span>
        <span>¥{{ (basePrice * adults).toLocaleString() }}</span>
      </div>

      <div v-if="children > 0" class="flex justify-between text-gray-700">
        <span>儿童 × {{ children }}</span>
        <span>¥{{ (basePrice * 0.5 * children).toLocaleString() }}</span>
      </div>

      <div class="border-t pt-4">
        <div class="flex justify-between text-gray-700 mb-2">
          <span>服务费</span>
          <span>¥{{ serviceFee.toLocaleString() }}</span>
        </div>

        <div class="flex justify-between text-gray-700">
          <span>税费</span>
          <span>¥{{ tax.toLocaleString() }}</span>
        </div>
      </div>

      <div v-if="discount > 0" class="flex justify-between text-secondary-600">
        <span>优惠折扣</span>
        <span>-¥{{ discount.toLocaleString() }}</span>
      </div>

      <div class="border-t pt-4">
        <div class="flex justify-between items-center">
          <span class="text-xl font-bold text-gray-900">总计</span>
          <span class="text-3xl font-bold text-primary-600">¥{{ totalPrice.toLocaleString() }}</span>
        </div>
      </div>
    </div>

    <div class="mt-6 bg-blue-50 p-4 rounded-lg">
      <p class="text-sm text-blue-800">
        💡 温馨提示：预订后24小时内可免费取消
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  basePrice: number
  packageType: string
  adults: number
  children: number
}>()

const packageName = computed(() => {
  const map: Record<string, string> = {
    economy: '经济型',
    standard: '标准型',
    luxury: '豪华型'
  }
  return map[props.packageType] || '标准型'
})

const packageMultiplier = computed(() => {
  const map: Record<string, number> = {
    economy: 0.8,
    standard: 1,
    luxury: 1.5
  }
  return map[props.packageType] || 1
})

const subtotal = computed(() => {
  const adultTotal = props.basePrice * packageMultiplier.value * props.adults
  const childTotal = props.basePrice * packageMultiplier.value * 0.5 * props.children
  return adultTotal + childTotal
})

const serviceFee = computed(() => Math.round(subtotal.value * 0.05))
const tax = computed(() => Math.round(subtotal.value * 0.06))
const discount = computed(() => 0) // 可以根据优惠码计算

const totalPrice = computed(() => subtotal.value + serviceFee.value + tax.value - discount.value)
</script>

