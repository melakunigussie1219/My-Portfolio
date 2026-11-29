let expenses = [];

const savedExpenses =
    localStorage.getItem("expenses");

if (savedExpenses) {
    expenses = JSON.parse(savedExpenses);
}

let editingExpenseId = null;

// Get HTML elements
const expenseForm =
    document.getElementById("expenseForm");

const expenseName =
    document.getElementById("expenseName");

const expenseAmount =
    document.getElementById("expenseAmount");

const expenseCategory =
    document.getElementById("expenseCategory");

const expenseDate =
    document.getElementById("expenseDate");

const expenseTableBody =
    document.getElementById("expenseTableBody");

const totalExpenses =
    document.getElementById("totalExpenses");

const expenseCount =
    document.getElementById("expenseCount");

const clearBtn = document.getElementById("clearBtn");

const searchInput = document.getElementById("searchInput");

const searchResultCount = document.getElementById("searchResultCount");

const themeBtn = document.getElementById("themeBtn");

// Form submit
expenseForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = expenseName.value;
    const amount = Number(expenseAmount.value);
    const category = expenseCategory.value;
    const date = expenseDate.value;

    const expense = {
        id: Date.now(),
        name: name,
        amount: amount,
        category: category,
        date: date
    };

    if(editingExpenseId !== null) {
        const expense = expenses.find(function(expense){
            return expense.id === editingExpenseId;
        });

        expense.name = name;
        expense.amount = amount;
        expense.category = category;
        expense.date = date;

        editingExpenseId = null;
    } else {
        expenses.push(expense);
    }

    

    saveExpenses();


    displayExpenses();

    updateStatistics();

    expenseForm.reset();
});


// Display expenses
function displayExpenses(expenseList = expenses) {

    expenseTableBody.innerHTML = "";

    expenseList.forEach(function(expense) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${expense.name}</td>
            <td>$${expense.amount}</td>
            <td>${expense.category}</td>
            <td>${expense.date}</td>
            <td>
               <button onclick="editExpense(${expense.id})">Edit</button>
                <button class="btn-delete" onclick="deleteExpense(${expense.id})">Delete</button>
            </td>
        `;

        expenseTableBody.appendChild(row);
    });
}


// Update dashboard
function updateStatistics() {

    expenseCount.textContent = expenses.length;

    const total = expenses.reduce(function(sum, expense) {
        return sum + expense.amount;
    }, 0);

    totalExpenses.textContent = "$" + total;
}



function deleteExpense(id) {

    const asnwer = confirm("Are you sure you want to delete this expense?");

    if(!asnwer){
        return;
    }

    expenses = expenses.filter(function(expense) {
        return expense.id !== id;
    });

    displayExpenses();

    updateStatistics();

    saveExpenses();
}

clearBtn.addEventListener("click", function() {
    if(expenses.length === 0){
        alert("There are no expense to delete.")
        return;
    }

    const asnwer = confirm(
        "Are you sure you want to delete ALL expenses?"
    );

    if(!asnwer){
        return;
    }

    expenses = [];
    saveExpenses();

    displayExpenses();
    updateStatistics();
});

function editExpense(id) {

    const asnwer = confirm(
        "Are you sure you want to edit this expense.");
    
        if(!asnwer){
            return;
        }
    const expense = expenses.find(function(expense) {
        return expense.id === id;
    });

    editingExpenseId = id;

    expenseName.value = expense.name;
    expenseAmount.value = expense.amount;
    expenseCategory.value = expense.category;
    expenseDate.value = expense.date;

    
}

function searchExpenses() {

    const searchText =
        searchInput.value.toLowerCase();

    const filteredExpenses = expenses.filter(function(expense) {

        return (
            expense.name.toLowerCase().includes(searchText) ||
            expense.category.toLowerCase().includes(searchText)
        );

    });

    searchResultCount.textContent = `${filteredExpenses.length} expense(s) found`;

    displayExpenses(filteredExpenses);
}

searchInput.addEventListener("input", function() {
    searchExpenses();
});

function saveExpenses() {
    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );
  
}

displayExpenses();
updateStatistics();

themeBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
});

const saveTheme = localStorage.getItem("theme");
if(saveTheme === "dark") {
    document.body.classList.add("dark");
}
