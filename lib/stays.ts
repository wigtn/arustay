import { asLocale, text, type Locale, type Localized } from "./renewal-copy";

export type FacilityId =
  | "lounge"
  | "kitchen"
  | "laundry"
  | "luggage"
  | "wifi"
  | "elevator"
  | "luggageHelp"
  | "express";
export type Facility = { id: FacilityId; name: Localized; body: Localized };
export type Room = {
  slug: string;
  name: Localized;
  description: Localized;
  images: string[];
  capacity: number | null;
  size: number | null;
  beds: Localized | null;
  bathroom: "privateBath" | null;
  bathtub: boolean | null;
  draft: boolean;
  amenities?: ("wifi" | "aircon" | "television" | "privateBath" | "hairdryer" | "towels" | "drinkingWater")[];
};
export type Stay = {
  id: string;
  active: boolean;
  name: Localized;
  introduction: Localized;
  features: Localized[];
  image: string | null;
  images?: string[];
  bookingUrl: string | null;
  address: Localized | null;
  coordinates: { latitude: number; longitude: number } | null;
  maps: { google: string; naver: string; embed: string } | null;
  transport: Localized;
  checkin: string | null;
  checkout: string | null;
  email: string;
  guestGuideUrl: string;
  facilities: Facility[];
  draft: boolean;
  rooms: Room[];
};

const wifi: Facility = {
  id: "wifi",
  name: text("Free Wi-Fi", "무료 와이파이", "無料Wi-Fi", "免费Wi-Fi", "免費Wi-Fi"),
  body: text(
    "Stay connected throughout your stay.",
    "머무는 동안 편리하게 연결하세요.",
    "滞在中も快適につながる。",
    "入住期间，随时保持连接。",
    "入住期間，隨時保持連線。",
  ),
};
const express: Facility = {
  id: "express",
  name: text(
    "Express Check-in & Check-out",
    "빠른 체크인·체크아웃",
    "スピーディーなチェックイン・チェックアウト",
    "快速入住与退房",
    "快速入住與退房",
  ),
  body: text(
    "Spend less time checking in and more time enjoying Seoul. Book through our official website and automatically enjoy an extra hour before check-out.",
    "체크인은 빠르게, 서울을 즐기는 시간은 더 길게. 공식 홈페이지에서 예약하시면 체크아웃이 자동으로 1시간 연장됩니다.",
    "チェックインは手早く済ませて、ソウルをもっと満喫。公式サイトからのご予約で、チェックアウトが自動的に1時間延長されます。",
    "缩短办理入住的时间，尽情享受首尔。通过官网预订，退房时间自动延后一小时。",
    "縮短辦理入住的時間，盡情享受首爾。透過官網預訂，退房時間自動延後一小時。",
  ),
};

