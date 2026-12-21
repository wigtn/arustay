import type { Metadata } from "next";
import { BUSINESS, EMAIL, INSTAGRAM_URL, OTA_URLS, SITE_URL } from "./constants";
import { routing } from "@/i18n/routing";
import { asLocale, getCopy, text } from "./renewal-copy";
import {
  localizedPath,
  roomPath,
  stayPath,
  value,
  type Stay,
  type Room,
} from "./stays";

const ogLocales = { en: "en_US", ko: "ko_KR", ja: "ja_JP", zh: "zh_CN", "zh-Hant": "zh_TW" };
const city = text("Seoul", "서울", "ソウル", "首尔", "首爾");

export function homeSearchCopy(locale: string) {
  return {
    title: value(text(
      "ARU STAY | Guesthouse in Seoul",
      "아루스테이 | 서울 왕십리 게스트하우스",
      "ARU STAY | ソウル・往十里のゲストハウス",
      "ARU STAY | 首尔往十里旅宿",
      "ARU STAY | 首爾往十里旅宿",
    ), locale),
    description: value(text(
      "Discover ARU STAY in Seoul. Compare private double and twin rooms near Wangsimni Station, view photos and facilities, and find check-in information.",
      "서울 아루스테이의 지점과 객실을 둘러보세요. 왕십리역 인근 더블룸·트윈룸의 사진과 전용 욕실, 편의시설, 체크인 정보를 확인할 수 있습니다.",
      "ソウルのゲストハウスARU STAY。往十里駅近くのダブル・ツインルーム、専用バスルーム、設備、チェックイン方法をご案内。写真を見ながら宿泊先をご検討ください。",
      "探索首尔ARU STAY旅宿。查看往十里站附近配有独立卫浴的双人房与双床房、客房照片、公共设施及入住指南，为首尔之旅选择合适的住宿。",
      "探索首爾ARU STAY旅宿。查看往十里站附近配有獨立衛浴的雙人房與雙床房、客房照片、公共設施及入住指南，為首爾之旅選擇合適的住宿。",
    ), locale),
  };
}

export function staySearchCopy(stay: Stay, locale: string) {
  return {
    title: `ARU STAY ${value(stay.name, locale)} | ${value(city, locale)}`,
    description: stay.id === "wangsimni" ? value(text(
      "Stay near Wangsimni Station in Seoul. Explore ARU STAY's double and twin rooms with private bathrooms, free Wi-Fi, self check-in and access to Seongsu.",
      "서울 왕십리역 인근 아루스테이 왕십리점입니다. 전용 욕실을 갖춘 더블룸·트윈룸, 무료 와이파이, 셀프 체크인과 성수 방면 교통 정보를 확인하세요.",
      "ソウル・往十里駅近くのARU STAY。専用バスルーム付きのダブル・ツインルーム、無料Wi-Fi、セルフチェックイン、聖水方面へのアクセスをご案内します。",
      "ARU STAY往十里分店位于首尔往十里站附近。查看配有独立卫浴的双人房与双床房、免费Wi-Fi、自助入住说明及前往圣水的交通信息。",
      "ARU STAY往十里分店位於首爾往十里站附近。查看配有獨立衛浴的雙人房與雙床房、免費Wi-Fi、自助入住說明及前往聖水的交通資訊。",
    ), locale) : value(stay.introduction, locale),
  };
}

export function roomSearchTitle(stay: Stay, room: Room, locale: string) {
  return `${value(room.name, locale)} | ARU STAY ${value(stay.name, locale)} · ${value(city, locale)}`;
}

// Sharing crawlers receive the original JPEG; page images stay optimized AVIF.
// The original and optimized image names share the same asset stem.
function shareImage(image: string) {
  return image.startsWith("/images/optimized/") && image.endsWith(".avif")
    ? image.replace("/images/optimized/", "/images/").replace(/\.avif$/, ".jpg")
    : image;
}

export function pageMetadata(
  locale: string,
  path: string,
  title: string,
  description: string,
  image = "/icon.png",
  draft = false,
): Metadata {
  const socialImage = shareImage(image);
  const ogLocale = ogLocales[asLocale(locale)];
  const url = `${SITE_URL}${localizedPath(path, locale)}`;
  const languages = Object.fromEntries(
    routing.locales.map((lang) => [
      lang,
      `${SITE_URL}${localizedPath(path, lang)}`,
    ]),
  );
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { ...languages, "x-default": `${SITE_URL}${path}` },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "ARU STAY",
      type: "website",
      locale: ogLocale,
      alternateLocale: Object.values(ogLocales).filter((item) => item !== ogLocale),
      images: [{
        url: `${SITE_URL}${socialImage}`,
        alt: title,
        ...(socialImage.endsWith(".jpg") ? { type: "image/jpeg" } : {}),
      }],
    },
    twitter: {
      card: socialImage === "/icon.png" ? "summary" : "summary_large_image",
      title,
      description,
      images: [{ url: `${SITE_URL}${socialImage}`, alt: title }],
    },
    robots: { index: !draft, follow: true },
  };
}

