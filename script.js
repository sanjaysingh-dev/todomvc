// toggleAll, newTask, task container

const toggleAll = document.querySelector("#toggleAll");
const newTask = document.querySelector("#newTask");
const taskContainer = document.querySelector("#taskContainer");
const taskTemplate = document.querySelector("#taskTemplate");

toggleAll.classList.add("hidden");

// buttons

const allBtn = document.querySelector("#all");
const activeBtn = document.querySelector("#active");
const completedBtn = document.querySelector("#completed");

let currentFilter = "all";

// footer

const footer = document.querySelector("#footer");
footer.classList.add("hidden");

const itemsLeft = document.querySelector("#itemsLeft");
const clearCompleted = document.querySelector("#clearCompleted");

// Adding new task

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let Id = tasks.length ? Math.max(...tasks.map((task) => task.id)) + 1 : 0;

newTask.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && newTask.value.trim() !== "") {
    tasks.push({
      id: Id++,
      title: newTask.value.trim(),
      completed: false,
    });

    newTask.value = "";

    renderTask();
  }
});

// Saving to local storage 

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Displaying the task

function renderTask() {
  
  saveTasks();

  taskContainer.innerHTML = "";

  const filteredTasks = tasks.filter((task) => {
    if (currentFilter === "active") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true;
  });

  filteredTasks.forEach((task) => {
    const clone = taskTemplate.content.cloneNode(true);

    const taskDiv = clone.querySelector("#taskDiv");
    const completeBtn = clone.querySelector("#completedBtn");
    const taskText = clone.querySelector("#taskText");
    const deleteBtn = clone.querySelector("#deleteBtn");

    taskText.textContent = task.title;

    // Completed Styling

    if (task.completed) {
      taskDiv.classList.add("completed");
      completeBtn.textContent = "✓";
      completeBtn.classList.add("border-green-500");
      taskText.classList.add("line-through", "text-gray-400");
    }

    // Complete / Uncomplete Task

    completeBtn.addEventListener("click", () => {
      task.completed = !task.completed;

      renderTask();
    });

    // Delete Task

    deleteBtn.addEventListener("click", () => {
      tasks = tasks.filter((t) => t.id !== task.id);

      renderTask();
    });

    // Edit Task

    taskText.addEventListener("dblclick", () => {
      const editInput = document.createElement("input");

      editInput.value = task.title;

      editInput.className =
        "flex-1 min-w-0 text-lg border border-gray-300 p-1 outline-none";

      taskText.replaceWith(editInput);

      editInput.focus();

      // Save Task

      function saveTask() {
        if (editInput.value.trim() !== "") {
          task.title = editInput.value.trim();
        }

        renderTask();
      }

      // Editing

      editInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          editInput.blur();
        }

        if (event.key === "Escape") {
          renderTask();
        }
      });

      editInput.addEventListener("blur", saveTask);
    });

    taskContainer.appendChild(clone);
  });

  updateFooter();
}

// Updating footer

function updateFooter() {
  const remainingTask = tasks.filter((task) => !task.completed).length;

  itemsLeft.textContent = `${remainingTask} items left!`;

  footer.classList.toggle("hidden", tasks.length === 0);

  toggleAll.classList.toggle("hidden", tasks.length === 0);

  clearCompleted.style.visibility = tasks.some((task) => task.completed)
    ? "visible"
    : "hidden";

  // Selected Filter Styling

  const selectedButton = {
    all: allBtn,
    active: activeBtn,
    completed: completedBtn,
  }[currentFilter];

  [allBtn, activeBtn, completedBtn].forEach((button) => {
    button.classList.remove("border-amber-600");
  });

  selectedButton.classList.add("border-amber-600");
}

// Filtering

allBtn.addEventListener("click", () => {
  currentFilter = "all";

  renderTask();
});

activeBtn.addEventListener("click", () => {
  currentFilter = "active";

  renderTask();
});

completedBtn.addEventListener("click", () => {
  currentFilter = "completed";

  renderTask();
});

// Clear Completed

clearCompleted.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.completed);

  renderTask();
});

// Toggle All

toggleAll.addEventListener("click", () => {
  const allCompleted = tasks.every((task) => task.completed);

  tasks.forEach((task) => {
    task.completed = !allCompleted;
  });

  renderTask();
});

// Initial Render

renderTask();
