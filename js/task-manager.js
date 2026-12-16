/* MASUMA - feature/task-manager: create, delete and filter tasks. */
(function () {
  const app = window.MomentumApp;
  const form = document.getElementById("taskForm");
  const input = document.getElementById("taskInput");
  const priority = document.getElementById("taskPriority");
  const category = document.getElementById("taskCategory");
  const dueDate = document.getElementById("taskDueDate");
  const list = document.getElementById("taskList");
  const empty = document.getElementById("emptyState");

  form.addEventListener("submit", event => {
    event.preventDefault();
    const title = input.value.trim();
    if (!title) return;
    app.addTask({ title, priority: priority.value, category: category.value, dueDate: dueDate.value });
    form.reset();
    input.focus();
  });

  document.querySelectorAll(".filter-button").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter-button").forEach(item => item.classList.toggle("active", item === button));
      app.setFilter(button.dataset.filter);
    });
  });

  function renderTasks() {
    list.replaceChildren();
    const visibleTasks = app.tasks.filter(task => app.filter === "all" || (app.filter === "active" ? !task.completed : task.completed));
    empty.hidden = visibleTasks.length > 0;
    visibleTasks.forEach(task => {
      const row = document.createElement("article");
      row.className = `task-item${task.completed ? " is-complete" : ""}`;
      row.dataset.taskId = task.id;

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "task-check";
      checkbox.checked = task.completed;
      checkbox.setAttribute("aria-label", `Mark ${task.title} complete`);
      checkbox.dataset.action = "toggle";

      const main = document.createElement("div");
      main.className = "task-main";
      const title = document.createElement("div");
      title.className = "task-title";
      title.textContent = task.title;
      const meta = document.createElement("div");
      meta.className = "task-meta";
      const priorityTag = document.createElement("span");
      priorityTag.className = `priority-tag ${task.priority.toLowerCase()}`;
      priorityTag.textContent = `${task.priority} priority`;
      const categoryTag = document.createElement("span");
      categoryTag.className = "task-tag";
      categoryTag.textContent = task.category;
      meta.append(priorityTag, categoryTag);
      if (task.dueDate) {
        const date = document.createElement("span");
        date.className = "task-date";
        date.textContent = `Due ${new Date(`${task.dueDate}T00:00:00`).toLocaleDateString(undefined, { month: "short", day: "numeric" })}`;
        meta.append(date);
      }
      main.append(title, meta);

      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "delete-task";
      remove.textContent = "×";
      remove.title = "Delete task";
      remove.setAttribute("aria-label", `Delete ${task.title}`);
      remove.dataset.action = "delete";
      row.append(checkbox, main, remove);
      list.append(row);
    });
  }
  document.addEventListener("momentum:render", renderTasks);
  renderTasks();
})();
