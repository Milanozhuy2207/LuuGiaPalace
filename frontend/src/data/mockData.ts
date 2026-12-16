export type RoomFloor = 1 | 5 | 6 | 7
export type RoomCategory = 'vip' | 'hall'

export interface RoomSpecs {
  area: string
  dimensions: string
  ceilingHeight: string
  ledResolution: string
  ledSize: string
  stageSize: string
  layouts: {
    banquet: number
    classroom: number
    theater: number
    uShape: number
  }
}

export interface RoomItem {
  id: string
  code: string
  slug: string
  name: string
  floor: RoomFloor
  category: RoomCategory
  minCapacity: number
  maxCapacity: number
  capacityLabel: string
  tagline: string
  description: string
  amenities: string[]
  highlightPerk: string
  coverImage: string
  gallery: string[]
  specs?: RoomSpecs
}

export function getRoomSpecs(room: RoomItem): RoomSpecs {
  if (room.specs) return room.specs
  const isHall = room.category === 'hall'
  return {
    area: isHall ? `${Math.max(110, Math.round(room.maxCapacity * 1.4))}m²` : `${Math.max(28, room.maxCapacity * 3)}m²`,
    dimensions: isHall ? '12,0 x 20,0m' : '5,0 x 6,5m',
    ceilingHeight: isHall ? '3,5m' : '3,0m',
    ledResolution: isHall ? '1792 x 768' : 'Smart TV 4K 65"',
    ledSize: isHall ? '500 x 250' : 'Backdrop 220x220',
    stageSize: isHall ? '650 x 300' : 'Góc Decor riêng',
    layouts: {
      banquet: room.maxCapacity,
      classroom: Math.round(room.maxCapacity * 0.9),
      theater: Math.round(room.maxCapacity * 1.4),
      uShape: Math.max(8, Math.round(room.maxCapacity * 0.6)),
    },
  }
}

export interface DecorConcept {
  id: string
  code: string
  title: string
  categoryKey: 'girl' | 'boy' | 'birthday'
  categoryLabel: string
  badgeText: 'Bé gái' | 'Bé trai' | 'Sinh nhật'
  tier: 'standard' | 'premium'
  listPrice: string
  promoPriceLabel: string
  subtitle: string
  image: string
  recommendedRooms: string
}

export interface DecorPricingTier {
  id: string
  name: string
  badge: string
  originalPrice: string
  promoPrice: string
  condition: string
  featured?: boolean
  features: string[]
}

export interface DecorAddonPrice {
  name: string
  price: string
  note: string
}

export interface CustomerReview {
  id: string
  quote: string
  author: string
  context: string
  rating: number
}

export interface MockInquiry {
  id: string
  customerName: string
  phone: string
  eventType: string
  guestCountLabel: string
  roomCode: string
  roomFloorLabel: string
  expectedDate: string
  timeSlot: string
  promoNote: string
  status: 'new' | 'contacting' | 'won' | 'cancelled'
  assignedSale?: string
  notes: { time: string; author: string; content: string }[]
}

export const BRAND_INFO = {
  name: 'Lưu Gia Palace',
  subtitle: 'Tiệc Thôi Nôi · Sinh Nhật Bé Trọn Gói',
  slogan: 'Bố mẹ chỉ cần đến dự — trọn vẹn khoảnh khắc đáng nhớ cho bé yêu',
  hotlinePrimary: '038 983 9719',
  hotlineSecondary: '0936 921 182',
  openHours: '09h00 – 22h30 (Tất cả các ngày trong tuần)',
  address: 'Số 35 Nguyễn Đức Cảnh, Lê Chân, Hải Phòng (Tầng 1 & Tầng 5 – 7)',
  facebookUrl: 'https://www.facebook.com/LuuGiaPalace',
  mapUrl: 'https://maps.app.goo.gl/gejUsbnW3GonP7TSA',
  totalMenuPages: 27,
  promos: {
    freeDecorRule: 'Decor tặng từ bill 6.000.000đ trở lên (chưa bao gồm thuế VAT)',
    clownRule: 'Tặng Chú hề hoạt náo vặn bóng, dẫn nghi thức bốc đồ thôi nôi cho tiệc từ ≥ 6 bàn',
    corkageRule: 'Free mang rượu nấu, rượu ngâm vào phòng tiệc — không tính phí mở chai',
  },
}

// Bộ ảnh Hero đồng nhất về không gian tiệc & phòng VIP thực tế tại Lưu Gia Palace (WebP tối ưu < 150KB)
export const HERO_SLIDES = [
  {
    id: 'slide-1',
    image: '/assets/spaces/vip-room-1.webp',
    caption: 'Phòng VIP tiệc sinh nhật phào chỉ vàng sang trọng với bàn tiệc dài và đèn chùm ấm cúng',
  },
  {
    id: 'slide-2',
    image: '/assets/spaces/vip-room-2.webp',
    caption: 'Không gian bàn tròn tiệc gia đình tầm nhìn kính thành phố Hải Phòng thoáng đẹp',
  },
  {
    id: 'slide-3',
    image: '/assets/spaces/vip-room-4.webp',
    caption: 'Phòng VIP riêng tư setup sẵn phông bóng sinh nhật trọn gói cho đại gia đình',
  },
  {
    id: 'slide-4',
    image: '/assets/spaces/hall-grand-1.webp',
    caption: 'Đại sảnh tiệc đèn chùm pha lê sang trọng cho tiệc thôi nôi trên 50 khách',
  },
  {
    id: 'slide-5',
    image: '/assets/spaces/vip-room-3.webp',
    caption: 'Phòng VIP ốp gỗ ấm cúng riêng tư cho bữa tiệc gia đình thân mật',
  },
]

