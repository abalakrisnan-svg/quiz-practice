/**
 * ============================================================================
 * CS Quiz Practice — Single-Page Web Application (Plain JavaScript)
 * Zero frameworks, zero backend — ready for static hosting on GitHub Pages.
 * ============================================================================
 */

"use strict";

/* ============================================================================
   1. SUBJECT CONFIGURATION (Clearly labelled object at the top)
   ============================================================================ */
const SUBJECTS = {
  dbms: {
    id: "dbms",
    name: "DBMS",
    subtitle: "ER modeling, normalization, ACID transactions & B+ trees",
    color: "#2563EB",
    tint: "#EFF6FF",
    dataFile: "./data/dbms.json",
    icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>`
  },
  "data-structures": {
    id: "data-structures",
    name: "Data Structures",
    subtitle: "Trees, graphs, heaps, hashing, linked lists & Big-O",
    color: "#059669",
    tint: "#ECFDF5",
    dataFile: "./data/data-structures.json",
    icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M10.8 7.2L7.2 15.8M13.2 7.2l3.6 8.6"/></svg>`
  },
  python: {
    id: "python",
    name: "Python",
    subtitle: "Data model, closures, generators, MRO, GIL & asyncio",
    color: "#D97706",
    tint: "#FFFBEB",
    dataFile: "./data/python.json",
    icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-2"/><circle cx="11" cy="6" r="0.8" fill="currentColor"/><circle cx="13" cy="18" r="0.8" fill="currentColor"/></svg>`
  },
  c: {
    id: "c",
    name: "C",
    subtitle: "Pointers, arrays, dynamic memory, structs & macros",
    color: "#0891B2",
    tint: "#ECFEFF",
    dataFile: "./data/c.json",
    icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 7.5A6.5 6.5 0 1 0 17 16.5"/><path d="M4 12h3"/></svg>`
  },
  cpp: {
    id: "cpp",
    name: "C++",
    subtitle: "RAII, smart pointers, polymorphism, move semantics & STL",
    color: "#4F46E5",
    tint: "#EEF2FF",
    dataFile: "./data/cpp.json",
    icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 7.5a5.5 5.5 0 1 0 0 9"/><path d="M15 12h4M17 10v4M20.5 12h2M21.5 11v2"/></svg>`
  },
  os: {
    id: "os",
    name: "Operating Systems",
    subtitle: "Processes, CPU scheduling, deadlocks, paging & filesystems",
    color: "#E11D48",
    tint: "#FFF1F2",
    dataFile: "./data/os.json",
    icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>`
  },
  "system-structure": {
    id: "system-structure",
    name: "System Structure",
    subtitle: "Digital logic, ISA, RISC pipelines, caches & DMA",
    color: "#7C3AED",
    tint: "#F5F3FF",
    dataFile: "./data/system-structure.json",
    icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="6" height="12" rx="1.5"/><rect x="10" y="3" width="6" height="18" rx="1.5"/><rect x="18" y="8" width="4" height="8" rx="1.5"/><path d="M8 12h2M16 12h2"/></svg>`
  },
  html: {
    id: "html",
    name: "HTML",
    subtitle: "Semantics, forms, DOM parsing, accessibility & media",
    color: "#EA580C",
    tint: "#FFF7ED",
    dataFile: "./data/html.json",
    icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="8 6 2 12 8 18"/><polyline points="16 6 22 12 16 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>`
  },
  mysql: {
    id: "mysql",
    name: "MySQL",
    subtitle: "Joins, execution order, window functions, InnoDB & indexes",
    color: "#0D9488",
    tint: "#F0FDFA",
    dataFile: "./data/mysql.json",
    icon: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="9" y1="10" x2="9" y2="20"/></svg>`
  }
};

/* ============================================================================
   2. CONSTANTS & STORAGE KEYS
   ============================================================================ */
const STORAGE_KEYS = {
  API_KEY: "cs_quiz_gemini_api_key",
  MODEL: "cs_quiz_gemini_model_name",
  ADDED_TOPICS: "cs_quiz_added_topics",
  PROGRESS: "cs_quiz_progress"
};

const DEFAULT_GEMINI_MODEL = "gemini-2.5-flash";
const DEFAULT_QUESTION_COUNT = 10;
const AI_BATCH_SIZE = 10;
const MAX_CUSTOM_QUESTIONS = 100;

const QUESTION_TYPE_LABELS = {
  conceptual: "Conceptual",
  code: "Code Snippet",
  diagram: "Diagram",
  scenario: "Scenario",
  why: "Why?",
  "wrong-statement": "Find the Wrong Statement"
};

/* ============================================================================
   3. APPLICATION STATE
   ============================================================================ */
const state = {
  screen: "subjects", // "subjects" | "topics" | "quiz"
  topicsCatalog: null, // Loaded from ./data/topics.json
  questionBanks: {}, // Cache: { [subjectId]: Question[] }
  currentSubjectId: null,
  currentTopic: null, // null means Mixed Subject Quiz
  currentUnit: null,
  selectedQuestionCount: DEFAULT_QUESTION_COUNT,
  countMode: "preset", // "preset" | "custom"
  unitsExpanded: true,
  pendingSuggestions: [], // AI-suggested new topics awaiting selection
  isGeneratingQuiz: false,

  // Active quiz session
  quiz: {
    questions: [],
    currentIndex: 0,
    score: 0,
    answered: false,
    answers: [], // [{ question, selectedIndex, isCorrect }]
    source: "Built-in bank",
    isRetryMode: false
  },

  // Connectivity & PWA Install
  isOnline: typeof navigator !== "undefined" ? navigator.onLine : true,
  deferredInstallPrompt: null,
  isInstalledStandalone: false,
  isIOS: false
};

/* ============================================================================
   4. DOM REFERENCES
   ============================================================================ */
const els = {};

function cacheDom() {
  const ids = [
    "btn-home-brand",
    "offline-badge",
    "btn-install-pwa",
    "btn-open-settings",
    "app-main",
    "screen-subjects",
    "overall-stats",
    "subjects-grid",
    "screen-topics",
    "btn-back-to-subjects",
    "btn-start-subject-quiz",
    "btn-start-subject-quiz-label",
    "subject-banner",
    "quiz-length-hint",
    "question-count-group",
    "custom-count-wrap",
    "custom-count-input",
    "topic-search-input",
    "btn-toggle-all-units",
    "btn-check-new-topics",
    "btn-download-topics",
    "topics-alert",
    "suggested-topics-panel",
    "suggested-topics-list",
    "btn-dismiss-suggestions",
    "btn-save-suggested",
    "form-custom-topic",
    "custom-unit-input",
    "existing-units-datalist",
    "custom-topic-input",
    "units-container",
    "screen-quiz",
    "btn-back-to-topics",
    "btn-generate-questions",
    "quiz-alert",
    "quiz-loading-view",
    "quiz-loading-title",
    "quiz-loading-detail",
    "quiz-active-view",
    "quiz-topic-title",
    "quiz-meta-line",
    "quiz-progress-text",
    "quiz-progress-bar-wrap",
    "quiz-progress-fill",
    "question-type-line",
    "question-text",
    "question-code-wrap",
    "question-code",
    "question-diagram-wrap",
    "options-list",
    "feedback-box",
    "feedback-status",
    "feedback-explanation",
    "sticky-quiz-bar",
    "sticky-score-live",
    "btn-next-question",
    "btn-next-label",
    "quiz-results-view",
    "results-score-circle",
    "results-score-fraction",
    "results-score-percent",
    "results-heading",
    "results-subtitle",
    "btn-retry-wrong",
    "btn-results-generate",
    "btn-retake-quiz",
    "btn-results-topics",
    "wrong-topics-section",
    "wrong-topics-list",
    "missed-review-section",
    "missed-review-list",
    "modal-settings",
    "btn-close-settings",
    "input-api-key",
    "btn-toggle-key-vis",
    "input-gemini-model",
    "btn-save-api-key",
    "btn-clear-api-key",
    "api-key-status",
    "btn-export-progress",
    "btn-import-progress",
    "input-import-file",
    "btn-reset-progress",
    "btn-confirm-reset",
    "btn-cancel-reset",
    "modal-ios-install",
    "btn-close-ios-modal",
    "toast-region"
  ];
  ids.forEach((id) => {
    els[id] = document.getElementById(id);
  });
}

/* ============================================================================
   5. LOCALSTORAGE HELPERS (Progress, Custom Topics, API Key)
   ============================================================================ */
function readJsonStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJsonStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    showToast("Could not save to localStorage (storage may be full).");
  }
}

function getProgressStore() {
  const data = readJsonStorage(STORAGE_KEYS.PROGRESS, null);
  if (data && typeof data === "object" && data.subjects && data.topics) {
    return data;
  }
  return { subjects: {}, topics: {} };
}

function saveProgressStore(store) {
  writeJsonStorage(STORAGE_KEYS.PROGRESS, store);
}

function getAddedTopicsStore() {
  const data = readJsonStorage(STORAGE_KEYS.ADDED_TOPICS, null);
  return data && typeof data === "object" ? data : {};
}

function saveAddedTopicsStore(store) {
  writeJsonStorage(STORAGE_KEYS.ADDED_TOPICS, store);
}

function getApiKey() {
  return (localStorage.getItem(STORAGE_KEYS.API_KEY) || "").trim();
}

function getGeminiModel() {
  return (localStorage.getItem(STORAGE_KEYS.MODEL) || DEFAULT_GEMINI_MODEL).trim();
}

function makeTopicProgressKey(subjectId, topicName) {
  return `${subjectId}::${topicName}`;
}

function recordQuizProgress(subjectId, topicName, score, total) {
  const store = getProgressStore();
  const now = new Date().toISOString();

  // Update subject-level aggregate stats
  const subj = store.subjects[subjectId] || {
    quizzesCompleted: 0,
    totalAnswered: 0,
    totalCorrect: 0,
    bestPercent: 0,
    lastPracticed: null
  };
  const pct = total > 0 ? Math.round((score / total) * 100) : 0;
  subj.quizzesCompleted += 1;
  subj.totalAnswered += total;
  subj.totalCorrect += score;
  subj.bestPercent = Math.max(subj.bestPercent || 0, pct);
  subj.lastPracticed = now;
  store.subjects[subjectId] = subj;

  // Update topic-level stats (if a specific topic was practiced)
  if (topicName) {
    const tKey = makeTopicProgressKey(subjectId, topicName);
    const prev = store.topics[tKey] || {
      attempts: 0,
      bestScore: 0,
      bestOutOf: total,
      lastScore: 0,
      lastOutOf: total,
      lastPracticed: null
    };
    prev.attempts += 1;
    prev.lastScore = score;
    prev.lastOutOf = total;
    prev.lastPracticed = now;

    const prevBestPct = prev.bestOutOf ? prev.bestScore / prev.bestOutOf : 0;
    const newPct = total ? score / total : 0;
    if (newPct >= prevBestPct) {
      prev.bestScore = score;
      prev.bestOutOf = total;
    }
    store.topics[tKey] = prev;
  }

  saveProgressStore(store);
}

/* ============================================================================
   6. DATA LOADING (./data/topics.json & ./data/<subject>.json)
   ============================================================================ */
async function loadTopicsCatalog() {
  if (state.topicsCatalog) return state.topicsCatalog;
  try {
    const res = await fetch("./data/topics.json", { cache: "no-cache" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    state.topicsCatalog = json;
    return json;
  } catch (err) {
    console.error("Failed to load ./data/topics.json:", err);
    state.topicsCatalog = {};
    showToast("Could not load built-in topics.json.");
    return state.topicsCatalog;
  }
}

async function loadSubjectQuestions(subjectId) {
  if (state.questionBanks[subjectId]) {
    return state.questionBanks[subjectId];
  }
  const subject = SUBJECTS[subjectId];
  if (!subject) return [];
  try {
    const res = await fetch(subject.dataFile, { cache: "no-cache" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (Array.isArray(data)) {
      state.questionBanks[subjectId] = data;
      return data;
    }
  } catch (err) {
    console.warn(`No question file loaded for ${subjectId}:`, err);
  }
  return [];
}

/* ============================================================================
   7. UTILITY FUNCTIONS (Escaping, Sanitization, Shuffling, Downloads)
   ============================================================================ */
function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function shuffleArray(list) {
  const arr = list.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function downloadJsonFile(filename, dataObj) {
  const blob = new Blob([JSON.stringify(dataObj, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  els["toast-region"].appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3200);
}

/**
 * Safely sanitizes inline SVG markup using DOMParser so diagrams from JSON or
 * Gemini can never inject scripts, event handlers, or external links.
 */
function sanitizeSvgMarkup(svgString) {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(svgString.trim(), "image/svg+xml");
    const svg = doc.querySelector("svg");
    if (!svg || doc.querySelector("parsererror")) return null;

    const disallowedTags = new Set(["script", "foreignobject", "iframe", "object", "embed", "style"]);
    const walk = (node) => {
      const children = Array.from(node.children);
      for (const child of children) {
        if (disallowedTags.has(child.tagName.toLowerCase())) {
          child.remove();
          continue;
        }
        // Strip event handlers and javascript: hrefs
        for (const attr of Array.from(child.attributes)) {
          const name = attr.name.toLowerCase();
          const val = (attr.value || "").trim().toLowerCase();
          if (name.startsWith("on") || val.startsWith("javascript:") || val.startsWith("data:text/html")) {
            child.removeAttribute(attr.name);
          }
        }
        walk(child);
      }
    };
    walk(svg);

    // Ensure responsive scaling
    if (!svg.getAttribute("viewBox")) {
      const w = parseFloat(svg.getAttribute("width")) || 480;
      const h = parseFloat(svg.getAttribute("height")) || 200;
      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    }
    svg.removeAttribute("width");
    svg.removeAttribute("height");
    return svg;
  } catch {
    return null;
  }
}

/**
 * Lazily loads Mermaid.js from CDN only if online and a Mermaid diagram string
 * is provided (e.g., from AI-generated questions). Falls back cleanly offline.
 */
let mermaidLoadPromise = null;
function ensureMermaidLoaded() {
  if (window.mermaid) return Promise.resolve(window.mermaid);
  if (!state.isOnline) return Promise.reject(new Error("Offline"));
  if (mermaidLoadPromise) return mermaidLoadPromise;

  mermaidLoadPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js";
    script.async = true;
    script.onload = () => {
      if (window.mermaid) {
        window.mermaid.initialize({ startOnLoad: false, theme: "neutral", securityLevel: "strict" });
        resolve(window.mermaid);
      } else {
        reject(new Error("Mermaid unavailable"));
      }
    };
    script.onerror = () => reject(new Error("Failed to load Mermaid"));
    document.head.appendChild(script);
  });
  return mermaidLoadPromise;
}

async function renderDiagramInto(container, diagramStr) {
  container.innerHTML = "";
  if (!diagramStr || typeof diagramStr !== "string" || !diagramStr.trim()) {
    container.classList.add("hidden");
    return;
  }

  const trimmed = diagramStr.trim();
  container.classList.remove("hidden");

  // Case 1: Inline SVG
  if (trimmed.toLowerCase().includes("<svg")) {
    const svgMatch = trimmed.match(/<svg[\s\S]*<\/svg>/i);
    const sanitized = svgMatch ? sanitizeSvgMarkup(svgMatch[0]) : null;
    if (sanitized) {
      container.appendChild(sanitized);
      return;
    }
  }

  // Case 2: Mermaid diagram syntax
  const looksLikeMermaid = /^(graph|flowchart|stateDiagram|erDiagram|sequenceDiagram|classDiagram|mindmap)/i.test(
    trimmed
  );
  if (looksLikeMermaid) {
    try {
      const mermaid = await ensureMermaidLoaded();
      const renderId = `mmd-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
      const { svg } = await mermaid.render(renderId, trimmed);
      const sanitized = sanitizeSvgMarkup(svg);
      if (sanitized) {
        container.appendChild(sanitized);
        return;
      }
    } catch {
      // Fall through to clean text diagram fallback when offline
    }
  }

  // Graceful readable fallback
  const pre = document.createElement("pre");
  pre.className = "mermaid-fallback";
  pre.textContent = trimmed;
  container.appendChild(pre);
}

