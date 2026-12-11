/* =========================================================
   설정값
   - 기준값을 바꾸면 README의 "기준값" 표도 함께 고친다.
   ========================================================= */
const CONFIG = {
  githubUsername: "jyk901", // ← 본인 GitHub 아이디로 바꾼다
  navScrollThreshold: 60, // 이 값(px) 이상 스크롤하면 네비게이션 배경 변경
  scrollTopThreshold: 300, // 이 값(px) 이상 스크롤하면 맨 위로 버튼 표시
  revealThreshold: 0.2, // 섹션이 20% 보이면 등장 애니메이션 실행
  typingSpeed: 90, // 타이핑 효과: 글자당 ms
  typingStartDelay: 600, // 첫 화면이 떠오른 뒤 타이핑을 시작하기까지 기다리는 시간(ms)
  typingLineGap: 300, // 한 줄을 다 치고 다음 줄로 넘어가기 전 쉬는 시간(ms)
  themeStorageKey: "theme",
};

/* =========================================================
   상태(state)
   - 화면에 보이는 모든 것은 이 객체에서 나온다.
   - 흐름: 사용자 이벤트 → 상태 변경(setState) → render 함수가 DOM 갱신
   ========================================================= */
const state = {
  greetCount: 0,
  theme: "light", // 'light' | 'dark'
  isMenuOpen: false,
  projects: {
    status: "idle", // 'idle' | 'loading' | 'success' | 'empty' | 'error'
    repos: [],
    errorMessage: "",
    filter: "All",
  },
  form: {
    errors: { name: "", email: "", message: "" },
    isSubmitted: false,
  },
};

/* =========================================================
   DOM 요소 선택
   ========================================================= */
const root = document.documentElement;
const header = document.querySelector(".header");
const navMenu = document.querySelector(".nav__menu");
const navLinks = document.querySelectorAll(".nav__link");
const hamburger = document.querySelector(".hamburger");
const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = themeToggle.querySelector("i");
const greetBtn = document.querySelector(".greet-btn");
const greetCount = document.querySelector(".greet-count");
const typingEls = document.querySelectorAll(".typing");
const scrollTopBtn = document.querySelector(".scroll-top");
const revealEls = document.querySelectorAll(".reveal");
const filtersEl = document.querySelector(".filters");
const projectsEl = document.querySelector(".projects");
const form = document.querySelector(".contact-form");
const formSuccess = document.querySelector(".form-success");
const githubLinks = document.querySelectorAll(".github-link");

/* =========================================================
   공통 유틸
   ========================================================= */
// GitHub에서 받은 문자열을 innerHTML에 넣기 전에 특수문자를 바꿔 XSS를 막는다
const escapeHTML = (text = "") =>
  String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* =========================================================
   흐름 1. 인사 버튼: 클릭 → greetCount 증가 → 숫자 렌더링
   ========================================================= */
const renderGreeting = () => {
  greetCount.textContent = state.greetCount;
};

greetBtn.addEventListener("click", () => {
  state.greetCount += 1;
  renderGreeting();
});

/* =========================================================
   흐름 2. 다크 모드: 클릭 → theme 변경 → 전체 스타일 변경 + 저장
   ========================================================= */
const renderTheme = () => {
  const isDark = state.theme === "dark";
  root.setAttribute("data-theme", state.theme);
  themeIcon.classList.toggle("fa-moon", !isDark);
  themeIcon.classList.toggle("fa-sun", isDark);
  themeToggle.setAttribute("aria-label", isDark ? "라이트 모드 전환" : "다크 모드 전환");
};

const setTheme = (theme, { save = true } = {}) => {
  state.theme = theme;
  if (save) {
    localStorage.setItem(CONFIG.themeStorageKey, theme);
  }
  renderTheme();
};