// Đầy đủ 10 không gian (6 Phòng VIP + 4 Hội trường) tại Tầng 1 và Tầng 5 – 7 — sử dụng ảnh không gian phòng thực tế
export const MOCK_ROOMS: RoomItem[] = [
  {
    id: 'room-v1',
    code: 'V1',
    slug: 'phong-vip-v1',
    name: 'Phòng VIP V1',
    floor: 1,
    category: 'vip',
    minCapacity: 6,
    maxCapacity: 10,
    capacityLabel: '6 – 10 người (1 bàn)',
    tagline: 'Phòng VIP riêng tư Tầng 1 cho tiệc sinh nhật gia đình nhỏ ấm cúng',
    description:
      'Phòng VIP khép kín ấm cúng ngay Tầng 1, thuận tiện di chuyển cho ông bà và bé nhỏ, phù hợp tiệc sinh nhật thân mật 1 bàn gia đình có góc dựng backdrop nhỏ xinh.',
    amenities: ['Phòng riêng khép kín', 'Điều hòa mát sâu', 'Hỗ trợ bóng & nến sinh nhật', 'Phục vụ riêng'],
    highlightPerk: 'Decor tặng từ bill 6tr trở lên (chưa bao gồm thuế VAT)',
    coverImage: '/assets/spaces/vip-room-3.webp',
    gallery: ['/assets/spaces/vip-room-1.webp', '/assets/spaces/vip-room-2.webp', '/assets/spaces/vip-room-4.webp'],
    specs: {
      area: '28m²',
      dimensions: '4,5 x 6,2m',
      ceilingHeight: '3,0m',
      ledResolution: 'Smart TV 4K 55"',
      ledSize: 'Backdrop 200x220',
      stageSize: 'Góc Decor mini',
      layouts: { banquet: 10, classroom: 12, theater: 16, uShape: 10 },
    },
  },
  {
    id: 'room-v2',
    code: 'V2',
    slug: 'phong-vip-v2',
    name: 'Phòng VIP V2',
    floor: 1,
    category: 'vip',
    minCapacity: 10,
    maxCapacity: 12,
    capacityLabel: '10 – 12 người (1 bàn lớn)',
    tagline: 'Phòng VIP bàn lớn Tầng 1 cho tiệc đầy tháng & sinh nhật bé ấm cúng',
    description:
      'Sức chứa tiêu chuẩn 10 – 12 khách trong không gian riêng tư tường phào vàng tại Tầng 1, lý tưởng cho tiệc mừng đầy tháng, thôi nôi nhỏ hoặc sinh nhật bé cùng gia đình nội ngoại.',
    amenities: ['Bàn tiệc VIP 12 ghế', 'Cách âm riêng tư', 'Góc chụp ảnh Decor', 'Điều hòa riêng'],
    highlightPerk: 'Decor tặng từ bill 6tr trở lên (chưa bao gồm thuế VAT)',
    coverImage: '/assets/spaces/vip-room-2.webp',
    gallery: ['/assets/spaces/vip-room-1.webp', '/assets/spaces/vip-room-3.webp', '/assets/spaces/vip-room-4.webp'],
    specs: {
      area: '34m²',
      dimensions: '5,0 x 6,8m',
      ceilingHeight: '3,0m',
      ledResolution: 'Smart TV 4K 65"',
      ledSize: 'Backdrop 220x220',
      stageSize: 'Góc Decor riêng',
      layouts: { banquet: 12, classroom: 16, theater: 20, uShape: 12 },
    },
  },
  {
    id: 'room-v3',
    code: 'V3',
    slug: 'phong-vip-v3',
    name: 'Phòng VIP Lớn V3',
    floor: 1,
    category: 'vip',
    minCapacity: 12,
    maxCapacity: 20,
    capacityLabel: '12 – 20 người (2 – 3 bàn)',
    tagline: 'Phòng VIP đại gia đình 2–3 bàn có góc dựng Backdrop thôi nôi / sinh nhật cực đẹp',
    description:
      'Không gian VIP rộng rãi nhất Tầng 1 dành cho đại gia đình 12 – 20 người. Có khoảng trống chuẩn đẹp ngay đầu bàn để lắp phông trang trí sinh nhật bé trai / bé gái full bóng & bàn Gallery.',
    amenities: ['Góc lắp Backdrop lớn', '2 – 3 bàn tiệc', 'Âm thanh riêng', 'Cách âm kín đáo'],
    highlightPerk: 'Chỉ 2–3 bàn đạt bill từ 6tr trở lên (chưa bao gồm thuế VAT) nhận ngay Decor 0đ',
    coverImage: '/assets/spaces/vip-room-4.webp',
    gallery: ['/assets/spaces/vip-room-1.webp', '/assets/spaces/vip-room-2.webp', '/assets/spaces/vip-room-3.webp'],
    specs: {
      area: '56m²',
      dimensions: '6,5 x 8,6m',
      ceilingHeight: '3,1m',
      ledResolution: 'Smart TV 4K 75"',
      ledSize: 'Backdrop 280x240',
      stageSize: 'Bục Decor 300x120',
      layouts: { banquet: 20, classroom: 24, theater: 36, uShape: 18 },
    },
  },
  {
    id: 'room-htl',
    code: 'HTL',
    slug: 'hoi-truong-lon-htl',
    name: 'Hội Trường Lớn',
    floor: 5,
    category: 'hall',
    minCapacity: 51,
    maxCapacity: 120,
    capacityLabel: 'Trên 50 khách (từ 6 bàn trở lên)',
    tagline: 'Đại sảnh đèn chùm pha lê Tầng 5 cho tiệc thôi nôi & sinh nhật quy mô trên 50 khách',
    description:
      'Đại sảnh chủ lực tại Tầng 5 với hệ thống đèn chùm pha lê lộng lẫy, cửa kính thành phố, sân khấu lớn in tên bé, màn hình LED chiếu video hành trình khôn lớn của bé và khu vui chơi cho chú hề hoạt náo.',
    amenities: ['Sân khấu & Màn LED chiếu ảnh bé', 'Không gian Chú hề hoạt náo', 'View kính thành phố', 'Khu bàn Gallery đón khách'],
    highlightPerk: 'Decor tặng từ bill 6tr trở lên (chưa bao gồm thuế VAT) + Tặng Chú hề (từ ≥ 6 bàn)',
    coverImage: '/assets/spaces/hall-grand-1.webp',
    gallery: ['/assets/spaces/hall-chandelier-3.webp', '/assets/spaces/vip-room-2.webp', '/assets/spaces/vip-room-1.webp'],
    specs: {
      area: '165m²',
      dimensions: '11,0 x 15,0m',
      ceilingHeight: '3,4m',
      ledResolution: '1792 x 768',
      ledSize: '450 x 220',
      stageSize: '550 x 240',
      layouts: { banquet: 120, classroom: 100, theater: 150, uShape: 60 },
    },
  },
  {
    id: 'room-htn',
    code: 'HTN',
    slug: 'hoi-truong-nho-htn',
    name: 'Hội Trường Nhỏ',
    floor: 5,
    category: 'hall',
    minCapacity: 20,
    maxCapacity: 50,
    capacityLabel: 'Dưới 50 khách (3 – 5 bàn)',
    tagline: 'Sảnh tiệc vừa vặn dưới 50 khách cho tiệc thôi nôi & sinh nhật bé ấm cúng',
    description:
      'Tọa lạc tại Tầng 5, Hội trường nhỏ Tầng 5 được bố mẹ chọn nhiều nhất cho tiệc thôi nôi, sinh nhật 3 – 5 bàn với góc đèn chùm pha lê và cửa kính thoáng đẹp, chụp ảnh gia đình cực sáng.',
    amenities: ['Bục sân khấu & Phông Decor lớn', 'Âm thanh & Micro tổ chức nghi thức', 'View kính sáng đẹp', 'Thang máy lên thẳng sảnh'],
    highlightPerk: 'Decor tặng từ bill 6tr trở lên (chưa bao gồm thuế VAT)',
    coverImage: '/assets/spaces/vip-room-2.webp',
    gallery: ['/assets/spaces/hall-chandelier-3.webp', '/assets/spaces/vip-room-1.webp', '/assets/spaces/hall-grand-1.webp'],
    specs: {
      area: '85m²',
      dimensions: '7,5 x 11,5m',
      ceilingHeight: '3,2m',
      ledResolution: '1280 x 720',
      ledSize: '320 x 200',
      stageSize: '400 x 180',
      layouts: { banquet: 50, classroom: 45, theater: 60, uShape: 32 },
    },
  },
  {
    id: 'room-v5',
    code: 'V5',
    slug: 'phong-vip-v5',
    name: 'Phòng VIP V5',
    floor: 6,
    category: 'vip',
    minCapacity: 6,
    maxCapacity: 10,
    capacityLabel: '6 – 10 người (1 bàn)',
    tagline: 'Phòng VIP tầng cao tường xanh phào vàng cực ăn ảnh cho tiệc bé',
    description:
      'Không gian VIP Tầng 6 tách biệt yên tĩnh với tường xanh cổ vịt phào chỉ vàng sang trọng, cực tôn tông màu bóng pastel xanh – hồng – kem khi chụp ảnh sinh nhật bé.',
    amenities: ['Tường xanh phào vàng sang trọng', 'Bàn tiệc VIP riêng tư', 'Điều hòa riêng', 'Free mang rượu vào phòng'],
    highlightPerk: 'Decor tặng từ bill 6tr trở lên (chưa bao gồm thuế VAT)',
    coverImage: '/assets/spaces/vip-room-1.webp',
    gallery: ['/assets/spaces/vip-room-3.webp', '/assets/spaces/vip-room-2.webp', '/assets/spaces/vip-room-4.webp'],
    specs: {
      area: '30m²',
      dimensions: '4,8 x 6,2m',
      ceilingHeight: '3,0m',
      ledResolution: 'Smart TV 4K 55"',
      ledSize: 'Backdrop 200x220',
      stageSize: 'Góc Decor mini',
      layouts: { banquet: 10, classroom: 12, theater: 16, uShape: 10 },
    },
  },
  {
    id: 'room-v6',
    code: 'V6',
    slug: 'phong-vip-v6',
    name: 'Phòng VIP V6',
    floor: 6,
    category: 'vip',
    minCapacity: 6,
    maxCapacity: 10,
    capacityLabel: '6 – 10 người (1 bàn)',
    tagline: 'Phòng VIP Tầng 6 riêng tư cho tiệc thôi nôi & sinh nhật gia đình nhỏ',
    description:
      'Thiết kế đồng bộ chuẩn Hoàng gia tại Tầng 6 với ánh sáng vàng ấm áp, đủ không gian đặt bàn bánh kem, hoa tươi và khung chibi xinh xắn cho bé.',
    amenities: ['Không gian ấm áp cho bé', 'Cách âm tuyệt đối', 'Điều hòa riêng', 'Free mang rượu vào phòng'],
    highlightPerk: 'Free mang rượu nấu, rượu ngâm · Decor tặng từ bill 6tr trở lên (chưa bao gồm thuế VAT)',
    coverImage: '/assets/spaces/vip-room-3.webp',
    gallery: ['/assets/spaces/vip-room-1.webp', '/assets/spaces/vip-room-4.webp', '/assets/spaces/vip-room-2.webp'],
    specs: {
      area: '30m²',
      dimensions: '4,8 x 6,2m',
      ceilingHeight: '3,0m',
      ledResolution: 'Smart TV 4K 55"',
      ledSize: 'Backdrop 200x220',
      stageSize: 'Góc Decor mini',
      layouts: { banquet: 10, classroom: 12, theater: 16, uShape: 10 },
    },
  },
  {
    id: 'room-v7',
    code: 'V7',
    slug: 'phong-vip-v7',
    name: 'Phòng VIP Lớn V7',
    floor: 6,
    category: 'vip',
    minCapacity: 12,
    maxCapacity: 20,
    capacityLabel: '12 – 20 người (2 – 3 bàn)',
    tagline: 'Phòng VIP lớn Tầng 6 view phố đêm lung linh cho tiệc thôi nôi 2–3 bàn',
    description:
      'Phòng VIP quy mô 12 – 20 khách trên Tầng 6, sở hữu góc cửa kính ngắm trọn thành phố Hải Phòng về đêm và khu vực dựng Backdrop sinh nhật, bàn Gallery riêng cho bé.',
    amenities: ['View kính thành phố về đêm', 'Góc lắp Backdrop Decor rộng', '2 – 3 bàn tiệc', 'Âm thanh riêng'],
    highlightPerk: 'Decor tặng từ bill 6tr trở lên (chưa bao gồm thuế VAT)',
    coverImage: '/assets/spaces/vip-room-4.webp',
    gallery: ['/assets/spaces/vip-room-2.webp', '/assets/spaces/vip-room-1.webp', '/assets/spaces/vip-room-3.webp'],
    specs: {
      area: '58m²',
      dimensions: '6,8 x 8,5m',
      ceilingHeight: '3,1m',
      ledResolution: 'Smart TV 4K 75"',
      ledSize: 'Backdrop 280x240',
      stageSize: 'Bục Decor 300x120',
      layouts: { banquet: 20, classroom: 26, theater: 38, uShape: 20 },
    },
  },
  {
    id: 'room-htl-2',
    code: 'HTL 2',
    slug: 'hoi-truong-lon-htl-2',
    name: 'Hội Trường Lớn 2',
    floor: 7,
    category: 'hall',
    minCapacity: 51,
    maxCapacity: 120,
    capacityLabel: 'Trên 50 khách (từ 6 bàn trở lên)',
    tagline: 'Đại sảnh Tầng 7 tầm nhìn cao thoáng cho tiệc thôi nôi & sinh nhật quy mô trên 50 khách',
    description:
      'Đại sảnh sự kiện trên tầng cao nhất (Tầng 7) với không gian rộng thoáng, sân khấu màn LED lớn chiếu clip sinh nhật bé và khu vực rộng rãi cho chú hề hoạt náo, bốc đồ thôi nôi.',
    amenities: ['Sảnh tầng cao thoáng rộng', 'Sân khấu & Màn LED lớn', 'Khu hoạt náo cho các bé', 'Sảnh check-in chụp hình'],
    highlightPerk: 'Decor tặng từ bill 6tr trở lên (chưa bao gồm thuế VAT) + Tặng Chú hề (từ ≥ 6 bàn)',
    coverImage: '/assets/spaces/hall-chandelier-3.webp',
    gallery: ['/assets/spaces/hall-grand-1.webp', '/assets/spaces/vip-room-2.webp', '/assets/spaces/vip-room-1.webp'],
    specs: {
      area: '175m²',
      dimensions: '11,5 x 15,2m',
      ceilingHeight: '3,5m',
      ledResolution: '1792 x 768',
      ledSize: '450 x 220',
      stageSize: '580 x 250',
      layouts: { banquet: 120, classroom: 110, theater: 160, uShape: 64 },
    },
  },
  {
    id: 'room-htn-2',
    code: 'HTN 2',
    slug: 'hoi-truong-nho-htn-2',
    name: 'Hội Trường Nhỏ 2',
    floor: 7,
    category: 'hall',
    minCapacity: 20,
    maxCapacity: 50,
    capacityLabel: 'Dưới 50 khách (3 – 5 bàn)',
    tagline: 'Hội trường dưới 50 khách Tầng 7 ấm cúng riêng tư cho tiệc thôi nôi bé trai & bé gái',
    description:
      'Không gian tiệc vừa vặn 3 – 5 bàn trên Tầng 7 dành riêng cho tiệc thôi nôi, sinh nhật gia đình cần không gian riêng tư, sân khấu dựng mẫu Decor cỡ lớn và âm thanh chuẩn.',
    amenities: ['Riêng tư trọn khu Tầng 7', 'Sân khấu trang trí Decor', 'Âm thanh & Micro', 'Thang máy tốc độ cao'],
    highlightPerk: 'Decor tặng từ bill 6tr trở lên (chưa bao gồm thuế VAT)',
    coverImage: '/assets/spaces/vip-room-1.webp',
    gallery: ['/assets/spaces/vip-room-2.webp', '/assets/spaces/hall-chandelier-3.webp', '/assets/spaces/hall-grand-1.webp'],
    specs: {
      area: '90m²',
      dimensions: '8,0 x 11,2m',
      ceilingHeight: '3,2m',
      ledResolution: '1280 x 720',
      ledSize: '320 x 200',
      stageSize: '420 x 180',
      layouts: { banquet: 50, classroom: 48, theater: 65, uShape: 34 },
    },
  },
]

