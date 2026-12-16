/* AMIR — feature/home-ui: dashboard greeting, date and overview statistics. */
(function () {
  const app = window.MomentumApp;
  const byId = id => document.getElementById(id);

  /* ---------- Greeting and date ---------- */
  const today = new Date();
  const dateNode = byId("todayLabel");
  if (dateNode) dateNode.textContent = today.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" });

  function greetingFor(hour) {
    if (hour < 5) return "WORKING LATE";
    if (hour < 12) return "GOOD MORNING";
    if (hour < 17) return "GOOD AFTERNOON";
    return "GOOD EVENING";
  }
  const eyebrow = document.querySelector(".welcome-section .eyebrow");
  if (eyebrow) {
    const weekday = today.toLocaleDateString(undefined, { weekday: "long" }).toUpperCase();
    eyebrow.textContent = `${greetingFor(today.getHours())} · HAPPY ${weekday}`;
  }

  /* ---------- Extra statistics (due dates and priorities) ---------- */
  function toDateKey(date) {
    const pad = n => String(n).padStart(2, "0");
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  }

  function getDashboardStats() {
    const todayKey = toDateKey(new Date());
    const open = app.tasks.filter(task => !task.completed);
    return {
      ...app.getStats(),
      highPriority: open.filter(task => task.priority === "High").length,
      dueToday: open.filter(task => task.dueDate === todayKey).length,
      overdue: open.filter(task => task.dueDate && task.dueDate < todayKey).length
    };
  }

  /* ---------- Animated numbers ---------- */
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function animateNumber(node, target) {
    const start = Number(node.textContent) || 0;
    if (reduceMotion || start === target) {
      node.textContent = target;
      return;
    }
    const duration = 400;
    const startTime = performance.now();
    cancelAnimationFrame(node._frame);
    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      node.textContent = Math.round(start + (target - start) * eased);
      if (progress < 1) node._frame = requestAnimationFrame(step);
    }
    node._frame = requestAnimationFrame(step);
  }

  function setFoot(cardIndex, text, tone) {
    const foot = document.querySelectorAll(".stats-grid .stat-card")[cardIndex]?.querySelector(".stat-foot");
    if (!foot) return;
    foot.textContent = text;
    foot.classList.toggle("is-warning", tone === "warning");
    foot.classList.toggle("is-success", tone === "success");
  }

  const plural = (count, word) => `${count} ${word}${count === 1 ? "" : "s"}`;

  /* ---------- Render ---------- */
  function renderHome() {
    const stats = getDashboardStats();
    animateNumber(byId("totalTasks"), stats.total);
    animateNumber(byId("completedTasks"), stats.completed);
    animateNumber(byId("remainingTasks"), stats.remaining);
    animateNumber(byId("completionRate"), stats.rate);
    byId("miniProgress").style.width = `${stats.rate}%`;
    byId("taskCountLabel").textContent = plural(stats.total, "task");

    setFoot(0, stats.highPriority ? `${stats.highPriority} high priority open` : "Tasks in your workspace");

    if (stats.total > 0 && stats.remaining === 0) setFoot(1, "All done — great job!", "success");
    else setFoot(1, stats.completed ? "One step at a time" : "Finish one to get started");

    if (stats.overdue) setFoot(2, `${stats.overdue} overdue${stats.dueToday ? ` · ${stats.dueToday} due today` : ""}`, "warning");
    else if (stats.dueToday) setFoot(2, `${plural(stats.dueToday, "task")} due today`);
    else setFoot(2, stats.remaining ? "Ready for your focus" : "Nothing left to do");
  }
  document.addEventListener("momentum:render", renderHome);
  renderHome();

  /* ---------- Sidebar: highlight the section in view ---------- */
  const navLinks = [...document.querySelectorAll(".side-nav .nav-link")];
  const crumb = document.querySelector(".breadcrumb");

  function setActive(id) {
    navLinks.forEach(link => {
      const active = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("active", active);
      if (active && crumb) crumb.innerHTML = `Workspace <span>/</span> ${link.textContent.replace(/^\W+/, "").trim()}`;
    });
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: "-40% 0px -55% 0px" });
    navLinks.forEach(link => {
      const section = document.querySelector(link.getAttribute("href"));
      if (section) observer.observe(section);
    });
  }
  navLinks.forEach(link => link.addEventListener("click", () => setActive(link.getAttribute("href").slice(1))));
})();