/* ============================================================================
   8. NAVIGATION & SCREEN SWITCHING
   ============================================================================ */
function showScreen(screenName) {
  state.screen = screenName;
  els["screen-subjects"].classList.toggle("hidden", screenName !== "subjects");
  els["screen-topics"].classList.toggle("hidden", screenName !== "topics");
  els["screen-quiz"].classList.toggle("hidden", screenName !== "quiz");

  const showSticky = screenName === "quiz" && !els["quiz-active-view"].classList.contains("hidden");
  els["sticky-quiz-bar"].classList.toggle("hidden", !showSticky);
  els["app-main"].classList.toggle("has-sticky-bar", showSticky);

  window.scrollTo(0, 0);
}

/* ============================================================================
   9. SCREEN 1: RENDER SUBJECTS
   ============================================================================ */
function renderSubjectsScreen() {
  const progress = getProgressStore();
  const addedStore = getAddedTopicsStore();
  const catalog = state.topicsCatalog || {};

  // Compute real overall stats
  const subjectEntries = Object.values(progress.subjects);
  const subjectsPracticed = subjectEntries.filter((s) => s.quizzesCompleted > 0).length;
  const totalQuizzes = subjectEntries.reduce((acc, s) => acc + (s.quizzesCompleted || 0), 0);
  const totalCorrect = subjectEntries.reduce((acc, s) => acc + (s.totalCorrect || 0), 0);
  const totalAnswered = subjectEntries.reduce((acc, s) => acc + (s.totalAnswered || 0), 0);
  const avgAccuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  els["overall-stats"].innerHTML = `
    <div class="stat-item">
      <span class="stat-value tabular-nums">${subjectsPracticed}/9</span>
      <span class="stat-label">Subjects started</span>
    </div>
    <div class="stat-item">
      <span class="stat-value tabular-nums">${totalQuizzes}</span>
      <span class="stat-label">Quizzes completed</span>
    </div>
    <div class="stat-item">
      <span class="stat-value tabular-nums">${totalAnswered > 0 ? `${avgAccuracy}%` : "--"}</span>
      <span class="stat-label">Overall accuracy</span>
    </div>
  `;

  els["subjects-grid"].innerHTML = "";
  Object.values(SUBJECTS).forEach((subj) => {
    const unitsObj = catalog[subj.id] || {};
    const unitNames = Object.keys(unitsObj);
    const builtInCount = unitNames.reduce((sum, u) => sum + (unitsObj[u]?.length || 0), 0);
    const addedCount = (addedStore[subj.id] || []).length;
    const totalTopics = builtInCount + addedCount;

    const sProg = progress.subjects[subj.id];
    const practicedTopicsCount = Object.keys(progress.topics).filter((k) => k.startsWith(`${subj.id}::`)).length;
    const progressPct =
      totalTopics > 0 ? Math.min(100, Math.round((practicedTopicsCount / totalTopics) * 100)) : 0;

    const card = document.createElement("button");
    card.type = "button";
    card.className = "subject-card";
    card.setAttribute("role", "listitem");
    card.style.setProperty("--subject-color", subj.color);
    card.style.setProperty("--subject-tint", subj.tint);

    const metaParts = [`${unitNames.length} units`, `${totalTopics} topics`];
    if (sProg && sProg.quizzesCompleted > 0) {
      metaParts.push(`Best ${sProg.bestPercent}%`);
    } else {
      metaParts.push("Not started");
    }

    card.innerHTML = `
      <div class="subject-card-top">
        <span class="subject-glyph" aria-hidden="true">${subj.icon}</span>
        <span class="subject-arrow" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </span>
      </div>
      <div>
        <h2 class="subject-name">${escapeHtml(subj.name)}</h2>
        <p class="subject-desc">${escapeHtml(subj.subtitle)}</p>
      </div>
      <div class="subject-card-footer">
        <div class="meta-line tabular-nums">${metaParts.map(escapeHtml).join(" &middot; ")}</div>
        <div class="subject-progress-bar" aria-hidden="true">
          <div class="subject-progress-fill" style="width: ${progressPct}%"></div>
        </div>
      </div>
    `;

    card.addEventListener("click", () => openSubjectTopics(subj.id));
    els["subjects-grid"].appendChild(card);
  });
}

/* ============================================================================
   10. SCREEN 2: TOPICS, SEARCH, CUSTOM TOPICS & MERGED EXPORT
   ============================================================================ */
async function openSubjectTopics(subjectId) {
  state.currentSubjectId = subjectId;
  state.pendingSuggestions = [];
  state.unitsExpanded = true;
  els["topic-search-input"].value = "";
  els["custom-unit-input"].value = "";
  els["custom-topic-input"].value = "";
  els["suggested-topics-panel"].classList.add("hidden");
  clearAlert(els["topics-alert"]);

  await loadTopicsCatalog();
  renderTopicsScreen();
  showScreen("topics");
}