export const FLOOR_DIRECTORY = [
  {
    floorLabel: 'TẦNG 1 · KHU PHÒNG VIP 1',
    roomsSummary: 'VIP V1 (1 bàn) · V2 (1 bàn lớn) · V3 (2–3 bàn có góc Backdrop)',
  },
  {
    floorLabel: 'TẦNG 5 · KHU HỘI TRƯỜNG 1',
    roomsSummary: 'Hội trường lớn (>50 khách) · Hội trường nhỏ (≤50 khách)',
  },
  {
    floorLabel: 'TẦNG 6 · KHU PHÒNG VIP 2',
    roomsSummary: 'VIP V5 (1 bàn) · V6 (1 bàn) · V7 (2–3 bàn view phố đêm)',
  },
  {
    floorLabel: 'TẦNG 7 · KHU HỘI TRƯỜNG 2',
    roomsSummary: 'Hội trường lớn 2 (>50 khách) · Hội trường nhỏ 2 (≤50 khách)',
  },
]

// 10 mẫu Decor Thôi nôi & Sinh nhật tham khảo (mặt và tên bé được làm mờ bảo vệ quyền riêng tư trẻ em theo Luật 91/2025/QH15)
export const REAL_DECOR_GALLERY: DecorConcept[] = [
  {
    id: 'decor-1',
    code: 'DC-01',
    title: 'Lâu Đài Hồng Công Chúa',
    categoryKey: 'girl',
    categoryLabel: 'Thôi nôi bé gái · Free từ bill 6tr',
    badgeText: 'Bé gái',
    tier: 'standard',
    listPrice: '3.000.000đ',
    promoPriceLabel: '0đ (bill ≥ 6tr)',
    subtitle: 'Phông tròn lâu đài công chúa, bóng hồng phấn, góc chibi & trụ bánh Gallery',
    image: '/assets/decor/decor-01.webp',
    recommendedRooms: 'VIP V3, V7, Hội trường nhỏ & lớn',
  },
  {
    id: 'decor-2',
    code: 'DC-02',
    title: 'Mây Pastel Xanh Hồng',
    categoryKey: 'girl',
    categoryLabel: 'Sinh nhật bé gái · Free từ bill 6tr',
    badgeText: 'Bé gái',
    tier: 'standard',
    listPrice: '3.000.000đ',
    promoPriceLabel: '0đ (bill ≥ 6tr)',
    subtitle: 'Khung vòm phối mây pastel xanh – hồng đào dịu nhẹ cùng góc trụ bánh kem',
    image: '/assets/decor/decor-02.webp',
    recommendedRooms: 'VIP V3, Hội trường nhỏ (T5 & T7)',
  },
  {
    id: 'decor-3',
    code: 'DC-03',
    title: 'Nâu Bơ Cánh Bướm Hàn Quốc',
    categoryKey: 'girl',
    categoryLabel: 'Thôi nôi bé gái · Tông Hàn Quốc',
    badgeText: 'Bé gái',
    tier: 'standard',
    listPrice: '3.200.000đ',
    promoPriceLabel: '0đ (bill ≥ 6tr)',
    subtitle: 'Bảng màu be – nâu caramel hiện đại với cánh bướm nổi và trụ ảnh gia đình',
    image: '/assets/decor/decor-03.webp',
    recommendedRooms: 'VIP V3, V7, Hội trường nhỏ & lớn',
  },
  {
    id: 'decor-4',
    code: 'DC-04',
    title: 'Hoa Hồng Kem Nơ Lụa',
    categoryKey: 'girl',
    categoryLabel: 'Thôi nôi bé gái · Free từ bill 6tr',
    badgeText: 'Bé gái',
    tier: 'premium',
    listPrice: '4.200.000đ',
    promoPriceLabel: '0đ (≥ 5 bàn) · Nâng cấp +1tr',
    subtitle: 'Vòm 3 lớp tông kem bơ – hồng phấn tinh tế kèm 3 trụ Gallery và bàn bánh',
    image: '/assets/decor/decor-11.webp',
    recommendedRooms: 'VIP V3, V7, Hội trường nhỏ & lớn',
  },
  {
    id: 'decor-5',
    code: 'DC-05',
    title: 'Rồng Nhí Xanh Vàng',
    categoryKey: 'boy',
    categoryLabel: 'Thôi nôi bé trai · Free từ bill 6tr',
    badgeText: 'Bé trai',
    tier: 'standard',
    listPrice: '3.000.000đ',
    promoPriceLabel: '0đ (bill ≥ 6tr)',
    subtitle: 'Phông tròn kết bóng xanh baby – vàng pastel tươi sáng kèm mô hình rồng con',
    image: '/assets/decor/decor-08.webp',
    recommendedRooms: 'Hội trường nhỏ & Hội trường lớn',
  },
  {
    id: 'decor-6',
    code: 'DC-06',
    title: 'Vầng Trăng Xanh Mint',
    categoryKey: 'boy',
    categoryLabel: 'Đầy tháng bé trai · Phòng VIP',
    badgeText: 'Bé trai',
    tier: 'standard',
    listPrice: '3.000.000đ',
    promoPriceLabel: '0đ (bill ≥ 6tr)',
    subtitle: 'Phông vòm xanh pastel nổi bật trên nền tường xanh phào vàng sang trọng',
    image: '/assets/decor/decor-05.webp',
    recommendedRooms: 'VIP V3, V5, V7, Hội trường nhỏ',
  },
  {
    id: 'decor-7',
    code: 'DC-07',
    title: 'Khinh Khí Cầu Xanh Pastel',
    categoryKey: 'boy',
    categoryLabel: 'Thôi nôi bé trai · View phố đêm',
    badgeText: 'Bé trai',
    tier: 'standard',
    listPrice: '3.200.000đ',
    promoPriceLabel: '0đ (bill ≥ 6tr)',
    subtitle: 'Tông xanh da trời dịu mắt cùng trụ Gallery ảnh gia đình ấm áp về đêm',
    image: '/assets/decor/decor-09.webp',
    recommendedRooms: 'VIP V7, Hội trường nhỏ & lớn',
  },
  {
    id: 'decor-8',
    code: 'DC-08',
    title: 'Rồng Xanh Olive & Khinh Khí Cầu',
    categoryKey: 'boy',
    categoryLabel: 'Thôi nôi bé trai · Gói Nâng cao',
    badgeText: 'Bé trai',
    tier: 'premium',
    listPrice: '4.500.000đ',
    promoPriceLabel: '0đ (≥ 6 bàn) · Nâng cấp +1.2tr',
    subtitle: 'Tông xanh rêu – kem vàng kết hợp vòm bóng 3D và bộ trụ Gallery đón khách',
    image: '/assets/decor/decor-10.webp',
    recommendedRooms: 'VIP V3, V7, Hội trường nhỏ & lớn',
  },
  {
    id: 'decor-9',
    code: 'DC-09',
    title: 'Khủng Long Xanh Bơ & Kem',
    categoryKey: 'boy',
    categoryLabel: 'Sinh nhật bé trai · Gói Nâng cao',
    badgeText: 'Bé trai',
    tier: 'premium',
    listPrice: '4.200.000đ',
    promoPriceLabel: '0đ (≥ 5 bàn) · Nâng cấp +1tr',
    subtitle: 'Phông đôi màu xanh bơ kết hợp vòm bóng cam đất – trắng kem nổi bật',
    image: '/assets/decor/decor-06.webp',
    recommendedRooms: 'VIP V3, V7, Hội trường nhỏ & lớn',
  },
  {
    id: 'decor-10',
    code: 'DC-10',
    title: 'Nơ Lụa Hồng & View Phố',
    categoryKey: 'birthday',
    categoryLabel: 'Sinh nhật · View kính đèn chùm',
    badgeText: 'Sinh nhật',
    tier: 'premium',
    listPrice: '4.800.000đ',
    promoPriceLabel: '0đ (≥ 6 bàn) · Nâng cấp +1.5tr',
    subtitle: 'Vòm đôi nơ lụa dưới ánh đèn chùm pha lê và khung cửa kính Hải Phòng',
    image: '/assets/decor/decor-07.webp',
    recommendedRooms: 'VIP V7, Hội trường nhỏ & lớn (T5 & T7)',
  },
]

