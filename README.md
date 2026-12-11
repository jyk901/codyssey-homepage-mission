# 정영기 포트폴리오 — 나를 소개하는 웹페이지

인문학을 연구하고 새로운 기술을 배우는 정영기를 소개하는 **반응형 포트폴리오 웹사이트**입니다.
외부 프레임워크 없이 **순수 HTML / CSS / JavaScript**만으로 만들었고,
"사용자 이벤트 → 상태 변경 → 화면 변화" 흐름을 직접 구현하는 것을 목표로 했습니다.

- **배포 URL**: https://jyk901.github.io/codyssey-homepage-mission/
- **저장소**: https://github.com/jyk901/codyssey-homepage-mission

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
