// Navegação entre abas
document.addEventListener("DOMContentLoaded", function () {
  // Configuração da navegação por abas
  const navLinks = document.querySelectorAll(".nav-link");
  const tabContents = document.querySelectorAll(".tab-content");

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      // Remove a classe active de todos os links e conteúdos
      navLinks.forEach((l) => l.classList.remove("active"));
      tabContents.forEach((content) => content.classList.remove("active"));

      // Adiciona a classe active ao link clicado
      this.classList.add("active");

      // Mostra o conteúdo correspondente
      const tabId = this.getAttribute("data-tab");
      document.getElementById(tabId).classList.add("active");
    });
  });

  // Inicializa os módulos
  initializeTasks();
  initializeClients();
  initializeFinance();
  updateDashboard();
});

// Atualiza o dashboard
function updateDashboard() {
  // Atualiza contagem de tarefas pendentes
  const pendingTasks = getTasks().filter((task) => !task.completed);
  document.getElementById("pending-tasks-count").textContent =
    pendingTasks.length;

  // Atualiza contagem de clientes
  const clients = getClients();
  document.getElementById("total-clients-count").textContent = clients.length;

  // Atualiza receita do mês
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  const monthlyTransactions = getFinanceTransactions().filter((transaction) => {
    const transactionDate = new Date(transaction.date);
    return (
      transactionDate.getMonth() === currentMonth &&
      transactionDate.getFullYear() === currentYear &&
      transaction.type === "receita"
    );
  });

  const monthlyRevenue = monthlyTransactions.reduce((total, transaction) => {
    return total + parseFloat(transaction.amount);
  }, 0);

  document.getElementById(
    "monthly-revenue"
  ).textContent = `R$ ${monthlyRevenue.toFixed(2)}`;

  // Atualiza atividades recentes
  updateRecentActivities();
}

// Atualiza a lista de atividades recentes
function updateRecentActivities() {
  const activitiesList = document.getElementById("recent-activities-list");
  activitiesList.innerHTML = "";

  // Obtém as 5 atividades mais recentes (tarefas concluídas, clientes adicionados, transações)
  const recentTasks = getTasks()
    .filter((task) => task.completed)
    .sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt))
    .slice(0, 3)
    .map((task) => ({
      type: "task",
      text: `Tarefa "${task.title}" concluída`,
      date: task.completedAt,
    }));

  const recentClients = getClients()
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 3)
    .map((client) => ({
      type: "client",
      text: `Cliente "${client.name}" adicionado`,
      date: client.createdAt,
    }));

  const recentTransactions = getFinanceTransactions()
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 4)
    .map((transaction) => ({
      type: "finance",
      text: `${
        transaction.type === "receita" ? "Receita" : "Despesa"
      } de R$ ${parseFloat(transaction.amount).toFixed(2)}`,
      date: transaction.date,
    }));

  // Combina e ordena todas as atividades
  const allActivities = [
    ...recentTasks,
    ...recentClients,
    ...recentTransactions,
  ]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  // Adiciona as atividades à lista
  allActivities.forEach((activity) => {
    const li = document.createElement("li");
    li.textContent = activity.text;
    activitiesList.appendChild(li);
  });

  if (allActivities.length === 0) {
    const li = document.createElement("li");
    li.textContent = "Nenhuma atividade recente";
    activitiesList.appendChild(li);
  }
}

// Funções de utilitário para localStorage
function saveToLocalStorage(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function getFromLocalStorage(key) {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
}