const initTheme = () => {
  const savedTheme = localStorage.getItem(CONFIG.themeStorageKey);
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

  // 저장된 설정이 있으면 그것을, 없으면 시스템 설정(prefers-color-scheme)을 따른다
  setTheme(savedTheme ?? (systemDark.matches ? "dark" : "light"), { save: false });

  // 사용자가 직접 고른 적이 없을 때만 시스템 설정 변화를 따라간다
  systemDark.addEventListener("change", (event) => {
    if (!localStorage.getItem(CONFIG.themeStorageKey)) {
      setTheme(event.matches ? "dark" : "light", { save: false });
    }
  });
};

themeToggle.addEventListener("click", () => {
  setTheme(state.theme === "dark" ? "light" : "dark");
});

/* =========================================================
   햄버거 메뉴: 클릭 → isMenuOpen 토글 → 메뉴 표시/숨김
   ========================================================= */
const renderMenu = () => {
  navMenu.classList.toggle("active", state.isMenuOpen);
  hamburger.classList.toggle("active", state.isMenuOpen);
  hamburger.setAttribute("aria-expanded", String(state.isMenuOpen));
  hamburger.setAttribute("aria-label", state.isMenuOpen ? "메뉴 닫기" : "메뉴 열기");
};

hamburger.addEventListener("click", () => {
  state.isMenuOpen = !state.isMenuOpen;
  renderMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && state.isMenuOpen) {
    state.isMenuOpen = false;
    renderMenu();
  }
});

/* =========================================================
   부드러운 스크롤: 메뉴 클릭 → 기본 이동 막고 → 해당 섹션으로 스크롤
   ========================================================= */
const scrollToSection = (event) => {
  const targetId = event.currentTarget.getAttribute("href");
  const target = document.querySelector(targetId);
  if (!target) return;

  event.preventDefault();
  target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });

  // 모바일에서 메뉴를 누르면 메뉴를 닫는다
  state.isMenuOpen = false;
  renderMenu();
};

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", scrollToSection);
});

/* =========================================================
   스크롤 이벤트: 네비게이션 배경(60px) + 맨 위로 버튼(300px)
   ========================================================= */
const handleScroll = () => {
  const { scrollY } = window;
  header.classList.toggle("scrolled", scrollY >= CONFIG.navScrollThreshold);
  scrollTopBtn.classList.toggle("show", scrollY >= CONFIG.scrollTopThreshold);
};

window.addEventListener("scroll", handleScroll, { passive: true });

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
});

/* =========================================================
   스크롤 애니메이션: Intersection Observer (threshold 0.2)
   ========================================================= */
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (isIntersecting) {
        target.classList.add("visible");
        observer.unobserve(target); // 한 번 나타나면 다시 관찰하지 않는다
      }
    });
  },
  { threshold: CONFIG.revealThreshold }
);

revealEls.forEach((el) => revealObserver.observe(el));

/* =========================================================
   (보너스) 타이핑 효과
   - 제목 → 소개 문구 순서로 한 글자씩 친다.
   - Promise + async/await로 "한 줄이 끝나야 다음 줄 시작"을 표현한다.
   - JS가 꺼져 있으면 HTML에 적힌 완성 문장이 그대로 보인다.
   ========================================================= */
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const typeText = (el) =>
  new Promise((resolve) => {
    const { text } = el.dataset;
    let index = 0;
    el.classList.add("is-typing");

    const timer = setInterval(() => {
      index += 1;
      el.textContent = text.slice(0, index);

      if (index >= text.length) {
        clearInterval(timer);
        el.classList.remove("is-typing");
        resolve();
      }
    }, CONFIG.typingSpeed);
  });

const startTyping = async () => {
  const lines = [...typingEls].filter((el) => el.dataset.text);
  if (lines.length === 0) return;

  // 모든 줄을 비워 두고 시작한다 (min-height 덕분에 레이아웃은 유지)
  lines.forEach((el) => {
    el.textContent = "";
  });

  await wait(CONFIG.typingStartDelay);

  for (const el of lines) {
    await typeText(el);
    await wait(CONFIG.typingLineGap);
  }

  // 마지막 줄 끝에 커서를 남겨 깜빡이게 한다
  lines.at(-1).classList.add("is-done");
};

