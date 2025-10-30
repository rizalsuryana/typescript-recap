// TODO:  1. Execution context

import * as module from "./moduleLab.js";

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

//  * Lexical Scope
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
// * >>--> namanya terdeklarasi sejak awal
console.log(declaratifFunc(7, "Torvalds"));
console.log(8);
//>>--> dihoisting

function declaratifFunc(id: number, name: string): void {
  console.log("Empolye : ", id, "has a name : ", name);
}

console.log(declaratifFunc(7, "Torvalds"));
console.log(8);

// * b. Expressive function
// * >>--> berupa expresi dan harus ditampung dalam variable

// console.log(result(6, 7));
// >>--> tidak di hoisting

// ! tidak bisa mendeklarasikan type di variable
const result = function (x: number, y: number): number {
  return x * y;
};

console.log(result(6, 7)); // >>--> asigmen value pada variable result

// * c. Arrow function
// * >>-->
// console.log(addResult(1, 2)); >>--> tidak di

// ! tidak bisa mendeklarasikan type di variable
const addResult = (x: number, y: number): number => x + y;

console.log(addResult(1, 2));

console.log(`\n\n dataType yang gakbisa di node\n`);

const vehicle = {
  name: "Yamaha",

  color: "Black",

  type: {
    engineType: "RX123",

    tireType: "OX123",
  },
};

console.log(vehicle.type.engineType);
console.log("this.this");

// const {
//   name,
//   color,
//   type: { engineType, tireType },
// } = vehicle;
const {
  type: { engineType, tireType },
  ...sisa
} = vehicle;

console.log(sisa);

type Users = {
  readonly id: number;
  name: string;
  retrive?: boolean;
};

let objectUser: Users = {
  id: 1,
  name: "Asta",
  retrive: false,
};

objectUser.name = "Yuno";
console.log(objectUser);
let objectUserCopy: Users = Object.assign({}, objectUser);
objectUserCopy.name = "Yami";
console.log(objectUser);
console.log(objectUserCopy);

const userPersonality = {
  name: "Rizal",
  hobbies: ["satu", "dua", "tiga"],
};

const {
  hobbies: [, hobbies2],
} = userPersonality;

console.log(hobbies2);

// TODO : module export inmport
console.log(">>----->> import export");
console.log(module.fullName);
console.log(module.getFullName("Linus", "Torvalds"));
