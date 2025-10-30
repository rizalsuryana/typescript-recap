console.log("first");
function funcOne() {
    setTimeout(() => console.log("proses 1"), 2000);
    console.log("ini di proses duluan krn gak include waktu ");
}
function funcTwo() {
    setTimeout(() => console.log("proses 2"), 3000);
}
function funcThree() {
    setTimeout(() => console.log("proses 3"), 4000);
}
funcOne();
funcTwo();
funcThree();
console.log("Last");
function addFunction(x, y) {
    console.log("Ini adalah func penjumlahan");
    return x + y;
}
function decFuntion(x, y) {
    return x - y;
}
function FuncResult(x, y, funcArg) {
    return funcArg(x, y);
}
console.log(FuncResult(7, 8, addFunction));
const result = FuncResult(8, 7, decFuntion);
console.log(result);
export {};
//# sourceMappingURL=syncAsync.js.map