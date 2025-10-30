var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
import * as module from "./moduleLab.js";
var x;
let y = 4;
const z = 5;
console.log(x);
sayHello("Ahmad");
rajaLokal("siapa");
function sayHello(name) {
    console.log("Hallo " + name);
}
{
    var scopeVarVar = 1;
    let scopeVarLet = 2;
    const scopeVarConst = 3;
}
console.log("ini scope" + scopeVarVar);
const scopeGlobal = 3;
function rajaLokal(nama) {
    var namaRaja = "Req Regum Qris";
    console.log(`Hallo ${nama}`);
}
function parentFunct() {
    let parentVar = 8;
    function childFunc() {
        let childVar = 7;
        console.log(parentVar);
    }
}
console.log(declaratifFunc(7, "Torvalds"));
console.log(8);
function declaratifFunc(id, name) {
    console.log("Empolye : ", id, "has a name : ", name);
}
console.log(declaratifFunc(7, "Torvalds"));
console.log(8);
const result = function (x, y) {
    return x * y;
};
console.log(result(6, 7));
const addResult = (x, y) => x + y;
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
const { type: { engineType, tireType } } = vehicle, sisa = __rest(vehicle, ["type"]);
console.log(sisa);
let objectUser = {
    id: 1,
    name: "Asta",
    retrive: false,
};
objectUser.name = "Yuno";
console.log(objectUser);
let objectUserCopy = Object.assign({}, objectUser);
objectUserCopy.name = "Yami";
console.log(objectUser);
console.log(objectUserCopy);
const userPersonality = {
    name: "Rizal",
    hobbies: ["satu", "dua", "tiga"],
};
const { hobbies: [, hobbies2], } = userPersonality;
console.log(hobbies2);
console.log(">>----->> import export");
console.log(module.fullName);
console.log(module.getFullName("Linus", "Torvalds"));
//# sourceMappingURL=tsFundamental.js.map