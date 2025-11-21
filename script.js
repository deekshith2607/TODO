// selecting dom elements
const input = document.querySelector("#input");
const addBtn = document.querySelector("#btn");
const list = document.querySelector("#list");

// Try to load if there is any in local storage

const saved = localStorage.getItem("todos");
const todos = saved ? JSON.parse(saved) : [];

const savetodos = () => {
  localStorage.setItem("todos", JSON.stringify(todos));
};

function creattodo(todo, index) {
  // creat li
  const li = document.createElement("li");

  //create cheakBox
  const checkBox = document.createElement("input");
  checkBox.type = "checkbox";
  checkBox.checked = !!todo.completed;

  checkBox.addEventListener("change", () => {
    todo.completed = checkBox.checked;

    textSpan.style.textDecoration = todo.completed ? "line-through" : "";
    savetodos();
  });
  //create text
  const textSpan = document.createElement("span");
  textSpan.textContent = todo.text;
  textSpan.style.margin = "0 8";
  if (todo.completed) {
    textSpan.style.textDecoration = "line-through";
  }
  // double click to edit
  textSpan.addEventListener("dblclick", () => {
    const newtext = prompt("Edit text", todo.text);
    if (newtext != null) {
      todo.text = newtext.trim();
      textSpan.textContent = todo.text;
      savetodos();
    }
  });

  //create delet btn

  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.addEventListener("click", () => {
    todos.splice(index, 1);
    render();
    savetodos();
  });
  li.appendChild(checkBox);
  li.appendChild(textSpan);
  li.appendChild(delBtn);
  return li;
}
//Render the whole todo
function render() {
  list.innerHTML = "";

  todos.forEach((todo, index) => {
    const node = creattodo(todo, index);
    list.appendChild(node);
  });
}

function addtodo() {
  const text = input.value.trim();
  
  if (!text) {
    return;
  }

  // push a new element

  todos.push({ text: text, completed: false });
  input.value="";
  render();
  savetodos();
}
//add button

addBtn.addEventListener("click", addtodo);

input.addEventListener("keydown", (e) => {
  if (e.key == "Enter") {
    addtodo();
  }
});
render();
