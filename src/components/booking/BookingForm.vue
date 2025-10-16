<template>
  <div class="card p-6">
    <h3 class="text-2xl font-bold text-gray-900 mb-6">预订信息</h3>

    <form @submit.prevent="handleSubmit" class="space-y-6">
      <!-- Travel Info -->
      <div>
        <h4 class="text-lg font-semibold text-gray-900 mb-4">旅行信息</h4>
        <div class="grid md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">出发日期 *</label>
            <input
              type="date"
              v-model="form.departureDate"
              required
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">返回日期 *</label>
            <input
              type="date"
              v-model="form.returnDate"
              required
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">成人数量 *</label>
            <input
              type="number"
              v-model.number="form.adults"
              min="1"
              required
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">儿童数量</label>
            <input
              type="number"
              v-model.number="form.children"
              min="0"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      <!-- Personal Info -->
      <div>
        <h4 class="text-lg font-semibold text-gray-900 mb-4">个人信息</h4>
        <div class="grid md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">姓名 *</label>
            <input
              type="text"
              v-model="form.fullName"
              required
              placeholder="请输入您的姓名"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">电子邮箱 *</label>
            <input
              type="email"
              v-model="form.email"
              required
              placeholder="example@email.com"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">电话号码 *</label>
            <input
              type="tel"
              v-model="form.phone"
              required
              placeholder="请输入手机号"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">国籍</label>
            <input
              type="text"
              v-model="form.nationality"
              placeholder="请输入国籍"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      <!-- Special Requests -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">特殊需求</label>
        <textarea
          v-model="form.specialRequests"
          rows="4"
          placeholder="请告诉我们您的特殊需求（可选）"
          class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        ></textarea>
      </div>

      <!-- Payment Method -->
      <div>
        <h4 class="text-lg font-semibold text-gray-900 mb-4">支付方式</h4>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <label class="flex items-center justify-center border-2 rounded-lg p-4 cursor-pointer transition"
            :class="form.paymentMethod === 'credit-card' ? 'border-primary-500 bg-primary-50' : 'border-gray-200 hover:border-primary-300'">
            <input type="radio" v-model="form.paymentMethod" value="credit-card" class="sr-only" />
            <div class="text-center">
              <div class="text-2xl mb-1">💳</div>
              <div class="text-sm font-medium">信用卡</div>
            </div>
          </label>
          <label class="flex items-center justify-center border-2 rounded-lg p-4 cursor-pointer transition"
            :class="form.paymentMethod === 'alipay' ? 'border-primary-500 bg-primary-50' : 'border-gray-200 hover:border-primary-300'">
            <input type="radio" v-model="form.paymentMethod" value="alipay" class="sr-only" />
            <div class="text-center">
              <div class="text-2xl mb-1">📱</div>
              <div class="text-sm font-medium">支付宝</div>
            </div>
          </label>
          <label class="flex items-center justify-center border-2 rounded-lg p-4 cursor-pointer transition"
            :class="form.paymentMethod === 'wechat' ? 'border-primary-500 bg-primary-50' : 'border-gray-200 hover:border-primary-300'">
            <input type="radio" v-model="form.paymentMethod" value="wechat" class="sr-only" />
            <div class="text-center">
              <div class="text-2xl mb-1">💬</div>
              <div class="text-sm font-medium">微信支付</div>
            </div>
          </label>
          <label class="flex items-center justify-center border-2 rounded-lg p-4 cursor-pointer transition"
            :class="form.paymentMethod === 'bank' ? 'border-primary-500 bg-primary-50' : 'border-gray-200 hover:border-primary-300'">
            <input type="radio" v-model="form.paymentMethod" value="bank" class="sr-only" />
            <div class="text-center">
              <div class="text-2xl mb-1">🏦</div>
              <div class="text-sm font-medium">银行转账</div>
            </div>
          </label>
        </div>
      </div>

      <!-- Coupon Code -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">优惠码</label>
        <div class="flex gap-2">
          <input
            type="text"
            v-model="form.couponCode"
            placeholder="输入优惠码"
            class="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
          <button type="button" class="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition">
            应用
          </button>
        </div>
      </div>

      <!-- Submit Button -->
      <button type="submit" class="w-full btn-primary text-lg py-4">
        确认预订
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import type { BookingForm } from '@/types/booking'

const emit = defineEmits<{
  submit: [form: BookingForm]
}>()

const form = reactive<BookingForm>({
  departureDate: '',
  returnDate: '',
  adults: 1,
  children: 0,
  roomType: 'standard',
  fullName: '',
  email: '',
  phone: '',
  nationality: '',
  specialRequests: '',
  paymentMethod: 'credit-card',
  couponCode: ''
})

function handleSubmit() {
  emit('submit', form)
  alert('预订成功！我们将通过邮件发送确认信息。')
}
</script>

