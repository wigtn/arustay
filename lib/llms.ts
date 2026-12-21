import { BUSINESS, EMAIL, INSTAGRAM_URL, SITE_URL } from "./constants";
import { routing } from "@/i18n/routing";
import { asLocale, getCopy, text, type Locale } from "./renewal-copy";
import { faqKeys } from "./renewal-seo";
import {
  activeStays,
  localizedPath,
  roomPath,
  stayPath,
  value,
  type Stay,
} from "./stays";

// A plain-text summary of the site for AI assistants (https://llmstxt.org),
// one per language. Built from the same records as the pages, so it never
// drifts from them.

const languageNames: Record<Locale, string> = {
  en: "English",
  ko: "한국어",
  ja: "日本語",
  zh: "简体中文",
  "zh-Hant": "繁體中文",
};
export const llmsPath = (locale: string) =>
  locale === routing.defaultLocale ? "/llms.txt" : `/${locale}/llms.txt`;

const words = {
  brand: text("ARU STAY (아루스테이)", "아루스테이 (ARU STAY)", "ARU STAY（アルステイ / 아루스테이）", "ARU STAY（阿鲁住宿 / 아루스테이）", "ARU STAY（阿魯住宿 / 아루스테이）"),
  summary: text(
    "ARU STAY (Korean: 아루스테이, Japanese: アルステイ) is a guesthouse in Seoul, South Korea, with private rooms in {locations}. This is the official website: {site}",
    "아루스테이(ARU STAY)는 서울의 게스트하우스로, {locations}에 전용 욕실을 갖춘 개인실을 운영합니다. 공식 홈페이지: {site}",
    "ARU STAY（アルステイ、韓国語：아루스테이）は韓国・ソウルのゲストハウスです。{locations}に専用バスルーム付きの個室があります。公式サイト：{site}",
    "ARU STAY（阿鲁住宿，韩语：아루스테이）是位于韩国首尔的旅宿，在{locations}提供配有独立卫浴的私人客房。官方网站：{site}",
    "ARU STAY（阿魯住宿，韓語：아루스테이）是位於韓國首爾的旅宿，在{locations}提供配有獨立衛浴的私人客房。官方網站：{site}",
  ),
  and: text(" and ", ", ", "と", "和", "和"),
  keyFacts: text("Key facts", "핵심 정보", "基本情報", "基本信息", "基本資訊"),
  type: text("Type", "유형", "種別", "类型", "類型"),
  typeValue: text(
    "guesthouse with private rooms and private bathrooms",
    "전용 욕실을 갖춘 개인실 게스트하우스",
    "専用バスルーム付き個室のゲストハウス",
    "提供独立卫浴私人客房的旅宿",
    "提供獨立衛浴私人客房的旅宿",
  ),
  city: text("City", "도시", "都市", "城市", "城市"),
  cityValue: text("Seoul, South Korea", "대한민국 서울", "韓国・ソウル", "韩国首尔", "韓國首爾"),
  locations: text("Locations", "지점", "ロケーション", "分店", "分店"),
  phone: text("Phone", "전화", "電話", "电话", "電話"),
  email: text("Email", "이메일", "メール", "邮箱", "電子郵件"),
  languages: text("Other languages", "다른 언어", "他の言語", "其他语言", "其他語言"),
  page: text("Page", "페이지", "ページ", "页面", "頁面"),
  coordinates: text("Coordinates", "좌표", "座標", "坐标", "座標"),
  naverMap: text("Naver Map", "네이버 지도", "NAVERマップ", "Naver地图", "Naver地圖"),
  from: text("from {time}", "{time}부터", "{time}から", "{time}起", "{time}起"),
  until: text(
    "by {time} (12:00 noon when booked on the official website)",
    "{time}까지 (공식 홈페이지 예약 시 낮 12:00)",
    "{time}まで（公式サイトからの予約は正午12:00）",
    "{time}前（官网预订可延至中午12:00）",
    "{time}前（官網預訂可延至中午12:00）",
  ),
  checkout: text("Check-out", "체크아웃", "チェックアウト", "退房", "退房"),
  highlights: text("Highlights", "특징", "特徴", "特色", "特色"),
  pending: text(
    "Status: address and arrival details are being finalized.",
    "상태: 주소와 체크인 안내는 확정 후 업데이트됩니다.",
    "状況：住所とチェックインのご案内は確定後に更新します。",
    "状态：地址和入住说明将在确认后更新。",
    "狀態：地址和入住說明將在確認後更新。",
  ),
  guests: text("up to {n} guest(s)", "최대 {n}명", "定員{n}名", "最多{n}人", "最多{n}人"),
  separator: text("; ", ", ", "、", "、", "、"),
};

