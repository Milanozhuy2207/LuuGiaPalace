export type RoomFloor = 1 | 5 | 6 | 7
export type RoomCategory = 'vip' | 'hall'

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
}

export interface DecorConcept {
  id: string
  title: string
  categoryKey: 'girl' | 'boy' | 'birthday'
  categoryLabel: string
  subtitle: string
  image: string
  recommendedRooms: string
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
  subtitle: 'Nhà Hàng & Trung Tâm Sự Kiện Cao Cấp',
  slogan: 'Trọn vẹn khoảnh khắc đáng nhớ bên người thân yêu',
  hotlinePrimary: '038 983 9719',
  hotlineSecondary: '079 628 8729',
  openHours: '09h00 – 22h30 (Phục vụ tất cả các ngày trong tuần)',
  address: 'Số 35 Nguyễn Đức Cảnh, Lê Chân, Hải Phòng (Tầng 1 & Tầng 5 – 7)',
  facebookUrl: 'https://www.facebook.com/LuuGiaPalace',
  mapUrl: 'https://maps.app.goo.gl/gejUsbnW3GonP7TSA',
  totalMenuPages: 27,
  promos: {
    freeDecorRule: 'Tặng trọn gói Decor 0 Đồng cho hóa đơn chưa thuế từ 6.000.000đ',
    clownRule: 'Tặng Chú hề hoạt náo vui nhộn cho tiệc đặt từ ≥ 6 bàn khách',
    corkageRule: 'Miễn phí phí mang rượu nấu, rượu ngâm vào nhà hàng',
  },
}

// Ảnh không gian sang trọng minh họa cho Hero & Phòng (sẽ thay bằng ảnh thật khi khách up thư mục image/)
export const HERO_SLIDES = [
  {
    id: 'slide-1',
    image:
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1920&q=85',
    caption: 'Đại sảnh tiệc & hội nghị đèn chùm pha lê sang trọng tại trung tâm Hải Phòng',
  },
  {
    id: 'slide-2',
    image: '/assets/decor/decor-07.jpg',
    caption: 'Không gian tiệc sinh nhật & thôi nôi view kính thành phố lung linh',
  },
  {
    id: 'slide-3',
    image:
      'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=1920&q=85',
    caption: 'Hệ thống Phòng VIP riêng tư & ẩm thực hải sản thượng hạng',
  },
]

