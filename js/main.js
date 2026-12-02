const detailsModal = document.getElementById("detailsModal");

detailsModal.addEventListener("show.bs.modal", (event) => {
  const trigger = event.relatedTarget;

  if (!(trigger instanceof HTMLElement)) {
    return;
  }

  document.getElementById("detailsModalLabel").textContent = trigger.dataset.title;
  document.getElementById("modalCategory").textContent = trigger.dataset.category;
  document.getElementById("modalDescription").textContent = trigger.dataset.description;
  document.getElementById("modalDate").textContent = trigger.dataset.date;
});

document.getElementById("currentYear").textContent = new Date().getFullYear();

console.log('App initialized');
