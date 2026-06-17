// Rendu DOM : palette de modules + cartes patients
window.App = window.App || {};

App.Render = (function () {
  const el = (tag, cls, html) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };

  function age(naissance) {
    if (!naissance) return null;
    const d = new Date(naissance);
    if (isNaN(d)) return null;
    const diff = Date.now() - d.getTime();
    return Math.floor(diff / (365.25 * 24 * 3600 * 1000));
  }

  function fmtDate(naissance) {
    if (!naissance) return "—";
    const d = new Date(naissance);
    if (isNaN(d)) return naissance;
    return d.toLocaleDateString("fr-BE");
  }

  // ---- Palette ----
  function moduleChip(m, draggable) {
    const cat = App.CATEGORIES[m.cat];
    const chip = el("div", "chip", `<span class="chip-ic">${m.icon}</span><span>${m.label}</span>`);
    chip.style.setProperty("--cat", cat.color);
    chip.dataset.moduleId = m.id;
    if (draggable) chip.draggable = true;
    return chip;
  }

  function renderPalette(root) {
    root.innerHTML = "";
    Object.entries(App.CATEGORIES).forEach(([key, cat]) => {
      const group = el("div", "pal-group");
      const head = el("div", "pal-head", `<span class="dot" style="background:${cat.color}"></span>${cat.label}`);
      group.appendChild(head);
      const list = el("div", "pal-list");
      App.MODULES.filter((m) => m.cat === key).forEach((m) => list.appendChild(moduleChip(m, true)));
      group.appendChild(list);
      root.appendChild(group);
    });
  }

  // ---- Cartes patients ----
  function patientCard(p) {
    const card = el("div", "card");
    card.dataset.patientId = p.id;

    const a = age(p.naissance);
    const initials = ((p.prenom[0] || "") + (p.nom[0] || "")).toUpperCase();
    const header = el("div", "card-head");
    header.innerHTML = `
      <div class="avatar">${initials || "?"}</div>
      <div class="card-id">
        <div class="card-name">${p.prenom} ${p.nom}</div>
        <div class="card-meta">${p.chambre ? "Ch. " + p.chambre + " · " : ""}${fmtDate(p.naissance)}${a != null ? " · " + a + " ans" : ""}</div>
      </div>`;
    const del = el("button", "card-del", "✕");
    del.title = "Supprimer le patient";
    del.dataset.delPatient = p.id;
    header.appendChild(del);
    card.appendChild(header);

    const drop = el("div", "dropzone");
    drop.dataset.dropPatient = p.id;
    if (p.modules.length === 0) {
      drop.appendChild(el("div", "empty", "Glissez des modules de soins ici"));
    } else {
      p.modules.forEach((mid) => {
        const m = App.MODULE_BY_ID[mid];
        if (!m) return;
        const chip = moduleChip(m, true);
        chip.classList.add("attached");
        chip.dataset.patientId = p.id;
        const x = el("button", "chip-x", "✕");
        x.dataset.removeModule = mid;
        x.dataset.fromPatient = p.id;
        chip.appendChild(x);
        drop.appendChild(chip);
      });
    }
    card.appendChild(drop);

    const count = el("div", "card-foot", `${p.modules.length} module${p.modules.length > 1 ? "s" : ""}`);
    card.appendChild(count);
    return card;
  }

  function renderPatients(root) {
    root.innerHTML = "";
    const list = App.Patients.all();
    if (list.length === 0) {
      root.appendChild(el("div", "no-patient", "Aucun patient. Ajoutez-en un avec le bouton « + Patient »."));
      return;
    }
    list.forEach((p) => root.appendChild(patientCard(p)));
  }

  return { renderPalette, renderPatients };
})();
