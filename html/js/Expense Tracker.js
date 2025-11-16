let titleInput = document.getElementById("expTitle");
let amountInput = document.getElementById("expAmount");
let categoryInput = document.getElementById("expCategory");
let addBtn = document.getElementById("addBtn");
let totalAmountEle = document.getElementById("totalAmount");
let expList = document.getElementById("expList");

let expenseArr = [];

// Function → Create & add expense to UI
function createExpenseItem(expense) {
  let li = document.createElement("li");
  li.classList.add("list-group-item", "d-flex", "justify-content-between", "align-items-center");

  // Category Badge Color Logic
  let badgeColor = "primary";
  if (expense.category === "Food") badgeColor = "success";
  else if (expense.category === "Travel") badgeColor = "info";
  else if (expense.category === "Shopping") badgeColor = "warning";
  else if (expense.category === "Bills") badgeColor = "danger";

  li.innerHTML = `
    <div>
      <strong>${expense.title}</strong>
      <br>
      <span class="badge bg-${badgeColor}">${expense.category}</span>
    </div>

    <div class="text-end">
      <span class="fw-bold">₹${expense.amount}</span>
      <button class="btn btn-sm btn-link text-danger delete-btn">
        <i class="fa-solid fa-trash"></i>
      </button>
    </div>
  `;

  // Delete Button Logic
  li.querySelector(".delete-btn").addEventListener("click", function () {
    li.remove();
    expenseArr = expenseArr.filter((e) => e.id !== expense.id);
    calculateTotal();
  });

  expList.appendChild(li);
}

// Function → Total Calculation
function calculateTotal() {
  let total = 0;

  for (let exp of expenseArr) {
    total += Number(exp.amount);
  }

  totalAmountEle.textContent = total;
}

// Function → Add Expense
function onAddExpense() {
  let title = titleInput.value.trim();
  let amount = amountInput.value.trim();
  let category = categoryInput.value;

  if (title === "" || amount === "" || category === "") {
    alert("Please fill all fields!");
    return;
  }

  let newExpense = {
    id: expenseArr.length + 1,
    title: title,
    amount: amount,
    category: category,
  };

  expenseArr.push(newExpense);

  createExpenseItem(newExpense);
  calculateTotal();

  // Clear Inputs
  titleInput.value = "";
  amountInput.value = "";
  categoryInput.value = "";
}

addBtn.addEventListener("click", onAddExpense);
