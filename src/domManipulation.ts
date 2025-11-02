// TODO : >>-------->> Mengakses based on id <<--------<< \\
//======>> id selector
//------->> innerHTML --> mendapatkan isinya =>. bisa di output bisa pas get

const title = document.getElementById("judul");
const judul = document.querySelector("#judul");
console.log(title?.innerHTML);
console.log(judul);

//======>> class selector
const desc = document.getElementsByClassName("deskripsi-class")[0];
const desk = document.querySelector(".deskripsi-class")?.innerHTML;

console.log(desc?.innerHTML);
console.log(desk);

// bis mengakses element terdalam sekalipun dengan memangggil si nama parentnya diikuti element apa yang ingin dipanggil (jika tidak ana id / nama kelas sama dg elemet lain spt a, span dll)
const inner = document.querySelector(".deskripsi-class a");
console.log(inner);

// TODO: >>-------->> Create Element Beru <<---------<< \\
//===>> create element baru dalam Body
// a. bikin tag baru
const newDiv = document.createElement("div");
//b. isi tag dengan sebuah kontent
newDiv.textContent = "ini text dari Dom...... append ke body";
document.body.appendChild(newDiv);

//===>> create element baru di dalam element yang sudah ada
// a. pilih parent element
const parentElement = document.querySelector("#deskripsi-id");
// b. siapin child elment : siapin tagnya + siapin isinya
const newChild = document.createElement("p");
newChild.textContent = "ini text baru dari child nge append ke parent / div";
// c.gabungkan
// document.parentElement?.appendChild(newChild); --> gak bisa
parentElement?.appendChild(newChild);

// TODO: >>-------->> Menambahkan attribute baru <<---------<< \\
//==>> menambahkan id baru

// -->> cari element
//=>>dapetin span yang diluar div (menggunakan > artinya memanggil hirarkinya tepat dibawah body gak kehalang)
// jika ada beberapa span , maka querySelector akan selalu mengambil yang pertama
// jika igin mengambil yang kedua maka body > span:nth-of-type(2)
// atau bisa juga (body>span)[1]; ==>> index sesuaikan yang ingin diambil
// ! as HTMLElement --> digunakan untuk menandai bahwa ini adalah element html jadi bisa di set langsung
const setAttEl = document.querySelector("body > span");
const setAttEl2 = document.querySelector(
  "body > span:nth-of-type(2)"
) as HTMLElement;
console.log(setAttEl);
console.log(setAttEl2);

// -->> set attribute
setAttEl?.setAttribute("id", "firts-span");
setAttEl2?.setAttribute("id", "second-span");

// *>>-->> styling
setAttEl?.setAttribute("style", "background-color: blue;");
// * cara 2 harus set as HTMLElement
setAttEl2.style.color = "red";

const setBodyBG = document.querySelector("body") as HTMLElement;
setBodyBG.style.backgroundColor = "black";

const newHeader = document.createElement("h2");
newHeader.textContent = "Ini adalah header";
document.body.appendChild(newHeader);
newHeader.style.color = "green";

// TODO: >>-------->> Menampilkan todo list di dalam html <<---------<< \\

const todoList: string[] = [
  "Belajar TypeScript",
  "Belajar DOM",
  "Challenge TypeScript",
  "LiveCode TypeScript",
];

//TODO : tampilkan list
// 1. >--> cari element
const listTodo = document.querySelector("#todo-list") as HTMLElement;

//2. >--> Tambahin 1/1 : forEach
todoList.forEach((todos) => {
  //=> buat list untuk setiap element di dalam array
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

  //   !Delete -> tambahkan tombol delete
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "X";
  deleteButton.style.marginLeft = "0.5rem";
  deleteButton.style.backgroundColor = "red";
  deleteButton.style.borderRadius = "0.5rem";

  // ! Delete -> langsung delete dari DOM li
  deleteButton.addEventListener("click", () => {
    li.remove();
  });

  li.appendChild(deleteButton);
  listTodo.appendChild(li);
});

// TODO : Add List
// 1. Ambil semua element ol
// const todos = document.querySelector("#todo-list") as HTMLElement;
//==>gabungin aja ama yangdiatas (listTodo)
// 2. ambil input
const input = document.querySelector("#todo-input") as HTMLInputElement;
// 3. ambil button
const addButton = document.querySelector("#add-button") as HTMLElement;
// 4. input dijadikan as HTLM element input
// 5. buat func yang akan diajalankan setiap kali click button

function addTodoList() {
  if (input && input.value.trim() !== "") {
    // a buat tag list untuk setiap element di dalam array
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
    // b.isi tag li dengan konten dari masing-masing element
    li.textContent = input.value.trim();

    //   !Delete -> tambahkan tombol delete
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "X";
    deleteButton.style.marginLeft = "0.5rem";
    deleteButton.style.backgroundColor = "red";
    deleteButton.style.borderRadius = "0.5rem";
    // ! Delete -> langsung delete dari DOM li
    deleteButton.addEventListener("click", () => {
      li.remove();
    });

    // c.isi container dengan listnya
    li.appendChild(deleteButton);
    listTodo.appendChild(li);

    //agar setelah input jadi kosong fieldnya
    input.value = "";
  } else {
    alert("TodoList gak boleh koshong... !");
  }
}
// 6. tambahkan eventListener di button -> setiap kali clikc button -> yang ada diinput, ditambahkan
//document.addEventListener("event", function yang akan dijalankan)
addButton?.addEventListener("click", addTodoList);

const body = document.querySelector("body") as HTMLBodyElement;

const container = document.querySelector("#todo-container_id") as HTMLElement;

// body.style.backgroundColor = "red";
// --- Style Body & Container ---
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

// --- Style Input & Button ---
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
