// TODO : Mutable dan Imutable
// * >>----[imutable]---->> sesuatu yang tidak bisa dirubah
// e.g : number, string, boolean, null, undefined
let nameTorvalds: string = "Torvalds";
// nameTorvalds[0] = "p" --> gak bisa diubah
console.log(nameTorvalds);
console.log(nameTorvalds[0]);

let scor: number = 10;
scor = 100;
console.log(scor);

// * >>----[mutable]----->> sesuatu yang bisa dirubah
// e.g : array, object

let arrayName: String[] = ["Owi", "Wowo", "uan", "babah"];
console.log(arrayName);
arrayName[0] = "Pupur";
console.log(arrayName);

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

// object dan array passed by reference

let newArrayName: String[] = arrayName;

newArrayName[0] = "fuhah";
console.log("arrName", arrayName);
console.log("nuArrName", newArrayName);

// Passed by value

let a = 13;
let b = a;
b = 6;
console.log(a);

/**
 * By value ==> nilai asli tidak ikut berubah
 * By Reference ==> Nilai asli ikut berubah (karne akeses memory)
 */

// *>>---[menyalin value tanpa menyalin reference]---<<

// *>>-1. Cara 1
// let objectUserCopy: Users = Object.assign({}, objectUser);

// objectUserCopy.name = "Yami";

// console.log(objectUser);
// console.log(objectUserCopy);

// * >>--- cara 2 --->> DIREKOMENDASIKAN ... pakai spread operator (...)
let newObjectUserCopy: Users = { ...objectUser };
newObjectUserCopy.name = "Ikaris";
console.log(objectUser);
console.log(newObjectUserCopy);

// ditaroh di tsFund

// const vehicle = {
//   name: "Yamaha",

//   color: "Black",

//   type: {
//     engineType: "RX123",

//     tireType: "OX123",
//   },
// };

// const {
//   name,
//   color,
//   type: { engineType, tireType },
// } = vehicle;
