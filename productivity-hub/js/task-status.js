/* JOHAR — feature/task-status: completion controls and visual progress ring. */
(function () {
  const app = window.MomentumApp;
  const list = document.getElementById("taskList");
  const ring = document.getElementById("progressRing");
  const percentLabel = document.getElementById("ringPercent");
  const ringCaption = ring.querySelector(".ring-inner small");
  const message = document.getElementById("progressMessage");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Screen readers announce the ring as a progress bar.
  ring.setAttribute("role", "progressbar");
  ring.setAttribute("aria-label", "Tasks completed");
  ring.setAttribute("aria-valuemin", "0");
  ring.setAttribute("aria-valuemax", "100");

  // Add a live count next to each legend label ("Completed 2", "Remaining 1").
  const [doneLegend, todoLegend] = document.querySelectorAll(".progress-legend span");
  function addLegendCount(legend) {
    const count = document.createElement("b");
    count.className = "legend-count";
    legend.append(count);
    return count;
  }
  const doneCount = addLegendCount(doneLegend);
  const todoCount = addLegendCount(todoLegend);

  // Tick or untick a task.
  list.addEventListener("change", event => {
    if (event.target.matches('[data-action="toggle"]')) {
      const row = event.target.closest("[data-task-id]");
      if (row) app.toggleTask(row.dataset.taskId);
    }
  });

  // Delete a task.
  list.addEventListener("click", event => {
    const button = event.target.closest('[data-action="delete"]');
    if (!button) return;
    const row = button.closest("[data-task-id]");
    if (row) app.deleteTask(row.dataset.taskId);
  });

  function progressMessage(stats) {
    if (stats.total === 0) return "Add your first task and build momentum.";
    if (stats.rate === 100) return "Amazing work — everything is complete!";
    if (stats.remaining === 1) return "Just one task left. You've got this!";
    if (stats.rate >= 50) return "You're making great progress. Keep going!";
    if (stats.completed === 0) return "Tick off your first task to get rolling.";
    return "Every completed task is a win.";
  }

  // Draw the ring at a given percentage (0–100).
  function drawRing(percent) {
    ring.style.setProperty("--progress", `${percent * 3.6}deg`);
    percentLabel.textContent = `${Math.round(percent)}%`;
  }

  // Sweep the ring from the value currently shown to the new value.
  let shownPercent = 0;
  let frame = null;
  function animateRing(target) {
    cancelAnimationFrame(frame);
    const start = shownPercent;
    if (reduceMotion.matches || start === target) {
      shownPercent = target;
      drawRing(target);
      return;
    }
    const duration = 600;
    const startTime = performance.now();
    function step(now) {
      const t = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3); // ease-out
      shownPercent = start + (target - start) * eased;
      drawRing(shownPercent);
      if (t < 1) frame = requestAnimationFrame(step);
    }
    frame = requestAnimationFrame(step);
  }

  let wasComplete = null;
  function renderProgress() {
    const stats = app.getStats();
    const isComplete = stats.total > 0 && stats.rate === 100;

    animateRing(stats.rate);
    ring.setAttribute("aria-valuenow", String(stats.rate));
    ring.setAttribute("aria-valuetext", `${stats.completed} of ${stats.total} tasks completed`);
    ringCaption.textContent = stats.total ? `${stats.completed} of ${stats.total} done` : "completed";
    message.textContent = progressMessage(stats);
    doneCount.textContent = stats.completed;
    todoCount.textContent = stats.remaining;

    // Celebrate only when the last task is ticked off, not on page load.
    ring.classList.toggle("is-complete", isComplete);
    if (isComplete && wasComplete === false && !reduceMotion.matches) {
      ring.classList.remove("celebrate");
      void ring.offsetWidth; // restart the animation
      ring.classList.add("celebrate");
    }
    wasComplete = isComplete;
  }

  ring.addEventListener("animationend", () => ring.classList.remove("celebrate"));
  document.addEventListener("momentum:render", renderProgress);
  renderProgress();
})();
