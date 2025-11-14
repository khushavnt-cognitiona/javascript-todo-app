let rootEle = document.getElementById("root");

let todoList = ["html,js,react"];

function createAndAppendTodo(todo){
    let listItem=document.createElement("li");
     listItem.classList("border","border-primary","w-100","p-2");
     rootEle.appendChild(listItem);
}
for(each of todoList){
    createAndAppendTodo(each);
}
