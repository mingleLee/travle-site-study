<template>
  <div>
    <Header />

    <div class="container mx-auto px-4 py-8">
      <!-- Loading State -->
      <div v-if="loading" class="animate-pulse space-y-8">
        <div class="h-96 bg-gray-300 rounded-lg"></div>
        <div class="h-64 bg-gray-300 rounded-lg"></div>
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="text-center py-12">
        <p class="text-red-600 text-xl">{{ error }}</p>
        <router-link to="/" class="btn-primary mt-4 inline-block">返回首页</router-link>
      </div>

      <!-- Content -->
      <div v-else-if="destination" class="space-y-8">
        <!-- Back Button -->
        <router-link to="/" class="inline-flex items-center text-primary-600 hover:text-primary-700">
          ← 返回首页
        </router-link>

        <!-- Image Gallery -->
        <ImageGallery :images="destination.images" :alt="destination.name" />

        <!-- Main Content -->
        <div class="grid lg:grid-cols-3 gap-8">
          <!-- Left Column: Details and Form -->
          <div class="lg:col-span-2 space-y-8">
            <DestinationInfo :destination="destination" />
            <BookingForm @submit="handleBooking" />
          </div>

          <!-- Right Column: Package and Summary -->
          <div class="space-y-6">
            <PackageSelector :base-price="destination.price" @select="handlePackageSelect" />
            <OrderSummary
              :base-price="destination.price"
              :package-type="selectedPackage"
              :adults="adults"
              :children="children"
            />
          </div>
        </div>
      </div>
    </div>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useDestinationStore } from '@/stores/destination'
import Header from '@/components/common/Header.vue'
import Footer from '@/components/common/Footer.vue'
import ImageGallery from '@/components/booking/ImageGallery.vue'
import DestinationInfo from '@/components/booking/DestinationInfo.vue'
import PackageSelector from '@/components/booking/PackageSelector.vue'
import BookingForm from '@/components/booking/BookingForm.vue'
import OrderSummary from '@/components/booking/OrderSummary.vue'
import type { BookingForm as BookingFormType } from '@/types/booking'

const route = useRoute()
const destinationStore = useDestinationStore()
const { currentDestination: destination, loading, error } = storeToRefs(destinationStore)

const selectedPackage = ref('standard')
const adults = ref(1)
const children = ref(0)

onMounted(() => {
  const id = Number(route.params.id)
  destinationStore.fetchDestinationById(id)
})

function handlePackageSelect(packageType: string) {
  selectedPackage.value = packageType
}

function handleBooking(form: BookingFormType) {
  adults.value = form.adults
  children.value = form.children
  console.log('Booking submitted:', form)
}
</script>

