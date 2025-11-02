var _a;
const title = document.getElementById("judul");
const judul = document.querySelector("#judul");
console.log(title === null || title === void 0 ? void 0 : title.innerHTML);
console.log(judul);
const desc = document.getElementsByClassName("deskripsi-class")[0];
const desk = (_a = document.querySelector(".deskripsi-class")) === null || _a === void 0 ? void 0 : _a.innerHTML;
console.log(desc === null || desc === void 0 ? void 0 : desc.innerHTML);
console.log(desk);
const inner = document.querySelector(".deskripsi-class a");
console.log(inner);
const newDiv = document.createElement("div");
newDiv.textContent = "ini text dari Dom...... append ke body";
document.body.appendChild(newDiv);
const parentElement = document.querySelector("#deskripsi-id");
const newChild = document.createElement("p");
newChild.textContent = "ini text baru dari child nge append ke parent / div";
parentElement === null || parentElement === void 0 ? void 0 : parentElement.appendChild(newChild);
const setAttEl = document.querySelector("body > span");
const setAttEl2 = document.querySelector("body > span:nth-of-type(2)");
console.log(setAttEl);
console.log(setAttEl2);
setAttEl === null || setAttEl === void 0 ? void 0 : setAttEl.setAttribute("id", "firts-span");
setAttEl2 === null || setAttEl2 === void 0 ? void 0 : setAttEl2.setAttribute("id", "second-span");
setAttEl === null || setAttEl === void 0 ? void 0 : setAttEl.setAttribute("style", "background-color: blue;");
setAttEl2.style.color = "red";
const setBodyBG = document.querySelector("body");
setBodyBG.style.backgroundColor = "black";
const newHeader = document.createElement("h2");
newHeader.textContent = "Ini adalah header";
document.body.appendChild(newHeader);
newHeader.style.color = "green";
const todoList = [
    "Belajar TypeScript",
    "Belajar DOM",
    "Challenge TypeScript",
    "LiveCode TypeScript",
];
const listTodo = document.querySelector("#todo-list");
todoList.forEach((todos) => {
    const li = document.createElement("li");
    li.style.listStyle = "none";
    li.style.display = "flex";
    li.style.justifyContent = "space-between";
    li.style.alignItems = "center";
    li.style.padding = "0.75rem 1rem";
    li.style.marginBottom = "0.5rem";
    li.style.backgroundColor = "#f9f9f9";
    li.style.borderRadius = "0.5rem";
    li.style.boxShadow = "0 2px 5px rgba(0,0,0,0.05)";
    li.style.transition = "all 0.2s ease";
    li.style.fontSize = "1rem";
    li.textContent = todos;
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "X";
    deleteButton.style.marginLeft = "0.5rem";
    deleteButton.style.backgroundColor = "red";
    deleteButton.style.borderRadius = "0.5rem";
    deleteButton.addEventListener("click", () => {
        li.remove();
    });
    li.appendChild(deleteButton);
    listTodo.appendChild(li);
});
const input = document.querySelector("#todo-input");
const addButton = document.querySelector("#add-button");
function addTodoList() {
    if (input && input.value.trim() !== "") {
        const li = document.createElement("li");
        li.style.listStyle = "none";
        li.style.display = "flex";
        li.style.justifyContent = "space-between";
        li.style.alignItems = "center";
        li.style.padding = "0.75rem 1rem";
        li.style.marginBottom = "0.5rem";
        li.style.backgroundColor = "#f9f9f9";
        li.style.borderRadius = "0.5rem";
        li.style.boxShadow = "0 2px 5px rgba(0,0,0,0.05)";
        li.style.transition = "all 0.2s ease";
        li.style.fontSize = "1rem";
        li.textContent = input.value.trim();
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "X";
        deleteButton.style.marginLeft = "0.5rem";
        deleteButton.style.backgroundColor = "red";
        deleteButton.style.borderRadius = "0.5rem";
        deleteButton.addEventListener("click", () => {
            li.remove();
        });
        li.appendChild(deleteButton);
        listTodo.appendChild(li);
        input.value = "";
    }
    else {
        alert("TodoList gak boleh koshong... !");
    }
}
addButton === null || addButton === void 0 ? void 0 : addButton.addEventListener("click", addTodoList);
const body = document.querySelector("body");
const container = document.querySelector("#todo-container_id");
body.style.fontFamily = "Arial, sans-serif";
body.style.backgroundColor = "#f5f5f5";
body.style.display = "flex";
body.style.flexDirection = "column";
body.style.justifyContent = "center";
body.style.alignItems = "center";
body.style.height = "100vh";
body.style.margin = "0";
container.style.backgroundColor = "#fff";
container.style.padding = "2rem";
container.style.borderRadius = "1rem";
container.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";
container.style.width = "350px";
container.style.textAlign = "center";
input.style.width = "70%";
input.style.padding = "0.5rem";
input.style.borderRadius = "0.5rem";
input.style.border = "1px solid #ccc";
input.style.marginRight = "0.5rem";
addButton.style.padding = "0.5rem 1rem";
addButton.style.border = "none";
addButton.style.borderRadius = "0.5rem";
addButton.style.backgroundColor = "#007bff";
addButton.style.color = "#fff";
addButton.style.cursor = "pointer";
export {};
//# sourceMappingURL=domManipulation.js.map