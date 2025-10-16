import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Destination } from '@/types/destination'

export const useDestinationStore = defineStore('destination', () => {
  const destinations = ref<Destination[]>([])
  const currentDestination = ref<Destination | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  // Mock data for destinations
  const mockDestinations: Destination[] = [
    {
      id: 1,
      name: '马尔代夫',
      country: '马尔代夫',
      description: '马尔代夫是印度洋上的热带天堂，拥有白色沙滩、清澈海水和丰富的海洋生物。',
      shortDescription: '热带海岛天堂，享受阳光沙滩',
      price: 8888,
      rating: 4.8,
      reviews: 328,
      imageUrl: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&q=80',
        'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&q=80',
        'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1200&q=80'
      ],
      duration: '7天6晚',
      difficulty: 'easy',
      bestTime: '11月-4月',
      location: { lat: 3.2028, lng: 73.2207 },
      included: ['五星级度假村住宿', '早晚餐', '接送机服务', '浮潜装备'],
      notIncluded: ['国际机票', '签证费用', '个人消费', '旅游保险'],
      highlights: ['水上别墅体验', '浮潜探索珊瑚礁', '私人沙滩', '日落巡航']
    },
    {
      id: 2,
      name: '瑞士阿尔卑斯山',
      country: '瑞士',
      description: '体验瑞士阿尔卑斯山的壮丽景色，登山、滑雪和徒步探险的完美目的地。',
      shortDescription: '壮丽山景，滑雪胜地',
      price: 12800,
      rating: 4.9,
      reviews: 256,
      imageUrl: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1200&q=80',
        'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80',
        'https://images.unsplash.com/photo-1533587851505-d119e27e8e7e?w=1200&q=80'
      ],
      duration: '8天7晚',
      difficulty: 'moderate',
      bestTime: '6月-9月，12月-3月',
      location: { lat: 46.8182, lng: 8.2275 },
      included: ['精品酒店住宿', '每日早餐', '登山缆车票', '专业导游'],
      notIncluded: ['国际机票', '午晚餐', '滑雪装备租赁', '个人消费'],
      highlights: ['少女峰观景', '因特拉肯小镇', '徒步山间小径', '瑞士巧克力工厂']
    },
    {
      id: 3,
      name: '日本京都',
      country: '日本',
      description: '探索日本古都京都的传统文化、古老寺庙和美丽的樱花景色。',
      shortDescription: '古都文化之旅，赏樱胜地',
      price: 6888,
      rating: 4.7,
      reviews: 412,
      imageUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200&q=80',
        'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=1200&q=80',
        'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=1200&q=80'
      ],
      duration: '5天4晚',
      difficulty: 'easy',
      bestTime: '3月-5月，10月-11月',
      location: { lat: 35.0116, lng: 135.7681 },
      included: ['特色日式旅馆', '每日早餐', '市内交通卡', '中文导游'],
      notIncluded: ['国际机票', '签证费用', '午晚餐', '门票费用'],
      highlights: ['金阁寺参观', '伏见稻荷大社', '岚山竹林', '茶道体验']
    },
    {
      id: 4,
      name: '冰岛极光',
      country: '冰岛',
      description: '在冰岛追逐梦幻的北极光，探索冰川、温泉和火山的奇妙世界。',
      shortDescription: '极光之旅，冰火之国',
      price: 15800,
      rating: 4.9,
      reviews: 189,
      imageUrl: 'https://images.unsplash.com/photo-1483347756197-71ef80e95f73?w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1483347756197-71ef80e95f73?w=1200&q=80',
        'https://images.unsplash.com/photo-1504893524553-b855bce32c67?w=1200&q=80',
        'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1200&q=80'
      ],
      duration: '6天5晚',
      difficulty: 'moderate',
      bestTime: '9月-3月',
      location: { lat: 64.9631, lng: -19.0208 },
      included: ['精品酒店住宿', '每日早餐', '越野车租赁', '极光向导'],
      notIncluded: ['国际机票', '午晚餐', '温泉门票', '个人消费'],
      highlights: ['北极光追踪', '蓝湖温泉', '黄金圈游览', '冰川徒步']
    },
    {
      id: 5,
      name: '巴厘岛',
      country: '印度尼西亚',
      description: '巴厘岛是印尼著名的度假胜地，拥有美丽的海滩、梯田和独特的寺庙文化。',
      shortDescription: '热带度假天堂，文化之岛',
      price: 5888,
      rating: 4.6,
      reviews: 523,
      imageUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&q=80',
        'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=1200&q=80',
        'https://images.unsplash.com/photo-1559628376-f3fe5f782a2e?w=1200&q=80'
      ],
      duration: '6天5晚',
      difficulty: 'easy',
      bestTime: '4月-10月',
      location: { lat: -8.3405, lng: 115.0920 },
      included: ['豪华度假村', '每日早餐', '机场接送', 'SPA体验'],
      notIncluded: ['国际机票', '签证费用', '午晚餐', '个人消费'],
      highlights: ['乌布梯田', '海神庙', '冲浪课程', '传统舞蹈表演']
    },
    {
      id: 6,
      name: '新西兰南岛',
      country: '新西兰',
      description: '新西兰南岛拥有令人惊叹的自然风光，从雪山到峡湾，是探险爱好者的天堂。',
      shortDescription: '纯净自然，探险之旅',
      price: 13888,
      rating: 4.8,
      reviews: 298,
      imageUrl: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80',
      images: [
        'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200&q=80',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=80',
        'https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=1200&q=80'
      ],
      duration: '10天9晚',
      difficulty: 'challenging',
      bestTime: '11月-4月',
      location: { lat: -43.5320, lng: 172.6306 },
      included: ['精选住宿', '每日早餐', '租车服务', '景点门票'],
      notIncluded: ['国际机票', '签证费用', '午晚餐', '探险活动费用'],
      highlights: ['米尔福德峡湾', '库克山徒步', '皇后镇跳伞', '特卡波湖观星']
    }
  ]

  function fetchDestinations() {
    loading.value = true
    error.value = null

    // Simulate API call
    setTimeout(() => {
      destinations.value = mockDestinations
      loading.value = false
    }, 500)
  }

  function fetchDestinationById(id: number) {
    loading.value = true
    error.value = null

    // Simulate API call
    setTimeout(() => {
      const destination = mockDestinations.find(d => d.id === id)
      if (destination) {
        currentDestination.value = destination
      } else {
        error.value = '未找到该目的地'
      }
      loading.value = false
    }, 300)
  }

  return {
    destinations,
    currentDestination,
    loading,
    error,
    fetchDestinations,
    fetchDestinationById
  }
})

