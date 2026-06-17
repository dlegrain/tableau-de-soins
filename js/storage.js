// Persistance localStorage — démo (pas de backend)
window.App = window.App || {};

App.Storage = (function () {
  const KEY = "soins_patients_v1";

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      return Array.isArray(data) ? data : null;
    } catch (e) {
      console.warn("Lecture localStorage échouée :", e);
      return null;
    }
  }

  function save(patients) {
    try {
      localStorage.setItem(KEY, JSON.stringify(patients));
    } catch (e) {
      console.warn("Écriture localStorage échouée :", e);
    }
  }

  return { load, save };
})();
