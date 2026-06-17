// Point d'entrée : init, formulaire d'ajout, actions, recherche
window.App = window.App || {};

(function () {
  const $ = (sel) => document.querySelector(sel);

  let paletteEl, patientsEl, searchEl;

  function refresh() {
    App.Render.renderPatients(patientsEl);
    applyFilter();
  }

  function applyFilter() {
    const q = (searchEl.value || "").trim().toLowerCase();
    patientsEl.querySelectorAll(".card").forEach((card) => {
      const name = card.querySelector(".card-name").textContent.toLowerCase();
      card.style.display = !q || name.includes(q) ? "" : "none";
    });
  }

  // ---- Modale d'ajout ----
  function openModal() { $("#modal").classList.add("show"); $("#f-prenom").focus(); }
  function closeModal() { $("#modal").classList.remove("show"); $("#patient-form").reset(); }

  function submitPatient(e) {
    e.preventDefault();
    const data = {
      prenom: $("#f-prenom").value,
      nom: $("#f-nom").value,
      naissance: $("#f-naissance").value,
      chambre: $("#f-chambre").value,
    };
    if (!data.prenom.trim() || !data.nom.trim()) return;
    App.Patients.add(data);
    closeModal();
    refresh();
  }

  // ---- Clics délégués sur les cartes ----
  function onPatientsClick(e) {
    const del = e.target.closest("[data-del-patient]");
    if (del) {
      const p = App.Patients.get(del.dataset.delPatient);
      if (p && confirm(`Supprimer ${p.prenom} ${p.nom} ?`)) { App.Patients.remove(p.id); refresh(); }
      return;
    }
    const x = e.target.closest("[data-remove-module]");
    if (x) {
      App.Patients.removeModule(x.dataset.fromPatient, x.dataset.removeModule);
      refresh();
    }
  }

  function init() {
    paletteEl = $("#palette");
    patientsEl = $("#patients");
    searchEl = $("#search");

    App.Patients.init();
    App.Render.renderPalette(paletteEl);
    refresh();

    App.DragDrop.bind(refresh);
    App.DragDrop.attach(paletteEl);
    App.DragDrop.attach(patientsEl);

    patientsEl.addEventListener("click", onPatientsClick);
    searchEl.addEventListener("input", applyFilter);

    $("#add-btn").addEventListener("click", openModal);
    $("#modal-close").addEventListener("click", closeModal);
    $("#modal-cancel").addEventListener("click", closeModal);
    $("#patient-form").addEventListener("submit", submitPatient);
    $("#modal").addEventListener("click", (e) => { if (e.target.id === "modal") closeModal(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
