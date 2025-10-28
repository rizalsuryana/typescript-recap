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
function declaratifFunc(id, name) {
    console.log("Empolye : ", id, "has a name : ", name);
}
console.log(declaratifFunc(7, "Torvalds"));
console.log(8);
const result = function (x, y) {
    return x * y;
};
console.log(result(6, 7));
export {};
//# sourceMappingURL=tsFundamental.js.map