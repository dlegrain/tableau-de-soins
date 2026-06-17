// Drag & drop : palette -> patient, patient -> patient, patient -> palette (retrait)
window.App = window.App || {};

App.DragDrop = (function () {
  let drag = null; // { moduleId, from: "palette" | patientId }
  let onChange = function () {};

  function bind(refresh) { onChange = refresh; }

  function handleDragStart(e) {
    const chip = e.target.closest(".chip[data-module-id]");
    if (!chip) return;
    drag = {
      moduleId: chip.dataset.moduleId,
      from: chip.dataset.patientId || "palette",
    };
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", drag.moduleId);
    chip.classList.add("dragging");
  }

  function handleDragEnd(e) {
    const chip = e.target.closest(".chip");
    if (chip) chip.classList.remove("dragging");
    document.querySelectorAll(".dropzone.over, #palette.over").forEach((n) => n.classList.remove("over"));
    drag = null;
  }

  function dropzoneFrom(e) {
    return e.target.closest(".dropzone[data-drop-patient]");
  }

  function handleDragOver(e) {
    const zone = dropzoneFrom(e);
    const palette = e.target.closest("#palette");
    if (zone) { e.preventDefault(); zone.classList.add("over"); }
    else if (palette && drag && drag.from !== "palette") { e.preventDefault(); palette.classList.add("over"); }
  }

  function handleDragLeave(e) {
    const zone = dropzoneFrom(e);
    if (zone && !zone.contains(e.relatedTarget)) zone.classList.remove("over");
    const palette = e.target.closest("#palette");
    if (palette && !palette.contains(e.relatedTarget)) palette.classList.remove("over");
  }

  function handleDrop(e) {
    if (!drag) return;
    const zone = dropzoneFrom(e);
    const palette = e.target.closest("#palette");

    if (zone) {
      e.preventDefault();
      const toId = zone.dataset.dropPatient;
      if (drag.from === "palette") App.Patients.addModule(toId, drag.moduleId);
      else App.Patients.moveModule(drag.from, toId, drag.moduleId);
      onChange();
    } else if (palette && drag.from !== "palette") {
      e.preventDefault();
      App.Patients.removeModule(drag.from, drag.moduleId); // retrait par glisser vers la palette
      onChange();
    }
    handleDragEnd(e);
  }

  function attach(scope) {
    scope.addEventListener("dragstart", handleDragStart);
    scope.addEventListener("dragend", handleDragEnd);
    scope.addEventListener("dragover", handleDragOver);
    scope.addEventListener("dragleave", handleDragLeave);
    scope.addEventListener("drop", handleDrop);
  }

  return { attach, bind };
})();
