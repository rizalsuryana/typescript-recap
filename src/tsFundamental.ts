// TODO:  1. Execution context

var x;
let y = 4;
const z = 5;
console.log(x);
sayHello("Ahmad");
rajaLokal("siapa");
// sayHell("uned");

function sayHello(name: string) {
  console.log("Hallo " + name);
}

// const sayHell = (name: String) => {
//     console.log("Hallo");
// }

// kalo const af gak bisa di hoisting

// TODO: 2.Scope --> ranah dari sebuah variable

// * a. Block scope
{
  var scopeVarVar: number = 1;
  let scopeVarLet: number = 2;
  const scopeVarConst: number = 3;
}

console.log("ini scope" + scopeVarVar);
// console.log("ini scope" + scopeVarLet);
// console.log("ini scope" + scopeVarConst);

// ? var bisa diakses diluar scope
// ? Let dan const tidak bisa di akses diluar scope

//* b. Global Scope
// *>>--> bisa diakses dimana saja
const scopeGlobal: number = 3;

//* c. Lokal Variable
// * >>--> hanya bisa diakses didalam local scope

function rajaLokal(nama: string) {
  var namaRaja = "Req Regum Qris";
  console.log(`Hallo ${nama}`);

  //   console.log(namaRaja) --> Bisa dan gak kena hoist
  //   console.log(scopeGlobal); --> Bisa
}
// console.log(namaRaja) --> Gak bisa
// console.log(scopeGlobal); --> Bisa

//* Lexical Scope
//  * >>-->

function parentFunct(): void {
  let parentVar: number = 8;
  //   console.log(childVar); >>--> Gak bisa akses variabel di dalam dari luar

  function childFunc(): void {
    let childVar: number = 7;

    console.log(parentVar); // >>-> bisa diakses (dari luar bisa diakses di dalam)
  }

  //   console.log(childVar); >>--> Gak bisa akses variabel di dalam dari luar
}

// TODO : Function
// * a. Declaratif function
// * b. Expressive function
// * c. Arrow function
