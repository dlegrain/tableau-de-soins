// État + logique métier des patients
window.App = window.App || {};

App.Patients = (function () {
  let patients = [];

  function uid() {
    return "p_" + Math.random().toString(36).slice(2, 9) + Date.now().toString(36);
  }

  function persist() { App.Storage.save(patients); }

  function all() { return patients; }

  function get(id) { return patients.find((p) => p.id === id); }

  function add({ nom, prenom, naissance, chambre }) {
    const p = {
      id: uid(),
      nom: (nom || "").trim(),
      prenom: (prenom || "").trim(),
      naissance: naissance || "",
      chambre: (chambre || "").trim(),
      modules: [],
    };
    patients.push(p);
    persist();
    return p;
  }

  function remove(id) {
    patients = patients.filter((p) => p.id !== id);
    persist();
  }

  function addModule(patientId, moduleId) {
    const p = get(patientId);
    if (!p || !App.MODULE_BY_ID[moduleId]) return false;
    if (p.modules.includes(moduleId)) return false; // pas de doublon
    p.modules.push(moduleId);
    persist();
    return true;
  }

  function removeModule(patientId, moduleId) {
    const p = get(patientId);
    if (!p) return;
    p.modules = p.modules.filter((m) => m !== moduleId);
    persist();
  }

  function moveModule(fromId, toId, moduleId) {
    if (fromId === toId) return false;
    const ok = addModule(toId, moduleId);
    if (ok) removeModule(fromId, moduleId);
    return ok;
  }

  // Seed de démo au premier lancement
  function init() {
    const saved = App.Storage.load();
    if (saved) { patients = saved; return; }
    add({ nom: "Dupont", prenom: "Marie", naissance: "1948-03-12", chambre: "204" });
    add({ nom: "Lambert", prenom: "Joseph", naissance: "1955-11-30", chambre: "207" });
    add({ nom: "Nguyen", prenom: "Linh", naissance: "1972-06-05", chambre: "211" });
    patients[0].modules = ["toilette-complete", "perfusion", "tension", "medicaments"];
    patients[1].modules = ["toilette-lavabo", "soin-pieds", "glycemie"];
    patients[2].modules = ["a-jeun", "prise-sang"];
    persist();
  }

  return { all, get, add, remove, addModule, removeModule, moveModule, init };
})();