function stayBlock(stay: Stay, locale: Locale): string {
  const c = getCopy(locale);
  const w = (key: keyof typeof words) => words[key][locale];
  const url = (path: string) => `${SITE_URL}${localizedPath(path, locale)}`;
  const names = [...new Set([value(stay.name, "en"), `아루스테이 ${value(stay.name, "ko")}`])]
    .filter((name) => name !== value(stay.name, locale))
    .join(" / ");
  const lines = [
    `## ARU STAY ${value(stay.name, locale)} (${names})`,
    "",
    value(stay.introduction, locale),
    "",
    `- ${w("page")}: ${url(stayPath(stay))}`,
  ];
  if (stay.address) {
    const addresses = [...new Set([value(stay.address, locale), value(stay.address, "en"), value(stay.address, "ko")])];
    lines.push(`- ${c.address}: ${addresses[0]} (${addresses.slice(1).join(" / ")})`);
  }
  if (stay.coordinates) {
    lines.push(
      `- ${w("coordinates")}: ${stay.coordinates.latitude}, ${stay.coordinates.longitude}`,
    );
  }
  if (stay.maps) {
    lines.push(`- Google Maps: ${stay.maps.google}`, `- ${w("naverMap")}: ${stay.maps.naver}`);
  }
  if (!stay.draft) lines.push(`- ${c.transport}: ${value(stay.transport, locale)}`);
  if (stay.checkin) {
    lines.push(`- ${c.checkin}: ${w("from").replace("{time}", stay.checkin)}`);
  }
  if (stay.checkout) {
    lines.push(`- ${w("checkout")}: ${w("until").replace("{time}", stay.checkout)}`);
  }
  lines.push(
    `- ${w("highlights")}: ${stay.features.map((item) => value(item, locale)).join(w("separator"))}`,
  );
  lines.push(`- ${w("email")}: ${stay.email}`);
  if (stay.facilities.length) {
    lines.push(`- ${c.facilities}: ${stay.facilities.map((item) => value(item.name, locale)).join(", ")}`);
  }
  if (stay.draft) lines.push(`- ${w("pending")}`);
  const rooms = stay.rooms.filter((room) => !room.draft);
  if (rooms.length) {
    lines.push("", `### ${c.rooms}`, "");
    for (const room of rooms) {
      const guests = room.capacity
        ? w("guests")
            .replace("{n}", String(room.capacity))
            .replace("guest(s)", room.capacity > 1 ? "guests" : "guest")
        : null;
      const specs = [
        guests,
        room.beds ? value(room.beds, locale) : null,
        room.size ? `${room.size} m²` : null,
        room.bathroom ? c[room.bathroom] : null,
      ].filter(Boolean);
      const name = [...new Set([value(room.name, locale), value(room.name, "en")])];
      lines.push(
        `- [${name[0]}${name[1] ? ` (${name[1]})` : ` (${value(room.name, "ko")})`}](${url(roomPath(stay, room))})` +
          `${specs.length ? `: ${specs.join(", ")}.` : "."} ${value(room.description, locale)}`,
      );
    }
  }
  return lines.join("\n");
}

export function llmsText(input: string): string {
  const locale = asLocale(input);
  const c = getCopy(locale);
  const w = (key: keyof typeof words) => words[key][locale];
  const url = (path: string) => `${SITE_URL}${localizedPath(path, locale)}`;
  const locations = activeStays.map((stay) => value(stay.name, locale));
  return [
    `# ${w("brand")}`,
    "",
    `> ${w("summary")
      .replace("{locations}", locations.join(w("and")))
      .replace("{site}", url("/"))}`,
    "",
    `## ${w("keyFacts")}`,
    "",
    `- ${w("type")}: ${w("typeValue")}`,
    `- ${w("city")}: ${w("cityValue")}`,
    `- ${w("locations")}: ${locations.join(", ")}`,
    `- ${c.benefitLabel}: ${c.benefitBody} (${c.benefitFine})`,
    `- ${w("phone")}: ${BUSINESS.telephone}`,
    `- ${w("email")}: ${EMAIL}`,
    `- Instagram: ${INSTAGRAM_URL}`,
    `- ${w("languages")}: ${routing.locales
      .filter((other) => other !== locale)
      .map((other) => `[${languageNames[other]}](${SITE_URL}${llmsPath(other)})`)
      .join(", ")}`,
    "",
    ...activeStays.flatMap((stay) => [stayBlock(stay, locale), ""]),
    `## ${c.faqTitle}`,
    "",
    ...faqKeys.flatMap((key) => [
      `### ${c[`faq${key}`]}`,
      "",
      c[`faq${key}Answer`],
      "",
    ]),
    `## ${c.policies}`,
    "",
    `- [${c.policies}](${url("/policies")})`,
    `- [${c.privacy}](${url("/privacy")})`,
    `- [${c.terms}](${url("/terms")})`,
    "",
  ].join("\n");
}

export const llmsResponse = (locale: string) =>
  new Response(llmsText(locale), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Language": locale,
    },
  });
