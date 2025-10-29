var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
// TODO : Mutable dan Imutable
// * >>----[imutable]---->> sesuatu yang tidak bisa dirubah
// e.g : number, string, boolean, null, undefined
var nameTorvalds = "Torvalds";
// nameTorvalds[0] = "p" --> gak bisa diubah
console.log(nameTorvalds);
console.log(nameTorvalds[0]);
var scor = 10;
scor = 100;
console.log(scor);
// * >>----[mutable]----->> sesuatu yang bisa dirubah
// e.g : array, object
var arrayName = ["Owi", "Wowo", "uan", "babah"];
console.log(arrayName);
arrayName[0] = "Pupur";
console.log(arrayName);
var objectUser = {
    id: 1,
    name: "Asta",
    retrive: false,
};
objectUser.name = "Yuno";
console.log(objectUser);
// object dan array passed by reference
var newArrayName = arrayName;
newArrayName[0] = "fuhah";
console.log("arrName", arrayName);
console.log("nuArrName", newArrayName);
// Passed by value
var a = 13;
var b = a;
b = 6;
console.log(a);
/**
 * By value ==> nilai asli tidak ikut berubah
 * By Reference ==> Nilai asli ikut berubah (karne akeses memory)
 */
// *>>---[menyalin value tanpa menyalin reference]---<<
// *>>-1. Cara 1
var objectUserCopy = Object.assign({}, objectUser);
objectUserCopy.name = "Yami";
console.log(objectUser);
console.log(objectUserCopy);
// * >>--- cara 2 --->> DIREKOMENDASIKAN ... pakai spread operator (...)
var newObjectUserCopy = __assign({}, objectUser);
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
