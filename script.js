const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const pendingList = document.getElementById("pendingList");
const completedList = document.getElementById("completedList");

addBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  const taskItem = createTaskElement(taskText, new Date());
  pendingList.appendChild(taskItem);
  taskInput.value = "";
});

function createTaskElement(text, date, isCompleted = false) {
  const li = document.createElement("li");

  const taskText = document.createElement("div");
  taskText.className = "task-text";
  taskText.textContent = text;

  const timestamp = document.createElement("div");
  timestamp.className = "timestamp";
  timestamp.textContent = isCompleted
    ? `Completed: ${date.toLocaleString()}`
    : `Added: ${date.toLocaleString()}`;

  const actions = document.createElement("div");
  actions.className = "actions";

  
  if (!isCompleted) {
    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✔";
    completeBtn.className = "complete-btn";
    completeBtn.onclick = () => {
      pendingList.removeChild(li);
      const completedTask = createTaskElement(text, new Date(), true);
      completedList.appendChild(completedTask);
    };
    actions.appendChild(completeBtn);
  }

  
  const editBtn = document.createElement("button");
  editBtn.textContent = "✏️";
  editBtn.className = "edit-btn";
  editBtn.onclick = () => {
    const newText = prompt("Edit your task:", text);
    if (newText && newText.trim() !== "") {
      taskText.textContent = newText.trim();
    }
  };
  actions.appendChild(editBtn);

  
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑️";
  deleteBtn.className = "delete-btn";
  deleteBtn.onclick = () => {
    li.remove();
  };
  actions.appendChild(deleteBtn);

  li.appendChild(taskText);
  li.appendChild(timestamp);
  li.appendChild(actions);

  return li;
}
