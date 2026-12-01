// Get HTML elements
const form = document.getElementById("transactionForm");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");

const balanceElement = document.getElementById("balance");
const incomeElement = document.getElementById("income");
const expenseElement = document.getElementById("expense");

const transactionList = document.getElementById("transactionList");
const emptyMessage = document.getElementById("emptyMessage");
const errorElement = document.getElementById("error");

// Load transactions from Local Storage
let transactions = [];

try {
    const savedData = JSON.parse(
        localStorage.getItem("transactions") || "[]"
    );

    if (Array.isArray(savedData)) {
        transactions = savedData.filter(item =>
            item &&
            typeof item.id === "string" &&
            typeof item.title === "string" &&
            item.title.trim() !== "" &&
            Number.isFinite(item.amount) &&
            item.amount > 0 &&
            ["income", "expense"].includes(item.type)
        );
    }
} catch (error) {
    transactions = [];
}

// Format amount in Indian Rupees
function formatMoney(amount) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR"
    }).format(amount);
}

// Add Transaction
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = titleInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;

    // Form Validation
    if (title === "") {
        errorElement.textContent = "Please enter a transaction name.";
        return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
        errorElement.textContent = "Please enter a valid amount.";
        return;
    }

    if (!["income", "expense"].includes(type)) {
        errorElement.textContent = "Please select a valid type.";
        return;
    }

    errorElement.textContent = "";

    // Create transaction object
    const transaction = {
        id: crypto.randomUUID(),
        title: title,
        amount: amount,
        type: type
    };

    // Add to array
    transactions.push(transaction);

    // Save data
    saveTransactions();

    // Update dashboard
    updateDashboard();

    // Clear form
    form.reset();

});

// Save Transactions in Local Storage
function saveTransactions() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

// Calculate Total Income
function calculateIncome() {
    return transactions
        .filter(item => item.type === "income")
        .reduce((total, item) => total + item.amount, 0);
}

// Calculate Total Expenses
function calculateExpenses() {
    return transactions
        .filter(item => item.type === "expense")
        .reduce((total, item) => total + item.amount, 0);
}

// Update Dashboard
function updateDashboard() {

    const totalIncome = calculateIncome();
    const totalExpense = calculateExpenses();

    const balance = totalIncome - totalExpense;

    incomeElement.textContent = formatMoney(totalIncome);
    expenseElement.textContent = formatMoney(totalExpense);
    balanceElement.textContent = formatMoney(balance);

    displayTransactions();
}

// Display Transactions
function displayTransactions() {

    transactionList.innerHTML = "";

    emptyMessage.style.display =
        transactions.length === 0 ? "block" : "none";

    transactions.forEach(function(item) {

        const li = document.createElement("li");
        li.className = "transaction-item";

        const details = document.createElement("div");

        const name = document.createElement("p");
        name.className = "font-semibold text-gray-800";
        name.textContent = item.title;

        const category = document.createElement("p");
        category.className = "text-sm text-gray-500";
        category.textContent = item.type;

        details.appendChild(name);
        details.appendChild(category);

        const rightSide = document.createElement("div");
        rightSide.className = "flex items-center gap-3";

        const amount = document.createElement("span");

        amount.className =
            item.type === "income"
            ? "text-green-600 font-bold"
            : "text-red-600 font-bold";

        amount.textContent =
            (item.type === "income" ? "+" : "-") +
            formatMoney(item.amount);

        // Delete Button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteTransaction(item.id);
        });

        rightSide.appendChild(amount);
        rightSide.appendChild(deleteButton);

        li.appendChild(details);
        li.appendChild(rightSide);

        transactionList.appendChild(li);

    });
}

// Delete Transaction
function deleteTransaction(id) {

    transactions = transactions.filter(
        item => item.id !== id
    );

    saveTransactions();
    updateDashboard();
}

// Initial Dashboard Update
updateDashboard();