/* Shared app foundation. Keep this file stable so feature branches can work independently. */
(function () {
  const STORAGE_KEY = "momentum.tasks.v1";
  const seedTasks = [
    { id: "seed-1", title: "Review project requirements", priority: "High", category: "Work", dueDate: "", completed: false },
    { id: "seed-2", title: "Practice JavaScript DOM methods", priority: "Medium", category: "Study", dueDate: "", completed: false },
    { id: "seed-3", title: "Plan tomorrow's priorities", priority: "Low", category: "Personal", dueDate: "", completed: true }
  ];
  let tasks;
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    tasks = Array.isArray(stored) ? stored : seedTasks;
  } catch {
    tasks = seedTasks;
  }

  const App = {
    tasks,
    filter: "all",
    saveTasks() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.tasks));
      this.render();
    },
    addTask(task) {
      this.tasks.unshift({ id: `${Date.now()}-${Math.random().toString(16).slice(2)}`, ...task, completed: false });
      this.saveTasks();
    },
    deleteTask(id) {
      this.tasks = this.tasks.filter(task => task.id !== id);
      this.saveTasks();
    },
    toggleTask(id) {
      const task = this.tasks.find(item => item.id === id);
      if (task) task.completed = !task.completed;
      this.saveTasks();
    },
    setFilter(filter) {
      this.filter = filter;
      this.render();
    },
    getStats() {
      const total = this.tasks.length;
      const completed = this.tasks.filter(task => task.completed).length;
      return { total, completed, remaining: total - completed, rate: total ? Math.round(completed / total * 100) : 0 };
    },
    render() {
      document.dispatchEvent(new CustomEvent("momentum:render"));
    }
  };
  window.MomentumApp = App;
  App.render();
})();
