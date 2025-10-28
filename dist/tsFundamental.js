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
export {};
//# sourceMappingURL=tsFundamental.js.map