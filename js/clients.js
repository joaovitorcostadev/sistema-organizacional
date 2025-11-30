// Gerenciamento de clientes
let clients = [];

// Inicializa o módulo de clientes
function initializeClients() {
  // Carrega clientes do localStorage
  clients = getFromLocalStorage("clients") || [];

  // Configura o botão de adicionar cliente
  document
    .getElementById("add-client-btn")
    .addEventListener("click", addClient);

  // Renderiza os clientes
  renderClients();
}

// Adiciona um novo cliente
function addClient() {
  const nameInput = document.getElementById("client-name");
  const emailInput = document.getElementById("client-email");
  const phoneInput = document.getElementById("client-phone");

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const phone = phoneInput.value.trim();

  if (!name) {
    alert("Por favor, insira um nome para o cliente.");
    return;
  }

  const newClient = {
    id: Date.now(),
    name,
    email,
    phone,
    createdAt: new Date().toISOString(),
  };

  clients.push(newClient);
  saveClients();
  renderClients();
  updateDashboard();

  // Limpa os campos do formulário
  nameInput.value = "";
  emailInput.value = "";
  phoneInput.value = "";
}

// Renderiza a lista de clientes
function renderClients() {
  const clientList = document.getElementById("client-list");
  clientList.innerHTML = "";

  if (clients.length === 0) {
    const emptyMessage = document.createElement("div");
    emptyMessage.className = "client-item";
    emptyMessage.textContent = "Nenhum cliente cadastrado.";
    clientList.appendChild(emptyMessage);
    return;
  }

  clients.forEach((client) => {
    const clientItem = document.createElement("div");
    clientItem.className = "client-item";

    clientItem.innerHTML = `
            <div class="client-info">
                <h3>${client.name}</h3>
                <p>E-mail: ${client.email || "Não informado"}</p>
                <p>Telefone: ${client.phone || "Não informado"}</p>
            </div>
            <div class="client-actions">
                <button class="btn btn-edit" onclick="editClient(${
                  client.id
                })">Editar</button>
                <button class="btn btn-delete" onclick="deleteClient(${
                  client.id
                })">Excluir</button>
            </div>
        `;

    clientList.appendChild(clientItem);
  });
}

// Edita um cliente (simplificado - em uma versão mais completa, implementaria um modal)
function editClient(id) {
  const client = clients.find((c) => c.id === id);
  if (client) {
    const newName = prompt("Novo nome:", client.name);
    const newEmail = prompt("Novo e-mail:", client.email);
    const newPhone = prompt("Novo telefone:", client.phone);

    if (newName !== null) {
      client.name = newName.trim();
      client.email = newEmail ? newEmail.trim() : "";
      client.phone = newPhone ? newPhone.trim() : "";

      saveClients();
      renderClients();
    }
  }
}

// Exclui um cliente
function deleteClient(id) {
  if (confirm("Tem certeza que deseja excluir este cliente?")) {
    clients = clients.filter((client) => client.id !== id);
    saveClients();
    renderClients();
    updateDashboard();
  }
}

// Salva os clientes no localStorage
function saveClients() {
  saveToLocalStorage("clients", clients);
}

// Obtém todos os clientes
function getClients() {
  return clients;
}

// Inicializa o módulo financeiro
function initializeFinance() {
  // Carrega transações do localStorage
  financeTransactions = getFromLocalStorage("financeTransactions") || [];

  // Configura o botão de adicionar transação
  document
    .getElementById("add-finance-btn")
    .addEventListener("click", addFinanceTransaction);

  // Renderiza as transações e atualiza o resumo
  renderFinanceTransactions();
  updateFinanceSummary();
}

// Adiciona uma nova transação financeira
function addFinanceTransaction() {
  const descriptionInput = document.getElementById("finance-description");
  const amountInput = document.getElementById("finance-amount");
  const typeInput = document.getElementById("finance-type");
  const dateInput = document.getElementById("finance-date");

  const description = descriptionInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const type = typeInput.value;
  const date = dateInput.value;

  if (!description || isNaN(amount) || amount <= 0) {
    alert("Por favor, preencha todos os campos corretamente.");
    return;
  }

  const newTransaction = {
    id: Date.now(),
    description,
    amount,
    type,
    date: date || new Date().toISOString().split("T")[0],
  };

  financeTransactions.push(newTransaction);
  saveFinanceTransactions();
  renderFinanceTransactions();
  updateFinanceSummary();
  updateDashboard();

  // Limpa os campos do formulário
  descriptionInput.value = "";
  amountInput.value = "";
  typeInput.value = "receita";
  dateInput.value = "";
}

// Renderiza a lista de transações financeiras
function renderFinanceTransactions() {
  const financeList = document.getElementById("finance-list");
  financeList.innerHTML = "";

  if (financeTransactions.length === 0) {
    const emptyMessage = document.createElement("div");
    emptyMessage.className = "finance-item";
    emptyMessage.textContent = "Nenhuma transação registrada.";
    financeList.appendChild(emptyMessage);
    return;
  }

  // Ordena as transações por data (mais recente primeiro)
  const sortedTransactions = [...financeTransactions].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  sortedTransactions.forEach((transaction) => {
    const transactionItem = document.createElement("div");
    transactionItem.className = `finance-item ${transaction.type}`;

    transactionItem.innerHTML = `
            <div class="finance-info">
                <h3>${transaction.description}</h3>
                <p>${new Date(transaction.date).toLocaleDateString("pt-BR")}</p>
            </div>
            <div class="finance-amount">
                R$ ${transaction.amount.toFixed(2)}
            </div>
            <div class="finance-actions">
                <button class="btn btn-delete" onclick="deleteFinanceTransaction(${
                  transaction.id
                })">Excluir</button>
            </div>
        `;

    financeList.appendChild(transactionItem);
  });
}

// Atualiza o resumo financeiro
function updateFinanceSummary() {
  const totalIncome = financeTransactions
    .filter((t) => t.type === "receita")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = financeTransactions
    .filter((t) => t.type === "despesa")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpenses;

  document.getElementById(
    "total-income"
  ).textContent = `R$ ${totalIncome.toFixed(2)}`;
  document.getElementById(
    "total-expenses"
  ).textContent = `R$ ${totalExpenses.toFixed(2)}`;
  document.getElementById("balance").textContent = `R$ ${balance.toFixed(2)}`;

  // Adiciona classe baseada no saldo
  const balanceElement = document.getElementById("balance");
  balanceElement.className = "";
  if (balance > 0) {
    balanceElement.classList.add("positive");
  } else if (balance < 0) {
    balanceElement.classList.add("negative");
  }
}

// Exclui uma transação financeira
function deleteFinanceTransaction(id) {
  if (confirm("Tem certeza que deseja excluir esta transação?")) {
    financeTransactions = financeTransactions.filter((t) => t.id !== id);
    saveFinanceTransactions();
    renderFinanceTransactions();
    updateFinanceSummary();
    updateDashboard();
  }
}

// Salva as transações financeiras no localStorage
function saveFinanceTransactions() {
  saveToLocalStorage("financeTransactions", financeTransactions);
}

// Obtém todas as transações financeiras
function getFinanceTransactions() {
  return financeTransactions;
}