/* =========================================================
   흐름 3. GitHub API: 요청 → status 변경 → Projects 영역 렌더링
   ========================================================= */
const setProjects = (changes) => {
  state.projects = { ...state.projects, ...changes };
  renderProjects();
};

const getLanguages = (repos) => {
  const languages = repos
    .map(({ language }) => language)
    .filter((language) => language); // null 제거
  return ["All", ...new Set(languages)];
};

const getVisibleRepos = () => {
  const { repos, filter } = state.projects;
  return filter === "All" ? repos : repos.filter(({ language }) => language === filter);
};

const createProjectCard = ({ name, description, url, language, stars, forks }) => `
  <article class="project-card">
    <h3 class="project-card__title">${escapeHTML(name)}</h3>
    <p class="project-card__desc">${escapeHTML(description || "설명이 없는 저장소입니다.")}</p>
    <div class="project-card__meta">
      <span><i class="fa-solid fa-code" aria-hidden="true"></i> ${escapeHTML(language || "기타")}</span>
      <span><i class="fa-solid fa-star" aria-hidden="true"></i> ${stars}</span>
      <span><i class="fa-solid fa-code-fork" aria-hidden="true"></i> ${forks}</span>
    </div>
    <a class="project-card__link" href="${escapeHTML(url)}" target="_blank" rel="noopener">
      GitHub에서 보기 <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
    </a>
  </article>
`;

const renderFilters = () => {
  const { status, repos, filter } = state.projects;
  if (status !== "success") {
    filtersEl.innerHTML = "";
    return;
  }
  filtersEl.innerHTML = getLanguages(repos)
    .map(
      (language) => `
        <button type="button" class="filter-btn ${language === filter ? "active" : ""}"
          data-language="${escapeHTML(language)}" aria-pressed="${language === filter}">
          ${escapeHTML(language)}
        </button>`
    )
    .join("");
};

const renderProjects = () => {
  const { status, errorMessage } = state.projects;
  renderFilters();

  if (status === "loading") {
    projectsEl.innerHTML = `
      <div class="status">
        <div class="spinner" aria-hidden="true"></div>
        <p>로딩 중...</p>
      </div>`;
    return;
  }

  if (status === "error") {
    projectsEl.innerHTML = `
      <div class="status status--error" role="alert">
        <p><i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i> 프로젝트를 불러올 수 없습니다.</p>
        <p>${escapeHTML(errorMessage)}</p>
        <button type="button" class="btn btn--primary retry-btn">다시 시도</button>
      </div>`;
    return;
  }

  const visibleRepos = getVisibleRepos();
  if (status === "empty" || visibleRepos.length === 0) {
    projectsEl.innerHTML = `<div class="status"><p>표시할 프로젝트가 없습니다.</p></div>`;
    return;
  }

  projectsEl.innerHTML = visibleRepos.map(createProjectCard).join("");
};

const getErrorMessage = (response) => {
  if (response.status === 403) {
    return "GitHub API 요청 한도(시간당 60회)를 넘었습니다. 잠시 후 다시 시도해 주세요.";
  }
  if (response.status === 404) {
    return `GitHub 사용자 "${CONFIG.githubUsername}"를 찾을 수 없습니다.`;
  }
  return `서버 응답 오류 (${response.status})`;
};