const brand = text("ARU STAY", "아루스테이", "ARU STAY", "ARU STAY", "ARU STAY");
const abs = (path: string) => `${SITE_URL}${path}`;
// Listing URLs without tracking parameters, for sameAs.
const cleanUrl = (href: string) => {
  const url = new URL(href);
  return `${url.origin}${url.pathname}`;
};
const feature = (name: string) => ({
  "@type": "LocationFeatureSpecification",
  name,
  value: true,
});
const defaultAmenities = ["wifi", "aircon", "tv", "privateBath", "hairdryer"] as const;
export const faqKeys = ["Benefit", "Times", "Late", "Luggage", "Choose"] as const;

/** Organization + WebSite. The WebSite names are what search engines use as the site name. */
export function siteData(locale: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: BUSINESS.name,
        alternateName: BUSINESS.alternateNames,
        url: SITE_URL,
        logo: abs("/icon.png"),
        email: EMAIL,
        telephone: BUSINESS.telephone,
        sameAs: [INSTAGRAM_URL],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "reservations",
          telephone: BUSINESS.telephone,
          email: EMAIL,
          availableLanguage: ["en", "ko", "ja", "zh", "zh-Hant"],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: BUSINESS.name,
        alternateName: BUSINESS.alternateNames,
        url: SITE_URL,
        inLanguage: locale,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}

function roomNode(stay: Stay, room: Room, locale: string) {
  const c = getCopy(locale);
  const amenities = room.amenities ?? defaultAmenities;
  return {
    "@type": "HotelRoom",
    "@id": `${abs(roomPath(stay, room))}#room`,
    name: value(room.name, locale),
    description: value(room.description, locale),
    url: abs(localizedPath(roomPath(stay, room), locale)),
    image: room.images.map((image) => abs(shareImage(image))),
    ...(room.capacity
      ? { occupancy: { "@type": "QuantitativeValue", maxValue: room.capacity } }
      : {}),
    ...(room.size
      ? { floorSize: { "@type": "QuantitativeValue", value: room.size, unitCode: "MTK" } }
      : {}),
    ...(room.beds ? { bed: value(room.beds, locale) } : {}),
    amenityFeature: [
      ...amenities.map((key) => feature(c[key])),
      ...(room.bathtub ? [feature(c.bathtub)] : []),
    ],
  };
}

export function lodgingData(stay: Stay, locale: string) {
  if (stay.draft || !stay.address || !stay.coordinates) return null;
  const images = [
    ...(stay.image ? [stay.image] : []),
    ...(stay.images ?? []),
    ...stay.rooms.filter((room) => !room.draft).flatMap((room) => room.images.slice(0, 2)),
  ];
  // Phone, price range and booking-site listings are recorded for the Wangsimni stay.
  const wangsimni = stay.id === "wangsimni";
  return {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    "@id": `${abs(stayPath(stay))}#lodging`,
    name: `ARU STAY ${value(stay.name, locale)}`,
    alternateName: [
      `${value(brand, "ko")} ${value(stay.name, "ko")}`,
      `ARU STAY ${value(stay.name, "en")}`,
    ],
    description: `${value(stay.introduction, locale)} ${value(stay.transport, locale)}`,
    url: abs(localizedPath(stayPath(stay), locale)),
    image: [...new Set(images)].map((image) => abs(shareImage(image))),
    email: stay.email,
    ...(wangsimni
      ? {
          telephone: BUSINESS.telephone,
          priceRange: BUSINESS.priceRange,
          sameAs: Object.values(OTA_URLS).map(cleanUrl),
        }
      : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: value(stay.address, locale),
      addressLocality: value(city, locale),
      addressCountry: "KR",
    },
    geo: { "@type": "GeoCoordinates", ...stay.coordinates },
    ...(stay.maps ? { hasMap: stay.maps.google } : {}),
    checkinTime: stay.checkin,
    checkoutTime: stay.checkout,
    amenityFeature: stay.facilities
      // "No elevator" is help offered, not an amenity to declare.
      .filter((item) => item.id !== "luggageHelp")
      .map((item) => feature(value(item.name, locale))),
    containsPlace: stay.rooms
      .filter((room) => !room.draft)
      .map((room) => roomNode(stay, room, locale)),
    parentOrganization: { "@id": `${SITE_URL}/#organization` },
  };
}

export function roomData(stay: Stay, room: Room, locale: string) {
  if (stay.draft || room.draft) return null;
  return {
    "@context": "https://schema.org",
    ...roomNode(stay, room, locale),
    containedInPlace: { "@id": `${abs(stayPath(stay))}#lodging` },
  };
}

/** Breadcrumb trail: home, then each [name, path] pair. */
export function breadcrumbData(locale: string, trail: [string, string][]) {
  const items: [string, string][] = [["ARU STAY", "/"], ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: abs(localizedPath(path, locale)),
    })),
  };
}

export function faqData(locale: string) {
  const c = getCopy(locale);
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: faqKeys.map((key) => ({
      "@type": "Question",
      name: c[`faq${key}`],
      acceptedAnswer: { "@type": "Answer", text: c[`faq${key}Answer`] },
    })),
  };
}
