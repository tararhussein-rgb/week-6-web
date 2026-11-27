# SpendWise - Interactive Budget Tracker

## Project Overview

SpendWise is a budgeting application developed using HTML, CSS, and JavaScript.

The application helps users manage their monthly budgets, record expenses, calculate their remaining balance, and monitor their spending.

## Improvements Made This Week

The following improvements were made to SpendWise:

- Added interactive budget management.
- Added an expense entry form.
- Added expense categories.
- Added the ability to store multiple expense records.
- Added automatic expense calculations.
- Added a dynamic dashboard.
- Added the ability to delete individual expenses.
- Added the ability to clear all expenses.
- Added budget warnings and feedback messages.
- Improved the user interface and responsiveness.

## 1. How Conditionals Are Used

Conditional statements are used to make decisions based on user data.

Examples include:

- Checking whether the monthly budget is valid.
- Checking whether an expense amount is valid.
- Checking whether expenses exceed the budget.
- Warning users when they have spent 80% or more of their budget.
- Displaying different messages depending on the remaining balance.

The project uses `if`, `else if`, and `else` statements.

## 2. How Arrays Are Used

An array named `expenses` stores multiple expense records.

Each expense is stored as an object containing:

- Expense name
- Expense category
- Expense amount

The `push()` method adds new expenses to the array.

The `splice()` method removes expenses from the array.

This makes it possible to manage multiple expense records efficiently.

## 3. How Loops Are Used

A `for` loop processes all expense records stored in the array.

The loop is used to:

- Calculate total expenses.
- Display expense records on the webpage.
- Process multiple expenses without writing separate code for each record.

## 4. How the DOM Is Updated

DOM manipulation is used to update the webpage dynamically.

JavaScript updates:

- Monthly budget.
- Total expenses.
- Remaining balance.
- Expense records.
- Number of expense records.
- Budget status messages.

The project uses methods such as:

- `getElementById()`
- `createElement()`
- `appendChild()`
- `textContent`
- `innerHTML`

## 5. How User Interactions Are Handled

Event listeners allow users to interact with SpendWise.

The project uses:

- `submit` events to set a budget.
- `submit` events to add expenses.
- `click` events to delete expenses.
- `click` events to clear all expenses.

The `preventDefault()` method prevents forms from refreshing the webpage when submitted.

## 6. Challenges Encountered and Solutions

### Challenge 1: Calculating Multiple Expenses

It was difficult to calculate expenses individually.

Solution: An array and a loop were used to calculate the total expenses automatically.

### Challenge 2: Updating Dashboard Information

The dashboard initially displayed static information.

Solution: DOM manipulation was implemented to update dashboard values whenever the user adds or deletes an expense.

### Challenge 3: Validating User Input

Users could enter invalid or empty information.

Solution: Conditional statements were added to validate budget values, expense names, categories, and amounts.

### Challenge 4: Managing Expense Records

Users needed a way to remove incorrect expense records.

Solution: The `splice()` array method was implemented with event listeners.

## 7. Technologies Used

- HTML5
- CSS3
- JavaScript
- DOM Manipulation
- Arrays
- Loops
- Conditional Statements
- Event Listeners

## 8. How to Run the Project

1. Download or clone the repository.
2. Open the project folder.
3. Open `index.html` in a web browser.
4. Enter a monthly budget.
5. Add expenses.
6. View the updated dashboard.
7. Delete expenses when necessary.

## Author

ABDIKANI MOHAMED ABDILLE

## Project Name

SpendWise - Interactive Budget Tracker
