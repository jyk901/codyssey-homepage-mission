# 정영기 포트폴리오 — 나를 소개하는 웹페이지

인문학을 연구하고 새로운 기술을 배우는 정영기를 소개하는 **반응형 포트폴리오 웹사이트**입니다.
외부 프레임워크 없이 **순수 HTML / CSS / JavaScript**만으로 만들었고,
"사용자 이벤트 → 상태 변경 → 화면 변화" 흐름을 직접 구현하는 것을 목표로 했습니다.

- **배포 URL**: https://jyk901.github.io/codyssey-homepage-mission/
- **저장소**: https://github.com/jyk901/codyssey-homepage-mission

## 목차

1. [스크린샷](#스크린샷)
2. [사용 기술](#사용-기술)
3. [시맨틱 태그 선택 기준](#시맨틱-태그-선택-기준)
4. [반응형 설계: 모바일 퍼스트를 택한 이유](#반응형-설계-모바일-퍼스트를-택한-이유)
5. [주요 기능](#주요-기능)
6. [실행 증거 (동작 화면)](#실행-증거-동작-화면)

## 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
|---|---|---|
| ![데스크톱 화면](images/screenshot-desktop.png) | ![모바일 화면](images/screenshot-mobile.png) | ![다크 모드 화면](images/screenshot-dark.png) |

> Projects 영역은 GitHub API에서 실시간으로 불러오므로, 스크린샷의 카드와 실제 화면의 저장소 목록은 다를 수 있습니다.

## 사용 기술

| 구분 | 내용 |
|---|---|
| 마크업 | HTML5 시맨틱 태그 (`header`, `nav`, `main`, `section`, `article`, `footer`) |
| 스타일 | CSS3, CSS 변수(`:root`, `[data-theme="dark"]`), Flexbox, Grid(`auto-fit` + `minmax`), 미디어 쿼리 |
| 동작 | JavaScript (ES6+), DOM API, `fetch` + `async/await`, `localStorage`, Intersection Observer |
| 외부 리소스 | Google Fonts(Noto Sans KR), Font Awesome 6 아이콘 (`vendor/` 폴더에 포함) — 미션에서 허용된 범위 |
| 배포 | GitHub Pages |

## 시맨틱 태그 선택 기준

`div`는 "상자"라는 뜻만 있고 역할을 알려 주지 않습니다. 시맨틱 태그는 **태그 이름 자체가 역할을 설명**하므로,
① 화면낭독기 사용자가 랜드마크로 바로 이동할 수 있고, ② 검색엔진이 본문과 메뉴를 구분하며, ③ 코드를 읽는 사람이 구조를 한눈에 파악합니다.

**선택 기준**: 이 영역이 *무슨 역할*인가를 먼저 묻고, 그 역할을 가진 태그가 있으면 그것을, 없으면(순수하게 꾸미기용 묶음) `div`를 씁니다.

| 태그 | 사용 위치 | 역할 | 이 태그를 고른 기준 |
|---|---|---|---|
| `<header>` | 페이지 상단 고정 바 | 사이트의 머리말(로고 + 메뉴) | 모든 페이지에서 반복되는 **도입부**이므로 |
| `<nav>` | header 안의 메뉴 | 주요 이동 링크 묶음 | 섹션으로 **이동하는 링크의 모음**이므로. `aria-label="주 메뉴"`로 이름도 붙임 |
| `<main>` | Hero ~ Contact 전체 | 페이지의 핵심 본문 (페이지당 1개) | header/footer를 뺀 **고유한 내용**이므로 |
| `<section>` | Hero, About, Skills, Projects, Contact | 주제별 구획 | 각각 **제목(h1/h2)을 가진 하나의 주제**이고 메뉴에서 `id`로 바로 이동하는 단위이므로 |
| `<article>` | GitHub 프로젝트 카드 | 독립적인 콘텐츠 | 카드 하나만 떼어 다른 곳에 놓아도 **그 자체로 의미가 완결**되므로 |
| `<footer>` | 페이지 하단 | 저작권, 소셜 링크 | 페이지의 **맺음말·부가 정보**이므로 |
| `<h1>`→`<h2>`→`<h3>` | Hero 제목 → 섹션 제목 → 카드 제목 | 문서 개요(목차) | 단계를 건너뛰지 않아 화면낭독기가 올바른 목차를 만들도록. `h1`은 페이지당 1개 |
| `<button>` vs `<a>` | 다크모드·햄버거·인사 버튼 / 메뉴·CTA | 동작 vs 이동 | **페이지 안에서 무언가를 실행**하면 `button`, **다른 위치로 이동**하면 `a` |
| `<form>` + `<label for>` | Contact | 입력 양식 | `label`과 `input`의 `for`/`id`를 맞춰 라벨 클릭 시 포커스, 화면낭독기가 항목 이름을 읽음 |
| `<div>` | `.hero__cta`, `.form-field` 등 | 배치용 묶음 | 의미 없이 **레이아웃만 위한 묶음**이라 시맨틱 태그를 쓰지 않음 |

## 반응형 설계: 모바일 퍼스트를 택한 이유

**모바일 퍼스트**: 미디어 쿼리 밖의 기본 CSS를 **가장 작은 화면(모바일) 기준**으로 먼저 쓰고,
화면이 넓어질 때만 `@media (min-width: 768px)`, `@media (min-width: 1024px)`로 **필요한 스타일을 덧붙이는** 방식입니다.

```css
/* 기본(모바일): 메뉴는 세로 목록, 평소엔 숨김 → 햄버거로 연다 */
.nav__menu { display: none; flex-direction: column; position: absolute; }

/* 768px 이상(태블릿~): 가로 메뉴를 "추가" */
@media (min-width: 768px) {
  .hamburger { display: none; }
  .nav__menu { display: flex; flex-direction: row; position: static; }
}
```

### 기본 모바일 CSS를 먼저 두는 이유 (퍼포먼스 중심)

1. **가장 약한 기기가 가장 적은 일을 한다**
   모바일은 CPU·메모리·네트워크가 데스크톱보다 약합니다. 모바일 퍼스트에서는 모바일 화면이 `min-width` 블록을 **하나도 적용하지 않고**
   기본 규칙만으로 그립니다. 반대로 데스크톱 퍼스트(`max-width`)는 모바일이 데스크톱용 다단 레이아웃 규칙을 먼저 받은 뒤
   그것을 **다시 덮어써서 되돌리는** 규칙까지 계산해야 합니다. 같은 요소에 겹쳐 적용되는 규칙이 많을수록 스타일 계산이 늘어납니다.
2. **기본 레이아웃이 단순한 세로 흐름이다**
   모바일 기본은 블록이 위에서 아래로 쌓이는 흐름이라 레이아웃 계산이 가볍습니다. 가로 배치(About의 `flex-direction: row`),
   여러 열의 Grid 같은 **비싼 레이아웃은 넓은 화면에서만 추가**됩니다.
3. **"되돌리는 코드"가 없어 CSS가 작고 단순해진다**
   데스크톱 퍼스트는 `display: flex`를 쓴 뒤 모바일에서 `display: block`으로 되돌리는 식의 **상쇄 규칙**이 생깁니다.
   모바일 퍼스트는 덧붙이기만 하므로 규칙 수가 줄고, 어떤 화면에 어떤 규칙이 적용되는지 추적하기 쉽습니다(유지보수).
4. **핵심 내용부터 설계하게 된다 (점진적 향상)**
   좁은 화면에서는 꼭 필요한 것만 남길 수밖에 없습니다. 내용 → 기능 → 장식 순서로 쌓게 되어,
   이미지도 필요한 크기로만 준비했습니다. 예를 들어 프로필 이미지는 400×400, 약 18KB입니다.

> 참고: 미디어 쿼리는 **CSS 파일 다운로드량 자체를 줄이지는 않습니다**. 위의 이점은 "모바일 기기가 계산·적용해야 하는 규칙과 레이아웃이 줄어든다"는 렌더링 측면의 이점입니다.

| 브레이크포인트 | 대상 | 추가되는 것 |
|---|---|---|
| 기본 (~767px) | 모바일 | 세로로 쌓이는 레이아웃, 햄버거 메뉴, 사진 위·글 아래 About |
| `min-width: 768px` | 태블릿 | 가로 메뉴(햄버거 숨김), About 가로 배치, Footer 가로 배치 |
| `min-width: 1024px` | 데스크톱 | 큰 제목 글꼴, 섹션 여백 확대 |
| (미디어 쿼리 없이) | 전 구간 | Projects/Skills Grid `repeat(auto-fit, minmax(...))`가 폭에 맞춰 열 수를 자동 조절 |

## 주요 기능

| 기능 | 설명 |
|---|---|
| 반응형 레이아웃 | 모바일 퍼스트, 브레이크포인트 768px(태블릿) / 1024px(데스크톱) |
| 햄버거 메뉴 | 768px 미만에서 메뉴를 숨기고 버튼 클릭 시 `classList.toggle('active')`로 열고 닫음 |
| 부드러운 스크롤 | 메뉴 클릭 시 `preventDefault()` 후 `scrollIntoView({ behavior: 'smooth' })` |
| 네비게이션 스타일 변경 | 스크롤 60px 이상에서 배경색/그림자 적용 |
| 스크롤 탑 버튼 | 스크롤 300px 이상에서 표시, 클릭 시 맨 위로 이동 |
| 다크 모드 | 토글 시 `data-theme` 변경 + `localStorage` 저장 → 새로고침 후에도 유지 |
| 스크롤 애니메이션 | Intersection Observer(threshold 0.2)로 섹션이 아래에서 스르륵 떠오르고, 안의 카드는 하나씩 순서대로 등장 |
| 타이핑 효과 | 첫 화면 제목 → 소개 문구 순서로 한 글자씩 입력, 마지막에 커서 깜빡임 |
| 인사 카운터 | "반갑습니다!" 버튼 클릭 수를 상태로 관리하고 화면에 표시 |
| GitHub 프로젝트 | `https://api.github.com/users/jyk901/repos` 호출, 로딩/성공/에러/빈 상태 UI |
| 문의 폼 | 필수값·이메일 형식 검증, 필드 아래 에러 메시지, 제출 시 성공 메시지 |

### 상태 → 렌더링 흐름

| # | 이벤트 | 바뀌는 상태 | 화면 변화 |
|---|---|---|---|
| 1 | 인사 버튼 클릭 | `state.greetCount` | 인사 횟수 숫자 |
| 2 | 다크 모드 토글 | `state.theme` | 전체 색상 테마 + 아이콘 |
| 3 | 페이지 로드 / 다시 시도 | `state.projects.status` | 스피너 / 카드 / 에러 / 빈 메시지 |
| 4 | 언어 필터 클릭 | `state.projects.filter` | 프로젝트 목록 |
| 5 | 폼 입력 / 제출 | `state.form.errors` | 에러 메시지 표시·숨김, 성공 메시지 |

### 기준값 (자유 변경 가능 항목)

`js/main.js` 상단 `CONFIG`에서 관리합니다.

| 항목 | 값 |
|---|---|
| 네비게이션 배경 변경 | 스크롤 **60px** 이상 |
| 스크롤 탑 버튼 표시 | 스크롤 **300px** 이상 |
| Intersection Observer threshold | **0.2** |
| 타이핑 속도 / 시작 지연 / 줄 간격 | 글자당 **90ms** / **600ms** / **300ms** |

### 애니메이션과 접근성

- OS에서 "애니메이션 효과"를 끈 사용자(`prefers-reduced-motion: reduce`)에게는 위치 이동 없이 **서서히 나타나기(페이드)만** 적용합니다.
- 타이핑 중인 글자는 `aria-hidden`으로 숨기고, 화면낭독기에는 완성된 문장(`.sr-only`)을 읽어 줍니다.
- JavaScript가 동작하지 않아도 HTML에 완성 문장이 있어 내용이 그대로 보입니다.

### GitHub API 상태 처리

| 상태 | 화면 |
|---|---|
| 로딩 | 스피너 + "로딩 중..." |
| 성공 | 저장소 카드 리스트 (포크 제외, 스타 순 정렬) |
| 에러 | "프로젝트를 불러올 수 없습니다" + 원인 + [다시 시도] 버튼 |
| 403 (레이트 리밋) | 에러 상태로 "요청 한도(시간당 60회) 초과" 안내 |
| 빈 데이터 | "표시할 프로젝트가 없습니다" |

## 실행 증거 (동작 화면)

아래 GIF와 캡처는 Chromium 브라우저에서 실제로 클릭하고 스크롤하며 **단계별로 녹화**한 것입니다.
아래쪽 검은 띠에 각 단계의 설명과 측정값(`scrollY`, `localStorage` 값 등)을 적었습니다.

### 1. 햄버거 메뉴 (모바일 390px)
`js/main.js` → `hamburger.addEventListener("click", ...)` → `state.isMenuOpen` 반전 → `renderMenu()`가 `classList.toggle("active")`

![햄버거 메뉴 동작](images/evidence/hamburger.gif)

### 2. 부드러운 스크롤
`js/main.js` → `scrollToSection()`에서 `preventDefault()` 후 `scrollIntoView({ behavior: "smooth" })`.
캡처의 `scrollY` 값이 0 → 130 → 1141 → 1529 → … → 1734px로 **중간 위치를 거쳐** 이동하는 것이 보입니다.

![부드러운 스크롤 동작](images/evidence/smooth.gif)

### 3. 스크롤 탑 버튼 + 네비게이션 스타일 변경
`js/main.js` → `handleScroll()`: `scrollY >= 60`이면 `header.scrolled`, `scrollY >= 300`이면 `.scroll-top.show`

![스크롤 탑 버튼과 네비게이션 변경](images/evidence/scroll.gif)

### 4. 다크 모드 + 새로고침 후 유지
`js/main.js` → `setTheme()`: `data-theme` 변경 + `localStorage.setItem("theme", ...)` → 새로고침 시 `initTheme()`이 저장값 복원

![다크 모드 유지](images/evidence/darkmode.gif)

### 5. 폼 유효성 검사
`js/main.js` → `form.addEventListener("submit", ...)`: `preventDefault()` → `validators`로 검사 → `renderFormErrors()`

![폼 유효성 검사](images/evidence/form.gif)

### 6. GitHub API 4가지 상태
`js/main.js` → `loadProjects()`가 `state.projects.status`를 바꾸고 `renderProjects()`가 상태별 화면을 그림

| 로딩 | 성공 |
|---|---|
| ![로딩 상태](images/evidence/api-loading.png) | ![성공 상태](images/evidence/api-success.png) |
| **에러 (403)** | **빈 데이터** |
| ![에러 상태](images/evidence/api-error.png) | ![빈 상태](images/evidence/api-empty.png) |

> 로딩·에러·빈 상태는 실제 GitHub에서 일부러 만들기 어려우므로, 녹화할 때 브라우저가 받는 응답을 **해당 상황으로 바꿔 재현**했습니다
> (응답 지연, 403 응답, 빈 배열 `[]`). 배포된 사이트에서는 실제 `jyk901` 계정의 저장소가 표시됩니다.
> 직접 확인하려면 개발자 도구(F12) → Network → `Offline`으로 바꾸고 새로고침하면 에러 화면을 볼 수 있습니다.

### 7. 타이핑 효과 / 스크롤 등장 애니메이션

| 타이핑 효과 | 스크롤 등장 (Intersection Observer) |
|---|---|
| ![타이핑 효과](images/evidence/typing.gif) | ![스크롤 등장 애니메이션](images/evidence/reveal.gif) |

### 보너스 과제

- [x] 프로젝트 언어별 필터 (`array.filter()`)
- [x] Hero 타이핑 효과 (제목·소개 문구 2줄, `async/await`로 순서 제어)
- [x] 시스템 다크 모드 감지 (`prefers-color-scheme`) — 저장된 설정이 없을 때 적용
- [ ] 폼 실제 전송 (Formspree/EmailJS) — 미구현

## 폴더 구조

```
codyssey-homepage-mission/
├── index.html          # 메인 페이지
├── css/style.css       # 스타일시트
├── js/main.js          # 동작 (상태 + 이벤트 + 렌더링)
├── images/             # 프로필 이미지, 스크린샷
├── vendor/fontawesome/ # 아이콘 폰트 (허용된 외부 리소스)
└── README.md
```

## 로컬 실행

1. 저장소를 내려받습니다.
   ```bash
   git clone https://github.com/jyk901/codyssey-homepage-mission.git
   ```
2. VS Code에서 폴더를 열고 `index.html`을 **Live Server**로 실행합니다.

> GitHub API는 인증 없이 시간당 60회로 제한되므로, 짧은 시간에 새로고침을 반복하지 않습니다.
