// Select elements
const balanceEl = document.getElementById("balance");
const transactionForm = document.getElementById("transactionForm");
const transactionList = document.getElementById("transactionList");
const errorMsg = document.getElementById("errorMsg");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// --------------------
// Display Transactions
// --------------------
function renderTransactions() {
  transactionList.innerHTML = "";

  transactions.forEach((transaction, index) => {
    const li = document.createElement("li");
    li.classList.add("transaction-item");
    li.classList.add(transaction.type);

    li.innerHTML = `
      <span>${transaction.name}</span>
      <span>
        ${transaction.type === "income" ? "+" : "-"}$${transaction.amount.toFixed(2)}
        <button class="delete-btn" onclick="deleteTransaction(${index})">×</button>
      </span>
    `;

    transactionList.appendChild(li);
  });

  updateBalance();
}

// --------------------
// Update Balance
// --------------------
function updateBalance() {
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);
  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income - expense;
  balanceEl.textContent = balance.toFixed(2);
}

// --------------------
// Add Transaction
// --------------------
transactionForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("transactionName").value.trim();
  const amountInput = document.getElementById("transactionAmount").value;
  const type = document.getElementById("transactionType").value;
  const amount = Math.abs(parseFloat(amountInput));

  if (!name || isNaN(amount) || amount === 0) {
    errorMsg.textContent = "⚠️ Please enter a valid name and amount.";
    return;
  }

  errorMsg.textContent = "";

  const transaction = { name, amount, type };
  transactions.push(transaction);

  localStorage.setItem("transactions", JSON.stringify(transactions));
  renderTransactions();

  transactionForm.reset();
});

// --------------------
// Delete Transaction
// --------------------
function deleteTransaction(index) {
  transactions.splice(index, 1);
  localStorage.setItem("transactions", JSON.stringify(transactions));
  renderTransactions();
}

// --------------------
// Initialize App
// --------------------
document.addEventListener("DOMContentLoaded", renderTransactions);
