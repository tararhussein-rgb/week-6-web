// SPENDWISE - WEEK 6 JAVASCRIPT PROJECT

// 1. Variables
let monthlyBudget = 0;
let totalExpenses = 0;
let remainingBalance = 0;

// 2. Array to store multiple expense records
let expenses = [];

// 3. Currency
const currency = "KES";

// 4. Get HTML elements
const budgetForm = document.getElementById("budget-form");
const expenseForm = document.getElementById("expense-form");
const clearButton = document.getElementById("clear-button");

const budgetInput = document.getElementById("monthly-budget");
const expenseNameInput = document.getElementById("expense-name");
const expenseCategoryInput = document.getElementById("expense-category");
const expenseAmountInput = document.getElementById("expense-amount");

const budgetDisplay = document.getElementById("budget-display");
const expenseDisplay = document.getElementById("expense-display");
const balanceDisplay = document.getElementById("balance-display");

const expenseList = document.getElementById("expense-list");
const expenseCount = document.getElementById("expense-count");
const budgetMessage = document.getElementById("budget-message");


// 5. Format money
function formatMoney(amount) {
    return currency + " " + amount.toLocaleString("en-KE", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}


// 6. Calculate total expenses using a loop
function calculateTotalExpenses() {
    let total = 0;

    for (let i = 0; i < expenses.length; i++) {
        total += expenses[i].amount;
    }

    return total;
}


// 7. Calculate remaining balance
function calculateRemainingBalance() {
    return monthlyBudget - totalExpenses;
}


// 8. Display expense records using DOM manipulation
function displayExpenses() {
    expenseList.innerHTML = "";

    // Conditional statement
    if (expenses.length === 0) {
        expenseList.innerHTML = `
            <tr>
                <td colspan="4">No expenses added yet.</td>
            </tr>
        `;
    } else {

        // Loop through the array
        for (let i = 0; i < expenses.length; i++) {
            const expense = expenses[i];

            const row = document.createElement("tr");

            const nameCell = document.createElement("td");
            nameCell.textContent = expense.name;

            const categoryCell = document.createElement("td");
            categoryCell.textContent = expense.category;

            const amountCell = document.createElement("td");
            amountCell.textContent = formatMoney(expense.amount);

            const actionCell = document.createElement("td");

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-button";
            deleteButton.type = "button";

            // Event listener for deleting an expense
            deleteButton.addEventListener("click", function () {
                deleteExpense(i);
            });

            actionCell.appendChild(deleteButton);

            row.appendChild(nameCell);
            row.appendChild(categoryCell);
            row.appendChild(amountCell);
            row.appendChild(actionCell);

            expenseList.appendChild(row);
        }
    }

    expenseCount.textContent = "Total Records: " + expenses.length;
}


// 9. Update dashboard
function updateDashboard() {
    totalExpenses = calculateTotalExpenses();
    remainingBalance = calculateRemainingBalance();

    budgetDisplay.textContent = formatMoney(monthlyBudget);
    expenseDisplay.textContent = formatMoney(totalExpenses);
    balanceDisplay.textContent = formatMoney(remainingBalance);

    displayExpenses();
    updateBudgetMessage();

    console.log("Monthly Budget:", monthlyBudget);
    console.log("Total Expenses:", totalExpenses);
    console.log("Remaining Balance:", remainingBalance);
    console.table(expenses);
}


// 10. Use conditionals to display budget feedback
function updateBudgetMessage() {

    if (monthlyBudget <= 0) {
        budgetMessage.textContent = "Please set a valid monthly budget.";
    } else if (remainingBalance < 0) {
        budgetMessage.textContent =
            "Warning: You have exceeded your budget by " +
            formatMoney(Math.abs(remainingBalance));
    } else if (remainingBalance === 0) {
        budgetMessage.textContent =
            "You have used your entire monthly budget.";
    } else if (totalExpenses >= monthlyBudget * 0.8) {
        budgetMessage.textContent =
            "Warning: You have used 80% or more of your budget.";
    } else {
        budgetMessage.textContent =
            "Good job! You are staying within your budget.";
    }
}


// 11. Set monthly budget using a form event
budgetForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const newBudget = Number(budgetInput.value);

    if (!Number.isFinite(newBudget) || newBudget <= 0) {
        alert("Please enter a valid budget greater than zero.");
        return;
    }

    monthlyBudget = newBudget;

    updateDashboard();

    alert("Your monthly budget has been updated successfully!");

    budgetForm.reset();
});


// 12. Add new expenses using an event listener
expenseForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = expenseNameInput.value.trim();
    const category = expenseCategoryInput.value;
    const amount = Number(expenseAmountInput.value);

    // Validate user input
    if (name === "") {
        alert("Please enter an expense name.");
        return;
    }

    if (category === "") {
        alert("Please select an expense category.");
        return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid expense amount.");
        return;
    }

    if (monthlyBudget <= 0) {
        alert("Please set your monthly budget first.");
        return;
    }

    // Create an expense object
    const newExpense = {
        name: name,
        category: category,
        amount: amount
    };

    // Store the expense in the array
    expenses.push(newExpense);

    // Update dashboard
    updateDashboard();

    // Clear form fields
    expenseForm.reset();
});


// 13. Delete an expense from the array
function deleteExpense(index) {
    expenses.splice(index, 1);

    updateDashboard();
}


// 14. Clear all expenses
clearButton.addEventListener("click", function () {

    if (expenses.length === 0) {
        alert("There are no expenses to clear.");
        return;
    }

    const confirmation = confirm(
        "Are you sure you want to delete all expenses?"
    );

    if (confirmation) {
        expenses = [];
        updateDashboard();
        alert("All expenses have been cleared.");
    }
});


// 15. Initial dashboard display
updateDashboard();

console.log("SpendWise application loaded successfully!");