// Đầy đủ 10 không gian thực tế tại Tầng 1 và Tầng 5 – 7 (không có Tầng 4)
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
    capacityLabel: '6 – 10 người',
    tagline: 'Không gian tiếp khách & dùng bữa gia đình riêng tư ngay Tầng 1',
    description:
      'Phòng VIP khép kín ấm cúng tại Tầng 1, thuận tiện di chuyển, bàn tròn sang trọng phù hợp cho bữa cơm thân mật gia đình hoặc tiếp đón đối tác kín đáo.',
    amenities: ['Bàn tròn xoay VIP', 'Điều hòa riêng', 'Âm thanh nhẹ', 'Phục vụ riêng'],
    highlightPerk: 'Free Decor bàn tiệc khi tổng bill chưa thuế ≥ 6.000.000đ',
    coverImage:
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80',
    gallery: ['/assets/decor/decor-04.jpg', '/assets/decor/decor-01.jpg'],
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
    capacityLabel: '10 – 12 người',
    tagline: 'Phòng VIP bàn lớn Tầng 1 cho tiệc sinh nhật & họp mặt nhóm nhỏ',
    description:
      'Sức chứa tiêu chuẩn 10 – 12 khách trong không gian riêng tư tại Tầng 1, lý tưởng cho tiệc mừng sinh nhật ấm cúng hoặc gặp gỡ đối tác.',
    amenities: ['Bàn tròn lớn 12 ghế', 'Cách âm riêng tư', 'Màn hình TV', 'Điều hòa riêng'],
    highlightPerk: 'Free Decor khi tổng bill chưa thuế ≥ 6.000.000đ',
    coverImage:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    gallery: ['/assets/decor/decor-04.jpg', '/assets/decor/decor-07.jpg'],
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
    capacityLabel: '12 – 20 người',
    tagline: 'Phòng VIP đại gia đình 2–3 bàn có góc dựng Backdrop thôi nôi / sinh nhật',
    description:
      'Không gian VIP rộng rãi nhất Tầng 1 dành cho đại gia đình 12 – 20 người. Có khoảng trống đẹp để lắp phông trang trí sinh nhật bé, thôi nôi hoặc mừng thọ.',
    amenities: ['Góc lắp Backdrop Decor', '2 – 3 bàn tiệc', 'Âm thanh riêng', 'Cách âm kín đáo'],
    highlightPerk: 'Chỉ ~2–3 bàn dễ dàng đạt bill 6tr nhận ngay Gói Decor 0 Đồng',
    coverImage: '/assets/decor/decor-05.jpg',
    gallery: ['/assets/decor/decor-01.jpg', '/assets/decor/decor-08.jpg', '/assets/decor/decor-11.jpg'],
  },
  {
    id: 'room-htl',
    code: 'HTL',
    slug: 'hoi-truong-lon-htl',
    name: 'Hội Trường Lớn HTL',
    floor: 5,
    category: 'hall',
    minCapacity: 51,
    maxCapacity: 300,
    capacityLabel: '> 50 khách · đến 300 khách',
    tagline: 'Đại sảnh đèn chùm pha lê Tầng 5 cho tiệc thôi nôi lớn, hội nghị & tiệc cưới',
    description:
      'Đại sảnh sự kiện chủ lực tại Tầng 5 với hệ thống đèn chùm pha lê sang trọng, cửa kính view thành phố Hải Phòng, sân khấu lớn, màn hình LED và âm thanh ánh sáng chuyên nghiệp.',
    amenities: ['Sân khấu & Màn hình LED', 'Âm thanh sự kiện', 'View kính thành phố', 'Khu đón khách Gallery'],
    highlightPerk: 'Free Decor 0 Đồng (bill ≥ 6tr) + Tặng Chú hề hoạt náo (≥ 6 bàn)',
    coverImage:
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1400&q=85',
    gallery: ['/assets/decor/decor-07.jpg', '/assets/decor/decor-09.jpg', '/assets/decor/decor-01.jpg'],
  },
  {
    id: 'room-htn',
    code: 'HTN',
    slug: 'hoi-truong-nho-htn',
    name: 'Hội Trường Nhỏ HTN',
    floor: 5,
    category: 'hall',
    minCapacity: 20,
    maxCapacity: 50,
    capacityLabel: '≤ 50 khách · 3 – 5 bàn',
    tagline: 'Sảnh tiệc vừa vặn 30 – 50 khách ấm cúng, không lo loãng không gian',
    description:
      'Tọa lạc tại Tầng 5, Hội trường nhỏ HTN được thiết kế tối ưu cho các buổi tiệc sinh nhật, thôi nôi 3 – 5 bàn, họp lớp hoặc liên hoan phòng ban cần sân khấu riêng.',
    amenities: ['Bục sân khấu & Phông tiệc', 'Âm thanh & Micro', 'Ánh sáng ấm cúng', 'Thang máy lên thẳng sảnh'],
    highlightPerk: 'Free trọn gói Backdrop Decor khi tổng bill chưa thuế ≥ 6.000.000đ',
    coverImage: '/assets/decor/decor-07.jpg',
    gallery: ['/assets/decor/decor-08.jpg', '/assets/decor/decor-01.jpg'],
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
    capacityLabel: '6 – 10 người',
    tagline: 'Phòng VIP tầng cao yên tĩnh, view thoáng đãng cho 6 – 10 khách',
    description:
      'Không gian VIP Tầng 6 sang trọng, tách biệt ồn ào, mang lại trải nghiệm ẩm thực tinh tế cho gia đình nhỏ và khách quý.',
    amenities: ['View tầng cao', 'Bàn tròn VIP', 'Điều hòa riêng', 'Phục vụ tận bàn'],
    highlightPerk: 'Free Decor bàn tiệc khi tổng bill chưa thuế ≥ 6.000.000đ',
    coverImage:
      'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1200&q=80',
    gallery: ['/assets/decor/decor-04.jpg'],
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
    capacityLabel: '6 – 10 người',
    tagline: 'Phòng VIP Tầng 6 riêng tư cho tiệc sinh nhật nhỏ & tiếp đón đối tác',
    description:
      'Thiết kế đồng bộ chuẩn Hoàng gia tại Tầng 6 với ánh sáng vàng ấm áp, nội thất tinh tế cho nhóm 6 – 10 thực khách.',
    amenities: ['Bàn tròn xoay', 'Cách âm tuyệt đối', 'Điều hòa riêng', 'Phục vụ chu đáo'],
    highlightPerk: 'Miễn phí mang rượu nấu, rượu ngâm vào nhà hàng',
    coverImage:
      'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=1200&q=80',
    gallery: ['/assets/decor/decor-04.jpg'],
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
    capacityLabel: '12 – 20 người',
    tagline: 'Phòng VIP lớn Tầng 6 view thành phố đẹp cho tiệc gia đình 2–3 bàn',
    description:
      'Phòng VIP quy mô 12 – 20 khách trên Tầng 6, sở hữu góc cửa kính ngắm trọn phố phường Hải Phòng về đêm và khu vực trang trí Backdrop sinh nhật riêng.',
    amenities: ['View kính thành phố', 'Góc lắp Backdrop Decor', '2 – 3 bàn tiệc', 'Âm thanh riêng'],
    highlightPerk: 'Tặng Gói Decor 0 Đồng khi tổng bill chưa thuế ≥ 6.000.000đ',
    coverImage: '/assets/decor/decor-09.jpg',
    gallery: ['/assets/decor/decor-07.jpg', '/assets/decor/decor-04.jpg'],
  },
  {
    id: 'room-htl-2',
    code: 'HTL 2',
    slug: 'hoi-truong-lon-htl-2',
    name: 'Hội Trường Lớn HTL 2',
    floor: 7,
    category: 'hall',
    minCapacity: 51,
    maxCapacity: 300,
    capacityLabel: '> 50 khách · đến 300 khách',
    tagline: 'Đại sảnh tầng cao nhất (Tầng 7) tầm nhìn panorama toàn cảnh Hải Phòng',
    description:
      'Đại sảnh sự kiện trên Tầng 7 với tầm nhìn cao thoáng bậc nhất, không gian rực rỡ cho tiệc thôi nôi quy mô lớn, Gala Dinner, tổng kết cuối năm và hội nghị khách hàng.',
    amenities: ['Tầm nhìn Panorama Tầng 7', 'Sân khấu & Màn LED lớn', 'Âm thanh ánh sáng', 'Sảnh check-in riêng'],
    highlightPerk: 'Free Decor 0 Đồng (bill ≥ 6tr) + Tặng Chú hề hoạt náo (≥ 6 bàn)',
    coverImage:
      'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1400&q=85',
    gallery: ['/assets/decor/decor-09.jpg', '/assets/decor/decor-08.jpg'],
  },
  {
    id: 'room-htn-2',
    code: 'HTN 2',
    slug: 'hoi-truong-nho-htn-2',
    name: 'Hội Trường Nhỏ HTN 2',
    floor: 7,
    category: 'hall',
    minCapacity: 20,
    maxCapacity: 50,
    capacityLabel: '≤ 50 khách · 3 – 5 bàn',
    tagline: 'Hội trường 30 – 50 khách Tầng 7 có view phố đêm ấn tượng',
    description:
      'Không gian tiệc vừa phải trên Tầng 7 dành cho tiệc sinh nhật bé, thôi nôi gia đình 3 – 5 bàn hoặc tiệc liên hoan công ty muốn sự riêng tư trọn tầng cao.',
    amenities: ['View phố Tầng 7', 'Sân khấu trang trí Decor', 'Hệ thống âm thanh', 'Thang máy tốc độ cao'],
    highlightPerk: 'Free trọn gói Backdrop Decor khi tổng bill chưa thuế ≥ 6.000.000đ',
    coverImage: '/assets/decor/decor-08.jpg',
    gallery: ['/assets/decor/decor-01.jpg', '/assets/decor/decor-09.jpg'],
  },
]

