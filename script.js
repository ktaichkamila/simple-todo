
const entryInput = document.getElementById("entry-input");
const addButton = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");

  let counter = 1;

  addButton.addEventListener("click", () => {
    const textInput = entryInput.value;
    if (textInput !== "") {
      todoList.innerHTML += `<li id="item-${counter}">${textInput}</li>`;
      counter++;
      entryInput.value = "";
    } else {
      console.log("Input is empty!");
    }
  })
