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

// cari si ol
const todoContainer = document.querySelector("#todo-list");

// tambahin elemennya satu satu -> bisa pake foreach

todoList.forEach((todo) => {
  const li = document.createElement("li");
});
