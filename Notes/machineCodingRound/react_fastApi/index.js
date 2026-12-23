const levels = window.LEVELS || [];
const tasks = window.TASKS || [];
const guides = window.GUIDES || [];
const topicList = document.getElementById("topicList");
const content = document.getElementById("taskContent");
const searchInput = document.getElementById("taskSearch");
const DONE_KEY = (window.SHEET && window.SHEET.doneKey) || "taskDone";
const done = new Set(JSON.parse(localStorage.getItem(DONE_KEY) || "[]"));
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[c],
  );
const priorityClass = (p) =>
  /Advanced$/.test(p) ? "danger" : /Intermediate/.test(p) ? "warning" : "success";
const list = (items) =>
  `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
const saveDone = () =>
  localStorage.setItem(DONE_KEY, JSON.stringify([...done]));
const levelOf = (name) => levels.find((l) => l.name === name);

/* ---------- Sidebar ---------- */
function renderSidebar(filter = "") {
  const q = filter.trim().toLowerCase();
  const match = (t) => t.toLowerCase().includes(q);
  let html = "";
  levels.forEach((level) => {
    const items = tasks.filter(
      (t) =>
        t.level === level.name &&
        (match(t.title) || match(String(t.id)) || match((t.detail && t.detail.text) || "")),
    );
    if (!items.length) return;
    html += `<li class="sidebar-group">${esc(level.name)} – ${esc(level.title)}</li>`;
    html += items
      .map(
        (t) => `
      <li class="nav-item">
        <a class="nav-link" href="#task${t.id}" data-id="task${t.id}">
          <span class="task-no">${t.id}.</span>
          <span class="task-name">${esc(t.title)}</span>
          ${done.has(t.id) ? '<span class="done-mark">✔</span>' : ""}
        </a>
      </li>`,
      )
      .join("");
  });
  const gs = guides.filter((g) => match(g.title));
  if (gs.length) {
    html += `<li class="sidebar-group">Guide</li>`;
    html += gs
      .map((g) =>
        g.url
          ? `<li class="nav-item">
        <a class="nav-link" href="${esc(g.url)}" target="_blank" rel="noopener">${esc(g.title)} ↗</a>
      </li>`
          : `<li class="nav-item">
        <a class="nav-link" href="#${g.id}" data-id="${g.id}">${esc(g.title)}</a>
      </li>`,
      )
      .join("");
  }
  topicList.innerHTML =
    html || '<li class="text-muted small px-2">No tasks found</li>';
  highlightActive();
}
function highlightActive() {
  const id = currentId();
  topicList.querySelectorAll(".nav-link").forEach((l) => {
    l.classList.toggle("active", l.dataset.id === id);
  });
}

/* ---------- Detail views ---------- */
function renderTask(t) {
  const idx = tasks.findIndex((x) => x.id === t.id);
  const prev = tasks[idx - 1];
  const next = tasks[idx + 1];
  const isDone = done.has(t.id);
  const level = levelOf(t.level) || {};
  let html = `
    <div class="d-flex justify-content-between align-items-start flex-wrap gap-2">
      <div>
        <span class="badge text-bg-primary">${esc(t.level)}</span>
        ${level.priority ? `<span class="badge text-bg-${priorityClass(level.priority)}">${esc(level.priority)}</span>` : ""}
        ${t.difficulty ? `<span class="badge text-bg-info">${esc(t.difficulty)}</span>` : ""}
        <span class="badge text-bg-light border">TASK ${String(t.id).padStart(3, "0")}</span>
      </div>
      <button class="btn btn-sm ${isDone ? "btn-success" : "btn-outline-success"}" id="doneBtn">
        ${isDone ? "✔ Completed" : "Mark as completed"}
      </button>
    </div>
    <h2 class="content-title mt-3">${t.id}. ${esc(t.title)}</h2>
    <p class="text-muted">${esc(t.level)} – ${esc(level.title || "")}</p>`;
  if (level.note) {
    html += `<p class="text-muted">${esc(level.note)}</p>`;
  }
  if (t.detail) {
    html += `<h5>${esc(t.detail.label)}</h5><p class="lead">${esc(t.detail.text)}</p>`;
  }
  if (level.items && level.items.length) {
    html += `<div class="alert alert-info">
      <strong>${esc(level.assignmentTitle || "Practice assignment")} (${esc(level.name)}):</strong>
      ${(level.intro || []).map((p) => `<div>${esc(p)}</div>`).join("")}
      ${list(level.items)}
    </div>`;
  }
  if (level.example) {
    html += `<h5>${esc(level.example.label)}</h5><pre class="code-block"><code>${esc(level.example.code)}</code></pre>`;
  }
  if (level.outcome) {
    html += `<div class="alert alert-success"><strong>Expected outcome:</strong> ${esc(level.outcome)}</div>`;
  }
  html += `
    <div class="d-flex justify-content-between mt-4">
      ${prev ? `<a class="btn btn-outline-secondary" href="#task${prev.id}">← ${esc(prev.title)}</a>` : "<span></span>"}
      ${next ? `<a class="btn btn-outline-primary" href="#task${next.id}">${esc(next.title)} →</a>` : ""}
    </div>`;
  content.innerHTML = html;
  document.getElementById("doneBtn").addEventListener("click", () => {
    done.has(t.id) ? done.delete(t.id) : done.add(t.id);
    saveDone();
    renderTask(t);
    renderSidebar(searchInput.value);
    updateProgress();
  });
}
function renderGuide(g) {
  let html = `<h2 class="content-title">${esc(g.title)}</h2>`;
  if (g.steps) {
    html += `<ol class="steps">${g.steps
      .map(([h, d]) => `<li><strong>${esc(h)}</strong><br />${esc(d)}</li>`)
      .join("")}</ol>`;
  }
  if (g.list) html += list(g.list);
  if (g.links) {
    html += `<ul>${g.links
      .map(([label, url]) => `<li><a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a></li>`)
      .join("")}</ul>`;
  }
  if (g.table) {
    html += `<table class="table table-bordered">
      <thead class="table-light"><tr>${g.table.head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
      <tbody>${g.table.rows
        .map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`)
        .join("")}</tbody></table>`;
  }
  if (g.note) html += `<div class="alert alert-info">${esc(g.note)}</div>`;
  content.innerHTML = html;
}

/* ---------- Routing ---------- */
function currentId() {
  return location.hash.replace("#", "") || (tasks[0] && `task${tasks[0].id}`);
}
function route() {
  const id = currentId();
  const t = tasks.find((x) => `task${x.id}` === id);
  const g = guides.find((x) => x.id === id && !x.url);
  if (t) renderTask(t);
  else if (g) renderGuide(g);
  else
    content.innerHTML =
      '<p class="text-muted">Select a task from the list.</p>';
  highlightActive();
  window.scrollTo({ top: 0 });
}

/* ---------- Progress ---------- */
function updateProgress() {
  const total = tasks.length;
  const count = tasks.filter((t) => done.has(t.id)).length;
  const pct = total ? Math.round((count / total) * 100) : 0;
  document.getElementById("progressText").textContent =
    `${count}/${total} completed`;
  document.getElementById("progressBar").style.width = `${pct}%`;
}

searchInput.addEventListener("input", () => renderSidebar(searchInput.value));
window.addEventListener("hashchange", route);
renderSidebar();
updateProgress();
route();