const loadProjects = async () => {
  setProjects({ status: "loading", errorMessage: "" });

  try {
    const url = `https://api.github.com/users/${encodeURIComponent(CONFIG.githubUsername)}/repos?sort=updated&per_page=100`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(getErrorMessage(response));
    }

    const data = await response.json();
    const repos = data
      .filter(({ fork }) => !fork) // 포크한 저장소는 제외
      .map(({ name, description, html_url, language, stargazers_count, forks_count }) => ({
        name,
        description,
        url: html_url,
        language,
        stars: stargazers_count,
        forks: forks_count,
      }))
      .sort((a, b) => b.stars - a.stars);

    setProjects({ status: repos.length > 0 ? "success" : "empty", repos, filter: "All" });
  } catch (error) {
    const message =
      error instanceof TypeError ? "네트워크 연결을 확인해 주세요." : error.message;
    setProjects({ status: "error", errorMessage: message });
  }
};

// 이벤트 위임: 버튼이 다시 그려져도 부모에 붙인 리스너 하나로 처리한다
projectsEl.addEventListener("click", (event) => {
  if (event.target.closest(".retry-btn")) {
    loadProjects();
  }
});

// (보너스) 흐름 4. 필터 클릭 → filter 상태 변경 → 프로젝트 목록 변경
filtersEl.addEventListener("click", (event) => {
  const button = event.target.closest(".filter-btn");
  if (!button) return;
  setProjects({ filter: button.dataset.language });
});

/* =========================================================
   흐름 5. 폼: 입력/제출 → errors 상태 변경 → 에러 메시지 표시/숨김
   ========================================================= */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validators = {
  name: (value) => (value.trim() ? "" : "이름을 입력해 주세요."),
  email: (value) => {
    if (!value.trim()) return "이메일을 입력해 주세요.";
    return EMAIL_PATTERN.test(value.trim()) ? "" : "올바른 이메일 형식이 아닙니다. (예: you@example.com)";
  },
  message: (value) => (value.trim() ? "" : "메시지를 입력해 주세요."),
};

const renderFormErrors = () => {
  Object.entries(state.form.errors).forEach(([field, message]) => {
    const input = form.elements[field];
    const errorEl = document.querySelector(`#${field}-error`);
    errorEl.textContent = message;
    input.closest(".form-field").classList.toggle("invalid", Boolean(message));
    input.setAttribute("aria-invalid", String(Boolean(message)));
    if (message) {
      input.setAttribute("aria-describedby", errorEl.id);
    } else {
      input.removeAttribute("aria-describedby");
    }
  });
};

const renderFormSuccess = () => {
  formSuccess.textContent = state.form.isSubmitted
    ? "메시지가 전송되었습니다. 감사합니다!"
    : "";
};

const validateField = (field) => validators[field](form.elements[field].value);

// 입력 중에는 이미 에러가 표시된 필드만 다시 검사한다 (처음부터 빨간 글씨가 뜨지 않도록)
form.addEventListener("input", (event) => {
  const { name } = event.target;
  if (!validators[name]) return;

  state.form.isSubmitted = false;
  if (state.form.errors[name]) {
    state.form.errors = { ...state.form.errors, [name]: validateField(name) };
    renderFormErrors();
  }
  renderFormSuccess();
});

form.addEventListener("submit", (event) => {
  event.preventDefault(); // 페이지 새로고침(기본 제출) 방지

  const errors = Object.keys(validators).reduce(
    (result, field) => ({ ...result, [field]: validateField(field) }),
    {}
  );
  const isValid = Object.values(errors).every((message) => message === "");

  state.form = { errors, isSubmitted: isValid };
  renderFormErrors();
  renderFormSuccess();

  if (isValid) {
    form.reset();
  } else {
    const firstInvalid = Object.keys(errors).find((field) => errors[field]);
    form.elements[firstInvalid].focus();
  }
});

/* =========================================================
   시작
   ========================================================= */
const init = () => {
  githubLinks.forEach((link) => {
    link.href = `https://github.com/${CONFIG.githubUsername}`;
  });
  initTheme();
  renderGreeting();
  renderMenu();
  handleScroll();
  startTyping();
  loadProjects();
};

init();
