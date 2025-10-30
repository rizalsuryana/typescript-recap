console.log("first");

function funcOne(): void {
  setTimeout(() => console.log("proses 1"), 2000);

  console.log("ini di proses duluan krn gak include waktu ");
}
function funcTwo(): void {
  setTimeout(() => console.log("proses 2"), 3000);
}
function funcThree(): void {
  setTimeout(() => console.log("proses 3"), 4000);
}

funcOne();
funcTwo();
funcThree();

console.log("Last");

// TODO: higher order Function <<-----<<

function addFunction(x: number, y: number): number {
  console.log("Ini adalah func penjumlahan");
  return x + y;
}

function decFuntion(x: number, y: number): number {
  return x - y;
}

function FuncResult(
  x: number,
  y: number,
  funcArg: (m: number, y: number) => number
): number {
  return funcArg(x, y);
}

// dec/addFunc di ekseskusi duluan... tapi Funct Result masuk terlebih dahulu (debugging)
//==> jika ada func2 dalam fuc1 --> maka yang di excecute duluan adalah func2 karena func1 membutuhkan hasil dari func 2 terlebih
console.log(FuncResult(7, 8, addFunction));
const result = FuncResult(8, 7, decFuntion);
console.log(result);
