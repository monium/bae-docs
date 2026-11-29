/* Componentes interactivos: quizzes y laboratorios SQL con SQLite real. */
(function () {
  "use strict";

  const script = document.currentScript || Array.from(document.scripts).find((s) => s.src.includes("practica.js"));
  const assetsBase = script ? new URL("../", script.src) : new URL("./assets/", window.location.href);
  const sqlJsUrl = new URL("vendor/sql.js/sql-wasm.js", assetsBase).href;
  const dbUrl = new URL("db/inverbank.sqlite", assetsBase).href;

  let sqlPromise = null;

  function loadSql() {
    if (!sqlPromise) {
      sqlPromise = new Promise((resolve, reject) => {
        if (window.initSqlJs) return resolve(window.initSqlJs);
        const tag = document.createElement("script");
        tag.src = sqlJsUrl;
        tag.onload = () => resolve(window.initSqlJs);
        tag.onerror = () => reject(new Error("No se pudo cargar sql.js"));
        document.head.appendChild(tag);
      }).then((initSqlJs) =>
        initSqlJs({ locateFile: (file) => new URL(`vendor/sql.js/${file}`, assetsBase).href })
      );
    }
    return sqlPromise;
  }

  let dbBytesPromise = null;
  function loadDbBytes() {
    if (!dbBytesPromise) {
      dbBytesPromise = fetch(dbUrl).then((r) => {
        if (!r.ok) throw new Error("No se pudo cargar inverbank.sqlite");
        return r.arrayBuffer();
      });
    }
    return dbBytesPromise;
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeValue(value) {
    if (value == null) return "";
    if (typeof value === "number") return Math.round(value * 1e8) / 1e8;
    if (typeof value === "string") return value.trim();
    return value;
  }

  function sameResult(a, b, ordered) {
    if (!a || !b) return false;
    if (a.columns.length !== b.columns.length) return false;
    if (a.columns.join("|") !== b.columns.join("|")) return false;
    if (a.values.length !== b.values.length) return false;
    const rowsA = a.values.map((r) => r.map(normalizeValue));
    const rowsB = b.values.map((r) => r.map(normalizeValue));
    if (ordered) {
      return rowsA.every((row, i) => row.length === rowsB[i].length && row.every((v, j) => v === rowsB[i][j]));
    }
    const key = (row) => JSON.stringify(row);
    return rowsA.map(key).sort().join("\n") === rowsB.map(key).sort().join("\n");
  }

  function renderTable(el, result) {
    if (!result || !result.columns || !result.columns.length) {
      el.innerHTML = '<p class="sql-status">La consulta no devolvió filas.</p>';
      return;
    }
    const head = result.columns.map((c) => `<th>${escapeHtml(c)}</th>`).join("");
    const body = result.values
      .slice(0, 100)
      .map((row) => `<tr>${row.map((v) => `<td>${escapeHtml(v)}</td>`).join("")}</tr>`)
      .join("");
    const more = result.values.length > 100 ? `<p class="sql-status">Mostrando 100 de ${result.values.length} filas.</p>` : "";
    el.innerHTML = `<table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>${more}`;
  }

  function firstResult(execResult) {
    return execResult && execResult.length ? execResult[0] : null;
  }

  function initQuiz(root) {
    const dataEl = root.querySelector('script[type="application/json"]');
    if (!dataEl) return;
    let data;
    try {
      data = JSON.parse(dataEl.textContent);
    } catch (e) {
      root.innerHTML = '<p class="sql-status error">No se pudo leer el cuestionario.</p>';
      return;
    }
    const questions = data.questions || [];
    const title = data.title || "Autoevaluación";
    root.innerHTML = `<h3>${escapeHtml(title)}</h3><div class="quiz-body"></div>
      <div class="quiz-actions">
        <button type="button" class="quiz-check">Comprobar</button>
        <button type="button" class="quiz-reset secondary">Reiniciar</button>
        <span class="quiz-score" aria-live="polite"></span>
      </div>`;
    const body = root.querySelector(".quiz-body");
    const scoreEl = root.querySelector(".quiz-score");

    function render() {
      body.innerHTML = "";
      questions.forEach((q, qi) => {
        const block = document.createElement("div");
        block.className = "quiz-question";
        block.dataset.index = String(qi);
        const opts = (q.options || [])
          .map(
            (opt, oi) =>
              `<label class="quiz-option"><input type="radio" name="q${qi}" value="${oi}"><span>${escapeHtml(opt)}</span></label>`
          )
          .join("");
        block.innerHTML = `<p>${qi + 1}. ${escapeHtml(q.q)}</p><div class="quiz-options">${opts}</div>
          <div class="quiz-feedback" aria-live="polite"></div>`;
        body.appendChild(block);
      });
      scoreEl.textContent = "";
    }

    function check() {
      let correct = 0;
      let answered = 0;
      questions.forEach((q, qi) => {
        const block = body.querySelector(`.quiz-question[data-index="${qi}"]`);
        const selected = block.querySelector(`input[name="q${qi}"]:checked`);
        const feedback = block.querySelector(".quiz-feedback");
        block.querySelectorAll(".quiz-option").forEach((label) => label.classList.remove("correct", "incorrect"));
        if (!selected) {
          feedback.textContent = "Selecciona una respuesta.";
          return;
        }
        answered += 1;
        const value = Number(selected.value);
        const label = selected.closest(".quiz-option");
        if (value === q.answer) {
          correct += 1;
          label.classList.add("correct");
          feedback.textContent = q.explain || "Correcto.";
        } else {
          label.classList.add("incorrect");
          const right = block.querySelector(`input[value="${q.answer}"]`);
          if (right) right.closest(".quiz-option").classList.add("correct");
          feedback.textContent = q.explain || "Revisa la respuesta.";
        }
      });
      scoreEl.textContent = `${correct} / ${questions.length} correctas (${answered}/${questions.length} respondidas).`;
    }

    root.querySelector(".quiz-check").addEventListener("click", check);
    root.querySelector(".quiz-reset").addEventListener("click", render);
    render();
  }

  async function initSqlLab(root) {
    const dataEl = root.querySelector('script[type="application/json"]');
    let data = {};
    try {
      data = dataEl ? JSON.parse(dataEl.textContent) : {};
    } catch (e) {
      data = {};
    }
    const solution = data.solution || "";
    const ordered = !!data.ordered;
    const hint = data.hint || "";
    root.innerHTML = `<h3>${escapeHtml(data.title || "Laboratorio SQL")}</h3>
      ${data.prompt ? `<p>${escapeHtml(data.prompt)}</p>` : ""}
      <textarea spellcheck="false" aria-label="Consulta SQL"></textarea>
      <div class="sql-actions">
        <button type="button" class="sql-run">Ejecutar</button>
        <button type="button" class="sql-check">Comprobar</button>
        <button type="button" class="sql-preview secondary">Ver solución</button>
        <button type="button" class="sql-reset secondary">Reiniciar BD</button>
      </div>
      ${hint ? `<details class="sql-hint"><summary>Pista</summary><p>${escapeHtml(hint)}</p></details>` : ""}
      <div class="sql-result" aria-live="polite"></div>
      <div class="sql-status" aria-live="polite"></div>`;
    const textarea = root.querySelector("textarea");
    const resultEl = root.querySelector(".sql-result");
    const statusEl = root.querySelector(".sql-status");

    function setStatus(text, ok) {
      statusEl.textContent = text;
      statusEl.className = "sql-status" + (ok === true ? " ok" : ok === false ? " error" : "");
    }

    let SQL, db, bytes;
    try {
      SQL = await loadSql();
      bytes = await loadDbBytes();
      db = new SQL.Database(new Uint8Array(bytes));
    } catch (e) {
      setStatus(String(e.message || e), false);
      return;
    }

    function run(sql) {
      return firstResult(db.exec(sql));
    }

    root.querySelector(".sql-run").addEventListener("click", () => {
      const sql = textarea.value.trim();
      if (!sql) return setStatus("Escribe una consulta.", false);
      try {
        const res = run(sql);
        renderTable(resultEl, res);
        setStatus("Consulta ejecutada.", true);
      } catch (e) {
        setStatus(String(e.message || e), false);
      }
    });

    root.querySelector(".sql-check").addEventListener("click", () => {
      const sql = textarea.value.trim();
      if (!sql) return setStatus("Escribe una consulta.", false);
      if (!solution) return setStatus("Este laboratorio no tiene solución automática.", false);
      try {
        const user = run(sql);
        const expectedDb = new SQL.Database(new Uint8Array(bytes));
        const expected = firstResult(expectedDb.exec(solution));
        renderTable(resultEl, user);
        if (sameResult(user, expected, ordered)) {
          setStatus("¡Correcto! El resultado coincide con la solución.", true);
        } else {
          setStatus("El resultado no coincide todavía. Revisa columnas, filtros y orden.", false);
        }
      } catch (e) {
        setStatus(String(e.message || e), false);
      }
    });

    root.querySelector(".sql-preview").addEventListener("click", () => {
      if (!solution) return;
      try {
        renderTable(resultEl, run(solution));
        setStatus("Solución mostrada. Intenta escribirla tú después.", true);
      } catch (e) {
        setStatus(String(e.message || e), false);
      }
    });

    root.querySelector(".sql-reset").addEventListener("click", () => {
      db = new SQL.Database(new Uint8Array(bytes));
      resultEl.innerHTML = "";
      setStatus("Base de datos reiniciada.", true);
    });

    const starter = data.starter || "";
    if (starter) textarea.placeholder = starter;
    setStatus("Base de datos InverBank cargada. Escribe tu consulta y pulsa Ejecutar.", true);
  }

  function init() {
    document.querySelectorAll(".quiz").forEach(initQuiz);
    document.querySelectorAll(".sql-lab").forEach((el) => {
      initSqlLab(el).catch((e) => {
        el.innerHTML = `<p class="sql-status error">${escapeHtml(e.message || e)}</p>`;
      });
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
