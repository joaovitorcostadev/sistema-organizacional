// Gerenciamento de tarefas
let tasks = [];

// Inicializa o módulo de tarefas
function initializeTasks() {
  // Carrega tarefas do localStorage
  tasks = getFromLocalStorage("tasks") || [];

  // Configura o botão de adicionar tarefa
  document.getElementById("add-task-btn").addEventListener("click", addTask);

  // Configura os filtros de tarefas
  const filterButtons = document.querySelectorAll(".filter-btn");
  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Remove a classe active de todos os botões
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      // Adiciona a classe active ao botão clicado
      this.classList.add("active");
      // Filtra as tarefas
      filterTasks(this.getAttribute("data-filter"));
    });
  });

  // Renderiza as tarefas
  renderTasks();
}

// Adiciona uma nova tarefa
function addTask() {
  const titleInput = document.getElementById("task-title");
  const descriptionInput = document.getElementById("task-description");
  const deadlineInput = document.getElementById("task-deadline");
  const priorityInput = document.getElementById("task-priority");

  const title = titleInput.value.trim();
  const description = descriptionInput.value.trim();
  const deadline = deadlineInput.value;
  const priority = priorityInput.value;

  if (!title) {
    alert("Por favor, insira um título para a tarefa.");
    return;
  }

  const newTask = {
    id: Date.now(),
    title,
    description,
    deadline,
    priority,
    completed: false,
    createdAt: new Date().toISOString(),
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();
  updateDashboard();

  // Limpa os campos do formulário
  titleInput.value = "";
  descriptionInput.value = "";
  deadlineInput.value = "";
  priorityInput.value = "baixa";
}

// Renderiza a lista de tarefas
function renderTasks(filter = "all") {
  const taskList = document.getElementById("task-list");
  taskList.innerHTML = "";

  let filteredTasks = tasks;

  if (filter === "pending") {
    filteredTasks = tasks.filter((task) => !task.completed);
  } else if (filter === "completed") {
    filteredTasks = tasks.filter((task) => task.completed);
  }

  if (filteredTasks.length === 0) {
    const emptyMessage = document.createElement("div");
    emptyMessage.className = "task-item";
    emptyMessage.textContent = "Nenhuma tarefa encontrada.";
    taskList.appendChild(emptyMessage);
    return;
  }

  filteredTasks.forEach((task) => {
    const taskItem = document.createElement("div");
    taskItem.className = `task-item ${task.completed ? "completed" : ""}`;

    taskItem.innerHTML = `
            <div class="task-info">
                <h3>${task.title}</h3>
                <p>${task.description}</p>
                <p>Prazo: ${
                  task.deadline
                    ? new Date(task.deadline).toLocaleDateString("pt-BR")
                    : "Sem prazo"
                }</p>
                <span class="priority-badge priority-${task.priority}">${
      task.priority
    }</span>
            </div>
            <div class="task-actions">
                ${
                  !task.completed
                    ? `<button class="btn btn-complete" onclick="completeTask(${task.id})">Concluir</button>`
                    : ""
                }
                <button class="btn btn-delete" onclick="deleteTask(${
                  task.id
                })">Excluir</button>
            </div>
        `;

    taskList.appendChild(taskItem);
  });
}

// Filtra as tarefas
function filterTasks(filter) {
  renderTasks(filter);
}

// Marca uma tarefa como concluída
function completeTask(id) {
  const taskIndex = tasks.findIndex((task) => task.id === id);
  if (taskIndex !== -1) {
    tasks[taskIndex].completed = true;
    tasks[taskIndex].completedAt = new Date().toISOString();
    saveTasks();
    renderTasks();
    updateDashboard();
  }
}

// Exclui uma tarefa
function deleteTask(id) {
  if (confirm("Tem certeza que deseja excluir esta tarefa?")) {
    tasks = tasks.filter((task) => task.id !== id);
    saveTasks();
    renderTasks();
    updateDashboard();
  }
}

// Salva as tarefas no localStorage
function saveTasks() {
  saveToLocalStorage("tasks", tasks);
}

// Obtém todas as tarefas
function getTasks() {
  return tasks;
}
