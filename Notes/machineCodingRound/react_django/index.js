const tasks = window.TASKS || [];
const guides = window.GUIDES || [];

const topicList = document.getElementById("topicList");
const content = document.getElementById("taskContent");
const searchInput = document.getElementById("taskSearch");

const DONE_KEY = "djangoTaskDone";
const done = new Set(JSON.parse(localStorage.getItem(DONE_KEY) || "[]"));

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[c]);

const priorityClass = (p) =>
  p === "Very high" ? "danger" : p === "High" ? "warning" : "secondary";

const list = (items) =>
  `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;

const saveDone = () =>
  localStorage.setItem(DONE_KEY, JSON.stringify([...done]));

/* ---------- Sidebar ---------- */
function renderSidebar(filter = "") {
  const q = filter.trim().toLowerCase();
  const match = (t) => t.toLowerCase().includes(q);
  let html = "";

  ["Level 1", "Level 2"].forEach((level) => {
    const items = tasks.filter(
      (t) => t.level === level && (match(t.title) || match(String(t.id))),
    );
    if (!items.length) return;
    html += `<li class="sidebar-group">${level}</li>`;
    html += items
      .map(
        (t) => `
      <li class="nav-item">
        <a class="nav-link" href="#task${t.id}" data-id="task${t.id}">
          <span class="task-no">${t.id}.</span>
          <span class="task-name">${esc(t.title)}</span>
          ${done.has(t.id) ? '<span class="done-mark">âœ”</span>' : ""}
        </a>
      </li>`,
      )
      .join("");
  });

  const gs = guides.filter((g) => match(g.title));
  if (gs.length) {
    html += `<li class="sidebar-group">Guide</li>`;
    html += gs
      .map(
        (g) => `
      <li class="nav-item">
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

  let html = `
    <div class="d-flex justify-content-between align-items-start flex-wrap gap-2">
      <div>
        <span class="badge text-bg-primary">${t.level}</span>
        <span class="badge text-bg-${priorityClass(t.priority)}">${esc(t.priority)} priority</span>
        <span class="badge text-bg-light border">TASK ${String(t.id).padStart(2, "0")}</span>
      </div>
      <button class="btn btn-sm ${isDone ? "btn-success" : "btn-outline-success"}" id="doneBtn">
        ${isDone ? "âœ” Completed" : "Mark as completed"}
      </button>
    </div>
    <h2 class="content-title mt-3">${t.id}. ${esc(t.title)}</h2>
    <p class="lead">${esc(t.intro)}</p>`;

  if (t.requirements) {
    html += `<h5>${esc(t.requirementsTitle || "Requirements")}</h5>${list(t.requirements)}`;
  }
  if (t.extra) {
    html += `<h5>${esc(t.extra.title)}</h5>${list(t.extra.items)}`;
  }
  if (t.endpoints) {
    html += `<h5>Expected endpoints</h5>
      <table class="table table-bordered align-middle">
        <thead class="table-light"><tr><th>Method</th><th>Endpoint</th><th>Purpose</th></tr></thead>
        <tbody>${t.endpoints
          .map(
            ([m, e, p]) =>
              `<tr><td><span class="badge text-bg-dark">${m}</span></td><td><code>${esc(e)}</code></td><td>${esc(p)}</td></tr>`,
          )
          .join("")}</tbody>
      </table>`;
  }
  if (t.flow) {
    html += `<h5>Expected flow</h5><ol class="flow">${t.flow
      .map((s) => `<li>${esc(s)}</li>`)
      .join("")}</ol>`;
  }
  if (t.example) {
    html += `<div class="alert alert-info"><strong>Example task:</strong> ${esc(t.example)}</div>`;
  }
  if (t.code) {
    html += `<h5>${esc(t.code.label)}</h5><pre class="code-block"><code>${esc(t.code.text)}</code></pre>`;
  }
  if (t.practise) {
    html += `<h5>Practise</h5><ul>${t.practise.map((i) => `<li><code>${esc(i)}</code></li>`).join("")}</ul>`;
  }
  if (Array.isArray(t.followUp)) {
    html += `<div class="alert alert-warning"><strong>Interview follow-up questions:</strong>${list(t.followUp)}</div>`;
  } else if (t.followUp) {
    html += `<div class="alert alert-warning"><strong>Interview follow-up:</strong> ${esc(t.followUp)}</div>`;
  }

  html += `
    <div class="d-flex justify-content-between mt-4">
      ${prev ? `<a class="btn btn-outline-secondary" href="#task${prev.id}">â† ${esc(prev.title)}</a>` : "<span></span>"}
      ${next ? `<a class="btn btn-outline-primary" href="#task${next.id}">${esc(next.title)} â†’</a>` : ""}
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
      .map(
        ([h, d]) =>
          `<li><strong>${esc(h)}</strong><br />${esc(d)}</li>`,
      )
      .join("")}</ol>`;
  }
  if (g.list) html += list(g.list);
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
  const g = guides.find((x) => x.id === id);

  if (t) renderTask(t);
  else if (g) renderGuide(g);
  else content.innerHTML = '<p class="text-muted">Select a task from the list.</p>';

  highlightActive();
  window.scrollTo({ top: 0 });
}

/* ---------- Progress ---------- */
function updateProgress() {
  const total = tasks.length;
  const count = tasks.filter((t) => done.has(t.id)).length;
  const pct = total ? Math.round((count / total) * 100) : 0;
  document.getElementById("progressText").textContent = `${count}/${total} completed`;
  document.getElementById("progressBar").style.width = `${pct}%`;
}

searchInput.addEventListener("input", () => renderSidebar(searchInput.value));
window.addEventListener("hashchange", route);

renderSidebar();
updateProgress();
route();

