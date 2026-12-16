/* MAHEK - feature/daily-notes: auto-save notes locally in this browser. */
(function () {
  const KEY = "momentum.daily-notes.v1";
  const notes = document.getElementById("dailyNotes");
  const status = document.getElementById("saveStatus");
  const count = document.getElementById("characterCount");
  notes.maxLength = 1000;
  notes.value = localStorage.getItem(KEY) || "";

  function updateCount() { count.textContent = `${notes.value.length} / 1000`; }
  notes.addEventListener("input", () => {
    localStorage.setItem(KEY, notes.value);
    status.textContent = "Saved just now";
    updateCount();
  });
  updateCount();
})();
