/* AMIR - feature/home-ui: dashboard greeting, date and overview statistics. */
(function () {
  const today = new Date();
  const dateNode = document.getElementById("todayLabel");
  if (dateNode) dateNode.textContent = today.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });

  function renderHome() {
    const stats = window.MomentumApp.getStats();
    document.getElementById("totalTasks").textContent = stats.total;
    document.getElementById("completedTasks").textContent = stats.completed;
    document.getElementById("remainingTasks").textContent = stats.remaining;
    document.getElementById("completionRate").textContent = stats.rate;
    document.getElementById("miniProgress").style.width = `${stats.rate}%`;
    document.getElementById("taskCountLabel").textContent = `${stats.total} ${stats.total === 1 ? "task" : "tasks"}`;
  }
  document.addEventListener("momentum:render", renderHome);
  renderHome();
})();
