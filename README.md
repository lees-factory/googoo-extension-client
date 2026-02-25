# Googoo (Chrome Extension)

Svelte + Vite로 빌드하는 Chrome 확장 프로그램. **배포물은 `dist/`의 순수 HTML/CSS/JS**이다.

## 프로젝트 구조

- **popup/** — Svelte UI (툴바 아이콘 클릭 시 팝업)
- **options/** — Svelte UI (확장 프로그램 옵션 페이지)
- **src/content/** — Content script (TS → `content.js`, IIFE)
- **src/background/** — Service worker (TS → `background.js`, ESM)
- **public/manifest.json** — MV3 manifest (빌드 시 `dist/`로 복사)

## 개발

```sh
pnpm install
pnpm run build
```

빌드 결과는 `dist/`에 생성된다.

- `dist/popup/index.html` + assets
- `dist/options/index.html` + assets
- `dist/content.js`
- `dist/background.js`
- `dist/manifest.json`

파일 변경 시 자동 재빌드:

```sh
pnpm run dev
```

## 로컬 테스트 (크롬에 로드)

1. Chrome에서 `chrome://extensions` 열기
2. **개발자 모드** 켜기
3. **압축해제된 확장 프로그램을 로드합니다** 클릭
4. 프로젝트의 **`dist` 폴더** 선택

이후 코드 수정 시 `pnpm run build`(또는 `pnpm run dev`) 후 확장 프로그램 페이지에서 **새로고침** 버튼으로 반영.

## 배포 (Chrome 웹스토어)

- **zip 루트에 `manifest.json`이 있어야 함** (즉, `dist/` **안의 파일들만** zip에 넣고, `dist` 폴더 자체를 넣지 말 것)
- `dist` 폴더로 들어가서 **내부 파일·폴더 전부 선택** → 우클릭 → 압축
- Chrome 웹스토어 개발자 대시보드에서 해당 zip 업로드

## 체크리스트

- [x] `manifest_version: 3`
- [x] `service_worker`는 JS만 사용 (HTML 없음)
- [x] content script는 IIFE 빌드 (`vite.content.config.ts`)
- [x] 권한은 `storage` 등 최소화
