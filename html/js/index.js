
let rootEle = document.getElementById("root");
let userInEle = document.getElementById("userIn");
let errorMsg = document.getElementById("msg");

let todoList = [];

// ---------------- LOAD FROM LOCAL STORAGE ----------------
function loadTodos() {
  let saved = localStorage.getItem("todos");

  if (saved) {
    todoList = JSON.parse(saved);
  } else {
    todoList = [
      { id: 1, title: "Html", completed: false },
      { id: 2, title: "Java", completed: false },
      { id: 3, title: "React", completed: false },
    ];
  }

  rootEle.innerHTML = "";
  todoList.forEach((each) => createAndAppendTodo(each));
}

// ---------------- SAVE TO LOCAL STORAGE ----------------
function saveToLocalStorage() {
  localStorage.setItem("todos", JSON.stringify(todoList));
  alert("Todo Successfully Saved ✔");
}

// ---------------- DELETE FUNCTION ----------------
function deleteTodo(id, listItem) {
  todoList = todoList.filter((each) => each.id !== id);
  rootEle.removeChild(listItem);
}

// ---------------- TOGGLE COMPLETE ----------------
function toggleComplete(todo, listItem, checkboxEl) {
  todo.completed = checkboxEl.checked;

  if (checkboxEl.checked) listItem.classList.add("completed");
  else listItem.classList.remove("completed");
}

// ---------------- CREATE TODO ----------------
function createAndAppendTodo(todo) {
  let checkboxId = "checkbox" + todo.id;

  let listItem = document.createElement("li");
  listItem.classList.add("border-primary", "w-100", "p-2");
  if (todo.completed) listItem.classList.add("completed");
  rootEle.appendChild(listItem);

  // checkbox
  let checkboxEl = document.createElement("input");
  checkboxEl.type = "checkbox";
  checkboxEl.id = checkboxId;
  checkboxEl.checked = todo.completed;
  listItem.appendChild(checkboxEl);

  checkboxEl.addEventListener("change", function () {
    toggleComplete(todo, listItem, checkboxEl);
  });

  // label
  let labelEl = document.createElement("label");
  labelEl.classList.add("label-cont", "ml-3");
  labelEl.htmlFor = checkboxId;

  // title
  let titleEl = document.createElement("h4");
  titleEl.textContent = todo.title;
  labelEl.appendChild(titleEl);

  

  
  // save btn
  let saveBtn = document.createElement("button");
  saveBtn.textContent = "Save";
  saveBtn.classList.add("save-btn");
  saveBtn.style.display = "none";
  labelEl.appendChild(saveBtn);

  

  // SAVE LOGIC
  saveBtn.addEventListener("click", function () {
    let updatedValue = inputEl.value.trim();
    if (updatedValue !== "") {
      titleEl.textContent = updatedValue;

      todoList.find((t) => t.id === todo.id).title = updatedValue;

      titleEl.style.display = "block";
      inputEl.style.display = "none";
      editBtn.style.display = "inline";
      saveBtn.style.display = "none";
    }
  });

  // DELETE BUTTON
  let dltbtn = document.createElement("button");
  dltbtn.classList.add("dtl-btn");

  let iconEl = document.createElement("i");
  iconEl.classList.add("fa-solid", "fa-trash");
  dltbtn.appendChild(iconEl);

  dltbtn.addEventListener("click", function () {
    deleteTodo(todo.id, listItem);
  });

  labelEl.appendChild(dltbtn);
  listItem.appendChild(labelEl);
}

// ---------------- ADD TODO ----------------
function onAddTodo() {
  let userVal = userInEle.value.trim();

  if (userVal === "") {
    errorMsg.textContent = "please provide correct value";
    errorMsg.style.color = "red";
  } else {
    let newtodo = {
      id: Date.now(),
      title: userVal,
      completed: false,
    };

    createAndAppendTodo(newtodo);
    todoList.push(newtodo);

    errorMsg.textContent = "";
    userInEle.value = "";
  }
}

// FIRST TIME LOAD
loadTodos();
