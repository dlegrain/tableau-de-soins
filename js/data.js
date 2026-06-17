// Catalogue des modules de soins — démo hôpital
// Structure : catégories (couleur + libellé) et modules (icône + libellé + catégorie)
window.App = window.App || {};

App.CATEGORIES = {
  hygiene:      { label: "Hygiène",      color: "#3b82f6" },
  soins:        { label: "Soins",        color: "#ef4444" },
  surveillance: { label: "Surveillance", color: "#8b5cf6" },
  alimentation: { label: "Alimentation", color: "#22c55e" },
  mobilite:     { label: "Mobilité",     color: "#f59e0b" },
};

App.MODULES = [
  // Hygiène
  { id: "toilette-complete", label: "Toilette complète", icon: "🛁", cat: "hygiene" },
  { id: "toilette-lavabo",   label: "Toilette au lavabo", icon: "🚰", cat: "hygiene" },
  { id: "douche",            label: "Douche",            icon: "🚿", cat: "hygiene" },
  { id: "soin-pieds",        label: "Soin des pieds",    icon: "🦶", cat: "hygiene" },
  { id: "soin-bouche",       label: "Soin de bouche",    icon: "👄", cat: "hygiene" },
  { id: "change",            label: "Change",            icon: "🩲", cat: "hygiene" },

  // Soins
  { id: "soin",        label: "Soin",            icon: "🩹", cat: "soins" },
  { id: "pansement",   label: "Pansement",       icon: "🩹", cat: "soins" },
  { id: "perfusion",   label: "Perfusion",       icon: "💧", cat: "soins" },
  { id: "prise-sang",  label: "Prise de sang",   icon: "🩸", cat: "soins" },
  { id: "injection",   label: "Injection",       icon: "💉", cat: "soins" },
  { id: "medicaments", label: "Médicaments",     icon: "💊", cat: "soins" },
  { id: "sonde",       label: "Sonde urinaire",  icon: "⚕️", cat: "soins" },

  // Surveillance
  { id: "tension",     label: "Tension artérielle", icon: "🩺", cat: "surveillance" },
  { id: "glycemie",    label: "Glycémie",           icon: "🍬", cat: "surveillance" },
  { id: "temperature", label: "Température",         icon: "🌡️", cat: "surveillance" },
  { id: "constantes",  label: "Constantes",         icon: "📊", cat: "surveillance" },
  { id: "oxygene",     label: "Oxygène / Sat.",     icon: "🫁", cat: "surveillance" },

  // Alimentation
  { id: "a-jeun",     label: "À jeun",       icon: "🚫", cat: "alimentation" },
  { id: "regime",     label: "Régime",       icon: "🥗", cat: "alimentation" },
  { id: "aide-repas", label: "Aide au repas", icon: "🍽️", cat: "alimentation" },
  { id: "hydratation", label: "Hydratation",  icon: "🥤", cat: "alimentation" },

  // Mobilité
  { id: "lever",       label: "Lever / Mobilisation", icon: "🚶", cat: "mobilite" },
  { id: "kine",        label: "Kiné",                 icon: "🏃", cat: "mobilite" },
  { id: "chute",       label: "Risque de chute",      icon: "⚠️", cat: "mobilite" },
  { id: "fauteuil",    label: "Fauteuil",             icon: "🦽", cat: "mobilite" },
];

// Index rapide id -> module
App.MODULE_BY_ID = App.MODULES.reduce((acc, m) => { acc[m.id] = m; return acc; }, {});