// Bảng giá thành các gói mẫu Decor minh bạch
export const DECOR_PRICING_TIERS: DecorPricingTier[] = [
  {
    id: 'tier-standard',
    name: 'Gói Decor Tiêu Chuẩn',
    badge: 'PHỔ BIẾN · FREE TỪ BILL 6TR',
    originalPrice: '3.000.000đ',
    promoPrice: '0đ',
    condition:
      'Miễn phí 100% khi hóa đơn tiệc từ 6.000.000đ trở lên (chưa bao gồm thuế VAT; dưới 6tr tính 2.500.000đ)',
    featured: true,
    features: [
      'Phông Backdrop tròn hoặc vòm in tên bé theo chủ đề Bé trai / Bé gái',
      'Line bóng bay nghệ thuật phối màu pastel hoặc hoàng gia',
      'Bộ 2–3 trụ bánh Gallery trưng bày ảnh gia đình & bánh sinh nhật',
      '01 hình Chibi bé + bảng Welcome đặt cửa phòng tiệc',
      'Miễn phí lắp đặt hoàn thiện trước giờ đón khách 60 phút',
    ],
  },
  {
    id: 'tier-premium',
    name: 'Gói Decor Nâng Cao 3D',
    badge: 'CHO SẢNH > 50 KHÁCH',
    originalPrice: '4.500.000đ',
    promoPrice: '0đ (≥ 6 bàn)',
    condition: 'Miễn phí cho tiệc từ 6 bàn trở lên · Hoặc nâng cấp chỉ +1.000.000đ – 1.500.000đ từ gói 0đ',
    features: [
      'Phông vòm đôi / 3 lớp kích thước lớn (ngang 3m – 4m) nổi bật sân khấu',
      'Line bóng dày 2 màu/3 màu + phụ kiện nơ lụa hoặc mô hình 3D cỡ lớn',
      '02 Chibi bé cỡ lớn + bộ chữ nổi tên bé đặt sàn chụp ảnh',
      'Full bộ 3 trụ Gallery cao cấp + khung ảnh + phụ kiện trang trí bàn tiệc',
      'Tặng kèm Chú hề hoạt náo vặn bóng & dẫn nghi thức bốc đồ thôi nôi (≥ 6 bàn)',
    ],
  },
  {
    id: 'tier-bespoke',
    name: 'Gói Thiết Kế Độc Quyền',
    badge: 'THEO Ý TƯỞNG RIÊNG',
    originalPrice: '6.500.000đ+',
    promoPrice: 'Trừ ngay 3.000.000đ',
    condition:
      'Khấu trừ trực tiếp giá trị gói Decor 0đ (3.000.000đ) khi hóa đơn tiệc từ 6.000.000đ trở lên (chưa bao gồm thuế VAT)',
    features: [
      'Thiết kế bản vẽ 2D/3D riêng theo nhân vật, màu sắc yêu thích của bố mẹ',
      'Kết hợp hoa tươi nhập khẩu, đèn Neon / LED tên bé và thảm sàn đồng bộ',
      'Khu vực photobooth check-in cỡ lớn cho tiệc trên 50 khách',
      'Đội ngũ kỹ thuật túc trực hỗ trợ chụp ảnh & điều phối âm thanh ánh sáng',
      'Tặng kèm Chú hề hoạt náo + Miễn phí mang rượu quê vào phòng tiệc',
    ],
  },
]

