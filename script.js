script.js
const form = document.getElementById("transaction-form");
const description = document.getElementById("description");
const amount = document.getElementById("amount");
const type = document.getElementById("type");

const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const transactionList = document.getElementById("transaction-list");

let transactions =
    JSON.parse(localStorage.getItem("transactions")) || [];

function saveData() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

function updateUI() {

    transactionList.innerHTML = "";

    let income = 0;
    let expense = 0;

    transactions.forEach((transaction, index) => {

        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expense += transaction.amount;
        }

        const li = document.createElement("li");

        li.innerHTML = `
            ${transaction.description}
            - ₹${transaction.amount}
            <button class="delete-btn"
            onclick="deleteTransaction(${index})">
            Delete
            </button>
        `;

        transactionList.appendChild(li);
    });

    incomeEl.textContent = `₹${income}`;
    expenseEl.textContent = `₹${expense}`;
    balanceEl.textContent = income - expense;

    saveData();
}

function deleteTransaction(index) {
    transactions.splice(index, 1);
    updateUI();
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    transactions.push({
        description: description.value,
        amount: Number(amount.value),
        type: type.value
    });

    description.value = "";
    amount.value = "";

    updateUI();
});

updateUI();