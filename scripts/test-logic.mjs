// Test réel de la logique métier (data + storage + patients) hors navigateur.
import fs from "node:fs";
import vm from "node:vm";

const store = new Map();
const sandbox = {
  console,
  localStorage: {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
  },
  Date,
  Math,
  JSON,
};
sandbox.window = sandbox; // window.App === App global
vm.createContext(sandbox);

for (const f of ["js/data.js", "js/storage.js", "js/patients.js"]) {
  vm.runInContext(fs.readFileSync(new URL("../" + f, import.meta.url), "utf8"), sandbox, { filename: f });
}

const { App } = sandbox;
let pass = 0, fail = 0;
const ok = (cond, msg) => { (cond ? pass++ : fail++); console.log((cond ? "✓ " : "✗ ") + msg); };

// 1. Seed de démo
App.Patients.init();
ok(App.Patients.all().length === 3, "3 patients de démo créés");
ok(App.MODULES.length === 26, "26 modules au catalogue (" + App.MODULES.length + ")");

// 2. Ajout patient
const p = App.Patients.add({ nom: "Test", prenom: "Alice", naissance: "1990-01-01", chambre: "300" });
ok(App.Patients.all().length === 4, "patient ajouté");

// 3. Attache module (+ pas de doublon)
ok(App.Patients.addModule(p.id, "perfusion") === true, "module perfusion attaché");
ok(App.Patients.addModule(p.id, "perfusion") === false, "doublon refusé");
ok(App.Patients.get(p.id).modules.includes("perfusion"), "module présent sur le patient");

// 4. Module inexistant refusé
ok(App.Patients.addModule(p.id, "inexistant") === false, "module inconnu refusé");

// 5. Déplacement entre patients (module que la cible n'a pas)
const q = App.Patients.all()[0];
App.Patients.moveModule(p.id, q.id, "perfusion"); // Marie a déjà perfusion -> refusé
ok(App.Patients.get(p.id).modules.includes("perfusion"), "déplacement refusé si doublon chez la cible");
App.Patients.addModule(p.id, "kine");
App.Patients.moveModule(p.id, q.id, "kine");
ok(!App.Patients.get(p.id).modules.includes("kine") && App.Patients.get(q.id).modules.includes("kine"),
   "module déplacé p -> q");

// 6. Retrait module
App.Patients.removeModule(q.id, "kine");
ok(!App.Patients.get(q.id).modules.includes("kine"), "module retiré");

// 7. Persistance : recharge depuis le "localStorage"
const reloaded = App.Storage.load();
ok(Array.isArray(reloaded) && reloaded.length === 4, "état persisté et rechargé (" + reloaded.length + ")");

// 8. Suppression patient
App.Patients.remove(p.id);
ok(App.Patients.all().length === 3, "patient supprimé");

console.log(`\n${pass} réussis, ${fail} échoués`);
process.exit(fail ? 1 : 0);