export const DECOR_ADDON_PRICES: DecorAddonPrice[] = [
  {
    name: 'Chú hề hoạt náo vặn bóng & dẫn nghi thức bốc đồ thôi nôi',
    price: '600.000đ / 90 phút',
    note: 'Tặng MIỄN PHÍ 0đ cho tiệc đặt từ ≥ 6 bàn',
  },
  {
    name: 'Phí mang rượu nấu, rượu ngâm gia đình vào phòng tiệc',
    price: '0đ (Miễn phí)',
    note: 'Áp dụng cho mọi tiệc thôi nôi & sinh nhật',
  },
  {
    name: 'In thêm hình Chibi bé / Bảng tên dựng sàn (Formex 5mm)',
    price: '150.000đ / chi tiết',
    note: 'Thiết kế & cắt CNC sẵn theo ảnh bố mẹ gửi',
  },
  {
    name: 'Bóng bay Jumbo in tên bé / Dây đèn LED trang trí phông',
    price: '350.000đ / set',
    note: 'Tùy chọn thêm để góc chụp ảnh lung linh hơn',
  },
  {
    name: 'Mâm cúng thôi nôi truyền thống & bộ đồ chơi bốc đồ cho bé',
    price: 'Hỗ trợ đặt hộ theo yêu cầu',
    note: 'Bày trí sẵn gọn gàng trước giờ đón khách',
  },
]

