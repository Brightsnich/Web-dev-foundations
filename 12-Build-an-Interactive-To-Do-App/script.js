const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const taskCount = document.querySelector("#task-count");

tasks = [
  { text: "Master HTML & Semantic Layouts", completed: true },
  { text: "Style Layouts with CSS Flexbox", completed: false },
];

// console.log(tasks)

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "task-item";

    const span = document.createElement("span");
    span.textContent = task.text;
    if (task.completed) {
      span.classList.add("completed");
    }

    span.addEventListener("click", ()=>{
        tasks[index].completed = !tasks[index].completed;
        renderTasks();
    })

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.addEventListener("click", ()=>{
        tasks.splice(index, 1);
        renderTasks();
    })

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });

  const remaining = tasks.filter((task) => !task.completed).length;
  taskCount.textContent = `${remaining} task${remaining === 1 ? "" : "s"} remaining`;
}

taskForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const newTaskText = taskInput.value;
    if (newTaskText === "") return;

    tasks.push({ text: newTaskText, completed: false });
    taskInput.value = "";
    renderTasks();

});

renderTasks();
