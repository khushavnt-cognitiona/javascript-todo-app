let rootEle = document.getElementById("root");
let userInEle = document.getElementById("userIn");
let errorMsg = document.getElementById("msg");

let todoList = [
  {
    id: 1,
    title: "Html",
  },
  {
    id: 2,
    title: "Java",
  },
  {
    id: 3,
    title: "React",
  },
];

function createAndAppendTodo(todo) {
  let cheakboxId = "cheakbox" + todo.id;
  let listItem = document.createElement("li");
  listItem.classList.add("border-primary", "w-100", "p-2");
  rootEle.appendChild(listItem);

  let cheakboxEl = document.createElement("input");
  cheakboxEl.type = "checkbox";
  cheakboxEl.id = cheakboxId;
  listItem.appendChild(cheakboxEl);

  let lableEl = document.createElement("label");
  lableEl.classList.add("label-cont", "ml-3");
  lableEl.htmlFor = cheakboxId;

  let titleEl = document.createElement("h4");
  titleEl.textContent = todo.title;
  lableEl.appendChild(titleEl);

  let dltbtn = document.createElement("button");
  dltbtn.classList.add("dtl-btn");
  lableEl.appendChild(dltbtn);

  let iconEl = document.createElement("i");
  iconEl.classList.add("fa-solid", "fa-trash");
  dltbtn.appendChild(iconEl);

  listItem.appendChild(lableEl);
}

for (let each of todoList) {
  createAndAppendTodo(each);
}
function onAddTodo() {
  let userVal = userInEle.value;

  if (userVal === "") {
    errorMsg.textContent = "please provide correct value";
    errorMsg.style.color = "red";
  } else {
    let newtodo = {
      id: todoList.length + 1,
       title: userVal,
    };
    createAndAppendTodo(newtodo);
    todoList.push(newtodo);
    errorMsg.textContent = " ";
  }
}