export const SAMPLE_MENU_PAGES = [
  { pageNumber: 1, title: 'Đồ uống & Chính sách miễn phí rượu quê', image: '/assets/menu/menu-01.jpg' },
  { pageNumber: 2, title: 'Thực đơn Khai vị & Soup hải sản', image: '/assets/menu/menu-02.jpg' },
  { pageNumber: 3, title: 'Món Hải sản, Nem cua bể & Đặc sản', image: '/assets/menu/menu-03.jpg' },
  { pageNumber: 4, title: 'Hải sản tươi sống Hải Phòng (Trang 4)', image: '/assets/menu/menu-04.jpg' },
  { pageNumber: 5, title: 'Món tiệc chọn sẵn (Trang 5)', image: '/assets/menu/menu-05.jpg' },
  { pageNumber: 6, title: 'Lẩu & Món chính đại tiệc (Trang 6)', image: '/assets/menu/menu-06.jpg' },
]

export const TIME_SLOTS = [
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '12:00',
  '17:00',
  '17:30',
  '18:00',
  '18:30',
  '19:00',
  '19:30',
  '20:00',
]

// Đánh giá chỉ hiển thị khi có lời trích dẫn xác thực từ Google Maps / Fanpage kèm sự đồng ý của khách hàng
export const MOCK_REVIEWS: CustomerReview[] = []

