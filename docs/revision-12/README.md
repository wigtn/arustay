# 12차 기획 반영 · 2026-12-18

## 변경

- 언어: 중국어 번체 `zh-Hant` 추가(`/zh-Hant`). 메뉴 표기 EN / 日本語 / 简体中文 / 繁體中文 / 한국어. hreflang, 사이트맵, llms.txt 포함. 기존 `/zh` 주소 유지.
- Our locations: 대표 사진 → 기존 지점 사진 → 객실 사진 순. 왕십리 13장, 동대문 47장. 지점 상세 페이지의 갤러리도 동일.
- 왕십리 Double 4–7번과 Twin 3–6번은 같은 파일이라 지점 갤러리에는 한 번만 표시. 객실별 갤러리 장수는 그대로(7장, 6장).
- 왕십리 객실: Double·Twin 침대 크기, Deluxe Double Room 정보와 사진 3장.
- 공통 Facilities 섹션·메뉴 제거. 지점별 시설 6개와 Guest Guide 배너를 객실 목록 아래에 배치(메인, 지점 상세).
- Footer: 지점별 이메일, 사업자 정보, Copyright 변경. 전화번호 제거.

## 수정 위치

- 시설 문구, 지점 이메일, Guest Guide URL(`guestGuideUrl`), 예약 URL: `lib/stays.ts`
- 배너 문구: `lib/renewal-copy.ts`의 `guideTitle`, `guideBody`, `guideButton`
- 사업자 정보: `content/*.json`의 `footer.business`
- Deluxe 사진 재생성: `node scripts/import-revision12-images.mjs /path/to/folder`. 원본의 GPS 등 메타데이터는 제거됨.

## 제한

- 관리자 CMS의 DB는 ko/en/ja/zh만 허용하므로 번체는 JSON과 코드에서만 관리. CMS 반영 기능은 현재 꺼져 있음.
- 영문 외 번역은 원어민 감수를 거치지 않음.
