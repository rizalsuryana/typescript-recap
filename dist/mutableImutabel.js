let nameTorvalds = "Torvalds";
console.log(nameTorvalds);
console.log(nameTorvalds[0]);
let scor = 10;
scor = 100;
console.log(scor);
let arrayName = ["Owi", "Wowo", "uan", "babah"];
console.log(arrayName);
arrayName[0] = "Pupur";
console.log(arrayName);
let objectUser = {
    id: 1,
    name: "Asta",
    retrive: false,
};
objectUser.name = "Yuno";
console.log(objectUser);
let newArrayName = arrayName;
newArrayName[0] = "fuhah";
console.log("arrName", arrayName);
console.log("nuArrName", newArrayName);
let a = 13;
let b = a;
b = 6;
console.log(a);
let newObjectUserCopy = Object.assign({}, objectUser);
newObjectUserCopy.name = "Ikaris";
console.log(objectUser);
console.log(newObjectUserCopy);
export {};
//# sourceMappingURL=mutableImutabel.js.map