// Dữ liệu mẫu giả lập rõ ràng (chỉ phục vụ chế độ demo nội bộ khi bật VITE_ENABLE_DEMO_ADMIN=true)
export const MOCK_INQUIRIES: MockInquiry[] = [
  {
    id: 'DEMO-01',
    customerName: 'Khách hàng mẫu 01',
    phone: '0900 000 101',
    eventType: 'Sinh nhật bé trai',
    guestCountLabel: '65 khách (7 bàn)',
    roomCode: 'HTL',
    roomFloorLabel: 'Tầng 5',
    expectedDate: '25/12/2026',
    timeSlot: '18:00',
    promoNote: 'Đủ ĐK: Trọn gói Decor 0đ + Tặng Chú hề + Free mang rượu',
    status: 'contacting',
    assignedSale: 'Sale Demo 01',
    notes: [
      {
        time: '10:15 · Demo',
        author: 'Hệ thống',
        content: 'Bản ghi mẫu dùng để minh họa giao diện quản lý yêu cầu đặt tiệc.',
      },
    ],
  },
  {
    id: 'DEMO-02',
    customerName: 'Khách hàng mẫu 02',
    phone: '0900 000 102',
    eventType: 'Sinh nhật bé gái',
    guestCountLabel: '20 khách (2 bàn)',
    roomCode: 'V3',
    roomFloorLabel: 'Tầng 1',
    expectedDate: '28/12/2026',
    timeSlot: '18:30',
    promoNote: 'Bill ≥ 6tr nhận Trọn gói Decor 0đ + Free mang rượu',
    status: 'new',
    notes: [],
  },
]

export interface MenuDishItem {
  name: string
  note?: string
}

export interface MenuSubGroup {
  title: string
  columns: MenuDishItem[][] // 1 cột căn giữa hoặc 2 cột song song giống Buffet Poseidon
}

export interface MenuCategoryTab {
  id: string
  label: string
  groups: MenuSubGroup[]
}