function getAllExistingTopicsForSubject(subjectId) {
  const catalog = state.topicsCatalog || {};
  const unitsObj = catalog[subjectId] || {};
  const addedList = getAddedTopicsStore()[subjectId] || [];

  const list = [];
  Object.entries(unitsObj).forEach(([unit, topics]) => {
    topics.forEach((topic) => list.push({ unit, topic }));
  });
  addedList.forEach((item) => {
    list.push({ unit: item.unit || "Added by me", topic: item.topic });
  });
  return list;
}

function renderTopicsScreen() {
  const subj = SUBJECTS[state.currentSubjectId];
  if (!subj) return;

  const catalog = state.topicsCatalog || {};
  const unitsObj = catalog[subj.id] || {};
  const addedList = getAddedTopicsStore()[subj.id] || [];
  const progress = getProgressStore();
  const sProg = progress.subjects[subj.id];

  const builtInCount = Object.values(unitsObj).reduce((acc, arr) => acc + arr.length, 0);
  const totalCount = builtInCount + addedList.length;

  // Subject banner
  els["subject-banner"].innerHTML = `
    <span class="subject-glyph" style="background:${subj.tint}; color:${subj.color};" aria-hidden="true">${subj.icon}</span>
    <div>
      <h1 id="topics-heading" class="section-heading">${escapeHtml(subj.name)}</h1>
      <div class="meta-line tabular-nums">
        <span>${Object.keys(unitsObj).length} units</span>
        <span aria-hidden="true">&middot;</span>
        <span>${totalCount} topics</span>
        ${
          sProg && sProg.quizzesCompleted > 0
            ? `<span aria-hidden="true">&middot;</span><span>${sProg.quizzesCompleted} quizzes &middot; Best ${sProg.bestPercent}%</span>`
            : ""
        }
      </div>
    </div>
  `;

  // Populate unit datalist for custom topic entry
  els["existing-units-datalist"].innerHTML = Object.keys(unitsObj)
    .map((u) => `<option value="${escapeHtml(u)}"></option>`)
    .join("");

  updateQuestionCountUI();
  // Preload built-in bank count quietly so the selector hint shows exact local availability
  loadSubjectQuestions(subj.id).then(() => {
    if (state.currentSubjectId === subj.id && state.screen === "topics") {
      updateQuestionCountUI();
    }
  });

  renderUnitsAccordion();
}

function getRequestedQuestionCount() {
  if (state.countMode === "custom") {
    const parsed = parseInt(els["custom-count-input"].value, 10);
    if (Number.isFinite(parsed) && parsed >= 1) {
      return Math.min(MAX_CUSTOM_QUESTIONS, parsed);
    }
    return DEFAULT_QUESTION_COUNT;
  }
  return state.selectedQuestionCount || DEFAULT_QUESTION_COUNT;
}

function updateQuestionCountUI() {
  const count = getRequestedQuestionCount();
  els["btn-start-subject-quiz-label"].textContent = `Practice Mixed Quiz (${count})`;

  // Update active button state
  els["question-count-group"].querySelectorAll(".count-option-btn").forEach((btn) => {
    const val = btn.dataset.count;
    const isActive =
      (state.countMode === "custom" && val === "custom") ||
      (state.countMode === "preset" && Number(val) === state.selectedQuestionCount);
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });
  els["custom-count-wrap"].classList.toggle("hidden", state.countMode !== "custom");

  // Helpful availability hint based on cached built-in bank size
  const bank = state.questionBanks[state.currentSubjectId];
  const localCount = Array.isArray(bank) ? dedupeQuestions(bank).length : null;
  if (localCount !== null) {
    if (count > localCount) {
      if (state.isOnline && getApiKey()) {
        els["quiz-length-hint"].textContent = `${localCount} built-in available · ${count - localCount} more will be generated with Gemini`;
      } else if (!state.isOnline) {
        els["quiz-length-hint"].textContent = `${localCount} built-in available offline (connect + add API key for more)`;
      } else {
        els["quiz-length-hint"].textContent = `${localCount} built-in available · add a Gemini key in Settings to auto-fill ${count}`;
      }
    } else {
      els["quiz-length-hint"].textContent = `${localCount} built-in questions ready offline for this subject`;
    }
  } else {
    els["quiz-length-hint"].textContent = "Applies to any topic or mixed quiz";
  }
}

