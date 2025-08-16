document.addEventListener("DOMContentLoaded", () => {
  const todoInput = document.getElementById("taskInput");
  const addTaskButton = document.getElementById("addTaskBtn");
  const todoList = document.getElementById("taskList");

  let tasks = JSON.parse(localStorage.getItem("tasks")) || []; //array to store each task and object by parsing

  tasks.forEach((task) => renderTasks(task));

  addTaskButton.addEventListener("click", () => {
    const taskText = todoInput.value.trim(); //trim can remove extra void spaces
    if (taskText === "") return;
    const newTask = {
      // creating object of evry task
      id: Date.now(),
      text: taskText,
      completed: false,
    };
    tasks.push(newTask); //add task in array
    saveTasks();
    renderTasks(newTask);
    todoInput.value = ""; //clear the task
    console.log(tasks);
  });

  function renderTasks(task) {
    const li = document.createElement("li");
    li.setAttribute("data-id", tasks.id);
    li.innerHTML = `
      <span>${task.text}</span>
      <button>delete</button>
    `;

    li.addEventListener("click", (e) => {
      if (e.target.tagName === "BUTTON") return;
      task.completed = !task.completed;
      li.classList.toggle("completed");
      saveTasks();
    });

    li.querySelector("button").addEventListener("click", (e) => {
      e.stopPropagation();
      tasks = tasks.filter((t) => t.id !== task.id);
      li.remove();
      saveTasks();
    });

    todoList.appendChild(li);
  }

  function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks)); //store tasks to loacal storage
  }
});
