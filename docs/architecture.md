# Googoo Client - 아키텍처 가이드

## 목차

1. [개념과 격벽](#1-개념과-격벽)
2. [소프트웨어 레이어](#2-소프트웨어-레이어)
3. [모듈화](#3-모듈화)
4. [폴더 구조](#4-폴더-구조)
5. [규칙 요약](#5-규칙-요약)

---

## 1. 개념과 격벽

### 개념 (Concept)

시스템의 특정 기능을 나타내는 추상적인 단위 또는 도메인 객체.

- 개념은 **독립적으로 변경될 수 있는 단위**다.
- 하나의 개념이 변경되었을 때, 해당 개념과 관련된 코드만 수정되어야 한다.
- **상태나 행위를 개념으로 착각하지 않는다.** 개념이 상태에 표기되는 것이지, 상태가 개념이 아니다.

#### 개념이 너무 클 때의 신호

- 하나의 개념을 수정했는데 여러 곳이 영향을 받는다.
- 개념 안에 서로 다른 생명주기를 가진 기능이 섞여 있다.
- 개념 내부의 복잡성이 계속 증가한다.

### 격벽 (Wall)

개념들 사이의 경계로, 접근 제어 및 통제 역할을 한다.

- 격벽은 **개념 간의 책임 범위를 명확히 분리**한다.
- 한 개념의 변경이 다른 개념에 미치는 영향을 줄인다.
- 격벽이 잘못 설정되면, 전혀 다른 개념의 코드가 수정되거나 같은 개념 내에서도 복잡성이 증가한다.

#### 격벽을 세우는 시점

- 하나의 개념이 많이 쓰이면 → 분리를 검토한다.
- 상태에 의해 개념이 생기면 → 격벽을 세워본다.
- 개념을 분리하고 나면 → 흐름이 다른 관점으로 보일 수 있다.

### 프론트엔드에서의 개념과 격벽

프론트엔드의 개념 예시:

| 큰 개념 (분리 전) | 격벽으로 분리한 개념들 |
|---|---|
| 사용자 | 인증(auth), 프로필(profile), 설정(settings) |
| 상품 | 상품 목록(product-list), 상품 상세(product-detail), 장바구니(cart) |
| 주문 | 주문 작성(order-create), 결제(payment), 주문 내역(order-history) |

**격벽의 구현** = `index.ts` 파일이 격벽의 문이다.

```typescript
// domain/auth/index.ts ← 격벽의 유일한 출입구
export * as AuthService from './auth-service';
export type { AuthUser, LoginRequest } from './auth.types';

// token-reader.ts 등은 외부에 노출하지 않음 → 격벽 안쪽의 상세 구현
```

```typescript
// ✅ 격벽의 문을 통해 접근
import { AuthService } from '$lib/domain/auth';

// ❌ 격벽을 뚫고 내부 도구에 직접 접근 금지
import { tokenReader } from '$lib/domain/auth/token-reader';
```

---

## 2. 소프트웨어 레이어

### 핵심 원칙

**"상세 구현을 몰라도 비즈니스 흐름을 이해할 수 있는 코드"**

- Service는 비즈니스의 흐름을 보여주는 **중계자(Coordinator)** 역할만 한다.
- 실제 작업은 명확한 단일 책임을 가진 **도구(Tool)** 에 위임한다.

### 레이어 구조

```
┌──────────────────────────────────────────────────────┐
│  Presentation Layer (views/)                │
│  외부와 맞닿는 영역: 페이지 진입점                      │
│  사용자 이벤트 수신, 데이터 변환, UI 렌더링              │
│  ≈ 백엔드의 Controller + Request DTO + Response DTO    │
├──────────────────────────────────────────────────────┤
│  Business Layer (*-service.ts)                       │
│  비즈니스 흐름을 중계하는 영역                           │
│  Svelte($state, $effect)를 모르고, Storage 기술을 모름  │
│  로직이 많아지면 상위 레이어를 더 쌓아올린다               │
├──────────────────────────────────────────────────────┤
│  Implement Layer (*-reader, *-writer, ... .ts)        │
│  상세 구현 로직을 가진 도구들                            │
│  재사용성이 높은 핵심 레이어                              │
│  reader, validator, writer, formatter 등               │
├──────────────────────────────────────────────────────┤
│  Data Access Layer (storage/, clients/)               │
│  외부 자원에 접근하는 기능 제공                           │
│  기술 의존성을 격리하여 순수한 인터페이스 제공              │
└──────────────────────────────────────────────────────┘
```

### Presentation Layer: 백엔드 Controller와 같은 역할

백엔드의 `core-api` 모듈(Controller + Request DTO + Response DTO)이 하는 일을
프론트엔드에서는 **페이지 컴포넌트**(`views/popup/App.svelte`, `views/options/App.svelte`)가 한다.

```
백엔드 Controller                    프론트엔드 Page Component
──────────────────────────          ──────────────────────────
HTTP 요청을 받는다                    사용자 이벤트를 받는다
Request DTO로 변환                   $state → 도메인 입력으로 변환
Service에 위임                       Service에 위임
Response DTO로 변환                  결과를 props로 전달
HTTP 응답을 반환                     UI를 렌더링
```

**Service가 모르는 것들** (= 레이어 격리):

```
order-service.ts 가 모르는 것:
  ❌ Svelte ($state, $effect, $derived)  ← Presentation 기술
  ❌ localStorage, chrome.storage        ← Storage 기술
  ❌ DOM, 이벤트, 컴포넌트                ← UI 기술

order-service.ts 가 아는 것:
  ✅ 도메인 타입 (Order)
  ✅ 도구들 (reader, writer, finder)
  ✅ 비즈니스 흐름
```

**DTO가 별도 클래스로 없는 이유**: Svelte의 `$state`와 컴포넌트 `props`가 Request/Response DTO 역할을 대신한다. 별도 클래스가 아닐 뿐, 외부 형태 ↔ 내부 형태 변환은 동일하게 일어난다.

### 레이어는 폴더가 아니라 네이밍으로 구분한다

백엔드에서 `AccidentReportService.java`, `AccidentReportReader.java`가 같은 패키지에 있듯이,
프론트엔드에서도 `order-service.ts`, `order-reader.ts`가 같은 디렉토리에 있다.

**레이어 구분은 파일 네이밍 컨벤션으로 한다:**

| 네이밍 패턴 | 레이어 | 역할 |
|---|---|---|
| `*-service.ts` | Business | 비즈니스 흐름 중계 |
| `*-reader.ts`, `*-writer.ts`, `*-finder.ts` 등 | Implement | 상세 구현 도구 |
| `*.types.ts` | (도메인 모델) | 타입, 인터페이스 정의 |
| `*.svelte` | (컴포넌트) | 해당 개념 전용 UI |

### 레이어 제약 규칙

1. **단방향 참조**: 위에서 아래로만 참조한다.
   ```
   Presentation → Business → Implement → Data Access
   ```

2. **역류 금지**: 하위 레이어가 상위 레이어를 참조할 수 없다.
   ```
   ❌ order-reader.ts → order-service.ts
   ```

3. **건너뛰기 금지**: 중간 레이어를 건너뛰고 하위 레이어를 직접 참조할 수 없다.
   ```
   ❌ order-service.ts → storage.api.ts  (도구를 건너뜀)
   ```

4. **동일 레이어 참조 금지**: 같은 레이어의 클래스끼리는 서로 참조하지 않는다.
   - **예외**: Implement Layer 내에서는 도구 간 재사용과 조합을 허용한다.

### 프론트엔드에서 레이어가 얇을 때

프론트엔드는 백엔드에 비해 비즈니스 로직이 적다. 그러나 **레이어 자체를 없애지 않는다.**

- Business Layer(`*-service.ts`)가 얇더라도 **흐름을 보여주는 중계자 역할은 유지**한다.
- 나중에 복잡해져도 구조가 흔들리지 않는다.
- 얇은 것은 문제가 아니다. 격벽이 없는 것이 문제다.

---

## 3. 모듈화

### 핵심 원칙

기술 의존성을 격리하고 모듈 간 결합도를 낮추어 변경에 유연한 구조를 만든다.

### 프론트엔드에서의 모듈화

- `storage/` 모듈은 저장소 기술(localStorage, fetch/axios 등)을 격리한다.
  - 도구 파일들은 데이터가 어떤 기술로 저장/조회되는지 모른다.
  - `storage/`의 내부 구현이 바뀌어도 도구 파일들은 수정하지 않는다.

- `domain/` 각 디렉토리는 독립된 개념 패키지로 동작한다.
  - 외부에는 `index.ts`를 통해서만 공개한다.
  - 내부 도구 파일들은 은닉한다.

### components/(공유) vs toast/, i18n/(횡단 기능) 구분 기준

| 구분 | 성격 | 판단 기준 | 예시 |
|---|---|---|---|
| `components/` ≈ `core-enum` | 공유 값/UI | 상태 없음, 순수, props만 받아서 표시 | EmptyState, Header |
| `toast/`, `i18n/` ≈ `support/` | 횡단 기능 | 전역 상태나 동작을 가짐 | showToast (타이머+상태), t (번역) |

백엔드에서 `core-enum`의 `InsuranceStatus.java`는 값만 정의하고, `support/mailer/SmtpEmailSender.java`는 이메일 발송이라는 동작을 수행하는 것과 같다.

### 중요: 모듈 ≠ 레이어 ≠ 개념

이 세 가지는 **절대 1:1 대칭으로 구분하지 않는다.**

| 구분 | 역할 | 예시 |
|---|---|---|
| **개념** | 비즈니스 도메인의 추상적 단위 | 주문, 수익, 인증 |
| **격벽** | 개념 간의 경계와 접근 통제 | index.ts의 export |
| **레이어** | 코드의 책임 깊이 분리 (네이밍으로 구분) | -service, -reader, -writer |
| **모듈** | 기술 의존성 격리 단위 | storage/, clients/, domain/order/ |

---

## 4. 폴더 구조

```
views/                                   # [Presentation 모듈] ≈ core-api
├── popup/                               #   팝업 진입점
│   ├── App.svelte                       #   ≈ Controller + DTO
│   ├── main.ts                          #   엔트리포인트
│   └── index.html
├── options/                             #   옵션 페이지 진입점
│   ├── App.svelte
│   ├── main.ts
│   └── index.html
│
src/
├── background/                          # 백그라운드 스크립트
│   └── index.ts
├── content/                             # 콘텐츠 스크립트
│   └── index.ts
│
├── lib/
│   ├── domain/                          # [개념별 격벽 단위]
│   │   │                                # 각 디렉토리 = 하나의 개념 패키지
│   │   │                                # index.ts = 격벽의 문
│   │   │                                # 레이어는 네이밍으로 구분 (폴더 X)
│   │   │
│   │   ├── order/                       # ── 격벽: 주문 매칭 ──
│   │   │   ├── order-service.ts         #   Business Layer (흐름 중계)
│   │   │   ├── order-reader.ts          #   Implement Layer (도구: 읽기)
│   │   │   ├── order-writer.ts          #   Implement Layer (도구: 쓰기)
│   │   │   ├── order-finder.ts          #   Implement Layer (도구: 검색)
│   │   │   ├── csv-formatter.ts         #   Implement Layer (도구: 변환)
│   │   │   ├── order.types.ts           #   도메인 모델
│   │   │   ├── MatchForm.svelte         #   이 개념 전용 컴포넌트
│   │   │   ├── MatchList.svelte         #   이 개념 전용 컴포넌트
│   │   │   └── index.ts                 #   격벽의 문 (공개 인터페이스)
│   │   │
│   │   └── profit/                      # ── 격벽: 수익 계산 ──
│   │       ├── profit-service.ts        #   Business Layer
│   │       ├── profit-calculator.ts     #   Implement Layer (도구: 계산)
│   │       ├── currency-formatter.ts    #   Implement Layer (도구: 변환)
│   │       ├── profit.types.ts          #   도메인 모델
│   │       ├── ProfitForm.svelte        #   이 개념 전용 컴포넌트
│   │       ├── ProfitResultCard.svelte  #   이 개념 전용 컴포넌트
│   │       └── index.ts                 #   격벽의 문
│   │
│   ├── storage/                          # [Data Access Layer] ≈ storage/db-core
│   │   │                                # 우리 데이터 접근, 저장소 기술 격리
│   │   └── local-storage.ts             # localStorage/chrome.storage 기술 격리
│   │                                    # 추후 백엔드 서버가 있으면:
│   │                                    #   client.ts (fetch/axios 래핑)
│   │                                    #   order.repository.ts (주문 API)
│   │
│   │   # clients/                       # ≈ clients/ (남의 서비스 호출)
│   │   #                                # 외부 API 기술 격리
│   │   #   google-maps.client.ts        # 외부 지도 API
│   │   #   pg.client.ts                 # 외부 결제 PG
│   │
│   ├── components/                      # 공유 UI 컴포넌트 ≈ core-enum
│   │   │                                # 특정 개념에 속하지 않는 범용 요소
│   │   │                                # 상태 없음, 순수한 값/UI
│   │   ├── EmptyState.svelte
│   │   ├── Header.svelte
│   │   ├── SegmentedTabs.svelte
│   │   └── Toast.svelte
│   │
│   ├── toast/                           # 횡단 기능 ≈ support/
│   │   └── index.svelte.ts             # 전역 상태 + 동작 (showToast)
│   ├── i18n/                            # 횡단 기능 ≈ support/
│   │   └── index.ts                    # 번역 로직 (t 함수)
│   ├── assets/                          # 정적 자원
│   └── index.ts
│
├── app.css
├── app.html
└── app.d.ts
```

### 폴더별 책임 정리

| 폴더 | 레이어 | 백엔드 대응 | 책임 |
|---|---|---|---|
| `views/` | Presentation | `core-api/` | 페이지 진입점 (popup, options) |
| `domain/*/` | Business + Implement | `core-domain/domain/` | 개념 패키지 |
| `storage/` | Data Access | `storage/db-core/` | 우리 데이터 접근, 저장소 기술 격리 |
| `clients/` | Data Access | `clients/` | 남의 서비스 호출, 외부 API 기술 격리 |
| `components/` | (공유) | `core-enum/` | 공유 값/UI (상태 없음, 순수) |
| `toast/`, `i18n/` | (횡단 기능) | `support/` | 횡단 기능 (전역 상태/동작 있음) |
| `assets/` | (정적 자원) | — | 이미지, 아이콘 등 |

### storage/ vs clients/ 구분 기준

| 구분 | 본질 | 예시 |
|---|---|---|
| `storage/` | **우리 데이터** 접근 (기술이 뭐든) | localStorage, 우리 백엔드 API |
| `clients/` | **남의 서비스** 호출 | Google Maps API, 결제 PG사 SDK |

백엔드에서 `storage/db-core`가 JPA라는 기술을 격리하듯, 프론트엔드에서 `storage/`는 localStorage나 fetch/axios라는 기술을 격리한다. 본질은 **우리 데이터에 접근하는 것**이다.

### 도구 네이밍 규칙

레이어는 폴더가 아닌 파일 네이밍으로 구분한다.

**Business Layer:**

| 접미사 | 책임 | 예시 |
|---|---|---|
| `-service` | 비즈니스 흐름 중계 | `order-service.ts` |

**Implement Layer (도구):**

책임이 명확한 경우:

| 접미사 | 책임 | 예시 |
|---|---|---|
| `-reader` | 데이터 읽기 | `order-reader.ts` |
| `-finder` | 데이터 검색 | `order-finder.ts` |
| `-writer` | 데이터 쓰기 | `order-writer.ts` |
| `-validator` | 데이터 검증 | `credential-validator.ts` |
| `-formatter` | 데이터 변환 | `csv-formatter.ts` |
| `-calculator` | 데이터 계산 | `profit-calculator.ts` |
| `-generator` | 데이터 생성 | `id-generator.ts` |
| `-appender` | 데이터 추가 | `log-appender.ts` |

책임이 아직 모호한 경우 임시로 `-processor`, `-manager`를 사용하고, 이후 책임을 명확히 한다.

---

## 5. 규칙 요약

### 참조 규칙

```
✅ 허용                           ❌ 금지
─────────────────────────────     ─────────────────────────────
views → domain/*/index.ts         도구 → service (역류)
service → 도구                    service → storage (건너뛰기)
도구 → storage                    storage → 도구 (역류)
도구 → 도구 (같은 개념 내)         service → service (동일 레이어)
```

### 격벽 규칙

- 외부에서 개념에 접근할 때는 반드시 `index.ts`를 통한다.
- `index.ts`에 export되지 않은 것은 외부에서 접근할 수 없다.
- 다른 개념의 내부 파일을 직접 import하지 않는다.

```typescript
// ✅ 격벽의 문을 통해 접근
import { OrderService } from '@/lib/domain/order';

// ❌ 격벽을 뚫고 내부에 직접 접근 금지
import { loadOrders } from '@/lib/domain/order/order-reader';
```

### 개념 분리 기준

- 하나의 개념이 너무 많은 곳에서 쓰이면 → 분리 검토
- 상태에 의해 새로운 흐름이 발생하면 → 격벽으로 새 개념 도출
- 변경 시 영향 범위가 해당 개념을 넘어서면 → 개념 크기 재검토

### 백엔드와의 대응 관계

| 백엔드 | 프론트엔드 | 설명 |
|---|---|---|
| `core-api/` | `views/` | Presentation 모듈 (popup, options) |
| `core-domain/domain/` | `lib/domain/` | 개념 패키지의 집합 |
| `domain/accident/` | `domain/order/` | 하나의 개념 패키지 (flat) |
| `AccidentReportService.java` | `order-service.ts` | Business Layer (네이밍) |
| `AccidentReportReader.java` | `order-reader.ts` | Implement Layer (네이밍) |
| `storage/db-core/` | `storage/` | 우리 데이터 접근 (DB ↔ localStorage/HTTP) |
| `clients/client-aligo/` | `clients/` | 남의 서비스 호출 (Feign ↔ fetch) |
| `core-enum/` | `components/` | 공유 값/UI (상태 없음, 순수) |
| `support/` | `toast/`, `i18n/` | 횡단 기능 (전역 상태/동작 있음) |