export const FLOOR_DIRECTORY = [
  {
    floorLabel: 'TẦNG 1 · KHU PHÒNG VIP 1',
    roomsSummary: 'VIP V1 (6–10 ng) · V2 (10–12 ng) · V3 (12–20 ng)',
  },
  {
    floorLabel: 'TẦNG 5 · KHU HỘI TRƯỜNG 1',
    roomsSummary: 'Hội trường lớn HTL (>50 khách) · Hội trường nhỏ HTN (≤50 khách)',
  },
  {
    floorLabel: 'TẦNG 6 · KHU PHÒNG VIP 2',
    roomsSummary: 'VIP V5 (6–10 ng) · V6 (6–10 ng) · V7 (12–20 ng)',
  },
  {
    floorLabel: 'TẦNG 7 · KHU HỘI TRƯỜNG 2',
    roomsSummary: 'Hội trường lớn HTL 2 (>50 khách) · Hội trường nhỏ HTN 2 (≤50 khách)',
  },
]

export const REAL_DECOR_GALLERY: DecorConcept[] = [
  {
    id: 'decor-1',
    title: 'Concept Lâu Đài Hồng — Thôi Nôi Bé Linh Đan',
    categoryKey: 'girl',
    categoryLabel: 'Thôi nôi bé gái · Free từ bill 6tr',
    subtitle: 'Phông tròn lâu đài công chúa, bóng hồng phấn, chibi bé & trụ bánh Gallery',
    image: '/assets/decor/decor-01.jpg',
    recommendedRooms: 'V3, V7, HTN, HTL',
  },
  {
    id: 'decor-2',
    title: 'Concept Rồng Nhí Xanh Vàng — Bé Đăng Khoa',
    categoryKey: 'boy',
    categoryLabel: 'Thôi nôi bé trai · Free từ bill 6tr',
    subtitle: 'Phông tròn kết bóng xanh baby – vàng pastel tươi sáng kèm mô hình rồng con',
    image: '/assets/decor/decor-08.jpg',
    recommendedRooms: 'HTN, HTN 2, HTL, HTL 2',
  },
  {
    id: 'decor-3',
    title: 'Concept Nơ Lụa Hồng & View Phố — Bé Huyền Anh',
    categoryKey: 'birthday',
    categoryLabel: 'Sinh nhật · View kính thành phố',
    subtitle: 'Vòm đôi nơ lụa khổng lồ dưới ánh đèn chùm pha lê và khung cửa kính Hải Phòng',
    image: '/assets/decor/decor-07.jpg',
    recommendedRooms: 'V7, HTN, HTL, HTL 2',
  },
  {
    id: 'decor-4',
    title: 'Concept Khinh Khí Cầu Pastel — Bé Thái Minh',
    categoryKey: 'boy',
    categoryLabel: 'Thôi nôi bé trai · Free từ bill 6tr',
    subtitle: 'Tông xanh da trời dịu mắt cùng trụ Gallery ảnh gia đình ấm áp về đêm',
    image: '/assets/decor/decor-09.jpg',
    recommendedRooms: 'V3, V7, HTN, HTL',
  },
  {
    id: 'decor-5',
    title: 'Concept Vầng Trăng Xanh Mint — Bé Khôi Nguyên',
    categoryKey: 'boy',
    categoryLabel: 'Đầy tháng bé trai · Phòng VIP',
    subtitle: 'Phông vòm xanh pastel nổi bật trên nền tường xanh cổ vịt phào chỉ vàng sang trọng',
    image: '/assets/decor/decor-05.jpg',
    recommendedRooms: 'V3, V7, HTN',
  },
  {
    id: 'decor-6',
    title: 'Concept Hoa Hồng Kem Nơ — Bé Minh An',
    categoryKey: 'girl',
    categoryLabel: 'Thôi nôi bé gái · Free từ bill 6tr',
    subtitle: 'Tông kem bơ – hồng phấn tinh tế kèm bục trụ Gallery và mô hình chibi bé',
    image: '/assets/decor/decor-11.jpg',
    recommendedRooms: 'V3, V7, HTN, HTL',
  },
  {
    id: 'decor-7',
    title: 'Concept Mây Xanh Hồng — Bé Minh Anh',
    categoryKey: 'girl',
    categoryLabel: 'Sinh nhật bé gái · Free từ bill 6tr',
    subtitle: 'Khung tròn phối mây pastel xanh – hồng đào dịu nhẹ dưới đèn chùm ấm áp',
    image: '/assets/decor/decor-02.jpg',
    recommendedRooms: 'V3, HTN, HTN 2',
  },
  {
    id: 'decor-8',
    title: 'Concept Nâu Bơ Cánh Bướm — Bé Mộc Nhiên',
    categoryKey: 'birthday',
    categoryLabel: 'Thôi nôi · Tông Hàn Quốc',
    subtitle: 'Bảng màu be – nâu caramel hiện đại với cánh bướm nổi và trụ ảnh gia đình',
    image: '/assets/decor/decor-03.jpg',
    recommendedRooms: 'V3, V7, HTN, HTL',
  },
]

