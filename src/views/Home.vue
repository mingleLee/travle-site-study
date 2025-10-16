<template>
  <div>
    <Header />
    <HeroSection />
    <SearchFilter />
    <DestinationGrid />
    <FeaturedSection />
    <Footer />
  </div>
</template>

<script setup lang="ts">
import Header from '@/components/common/Header.vue'
import Footer from '@/components/common/Footer.vue'
import HeroSection from '@/components/home/HeroSection.vue'
import SearchFilter from '@/components/home/SearchFilter.vue'
import DestinationGrid from '@/components/home/DestinationGrid.vue'
import FeaturedSection from '@/components/home/FeaturedSection.vue'
</script>

