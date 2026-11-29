/* Motor común de los juegos de InverBank. */
(function () {
  "use strict";

  const data = window.GAME_DATA || { title: "Juego", rounds: [] };
  const app = document.getElementById("game");
  if (!app) return;

  const storageKey = "inverbank-game-" + (data.id || data.title);
  let index = 0;
  let score = 0;
  let streak = 0;
  let bestStreak = 0;
  let answered = false;
  let scorm = null;

  function findApi(win) {
    try {
      if (win.API) return win.API;
      if (win.parent && win.parent !== win) return findApi(win.parent);
      if (win.opener && win.opener !== win) return findApi(win.opener);
    } catch (e) {
      return null;
    }
    return null;
  }

  function initScorm() {
    try {
      const api = findApi(window);
      if (api) {
        scorm = api;
        scorm.LMSInitialize("");
        scorm.LMSSetValue("cmi.core.lesson_status", "incomplete");
      }
    } catch (e) {
      scorm = null;
    }
  }

  function setScorm(key, value) {
    if (!scorm) return;
    try { scorm.LMSSetValue(key, String(value)); } catch (e) { /* ignore */ }
  }

  function finishScorm() {
    if (!scorm) return;
    const pct = Math.round((score / Math.max(1, data.rounds.length)) * 100);
    setScorm("cmi.core.score.raw", pct);
    setScorm("cmi.core.score.min", 0);
    setScorm("cmi.core.score.max", 100);
    setScorm("cmi.core.lesson_status", pct >= 70 ? "passed" : "failed");
    setScorm("cmi.suspend_data", JSON.stringify({ score, index, bestStreak }));
    try { scorm.LMSCommit(""); } catch (e) { /* ignore */ }
  }

  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify({ index, score, bestStreak }));
    } catch (e) { /* ignore */ }
  }

  function load() {
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderStart() {
    const saved = load();
    app.innerHTML = `
      <header>
        <div>
          <h1>${esc(data.title)}</h1>
          <div class="ra">${esc(data.ra || "")} · ${data.rounds.length} retos</div>
        </div>
        <div class="score">${score} pts</div>
      </header>
      <main>
        <p class="prompt">${esc(data.subtitle || "Demuestra lo que sabes y suma puntos.")}</p>
        <div class="options">
          <button class="primary" id="start">Empezar</button>
          ${saved && saved.index > 0 && saved.index < data.rounds.length ? `<button class="secondary" id="continue">Continuar (${saved.index}/${data.rounds.length})</button>` : ""}
          <button class="secondary" id="reset">Reiniciar progreso</button>
        </div>
      </main>`;
    document.getElementById("start").addEventListener("click", () => {
      index = 0; score = 0; streak = 0; bestStreak = 0; answered = false;
      renderRound();
    });
    const cont = document.getElementById("continue");
    if (cont) cont.addEventListener("click", () => {
      index = saved.index || 0;
      score = saved.score || 0;
      bestStreak = saved.bestStreak || 0;
      answered = false;
      renderRound();
    });
    document.getElementById("reset").addEventListener("click", () => {
      localStorage.removeItem(storageKey);
      score = 0; index = 0; streak = 0; bestStreak = 0;
      renderStart();
    });
  }

  function renderRound() {
    if (index >= data.rounds.length) return renderEnd();
    const round = data.rounds[index];
    const pct = Math.round((index / data.rounds.length) * 100);
    app.innerHTML = `
      <header>
        <div>
          <h1>${esc(data.title)}</h1>
          <div class="ra">${esc(data.ra || "")} · Reto ${index + 1} de ${data.rounds.length}</div>
        </div>
        <div class="score">${score} pts</div>
      </header>
      <main>
        <div class="progress"><span style="width:${pct}%"></span></div>
        <p class="prompt">${esc(round.question)}</p>
        <div class="options" id="options"></div>
        <div class="feedback" id="feedback" aria-live="polite"></div>
        <div class="actions">
          <button class="secondary" id="skip">Saltar</button>
          <button class="primary" id="next" disabled>Siguiente</button>
        </div>
      </main>`;
    const options = document.getElementById("options");
    const feedback = document.getElementById("feedback");
    const next = document.getElementById("next");
    answered = false;

    round.options.forEach((text, i) => {
      const b = document.createElement("button");
      b.className = "option";
      b.type = "button";
      b.textContent = text;
      b.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        const correct = i === round.answer;
        options.querySelectorAll(".option").forEach((el, j) => {
          el.disabled = true;
          if (j === round.answer) el.classList.add("correct");
        });
        if (correct) {
          score += 10 + Math.min(streak, 5) * 2;
          streak += 1;
          bestStreak = Math.max(bestStreak, streak);
          feedback.className = "feedback ok";
          feedback.textContent = "¡Correcto! " + (round.explain || "");
        } else {
          b.classList.add("incorrect");
          streak = 0;
          feedback.className = "feedback bad";
          feedback.textContent = "Incorrecto. " + (round.explain || "");
        }
        next.disabled = false;
        save();
      });
      options.appendChild(b);
    });

    next.addEventListener("click", () => { index += 1; save(); renderRound(); });
    document.getElementById("skip").addEventListener("click", () => {
      index += 1;
      streak = 0;
      save();
      renderRound();
    });
  }

  function renderEnd() {
    const total = data.rounds.length;
    const pct = Math.round((score / Math.max(1, total * 10)) * 100);
    const medal = pct >= 90 ? "🏆" : pct >= 70 ? "🥈" : pct >= 50 ? "🥉" : "📘";
    app.innerHTML = `
      <header>
        <div>
          <h1>${esc(data.title)}</h1>
          <div class="ra">${esc(data.ra || "")} · Completado</div>
        </div>
        <div class="score">${score} pts</div>
      </header>
      <main class="end">
        <div class="medal">${medal}</div>
        <p class="big">${pct} %</p>
        <p>${pct >= 70 ? "¡Buen trabajo! Puedes repetir para mejorar." : "Repasa la unidad y vuelve a intentarlo."}</p>
        <div class="stats">
          <span>Puntos: ${score}</span>
          <span>Mejor racha: ${bestStreak}</span>
          <span>Retos: ${total}</span>
        </div>
        <div class="actions" style="justify-content:center">
          <button class="primary" id="again">Jugar de nuevo</button>
          <button class="secondary" id="home">Volver al inicio</button>
        </div>
      </main>`;
    document.getElementById("again").addEventListener("click", () => {
      index = 0; score = 0; streak = 0; bestStreak = 0; answered = false;
      renderRound();
    });
    document.getElementById("home").addEventListener("click", () => {
      index = 0; score = 0; streak = 0; bestStreak = 0; answered = false;
      renderStart();
    });
    save();
    finishScorm();
  }

  initScorm();
  renderStart();
})();
