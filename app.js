(function () {
  const curriculum = window.ALLTRAIN_IAIDO_CURRICULUM;
  const storageKey = "alltrain-iaido-prototype";
  let memoryState = null;

  if (!curriculum) {
    document.body.innerHTML = `
      <main class="startup-error">
        <h1>AllTrain could not load the Iaido curriculum.</h1>
        <p>Start the local server with <code>node server.js</code>, then open <code>http://localhost:5173</code>.</p>
      </main>
    `;
    return;
  }

  const state = loadState();
  const screens = {
    dashboard: document.querySelector("#dashboard"),
    lesson: document.querySelector("#lesson"),
    library: document.querySelector("#library"),
    progress: document.querySelector("#progress"),
    sensei: document.querySelector("#sensei")
  };

  const setupScreen = document.querySelector("#setup-screen");
  const appScreen = document.querySelector("#app-screen");
  const screenTitle = document.querySelector("#screen-title");
  const phaseLabel = document.querySelector("#phase-label");

  document.querySelector("#goal-form").addEventListener("submit", handleGoalSubmit);
  document.querySelector("#reset-button").addEventListener("click", resetPath);

  document.querySelectorAll(".nav-item").forEach((button) => {
    button.addEventListener("click", () => showScreen(button.dataset.screen));
  });

  if (state.profile) {
    showApp();
  }

  function loadState() {
    const stored = safeStorageGet();

    if (!stored) {
      return {
        profile: null,
        completedLessons: [],
        logs: [],
        activeScreen: "dashboard"
      };
    }

    try {
      return JSON.parse(stored);
    } catch (_error) {
      return {
        profile: null,
        completedLessons: [],
        logs: [],
        activeScreen: "dashboard"
      };
    }
  }

  function saveState() {
    const serialized = JSON.stringify(state);
    memoryState = serialized;
    safeStorageSet(serialized);
  }

  function handleGoalSubmit(event) {
    event.preventDefault();

    const goal = document.querySelector("#goal-input").value.trim() || "Build a disciplined Iaido foundation";
    const limitations = document
      .querySelector("#limitations-input")
      .value.split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    state.profile = {
      goal,
      experience: document.querySelector("#experience-input").value,
      frequency: Number(document.querySelector("#frequency-input").value),
      equipment: document.querySelector("#equipment-input").value,
      context: document.querySelector("#context-input").value,
      limitations,
      startedAt: new Date().toISOString()
    };
    state.completedLessons = [];
    state.logs = [];
    state.activeScreen = "dashboard";

    saveState();
    showApp();
  }

  function showApp() {
    setupScreen.classList.add("hidden");
    appScreen.classList.remove("hidden");
    renderAll();
    showScreen(state.activeScreen || "dashboard");
  }

  function showScreen(screenName) {
    state.activeScreen = screenName;
    saveState();

    Object.entries(screens).forEach(([name, element]) => {
      element.classList.toggle("active-screen", name === screenName);
    });

    document.querySelectorAll(".nav-item").forEach((button) => {
      button.classList.toggle("active", button.dataset.screen === screenName);
    });

    const titles = {
      dashboard: "Dashboard",
      lesson: "Daily Lesson",
      library: "Technique Library",
      progress: "Progress",
      sensei: "AI Sensei"
    };

    screenTitle.textContent = titles[screenName];
  }

  function renderAll() {
    const lesson = getCurrentLesson();
    const technique = getTechnique(lesson.techniqueId);
    const phase = getPhase(technique.phaseId);

    phaseLabel.textContent = phase.name;
    renderDashboard(lesson, technique, phase);
    renderLesson(lesson, technique, phase);
    renderLibrary();
    renderProgress();
    renderSensei(lesson, technique);
  }

  function getCurrentLesson() {
    const next = curriculum.lessons.find((lesson) => !state.completedLessons.includes(lesson.id));
    return next || curriculum.lessons[curriculum.lessons.length - 1];
  }

  function getTechnique(techniqueId) {
    return curriculum.techniques.find((technique) => technique.id === techniqueId);
  }

  function getPhase(phaseId) {
    return curriculum.phases.find((phase) => phase.id === phaseId);
  }

  function getCompletionPercent() {
    return Math.round((state.completedLessons.length / curriculum.lessons.length) * 100);
  }

  function renderDashboard(lesson, technique, phase) {
    screens.dashboard.innerHTML = `
      <div class="dashboard-grid">
        <article class="hero-panel">
          <p class="eyebrow">${curriculum.martialArt.name}</p>
          <h3>${escapeHtml(state.profile.goal)}</h3>
          <p>${curriculum.martialArt.description}</p>
          <div class="metric-row">
            <div>
              <strong>${state.completedLessons.length}/${curriculum.lessons.length}</strong>
              <span>Lessons</span>
            </div>
            <div>
              <strong>${getCompletionPercent()}%</strong>
              <span>Path</span>
            </div>
            <div>
              <strong>${state.profile.frequency}x</strong>
              <span>Weekly</span>
            </div>
          </div>
        </article>

        <article class="today-panel">
          <p class="eyebrow">Today</p>
          <h3>${lesson.title}</h3>
          <p>${lesson.objective}</p>
          <div class="lesson-meta">
            <span>${technique.name}</span>
            <span>${phase.name}</span>
            <span>${lesson.estimatedMinutes} min</span>
          </div>
          <button class="primary-action" type="button" data-action="start-lesson">Start Lesson</button>
        </article>
      </div>

      <section class="band">
        <div>
          <p class="eyebrow">Sensei note</p>
          <h3>${getCoachHeadline()}</h3>
          <p>${getCoachNote(lesson, technique)}</p>
        </div>
      </section>
    `;

    screens.dashboard.querySelector("[data-action='start-lesson']").addEventListener("click", () => showScreen("lesson"));
  }

  function renderLesson(lesson, technique, phase) {
    const isCompleted = state.completedLessons.includes(lesson.id);

    screens.lesson.innerHTML = `
      <div class="lesson-layout">
        <article class="lesson-main">
          <p class="eyebrow">Day ${lesson.day} / ${phase.name}</p>
          <h3>${lesson.title}</h3>
          <p>${lesson.objective}</p>

          ${renderList("Warmup", lesson.warmup)}
          ${renderList("Practice Steps", lesson.instructions)}
          ${renderList("Drills", lesson.drills)}
          ${renderList("Common Mistakes", technique.commonMistakes)}
          ${renderList("Safety", technique.safetyNotes)}
        </article>

        <aside class="checkin-panel">
          <p class="eyebrow">Check in</p>
          <h3>${isCompleted ? "Lesson complete" : "Log your practice"}</h3>
          <p>${lesson.reflectionPrompt}</p>
          <label>
            Difficulty
            <input id="difficulty-rating" type="range" min="1" max="5" value="3">
          </label>
          <label>
            Confidence
            <input id="confidence-rating" type="range" min="1" max="5" value="3">
          </label>
          <label>
            Notes
            <textarea id="practice-notes" rows="4" placeholder="What felt clear? What needs review?"></textarea>
          </label>
          <button class="primary-action" type="button" data-action="complete-lesson">
            ${isCompleted ? "Log Another Note" : "Complete Lesson"}
          </button>
        </aside>
      </div>
    `;

    screens.lesson.querySelector("[data-action='complete-lesson']").addEventListener("click", () => completeLesson(lesson.id));
  }

  function renderLibrary() {
    const cards = curriculum.techniques
      .map((technique) => {
        const phase = getPhase(technique.phaseId);
        return `
          <article class="library-card">
            <div>
              <p class="eyebrow">${technique.category}</p>
              <h3>${technique.name}</h3>
              <p>${technique.description}</p>
            </div>
            <div class="lesson-meta">
              <span>${phase.name}</span>
              <span>Difficulty ${technique.difficulty}/5</span>
            </div>
          </article>
        `;
      })
      .join("");

    screens.library.innerHTML = `<div class="library-grid">${cards}</div>`;
  }

  function renderProgress() {
    const latestLog = state.logs[state.logs.length - 1];
    const averageConfidence = average(state.logs.map((log) => log.confidenceRating));
    const averageDifficulty = average(state.logs.map((log) => log.difficultyRating));

    screens.progress.innerHTML = `
      <div class="progress-layout">
        <article class="progress-summary">
          <p class="eyebrow">Path readiness</p>
          <h3>${getCompletionPercent()}% through the beginner sequence</h3>
          <div class="progress-track">
            <span style="width: ${getCompletionPercent()}%"></span>
          </div>
          <p>${getReadinessMessage()}</p>
        </article>

        <article class="stat-panel">
          <strong>${state.logs.length}</strong>
          <span>Practice logs</span>
        </article>
        <article class="stat-panel">
          <strong>${averageConfidence || "-"}</strong>
          <span>Avg confidence</span>
        </article>
        <article class="stat-panel">
          <strong>${averageDifficulty || "-"}</strong>
          <span>Avg difficulty</span>
        </article>
      </div>

      <section class="log-list">
        <p class="eyebrow">Recent notes</p>
        ${
          latestLog
            ? state.logs
                .slice()
                .reverse()
                .map((log) => `<article><strong>${log.lessonTitle}</strong><p>${escapeHtml(log.notes || "No notes added.")}</p></article>`)
                .join("")
            : "<p>No lessons logged yet. Complete the daily lesson to start your trail.</p>"
        }
      </section>
    `;
  }

  function renderSensei(lesson, technique) {
    screens.sensei.innerHTML = `
      <div class="sensei-layout">
        <article class="sensei-panel">
          <p class="eyebrow">Prototype AI Sensei</p>
          <h3>Guidance grounded in today's lesson</h3>
          <p>${getCoachNote(lesson, technique)}</p>
          <div class="prompt-row">
            <button type="button" data-prompt="simple">Explain simply</button>
            <button type="button" data-prompt="quiz">Quiz me</button>
            <button type="button" data-prompt="lighter">Lighter session</button>
          </div>
          <div id="sensei-response" class="sensei-response">
            Ask for an explanation, quiz, or adjustment. Later this becomes a real AI chat connected to the curriculum.
          </div>
        </article>
      </div>
    `;

    screens.sensei.querySelectorAll("[data-prompt]").forEach((button) => {
      button.addEventListener("click", () => {
        screens.sensei.querySelector("#sensei-response").textContent = getSenseiResponse(button.dataset.prompt, lesson, technique);
      });
    });
  }

  function renderList(title, items) {
    return `
      <section class="lesson-section">
        <h4>${title}</h4>
        <ol>
          ${items.map((item) => `<li>${item}</li>`).join("")}
        </ol>
      </section>
    `;
  }

  function completeLesson(lessonId) {
    const lesson = curriculum.lessons.find((item) => item.id === lessonId);

    if (!state.completedLessons.includes(lessonId)) {
      state.completedLessons.push(lessonId);
    }

    state.logs.push({
      lessonId,
      lessonTitle: lesson.title,
      difficultyRating: Number(document.querySelector("#difficulty-rating").value),
      confidenceRating: Number(document.querySelector("#confidence-rating").value),
      notes: document.querySelector("#practice-notes").value.trim(),
      createdAt: new Date().toISOString()
    });

    saveState();
    renderAll();
    showScreen("progress");
  }

  function resetPath() {
    memoryState = null;
    safeStorageRemove();
    window.location.reload();
  }

  function safeStorageGet() {
    try {
      return localStorage.getItem(storageKey) || memoryState;
    } catch (_error) {
      return memoryState;
    }
  }

  function safeStorageSet(value) {
    try {
      localStorage.setItem(storageKey, value);
    } catch (_error) {
      // Some file previews block localStorage. The in-memory state keeps the current session usable.
    }
  }

  function safeStorageRemove() {
    try {
      localStorage.removeItem(storageKey);
    } catch (_error) {
      // Nothing to clear when the browser blocks storage.
    }
  }

  function getCoachHeadline() {
    if (state.profile.context === "dojo") {
      return "Use the app to sharpen what your teacher gives you.";
    }

    if (state.profile.equipment === "none") {
      return "Start with body, space, and respect before equipment.";
    }

    return "Slow practice is honest practice.";
  }

  function getCoachNote(lesson, technique) {
    const limitationNote = state.profile.limitations.length
      ? ` Keep your limitation note in mind: ${escapeHtml(state.profile.limitations.join(", "))}.`
      : "";

    return `Today is ${lesson.title}. Focus on ${technique.name.toLowerCase()} and keep the work slow enough that posture, breath, and safety stay visible.${limitationNote}`;
  }

  function getReadinessMessage() {
    if (state.completedLessons.length === 0) {
      return "Readiness begins with consistency. Complete the first lesson and log what you notice.";
    }

    if (getCompletionPercent() < 50) {
      return "You are building the foundation: etiquette, space, posture, grip, and footwork.";
    }

    return "You are entering integration work. Keep notes on transitions that deserve review.";
  }

  function getSenseiResponse(type, lesson, technique) {
    if (type === "quiz") {
      return `Quiz: What is the main safety point for ${technique.name}? Say it out loud, then check the safety section in today's lesson.`;
    }

    if (type === "lighter") {
      return `Lighter session: do the warmup, then practice only the first two steps of ${lesson.title} for 10 minutes. Stop while your attention is still clean.`;
    }

    return `${technique.name} is today's doorway. Do not chase the whole art at once. Learn the shape, notice tension, reset, and repeat slowly.`;
  }

  function average(values) {
    if (!values.length) {
      return null;
    }

    return (values.reduce((sum, value) => sum + value, 0) / values.length).toFixed(1);
  }

  function escapeHtml(value) {
    return value.replace(/[&<>"']/g, (character) => {
      const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      };

      return entities[character];
    });
  }
})();