export const MOCK_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    quote:
      'Gia đình mình đặt tiệc thôi nôi 8 bàn tại Đại sảnh HTL Tầng 5 Lưu Gia Palace, ai đến cũng khen không gian đèn chùm sang trọng, view kính nhìn xuống phố cực đẹp. Đồ ăn hải sản lên nóng hổi đầy đặn, đặc biệt được tặng miễn phí trọn bộ phông Decor in tên bé và chú hề vặn bóng nên các bé thích mê!',
    author: 'Chị Nguyễn Minh Trang',
    context: 'Khách đặt tiệc thôi nôi 8 bàn tại Hội Trường Lớn HTL (Tầng 5)',
    rating: 5,
  },
  {
    id: 'rev-2',
    quote:
      'Phòng VIP V3 Tầng 1 rất kín đáo và thuận tiện cho ông bà lớn tuổi đi lại. Nhà mình đặt 3 bàn sinh nhật, hóa đơn hơn 7 triệu đã được nhà hàng tặng trọn bộ phông bóng trang trí cực xịn mà không phát sinh phụ phí.',
    author: 'Anh Phạm Đức Mạnh',
    context: 'Khách đặt tiệc sinh nhật gia đình tại Phòng VIP Lớn V3 (Tầng 1)',
    rating: 5,
  },
  {
    id: 'rev-3',
    quote:
      'Công ty mình tổ chức Year End Party 15 bàn trên Hội Trường Lớn HTL 2 Tầng 7. Màn hình LED sắc nét, âm thanh chuẩn, phục vụ nhanh nhẹn và còn được miễn phí mang rượu ngâm vào tiệc nên anh em rất hài lòng.',
    author: 'Chị Lê Hải Yến — Công ty Logistics Đông Hải',
    context: 'Khách đặt tiệc tổng kết 15 bàn tại Hội Trường Lớn HTL 2 (Tầng 7)',
    rating: 5,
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

export const MOCK_INQUIRIES: MockInquiry[] = [
  {
    id: 'LGP-1024',
    customerName: 'Chị Nguyễn Thu Hà',
    phone: '0912 368 889',
    eventType: 'Tiệc thôi nôi bé trai',
    guestCountLabel: '65 khách (~7 bàn)',
    roomCode: 'HTL',
    roomFloorLabel: 'Tầng 5',
    expectedDate: '20/12/2026',
    timeSlot: '18:00',
    promoNote: 'Đủ ĐK: Free Decor 0đ + Tặng Chú hề',
    status: 'contacting',
    assignedSale: 'Sale Minh Anh',
    notes: [
      {
        time: '10:42 · 10/12',
        author: 'Minh Anh',
        content:
          'Đã gửi Zalo bộ mẫu Decor Rồng Nhí xanh pastel & thực đơn 2.8tr/bàn. Chị Hà hẹn chiều Thứ 7 qua Tầng 5 xem sảnh HTL.',
      },
      {
        time: '10:15 · 10/12',
        author: 'Hệ thống',
        content: 'Khách để lại thông tin đặt lịch từ Trang chủ Lưu Gia Palace.',
      },
    ],
  },
  {
    id: 'LGP-1025',
    customerName: 'Anh Lê Hoàng Nam',
    phone: '0904 812 115',
    eventType: 'Sinh nhật gia đình',
    guestCountLabel: '10 người (1 bàn lớn)',
    roomCode: 'V1',
    roomFloorLabel: 'Tầng 1',
    expectedDate: '18/12/2026',
    timeSlot: '18:30',
    promoNote: 'Tư vấn set menu ≥ 6tr nhận Free Decor',
    status: 'new',
    notes: [
      {
        time: '11:20 · 10/12',
        author: 'Hệ thống',
        content: 'Khách cần Phòng VIP Tầng 1 dễ đi lại cho ông bà lớn tuổi.',
      },
    ],
  },
  {
    id: 'LGP-1026',
    customerName: 'Công ty TNHH Hải Đăng',
    phone: '0983 221 900',
    eventType: 'Hội nghị tổng kết cuối năm',
    guestCountLabel: '160 khách (~16 bàn)',
    roomCode: 'HTL 2',
    roomFloorLabel: 'Tầng 7',
    expectedDate: '28/12/2026',
    timeSlot: '17:30',
    promoNote: 'Cần màn hình LED + Xuất hóa đơn',
    status: 'new',
    notes: [],
  },
  {
    id: 'LGP-1023',
    customerName: 'Gia đình Anh Quốc Bảo',
    phone: '0988 512 339',
    eventType: 'Thôi nôi bé gái',
    guestCountLabel: '80 khách (~8 bàn)',
    roomCode: 'HTL',
    roomFloorLabel: 'Tầng 5',
    expectedDate: '26/12/2026',
    timeSlot: '11:00',
    promoNote: 'Đã chốt mẫu Lâu Đài Hồng + Chú hề',
    status: 'won',
    assignedSale: 'Sale Tuấn Kiệt',
    notes: [
      {
        time: '16:00 · 09/12',
        author: 'Tuấn Kiệt',
        content: 'Gia đình đã qua xem sảnh và chốt thực đơn 3.2tr/bàn.',
      },
    ],
  },
]
