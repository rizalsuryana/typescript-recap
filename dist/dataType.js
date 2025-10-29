var _a;
const numberArr = [1, 2, 3, 4, 5, 6, 7, 8];
console.log(numberArr);
const combineArr = [1, "mega", true];
console.log(combineArr);
console.log(">>--------->> Tuple");
let user = [1, "Mega", true];
console.log(user);
let score = [1, 2, 3];
let [joko, ...sisaScore] = score;
console.log(score);
console.log("Destructuring");
console.log(joko, sisaScore);
console.log(">>--------->> Enum");
var Size;
(function (Size) {
    Size[Size["Small"] = 1] = "Small";
    Size[Size["Medium"] = 2] = "Medium";
    Size[Size["Large"] = 3] = "Large";
})(Size || (Size = {}));
var Color;
(function (Color) {
    Color["Red"] = "Red";
    Color["Blue"] = "Blue";
    Color["Black"] = "Hitam";
    Color["White"] = "White";
})(Color || (Color = {}));
var MadeBy;
(function (MadeBy) {
    MadeBy[MadeBy["America"] = 2] = "America";
})(MadeBy || (MadeBy = {}));
let torvaldsShoesSize = Size.Medium;
let torvaldsShoesColor = Color.Black;
console.log("Nomor sepatu bapak kita:", torvaldsShoesSize, "Berwarna", torvaldsShoesColor);
console.log("\n>>--------->> Nullable");
function greeting(name) {
    if (name) {
        console.log("hallo", name);
    }
    else {
        console.log("hallo ... what's yourName ?");
    }
}
greeting("Zay");
greeting(null);
let dataSiswa;
dataSiswa = 3;
dataSiswa = true;
console.log(dataSiswa);
dataSiswa = "Torvalds";
console.log(dataSiswa);
let tinggiBadan;
let textBox = {
    drag: () => { },
    resize: () => { },
};
const userx = {
    id: 7,
    name: "Joe",
};
console.log(">>--------->> Alias");
let userTorvalds = 1;
console.log("user torvalds:", userTorvalds);
console.log(">>--------->> Object");
let employee = {
    id: 1,
    name: "Torvalds",
};
console.log(employee);
let employee2 = {
    id: 2,
    name: "Linus",
    retrive: (date) => {
        console.log("retrive date", date);
    },
};
console.log(employee2);
let employeeHeight = "177cm";
console.log(employeeHeight);
let employee3 = {
    id: 3,
    name: "Gates",
};
console.log(employee3);
class BaseEntity {
    constructor(id) {
        this.id = id;
        this.createdAt = new Date();
        this.updatedAt = new Date();
    }
}
class User extends BaseEntity {
    constructor(id, username, email) {
        super(id);
        this.username = username;
        this.email = email;
    }
    getProfileInfo() {
        return `User: ${this.username}, Email: ${this.email}, ID: ${this.id}`;
    }
}
const userz = new User(1, "Gates", "gates@gmail.com");
console.log(userz);
function jalan(arah) {
    console.log("Head", arah);
}
jalan("North");
function halloDunia(name) {
    console.log("Hallo siapa namamu", name === null || name === void 0 ? void 0 : name.toUpperCase());
    return name === null
        ? "Hallo siapa namamu ?"
        : "Hallo " + (name === null || name === void 0 ? void 0 : name.toUpperCase());
}
console.log(">>-------->> ternari");
console.log(halloDunia("Slebew"));
console.log(halloDunia(null));
console.log(halloDunia(undefined));
console.log(">>-------->> Chaining");
halloDunia("Slebew");
halloDunia(null);
halloDunia(undefined);
function getCustomer(id) {
    if (id == 0) {
        return null;
    }
    return {
        id: id,
        name: "Linus Torvalds",
        beli: true,
    };
}
let getCustomerTorvalds = getCustomer(0);
console.log((_a = getCustomerTorvalds === null || getCustomerTorvalds === void 0 ? void 0 : getCustomerTorvalds.name) !== null && _a !== void 0 ? _a : "Torvalds");
let getCustomerLinus = getCustomer(1);
console.log(getCustomerLinus);
console.log(getCustomerLinus === null || getCustomerLinus === void 0 ? void 0 : getCustomerLinus.name);
export {};
//# sourceMappingURL=dataType.js.map