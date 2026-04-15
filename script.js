const modalOverlay = document.getElementById("modalOverlay");
const editBtn = document.getElementById("editBtn");
const cancelBtn = document.getElementById("cancelBtn");
const saveBtn = document.getElementById("saveBtn");

const state = {
  title: "Build advanced todo card",
  description:
    "This is a long description that demonstrates expand and collapse functionality.",
  priority: "High",
  status: "Pending",
  dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
};

const el = (id) => document.getElementById(id);

// ELEMENTS
const titleEl = el("title");
const descEl = el("description");
const priorityEl = el("priorityText");
const indicatorEl = el("priorityIndicator");
const statusControl = el("statusControl");
const checkbox = el("toggle");
const dueDateEl = el("dueDate");
const timeRemainingEl = el("timeRemaining");
const overdueEl = el("overdue");
const expandBtn = el("expandBtn");
const collapsible = el("collapsible");
const editForm = el("editForm");

// INIT
function render() {
  titleEl.textContent = state.title;
  descEl.textContent = state.description;
  priorityEl.textContent = state.priority;
  statusControl.value = state.status;

  // priority indicator
  indicatorEl.className = "indicator " + state.priority.toLowerCase();

  // checkbox sync
  checkbox.checked = state.status === "Done";

  // completed style
  titleEl.classList.toggle("completed", state.status === "Done");

  updateTime();
}

function updateTime() {
  if (state.status === "Done") {
    timeRemainingEl.textContent = "Completed";
    return;
  }

  const now = new Date();
  const diff = state.dueDate - now;

  dueDateEl.textContent = "Due " + state.dueDate.toLocaleString();

  if (diff <= 0) {
    overdueEl.textContent = "Overdue";
    overdueEl.classList.add("overdue");

    const hours = Math.floor(Math.abs(diff) / (1000 * 60 * 60));
    timeRemainingEl.textContent = `Overdue by ${hours} hours`;
  } else {
    overdueEl.textContent = "";

    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days > 0) timeRemainingEl.textContent = `Due in ${days} days`;
    else if (hours > 0) timeRemainingEl.textContent = `Due in ${hours} hours`;
    else timeRemainingEl.textContent = `Due in ${minutes} minutes`;
  }
}

setInterval(updateTime, 60000);

// STATUS LOGIC
checkbox.addEventListener("change", () => {
  state.status = checkbox.checked ? "Done" : "Pending";
  render();
});

statusControl.addEventListener("change", () => {
  state.status = statusControl.value;
  render();
});

// EXPAND

expandBtn.addEventListener("click", () => {
  const isExpanded = expandBtn.getAttribute("aria-expanded") === "true";

  expandBtn.setAttribute("aria-expanded", !isExpanded);
  expandBtn.textContent = isExpanded ? "Show more" : "Show less";

  collapsible.classList.toggle("expanded");
  collapsible.classList.toggle("collapsed");
});

// MODAL LOGIC
function openModal() {
  modalOverlay.classList.remove("hidden");
  setTimeout(() => modalOverlay.classList.add("active"), 10);

  document.getElementById("editTitle").focus();
}

function closeModal() {
  modalOverlay.classList.remove("active");
  setTimeout(() => modalOverlay.classList.add("hidden"), 250);

  editBtn.focus(); // accessibility
}

// OPEN
editBtn.addEventListener("click", () => {
  document.getElementById("editTitle").value = state.title;
  document.getElementById("editDesc").value = state.description;
  document.getElementById("editPriority").value = state.priority;
  document.getElementById("editDue").value =
    state.dueDate.toISOString().slice(0,16);

  openModal();
});

// SAVE
saveBtn.addEventListener("click", () => {
  state.title = document.getElementById("editTitle").value;
  state.description = document.getElementById("editDesc").value;
  state.priority = document.getElementById("editPriority").value;
  state.dueDate = new Date(document.getElementById("editDue").value);

  render();
  closeModal();
});

// CANCEL
cancelBtn.addEventListener("click", closeModal);

// CLICK OUTSIDE
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) closeModal();
});

// ESC KEY
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});


document.getElementById("saveBtn").addEventListener("click", () => {
  state.title = el("editTitle").value;
  state.description = el("editDesc").value;
  state.priority = el("editPriority").value;
  state.dueDate = new Date(el("editDue").value);

  editForm.classList.add("hidden");
  render();
});

document.getElementById("cancelBtn").addEventListener("click", () => {
  editForm.classList.add("hidden");
});

render();