// Danh mục thực đơn chuẩn Lưu Gia Palace (tổng hợp trực tiếp từ menu thực tế — không hiển thị giá, Sale báo giá trực tiếp)
export const MENU_CATEGORIES: MenuCategoryTab[] = [
  {
    id: 'hai-san',
    label: 'Hải sản tươi sống',
    groups: [
      {
        title: 'HẢI SẢN NƯỚNG & CHẾ BIẾN TẠI BẾP',
        columns: [
          [
            { name: 'Ốc hương hấp gừng sả' },
            { name: 'Ốc hương nướng mộc' },
            { name: 'Ốc hương xào bơ tỏi' },
            { name: 'Ốc hương rang me' },
            { name: 'Ốc hương xào chua ngọt' },
            { name: 'Hàu biển mù tạt' },
            { name: 'Hàu nướng mỡ hành' },
            { name: 'Hàu nướng mọi' },
            { name: 'Hàu nướng cay Lưu Gia', note: 'món đặc trưng' },
          ],
          [
            { name: 'Móng tay xào húng' },
            { name: 'Móng tay xào chua ngọt' },
            { name: 'Móng tay xào nấm' },
            { name: 'Móng tay xào cay Lưu Gia', note: 'món đặc trưng' },
            { name: 'Mực tươi hấp sả' },
            { name: 'Mực nướng mộc / nướng sa tế' },
            { name: 'Mực nướng muối ớt' },
            { name: 'Mực xào cần tỏi' },
            { name: 'Mực chiên bơ tỏi / chiên mắm' },
          ],
        ],
      },
      {
        title: 'HẢI SẢN ĐẶC SẢN HẢI PHÒNG',
        columns: [
          [
            { name: 'Tôm hùm bỏ lò phô mai', note: 'theo mùa' },
            { name: 'Ghẹ biển tươi sống hấp nóng', note: 'theo mùa' },
            { name: 'Tôm rang' },
            { name: 'Tôm ủ muối' },
            { name: 'Tôm chiên' },
            { name: 'Tôm nướng' },
          ],
          [
            { name: 'Ngao hai vòi hấp sả' },
            { name: 'Ngao hai vòi xào húng / chua ngọt' },
            { name: 'Ngao hai vòi hấp kiểu Thái / nấu canh chua' },
            { name: 'Sâng hấp kiểu Thái' },
            { name: 'Sâng nướng mỡ hành' },
            { name: 'Sò huyết hấp sả / nướng mộc / xào rau răm' },
          ],
        ],
      },
    ],
  },
  {
    id: 'khai-vi',
    label: 'Khai vị & Súp',
    groups: [
      {
        title: 'SÚP KHAI VỊ & MÓN CHIÊN NÓNG',
        columns: [
          [
            { name: 'Súp hải sản' },
            { name: 'Súp cua măng tây' },
            { name: 'Súp gà nấm tươi', note: 'bé yêu thích' },
            { name: 'Súp bào ngư', note: 'theo ngày' },
            { name: 'Nem hải sản' },
            { name: 'Nem cua bể Hải Phòng', note: 'đặc sản Hải Phòng' },
          ],
          [
            { name: 'Ngô chiên bơ', note: 'bé yêu thích' },
            { name: 'Khoai tây chiên', note: 'bé yêu thích' },
            { name: 'Khoai lang chiên' },
            { name: 'Nấm tuyết chiên trứng mặn' },
            { name: 'Củ quả chiên xù sốt vừng' },
            { name: 'Đậu hũ sốt trứng mặn' },
            { name: 'Rau xào theo mùa' },
          ],
        ],
      },
    ],
  },
  {
    id: 'salad',
    label: 'Salad & Nộm',
    groups: [
      {
        title: 'SALAD & NỘM THANH MÁT',
        columns: [
          [
            { name: 'Nộm hoa chuối tép' },
            { name: 'Nộm xoài tôm' },
            { name: 'Nộm củ hũ dừa nõn tôm' },
            { name: 'Salad Bưởi Tôm' },
            { name: 'Salad Bơ hạnh nhân' },
            { name: 'Salad Lưu Gia', note: 'món đặc trưng' },
            { name: 'Salad Nhiệt đới' },
          ],
        ],
      },
    ],
  },
  {
    id: 'goi-sashimi',
    label: 'Gỏi & Sashimi',
    groups: [
      {
        title: 'GỎI TƯƠI & SASHIMI CÁ HỒI',
        columns: [
          [
            { name: 'Gỏi tôm Lưu Gia', note: 'món đặc trưng' },
            { name: 'Gỏi tôm mù tạt' },
            { name: 'Gỏi bạch tuộc sả quất' },
            { name: 'Cá hồi nướng phô mai' },
            { name: 'Sashimi cá hồi tươi', note: 'theo ngày' },
            { name: 'Gỏi mù tạt cá hồi', note: 'theo ngày' },
          ],
        ],
      },
    ],
  },
  {
    id: 'mon-chinh',
    label: 'Món chính & Gia cầm',
    groups: [
      {
        title: 'ĐẶC SẢN GÀ & VỊT TRỜI',
        columns: [
          [
            { name: 'Gà rang gừng' },
            { name: 'Gà rang muối' },
            { name: 'Gà chiên mắm' },
            { name: 'Gà rán', note: 'bé yêu thích' },
            { name: 'Gà luộc lá chanh' },
            { name: 'Gà hấp lá sen', note: 'nguyên con' },
          ],
          [
            { name: 'Đùi gà chiên xù', note: 'bé yêu thích' },
            { name: 'Cánh gà chiên xù', note: 'bé yêu thích' },
            { name: 'Cánh gà chiên mắm' },
            { name: 'Vịt trời hấp', note: 'nguyên con' },
            { name: 'Vịt trời om măng' },
            { name: 'Vịt trời nấu sấu' },
          ],
        ],
      },
    ],
  },
  {
    id: 'com-my-be',
    label: 'Cơm · Mỳ · Món cho bé',
    groups: [
      {
        title: 'CƠM RANG · MỲ · MIẾN & MÓN GIA ĐÌNH',
        columns: [
          [
            { name: 'Cơm rang hải sản' },
            { name: 'Cơm rang trứng', note: 'bé yêu thích' },
            { name: 'Cơm rang thập cẩm' },
            { name: 'Mỳ xào dưa bò' },
            { name: 'Mỳ xào hải sản' },
            { name: 'Mỳ xào thập cẩm' },
            { name: 'Mỳ Spaghetti', note: 'bé yêu thích' },
            { name: 'Miến xào hải sản' },
            { name: 'Miến xào cua bể' },
          ],
          [
            { name: 'Thịt rang cháy cạnh' },
            { name: 'Trứng rán', note: 'bé yêu thích' },
            { name: 'Trứng đúc thịt', note: 'bé yêu thích' },
            { name: 'Trứng thịt bằm' },
            { name: 'Đậu hũ lướt ván' },
            { name: 'Đậu hũ tẩm hành' },
            { name: 'Đậu hũ sốt cà chua' },
          ],
        ],
      },
    ],
  },
  {
    id: 'trang-mieng',
    label: 'Tráng miệng & Đồ uống',
    groups: [
      {
        title: 'TRÁNG MIỆNG & ĐỒ UỐNG TIỆC',
        columns: [
          [
            { name: 'Dưa hấu tươi' },
            { name: 'Dứa ngọt theo mùa' },
            { name: 'Ổi giòn' },
            { name: 'Bưởi da xanh' },
            { name: 'Sữa chua mát lạnh', note: 'bé yêu thích' },
            { name: 'Caramel truyền thống', note: 'bé yêu thích' },
          ],
          [
            { name: 'Nước suối & Nước ngọt các loại' },
            { name: 'Nước ép trái cây tươi theo mùa' },
            { name: 'Bia lon & Bia chai cao cấp' },
            { name: 'Rượu vang nhập khẩu' },
            {
              name: 'Miễn phí mang rượu nấu, rượu ngâm vào phòng tiệc',
              note: 'không tính phí mở chai — áp dụng mọi tiệc',
            },
          ],
        ],
      },
    ],
  },
]
