function myFunc(a, b, ...rest) {
    console.log(a);
    console.log(b);
    console.log(rest);
}
myFunc(1, 2, 3, 4, 5);
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];
console.log(arr2);
const obj1 = { name: "Rizal", age: 25 };
const obj2 = Object.assign(Object.assign({}, obj1), { city: "Depok" });
console.log(obj2);
export {};
//# sourceMappingURL=operatorSpreadVsRest.js.map