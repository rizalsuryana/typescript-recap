// ===============================
// REST vs SPREAD
// ===============================

// 🔹 REST OPERATOR (...)
// => Mengumpulkan sisa nilai
// => Hasilnya berupa array / object
// => Hanya boleh diletakkan di akhir
// let rest: number[] = [1, 2, 3, 4, 5, 6, 7, 8];
function myFunc(a: number, b: number, ...rest: number[]) {
  console.log(a); // 1
  console.log(b); // 2
  console.log(rest); // [3, 4, 5]  <-- sisa nilai dikumpulkan jadi array
}
myFunc(1, 2, 3, 4, 5);

// 🔹 SPREAD OPERATOR (...)
// => Menyebarkan isi array / object
// => Digunakan saat membuat array baru, object baru, atau kirim argumen
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];
// [1, 2, 3] disebarkan lalu ditambah 4, 5
console.log(arr2); // [1, 2, 3, 4, 5]

const obj1 = { name: "Rizal", age: 25 };
const obj2 = { ...obj1, city: "Depok" };
// properti dari obj1 disebarkan ke obj2
console.log(obj2); // { name: 'Rizal', age: 25, city: 'Depok' }

// 🔹 RINGKASNYA:
// REST   → "mengumpulkan sisa nilai" → dipakai saat menerima data
// SPREAD → "menyebarkan isi nilai"   → dipakai saat mengirim atau menyalin data