// Edit booking URLs here once supplied. null opens a truthful preparation notice.
// guestGuideUrl (external Notion page, same for every language) and the branch
// email are edited here too.
// These records also drive navigation, pages, the booking dialog and the sitemap.
export const stays: Stay[] = [
  {
    id: "wangsimni",
    active: true,
    name: text("Wangsimni", "왕십리", "往十里", "往十里", "往十里"),
    introduction: text(
      "A quiet place to return to, with Seongsu and central Seoul within easy reach.",
      "성수와 서울의 주요 지역을 편리하게 오가며, 하루 끝에 편안히 돌아오는 곳.",
      "聖水やソウル中心部へのアクセスが便利。一日の終わりに、ほっとくつろげる場所。",
      "轻松前往圣水与首尔中心，在一天结束后安心归来。",
      "輕鬆前往聖水與首爾中心，在一天結束後安心歸來。",
    ),
    features: [
      text(
        "Wangsimni Station",
        "왕십리역 인근",
        "往十里駅近く",
        "邻近往十里站",
        "鄰近往十里站",
      ),
      text(
        "Easy access to Seongsu",
        "성수 접근성",
        "聖水へのアクセス",
        "便捷前往圣水",
        "便捷前往聖水",
      ),
      text(
        "Simple, practical rooms",
        "실용적이고 단정한 객실",
        "シンプルで機能的な客室",
        "简洁实用的客房",
        "簡潔實用的客房",
      ),
    ],
    image: "/images/optimized/hero.avif",
    bookingUrl: null,
    address: text(
      "18, Wangsimni-ro 22-gil, Seongdong-gu, Seoul",
      "서울특별시 성동구 왕십리로22길 18",
      "ソウル特別市 城東区 往十里路22キル18",
      "首尔特别市城东区往十里路22街18号",
      "首爾特別市城東區往十里路22街18號",
    ),
    coordinates: { latitude: 37.5635136, longitude: 127.0351235 },
    maps: {
      google: "https://maps.app.goo.gl/fM8XncmPdbCt14yo7",
      naver: "https://naver.me/GntGYVbf",
      embed:
        "https://www.google.com/maps?q=37.5635136,127.0351235&z=16&output=embed",
    },
    transport: text(
      "A short walk from Wangsimni Station. Explore Seongsu, Dongdaemun and central Seoul from one connected neighborhood.",
      "왕십리역에서 도보로 이동할 수 있습니다. 성수, 동대문과 서울의 다양한 지역으로 여행을 이어가세요.",
      "往十里駅から徒歩圏内。聖水、東大門、ソウル中心部へ便利にお出かけいただけます。",
      "从往十里站步行可达，轻松探索圣水、东大门和首尔中心。",
      "從往十里站步行可達，輕鬆探索聖水、東大門和首爾中心。",
    ),
    checkin: "15:00",
    checkout: "11:00",
    email: "arustay26@gmail.com",
    guestGuideUrl:
      "https://magenta-cornflower-5f2.notion.site/ARU-STAY-Guest-Guide-37e704ac609c8074a55ed7f35b85b1e2",
    facilities: [
      {
        id: "lounge",
        name: text("Lounge", "라운지", "ラウンジ", "休息室", "休息室"),
        body: text(
          "A shared space for a light meal or a little downtime, with a water dispenser and microwave.",
          "가벼운 식사를 하거나 잠시 쉬어 가기 좋은 공용 공간입니다. 정수기와 전자레인지가 있습니다.",
          "軽い食事やひと休みに使える共有スペース。ウォーターサーバーと電子レンジを備えています。",
          "可享用简餐或稍作休息的共享空间，配有饮水机和微波炉。",
          "可享用簡餐或稍作休息的共用空間，配有飲水機和微波爐。",
        ),
      },
      {
        id: "laundry",
        name: text("Washer & Dryer", "세탁기·건조기", "洗濯機・乾燥機", "洗衣机与烘干机", "洗衣機與烘乾機"),
        body: text(
          "Wash and dry your clothes in the lounge. ₩10,000 per wash-and-dry cycle, or free when you book through our official website.",
          "라운지에서 세탁과 건조를 할 수 있습니다. 세탁·건조 1회 ₩10,000이며, 공식 홈페이지에서 예약하시면 무료입니다.",
          "ラウンジで洗濯と乾燥ができます。洗濯・乾燥1回につき₩10,000、公式サイトからのご予約なら無料です。",
          "可在休息室洗衣和烘干。每次洗烘₩10,000，通过官网预订即可免费使用。",
          "可在休息室洗衣和烘乾。每次洗烘₩10,000，透過官網預訂即可免費使用。",
        ),
      },
      {
        id: "luggage",
        name: text("Luggage Storage", "짐 보관", "荷物預かり", "行李寄存", "行李寄存"),
        body: text(
          "Free luggage storage from 9 AM to 6 PM.",
          "오전 9시부터 오후 6시까지 무료로 짐을 맡기실 수 있습니다.",
          "午前9時から午後6時まで、無料で荷物をお預かりします。",
          "上午9点至下午6点提供免费行李寄存。",
          "上午9點至下午6點提供免費行李寄存。",
        ),
      },
      wifi,
      {
        id: "elevator",
        name: text("Elevator", "엘리베이터", "エレベーター", "电梯", "電梯"),
        body: text(
          "Reach your room comfortably, whichever floor you’re staying on.",
          "몇 층에 머무르시든 객실까지 편하게 올라가실 수 있습니다.",
          "何階のお部屋でも、楽に移動できます。",
          "无论入住哪一层，都能轻松抵达客房。",
          "無論入住哪一層，都能輕鬆抵達客房。",
        ),
      },
      express,
    ],
    draft: false,
    rooms: [
      {
        slug: "double",
        name: text("Double Room", "더블룸", "ダブルルーム", "双人房", "雙人房"),
        description: text(
          "A 14 m² room for up to 2 guests, with one double bed and a private bathroom. Includes free Wi-Fi, air conditioning, a flat-screen TV and a hair dryer.",
          "더블 침대 1개와 전용 욕실을 갖춘 14m² 객실로 최대 2명이 머무를 수 있습니다. 무료 와이파이, 에어컨, 평면 TV, 헤어드라이어를 제공합니다.",
          "ダブルベッド1台と専用バスルームを備えた14m²の客室。定員は2名です。無料Wi-Fi、エアコン、薄型テレビ、ヘアドライヤーをご利用いただけます。",
          "14平方米客房，配有1张双人床和独立卫浴，最多入住2人。提供免费Wi-Fi、空调、平板电视和吹风机。",
          "14平方公尺客房，配有1張雙人床和獨立衛浴，最多入住2人。提供免費Wi-Fi、冷氣、平板電視和吹風機。",
        ),
        capacity: 2,
        size: 14,
        beds: text(
          "1 double bed (1300 x 2000 mm)",
          "더블 침대 1개 (1300 × 2000 mm)",
          "ダブルベッド1台（1300 × 2000 mm）",
          "1张双人床（1300 × 2000 mm）",
          "1張雙人床（1300 × 2000 mm）",
        ),
        images: Array.from(
          { length: 7 },
          (_, i) => `/images/optimized/double-${i + 1}.avif`,
        ),
        bathroom: "privateBath",
        bathtub: null,
        draft: false,
      },
      {
        slug: "twin",
        name: text("Twin Room", "트윈룸", "ツインルーム", "双床房", "雙床房"),
        description: text(
          "A 15 m² room for up to 2 guests, with two single beds and a private bathroom. Includes free Wi-Fi, air conditioning, a flat-screen TV and a hair dryer.",
          "싱글 침대 2개와 전용 욕실을 갖춘 15m² 객실로 최대 2명이 머무를 수 있습니다. 무료 와이파이, 에어컨, 평면 TV, 헤어드라이어를 제공합니다.",
          "シングルベッド2台と専用バスルームを備えた15m²の客室。定員は2名です。無料Wi-Fi、エアコン、薄型テレビ、ヘアドライヤーをご利用いただけます。",
          "15平方米客房，配有2张单人床和独立卫浴，最多入住2人。提供免费Wi-Fi、空调、平板电视和吹风机。",
          "15平方公尺客房，配有2張單人床和獨立衛浴，最多入住2人。提供免費Wi-Fi、冷氣、平板電視和吹風機。",
        ),
        capacity: 2,
        size: 15,
        beds: text(
          "2 single beds (900 x 2000 mm each)",
          "싱글 침대 2개 (각 900 × 2000 mm)",
          "シングルベッド2台（各900 × 2000 mm）",
          "2张单人床（每张900 × 2000 mm）",
          "2張單人床（每張900 × 2000 mm）",
        ),
        // Photos 3–6 are the same shots as double 4–7. Sharing the files keeps
        // them from appearing twice in the location gallery.
        images: [
          "/images/optimized/twin-1.avif",
          "/images/optimized/twin-2.avif",
          "/images/optimized/double-4.avif",
          "/images/optimized/double-5.avif",
          "/images/optimized/double-6.avif",
          "/images/optimized/double-7.avif",
        ],
        bathroom: "privateBath",
        bathtub: null,
        draft: false,
      },
      {
        slug: "deluxe-double",
        name: text(
          "Deluxe Double Room",
          "디럭스 더블룸",
          "デラックスダブルルーム",
          "豪华双人房",
          "豪華雙人房",
        ),
        description: text(
          "An 18 m² room for up to 2 guests, with one double bed and a private bathroom with a bathtub. Includes free Wi-Fi, air conditioning and a TV.",
          "더블 침대 1개와 욕조가 있는 전용 욕실을 갖춘 18m² 객실로 최대 2명이 머무를 수 있습니다. 무료 와이파이, 에어컨, TV를 제공합니다.",
          "ダブルベッド1台とバスタブ付きの専用バスルームを備えた18m²の客室。定員は2名です。無料Wi-Fi、エアコン、テレビをご利用いただけます。",
          "18平方米客房，配有1张双人床和带浴缸的独立卫浴，最多入住2人。提供免费Wi-Fi、空调和电视。",
          "18平方公尺客房，配有1張雙人床和附浴缸的獨立衛浴，最多入住2人。提供免費Wi-Fi、冷氣和電視。",
        ),
        capacity: 2,
        size: 18,
        beds: text(
          "1 double bed (1300 x 2000 mm)",
          "더블 침대 1개 (1300 × 2000 mm)",
          "ダブルベッド1台（1300 × 2000 mm）",
          "1张双人床（1300 × 2000 mm）",
          "1張雙人床（1300 × 2000 mm）",
        ),
        images: Array.from(
          { length: 3 },
          (_, i) => `/images/revision-12/wangsimni-deluxe-double-${i + 1}.jpg`,
        ),
        bathroom: "privateBath",
        bathtub: true,
        draft: false,
        // Only what the supplied photos and information confirm.
        amenities: ["wifi", "aircon", "television", "privateBath"],
      },
    ],
  },
  {
    id: "dongdaemun",
    active: true,
    name: text("Dongdaemun", "동대문", "東大門", "东大门", "東大門"),
    introduction: text(
      "A cozy base near Dongdaemun’s local markets, with rooms for solo travelers, friends, and families.",
      "동대문의 시장 가까이에서 편안히 머무세요. 혼자 떠나는 여행부터 친구, 가족과 함께하는 여행까지 아우르는 객실을 갖추고 있습니다.",
      "東大門の市場にほど近い、くつろぎの拠点。一人旅から友人同士、ご家族での旅行まで、それぞれに合う客室をご用意しています。",
      "邻近东大门当地市场的温馨住所，提供适合独行旅客、朋友及家庭入住的客房。",
      "鄰近東大門當地市場的溫馨住所，提供適合獨行旅客、朋友及家庭入住的客房。",
    ),
    features: [
      text("1 min from Dongdaemun Station", "동대문역에서 도보 1분", "東大門駅から徒歩1分", "距东大门站步行1分钟", "距東大門站步行1分鐘"),
      text("Rooms for 1–4 guests", "1–4인 객실", "1〜4名様向けの客室", "可住1–4人的客房", "可住1–4人的客房"),
      text("Private bathrooms", "전용 욕실", "専用バスルーム", "独立浴室", "獨立浴室"),
    ],
    image: "/images/revision-11/dongdaemun-location-1.jpg",
    images: Array.from({ length: 4 }, (_, i) => `/images/revision-11/dongdaemun-location-${i + 1}.jpg`),
    bookingUrl: null,
    address: null,
    coordinates: null,
    maps: null,
    transport: text(
      "The exact address and directions will be added after confirmation.",
      "정확한 주소와 교통 안내는 확인 후 업데이트됩니다.",
      "正確な住所とアクセスは確認後に更新します。",
      "准确地址和交通指南将在确认后更新。",
      "準確地址和交通指南將在確認後更新。",
    ),
    checkin: null,
    checkout: "11:00",
    email: "arustaydongdaemun@gmail.com",
    guestGuideUrl:
      "https://magenta-cornflower-5f2.notion.site/ARU-STAY-Dongdaemun-Guest-Guide-e75704ac609c8255a1a4812efd70a4b6",
    facilities: [
      {
        id: "kitchen",
        name: text("Shared Kitchen", "공용 주방", "共用キッチン", "共享厨房", "共用廚房"),
        body: text(
          "Pick up groceries at the supermarket next door and prepare a simple meal. The kitchen has an induction cooktop, pots and pans, a microwave, a water dispenser, and tableware.",
          "바로 옆 슈퍼마켓에서 장을 봐 간단한 식사를 만들어 보세요. 주방에는 인덕션, 냄비와 프라이팬, 전자레인지, 정수기, 식기가 있습니다.",
          "隣のスーパーで食材を買って、簡単な食事を作れます。キッチンにはIHコンロ、鍋とフライパン、電子レンジ、ウォーターサーバー、食器を備えています。",
          "在隔壁超市买些食材，做一顿简单的饭菜。厨房配有电磁炉、锅具、微波炉、饮水机和餐具。",
          "在隔壁超市買些食材，做一頓簡單的飯菜。廚房配有電磁爐、鍋具、微波爐、飲水機和餐具。",
        ),
      },
      {
        id: "laundry",
        name: text("Washer & Dryer", "세탁기·건조기", "洗濯機・乾燥機", "洗衣机与烘干机", "洗衣機與烘乾機"),
        body: text(
          "Wash and dry your clothes in the kitchen area. ₩10,000 per wash-and-dry cycle, or free when you book through our official website.",
          "주방 공간에서 세탁과 건조를 할 수 있습니다. 세탁·건조 1회 ₩10,000이며, 공식 홈페이지에서 예약하시면 무료입니다.",
          "キッチンスペースで洗濯と乾燥ができます。洗濯・乾燥1回につき₩10,000、公式サイトからのご予約なら無料です。",
          "可在厨房区域洗衣和烘干。每次洗烘₩10,000，通过官网预订即可免费使用。",
          "可在廚房區域洗衣和烘乾。每次洗烘₩10,000，透過官網預訂即可免費使用。",
        ),
      },
      {
        id: "luggage",
        name: text("Luggage Storage", "짐 보관", "荷物預かり", "行李寄存", "行李寄存"),
        body: text(
          "Free luggage storage from 9 AM to 7 PM.",
          "오전 9시부터 오후 7시까지 무료로 짐을 맡기실 수 있습니다.",
          "午前9時から午後7時まで、無料で荷物をお預かりします。",
          "上午9点至晚上7点提供免费行李寄存。",
          "上午9點至晚上7點提供免費行李寄存。",
        ),
      },
      wifi,
      {
        id: "luggageHelp",
        name: text(
          "No Elevator? We’ll Lend a Hand",
          "엘리베이터가 없어도, 저희가 도와드릴게요",
          "エレベーターがなくても、お手伝いします",
          "没有电梯？我们来帮忙",
          "沒有電梯？我們來幫忙",
        ),
        body: text(
          "There’s no elevator, but we’re happy to help with your luggage at check-in and check-out. Just ask at the front desk, available from 9 AM to 7 PM.",
          "엘리베이터는 없지만 체크인과 체크아웃 때 짐 옮기는 것을 기꺼이 도와드립니다. 오전 9시부터 오후 7시까지 운영하는 프런트 데스크에 말씀해 주세요.",
          "エレベーターはありませんが、チェックイン・チェックアウトの際に荷物運びをお手伝いします。午前9時から午後7時まで、フロントデスクにお気軽にお声がけください。",
          "本店没有电梯，但我们很乐意在入住和退房时帮您搬运行李。前台服务时间为上午9点至晚上7点，请随时告诉我们。",
          "本店沒有電梯，但我們很樂意在入住和退房時幫您搬運行李。櫃檯服務時間為上午9點至晚上7點，請隨時告訴我們。",
        ),
      },
      express,
    ],
    draft: true,
    rooms: [
      {
        slug: "single",
        name: text("Single Room", "싱글룸", "シングルルーム", "单人房", "單人房"),
        description: text("A compact room for solo travelers, with a single bed and warm wood accents. Soft lighting creates a cozy place to unwind after a day exploring Seoul.", "혼자 여행하는 분을 위한 아담한 객실입니다. 싱글 침대와 따뜻한 나무 소재, 은은한 조명이 어우러져 서울을 둘러본 뒤 편안히 쉬기 좋습니다.", "一人旅にぴったりのコンパクトな客室。シングルベッドと温かみのある木のアクセントを配し、柔らかな照明がソウル散策の後にくつろげる空間をつくります。", "为独行旅客打造的精巧客房，配有一张单人床，以温润木饰点缀。柔和灯光营造舒适氛围，让您在游览首尔一天后放松身心。", "為獨行旅客打造的精巧客房，配有一張單人床，以溫潤木飾點綴。柔和燈光營造舒適氛圍，讓您在遊覽首爾一天後放鬆身心。"),
        capacity: 1,
        size: 9,
        beds: text("1 single bed (850 × 1900 mm)", "싱글 침대 1개 (850 × 1900 mm)", "シングルベッド1台（850 × 1900 mm）", "1张单人床（850 × 1900 mm）", "1張單人床（850 × 1900 mm）"),
        images: Array.from({ length: 6 }, (_, i) => `/images/revision-11/dongdaemun-single-${i + 1}.jpg`),
        bathroom: "privateBath",
        bathtub: null,
        draft: false,
        amenities: ["wifi", "aircon", "television", "privateBath", "hairdryer", "towels", "drinkingWater"],
      },
      {
        slug: "double",
        name: text("Double Room", "더블룸", "ダブルルーム", "双人房", "雙人房"),
        description: text("A cozy room for two, with a double bed, warm bedside lighting, and simple wooden furnishings. A welcoming base for exploring Seoul together.", "더블 침대와 따뜻한 침대 옆 조명, 단정한 원목 가구를 갖춘 2인 객실입니다. 함께 서울을 여행하며 편안히 머물 수 있습니다.", "ダブルベッド、温かみのあるベッドサイドの照明、シンプルな木製家具を備えた2名様向けの客室。お二人でソウルを巡る旅の拠点に。", "温馨的双人客房，配有一张双人床、暖色床头灯和简约木质家具，是两人一起探索首尔的舒适落脚点。", "溫馨的雙人客房，配有一張雙人床、暖色床頭燈和簡約木質家具，是兩人一起探索首爾的舒適落腳點。"),
        capacity: 2,
        size: 14,
        beds: text("1 double bed (1350 × 1900 mm)", "더블 침대 1개 (1350 × 1900 mm)", "ダブルベッド1台（1350 × 1900 mm）", "1张双人床（1350 × 1900 mm）", "1張雙人床（1350 × 1900 mm）"),
        images: Array.from({ length: 15 }, (_, i) => `/images/revision-11/dongdaemun-double-${i + 1}.jpg`),
        bathroom: "privateBath",
        bathtub: null,
        draft: false,
        amenities: ["wifi", "aircon", "television", "privateBath", "hairdryer", "towels", "drinkingWater"],
      },
      {
        slug: "twin",
        name: text("Twin Room", "트윈룸", "ツインルーム", "双床房", "雙床房"),
        description: text("Travel together and enjoy your own bed. With two single beds, warm wood accents, and a simple layout, this room is a comfortable choice for friends or travel companions.", "함께 여행하면서 각자의 침대에서 편히 쉬세요. 싱글 침대 2개와 따뜻한 나무 소재, 단정한 구조를 갖춰 친구나 여행 동반자와 머물기 좋습니다.", "一緒に旅をしながら、それぞれのベッドでゆっくりと。シングルベッド2台、温かみのある木のアクセント、シンプルな間取りで、友人同士や旅仲間との滞在におすすめです。", "结伴出游，也能享有各自的睡眠空间。两张单人床、温润木饰与简洁布局，为朋友或旅伴提供舒适的住宿选择。", "結伴出遊，也能享有各自的睡眠空間。兩張單人床、溫潤木飾與簡潔格局，為朋友或旅伴提供舒適的住宿選擇。"),
        capacity: 2,
        size: 16,
        beds: text("2 single beds (850 × 1900 mm each)", "싱글 침대 2개 (각 850 × 1900 mm)", "シングルベッド2台（各850 × 1900 mm）", "2张单人床（每张850 × 1900 mm）", "2張單人床（每張850 × 1900 mm）"),
        images: Array.from({ length: 8 }, (_, i) => `/images/revision-11/dongdaemun-twin-${i + 1}.jpg`),
        bathroom: "privateBath",
        bathtub: null,
        draft: false,
        amenities: ["wifi", "aircon", "television", "privateBath", "hairdryer", "towels", "drinkingWater"],
      },
      {
        slug: "triple",
        name: text("Triple Room", "트리플룸", "トリプルルーム", "三人房", "三人房"),
        description: text("A welcoming room for up to three guests, with a double bed and a single bed. Light walls and wooden furnishings create a warm setting for a stay with friends or family.", "더블 침대와 싱글 침대를 갖춘 최대 3인 객실입니다. 밝은 벽과 원목 가구가 따뜻한 분위기를 만들어 친구나 가족과 함께 머물기 좋습니다.", "ダブルベッド1台とシングルベッド1台を備えた、最大3名様までの客室。明るい壁と木製家具が温かな雰囲気をつくり、ご友人やご家族との滞在に適しています。", "最多可住三人的温馨客房，配有一张双人床和一张单人床。浅色墙面与木质家具营造暖意，适合与朋友或家人一同入住。", "最多可住三人的溫馨客房，配有一張雙人床和一張單人床。淺色牆面與木質家具營造暖意，適合與朋友或家人一同入住。"),
        capacity: 3,
        size: 20,
        beds: text("1 double bed (1350 × 1900 mm) + 1 single bed (850 × 1900 mm)", "더블 침대 1개 (1350 × 1900 mm) + 싱글 침대 1개 (850 × 1900 mm)", "ダブルベッド1台（1350 × 1900 mm）＋シングルベッド1台（850 × 1900 mm）", "1张双人床（1350 × 1900 mm）+ 1张单人床（850 × 1900 mm）", "1張雙人床（1350 × 1900 mm）+ 1張單人床（850 × 1900 mm）"),
        images: Array.from({ length: 7 }, (_, i) => `/images/revision-11/dongdaemun-triple-${i + 1}.jpg`),
        bathroom: "privateBath",
        bathtub: null,
        draft: false,
        amenities: ["wifi", "aircon", "television", "privateBath", "hairdryer", "towels", "drinkingWater"],
      },
      {
        slug: "deluxe-family",
        name: text("Deluxe Family Room", "디럭스 패밀리룸", "デラックスファミリールーム", "豪华家庭房", "豪華家庭房"),
        description: text("Stay together in a room with two double beds, accommodating up to four guests. Warm wooden furnishings and soft bedside lighting make it a welcoming space for families or friends.", "더블 침대 2개를 갖춘 객실에서 최대 4명이 함께 머무를 수 있습니다. 따뜻한 원목 가구와 은은한 침대 옆 조명이 가족이나 친구와 편안히 쉬는 공간을 만들어 줍니다.", "ダブルベッド2台を備え、最大4名様でご一緒にお泊まりいただける客室。温かみのある木製家具と柔らかなベッドサイドの照明が、ご家族やご友人との滞在を心地よく彩ります。", "配有两张双人床，最多可容纳四人一同入住。温润的木质家具与柔和的床头灯光，为家人或朋友营造温馨舒适的相聚空间。", "配有兩張雙人床，最多可容納四人一同入住。溫潤的木質家具與柔和的床頭燈光，為家人或朋友營造溫馨舒適的相聚空間。"),
        capacity: 4,
        size: 23,
        beds: text("2 double beds (1350 × 1900 mm each)", "더블 침대 2개 (각 1350 × 1900 mm)", "ダブルベッド2台（各1350 × 1900 mm）", "2张双人床（每张1350 × 1900 mm）", "2張雙人床（每張1350 × 1900 mm）"),
        images: Array.from({ length: 7 }, (_, i) => `/images/revision-11/dongdaemun-deluxe-family-${i + 1}.jpg`),
        bathroom: "privateBath",
        bathtub: null,
        draft: false,
        amenities: ["wifi", "aircon", "television", "privateBath", "hairdryer", "towels", "drinkingWater"],
      },
    ],
  },
];

export const activeStays = stays.filter((stay) => stay.active);
export const getStay = (id: string) =>
  activeStays.find((stay) => stay.id === id);
export const getRoom = (stay: Stay, slug: string) =>
  stay.rooms.find((room) => room.slug === slug);
/** Cover photo first, then branch photos, then every room photo, without repeats. */
export const galleryImages = (stay: Stay) => [
  ...new Set([
    ...(stay.image ? [stay.image] : []),
    ...(stay.images ?? []),
    ...stay.rooms.flatMap((room) => room.images),
  ]),
];
export const stayPath = (stay: Stay) => `/locations/${stay.id}`;
export const roomPath = (stay: Stay, room: Room) =>
  `${stayPath(stay)}/rooms/${room.slug}`;
export const value = (localized: Localized, locale: string) =>
  localized[asLocale(locale)];
export function bookingHref(stay: Stay): string | null {
  if (!stay.bookingUrl) return null;
  try {
    const url = new URL(stay.bookingUrl);
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}
export const localizedPath = (path: string, locale: Locale | string) =>
  locale === "en" ? path : `/${locale}${path === "/" ? "" : path}`;
