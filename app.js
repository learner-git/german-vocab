/* German Vocabulary Trainer — quiz logic */

(function () {
  "use strict";

  // ---------- Combined vocabulary (base set + optional A2/B1 extensions) ----------
  const ALL_VOCAB = [
    ...(typeof VOCAB_DATA !== "undefined" ? VOCAB_DATA : []),
    ...(typeof VOCAB_A2_EXTRA !== "undefined" ? VOCAB_A2_EXTRA : []),
    ...(typeof VOCAB_B1_EXTRA !== "undefined" ? VOCAB_B1_EXTRA : []),
    ...(typeof VOCAB_BUSINESS !== "undefined" ? VOCAB_BUSINESS : []),
  ];

  // ---------- State ----------
  let pool = [];          // filtered vocab pool for this run
  let questions = [];     // the actual question set for this run
  let current = 0;
  let score = 0;
  let mode = null;
  let answered = false;
  let reviewLog = [];
  let currentSentence = null;  // for sentence translation mode

  // Topic knowledge-check quiz state (Grammar / Verbs sections)
  let topicQuizQuestions = [];
  let topicQuizCurrent = 0;
  let topicQuizScore = 0;
  let topicQuizReview = [];
  let topicQuizContext = null; // { screenName: "grammar"|"verbs"|"trennbare", topic }
  const TOPIC_QUIZ_SAMPLE_SIZE = 15; // how many questions to draw per attempt from a topic's full quiz bank

  // ---------- Resume-on-refresh ----------
  // Tracks which screen is live and persists just enough state to rebuild it after
  // a hard reload, so refreshing doesn't dump the learner back on the setup screen.
  const APP_STATE_KEY = "deAppState_v1";
  let currentScreenName = "setup";

  function saveAppState(extra) {
    try {
      localStorage.setItem(APP_STATE_KEY, JSON.stringify({ screen: currentScreenName, ...extra }));
    } catch (e) { /* ignore (private browsing / storage full) */ }
  }

  function findTopicById(id, screenName) {
    if (screenName === "trennbare") return { id: "trennbare-verben", title: "Trennbare Verben — Separable Verbs" };
    if (screenName === "verbs") {
      const topics = typeof VERB_TOPICS !== "undefined" ? VERB_TOPICS : [];
      return topics.find((t) => t.id === id) || null;
    }
    if (screenName === "grammar") {
      const levels = typeof GRAMMAR_LEVELS !== "undefined" ? GRAMMAR_LEVELS : [];
      for (const level of levels) {
        const t = (level.topics || []).find((t) => t.id === id);
        if (t) return t;
      }
    }
    return null;
  }

  // ---------- Spaced repetition (Leitner system, persisted) ----------
  // Each word has a "box" (0 = new, 1-5 = increasing familiarity) and a
  // dueAt timestamp. A correct answer promotes the word to the next box and
  // pushes dueAt out further; a wrong answer drops it back to box 0 (due
  // again immediately). Quiz selection prefers due words, topping up with
  // the soonest-to-become-due ones if there aren't enough.
  const PROGRESS_KEY = "germanVocabProgressV2";
  const LEITNER_INTERVALS_MS = [
    0,                  // box 0 (new / failed) -> available immediately
    1 * 86400000,       // box 1 -> 1 day
    3 * 86400000,       // box 2 -> 3 days
    7 * 86400000,       // box 3 -> 7 days
    14 * 86400000,      // box 4 -> 14 days
    30 * 86400000,      // box 5 (mastered) -> 30 days
  ];
  let progress = loadProgress();

  function loadProgress() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) { /* storage unavailable, fall through */ }
    return { words: {} };
  }

  function saveProgress() {
    try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress)); } catch (e) { /* ignore */ }
  }

  function wordKey(word) { return word.german; }

  function wordBox(word) {
    const entry = progress.words[wordKey(word)];
    return entry ? entry.box : 0;
  }

  function isDue(word) {
    const entry = progress.words[wordKey(word)];
    return !entry || entry.dueAt <= Date.now();
  }

  function masteryLabel(box) {
    if (box <= 0) return "New";
    if (box <= 2) return "Learning";
    if (box <= 4) return "Familiar";
    return "Mastered";
  }

  function recordAnswer(wordOrCorrect, correct) {
    // Handle both sentence mode (single boolean) and word mode (word + bool)
    if (typeof wordOrCorrect === "boolean") {
      // Sentence mode: just record the answer
      correct = wordOrCorrect;
      score = (score || 0) + (correct ? 1 : 0);
      return;
    }
    
    // Word mode: original logic
    const word = wordOrCorrect;
    const key = wordKey(word);
    const entry = progress.words[key] || { box: 0, totalSeen: 0, totalCorrect: 0 };
    entry.box = correct ? Math.min((entry.box || 0) + 1, 5) : 0;
    entry.dueAt = Date.now() + LEITNER_INTERVALS_MS[entry.box];
    entry.lastSeen = Date.now();
    entry.totalSeen = (entry.totalSeen || 0) + 1;
    entry.totalCorrect = (entry.totalCorrect || 0) + (correct ? 1 : 0);
    progress.words[key] = entry;
    saveProgress();
    recordDailyActivity();
  }

  // Prefers words that are due; tops up with the soonest-to-become-due words
  // only if the due pool can't fill the requested count.
  function pickQuestions(basePool, count) {
    const fresh = shuffle(basePool.filter(isDue));
    const cooling = basePool.filter((w) => !isDue(w));
    cooling.sort((a, b) => progress.words[wordKey(a)].dueAt - progress.words[wordKey(b)].dueAt);

    const selected = fresh.slice(0, count);
    if (selected.length < count) {
      selected.push(...cooling.slice(0, count - selected.length));
    }
    return shuffle(selected);
  }

  // ---------- Streak + daily goal (persisted) ----------
  const STREAK_KEY = "germanVocabStreakV1";
  let streak = loadStreak();

  function loadStreak() {
    try {
      const raw = localStorage.getItem(STREAK_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) { /* ignore */ }
    return { lastActiveDate: null, streak: 0, dailyGoalCount: 0, dailyGoalTarget: 15 };
  }

  function saveStreak() {
    try { localStorage.setItem(STREAK_KEY, JSON.stringify(streak)); } catch (e) { /* ignore */ }
  }

  function todayStr() { return new Date().toISOString().slice(0, 10); }

  function recordDailyActivity() {
    const today = todayStr();
    if (streak.lastActiveDate !== today) {
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      streak.streak = streak.lastActiveDate === yesterday ? streak.streak + 1 : 1;
      streak.lastActiveDate = today;
      streak.dailyGoalCount = 0;
    }
    streak.dailyGoalCount++;
    saveStreak();
    renderStreakWidgets();
  }

  function renderStreakWidgets() {
    const metGoal = streak.dailyGoalCount >= streak.dailyGoalTarget;
    const setupEl = document.getElementById("streak-summary");
    if (setupEl) {
      setupEl.textContent = streak.streak > 0 || streak.dailyGoalCount > 0
        ? `🔥 ${streak.streak}-day streak · ${streak.dailyGoalCount}/${streak.dailyGoalTarget} today${metGoal ? " — goal reached!" : ""}`
        : "Start your first streak today!";
    }
    const quizEl = document.getElementById("streak-chip");
    if (quizEl) quizEl.textContent = `🔥 ${streak.streak}`;
  }

  // ---------- Article color-coding helpers ----------
  function colorizeGermanString(s) {
    const text = s || "";
    const m = text.match(/^(der|die|das)\s+(.*)$/);
    if (!m) return escapeHtml(text);
    const article = m[1];
    const rest = m[2];
    const cls = article === "der" ? "art-der" : article === "die" ? "art-die" : "art-das";
    return `<span class="article-tag ${cls}">${article}</span> ${escapeHtml(rest)}`;
  }

  // Shows the headword's own article next to an example sentence that uses an
  // (AKK)/(DAT) case tag, so learners see the gender right where the case shows up.
  function articleHint(word, deText) {
    if (word.wordType !== "noun" || !word.article || !/\((AKK|DAT)\)/.test(deText || "")) return "";
    return ` <span class="article-hint">[ ${escapeHtml(word.german)} ]</span>`;
  }

  // Perfekt (conversational past) + Futur I (future) line for verb entries.
  // Perfekt needs per-verb data (auxiliary + irregular Partizip II); Futur I is
  // always "werden" + the bare infinitive, so it needs no stored data at all.
  function verbTenseHtml(word) {
    if (word.wordType !== "verb" || !word.tense || !word.tense.partizip) return "";
    const isReflexive = /^sich\s/.test(word.german);
    const bareInfinitive = isReflexive ? word.german.replace(/^sich\s/, "") : word.german;
    const auxWord = word.tense.auxiliary === "sein" ? "ist" : "hat";
    const perfekt = isReflexive ? `${auxWord} sich ${word.tense.partizip}` : `${auxWord} ${word.tense.partizip}`;
    const futur = isReflexive ? `wird sich ${bareInfinitive}` : `wird ${bareInfinitive}`;
    return `<div class="related-line tense-line">Perfekt: <strong>${escapeHtml(perfekt)}</strong> · Futur I: <strong>${escapeHtml(futur)}</strong></div>`;
  }

  // ---------- DOM ----------
  const screens = {
    setup: document.getElementById("screen-setup"),
    quiz: document.getElementById("screen-quiz"),
    learn: document.getElementById("screen-learn"),
    trennbare: document.getElementById("screen-trennbare"),
    verbs: document.getElementById("screen-verbs"),
    grammar: document.getElementById("screen-grammar"),
    dashboard: document.getElementById("screen-dashboard"),
    results: document.getElementById("screen-results"),
    topicQuiz: document.getElementById("screen-topic-quiz"),
    topicQuizResults: document.getElementById("screen-topic-quiz-results"),
    exams: document.getElementById("screen-exams"),
    examRun: document.getElementById("screen-exam-run"),
    examResults: document.getElementById("screen-exam-results"),
    speaking: document.getElementById("screen-speaking"),
    speakingRun: document.getElementById("screen-speaking-run"),
    speakingResults: document.getElementById("screen-speaking-results"),
    reading: document.getElementById("screen-reading"),
    readingRun: document.getElementById("screen-reading-run"),
    readingResults: document.getElementById("screen-reading-results"),
    prepositions: document.getElementById("screen-prepositions"),
    prepositionsRun: document.getElementById("screen-prepositions-run"),
    prepositionsResults: document.getElementById("screen-prepositions-results"),
  };

  const modeGrid = document.getElementById("mode-grid");
  const levelSelect = document.getElementById("level-select");
  const countSelect = document.getElementById("count-select");
  const dailyGoalInput = document.getElementById("daily-goal-input");

  const questionCounter = document.getElementById("question-counter");
  const scoreChip = document.getElementById("score-chip");
  const progressFill = document.getElementById("progress-fill");
  const levelTag = document.getElementById("level-tag");
  const promptSub = document.getElementById("prompt-sub");
  const promptWord = document.getElementById("prompt-word");
  const answerArea = document.getElementById("answer-area");
  const submitBtn = document.getElementById("submit-btn");
  const feedback = document.getElementById("feedback");
  const nextBtn = document.getElementById("next-btn");

  const resultsScore = document.getElementById("results-score");
  const resultsSub = document.getElementById("results-sub");
  const reviewList = document.getElementById("review-list");
  const restartBtn = document.getElementById("restart-btn");
  const retryBtn = document.getElementById("retry-btn");

  // ---------- Data check ----------
  if (ALL_VOCAB.length === 0) {
    modeGrid.innerHTML = `<p class="hint">Vocabulary failed to load — please refresh the page.</p>`;
  }

  dailyGoalInput.value = streak.dailyGoalTarget;
  dailyGoalInput.addEventListener("change", () => {
    const val = parseInt(dailyGoalInput.value, 10);
    if (val > 0) {
      streak.dailyGoalTarget = val;
      saveStreak();
      renderStreakWidgets();
    }
  });
  renderStreakWidgets();

  // ---------- Setup screen interactions ----------
  // Picking a mode starts the quiz immediately, using whatever Level/Options are
  // already set above it — no separate "Start Quiz" step.
  modeGrid.addEventListener("click", (e) => {
    const btn = e.target.closest(".mode-btn");
    if (!btn) return;
    [...modeGrid.children].forEach((c) => c.classList.remove("selected"));
    btn.classList.add("selected");
    mode = btn.dataset.mode;
    startQuiz();
  });

  restartBtn.addEventListener("click", () => { showScreen("setup"); saveAppState({}); });
  retryBtn.addEventListener("click", startQuiz);

  // Every "back to menu" control, top or bottom, across every screen.
  ["quiz-back-btn", "learn-back-btn", "learn-back-top-btn", "dashboard-back-btn",
   "dashboard-back-top-btn", "results-back-top-btn", "grammar-back-btn", "grammar-back-top-btn",
   "verbs-back-btn", "verbs-back-top-btn"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", () => { showScreen("setup"); saveAppState({}); });
  });

  // Trennbare Verben lives inside the Verbs section, so its back controls return there.
  ["trennbare-back-btn", "trennbare-back-top-btn"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", () => { showScreen("verbs"); renderVerbsTopics(); saveAppState({}); });
  });

  const learnBtn = document.getElementById("learn-btn");
  const learnShuffleBtn = document.getElementById("learn-shuffle-btn");
  learnBtn.addEventListener("click", () => { showScreen("learn"); renderLearnList(); saveAppState({}); });
  learnShuffleBtn.addEventListener("click", renderLearnList);

  const dashboardBtn = document.getElementById("dashboard-btn");
  dashboardBtn.addEventListener("click", () => { showScreen("dashboard"); renderDashboard(); saveAppState({}); });

  const streakCard = document.getElementById("streak-card");
  streakCard.addEventListener("click", () => { showScreen("dashboard"); renderDashboard(); saveAppState({}); });

  const grammarBtn = document.getElementById("grammar-btn");
  grammarBtn.addEventListener("click", () => { showScreen("grammar"); renderGrammarTopics(); saveAppState({}); });

  const verbsBtn = document.getElementById("verbs-btn");
  verbsBtn.addEventListener("click", () => { showScreen("verbs"); renderVerbsTopics(); saveAppState({}); });

  // ---------- Verbs section (topic grid — Trennbare Verben + data-driven verb topics) ----------
  function renderVerbsTopics() {
    const gridEl = document.getElementById("verbs-topic-grid");
    const detailCard = document.getElementById("verbs-detail-card");
    detailCard.style.display = "none";
    gridEl.innerHTML = "";

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mode-btn grammar-topic-btn";
    btn.innerHTML = `
      <span class="mode-icon" aria-hidden="true">🔀</span>
      <span class="mode-copy">
        <strong>Trennbare Verben (Separable Verbs)</strong>
        <span>See how the prefix detaches in the present tense but stays joined with modal verbs, with real examples.</span>
      </span>
    `;
    btn.addEventListener("click", () => { showScreen("trennbare"); renderTrennbareList(); saveAppState({}); });
    gridEl.appendChild(btn);

    const topics = typeof VERB_TOPICS !== "undefined" ? VERB_TOPICS : [];
    topics.forEach((topic) => {
      const topicBtn = document.createElement("button");
      topicBtn.type = "button";
      topicBtn.className = "mode-btn grammar-topic-btn";
      topicBtn.innerHTML = `
        <span class="mode-icon" aria-hidden="true">${topic.icon || "🧠"}</span>
        <span class="mode-copy">
          <strong>${escapeHtml(topic.title)}</strong>
          <span>${escapeHtml(topic.subtitle || "")}</span>
        </span>
      `;
      topicBtn.addEventListener("click", () => renderVerbsTopicDetail(topic));
      gridEl.appendChild(topicBtn);
    });
  }

  // ---------- German Grammar reference ----------
  // Converts **bold** markers used in grammar.js explanations into <strong> tags,
  // escaping everything else first so the content stays safe to inject as HTML.
  function formatGrammarText(text) {
    const escaped = escapeHtml(text || "");
    return escaped.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\n/g, "<br>");
  }

  // Grammar now has one extra layer: Levels (A2, and more later) -> Topics -> Topic detail.
  // `grammarDetailMode` tracks what's currently shown in the shared detail card so the
  // back button knows whether to step up to the topics grid or all the way to levels.
  let grammarDetailMode = null; // "levelTopics" | "topicDetail"
  let activeGrammarLevel = null;

  function renderGrammarTopics() {
    const gridEl = document.getElementById("grammar-topic-grid");
    const detailCard = document.getElementById("grammar-detail-card");
    if (!gridEl || !detailCard) { console.error("Grammar screen DOM elements not found."); return; }
    const levels = typeof GRAMMAR_LEVELS !== "undefined" ? GRAMMAR_LEVELS : [];

    grammarDetailMode = null;
    activeGrammarLevel = null;
    detailCard.style.display = "none";
    gridEl.innerHTML = "";
    if (levels.length === 0) {
      gridEl.innerHTML = `<p class="hint">Grammar levels failed to load.</p>`;
      return;
    }
    levels.forEach((level) => {
      const btn = document.createElement("button");
      btn.className = "mode-btn grammar-topic-btn";
      btn.innerHTML = `
        <span class="mode-icon" aria-hidden="true">${level.icon || "🎓"}</span>
        <span class="mode-copy">
          <strong>${escapeHtml(level.title)}</strong>
          <span>${escapeHtml(level.subtitle || "")}</span>
        </span>
      `;
      btn.addEventListener("click", () => renderGrammarLevelTopics(level));
      gridEl.appendChild(btn);
    });
  }

  function renderGrammarLevelTopics(level) {
    activeGrammarLevel = level;
    grammarDetailMode = "levelTopics";
    const detailCard = document.getElementById("grammar-detail-card");
    const detailEl = document.getElementById("grammar-detail");
    const backBtn = document.getElementById("grammar-topic-back-btn");
    backBtn.textContent = "← Grammar Levels";

    const topics = level.topics || [];
    const cardsHtml = topics.map((topic, i) => `
      <button type="button" class="mode-btn grammar-topic-btn" data-topic-index="${i}">
        <span class="mode-icon" aria-hidden="true">${topic.icon || "📘"}</span>
        <span class="mode-copy">
          <strong>${escapeHtml(topic.title)}</strong>
          <span>${escapeHtml(topic.subtitle || "")}</span>
        </span>
      </button>
    `).join("");

    detailEl.innerHTML = `
      <div class="block-title">${level.icon || "🎓"} ${escapeHtml(level.title)}</div>
      <p class="prompt-sub">${escapeHtml(level.subtitle || "")}</p>
      <div class="grammar-topic-grid">${cardsHtml}</div>
    `;
    detailEl.querySelectorAll("[data-topic-index]").forEach((btn) => {
      const topic = topics[Number(btn.dataset.topicIndex)];
      btn.addEventListener("click", () => renderGrammarTopicDetail(topic, level));
    });

    detailCard.style.display = "block";
    detailCard.scrollIntoView({ behavior: "smooth", block: "start" });
    saveAppState({ grammarLevelId: level.id });
  }

  // Shared renderer for any "topic reference" screen (Grammar and Verbs both use
  // this same {title, subtitle, sections:[{heading, note, table|connectors|examples}]} shape).
  function buildTopicDetailHtml(topic) {
    const sectionsHtml = topic.sections.map((section) => {
      const noteHtml = section.note ? `<p class="prompt-sub">${formatGrammarText(section.note)}</p>` : "";

      let bodyHtml = "";
      if (section.table) {
        const headHtml = section.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("");
        const rowsHtml = section.table.rows.map((row) =>
          `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`
        ).join("");
        bodyHtml = `<div class="grammar-table-wrap"><table class="grammar-table"><thead><tr>${headHtml}</tr></thead><tbody>${rowsHtml}</tbody></table></div>`;
      } else if (section.connectors) {
        bodyHtml = section.connectors.map((c) => {
          const usageHtml = c.usage ? `<p class="connector-usage">${escapeHtml(c.usage)}</p>` : "";
          const exHtml = c.examples.map((ex) =>
            `<div class="example"><div class="de">${formatGrammarText(ex.de)}${listenBtn(ex.de.replace(/\*\*/g, ""))}</div><div class="en">${escapeHtml(ex.en)}</div></div>`
          ).join("");
          return `
            <div class="connector-group">
              <div class="connector-word">${escapeHtml(c.word)}${listenBtn(c.word)}</div>
              ${usageHtml}
              ${exHtml}
            </div>
          `;
        }).join("");
      } else if (section.examples) {
        bodyHtml = section.examples.map((ex) =>
          `<div class="example"><div class="de">${formatGrammarText(ex.de)}${listenBtn(ex.de.replace(/\*\*/g, ""))}</div><div class="en">${escapeHtml(ex.en)}</div></div>`
        ).join("");
      }

      return `
        <div class="grammar-section">
          <div class="block-title">${escapeHtml(section.heading)}</div>
          ${noteHtml}
          ${bodyHtml}
        </div>
      `;
    }).join("");

    return `
      <div class="topic-detail-header">
        <div>
          <div class="block-title">${topic.icon || "📘"} ${escapeHtml(topic.title)}</div>
          <p class="prompt-sub">${escapeHtml(topic.subtitle || "")}</p>
        </div>
        <div class="knowledge-check-slot"></div>
      </div>
      ${sectionsHtml}
    `;
  }

  // Places a "Check Your Knowledge" button into the topic-detail header's slot when
  // a quiz exists for that topic id (see topic-quizzes.js) — kept top-right so a
  // student can jump straight to the quiz without scrolling through the topic.
  function appendKnowledgeCheckButton(container, topic, screenName) {
    const quiz = typeof TOPIC_QUIZZES !== "undefined" ? TOPIC_QUIZZES[topic.id] : null;
    const slot = container.querySelector(".knowledge-check-slot");
    if (!quiz || !quiz.length || !slot) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "primary-btn knowledge-check-btn";
    btn.textContent = `📝 Check Your Knowledge`;
    btn.addEventListener("click", () => startTopicQuiz(topic, screenName));
    slot.appendChild(btn);
  }

  function renderGrammarTopicDetail(topic, level) {
    if (level) activeGrammarLevel = level;
    grammarDetailMode = "topicDetail";
    const detailCard = document.getElementById("grammar-detail-card");
    const detailEl = document.getElementById("grammar-detail");
    const backBtn = document.getElementById("grammar-topic-back-btn");
    backBtn.textContent = activeGrammarLevel ? `← ${activeGrammarLevel.title} Topics` : "← All Topics";
    detailEl.innerHTML = buildTopicDetailHtml(topic);
    appendKnowledgeCheckButton(detailEl, topic, "grammar");
    detailCard.style.display = "block";
    detailCard.scrollIntoView({ behavior: "smooth", block: "start" });
    saveAppState({ grammarLevelId: activeGrammarLevel ? activeGrammarLevel.id : null, grammarTopicId: topic.id });
  }

  function findGrammarLevelForTopic(topic) {
    const levels = typeof GRAMMAR_LEVELS !== "undefined" ? GRAMMAR_LEVELS : [];
    return levels.find((level) => (level.topics || []).includes(topic)) || null;
  }

  const grammarTopicBackBtn = document.getElementById("grammar-topic-back-btn");
  grammarTopicBackBtn.addEventListener("click", () => {
    if (grammarDetailMode === "topicDetail" && activeGrammarLevel) {
      renderGrammarLevelTopics(activeGrammarLevel);
    } else {
      grammarDetailMode = null;
      activeGrammarLevel = null;
      document.getElementById("grammar-detail-card").style.display = "none";
      saveAppState({});
    }
  });

  function renderVerbsTopicDetail(topic) {
    const detailCard = document.getElementById("verbs-detail-card");
    const detailEl = document.getElementById("verbs-detail");
    detailEl.innerHTML = buildTopicDetailHtml(topic);
    appendKnowledgeCheckButton(detailEl, topic, "verbs");
    detailCard.style.display = "block";
    detailCard.scrollIntoView({ behavior: "smooth", block: "start" });
    saveAppState({ verbsTopicId: topic.id });
  }

  const verbsTopicBackBtn = document.getElementById("verbs-topic-back-btn");
  verbsTopicBackBtn.addEventListener("click", () => {
    document.getElementById("verbs-detail-card").style.display = "none";
    saveAppState({});
  });

  // ---------- Topic knowledge-check quiz engine (Grammar / Verbs / Trennbare Verben) ----------
  function persistTopicQuizState() {
    if (!topicQuizContext) return;
    saveAppState({
      topicQuizScreenName: topicQuizContext.screenName,
      topicQuizTopicId: topicQuizContext.topic.id,
      topicQuizQuestions,
      topicQuizCurrent,
      topicQuizScore,
      topicQuizReview,
    });
  }

  function startTopicQuiz(topic, screenName) {
    const quiz = typeof TOPIC_QUIZZES !== "undefined" ? TOPIC_QUIZZES[topic.id] : null;
    if (!quiz || !quiz.length) return;
    topicQuizContext = { screenName, topic };
    topicQuizQuestions = pickQuizQuestions(quiz, TOPIC_QUIZ_SAMPLE_SIZE);
    topicQuizCurrent = 0;
    topicQuizScore = 0;
    topicQuizReview = [];
    showScreen("topicQuiz");
    renderTopicQuizQuestion();
    persistTopicQuizState();
  }

  function renderTopicQuizQuestion() {
    const q = topicQuizQuestions[topicQuizCurrent];
    document.getElementById("topic-quiz-title").textContent = `📝 Knowledge Check: ${topicQuizContext.topic.title || topicQuizContext.topic.id}`;
    document.getElementById("topic-quiz-counter").textContent = `Question ${topicQuizCurrent + 1} / ${topicQuizQuestions.length}`;
    document.getElementById("topic-quiz-score-chip").textContent = `Score: ${topicQuizScore}`;
    document.getElementById("topic-quiz-progress-fill").style.width = `${Math.round((topicQuizCurrent / topicQuizQuestions.length) * 100)}%`;

    const listenArea = document.getElementById("topic-quiz-listen-area");
    if (q.listening && q.audioText) {
      // Listening question: don't print the German text — the student has to hear it first.
      listenArea.innerHTML = `
        <button type="button" class="primary-btn listen-audio-btn" id="topic-quiz-listen-btn">🎧 Audio abspielen (Play Audio)</button>
        <p class="hint">You can play the audio as many times as you like.</p>
      `;
      document.getElementById("topic-quiz-listen-btn").addEventListener("click", () => speakGerman(q.audioText));
      document.getElementById("topic-quiz-prompt").innerHTML = formatGrammarText(q.prompt);
    } else {
      listenArea.innerHTML = "";
      document.getElementById("topic-quiz-prompt").innerHTML = formatGrammarText(q.prompt) + listenBtn(q.prompt.replace(/\*\*/g, "").replace(/_+/g, ""));
    }

    const answerArea = document.getElementById("topic-quiz-answer-area");
    const submitBtn = document.getElementById("topic-quiz-submit-btn");
    const feedback = document.getElementById("topic-quiz-feedback");
    const nextBtn = document.getElementById("topic-quiz-next-btn");
    feedback.style.display = "none";
    nextBtn.style.display = "none";
    answerArea.innerHTML = "";

    if (q.type === "mc") {
      submitBtn.style.display = "none";
      shuffle(q.options.slice()).forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "secondary-btn";
        btn.style.width = "100%";
        btn.style.marginTop = "8px";
        btn.textContent = opt;
        btn.addEventListener("click", () => {
          [...answerArea.children].forEach((c) => (c.disabled = true));
          handleTopicQuizAnswer(opt);
        });
        answerArea.appendChild(btn);
      });
    } else {
      answerArea.innerHTML = `<input type="text" id="topic-quiz-type-input" class="answer-input" placeholder="Type your answer…" autocomplete="off">`;
      submitBtn.style.display = "block";
      const input = document.getElementById("topic-quiz-type-input");
      attachMicButton(input);
      input.focus();
      input.addEventListener("keydown", (e) => { if (e.key === "Enter") handleTopicQuizAnswer(input.value); });
      submitBtn.onclick = () => handleTopicQuizAnswer(input.value);
    }
  }

  function handleTopicQuizAnswer(userAnswer) {
    const q = topicQuizQuestions[topicQuizCurrent];
    const correct = q.type === "mc"
      ? userAnswer.trim().toLowerCase() === q.correct.trim().toLowerCase()
      : isAnswerCorrect(userAnswer, q.answer, true);

    if (correct) topicQuizScore++;
    topicQuizReview.push({ q, userAnswer, correct });

    const correctAnswerText = q.type === "mc" ? q.correct : q.answer;
    const feedback = document.getElementById("topic-quiz-feedback");
    feedback.className = "feedback " + (correct ? "correct" : "incorrect");
    feedback.innerHTML = `
      <div class="feedback-banner ${correct ? "correct" : "incorrect"}">${correct ? "✓ Richtig!" : "✗ Nicht ganz"}</div>
      ${correct ? "" : `<div class="solution-line">Richtige Antwort: <strong>${escapeHtml(correctAnswerText)}</strong></div>`}
      ${q.listening && q.audioText ? `<div class="solution-line">Transkript: <em>${escapeHtml(q.audioText)}</em>${listenBtn(q.audioText)}</div>` : ""}
      <div class="related-line">${escapeHtml(q.explain || "")}</div>
    `;
    feedback.style.display = "block";

    document.getElementById("topic-quiz-submit-btn").style.display = "none";
    const nextBtn = document.getElementById("topic-quiz-next-btn");
    nextBtn.style.display = "block";
    nextBtn.textContent = topicQuizCurrent + 1 < topicQuizQuestions.length ? "Next Question →" : "See Results →";
    nextBtn.onclick = advanceTopicQuiz;
    persistTopicQuizState();
  }

  function advanceTopicQuiz() {
    topicQuizCurrent++;
    if (topicQuizCurrent < topicQuizQuestions.length) {
      renderTopicQuizQuestion();
      persistTopicQuizState();
    } else {
      showTopicQuizResults();
    }
  }

  function showTopicQuizResults() {
    showScreen("topicQuizResults");
    persistTopicQuizState();
    const total = topicQuizQuestions.length;
    const pct = Math.round((topicQuizScore / total) * 100);
    document.getElementById("topic-quiz-results-score").textContent = `${topicQuizScore} / ${total}`;

    const subEl = document.getElementById("topic-quiz-results-sub");
    subEl.textContent = pct >= 90 ? "Prüfungsreif! Exam-ready performance. 🎉"
      : pct >= 70 ? "Gut gemacht! A solid grasp — review the misses below."
      : "Keep practicing — revisit the topic notes, then try again.";

    const listEl = document.getElementById("topic-quiz-review-list");
    listEl.innerHTML = "";
    topicQuizReview.forEach((r) => {
      const correctAnswerText = r.q.type === "mc" ? r.q.correct : r.q.answer;
      const div = document.createElement("div");
      div.className = "example";
      div.innerHTML = `
        <div class="de">${formatGrammarText(r.q.prompt)}</div>
        <div class="en">${r.correct ? "✓ " + escapeHtml(String(r.userAnswer)) : "✗ " + escapeHtml(String(r.userAnswer)) + " — richtig: " + escapeHtml(correctAnswerText)}</div>
      `;
      listEl.appendChild(div);
    });
  }

  function returnToTopicFromQuiz() {
    if (!topicQuizContext) { showScreen("setup"); saveAppState({}); return; }
    const { screenName, topic } = topicQuizContext;
    if (screenName === "grammar") {
      showScreen("grammar");
      renderGrammarTopics();
      const level = findGrammarLevelForTopic(topic);
      renderGrammarTopicDetail(topic, level);
    }
    else if (screenName === "verbs") { showScreen("verbs"); renderVerbsTopics(); renderVerbsTopicDetail(topic); }
    else if (screenName === "trennbare") { showScreen("trennbare"); renderTrennbareList(); saveAppState({}); }
    else { showScreen("setup"); saveAppState({}); }
  }

  ["topic-quiz-back-top-btn", "topic-quiz-results-back-top-btn", "topic-quiz-back-to-topic-btn"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", returnToTopicFromQuiz);
  });

  document.getElementById("topic-quiz-retry-btn").addEventListener("click", () => {
    if (topicQuizContext) startTopicQuiz(topicQuizContext.topic, topicQuizContext.screenName);
  });

  const trennbareQuizBtn = document.getElementById("trennbare-quiz-btn");
  if (trennbareQuizBtn) {
    trennbareQuizBtn.addEventListener("click", () => {
      startTopicQuiz({ id: "trennbare-verben", title: "Trennbare Verben — Separable Verbs" }, "trennbare");
    });
  }

  // ---------- Trennbare Verben (separable verbs) reference ----------
  function renderTrennbareList() {
    const listEl = document.getElementById("trennbare-list");
    const searchEl = document.getElementById("trennbare-search");
    const verbs = typeof TRENNBARE_VERBEN !== "undefined" ? TRENNBARE_VERBEN : [];

    function draw(filterText) {
      const q = (filterText || "").trim().toLowerCase();
      const filtered = q
        ? verbs.filter((v) => v.infinitive.toLowerCase().includes(q) || v.english.toLowerCase().includes(q))
        : verbs;
      listEl.innerHTML = "";
      if (filtered.length === 0) {
        listEl.innerHTML = `<p class="hint">No separable verbs match "${escapeHtml(filterText)}".</p>`;
        return;
      }
      filtered.forEach((v) => {
        const div = document.createElement("div");
        div.className = "learn-card";
        const examplesHtml = v.examples.map((ex) => `
          <div class="example">
            <span class="form-label">${escapeHtml(ex.form)}</span>
            <div class="de">${escapeHtml(ex.de)}${listenBtn(ex.de)}</div>
            <div class="en">${escapeHtml(ex.en)}</div>
          </div>
        `).join("");
        div.innerHTML = `
          <span class="level-tag">${escapeHtml(v.level)}</span>
          <div class="verb-breakdown">
            <span class="prefix-tag">${escapeHtml(v.prefix)}</span><span class="stem-tag">${escapeHtml(v.stem)}</span>
          </div>
          <div class="related-line">${escapeHtml(v.infinitive)} — ${escapeHtml(v.english)} · Perfekt: ${v.auxiliary} ${escapeHtml(v.partizip)}${listenBtn(v.infinitive)}</div>
          ${examplesHtml}
        `;
        listEl.appendChild(div);
      });
    }

    draw("");
    searchEl.value = "";
    searchEl.oninput = (e) => draw(e.target.value);
  }

  // ---------- Mock Exams (Goethe-style A2/B1 full practice tests) ----------
  let examState = null; // { exam, partIndex, score: {skill:{correct,total}}, review: [] }

  function skillLabelOf(skill) {
    return { lesen: "Lesen", hoeren: "Hören", sprachbausteine: "Sprachbausteine", schreiben: "Schreiben" }[skill] || skill;
  }

  function persistExamState() {
    if (!examState) return;
    saveAppState({
      examId: examState.exam.id,
      examPartIndex: examState.partIndex,
      examScore: examState.score,
      examReview: examState.review,
    });
  }

  function renderExamLevels() {
    const gridEl = document.getElementById("exams-level-grid");
    const listCard = document.getElementById("exams-list-card");
    listCard.style.display = "none";
    gridEl.innerHTML = "";
    const exams = typeof EXAMS !== "undefined" ? EXAMS : [];
    const levels = [...new Set(exams.map((e) => e.level))];
    if (levels.length === 0) {
      gridEl.innerHTML = `<p class="hint">Mock exams are not available yet — please refresh the page.</p>`;
      return;
    }
    const levelMeta = {
      A2: { icon: "🎯", subtitle: "Everyday situations — shopping, routines, simple requests." },
      B1: { icon: "🏆", subtitle: "Work, opinions, longer texts — plus Sprachbausteine." },
    };
    levels.forEach((level) => {
      const count = exams.filter((e) => e.level === level).length;
      const meta = levelMeta[level] || { icon: "🎓", subtitle: "" };
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mode-btn grammar-topic-btn";
      btn.innerHTML = `
        <span class="mode-icon" aria-hidden="true">${meta.icon}</span>
        <span class="mode-copy">
          <strong>${escapeHtml(level)} Mock Exams</strong>
          <span>${escapeHtml(meta.subtitle)} · ${count} exam${count === 1 ? "" : "s"}</span>
        </span>
      `;
      btn.addEventListener("click", () => renderExamList(level));
      gridEl.appendChild(btn);
    });
  }

  function renderExamList(level) {
    const listCard = document.getElementById("exams-list-card");
    const listEl = document.getElementById("exams-list");
    const exams = (typeof EXAMS !== "undefined" ? EXAMS : []).filter((e) => e.level === level);
    listEl.innerHTML = "";
    exams.forEach((exam) => {
      const skills = [...new Set(exam.parts.map((p) => p.skill))];
      const skillLabel = skills.map(skillLabelOf).join(" · ");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mode-btn grammar-topic-btn exam-level-card";
      btn.innerHTML = `
        <span class="mode-icon" aria-hidden="true">📝</span>
        <span class="mode-copy">
          <strong>${escapeHtml(exam.title)}</strong>
          <span>${escapeHtml(exam.subtitle || "")}</span>
          <span class="exam-card-skills">${escapeHtml(skillLabel)}</span>
        </span>
      `;
      btn.addEventListener("click", () => startExam(exam));
      listEl.appendChild(btn);
    });
    listCard.style.display = "block";
    listCard.scrollIntoView({ behavior: "smooth", block: "start" });
    saveAppState({ examsLevel: level });
  }

  function startExam(exam) {
    examState = { exam, partIndex: 0, score: {}, review: [] };
    showScreen("examRun");
    renderExamPart();
    persistExamState();
  }

  function renderExamPart() {
    const { exam, partIndex } = examState;
    const part = exam.parts[partIndex];
    document.getElementById("exam-run-title").textContent = exam.title;
    document.getElementById("exam-run-skill-badge").textContent = skillLabelOf(part.skill);
    document.getElementById("exam-run-progress-fill").style.width = `${Math.round((partIndex / exam.parts.length) * 100)}%`;
    document.getElementById("exam-run-part-label").textContent = part.teilLabel || skillLabelOf(part.skill);
    document.getElementById("exam-run-instructions").textContent = part.instructions || "";

    const audioArea = document.getElementById("exam-run-audio-area");
    audioArea.innerHTML = "";
    if (part.audioText) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "primary-btn listen-audio-btn";
      btn.textContent = "🎧 Audio abspielen (Play Audio)";
      btn.addEventListener("click", () => speakGerman(part.audioText));
      audioArea.appendChild(btn);
      const hint = document.createElement("p");
      hint.className = "hint";
      hint.textContent = "You can play the audio as many times as you like.";
      audioArea.appendChild(hint);
    }

    const passageEl = document.getElementById("exam-run-passage");
    if (part.passage) {
      passageEl.style.display = "block";
      passageEl.textContent = part.passage;
    } else {
      passageEl.style.display = "none";
      passageEl.textContent = "";
    }

    const questionsEl = document.getElementById("exam-run-questions");
    const writingEl = document.getElementById("exam-run-writing-area");
    const checkBtn = document.getElementById("exam-run-check-btn");
    const feedbackEl = document.getElementById("exam-run-part-feedback");
    const nextBtn = document.getElementById("exam-run-next-btn");
    feedbackEl.style.display = "none";
    feedbackEl.innerHTML = "";
    nextBtn.style.display = "none";
    questionsEl.innerHTML = "";
    writingEl.style.display = "none";
    writingEl.innerHTML = "";

    if (part.type === "writing") {
      questionsEl.style.display = "none";
      writingEl.style.display = "block";
      const bulletsHtml = (part.bulletPoints || []).map((b) => `<li>${escapeHtml(b)}</li>`).join("");
      writingEl.innerHTML = `
        <p class="prompt-sub"><strong>${escapeHtml(part.prompt || "")}</strong></p>
        <ul class="exam-bullet-list">${bulletsHtml}</ul>
        <textarea class="exam-writing-textarea" id="exam-writing-textarea" placeholder="Write your answer here (optional — not auto-graded)…"></textarea>
      `;
      checkBtn.style.display = "block";
      checkBtn.textContent = "Show Model Answer";
      checkBtn.onclick = () => handleWritingReveal(part);
    } else {
      questionsEl.style.display = "block";
      checkBtn.style.display = "block";
      checkBtn.textContent = "Check This Part";
      (part.questions || []).forEach((q, qi) => {
        const block = document.createElement("div");
        block.className = "exam-question-block";
        const promptHtml = `<div class="exam-question-prompt">${qi + 1}. ${escapeHtml(q.prompt)}${listenBtn(q.prompt)}</div>`;

        if (part.type === "tf") {
          block.innerHTML = `
            ${promptHtml}
            <div class="exam-tf-row">
              <button type="button" class="choice-btn" data-val="true">Richtig</button>
              <button type="button" class="choice-btn" data-val="false">Falsch</button>
            </div>
          `;
        } else {
          const optsHtml = q.options.map((opt, oi) => `<button type="button" class="choice-btn" data-val="${oi}">${escapeHtml(opt)}</button>`).join("");
          block.innerHTML = `${promptHtml}<div class="choices">${optsHtml}</div>`;
        }
        block.querySelectorAll("[data-val]").forEach((btn) => {
          btn.addEventListener("click", () => {
            block.querySelectorAll("[data-val]").forEach((b) => b.classList.remove("selected"));
            btn.classList.add("selected");
            block.dataset.selected = btn.dataset.val;
          });
        });
        questionsEl.appendChild(block);
      });
      checkBtn.onclick = () => handlePartCheck(part);
    }
  }

  function handlePartCheck(part) {
    const questionsEl = document.getElementById("exam-run-questions");
    const blocks = [...questionsEl.querySelectorAll(".exam-question-block")];
    let correctCount = 0;
    blocks.forEach((block, qi) => {
      const q = part.questions[qi];
      const selectedRaw = block.dataset.selected;
      let userAnswer, correct, userAnswerText;
      if (part.type === "tf") {
        userAnswer = selectedRaw === undefined ? null : selectedRaw === "true";
        correct = userAnswer === q.correct;
        userAnswerText = selectedRaw === undefined ? "(no answer)" : (userAnswer ? "Richtig" : "Falsch");
      } else {
        userAnswer = selectedRaw === undefined ? null : Number(selectedRaw);
        correct = userAnswer === q.correct;
        userAnswerText = selectedRaw === undefined ? "(no answer)" : q.options[userAnswer];
      }
      if (correct) correctCount++;

      block.querySelectorAll("[data-val]").forEach((btn) => {
        btn.disabled = true;
        const isCorrectOption = part.type === "tf" ? (btn.dataset.val === "true") === q.correct : Number(btn.dataset.val) === q.correct;
        if (isCorrectOption) btn.classList.add("correct");
        else if (btn.classList.contains("selected")) btn.classList.add("incorrect");
      });

      const correctText = part.type === "tf" ? (q.correct ? "Richtig" : "Falsch") : q.options[q.correct];
      const resultDiv = document.createElement("div");
      resultDiv.className = "exam-question-result " + (correct ? "correct" : "incorrect");
      resultDiv.innerHTML = `${correct ? "✓ Correct" : "✗ Incorrect — correct answer: " + escapeHtml(correctText)}<span class="explain">${escapeHtml(q.explain || "")}</span>`;
      block.appendChild(resultDiv);

      examState.review.push({ skill: part.skill, prompt: q.prompt, correct, userAnswerText, correctText });
    });

    const skillKey = part.skill;
    if (!examState.score[skillKey]) examState.score[skillKey] = { correct: 0, total: 0 };
    examState.score[skillKey].correct += correctCount;
    examState.score[skillKey].total += blocks.length;

    document.getElementById("exam-run-check-btn").style.display = "none";
    const nextBtn = document.getElementById("exam-run-next-btn");
    nextBtn.style.display = "block";
    nextBtn.textContent = examState.partIndex + 1 < examState.exam.parts.length ? "Next Part →" : "See Results →";
    nextBtn.onclick = advanceExamPart;
    persistExamState();
  }

  function handleWritingReveal(part) {
    const writingEl = document.getElementById("exam-run-writing-area");
    const checklistHtml = (part.checklist || []).map((c) => `<li>${escapeHtml(c)}</li>`).join("");
    const modelDiv = document.createElement("div");
    modelDiv.className = "example";
    modelDiv.innerHTML = `
      <div class="block-title">Model Answer (Musterlösung)</div>
      <div class="de">${escapeHtml(part.sampleAnswer)}${listenBtn(part.sampleAnswer)}</div>
      <div class="block-title" style="margin-top:12px;">Self-check</div>
      <ul class="exam-checklist">${checklistHtml}</ul>
      <p class="hint">Writing isn't auto-graded — compare your text to the model answer and checklist above.</p>
    `;
    writingEl.appendChild(modelDiv);
    examState.review.push({ skill: "schreiben", prompt: part.prompt, correct: null, userAnswerText: "(self-assessed)", correctText: "See model answer" });

    document.getElementById("exam-run-check-btn").style.display = "none";
    const nextBtn = document.getElementById("exam-run-next-btn");
    nextBtn.style.display = "block";
    nextBtn.textContent = examState.partIndex + 1 < examState.exam.parts.length ? "Next Part →" : "See Results →";
    nextBtn.onclick = advanceExamPart;
    persistExamState();
  }

  function advanceExamPart() {
    examState.partIndex++;
    if (examState.partIndex >= examState.exam.parts.length) {
      showExamResults();
    } else {
      renderExamPart();
      persistExamState();
    }
  }

  function showExamResults() {
    showScreen("examResults");
    persistExamState();
    let totalCorrect = 0, totalCount = 0;
    const breakdownEl = document.getElementById("exam-results-breakdown");
    breakdownEl.innerHTML = "";
    Object.keys(examState.score).forEach((skill) => {
      const s = examState.score[skill];
      totalCorrect += s.correct;
      totalCount += s.total;
      const row = document.createElement("div");
      row.className = "exam-skill-score-row";
      row.innerHTML = `<span>${skillLabelOf(skill)}</span><span>${s.correct} / ${s.total}</span>`;
      breakdownEl.appendChild(row);
    });
    document.getElementById("exam-results-score").textContent = totalCount ? `${totalCorrect} / ${totalCount}` : "—";
    const pct = totalCount ? Math.round((totalCorrect / totalCount) * 100) : 0;
    const subEl = document.getElementById("exam-results-sub");
    subEl.textContent = totalCount === 0 ? "Writing section — self-assessed, see review below."
      : pct >= 80 ? "Bestanden! Excellent — exam-ready performance. 🎉"
      : pct >= 60 ? "Bestanden. Gut gemacht — review the misses below."
      : "Noch nicht bestanden — review the explanations below and try again.";

    const reviewEl = document.getElementById("exam-results-review");
    reviewEl.innerHTML = "";
    examState.review.forEach((r) => {
      const div = document.createElement("div");
      div.className = "review-item" + (r.correct === false ? " wrong" : "");
      const mark = r.correct === null ? "✍️" : r.correct ? "✓" : "✗";
      div.innerHTML = `<span>[${skillLabelOf(r.skill)}] ${escapeHtml(r.prompt)}</span><span class="mark">${mark}</span>`;
      reviewEl.appendChild(div);
    });
  }

  const examsBtn = document.getElementById("exams-btn");
  examsBtn.addEventListener("click", () => { showScreen("exams"); renderExamLevels(); saveAppState({}); });

  ["exams-back-btn", "exams-back-top-btn"].forEach((id) => {
    document.getElementById(id).addEventListener("click", () => { showScreen("setup"); saveAppState({}); });
  });

  document.getElementById("exams-level-back-btn").addEventListener("click", () => {
    document.getElementById("exams-list-card").style.display = "none";
    saveAppState({});
  });

  document.getElementById("exam-run-back-btn").addEventListener("click", () => {
    showScreen("exams");
    renderExamLevels();
    if (examState) renderExamList(examState.exam.level);
    saveAppState({});
  });

  document.getElementById("exam-results-back-top-btn").addEventListener("click", () => { showScreen("setup"); saveAppState({}); });
  document.getElementById("exam-results-list-btn").addEventListener("click", () => {
    showScreen("exams");
    renderExamLevels();
    if (examState) renderExamList(examState.exam.level);
  });
  document.getElementById("exam-results-retry-btn").addEventListener("click", () => {
    if (examState) startExam(examState.exam);
  });

  // ---------- Speaking Practice (local, rule-based conversation roleplay — no AI) ----------
  let speakingState = null; // { scenario, turnIndex, results: [{matched, transcript}] }

  function persistSpeakingState() {
    if (!speakingState) return;
    saveAppState({
      speakingId: speakingState.scenario.id,
      speakingTurnIndex: speakingState.turnIndex,
      speakingResults: speakingState.results,
    });
  }

  function renderSpeakingLevels() {
    const gridEl = document.getElementById("speaking-level-grid");
    const listCard = document.getElementById("speaking-list-card");
    listCard.style.display = "none";
    gridEl.innerHTML = "";
    const scenarios = typeof SPEAKING_SCENARIOS !== "undefined" ? SPEAKING_SCENARIOS : [];
    const levels = [...new Set(scenarios.map((s) => s.level))];
    if (levels.length === 0) {
      gridEl.innerHTML = `<p class="hint">Speaking scenarios are not available yet — please refresh the page.</p>`;
      return;
    }
    const levelMeta = {
      A1: { icon: "🌱", subtitle: "First real conversations — ordering, greetings, simple requests." },
      A2: { icon: "🎯", subtitle: "Everyday situations — appointments, small talk, daily routine." },
      B1: { icon: "🏆", subtitle: "Opinions and everyday problems — complaints, negotiating, planning." },
      Business: { icon: "💼", subtitle: "IT workplace conversations — stand-ups, incidents, sprint planning." },
    };
    levels.forEach((level) => {
      const count = scenarios.filter((s) => s.level === level).length;
      const meta = levelMeta[level] || { icon: "🎓", subtitle: "" };
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mode-btn grammar-topic-btn";
      btn.innerHTML = `
        <span class="mode-icon" aria-hidden="true">${meta.icon}</span>
        <span class="mode-copy">
          <strong>${escapeHtml(level)}${level === "Business" ? "" : " Daily Life"}</strong>
          <span>${escapeHtml(meta.subtitle)} · ${count} scenario${count === 1 ? "" : "s"}</span>
        </span>
      `;
      btn.addEventListener("click", () => renderSpeakingList(level));
      gridEl.appendChild(btn);
    });
  }

  function renderSpeakingList(level) {
    const listCard = document.getElementById("speaking-list-card");
    const listEl = document.getElementById("speaking-list");
    const scenarios = (typeof SPEAKING_SCENARIOS !== "undefined" ? SPEAKING_SCENARIOS : []).filter((s) => s.level === level);
    listEl.innerHTML = "";
    scenarios.forEach((scenario) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mode-btn grammar-topic-btn";
      btn.innerHTML = `
        <span class="mode-icon" aria-hidden="true">🗣️</span>
        <span class="mode-copy">
          <strong>${escapeHtml(scenario.title)}</strong>
          <span>${escapeHtml(scenario.subtitle || "")}</span>
        </span>
      `;
      btn.addEventListener("click", () => startSpeakingScenario(scenario));
      listEl.appendChild(btn);
    });
    listCard.style.display = "block";
    listCard.scrollIntoView({ behavior: "smooth", block: "start" });
    saveAppState({ speakingLevel: level });
  }

  function startSpeakingScenario(scenario) {
    speakingState = { scenario, turnIndex: 0, results: [] };
    showScreen("speakingRun");
    renderSpeakingTurn();
    persistSpeakingState();
  }

  // Lenient, local, rule-based check: a keyword hit, or enough word-overlap with
  // any acceptable answer, counts as "matched." Not real grammar grading — the
  // model answer is always shown afterward so the student can self-assess.
  function normalizeForSpeech(s) {
    return (s || "").toLowerCase()
      .replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u").replace(/ß/g, "ss")
      .replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").trim();
  }

  function evaluateSpeakingAnswer(transcriptRaw, turn) {
    const normTranscript = normalizeForSpeech(transcriptRaw);
    if (!normTranscript) return { matched: false };
    const keywordHit = (turn.keywords || []).some((k) => normTranscript.includes(normalizeForSpeech(k)));
    let bestScore = 0;
    (turn.acceptableAnswers || []).forEach((ans) => {
      const ansWords = normalizeForSpeech(ans).split(" ").filter(Boolean);
      if (!ansWords.length) return;
      const hitWords = ansWords.filter((w) => normTranscript.includes(w));
      bestScore = Math.max(bestScore, hitWords.length / ansWords.length);
    });
    return { matched: keywordHit || bestScore >= 0.5, bestScore };
  }

  function renderSpeakingTurn() {
    const { scenario, turnIndex } = speakingState;
    const turn = scenario.turns[turnIndex];
    document.getElementById("speaking-run-title").textContent = scenario.title;
    document.getElementById("speaking-run-level-badge").textContent = scenario.level;
    document.getElementById("speaking-run-progress-fill").style.width = `${Math.round((turnIndex / scenario.turns.length) * 100)}%`;
    document.getElementById("speaking-run-persona").textContent = `💬 ${scenario.persona || "Conversation Partner"}`;
    document.getElementById("speaking-run-prompt-en").textContent = turn.promptEn || "";

    const teacherArea = document.getElementById("speaking-run-teacher-area");
    teacherArea.innerHTML = `
      <div class="speaking-teacher-line">
        <div class="de">${escapeHtml(turn.teacherLine)}${listenBtn(turn.teacherLine)}</div>
        <div class="en">${escapeHtml(turn.teacherLineEn || "")}</div>
      </div>
    `;
    speakGerman(turn.teacherLine);

    const answerArea = document.getElementById("speaking-run-answer-area");
    const checkBtn = document.getElementById("speaking-run-check-btn");
    const feedbackEl = document.getElementById("speaking-run-feedback");
    const nextBtn = document.getElementById("speaking-run-next-btn");
    feedbackEl.style.display = "none";
    feedbackEl.innerHTML = "";
    nextBtn.style.display = "none";
    answerArea.innerHTML = "";

    const input = document.createElement("input");
    input.type = "text";
    input.className = "answer-input";
    input.id = "speaking-run-input";
    input.placeholder = speechRecognitionCtor() ? "Tap 🎤 and speak your reply, or type it…" : "Type your reply…";
    input.autocomplete = "off";
    answerArea.appendChild(input);
    attachMicButton(input);
    setTimeout(() => input.focus(), 50);

    checkBtn.style.display = "block";
    checkBtn.disabled = false;
    input.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); checkBtn.click(); } });
    checkBtn.onclick = () => handleSpeakingCheck(turn, input.value);
  }

  function handleSpeakingCheck(turn, transcript) {
    const { matched } = evaluateSpeakingAnswer(transcript, turn);
    speakingState.results.push({ turn, transcript, matched });

    document.getElementById("speaking-run-input").disabled = true;
    document.getElementById("speaking-run-check-btn").style.display = "none";

    const feedbackEl = document.getElementById("speaking-run-feedback");
    feedbackEl.innerHTML = `
      <div class="${matched ? "speaking-feedback-matched" : "speaking-feedback-unmatched"}">
        ${matched ? "✓ Nice — that fits well!" : "This is a rough local check, not AI grading — compare yourself:"}
      </div>
      <div class="solution-line" style="margin-top:8px;">Model answer: <span class="de">${escapeHtml(turn.modelAnswer)}</span>${listenBtn(turn.modelAnswer)}</div>
      <div class="related-line">${escapeHtml(turn.correctionTipEn || "")}</div>
    `;
    feedbackEl.style.display = "block";

    const nextBtn = document.getElementById("speaking-run-next-btn");
    nextBtn.style.display = "block";
    nextBtn.textContent = speakingState.turnIndex + 1 < speakingState.scenario.turns.length ? "Next →" : "Finish Scenario →";
    nextBtn.onclick = advanceSpeakingTurn;
    persistSpeakingState();
  }

  function advanceSpeakingTurn() {
    speakingState.turnIndex++;
    if (speakingState.turnIndex >= speakingState.scenario.turns.length) {
      showSpeakingResults();
    } else {
      renderSpeakingTurn();
      persistSpeakingState();
    }
  }

  function showSpeakingResults() {
    showScreen("speakingResults");
    persistSpeakingState();
    const total = speakingState.results.length;
    const matchedCount = speakingState.results.filter((r) => r.matched).length;
    document.getElementById("speaking-results-score").textContent = `${matchedCount} / ${total}`;

    const reviewEl = document.getElementById("speaking-results-review");
    reviewEl.innerHTML = "";
    speakingState.results.forEach((r) => {
      const div = document.createElement("div");
      div.className = "review-item" + (r.matched ? "" : " wrong");
      const yourAnswer = r.transcript && r.transcript.trim() ? r.transcript : "(no answer)";
      div.innerHTML = `<span>${escapeHtml(yourAnswer)} — <em>${escapeHtml(r.turn.modelAnswer)}</em></span><span class="mark">${r.matched ? "✓" : "✗"}</span>`;
      reviewEl.appendChild(div);
    });
  }

  const speakingBtn = document.getElementById("speaking-btn");
  speakingBtn.addEventListener("click", () => { showScreen("speaking"); renderSpeakingLevels(); saveAppState({}); });

  ["speaking-back-btn", "speaking-back-top-btn"].forEach((id) => {
    document.getElementById(id).addEventListener("click", () => { showScreen("setup"); saveAppState({}); });
  });

  document.getElementById("speaking-level-back-btn").addEventListener("click", () => {
    document.getElementById("speaking-list-card").style.display = "none";
    saveAppState({});
  });

  document.getElementById("speaking-run-back-btn").addEventListener("click", () => {
    showScreen("speaking");
    renderSpeakingLevels();
    if (speakingState) renderSpeakingList(speakingState.scenario.level);
    saveAppState({});
  });

  document.getElementById("speaking-results-back-top-btn").addEventListener("click", () => { showScreen("setup"); saveAppState({}); });
  document.getElementById("speaking-results-list-btn").addEventListener("click", () => {
    showScreen("speaking");
    renderSpeakingLevels();
    if (speakingState) renderSpeakingList(speakingState.scenario.level);
  });
  document.getElementById("speaking-results-retry-btn").addEventListener("click", () => {
    if (speakingState) startSpeakingScenario(speakingState.scenario);
  });

  // ---------- Reading & Pronunciation Practice (separate, self-contained section) ----------
  // Sources phrases live from ALL_VOCAB's own example sentences — no dedicated data
  // file, so removing this whole section later costs zero vocab data.
  let readingState = null; // { level, phrases: [{de,en}], index, results: [{de, score, missed}] }
  const READING_SESSION_SIZE = 8;

  function persistReadingState() {
    if (!readingState) return;
    saveAppState({
      readingLevel: readingState.level,
      readingPhrases: readingState.phrases,
      readingIndex: readingState.index,
      readingResults: readingState.results,
    });
  }

  function getReadingPool(level) {
    const seen = new Set();
    const pool = [];
    ALL_VOCAB.forEach((w) => {
      if (w.level !== level) return;
      (w.exampleSentences || []).forEach((ex) => {
        if (ex.de && ex.de.trim() && !seen.has(ex.de)) {
          seen.add(ex.de);
          pool.push({ de: ex.de, en: ex.en });
        }
      });
    });
    return pool;
  }

  function renderReadingLevels() {
    const gridEl = document.getElementById("reading-level-grid");
    gridEl.innerHTML = "";
    const levelMeta = {
      A1: { icon: "🌱", subtitle: "Short, simple sentences." },
      A2: { icon: "🎯", subtitle: "Everyday sentences." },
      B1: { icon: "🏆", subtitle: "Longer, more complex sentences." },
      Business: { icon: "💼", subtitle: "IT workplace sentences." },
    };
    ["A1", "A2", "B1", "Business"].forEach((level) => {
      const count = getReadingPool(level).length;
      const meta = levelMeta[level];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mode-btn grammar-topic-btn";
      btn.innerHTML = `
        <span class="mode-icon" aria-hidden="true">${meta.icon}</span>
        <span class="mode-copy">
          <strong>${escapeHtml(level)}</strong>
          <span>${escapeHtml(meta.subtitle)} · ${count} sentences available</span>
        </span>
      `;
      btn.disabled = count === 0;
      btn.addEventListener("click", () => startReadingSession(level));
      gridEl.appendChild(btn);
    });
  }

  function startReadingSession(level) {
    const pool = getReadingPool(level);
    if (pool.length === 0) return;
    readingState = {
      level,
      phrases: shuffle(pool.slice()).slice(0, Math.min(READING_SESSION_SIZE, pool.length)),
      index: 0,
      results: [],
    };
    showScreen("readingRun");
    renderReadingPhrase();
    persistReadingState();
  }

  function tokenizeForReading(text) {
    return (text || "").split(/\s+/).filter(Boolean);
  }

  function normalizeWordForReading(w) {
    return (w || "").toLowerCase().replace(/[.,!?;:„“”'()]/g, "")
      .replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u").replace(/ß/g, "ss");
  }

  // Word-level LCS alignment between the target sentence and what the recognizer
  // heard, so dropped/extra/reordered words don't throw off the whole comparison.
  function alignReadingWords(targetTokens, transcriptTokens) {
    const t = targetTokens.map(normalizeWordForReading);
    const s = transcriptTokens.map(normalizeWordForReading);
    const m = t.length, n = s.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        dp[i][j] = t[i - 1] === s[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
    const matched = new Set();
    let i = m, j = n;
    while (i > 0 && j > 0) {
      if (t[i - 1] === s[j - 1]) { matched.add(i - 1); i--; j--; }
      else if (dp[i - 1][j] >= dp[i][j - 1]) i--;
      else j--;
    }
    return matched; // set of indices into targetTokens considered recognized
  }

  function renderReadingPhrase() {
    const { phrases, index, level } = readingState;
    const phrase = phrases[index];
    document.getElementById("reading-run-counter").textContent = `Phrase ${index + 1} / ${phrases.length}`;
    document.getElementById("reading-run-level-badge").textContent = level;
    document.getElementById("reading-run-progress-fill").style.width = `${Math.round((index / phrases.length) * 100)}%`;
    document.getElementById("reading-run-en").textContent = phrase.en || "";

    const targetEl = document.getElementById("reading-run-target");
    const tokens = tokenizeForReading(phrase.de);
    targetEl.innerHTML = tokens.map((tok, i) => {
      const spoken = tok.replace(/[.,!?;:„“”'()]/g, "");
      return `<span class="reading-word" data-idx="${i}" data-speak="${escapeHtml(spoken)}">${escapeHtml(tok)}</span>`;
    }).join(" ") + listenBtn(phrase.de);

    const answerArea = document.getElementById("reading-run-answer-area");
    const checkBtn = document.getElementById("reading-run-check-btn");
    const feedbackEl = document.getElementById("reading-run-feedback");
    const nextBtn = document.getElementById("reading-run-next-btn");
    feedbackEl.style.display = "none";
    feedbackEl.innerHTML = "";
    nextBtn.style.display = "none";
    answerArea.innerHTML = "";

    const input = document.createElement("input");
    input.type = "text";
    input.className = "answer-input";
    input.id = "reading-run-input";
    input.placeholder = speechRecognitionCtor() ? "Tap 🎤 and read the sentence aloud…" : "Type what you read (no mic support in this browser)…";
    input.autocomplete = "off";
    answerArea.appendChild(input);
    attachMicButton(input);
    setTimeout(() => input.focus(), 50);

    checkBtn.style.display = "block";
    input.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); checkBtn.click(); } });
    checkBtn.onclick = () => handleReadingCheck(phrase, input.value);
  }

  function handleReadingCheck(phrase, transcriptRaw) {
    const targetTokens = tokenizeForReading(phrase.de);
    const transcriptTokens = tokenizeForReading(transcriptRaw);
    const matched = alignReadingWords(targetTokens, transcriptTokens);
    const score = targetTokens.length ? Math.round((matched.size / targetTokens.length) * 100) : 0;

    const targetEl = document.getElementById("reading-run-target");
    [...targetEl.querySelectorAll(".reading-word")].forEach((span) => {
      const idx = Number(span.dataset.idx);
      span.classList.add(matched.has(idx) ? "correct" : "incorrect");
    });

    const missedWords = targetTokens.filter((_, i) => !matched.has(i));
    readingState.results.push({ de: phrase.de, score, missed: missedWords });

    document.getElementById("reading-run-input").disabled = true;
    document.getElementById("reading-run-check-btn").style.display = "none";

    const missedHtml = missedWords.length
      ? `<div class="reading-missed-row">Words to practice: ${missedWords.map((w) => `${escapeHtml(w)}${listenBtn(w.replace(/[.,!?;:„“”'()]/g, ""))}`).join(" · ")}</div>`
      : `<div class="reading-missed-row">Every word was recognized — nicely read!</div>`;

    const feedbackEl = document.getElementById("reading-run-feedback");
    feedbackEl.innerHTML = `
      <div class="reading-score-badge">Recognizer word-match: ${score}%</div>
      ${missedHtml}
      <p class="hint">This checks what the speech recognizer understood, not true phonetic accuracy — tap any word above (or in the list) to hear it correctly pronounced, then try again.</p>
    `;
    feedbackEl.style.display = "block";

    const nextBtn = document.getElementById("reading-run-next-btn");
    nextBtn.style.display = "block";
    nextBtn.textContent = readingState.index + 1 < readingState.phrases.length ? "Next Phrase →" : "See Results →";
    nextBtn.onclick = advanceReadingPhrase;
    persistReadingState();
  }

  function advanceReadingPhrase() {
    readingState.index++;
    if (readingState.index >= readingState.phrases.length) {
      showReadingResults();
    } else {
      renderReadingPhrase();
      persistReadingState();
    }
  }

  function showReadingResults() {
    showScreen("readingResults");
    persistReadingState();
    const results = readingState.results;
    const avg = results.length ? Math.round(results.reduce((sum, r) => sum + r.score, 0) / results.length) : 0;
    document.getElementById("reading-results-score").textContent = `${avg}%`;

    const reviewEl = document.getElementById("reading-results-review");
    reviewEl.innerHTML = "";
    results.forEach((r) => {
      const div = document.createElement("div");
      div.className = "review-item" + (r.score < 70 ? " wrong" : "");
      div.innerHTML = `<span>${escapeHtml(r.de)}</span><span class="mark">${r.score}%</span>`;
      reviewEl.appendChild(div);
    });
  }

  document.addEventListener("click", (e) => {
    const word = e.target.closest(".reading-word");
    if (word) speakGerman(word.dataset.speak || word.textContent);
  });

  const readingBtn = document.getElementById("reading-btn");
  readingBtn.addEventListener("click", () => { showScreen("reading"); renderReadingLevels(); saveAppState({}); });

  ["reading-back-btn", "reading-back-top-btn"].forEach((id) => {
    document.getElementById(id).addEventListener("click", () => { showScreen("setup"); saveAppState({}); });
  });

  document.getElementById("reading-run-back-btn").addEventListener("click", () => {
    showScreen("reading"); renderReadingLevels(); saveAppState({});
  });

  document.getElementById("reading-results-back-top-btn").addEventListener("click", () => { showScreen("setup"); saveAppState({}); });
  document.getElementById("reading-results-levels-btn").addEventListener("click", () => {
    showScreen("reading"); renderReadingLevels(); saveAppState({});
  });
  document.getElementById("reading-results-retry-btn").addEventListener("click", () => {
    if (readingState) startReadingSession(readingState.level);
  });

  // ---------- Prepositions Fill-the-Gap Practice (A2+B1 combined, local, no AI) ----------
  // 75% multiple-choice / 25% typed per session, to build recognition confidence before
  // asking for free recall — assigned per-session (not baked into the data) so any item
  // can show up either way across attempts.
  let prepState = null; // { questions: [{...item, renderType}], index, score, review: [] }
  const PREPOSITIONS_SESSION_SIZE = 20;
  const PREPOSITIONS_MC_RATIO = 0.75;

  function persistPrepositionsState() {
    if (!prepState) return;
    saveAppState({
      prepQuestions: prepState.questions,
      prepIndex: prepState.index,
      prepScore: prepState.score,
      prepReview: prepState.review,
    });
  }

  function startPrepositionsSession() {
    const pool = typeof PREPOSITION_ITEMS !== "undefined" ? PREPOSITION_ITEMS : [];
    if (pool.length === 0) return;
    const items = shuffle(pool.slice()).slice(0, Math.min(PREPOSITIONS_SESSION_SIZE, pool.length));
    const mcCount = Math.round(items.length * PREPOSITIONS_MC_RATIO);
    const types = shuffle([
      ...Array(mcCount).fill("mc"),
      ...Array(items.length - mcCount).fill("type"),
    ]);
    prepState = {
      questions: items.map((item, i) => ({ ...item, renderType: types[i] })),
      index: 0,
      score: 0,
      review: [],
    };
    showScreen("prepositionsRun");
    renderPrepositionsQuestion();
    persistPrepositionsState();
  }

  function renderPrepositionsQuestion() {
    const { questions, index } = prepState;
    const q = questions[index];
    document.getElementById("prep-run-counter").textContent = `Question ${index + 1} / ${questions.length}`;
    document.getElementById("prep-run-score-chip").textContent = `Score: ${prepState.score}`;
    document.getElementById("prep-run-progress-fill").style.width = `${Math.round((index / questions.length) * 100)}%`;
    document.getElementById("prep-run-level-badge").textContent = q.level;

    const parts = q.sentence.split("___");
    document.getElementById("prep-run-sentence").innerHTML =
      `${escapeHtml(parts[0])}<span class="prep-blank">____</span>${escapeHtml(parts[1] || "")}`;
    document.getElementById("prep-run-en").textContent = q.en || "";

    const answerArea = document.getElementById("prep-run-answer-area");
    const submitBtn = document.getElementById("prep-run-submit-btn");
    const feedbackEl = document.getElementById("prep-run-feedback");
    const nextBtn = document.getElementById("prep-run-next-btn");
    feedbackEl.style.display = "none";
    feedbackEl.innerHTML = "";
    nextBtn.style.display = "none";
    answerArea.innerHTML = "";

    if (q.renderType === "mc") {
      submitBtn.style.display = "none";
      shuffle(q.options.slice()).forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-btn";
        btn.textContent = opt;
        btn.addEventListener("click", () => {
          [...answerArea.children].forEach((c) => (c.disabled = true));
          handlePrepositionsAnswer(opt, btn, answerArea);
        });
        answerArea.appendChild(btn);
      });
    } else {
      answerArea.innerHTML = `<input type="text" id="prep-run-type-input" class="answer-input" placeholder="Type the missing preposition…" autocomplete="off">`;
      submitBtn.style.display = "block";
      const input = document.getElementById("prep-run-type-input");
      input.focus();
      input.addEventListener("keydown", (e) => { if (e.key === "Enter") handlePrepositionsAnswer(input.value, null, answerArea); });
      submitBtn.onclick = () => handlePrepositionsAnswer(input.value, null, answerArea);
    }
  }

  function handlePrepositionsAnswer(userAnswer, clickedBtn, answerArea) {
    const q = prepState.questions[prepState.index];
    const correct = isAnswerCorrect(userAnswer, q.correct, true);
    if (correct) prepState.score++;

    if (q.renderType === "mc") {
      [...answerArea.children].forEach((btn) => {
        if (btn.textContent === q.correct) btn.classList.add("correct");
        else if (btn === clickedBtn) btn.classList.add("incorrect");
      });
    } else {
      document.getElementById("prep-run-type-input").disabled = true;
      document.getElementById("prep-run-submit-btn").style.display = "none";
    }

    prepState.review.push({
      sentence: q.sentence.replace("___", q.correct),
      correct,
      userAnswerText: userAnswer && userAnswer.trim() ? userAnswer : "(no answer)",
      correctText: q.correct,
    });

    const feedbackEl = document.getElementById("prep-run-feedback");
    feedbackEl.innerHTML = `
      <div class="feedback-banner ${correct ? "correct" : "incorrect"}">${correct ? "✓ Correct!" : `✗ Not quite — correct answer: ${escapeHtml(q.correct)}`}</div>
      <p class="hint">${escapeHtml(q.explain || "")}</p>
    `;
    feedbackEl.style.display = "block";

    const nextBtn = document.getElementById("prep-run-next-btn");
    nextBtn.style.display = "block";
    nextBtn.textContent = prepState.index + 1 < prepState.questions.length ? "Next →" : "See Results →";
    nextBtn.onclick = advancePrepositionsQuestion;
    persistPrepositionsState();
  }

  function advancePrepositionsQuestion() {
    prepState.index++;
    if (prepState.index >= prepState.questions.length) {
      showPrepositionsResults();
    } else {
      renderPrepositionsQuestion();
      persistPrepositionsState();
    }
  }

  function showPrepositionsResults() {
    showScreen("prepositionsResults");
    persistPrepositionsState();
    const { questions, score, review } = prepState;
    document.getElementById("prep-results-score").textContent = `${score} / ${questions.length}`;

    const reviewEl = document.getElementById("prep-results-review");
    reviewEl.innerHTML = "";
    review.forEach((r) => {
      const div = document.createElement("div");
      div.className = "review-item" + (r.correct ? "" : " wrong");
      div.innerHTML = `<span>${escapeHtml(r.sentence)}</span><span class="mark">${r.correct ? "✓" : "✗ " + escapeHtml(r.userAnswerText)}</span>`;
      reviewEl.appendChild(div);
    });
  }

  const prepositionsBtn = document.getElementById("prepositions-btn");
  prepositionsBtn.addEventListener("click", () => { showScreen("prepositions"); saveAppState({}); });

  ["prepositions-back-btn", "prepositions-back-top-btn"].forEach((id) => {
    document.getElementById(id).addEventListener("click", () => { showScreen("setup"); saveAppState({}); });
  });

  document.getElementById("prepositions-start-btn").addEventListener("click", startPrepositionsSession);

  document.getElementById("prep-run-back-btn").addEventListener("click", () => {
    showScreen("prepositions"); saveAppState({});
  });

  document.getElementById("prep-results-back-top-btn").addEventListener("click", () => { showScreen("setup"); saveAppState({}); });
  document.getElementById("prep-results-menu-btn").addEventListener("click", () => { showScreen("prepositions"); saveAppState({}); });
  document.getElementById("prep-results-retry-btn").addEventListener("click", startPrepositionsSession);

  function renderLearnList() {
    const container = document.getElementById("learn-list");
    container.innerHTML = "";
    if (ALL_VOCAB.length === 0) return;
    const words = shuffle(ALL_VOCAB.slice()).slice(0, 10);
    words.forEach((word) => {
      const div = document.createElement("div");
      div.className = "learn-card";
      const relatedHtml = word.related && word.related.length
        ? `<div class="related-line">Related: ${word.related.map(escapeHtml).join(" · ")}</div>`
        : "";
      const tenseHtml = verbTenseHtml(word);
      const examplesHtml = (word.exampleSentences || [])
        .map((ex) => `<div class="example"><div class="de">${escapeHtml(ex.de)}${articleHint(word, ex.de)}${listenBtn(ex.de)}</div><div class="en">${escapeHtml(ex.en)}</div></div>`)
        .join("");
      div.innerHTML = `
        <span class="level-tag">${escapeHtml(word.level)}</span>
        <div class="solution-line"><span class="de">${colorizeGermanString(word.german)}</span> — <span class="en">${escapeHtml(word.english)}</span>${listenBtn(word.german)}</div>
        ${tenseHtml}
        ${relatedHtml}
        ${examplesHtml}
      `;
      container.appendChild(div);
    });
  }

  // ---------- Dashboard / mastery view ----------
  function renderDashboard() {
    const summaryEl = document.getElementById("dashboard-summary");
    const listEl = document.getElementById("dashboard-list");
    const searchEl = document.getElementById("dashboard-search");
    const streakExplainEl = document.getElementById("dashboard-streak-explain");

    if (streakExplainEl) {
      const dayWord = streak.streak === 1 ? "day" : "days";
      streakExplainEl.textContent = streak.streak > 0
        ? `🔥 You've practiced ${streak.streak} ${dayWord} in a row. Today you've answered ${streak.dailyGoalCount} of your ${streak.dailyGoalTarget}-question daily goal.`
        : "🔥 Your streak counts consecutive days you've answered at least one question. Start a quiz today to begin it!";
    }

    const counts = { New: 0, Learning: 0, Familiar: 0, Mastered: 0 };
    const rows = ALL_VOCAB.map((w) => {
      const box = wordBox(w);
      const label = masteryLabel(box);
      counts[label]++;
      return { word: w, label };
    });

    summaryEl.innerHTML = `
      <span class="mastery-pill new">New: ${counts.New}</span>
      <span class="mastery-pill learning">Learning: ${counts.Learning}</span>
      <span class="mastery-pill familiar">Familiar: ${counts.Familiar}</span>
      <span class="mastery-pill mastered">Mastered: ${counts.Mastered}</span>
    `;

    function draw(filterText) {
      const q = (filterText || "").trim().toLowerCase();
      const filtered = q
        ? rows.filter((r) => r.word.german.toLowerCase().includes(q) || r.word.english.toLowerCase().includes(q))
        : rows;
      const capped = filtered.slice(0, 300);
      listEl.innerHTML = "";
      capped.forEach((r) => {
        const div = document.createElement("div");
        div.className = "review-item";
        div.innerHTML = `<span>${colorizeGermanString(r.word.german)} — ${escapeHtml(r.word.english)}</span><span class="mastery-badge ${r.label.toLowerCase()}">${r.label}</span>`;
        listEl.appendChild(div);
      });
      if (filtered.length > capped.length) {
        const note = document.createElement("div");
        note.className = "hint";
        note.textContent = `Showing ${capped.length} of ${filtered.length} — refine your search to see more.`;
        listEl.appendChild(note);
      }
    }

    draw("");
    searchEl.value = "";
    searchEl.oninput = (e) => draw(e.target.value);
  }

  function showScreen(name) {
    currentScreenName = name;
    Object.values(screens).forEach((s) => s.classList.remove("active"));
    screens[name].classList.add("active");
  }

  // ---------- Cloze (fill-in-the-blank) helper ----------
  function escapeRegex(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

  function findClozeExample(word) {
    const core = word.article ? word.german.replace(new RegExp("^" + word.article + "\\s+"), "") : word.german;
    const token = escapeRegex(core);
    let re;
    try {
      re = new RegExp("(^|[^\\p{L}])(" + token + ")([^\\p{L}]|$)", "iu");
    } catch (e) {
      re = new RegExp("(^|\\W)(" + token + ")(\\W|$)", "i"); // fallback for older engines
    }
    for (const ex of word.exampleSentences || []) {
      const m = ex.de.match(re);
      if (m) {
        const idx = m.index + m[1].length;
        const matched = m[2];
        const blanked = ex.de.slice(0, idx) + "_____" + ex.de.slice(idx + matched.length);
        return { blanked, answerToken: matched, en: ex.en };
      }
    }
    return null;
  }

  // ---------- Quiz setup ----------
  function startQuiz() {
    const level = levelSelect.value;
    const count = parseInt(countSelect.value, 10);
    console.log("startQuiz - mode:", mode, "level:", level, "count:", count);

    let basePool = ALL_VOCAB.filter((w) => (level === "all" ? w.level !== "Business" : w.level === level));
    if (basePool.length === 0) basePool = ALL_VOCAB.slice();

    if (mode === "cloze") {
      pool = basePool.filter((w) => findClozeExample(w) !== null);
      if (pool.length === 0) {
        showNoQuestionsMessage("No fill-in-the-blank sentences available for this level.");
        return;
      }
    } else if (mode === "guess-article") {
      pool = basePool.filter((w) => w.wordType === "noun" && w.article);
      if (pool.length === 0) {
        showNoQuestionsMessage("No nouns available for this level.");
        return;
      }
    } else if (mode === "sentence-translate") {
      console.log("Processing sentence-translate mode, level:", level);
      console.log("SENTENCE_TRANSLATIONS:", SENTENCE_TRANSLATIONS);
      const tagLevel = (arr, lvl) => arr.map((s) => ({ ...s, level: lvl }));
      let sentences = [];

      if (level === "all") {
        sentences = tagLevel(SENTENCE_TRANSLATIONS.a1, "A1")
          .concat(tagLevel(SENTENCE_TRANSLATIONS.a2, "A2"))
          .concat(tagLevel(SENTENCE_TRANSLATIONS.b1, "B1"));
      } else {
        const levelLower = level.toLowerCase();
        sentences = tagLevel(SENTENCE_TRANSLATIONS[levelLower] || [], level);
      }
      
      console.log("sentences loaded:", sentences.length, sentences);
      if (sentences.length === 0) {
        showNoQuestionsMessage("No sentence translations available for this level.");
        return;
      }
      pool = sentences;
    } else {
      pool = basePool;
    }

    if (mode === "sentence-translate") {
      questions = shuffle(pool).slice(0, Math.min(10, pool.length));
      console.log("questions prepared:", questions.length, questions);
      window.sentenceQuestions = questions;
    } else {
      questions = pickQuestions(pool, Math.min(count, pool.length));
    }
    current = 0;
    score = 0;
    reviewLog = [];

    showScreen("quiz");
    renderQuestion();
    saveQuizState();
  }

  function saveQuizState() {
    saveAppState({
      quizMode: mode,
      quizLevel: levelSelect.value,
      quizCount: countSelect.value,
      quizQuestions: questions,
      quizCurrent: current,
      quizScore: score,
      quizReviewLog: reviewLog,
    });
  }

  function showNoQuestionsMessage(message) {
    showScreen("quiz");
    questionCounter.textContent = "";
    scoreChip.textContent = "";
    document.getElementById("streak-chip").textContent = "";
    progressFill.style.width = "0%";
    levelTag.textContent = "";
    promptSub.textContent = "";
    promptWord.textContent = message;
    answerArea.innerHTML = "";
    submitBtn.style.display = "none";
    feedback.style.display = "none";
    nextBtn.style.display = "block";
    nextBtn.textContent = "Back to Menu";
    nextBtn.onclick = () => { showScreen("setup"); saveAppState({}); };
  }

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  // Picks `size` questions out of a topic's full quiz pool, mixing difficulties evenly
  // when the pool is tagged (easy/medium/hard) and large enough to draw a real mix from —
  // otherwise falls back to shuffling whatever's there, so small/untagged quizzes (B1,
  // Verbs topics) behave exactly as before.
  function pickQuizQuestions(pool, size) {
    if (!pool || pool.length <= size) return shuffle(pool.slice());

    const bands = ["easy", "medium", "hard"];
    const byDifficulty = bands.map((d) => pool.filter((q) => q.difficulty === d));
    const isFullyTagged = byDifficulty.every((b) => b.length > 0) && byDifficulty.reduce((n, b) => n + b.length, 0) === pool.length;

    if (!isFullyTagged) return shuffle(pool.slice()).slice(0, size);

    const perBand = Math.floor(size / bands.length);
    let remainder = size - perBand * bands.length;
    const picked = [];
    byDifficulty.forEach((band) => {
      const take = perBand + (remainder > 0 ? 1 : 0);
      if (remainder > 0) remainder--;
      picked.push(...shuffle(band.slice()).slice(0, take));
    });
    return shuffle(picked);
  }

  // ---------- Text-to-speech (listening mode) ----------
  let cachedVoices = [];
  if (window.speechSynthesis) {
    const loadVoices = () => { cachedVoices = window.speechSynthesis.getVoices(); };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    // Some mobile Chrome builds only populate getVoices() after the engine has been
    // touched by a real user gesture — re-check on the very first tap anywhere.
    document.addEventListener("click", loadVoices, { once: true });
  }

  function speakGerman(text) {
    if (!window.speechSynthesis) return;
    try {
      const synth = window.speechSynthesis;
      // Mobile Chrome (iOS and Android) can silently drop the new utterance if cancel()
      // and speak() fire back-to-back — cancel() is async under the hood. Only cancel
      // when something is actually queued, and let its cleanup finish on the next tick
      // before speaking. iOS WebKit (which Chrome-on-iPhone also runs on) can also leave
      // the engine "paused" after a focus/navigation change, so force-resume first.
      const wasBusy = synth.speaking || synth.pending;
      if (wasBusy) synth.cancel();
      synth.resume();

      const speakNow = () => {
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = "de-DE";
        utter.rate = 0.9;
        utter.volume = 1;
        const voices = synth.getVoices().length ? synth.getVoices() : cachedVoices;
        const deVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("de"));
        if (deVoice) utter.voice = deVoice;
        synth.speak(utter);
      };
      if (wasBusy) setTimeout(speakNow, 50);
      else speakNow();
    } catch (e) { /* speech synthesis unsupported/blocked, ignore */ }
  }

  // Small inline 🔊 button next to any German text, wired via the delegated
  // ".listen-btn" click listener below (keeps every call site to one line).
  function listenBtn(germanText) {
    if (!window.speechSynthesis || !germanText) return "";
    return `<button type="button" class="listen-btn" data-speak="${escapeHtml(germanText)}" title="Listen" aria-label="Listen">🔊</button>`;
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".listen-btn");
    if (btn) speakGerman(btn.dataset.speak);
  });

  // ---------- Speech-to-text (speak your answer) ----------
  function speechRecognitionCtor() {
    return window.SpeechRecognition || window.webkitSpeechRecognition || null;
  }

  // Adds a 🎤 button after `input` that fills it with what the student says.
  // No-ops (adds nothing) when the browser doesn't support SpeechRecognition.
  function attachMicButton(input) {
    const Recognition = speechRecognitionCtor();
    if (!Recognition) return;

    // Wrap the input in a flex row so the mic button sits inline beside it
    // instead of wrapping below (the input is styled at width:100%).
    const row = document.createElement("div");
    row.className = "answer-row";
    input.insertAdjacentElement("beforebegin", row);
    row.appendChild(input);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mic-btn";
    btn.title = "Speak your answer";
    btn.setAttribute("aria-label", "Speak your answer");
    btn.textContent = "🎤";
    row.appendChild(btn);

    let recognizing = false;
    btn.addEventListener("click", () => {
      if (recognizing) return;
      const recognition = new Recognition();
      recognition.lang = "de-DE";
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognizing = true;
      btn.textContent = "🎙️";
      btn.classList.add("listening");
      recognition.onresult = (e) => {
        input.value = e.results[0][0].transcript;
        input.focus();
      };
      recognition.onerror = () => {};
      recognition.onend = () => {
        recognizing = false;
        btn.textContent = "🎤";
        btn.classList.remove("listening");
      };
      recognition.start();
    });
  }

  // ---------- Rendering a question ----------
  function renderQuestion() {
    answered = false;
    feedback.style.display = "none";
    feedback.innerHTML = "";
    nextBtn.style.display = "none";
    submitBtn.style.display = "none";
    answerArea.innerHTML = "";
    promptWord.innerHTML = "";
    promptWord.classList.toggle("prompt-sentence", mode === "sentence-translate");

    const word = questions[current];
    console.log("renderQuestion - mode:", mode, "word:", word);
    questionCounter.textContent = `Question ${current + 1} / ${questions.length}`;
    scoreChip.textContent = `Score: ${score}`;
    progressFill.style.width = `${(current / questions.length) * 100}%`;
    
    if (mode === "sentence-translate") {
      levelTag.textContent = word.level || "";
      currentSentence = word;
      console.log("Sentence mode - currentSentence:", currentSentence);
    } else {
      levelTag.textContent = word.level;
    }

    if (mode === "guess-article") {
      promptSub.textContent = "Which article does this noun take?";
      const bare = word.german.slice(word.article.length + 1);
      promptWord.textContent = bare;
      promptWord.insertAdjacentHTML("beforeend", listenBtn(bare));
      renderGuessArticle(word);
    } else if (mode === "mc-de-en") {
      promptSub.textContent = "What does this German word mean?";
      promptWord.innerHTML = colorizeGermanString(word.german) + listenBtn(word.german);
      renderMultipleChoice(word);
    } else if (mode === "mc-en-de") {
      promptSub.textContent = "Which German word matches this?";
      promptWord.textContent = word.english;
      renderMultipleChoiceGerman(word);
    } else if (mode === "type-de-en") {
      promptSub.textContent = "Type the English translation";
      promptWord.innerHTML = colorizeGermanString(word.german) + listenBtn(word.german);
      renderTypedInput(word, "e.g. house");
    } else if (mode === "type-en-de") {
      promptSub.textContent = "Type the German word (include the article, e.g. 'das Haus')"
        + (speechRecognitionCtor() ? ", or tap 🎤 and say it" : "");
      promptWord.textContent = word.english;
      renderTypedInput(word, "e.g. das Haus");
    } else if (mode === "flashcard") {
      promptSub.textContent = "Flip the card, then rate yourself honestly";
      promptWord.innerHTML = colorizeGermanString(word.german) + listenBtn(word.german);
      renderFlashcard(word);
    } else if (mode === "cloze") {
      promptSub.textContent = "Fill in the missing German word";
      promptWord.textContent = "";
      renderCloze(word);
    } else if (mode === "listening-mc") {
      promptSub.textContent = "Listen, then pick the correct meaning";
      renderListening(word);
    } else if (mode === "sentence-translate") {
      promptSub.textContent = "Translate this sentence into German";
      promptWord.textContent = currentSentence.en;
      renderSentenceTranslateInput(currentSentence);
    }
  }

  function renderSentenceTranslateInput(sentence) {
    console.log("renderSentenceTranslateInput called with:", sentence);
    const area = document.getElementById("answer-area");
    if (!area) {
      console.error("answer-area not found");
      return;
    }
    area.innerHTML = "";
    const inp = document.createElement("textarea");
    inp.className = "answer-input";
    inp.placeholder = "Write your German translation...";
    inp.style.minHeight = "80px";
    inp.style.fontFamily = "inherit";
    inp.style.width = "100%";
    inp.style.padding = "8px";
    inp.style.border = "1px solid #ccc";
    area.appendChild(inp);
    submitBtn.style.display = "block";
    submitBtn.onclick = () => handleSentenceTranslateSubmit(inp, sentence);
    inp.focus();
    console.log("renderSentenceTranslateInput complete");
  }

  function handleSentenceTranslateSubmit(inp, sentence) {
    const userAnswer = inp.value.trim();
    if (!userAnswer) {
      feedback.textContent = "Please enter a translation.";
      feedback.style.display = "block";
      return;
    }
    const normalize = (s) => s.toLowerCase().replace(/[.,!?;:]/g, "").replace(/\s+/g, " ").trim();
    const isCorrect = normalize(userAnswer) === normalize(sentence.de);
    recordAnswer(isCorrect);
    showSentenceTranslateFeedback(userAnswer, sentence, isCorrect);
    submitBtn.style.display = "none";
    nextBtn.style.display = "block";
    nextBtn.textContent = current + 1 < questions.length ? "Next Question →" : "See Results →";
    nextBtn.onclick = advance;
    inp.disabled = true;
    saveQuizState();
  }

  function showSentenceTranslateFeedback(userAnswer, sentence, isCorrect) {
    feedback.className = "feedback " + (isCorrect ? "correct" : "incorrect");
    feedback.innerHTML = `
      <strong>${isCorrect ? "✓ Correct!" : "✗ Not quite"}</strong>
      <div style="margin-top:8px;">
        <div><strong>Your answer:</strong> ${escapeHtml(userAnswer)}</div>
        <div style="margin-top:6px;"><strong>Correct answer:</strong> ${escapeHtml(sentence.de)}</div>
      </div>
    `;
    feedback.style.display = "block";
  }

  function renderGuessArticle(word) {
    const options = shuffle(["der", "die", "das"]);
    const wrap = document.createElement("div");
    wrap.className = "choices";
    options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.className = "choice-btn";
      const cls = opt === "der" ? "art-der" : opt === "die" ? "art-die" : "art-das";
      btn.innerHTML = `<span class="article-tag ${cls}">${opt}</span>`;
      btn.dataset.opt = opt;
      btn.addEventListener("click", () => handleGuessArticleAnswer(btn, opt, word, wrap));
      wrap.appendChild(btn);
    });
    answerArea.appendChild(wrap);
  }

  function handleGuessArticleAnswer(btn, chosen, word, wrap) {
    if (answered) return;
    answered = true;
    const correct = chosen === word.article;
    [...wrap.children].forEach((c) => {
      c.disabled = true;
      if (c.dataset.opt === word.article) c.classList.add("correct");
    });
    if (!correct) btn.classList.add("incorrect");
    if (correct) score++;
    logAndShowFeedback(correct, word, chosen);
  }

  function renderMultipleChoice(word) {
    const distractors = shuffle(
      pool.filter((w) => w !== word).map((w) => w.english)
    ).slice(0, 3);
    const options = shuffle([word.english, ...distractors]);

    const wrap = document.createElement("div");
    wrap.className = "choices";
    options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.className = "choice-btn";
      btn.textContent = opt;
      btn.addEventListener("click", () => handleMultipleChoiceAnswer(btn, opt, word, wrap));
      wrap.appendChild(btn);
    });
    answerArea.appendChild(wrap);
  }

  function handleMultipleChoiceAnswer(btn, chosen, word, wrap) {
    if (answered) return;
    answered = true;
    const correct = chosen === word.english;
    [...wrap.children].forEach((c) => {
      c.disabled = true;
      if (c.textContent === word.english) c.classList.add("correct");
    });
    if (!correct) btn.classList.add("incorrect");
    if (correct) score++;
    logAndShowFeedback(correct, word, chosen);
  }

  function renderMultipleChoiceGerman(word) {
    const distractors = shuffle(
      pool.filter((w) => w !== word).map((w) => w.german)
    ).slice(0, 3);
    const options = shuffle([word.german, ...distractors]);

    const wrap = document.createElement("div");
    wrap.className = "choices";
    options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.className = "choice-btn";
      btn.innerHTML = colorizeGermanString(opt);
      btn.dataset.opt = opt;
      btn.addEventListener("click", () => handleMultipleChoiceGermanAnswer(btn, opt, word, wrap));
      wrap.appendChild(btn);
    });
    answerArea.appendChild(wrap);
  }

  function handleMultipleChoiceGermanAnswer(btn, chosen, word, wrap) {
    if (answered) return;
    answered = true;
    const correct = chosen === word.german;
    [...wrap.children].forEach((c) => {
      c.disabled = true;
      if (c.dataset.opt === word.german) c.classList.add("correct");
    });
    if (!correct) btn.classList.add("incorrect");
    if (correct) score++;
    logAndShowFeedback(correct, word, chosen);

    function options_matches(el, target) {
      return el.textContent.replace(/\s+/g, " ").trim() === target;
    }
  }

  function renderFlashcard(word) {
    const wrap = document.createElement("div");
    wrap.className = "flashcard";

    const back = document.createElement("div");
    back.className = "flashcard-translation";
    back.style.display = "none";
    back.textContent = word.english;
    wrap.appendChild(back);

    const flipBtn = document.createElement("button");
    flipBtn.className = "secondary-btn";
    flipBtn.style.width = "100%";
    flipBtn.style.marginTop = "14px";
    flipBtn.textContent = "Show Answer";

    const actions = document.createElement("div");
    actions.className = "flashcard-actions";
    actions.style.display = "none";

    const stillBtn = document.createElement("button");
    stillBtn.className = "secondary-btn";
    stillBtn.textContent = "😕 Still Learning";
    const gotBtn = document.createElement("button");
    gotBtn.className = "primary-btn";
    gotBtn.textContent = "✅ Got It";

    stillBtn.addEventListener("click", () => rate(false));
    gotBtn.addEventListener("click", () => rate(true));

    actions.appendChild(stillBtn);
    actions.appendChild(gotBtn);

    flipBtn.addEventListener("click", () => {
      back.style.display = "block";
      actions.style.display = "flex";
      flipBtn.style.display = "none";
    });

    wrap.appendChild(flipBtn);
    wrap.appendChild(actions);
    answerArea.appendChild(wrap);

    function rate(correct) {
      if (answered) return;
      answered = true;
      if (correct) score++;
      logAndShowFeedback(correct, word, null);
    }
  }

  function renderCloze(word) {
    const info = findClozeExample(word);
    if (!info) {
      // Shouldn't happen since the pool was pre-filtered, but guard anyway.
      answered = true;
      logAndShowFeedback(false, word, null);
      return;
    }

    const sentenceBox = document.createElement("div");
    sentenceBox.className = "example";
    sentenceBox.innerHTML = `<div class="de">${escapeHtml(info.blanked)}</div><div class="en">${escapeHtml(info.en)}</div>`;
    answerArea.appendChild(sentenceBox);

    const input = document.createElement("input");
    input.type = "text";
    input.className = "answer-input";
    input.placeholder = "Type the missing word";
    input.autocomplete = "off";
    input.autocapitalize = "off";
    input.spellcheck = false;
    input.style.marginTop = "12px";
    answerArea.appendChild(input);
    attachMicButton(input);

    const hint = document.createElement("div");
    hint.className = "hint";
    hint.textContent = "Minor spelling differences (umlauts like ae/ä) are accepted."
      + (speechRecognitionCtor() ? " Tap 🎤 to answer by speaking." : "");
    answerArea.appendChild(hint);

    submitBtn.style.display = "block";
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); submitBtn.click(); }
    });
    setTimeout(() => input.focus(), 50);

    submitBtn.onclick = () => {
      if (answered) return;
      answered = true;
      submitBtn.style.display = "none";
      const raw = input.value || "";
      const correct = isAnswerCorrect(raw, info.answerToken, true);
      input.classList.add(correct ? "correct" : "incorrect");
      input.disabled = true;
      if (correct) score++;
      logAndShowFeedback(correct, word, raw);
    };
  }

  function renderListening(word) {
    const playBtn = document.createElement("button");
    playBtn.className = "secondary-btn";
    playBtn.style.marginBottom = "14px";
    playBtn.textContent = window.speechSynthesis ? "🔊 Play Word" : "🔇 Audio not supported in this browser";
    playBtn.disabled = !window.speechSynthesis;
    playBtn.addEventListener("click", () => speakGerman(word.german));
    promptWord.appendChild(playBtn);

    renderMultipleChoice(word);
    speakGerman(word.german);
  }

  function renderTypedInput(word, placeholder) {
    const input = document.createElement("input");
    input.type = "text";
    input.className = "answer-input";
    input.placeholder = placeholder;
    input.autocomplete = "off";
    input.autocapitalize = "off";
    input.spellcheck = false;
    input.id = "typed-answer";
    answerArea.appendChild(input);
    if (mode === "type-en-de") attachMicButton(input);

    const hint = document.createElement("div");
    hint.className = "hint";
    hint.textContent = "Minor spelling differences (umlauts like ae/ä, missing article) are accepted.";
    answerArea.appendChild(hint);

    submitBtn.style.display = "block";
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        submitBtn.click();
      }
    });
    setTimeout(() => input.focus(), 50);

    submitBtn.onclick = () => {
      if (answered) return;
      answered = true;
      submitBtn.style.display = "none";
      const raw = input.value || "";
      const targetAnswer = mode === "type-de-en" ? word.english : word.german;
      const correct = isAnswerCorrect(raw, targetAnswer, mode === "type-en-de");
      input.classList.add(correct ? "correct" : "incorrect");
      input.disabled = true;
      if (correct) score++;
      logAndShowFeedback(correct, word, raw);
    };
  }

  // ---------- Answer checking with tolerant spelling ----------
  function stripArticle(s) {
    return s.replace(/^(der|die|das|ein|eine|einen|einem|einer|eines|the|a|an)\s+/i, "");
  }

  function normalize(s, isGerman) {
    let t = (s || "").trim().toLowerCase();
    t = stripArticle(t);
    // normalize umlaut variants (ä/ae, ö/oe, ü/ue, ß/ss) so either spelling matches
    t = t
      .replace(/ä/g, "a").replace(/ae/g, "a")
      .replace(/ö/g, "o").replace(/oe/g, "o")
      .replace(/ü/g, "u").replace(/ue/g, "u")
      .replace(/ß/g, "s").replace(/ss/g, "s");
    t = t.replace(/[^a-z0-9]/g, ""); // strip punctuation/spaces
    return t;
  }

  function levenshtein(a, b) {
    const m = a.length, n = b.length;
    if (m === 0) return n;
    if (n === 0) return m;
    const dp = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        dp[i][j] = a[i - 1] === b[j - 1]
          ? dp[i - 1][j - 1]
          : 1 + Math.min(dp[i - 1][j - 1], dp[i - 1][j], dp[i][j - 1]);
      }
    }
    return dp[m][n];
  }

  function isAnswerCorrect(guessRaw, answerRaw, isGerman) {
    const guess = normalize(guessRaw, isGerman);
    const answer = normalize(answerRaw, isGerman);
    if (!guess) return false;
    if (guess === answer) return true;
    // allow one small typo on reasonably long words
    const maxLen = Math.max(guess.length, answer.length);
    if (maxLen >= 5 && levenshtein(guess, answer) <= 1) return true;
    if (maxLen >= 9 && levenshtein(guess, answer) <= 2) return true;
    return false;
  }

  // ---------- Feedback panel ----------
  function logAndShowFeedback(correct, word, userAnswer) {
    reviewLog.push({ word, correct, userAnswer });
    recordAnswer(word, correct);

    const banner = document.createElement("div");
    banner.className = "feedback-banner " + (correct ? "correct" : "incorrect");
    banner.textContent = correct ? "✓ Correct!" : "✗ Not quite";

    const solution = document.createElement("div");
    solution.className = "solution-line";
    solution.innerHTML = `<span class="de">${colorizeGermanString(word.german)}</span> — <span class="en">${escapeHtml(word.english)}</span>${listenBtn(word.german)}`;

    const related = document.createElement("div");
    related.className = "related-line";
    if (word.related && word.related.length) {
      related.textContent = "Related: " + word.related.join(" · ");
    }

    const tenseHtml = verbTenseHtml(word);
    const tenseWrap = document.createElement("div");
    tenseWrap.innerHTML = tenseHtml;
    const tense = tenseWrap.firstElementChild;

    const examplesTitle = document.createElement("div");
    examplesTitle.className = "block-title";
    examplesTitle.textContent = "Example sentences";

    const examplesWrap = document.createElement("div");
    (word.exampleSentences || []).forEach((ex) => {
      const div = document.createElement("div");
      div.className = "example";
      div.innerHTML = `<div class="de">${escapeHtml(ex.de)}${articleHint(word, ex.de)}${listenBtn(ex.de)}</div><div class="en">${escapeHtml(ex.en)}</div>`;
      examplesWrap.appendChild(div);
    });

    feedback.innerHTML = "";
    feedback.appendChild(banner);
    feedback.appendChild(solution);
    if (tense) feedback.appendChild(tense);
    if (related.textContent) feedback.appendChild(related);
    feedback.appendChild(examplesTitle);
    feedback.appendChild(examplesWrap);

    if (word.practiceQuestion) {
      const qTitle = document.createElement("div");
      qTitle.className = "block-title";
      qTitle.textContent = "Try this question";
      const qDiv = document.createElement("div");
      qDiv.className = "example question-example";
      qDiv.innerHTML = `<div class="de">${escapeHtml(word.practiceQuestion.de)}${listenBtn(word.practiceQuestion.de)}</div><div class="en">${escapeHtml(word.practiceQuestion.en)}</div>`;
      feedback.appendChild(qTitle);
      feedback.appendChild(qDiv);
    }

    feedback.style.display = "block";
    scoreChip.textContent = `Score: ${score}`;
    document.getElementById("streak-chip").textContent = `🔥 ${streak.streak}`;
    nextBtn.style.display = "block";
    nextBtn.textContent = current + 1 < questions.length ? "Next Question →" : "See Results →";
    nextBtn.onclick = advance;
    saveQuizState();
  }

  function escapeHtml(s) {
    return (s || "").replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[c]));
  }

  function advance() {
    current++;
    if (current >= questions.length) {
      showResults();
    } else {
      renderQuestion();
      saveQuizState();
    }
  }

  // ---------- Results ----------
  function showResults() {
    progressFill.style.width = "100%";
    showScreen("results");
    saveQuizState();
    resultsScore.textContent = `${score} / ${questions.length}`;
    const pct = Math.round((score / questions.length) * 100);
    resultsSub.textContent = pct >= 80 ? "Ausgezeichnet! Excellent work!" :
      pct >= 50 ? "Gut gemacht! Keep practicing." : "Weiter üben! Practice makes perfect.";

    reviewList.innerHTML = "";
    reviewLog.forEach((entry) => {
      const row = document.createElement("div");
      row.className = "review-item" + (entry.correct ? "" : " wrong");
      row.innerHTML = `<span>${colorizeGermanString(entry.word.german)} — ${escapeHtml(entry.word.english)}</span><span class="mark">${entry.correct ? "✓" : "✗"}</span>`;
      reviewList.appendChild(row);
    });
  }

  // ---------- Resume-on-refresh: restore whatever screen was open last ----------
  function restoreAppState() {
    let state;
    try { state = JSON.parse(localStorage.getItem(APP_STATE_KEY) || "null"); } catch (e) { state = null; }
    if (!state || !state.screen) return;

    try {
      switch (state.screen) {
        case "learn":
          showScreen("learn");
          renderLearnList();
          break;

        case "dashboard":
          showScreen("dashboard");
          renderDashboard();
          break;

        case "grammar": {
          showScreen("grammar");
          renderGrammarTopics();
          if (state.grammarLevelId) {
            const levels = typeof GRAMMAR_LEVELS !== "undefined" ? GRAMMAR_LEVELS : [];
            const level = levels.find((l) => l.id === state.grammarLevelId);
            if (level) {
              renderGrammarLevelTopics(level);
              if (state.grammarTopicId) {
                const topic = (level.topics || []).find((t) => t.id === state.grammarTopicId);
                if (topic) renderGrammarTopicDetail(topic, level);
              }
            }
          }
          break;
        }

        case "verbs": {
          showScreen("verbs");
          renderVerbsTopics();
          if (state.verbsTopicId) {
            const topics = typeof VERB_TOPICS !== "undefined" ? VERB_TOPICS : [];
            const topic = topics.find((t) => t.id === state.verbsTopicId);
            if (topic) renderVerbsTopicDetail(topic);
          }
          break;
        }

        case "trennbare":
          showScreen("verbs");
          renderVerbsTopics();
          showScreen("trennbare");
          renderTrennbareList();
          break;

        case "quiz": {
          if (!state.quizQuestions || !state.quizQuestions.length) break;
          mode = state.quizMode;
          if (state.quizLevel) levelSelect.value = state.quizLevel;
          if (state.quizCount) countSelect.value = String(state.quizCount);
          questions = state.quizQuestions;
          current = Math.min(state.quizCurrent || 0, questions.length - 1);
          score = state.quizScore || 0;
          reviewLog = state.quizReviewLog || [];
          showScreen("quiz");
          renderQuestion();
          break;
        }

        case "results": {
          if (!state.quizQuestions || !state.quizQuestions.length) break;
          mode = state.quizMode;
          questions = state.quizQuestions;
          score = state.quizScore || 0;
          reviewLog = state.quizReviewLog || [];
          showResults();
          break;
        }

        case "topicQuiz": {
          if (!state.topicQuizQuestions || !state.topicQuizQuestions.length || !state.topicQuizTopicId) break;
          const topic = findTopicById(state.topicQuizTopicId, state.topicQuizScreenName);
          if (!topic) break;
          topicQuizContext = { screenName: state.topicQuizScreenName, topic };
          topicQuizQuestions = state.topicQuizQuestions;
          topicQuizCurrent = Math.min(state.topicQuizCurrent || 0, topicQuizQuestions.length - 1);
          topicQuizScore = state.topicQuizScore || 0;
          topicQuizReview = state.topicQuizReview || [];
          showScreen("topicQuiz");
          renderTopicQuizQuestion();
          break;
        }

        case "topicQuizResults": {
          if (!state.topicQuizQuestions || !state.topicQuizQuestions.length || !state.topicQuizTopicId) break;
          const topic = findTopicById(state.topicQuizTopicId, state.topicQuizScreenName);
          if (!topic) break;
          topicQuizContext = { screenName: state.topicQuizScreenName, topic };
          topicQuizQuestions = state.topicQuizQuestions;
          topicQuizScore = state.topicQuizScore || 0;
          topicQuizReview = state.topicQuizReview || [];
          showTopicQuizResults();
          break;
        }

        case "exams": {
          showScreen("exams");
          renderExamLevels();
          if (state.examsLevel) renderExamList(state.examsLevel);
          break;
        }

        case "examRun": {
          if (!state.examId) break;
          const exam = (typeof EXAMS !== "undefined" ? EXAMS : []).find((e) => e.id === state.examId);
          if (!exam) break;
          examState = {
            exam,
            partIndex: Math.min(state.examPartIndex || 0, exam.parts.length - 1),
            score: state.examScore || {},
            review: state.examReview || [],
          };
          showScreen("examRun");
          renderExamPart();
          break;
        }

        case "examResults": {
          if (!state.examId) break;
          const exam = (typeof EXAMS !== "undefined" ? EXAMS : []).find((e) => e.id === state.examId);
          if (!exam) break;
          examState = {
            exam,
            partIndex: exam.parts.length,
            score: state.examScore || {},
            review: state.examReview || [],
          };
          showExamResults();
          break;
        }

        case "speaking": {
          showScreen("speaking");
          renderSpeakingLevels();
          if (state.speakingLevel) renderSpeakingList(state.speakingLevel);
          break;
        }

        case "speakingRun": {
          if (!state.speakingId) break;
          const scenario = (typeof SPEAKING_SCENARIOS !== "undefined" ? SPEAKING_SCENARIOS : []).find((s) => s.id === state.speakingId);
          if (!scenario) break;
          speakingState = {
            scenario,
            turnIndex: Math.min(state.speakingTurnIndex || 0, scenario.turns.length - 1),
            results: state.speakingResults || [],
          };
          showScreen("speakingRun");
          renderSpeakingTurn();
          break;
        }

        case "speakingResults": {
          if (!state.speakingId) break;
          const scenario = (typeof SPEAKING_SCENARIOS !== "undefined" ? SPEAKING_SCENARIOS : []).find((s) => s.id === state.speakingId);
          if (!scenario) break;
          speakingState = {
            scenario,
            turnIndex: scenario.turns.length,
            results: state.speakingResults || [],
          };
          showSpeakingResults();
          break;
        }

        case "reading": {
          showScreen("reading");
          renderReadingLevels();
          break;
        }

        case "readingRun": {
          if (!state.readingPhrases || !state.readingPhrases.length) break;
          readingState = {
            level: state.readingLevel,
            phrases: state.readingPhrases,
            index: Math.min(state.readingIndex || 0, state.readingPhrases.length - 1),
            results: state.readingResults || [],
          };
          showScreen("readingRun");
          renderReadingPhrase();
          break;
        }

        case "readingResults": {
          if (!state.readingPhrases || !state.readingPhrases.length) break;
          readingState = {
            level: state.readingLevel,
            phrases: state.readingPhrases,
            index: state.readingPhrases.length,
            results: state.readingResults || [],
          };
          showReadingResults();
          break;
        }

        case "prepositions": {
          showScreen("prepositions");
          break;
        }

        case "prepositionsRun": {
          if (!state.prepQuestions || !state.prepQuestions.length) break;
          prepState = {
            questions: state.prepQuestions,
            index: Math.min(state.prepIndex || 0, state.prepQuestions.length - 1),
            score: state.prepScore || 0,
            review: state.prepReview || [],
          };
          showScreen("prepositionsRun");
          renderPrepositionsQuestion();
          break;
        }

        case "prepositionsResults": {
          if (!state.prepQuestions || !state.prepQuestions.length) break;
          prepState = {
            questions: state.prepQuestions,
            index: state.prepQuestions.length,
            score: state.prepScore || 0,
            review: state.prepReview || [],
          };
          showPrepositionsResults();
          break;
        }

        default:
          break; // "setup" — nothing to restore, it's already the default screen
      }
    } catch (e) {
      console.error("Failed to restore previous screen:", e);
    }
  }

  restoreAppState();
})();
