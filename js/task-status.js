/* YOHAN - feature/task-status: completion controls and visual progress ring. */
(function () {
  const app = window.MomentumApp;
  const list = document.getElementById("taskList");
  const ring = document.getElementById("progressRing");

  list.addEventListener("change", event => {
    if (event.target.matches('[data-action="toggle"]')) {
      const row = event.target.closest("[data-task-id]");
      if (row) app.toggleTask(row.dataset.taskId);
    }
  });

  list.addEventListener("click", event => {
    const button = event.target.closest('[data-action="delete"]');
    if (!button) return;
    const row = button.closest("[data-task-id]");
    if (row) app.deleteTask(row.dataset.taskId);
  });

  function renderProgress() {
    const stats = app.getStats();
    const degrees = stats.rate * 3.6;
    ring.style.background = `conic-gradient(var(--purple) ${degrees}deg, var(--line) ${degrees}deg)`;
    ring.style.setProperty("--progress", `${degrees}deg`);
    document.getElementById("ringPercent").textContent = `${stats.rate}%`;
    document.getElementById("progressMessage").textContent =
      stats.total === 0 ? "Add your first task and build momentum." :
      stats.rate === 100 ? "Amazing work - everything is complete!" :
      stats.rate >= 50 ? "You're making great progress. Keep going!" :
      "Every completed task is a win.";
  }
  document.addEventListener("momentum:render", renderProgress);
  renderProgress();
})();