function renderUnitsAccordion() {
  const subjId = state.currentSubjectId;
  const catalog = state.topicsCatalog || {};
  const unitsObj = catalog[subjId] || {};
  const addedList = getAddedTopicsStore()[subjId] || [];
  const progress = getProgressStore();
  const query = els["topic-search-input"].value.trim().toLowerCase();

  els["units-container"].innerHTML = "";
  let totalVisibleTopics = 0;

  // Helper to build a single topic row
  const createTopicRow = (unitName, topicName, isCustom, customIndex) => {
    const tKey = makeTopicProgressKey(subjId, topicName);
    const tProg = progress.topics[tKey];
    let progText = "Not practiced yet";
    let hasScore = false;
    if (tProg && tProg.attempts > 0) {
      hasScore = true;
      progText = `Best ${tProg.bestScore}/${tProg.bestOutOf} · ${tProg.attempts} ${tProg.attempts === 1 ? "attempt" : "attempts"}`;
    }

    const row = document.createElement("div");
    row.className = "topic-row";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "topic-btn";
    btn.innerHTML = `
      <span class="topic-btn-text">
        <span class="topic-name">${escapeHtml(topicName)}</span>
        <span class="topic-progress tabular-nums ${hasScore ? "has-score" : ""}">${
          isCustom && unitName !== "Added by me"
            ? `${escapeHtml(unitName)} &middot; ${escapeHtml(progText)}`
            : escapeHtml(progText)
        }</span>
      </span>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <polyline points="9 18 15 12 9 6" />
      </svg>
    `;
    btn.addEventListener("click", () => startQuizForTopic(subjId, unitName, topicName));
    row.appendChild(btn);

    if (isCustom) {
      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "topic-remove-btn";
      delBtn.setAttribute("aria-label", `Remove custom topic ${topicName}`);
      delBtn.title = "Remove custom topic";
      delBtn.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <polyline points="3 6 5 6 21 6"/>
          <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
          <path d="M10 11v6M14 11v6"/>
        </svg>
      `;
      delBtn.addEventListener("click", () => removeAddedTopic(subjId, customIndex));
      row.appendChild(delBtn);
    }

    return row;
  };

  // 1. Render "Added by me" section first if user has additions
  const filteredAdded = addedList
    .map((item, idx) => ({ ...item, _idx: idx }))
    .filter((item) => {
      if (!query) return true;
      return (
        item.topic.toLowerCase().includes(query) ||
        (item.unit || "").toLowerCase().includes(query) ||
        "added by me".includes(query)
      );
    });

  if (filteredAdded.length > 0) {
    totalVisibleTopics += filteredAdded.length;
    const details = document.createElement("details");
    details.className = "unit-group";
    details.open = true;

    details.innerHTML = `
      <summary class="unit-summary">
        <div class="unit-title-wrap">
          <span class="unit-title">Added by me</span>
          <span class="unit-count tabular-nums">${filteredAdded.length} custom ${filteredAdded.length === 1 ? "topic" : "topics"}</span>
        </div>
        <svg class="unit-chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </summary>
    `;
    const listDiv = document.createElement("div");
    listDiv.className = "topics-list";
    filteredAdded.forEach((item) => {
      listDiv.appendChild(createTopicRow(item.unit || "Added by me", item.topic, true, item._idx));
    });
    details.appendChild(listDiv);
    els["units-container"].appendChild(details);
  }

  // 2. Render built-in units
  Object.entries(unitsObj).forEach(([unitName, topics]) => {
    const unitMatches = query && unitName.toLowerCase().includes(query);
    const matchingTopics = query && !unitMatches
      ? topics.filter((t) => t.toLowerCase().includes(query))
      : topics;

    if (matchingTopics.length === 0) return;
    totalVisibleTopics += matchingTopics.length;

    const details = document.createElement("details");
    details.className = "unit-group";
    details.open = query ? true : state.unitsExpanded;

    details.innerHTML = `
      <summary class="unit-summary">
        <div class="unit-title-wrap">
          <span class="unit-title">${escapeHtml(unitName)}</span>
          <span class="unit-count tabular-nums">${matchingTopics.length} ${matchingTopics.length === 1 ? "topic" : "topics"}</span>
        </div>
        <svg class="unit-chevron" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
          <polyline points="6 9 12 15 18 9"/>
        </svg>
      </summary>
    `;

    const listDiv = document.createElement("div");
    listDiv.className = "topics-list";
    matchingTopics.forEach((topicName) => {
      listDiv.appendChild(createTopicRow(unitName, topicName, false, -1));
    });
    details.appendChild(listDiv);
    els["units-container"].appendChild(details);
  });

  if (totalVisibleTopics === 0) {
    els["units-container"].innerHTML = `
      <div class="empty-state">
        No topics matched &ldquo;${escapeHtml(els["topic-search-input"].value.trim())}&rdquo;. Try another keyword or add it above as a custom topic.
      </div>
    `;
  }

  els["btn-toggle-all-units"].querySelector("span").textContent = state.unitsExpanded
    ? "Collapse All"
    : "Expand All";
}

function addCustomTopicsToStorage(subjectId, items) {
  const store = getAddedTopicsStore();
  const current = store[subjectId] || [];
  const existingNormalized = new Set(
    getAllExistingTopicsForSubject(subjectId).map((x) => x.topic.trim().toLowerCase())
  );

  let addedCount = 0;
  items.forEach(({ unit, topic, reason }) => {
    const cleanTopic = (topic || "").trim();
    const cleanUnit = (unit || "Added by me").trim() || "Added by me";
    if (!cleanTopic) return;
    const norm = cleanTopic.toLowerCase();
    if (existingNormalized.has(norm)) return;

    existingNormalized.add(norm);
    current.push({
      unit: cleanUnit,
      topic: cleanTopic,
      reason: reason || "",
      addedAt: new Date().toISOString()
    });
    addedCount += 1;
  });

  store[subjectId] = current;
  saveAddedTopicsStore(store);
  return addedCount;
}

function removeAddedTopic(subjectId, index) {
  const store = getAddedTopicsStore();
  const list = store[subjectId] || [];
  if (index >= 0 && index < list.length) {
    const removed = list.splice(index, 1)[0];
    store[subjectId] = list;
    saveAddedTopicsStore(store);
    renderTopicsScreen();
    showToast(`Removed "${removed.topic}"`);
  }
}

function handleDownloadMergedTopics() {
  const catalog = state.topicsCatalog || {};
  const addedStore = getAddedTopicsStore();
  // Deep copy built-in catalog
  const merged = JSON.parse(JSON.stringify(catalog));

  Object.entries(addedStore).forEach(([subjectId, items]) => {
    if (!Array.isArray(items) || items.length === 0) return;
    if (!merged[subjectId]) merged[subjectId] = {};

    items.forEach(({ unit, topic }) => {
      const targetUnit = (unit || "Added by me").trim() || "Added by me";
      if (!Array.isArray(merged[subjectId][targetUnit])) {
        merged[subjectId][targetUnit] = [];
      }
      const exists = merged[subjectId][targetUnit].some(
        (t) => t.trim().toLowerCase() === topic.trim().toLowerCase()
      );
      if (!exists) {
        merged[subjectId][targetUnit].push(topic.trim());
      }
    });
  });

  downloadJsonFile("topics.json", merged);
  showToast("Downloaded updated topics.json");
}

/* ============================================================================
   11. SCREEN 3: QUIZ ENGINE (Custom Count, Deduplication, Auto-Fill & Retry)
   ============================================================================ */

/**
 * Produces a normalized fingerprint for a question so duplicates are never
 * repeated within the same quiz (across built-in banks or AI batches).
 */
function normalizeQuestionKey(q) {
  const stem = String(q?.question || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
  const code = String(q?.code || "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
  return `${stem}||${code}`;
}

function dedupeQuestions(list, existingKeys = new Set()) {
  const unique = [];
  for (const q of list) {
    if (!q || !q.question) continue;
    const key = normalizeQuestionKey(q);
    if (!key || existingKeys.has(key)) continue;
    existingKeys.add(key);
    unique.push(q);
  }
  return unique;
}

function showQuizLoading(title, detail) {
  els["quiz-active-view"].classList.add("hidden");
  els["quiz-results-view"].classList.add("hidden");
  els["sticky-quiz-bar"].classList.add("hidden");
  els["app-main"].classList.remove("has-sticky-bar");
  els["quiz-loading-title"].textContent = title;
  els["quiz-loading-detail"].textContent = detail || "";
  els["quiz-loading-view"].classList.remove("hidden");
  showScreen("quiz");
}

function hideQuizLoading() {
  els["quiz-loading-view"].classList.add("hidden");
}

async function startQuizForTopic(subjectId, unitName, topicName) {
  if (state.isGeneratingQuiz) return;

  // Validate custom input if active
  if (state.countMode === "custom") {
    const raw = parseInt(els["custom-count-input"].value, 10);
    if (!Number.isFinite(raw) || raw < 1 || raw > MAX_CUSTOM_QUESTIONS) {
      showToast(`Enter a custom number between 1 and ${MAX_CUSTOM_QUESTIONS}.`);
      els["custom-count-input"].focus();
      return;
    }
  }

  const requestedCount = getRequestedQuestionCount();
  const subj = SUBJECTS[subjectId];
  state.currentSubjectId = subjectId;
  state.currentUnit = unitName || null;
  state.currentTopic = topicName || null;
  clearAlert(els["quiz-alert"]);

  const bank = await loadSubjectQuestions(subjectId);
  const selected = buildQuizSet(bank, unitName, topicName, requestedCount);
  const canAutoFillWithAi = state.isOnline && Boolean(getApiKey());

  // If the built-in bank has fewer unique questions than requested
  if (selected.length < requestedCount) {
    const missing = requestedCount - selected.length;

    if (canAutoFillWithAi) {
      const focusTopic = topicName || `${subj.name} (mixed core topics)`;
      state.isGeneratingQuiz = true;
      setButtonLoading(els["btn-generate-questions"], true, "Generating...");
      showQuizLoading(
        `Filling ${requestedCount}-question quiz...`,
        `Using ${selected.length} built-in + generating ${missing} fresh with Gemini in batches of ${AI_BATCH_SIZE}`
      );

      try {
        const aiExtras = await generateQuestionsInBatches({
          subject: subj,
          focusTopic,
          neededCount: missing,
          existingQuestions: selected,
          onProgress: ({ collected, total, batchNum, totalBatches }) => {
            els["quiz-loading-detail"].textContent = `Batch ${batchNum} of ${totalBatches} · ${
              selected.length + collected
            } of ${requestedCount} questions ready`;
          }
        });

        hideQuizLoading();
        const combined = dedupeQuestions([...selected, ...aiExtras]).map((q, idx) =>
          idx < selected.length ? q : shuffleQuestionOptions(q)
        );

        const sourceLabel =
          selected.length > 0
            ? `${selected.length} built-in + ${combined.length - selected.length} Gemini AI`
            : `Gemini AI (${getGeminiModel()})`;

        beginQuizSession(combined, sourceLabel, false);

        if (combined.length < requestedCount) {
          showAlert(
            els["quiz-alert"],
            `Prepared ${combined.length} unique questions out of ${requestedCount} requested.`,
            "info"
          );
        }
      } catch (err) {
        hideQuizLoading();
        if (selected.length > 0) {
          beginQuizSession(selected, "Built-in bank", false);
          showAlert(
            els["quiz-alert"],
            `Showing ${selected.length} built-in questions (couldn't generate the extra ${missing}: ${
              err.message || "Gemini error"
            }).`,
            "error",
            Boolean(err.missingKey)
          );
        } else {
          beginQuizSession([], "No local questions yet", false);
          showAlert(
            els["quiz-alert"],
            err.message || "Could not generate questions. Please check your API key.",
            "error",
            Boolean(err.missingKey)
          );
        }
      } finally {
        state.isGeneratingQuiz = false;
        setButtonLoading(els["btn-generate-questions"], false);
      }
      return;
    }

    // Offline or no API key saved: tell the user clearly how many questions are available
    if (selected.length === 0) {
      beginQuizSession([], "No local questions yet", false);
      showAlert(
        els["quiz-alert"],
        state.isOnline
          ? `0 built-in questions found for ${subj.name}. Add a Gemini API key in Settings to generate ${requestedCount} questions.`
          : `0 built-in questions found for ${subj.name} while offline.`,
        "info",
        state.isOnline && !getApiKey()
      );
      return;
    }

    beginQuizSession(selected, "Built-in bank", false);
    const reasonMsg = !state.isOnline
      ? `You chose ${requestedCount} questions, but only ${selected.length} built-in ${subj.name} questions are available offline.`
      : `You chose ${requestedCount} questions, and ${selected.length} built-in ${subj.name} questions are available. Save a Gemini API key in Settings to auto-generate the remaining ${missing}.`;
    showAlert(els["quiz-alert"], reasonMsg, "info", state.isOnline && !getApiKey());
    return;
  }

  const matchedTopicCount = topicName
    ? selected.filter((q) => (q.topic || "").toLowerCase() === topicName.toLowerCase()).length
    : selected.length;

  let sourceLabel = "Built-in bank";
  if (topicName && matchedTopicCount < selected.length) {
    sourceLabel =
      matchedTopicCount > 0
        ? `Built-in bank (${matchedTopicCount} topic-exact + related ${subj.name})`
        : `Built-in ${subj.name} bank (tap Generate for topic-specific AI questions)`;
  }

  beginQuizSession(selected, sourceLabel, false);
}

/**
 * Selects up to `count` UNIQUE questions prioritizing exact topic matches,
 * then same unit, then remaining subject questions — never repeating a question.
 */
function buildQuizSet(bank, unitName, topicName, count) {
  if (!Array.isArray(bank) || bank.length === 0) return [];

  const uniqueBank = dedupeQuestions(bank);
  const normTopic = (topicName || "").trim().toLowerCase();
  const normUnit = (unitName || "").trim().toLowerCase();

  const exact = [];
  const sameUnit = [];
  const rest = [];

  uniqueBank.forEach((q) => {
    const qt = (q.topic || "").trim().toLowerCase();
    const qu = (q.unit || "").trim().toLowerCase();
    if (normTopic && (qt === normTopic || qt.includes(normTopic) || normTopic.includes(qt))) {
      exact.push(q);
    } else if (normUnit && qu === normUnit) {
      sameUnit.push(q);
    } else {
      rest.push(q);
    }
  });

  const combined = [...shuffleArray(exact), ...shuffleArray(sameUnit), ...shuffleArray(rest)];
  return combined.slice(0, Math.min(count, combined.length)).map((q) => shuffleQuestionOptions(q));
}

function shuffleQuestionOptions(q) {
  const indexed = q.options.map((text, idx) => ({ text, isAnswer: idx === q.answerIndex }));
  const mixed = shuffleArray(indexed);
  return {
    ...q,
    options: mixed.map((o) => o.text),
    answerIndex: mixed.findIndex((o) => o.isAnswer)
  };
}

function beginQuizSession(questions, sourceLabel, isRetryMode) {
  // Final safety deduplication guarantee: never repeat a question inside a quiz
  const deduped = dedupeQuestions(questions);
  state.quiz = {
    questions: deduped,
    currentIndex: 0,
    score: 0,
    answered: false,
    answers: [],
    source: sourceLabel,
    isRetryMode
  };

  hideQuizLoading();
  els["quiz-results-view"].classList.add("hidden");
  els["quiz-active-view"].classList.remove("hidden");
  showScreen("quiz");

  if (deduped.length > 0) {
    renderCurrentQuestion();
  } else {
    els["quiz-active-view"].classList.add("hidden");
    els["sticky-quiz-bar"].classList.add("hidden");
    els["app-main"].classList.remove("has-sticky-bar");
  }
}

function renderCurrentQuestion() {
  const { questions, currentIndex, score, source, isRetryMode } = state.quiz;
  const q = questions[currentIndex];
  const subj = SUBJECTS[state.currentSubjectId];
  if (!q || !subj) return;

  state.quiz.answered = false;

  // Header & progress
  const titleText = isRetryMode
    ? `Retry Missed: ${state.currentTopic || subj.name}`
    : state.currentTopic || `${subj.name} Mixed Quiz`;

  els["quiz-topic-title"].textContent = titleText;
  els["quiz-meta-line"].innerHTML = `
    <span>${escapeHtml(subj.name)}</span>
    <span aria-hidden="true">&middot;</span>
    <span>${escapeHtml(source)}</span>
  `;

  const num = currentIndex + 1;
  const total = questions.length;
  els["quiz-progress-text"].textContent = `Question ${num} of ${total}`;
  const pct = Math.round(((currentIndex) / total) * 100);
  els["quiz-progress-fill"].style.width = `${pct}%`;
  els["quiz-progress-fill"].style.backgroundColor = subj.color;
  els["quiz-progress-bar-wrap"].setAttribute("aria-valuenow", String(pct));

  // Question Type & Topic Kicker (unboxed metadata!)
  const typeLabel = QUESTION_TYPE_LABELS[q.type] || "Conceptual";
  const qTopic = q.topic || state.currentTopic || subj.name;
  els["question-type-line"].innerHTML = `${escapeHtml(typeLabel)} &middot; ${escapeHtml(qTopic)}`;

  // Prompt
  els["question-text"].textContent = q.question;

  // Optional Code Snippet
  if (q.code && typeof q.code === "string" && q.code.trim()) {
    els["question-code"].textContent = q.code;
    els["question-code-wrap"].classList.remove("hidden");
  } else {
    els["question-code"].textContent = "";
    els["question-code-wrap"].classList.add("hidden");
  }

  // Optional Inline SVG / Mermaid Diagram
  renderDiagramInto(els["question-diagram-wrap"], q.diagram);

  // Render 4 Options
  const letters = ["A", "B", "C", "D"];
  els["options-list"].innerHTML = "";
  q.options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.dataset.index = String(idx);
    btn.innerHTML = `
      <span class="option-letter" aria-hidden="true">${letters[idx]}</span>
      <span class="option-text">${escapeHtml(optText)}</span>
      <span class="option-mark" aria-hidden="true"></span>
    `;
    btn.addEventListener("click", () => handleSelectOption(idx));
    els["options-list"].appendChild(btn);
  });

  // Hide feedback until answered
  els["feedback-box"].className = "feedback-box hidden";
  els["feedback-status"].textContent = "";
  els["feedback-explanation"].textContent = "";

  // Update Sticky Bottom Bar
  els["sticky-score-live"].textContent = `Score: ${score}/${currentIndex}`;
  els["btn-next-question"].disabled = true;
  els["btn-next-label"].textContent = num === total ? "View Results" : "Next Question";
  els["sticky-quiz-bar"].classList.remove("hidden");
  els["app-main"].classList.add("has-sticky-bar");
}

function handleSelectOption(selectedIndex) {
  if (state.quiz.answered) return;
  state.quiz.answered = true;

  const q = state.quiz.questions[state.quiz.currentIndex];
  const isCorrect = selectedIndex === q.answerIndex;
  if (isCorrect) {
    state.quiz.score += 1;
  }

  state.quiz.answers.push({
    question: q,
    selectedIndex,
    isCorrect
  });

  // Visual + text/symbol feedback (never hue-only)
  const buttons = els["options-list"].querySelectorAll(".option-btn");
  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    const mark = btn.querySelector(".option-mark");
    if (idx === q.answerIndex) {
      btn.classList.add("is-correct");
      mark.textContent = "✓ Correct";
    } else if (idx === selectedIndex && !isCorrect) {
      btn.classList.add("is-wrong");
      mark.textContent = "✕ Yours";
    } else {
      btn.classList.add("is-dimmed");
    }
  });

  els["feedback-box"].className = `feedback-box ${isCorrect ? "is-correct" : "is-wrong"}`;
  els["feedback-status"].textContent = isCorrect
    ? "✓ Correct answer"
    : `✕ Incorrect — Option ${["A", "B", "C", "D"][q.answerIndex]} is right`;
  els["feedback-explanation"].textContent = q.explanation;

  // Update progress bar & sticky Next button
  const answeredCount = state.quiz.currentIndex + 1;
  const total = state.quiz.questions.length;
  const pct = Math.round((answeredCount / total) * 100);
  els["quiz-progress-fill"].style.width = `${pct}%`;
  els["quiz-progress-bar-wrap"].setAttribute("aria-valuenow", String(pct));
  els["sticky-score-live"].textContent = `Score: ${state.quiz.score}/${answeredCount}`;
  els["btn-next-question"].disabled = false;
}

function handleNextQuestion() {
  if (!state.quiz.answered) return;
  if (state.quiz.currentIndex + 1 < state.quiz.questions.length) {
    state.quiz.currentIndex += 1;
    renderCurrentQuestion();
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    renderQuizResults();
  }
}

function renderQuizResults() {
  const { score, questions, answers, isRetryMode } = state.quiz;
  const total = questions.length;
  const pct = total > 0 ? Math.round((score / total) * 100) : 0;

  // Persist progress for normal quizzes (skip inflating counts on retry-only subsets if desired, or record when >0)
  if (!isRetryMode && total > 0) {
    recordQuizProgress(state.currentSubjectId, state.currentTopic, score, total);
  }

  els["quiz-active-view"].classList.add("hidden");
  els["sticky-quiz-bar"].classList.add("hidden");
  els["app-main"].classList.remove("has-sticky-bar");
  els["quiz-results-view"].classList.remove("hidden");

  els["results-score-fraction"].textContent = `${score}/${total}`;
  els["results-score-percent"].textContent = `${pct}%`;

  els["results-score-circle"].className = "score-circle";
  if (pct >= 80) {
    els["results-score-circle"].classList.add("score-high");
    els["results-heading"].textContent = pct === 100 ? "Perfect score!" : "Strong mastery!";
    els["results-subtitle"].textContent = "Great grasp of these concepts. Try generating fresh questions for a new challenge.";
  } else if (pct >= 50) {
    els["results-heading"].textContent = "Solid progress";
    els["results-subtitle"].textContent = "Review the missed topics below and retry your wrong questions to lock them in.";
  } else {
    els["results-score-circle"].classList.add("score-low");
    els["results-heading"].textContent = "Good warm-up";
    els["results-subtitle"].textContent = "Read each explanation carefully below, then retry the questions you missed.";
  }

  // Group missed questions by topic
  const missed = answers.filter((a) => !a.isCorrect);
  els["btn-retry-wrong"].classList.toggle("hidden", missed.length === 0);

  if (missed.length > 0) {
    const topicCounts = new Map();
    missed.forEach(({ question }) => {
      const t = question.topic || state.currentTopic || SUBJECTS[state.currentSubjectId].name;
      topicCounts.set(t, (topicCounts.get(t) || 0) + 1);
    });

    els["wrong-topics-list"].innerHTML = "";
    topicCounts.forEach((cnt, topicName) => {
      const li = document.createElement("li");
      li.className = "wrong-topic-item";
      li.innerHTML = `
        <span>${escapeHtml(topicName)}</span>
        <span class="tabular-nums">${cnt} missed</span>
      `;
      els["wrong-topics-list"].appendChild(li);
    });
    els["wrong-topics-section"].classList.remove("hidden");

    // Render missed question review cards
    els["missed-review-list"].innerHTML = "";
    missed.forEach(({ question, selectedIndex }) => {
      const card = document.createElement("div");
      card.className = "missed-card";
      card.innerHTML = `
        <div class="meta-line">${escapeHtml(QUESTION_TYPE_LABELS[question.type] || "Conceptual")} &middot; ${escapeHtml(question.topic || state.currentTopic || "")}</div>
        <p class="missed-card-q">${escapeHtml(question.question)}</p>
        <p class="missed-card-ans yours">Your answer: ${escapeHtml(question.options[selectedIndex])}</p>
        <p class="missed-card-ans correct">Correct answer: ${escapeHtml(question.options[question.answerIndex])}</p>
        <p class="missed-card-exp">${escapeHtml(question.explanation)}</p>
      `;
      els["missed-review-list"].appendChild(card);
    });
    els["missed-review-section"].classList.remove("hidden");
  } else {
    els["wrong-topics-section"].classList.add("hidden");
    els["missed-review-section"].classList.add("hidden");
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function handleRetryWrongQuestions() {
  const wrongQuestions = state.quiz.answers
    .filter((a) => !a.isCorrect)
    .map((a) => shuffleQuestionOptions(a.question));

  if (wrongQuestions.length === 0) return;
  beginQuizSession(wrongQuestions, "Retry wrong questions", true);
}

/* ============================================================================
   12. GEMINI AI INTEGRATION (Browser REST API using localStorage API Key)
   ============================================================================ */
function showAlert(boxEl, message, type = "error", includeSettingsAction = false) {
  boxEl.className = `alert-box alert-${type}`;
  boxEl.innerHTML = "";
  const span = document.createElement("span");
  span.textContent = message;
  boxEl.appendChild(span);

  if (includeSettingsAction) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-secondary btn-compact";
    btn.textContent = "Open Settings";
    btn.addEventListener("click", openSettingsModal);
    boxEl.appendChild(btn);
  }
}

function clearAlert(boxEl) {
  boxEl.className = "alert-box hidden";
  boxEl.innerHTML = "";
}

/**
 * Strips any ```json ... ``` markdown fences and parses strict JSON.
 */
function parseStrictJsonFromModel(text) {
  if (typeof text !== "string" || !text.trim()) {
    throw new Error("Empty response from Gemini.");
  }
  let cleaned = text.trim();
  // Remove leading/trailing ```json or ``` fences if present
  cleaned = cleaned
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch (parseErr) {
    throw new Error(
      `Gemini returned invalid JSON (${parseErr.message || "could not parse response"}). Please try again.`
    );
  }
}

async function callGeminiJson(promptText, systemInstruction) {
  if (!state.isOnline) {
    throw new Error("You are currently offline. Reconnect to use Gemini AI features.");
  }
  const apiKey = getApiKey();
  if (!apiKey) {
    const err = new Error("Please paste your Gemini API key in Settings first.");
    err.missingKey = true;
    throw err;
  }

  const rawModel = getGeminiModel() || DEFAULT_GEMINI_MODEL;
  const model = rawModel.replace(/^models\//i, "").trim() || DEFAULT_GEMINI_MODEL;
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const fullPrompt = systemInstruction
    ? `${systemInstruction}\n\n${promptText}`
    : promptText;

  const payload = {
    contents: [{ parts: [{ text: fullPrompt }] }],
    generationConfig: { responseMimeType: "application/json" }
  };

  let response;
  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
  } catch (netErr) {
    throw new Error(`Network error calling Gemini API: ${netErr.message || "check your connection."}`);
  }

  if (!response.ok) {
    let apiErrorText = "";
    try {
      const rawErrText = await response.text();
      try {
        const errBody = JSON.parse(rawErrText);
        apiErrorText = errBody?.error?.message || rawErrText;
      } catch {
        apiErrorText = rawErrText;
      }
    } catch {
      apiErrorText = response.statusText || "Unknown error";
    }
    const detail = (apiErrorText || response.statusText || "Request failed").trim();

    if (response.status === 400 || response.status === 401 || response.status === 403 || response.status === 404) {
      const err = new Error(
        `Gemini API error (${response.status}): ${detail} — Check your API key or Model name in Settings.`
      );
      err.missingKey = true;
      throw err;
    }
    if (response.status === 429) {
      const err = new Error(
        `Gemini API rate limit (${response.status}): ${detail} — Wait a moment or try another Model name in Settings.`
      );
      err.missingKey = true;
      throw err;
    }
    throw new Error(`Gemini API error (${response.status}): ${detail}`);
  }

  const data = await response.json();
  if (data?.error?.message) {
    throw new Error(`Gemini API error: ${data.error.message}`);
  }

  const parts = data?.candidates?.[0]?.content?.parts || [];
  const answerPart = parts.find((p) => typeof p?.text === "string" && !p.thought) || parts[0];
  const rawText = answerPart?.text || "";
  if (!rawText.trim()) {
    const finishReason = data?.candidates?.[0]?.finishReason;
    const reasonText = finishReason ? ` (finish reason: ${finishReason})` : "";
    throw new Error(`Gemini returned an empty answer${reasonText}. Please try again.`);
  }
  return parseStrictJsonFromModel(rawText);
}

function setButtonLoading(btn, isLoading, loadingText) {
  if (isLoading) {
    btn.dataset.origHtml = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `<span class="spinner" aria-hidden="true"></span><span>${escapeHtml(loadingText)}</span>`;
  } else {
    if (btn.dataset.origHtml) {
      btn.innerHTML = btn.dataset.origHtml;
    }
    btn.disabled = !state.isOnline;
  }
}

/* --- AI Feature A: Check for New Topics --- */
async function handleCheckNewTopics() {
  const subj = SUBJECTS[state.currentSubjectId];
  if (!subj) return;

  clearAlert(els["topics-alert"]);
  const existing = getAllExistingTopicsForSubject(subj.id);
  const existingNames = existing.map((e) => `${e.unit} > ${e.topic}`);
  const existingSet = new Set(existing.map((e) => e.topic.trim().toLowerCase()));

  const systemInstruction =
    "You are a Computer Science curriculum expert. Return ONLY valid JSON with no markdown or prose outside the JSON array.";

  const prompt = `Subject: ${subj.name}
Current topic list:
${existingNames.map((n) => `- ${n}`).join("\n")}

Suggest up to 8 important NEW ${subj.name} topics that are NOT already covered in the list above (focus on high-value university exam and engineering interview topics).
Return ONLY a valid JSON array of objects matching this exact schema:
[
  { "unit": "Unit name (reuse an existing unit or create a clear new unit)", "topic": "Concise new topic name", "reason": "One short sentence explaining why this topic matters" }
]`;

  setButtonLoading(els["btn-check-new-topics"], true, "Checking...");
  try {
    const parsed = await callGeminiJson(prompt, systemInstruction);

    if (!Array.isArray(parsed)) {
      throw new Error("Invalid JSON format: expected a JSON array of topic suggestions.");
    }

    const validated = [];
    for (const item of parsed) {
      if (
        item &&
        typeof item === "object" &&
        typeof item.unit === "string" &&
        typeof item.topic === "string" &&
        typeof item.reason === "string" &&
        item.topic.trim()
      ) {
        const cleanTopic = item.topic.trim();
        if (!existingSet.has(cleanTopic.toLowerCase())) {
          existingSet.add(cleanTopic.toLowerCase());
          validated.push({
            unit: item.unit.trim() || "Added by me",
            topic: cleanTopic,
            reason: item.reason.trim()
          });
        }
      }
    }

    if (validated.length === 0) {
      showAlert(
        els["topics-alert"],
        "Gemini did not find any new topics missing from your current list.",
        "info"
      );
      els["suggested-topics-panel"].classList.add("hidden");
      return;
    }

    state.pendingSuggestions = validated.slice(0, 8);
    renderSuggestedTopicsPanel();
  } catch (err) {
    showAlert(els["topics-alert"], err.message || "Could not fetch topic suggestions.", "error", Boolean(err.missingKey));
  } finally {
    setButtonLoading(els["btn-check-new-topics"], false);
  }
}

function renderSuggestedTopicsPanel() {
  els["suggested-topics-list"].innerHTML = "";
  state.pendingSuggestions.forEach((item, idx) => {
    const label = document.createElement("label");
    label.className = "suggested-item";
    label.innerHTML = `
      <input type="checkbox" checked data-suggest-idx="${idx}" />
      <div>
        <div class="suggested-item-title">${escapeHtml(item.topic)}</div>
        <div class="suggested-item-meta">${escapeHtml(item.unit)} &middot; ${escapeHtml(item.reason)}</div>
      </div>
    `;
    els["suggested-topics-list"].appendChild(label);
  });
  els["suggested-topics-panel"].classList.remove("hidden");
}

function handleSaveSuggestedTopics() {
  const checkedBoxes = els["suggested-topics-list"].querySelectorAll("input[type='checkbox']:checked");
  const chosen = [];
  checkedBoxes.forEach((box) => {
    const idx = Number(box.dataset.suggestIdx);
    if (state.pendingSuggestions[idx]) {
      chosen.push(state.pendingSuggestions[idx]);
    }
  });

  if (chosen.length === 0) {
    showToast("Tick at least one topic to save.");
    return;
  }

  const saved = addCustomTopicsToStorage(state.currentSubjectId, chosen);
  els["suggested-topics-panel"].classList.add("hidden");
  state.pendingSuggestions = [];
  renderTopicsScreen();
  showToast(`Saved ${saved} ${saved === 1 ? "topic" : "topics"} under "Added by me"`);
}

/* --- AI Feature B: Generate Fresh Quiz Questions (Batched in groups of 10) --- */
function convertLatexMathExpression(expr) {
  let out = String(expr || "");

  // Fractions: \frac{a}{b} -> a/b (parenthesize compound numerator/denominator)
  out = out.replace(/\\frac\s*\{([^{}]+)\}\s*\{([^{}]+)\}/g, (_, num, den) => {
    const n = num.trim();
    const d = den.trim();
    const nFmt = /[+\-\s]/.test(n) ? `(${n})` : n;
    const dFmt = /[+\-\s*/]/.test(d) ? `(${d})` : d;
    return `${nFmt}/${dFmt}`;
  });

  // Square roots: \sqrt{x} -> sqrt(x)
  out = out.replace(/\\sqrt\s*\{([^{}]+)\}/g, (_, inner) => `sqrt(${inner.trim()})`);

  // Text/font wrappers: \text{...}, \mathrm{...}, \mathbf{...}, etc.
  out = out.replace(
    /\\(?:text|textrm|textbf|textit|texttt|mathrm|mathbf|mathit|mathtt|mathsf|mathcal|operatorname)\s*\{([^{}]*)\}/g,
    "$1"
  );

  // Remove \left and \right sizing directives
  out = out.replace(/\\(?:left|right)(?![a-zA-Z])/g, "");

  // Common LaTeX symbols and operators
  const symbolMap = [
    [/\\leq(?![a-zA-Z])|\\le(?![a-zA-Z])/g, "<="],
    [/\\geq(?![a-zA-Z])|\\ge(?![a-zA-Z])/g, ">="],
    [/\\neq(?![a-zA-Z])|\\ne(?![a-zA-Z])/g, "!="],
    [/\\approx(?![a-zA-Z])/g, "≈"],
    [/\\equiv(?![a-zA-Z])/g, "≡"],
    [/\\times(?![a-zA-Z])/g, "×"],
    [/\\cdot(?![a-zA-Z])/g, "·"],
    [/\\div(?![a-zA-Z])/g, "/"],
    [/\\pm(?![a-zA-Z])/g, "±"],
    [/\\rightarrow(?![a-zA-Z])|\\to(?![a-zA-Z])/g, "->"],
    [/\\leftarrow(?![a-zA-Z])/g, "<-"],
    [/\\Rightarrow(?![a-zA-Z])/g, "=>"],
    [/\\leftrightarrow(?![a-zA-Z])/g, "<->"],
    [/\\infty(?![a-zA-Z])/g, "infinity"],
    [/\\notin(?![a-zA-Z])/g, "not in"],
    [/\\in(?![a-zA-Z])/g, "in"],
    [/\\subseteq(?![a-zA-Z])/g, "⊆"],
    [/\\subset(?![a-zA-Z])/g, "⊂"],
    [/\\cup(?![a-zA-Z])/g, "∪"],
    [/\\cap(?![a-zA-Z])/g, "∩"],
    [/\\emptyset(?![a-zA-Z])/g, "empty set"],
    [/\\land(?![a-zA-Z])/g, "AND"],
    [/\\lor(?![a-zA-Z])/g, "OR"],
    [/\\lnot(?![a-zA-Z])|\\neg(?![a-zA-Z])/g, "NOT"],
    [/\\forall(?![a-zA-Z])/g, "for all"],
    [/\\exists(?![a-zA-Z])/g, "exists"],
    [/\\(log|ln|lg|min|max|sin|cos|tan|mod|bmod)(?![a-zA-Z])/g, "$1"],
    [/\\(Theta|Omega|Sigma|Delta|Lambda|Phi|Psi|Pi|alpha|beta|gamma|delta|epsilon|varepsilon|theta|lambda|mu|pi|sigma|tau|phi|omega)(?![a-zA-Z])/g, "$1"]
  ];
  for (const [pattern, replacement] of symbolMap) {
    out = out.replace(pattern, replacement);
  }

  // Simplify ^{...} and _{...}
  out = out.replace(/\^\{([^{}]+)\}/g, (_, exp) => {
    const t = exp.trim();
    return /^[a-zA-Z0-9]+$/.test(t) ? `^${t}` : `^(${t})`;
  });
  out = out.replace(/_\{([^{}]+)\}/g, (_, sub) => {
    const t = sub.trim();
    return /^[a-zA-Z0-9]+$/.test(t) ? `_${t}` : `_(${t})`;
  });

  // LaTeX spacing commands and escaped characters
  out = out.replace(/\\(?:quad|qquad|,|;|!|:|\s)/g, " ");
  out = out.replace(/\\([_%&{}#$])/g, "$1");

  return out.replace(/\s{2,}/g, " ").trim();
}

/**
 * Strips LaTeX dollar-sign math delimiters ($...$, $$...$$, \(...\), \[...\])
 * and converts math expressions into readable plain text.
 */
function cleanAiMathText(text) {
  if (typeof text !== "string" || !text) return "";
  let result = text;

  // Display math: $$...$$ and \[...\]
  result = result.replace(/\$\$([\s\S]+?)\$\$/g, (_, inner) => convertLatexMathExpression(inner));
  result = result.replace(/\\\[([\s\S]+?)\\\]/g, (_, inner) => convertLatexMathExpression(inner));

  // Inline math: \(...\)
  result = result.replace(/\\\(([\s\S]+?)\\\)/g, (_, inner) => convertLatexMathExpression(inner));

  // Inline math: $...$ (avoid matching currency like "$5 and $10")
  result = result.replace(/(?<!\\)\$([^$\n]+?)(?<!\\)\$/g, (match, inner) => {
    if (/^\s|\s$/.test(inner)) return match;
    if (/^\d+(?:\.\d+)?\s+[a-zA-Z]/.test(inner)) return match;
    return convertLatexMathExpression(inner);
  });

  // Unescape any remaining \$
  result = result.replace(/\\\$/g, "$");

  return result.trim();
}

function validateGeneratedQuestions(rawData, fallbackTopic, maxItems) {
  if (!Array.isArray(rawData) || rawData.length === 0) {
    throw new Error("Invalid JSON from Gemini: expected a non-empty array of questions.");
  }

  const allowedTypes = new Set(["conceptual", "code", "diagram", "scenario", "why", "wrong-statement"]);
  const valid = [];

  for (const item of rawData) {
    if (!item || typeof item !== "object") continue;
    const question = typeof item.question === "string" ? cleanAiMathText(item.question) : "";
    const explanation = typeof item.explanation === "string" ? cleanAiMathText(item.explanation) : "";
    const options = Array.isArray(item.options)
      ? item.options.map((o) => (typeof o === "string" ? cleanAiMathText(o) : "")).filter(Boolean)
      : [];
    const answerIndex = Number.isInteger(item.answerIndex) ? item.answerIndex : -1;

    if (!question || !explanation || options.length !== 4 || answerIndex < 0 || answerIndex > 3) {
      continue;
    }

    const rawType = typeof item.type === "string" ? item.type.trim().toLowerCase() : "conceptual";
    const type = allowedTypes.has(rawType) ? rawType : "conceptual";

    valid.push({
      id: `ai-${Date.now()}-${Math.random().toString(36).slice(2, 6)}-${valid.length}`,
      topic: typeof item.topic === "string" && item.topic.trim() ? item.topic.trim() : fallbackTopic,
      type,
      question,
      code: typeof item.code === "string" && item.code.trim() ? item.code : null,
      diagram: typeof item.diagram === "string" && item.diagram.trim() ? item.diagram : null,
      options,
      answerIndex,
      explanation
    });
  }

  if (valid.length === 0) {
    throw new Error(
      "Gemini returned JSON, but none of the questions matched the required {question, type, code, diagram, options[4], answerIndex, explanation} format."
    );
  }
  return maxItems ? valid.slice(0, maxItems) : valid;
}

/**
 * Generates `neededCount` unique questions in batches of up to 10 (AI_BATCH_SIZE)
 * so every Gemini JSON response stays compact, valid, and free of duplicates.
 */
async function generateQuestionsInBatches({
  subject,
  focusTopic,
  neededCount,
  existingQuestions = [],
  onProgress
}) {
  const systemInstruction =
    "You are an expert Computer Science professor creating rigorous, non-trivial multiple-choice questions that test understanding rather than memorisation. Return ONLY valid JSON.";

  const seenKeys = new Set();
  const avoidStems = [];
  existingQuestions.forEach((q) => {
    seenKeys.add(normalizeQuestionKey(q));
    if (q?.question) avoidStems.push(q.question.slice(0, 120));
  });

  const collected = [];
  const totalBatches = Math.ceil(neededCount / AI_BATCH_SIZE);
  // Allow at most 1 extra fill-in batch if duplicates reduced an earlier batch
  const maxAttempts = totalBatches + 1;

  for (let attempt = 1; attempt <= maxAttempts && collected.length < neededCount; attempt++) {
    const remaining = neededCount - collected.length;
    const batchSize = Math.min(AI_BATCH_SIZE, remaining);
    const displayBatchNum = Math.min(attempt, totalBatches);

    if (typeof onProgress === "function") {
      onProgress({
        collected: collected.length,
        total: neededCount,
        batchNum: displayBatchNum,
        totalBatches
      });
    }

    const diagramHint =
      batchSize >= 4
        ? 'at least 1–2 questions with a clean, compact, self-contained inline <svg viewBox="0 0 480 170" xmlns="http://www.w3.org/2000/svg">...</svg> diagram (e.g. ER diagram, tree, linked list, process states, memory layout, or join diagram) placed in "diagram"'
        : 'include an inline <svg viewBox="0 0 480 170" xmlns="http://www.w3.org/2000/svg">...</svg> diagram in "diagram" when helpful';

    // Cap the avoid-list to the most recent 60 stems so prompt stays compact
    const recentAvoid = avoidStems.slice(-60);
    const avoidBlock =
      recentAvoid.length > 0
        ? `\nIMPORTANT — Do NOT repeat or closely rephrase any of these already-included questions:\n${recentAvoid
            .map((s, i) => `${i + 1}. ${s}`)
            .join("\n")}\n`
        : "";

    const prompt = `Create EXACTLY ${batchSize} fresh, distinct multiple-choice questions for:
Subject: ${subject.name}
Topic: ${focusTopic}
${avoidBlock}
Requirements:
- Mix these question types across the ${batchSize} questions:
  1. "conceptual" (deep understanding)
  2. "code" (program snippet asking for output, bug, or trace — put the snippet in "code")
  3. "diagram" (${diagramHint})
  4. "scenario" (real-world engineering scenario)
  5. "why" (design rationale)
  6. "wrong-statement" ("Find the WRONG statement...")
- Every question MUST be unique with exactly 1 correct answer, 3 plausible distractors, and a concise explanation.
- Do not use LaTeX or dollar signs; write maths in plain text.
- Return ONLY a valid JSON array of ${batchSize} items matching:
{
  "question": "string",
  "type": "conceptual | code | diagram | scenario | why | wrong-statement",
  "code": "string or null",
  "diagram": "inline <svg> string or null",
  "options": ["opt A", "opt B", "opt C", "opt D"],
  "answerIndex": 0,
  "explanation": "string"
}`;

    const parsed = await callGeminiJson(prompt, systemInstruction);
    const validated = validateGeneratedQuestions(parsed, focusTopic, batchSize);
    const uniqueNew = dedupeQuestions(validated, seenKeys);

    uniqueNew.forEach((q) => {
      collected.push(q);
      avoidStems.push(q.question.slice(0, 120));
    });
  }

  return collected.slice(0, neededCount);
}

async function handleGenerateFreshQuestions(triggerBtn) {
  const subj = SUBJECTS[state.currentSubjectId];
  if (!subj || state.isGeneratingQuiz) return;

  clearAlert(els["quiz-alert"]);
  const requestedCount = getRequestedQuestionCount();
  const focusTopic = state.currentTopic || `${subj.name} (mixed core topics)`;
  const totalBatches = Math.ceil(requestedCount / AI_BATCH_SIZE);

  const wasShowingResults = !els["quiz-results-view"].classList.contains("hidden");
  state.isGeneratingQuiz = true;
  setButtonLoading(triggerBtn, true, `Generating (0/${requestedCount})...`);

  if (requestedCount > AI_BATCH_SIZE) {
    showQuizLoading(
      `Generating ${requestedCount} fresh questions...`,
      `Requesting in ${totalBatches} batches of up to ${AI_BATCH_SIZE} to keep JSON reliable`
    );
  }

  try {
    const generated = await generateQuestionsInBatches({
      subject: subj,
      focusTopic,
      neededCount: requestedCount,
      existingQuestions: [],
      onProgress: ({ collected, total, batchNum, totalBatches: tb }) => {
        const label = tb > 1 ? `Batch ${batchNum}/${tb} (${collected}/${total})` : `Generating...`;
        triggerBtn.innerHTML = `<span class="spinner" aria-hidden="true"></span><span>${escapeHtml(label)}</span>`;
        if (requestedCount > AI_BATCH_SIZE) {
          els["quiz-loading-detail"].textContent = `Batch ${batchNum} of ${tb} · ${collected} of ${total} unique questions ready`;
        }
      }
    });

    if (generated.length === 0) {
      throw new Error("Could not generate valid questions from Gemini. Please try again.");
    }

    const shuffled = generated.map((q) => shuffleQuestionOptions(q));
    beginQuizSession(shuffled, `Gemini AI (${getGeminiModel()})`, false);
    showToast(`Generated ${shuffled.length} fresh questions!`);

    if (shuffled.length < requestedCount) {
      showAlert(
        els["quiz-alert"],
        `Generated ${shuffled.length} unique questions out of ${requestedCount} requested.`,
        "info"
      );
    }
  } catch (err) {
    hideQuizLoading();
    if (wasShowingResults) {
      els["quiz-results-view"].classList.remove("hidden");
    } else if (state.quiz.questions.length > 0) {
      els["quiz-active-view"].classList.remove("hidden");
      els["sticky-quiz-bar"].classList.remove("hidden");
      els["app-main"].classList.add("has-sticky-bar");
    }
    showAlert(
      els["quiz-alert"],
      err.message || "Failed to generate questions. Please try again.",
      "error",
      Boolean(err.missingKey)
    );
  } finally {
    state.isGeneratingQuiz = false;
    setButtonLoading(triggerBtn, false);
  }
}

/* ============================================================================
   13. SETTINGS MODAL, EXPORT / IMPORT PROGRESS & SAFE RESET
   ============================================================================ */
function openSettingsModal() {
  const key = getApiKey();
  els["input-api-key"].value = key;
  els["input-api-key"].type = "password";
  els["btn-toggle-key-vis"].textContent = "Show";
  els["input-gemini-model"].value = getGeminiModel();
  updateApiKeyStatusText();

  // Reset inline confirmation state
  els["btn-reset-progress"].classList.remove("hidden");
  els["btn-confirm-reset"].classList.add("hidden");
  els["btn-cancel-reset"].classList.add("hidden");

  els["modal-settings"].classList.remove("hidden");
}

function closeSettingsModal() {
  els["modal-settings"].classList.add("hidden");
}

function updateApiKeyStatusText() {
  const key = getApiKey();
  const model = getGeminiModel();
  if (key) {
    const masked = key.length > 8 ? `${key.slice(0, 4)}...${key.slice(-4)}` : "Saved";
    els["api-key-status"].textContent = `Key stored locally (${masked}) · Model: ${model}`;
  } else {
    els["api-key-status"].textContent = `No API key saved yet (Model: ${model}). Built-in quizzes work completely offline.`;
  }
}

function handleSaveSettings() {
  const key = els["input-api-key"].value.trim();
  const model = els["input-gemini-model"].value.trim() || DEFAULT_GEMINI_MODEL;
  els["input-gemini-model"].value = model;
  if (key) {
    localStorage.setItem(STORAGE_KEYS.API_KEY, key);
  } else {
    localStorage.removeItem(STORAGE_KEYS.API_KEY);
  }
  localStorage.setItem(STORAGE_KEYS.MODEL, model);
  updateApiKeyStatusText();
  if (state.screen === "topics") updateQuestionCountUI();
  showToast("Settings saved locally");
}

function handleClearApiKey() {
  localStorage.removeItem(STORAGE_KEYS.API_KEY);
  els["input-api-key"].value = "";
  updateApiKeyStatusText();
  if (state.screen === "topics") updateQuestionCountUI();
  showToast("API key removed");
}

function handleExportProgress() {
  const backup = {
    app: "CS Quiz Practice",
    version: 1,
    exportedAt: new Date().toISOString(),
    progress: getProgressStore(),
    addedTopics: getAddedTopicsStore()
  };
  const dateStr = new Date().toISOString().slice(0, 10);
  downloadJsonFile(`cs-quiz-progress-${dateStr}.json`, backup);
  showToast("Progress exported as JSON");
}

function handleImportProgressFile(event) {
  const file = event.target.files?.[0];
  event.target.value = "";
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || ""));
      if (!parsed || typeof parsed !== "object" || (!parsed.progress && !parsed.addedTopics)) {
        throw new Error("This file is not a valid CS Quiz Practice progress backup.");
      }

      if (parsed.progress && parsed.progress.subjects && parsed.progress.topics) {
        saveProgressStore(parsed.progress);
      }
      if (parsed.addedTopics && typeof parsed.addedTopics === "object") {
        saveAddedTopicsStore(parsed.addedTopics);
      }

      if (state.screen === "subjects") renderSubjectsScreen();
      if (state.screen === "topics") renderTopicsScreen();
      showToast("Progress imported successfully!");
      closeSettingsModal();
    } catch (err) {
      showToast(err.message || "Could not import JSON file.");
    }
  };
  reader.readAsText(file);
}

/* ============================================================================
   14. OFFLINE HANDLING & PWA INSTALLABILITY
   ============================================================================ */
function updateOnlineUI() {
  state.isOnline = navigator.onLine;
  els["offline-badge"].classList.toggle("hidden", state.isOnline);

  document.querySelectorAll('[data-ai-btn="true"]').forEach((btn) => {
    btn.disabled = !state.isOnline;
    if (!state.isOnline) {
      btn.setAttribute("title", "AI features require an internet connection");
    } else {
      btn.removeAttribute("title");
    }
  });
  if (state.screen === "topics" && state.currentSubjectId) {
    updateQuestionCountUI();
  }
}

function setupPwaInstall() {
  // Detect already-installed standalone display mode
  state.isInstalledStandalone =
    window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;

  // Detect iOS Safari (no beforeinstallprompt support)
  const ua = window.navigator.userAgent.toLowerCase();
  state.isIOS = /iphone|ipad|ipod/.test(ua);

  const refreshInstallButton = () => {
    if (state.isInstalledStandalone) {
      els["btn-install-pwa"].classList.add("hidden");
      return;
    }
    if (state.deferredInstallPrompt || state.isIOS) {
      els["btn-install-pwa"].classList.remove("hidden");
    } else {
      els["btn-install-pwa"].classList.add("hidden");
    }
  };

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    state.deferredInstallPrompt = e;
    refreshInstallButton();
  });

  window.addEventListener("appinstalled", () => {
    state.isInstalledStandalone = true;
    state.deferredInstallPrompt = null;
    refreshInstallButton();
    showToast("CS Quiz Practice installed!");
  });

  els["btn-install-pwa"].addEventListener("click", async () => {
    if (state.deferredInstallPrompt) {
      state.deferredInstallPrompt.prompt();
      const { outcome } = await state.deferredInstallPrompt.userChoice;
      if (outcome === "accepted") {
        state.deferredInstallPrompt = null;
        refreshInstallButton();
      }
    } else if (state.isIOS) {
      els["modal-ios-install"].classList.remove("hidden");
    }
  });

  refreshInstallButton();

  // Register Service Worker with relative path for GitHub Pages subfolder support
  if ("serviceWorker" in navigator) {
    const hadController = Boolean(navigator.serviceWorker.controller);
    let refreshedForSwUpdate = false;

    // If an older cached service worker is replaced by a fresh version, reload once so
    // stale cached HTML/CSS/JS cannot stay mixed in memory.
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (hadController && !refreshedForSwUpdate) {
        refreshedForSwUpdate = true;
        window.location.reload();
      }
    });

    const registerSw = () => {
      navigator.serviceWorker.register("./service-worker.js").catch((err) => {
        console.warn("Service worker registration skipped:", err);
      });
    };

    if (document.readyState === "complete") {
      registerSw();
    } else {
      window.addEventListener("load", registerSw);
    }
  }
}

/* ============================================================================
   15. EVENT WIRING & INITIALIZATION
   ============================================================================ */
function bindEvents() {
  // Header navigation
  els["btn-home-brand"].addEventListener("click", () => {
    renderSubjectsScreen();
    showScreen("subjects");
  });
  els["btn-open-settings"].addEventListener("click", openSettingsModal);

  // Topics screen controls
  els["btn-back-to-subjects"].addEventListener("click", () => {
    renderSubjectsScreen();
    showScreen("subjects");
  });
  els["btn-start-subject-quiz"].addEventListener("click", () => {
    if (state.currentSubjectId) {
      startQuizForTopic(state.currentSubjectId, null, null);
    }
  });

  // Question count selector (10, 20, 30, 50, Custom)
  els["question-count-group"].addEventListener("click", (e) => {
    const btn = e.target.closest(".count-option-btn");
    if (!btn) return;
    const val = btn.dataset.count;
    if (val === "custom") {
      state.countMode = "custom";
      updateQuestionCountUI();
      els["custom-count-input"].focus();
      els["custom-count-input"].select();
    } else {
      state.countMode = "preset";
      state.selectedQuestionCount = Number(val) || DEFAULT_QUESTION_COUNT;
      updateQuestionCountUI();
    }
  });
  els["custom-count-input"].addEventListener("input", () => {
    state.countMode = "custom";
    updateQuestionCountUI();
  });

  els["topic-search-input"].addEventListener("input", renderUnitsAccordion);
  els["btn-toggle-all-units"].addEventListener("click", () => {
    state.unitsExpanded = !state.unitsExpanded;
    renderUnitsAccordion();
  });
  els["btn-check-new-topics"].addEventListener("click", handleCheckNewTopics);
  els["btn-download-topics"].addEventListener("click", handleDownloadMergedTopics);
  els["btn-dismiss-suggestions"].addEventListener("click", () => {
    els["suggested-topics-panel"].classList.add("hidden");
  });
  els["btn-save-suggested"].addEventListener("click", handleSaveSuggestedTopics);

  // Add Custom Topic form
  els["form-custom-topic"].addEventListener("submit", (e) => {
    e.preventDefault();
    const topicVal = els["custom-topic-input"].value.trim();
    const unitVal = els["custom-unit-input"].value.trim() || "Added by me";
    if (!topicVal) {
      showToast("Enter a topic name first.");
      els["custom-topic-input"].focus();
      return;
    }
    const added = addCustomTopicsToStorage(state.currentSubjectId, [{ unit: unitVal, topic: topicVal }]);
    if (added === 0) {
      showToast("That topic is already in your list.");
      return;
    }
    els["custom-topic-input"].value = "";
    renderTopicsScreen();
    showToast(`Added "${topicVal}" under "Added by me"`);
  });

  // Quiz screen controls
  els["btn-back-to-topics"].addEventListener("click", () => {
    renderTopicsScreen();
    showScreen("topics");
  });
  els["btn-generate-questions"].addEventListener("click", () =>
    handleGenerateFreshQuestions(els["btn-generate-questions"])
  );
  els["btn-next-question"].addEventListener("click", handleNextQuestion);

  // Results screen controls
  els["btn-retry-wrong"].addEventListener("click", handleRetryWrongQuestions);
  els["btn-results-generate"].addEventListener("click", () =>
    handleGenerateFreshQuestions(els["btn-results-generate"])
  );
  els["btn-retake-quiz"].addEventListener("click", () => {
    const reshuffled = shuffleArray(state.quiz.questions).map((q) => shuffleQuestionOptions(q));
    beginQuizSession(reshuffled, state.quiz.source, false);
  });
  els["btn-results-topics"].addEventListener("click", () => {
    renderTopicsScreen();
    showScreen("topics");
  });

  // Settings modal
  els["btn-close-settings"].addEventListener("click", closeSettingsModal);
  els["modal-settings"].addEventListener("click", (e) => {
    if (e.target === els["modal-settings"]) closeSettingsModal();
  });
  els["btn-toggle-key-vis"].addEventListener("click", () => {
    const isHidden = els["input-api-key"].type === "password";
    els["input-api-key"].type = isHidden ? "text" : "password";
    els["btn-toggle-key-vis"].textContent = isHidden ? "Hide" : "Show";
  });
  els["btn-save-api-key"].addEventListener("click", handleSaveSettings);
  els["btn-clear-api-key"].addEventListener("click", handleClearApiKey);
  els["btn-export-progress"].addEventListener("click", handleExportProgress);
  els["btn-import-progress"].addEventListener("click", () => els["input-import-file"].click());
  els["input-import-file"].addEventListener("change", handleImportProgressFile);

  // Two-step inline reset confirmation (no window.confirm)
  els["btn-reset-progress"].addEventListener("click", () => {
    els["btn-reset-progress"].classList.add("hidden");
    els["btn-confirm-reset"].classList.remove("hidden");
    els["btn-cancel-reset"].classList.remove("hidden");
  });
  els["btn-cancel-reset"].addEventListener("click", () => {
    els["btn-reset-progress"].classList.remove("hidden");
    els["btn-confirm-reset"].classList.add("hidden");
    els["btn-cancel-reset"].classList.add("hidden");
  });
  els["btn-confirm-reset"].addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEYS.PROGRESS);
    localStorage.removeItem(STORAGE_KEYS.ADDED_TOPICS);
    if (state.screen === "subjects") renderSubjectsScreen();
    if (state.screen === "topics") renderTopicsScreen();
    showToast("Saved progress and custom topics cleared");
    closeSettingsModal();
  });

  // iOS install guide modal
  els["btn-close-ios-modal"].addEventListener("click", () => {
    els["modal-ios-install"].classList.add("hidden");
  });
  els["modal-ios-install"].addEventListener("click", (e) => {
    if (e.target === els["modal-ios-install"]) {
      els["modal-ios-install"].classList.add("hidden");
    }
  });

  // Close open modals on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeSettingsModal();
      els["modal-ios-install"].classList.add("hidden");
    }
  });

  // Connectivity listeners
  window.addEventListener("online", () => {
    updateOnlineUI();
    showToast("Back online — Gemini AI features enabled");
  });
  window.addEventListener("offline", () => {
    updateOnlineUI();
    showToast("You are offline — cached quizzes remain available");
  });
}

async function initApp() {
  cacheDom();
  bindEvents();
  updateOnlineUI();
  setupPwaInstall();

  await loadTopicsCatalog();
  renderSubjectsScreen();
  showScreen("subjects");
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
