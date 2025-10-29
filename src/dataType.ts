//DataType
//b. user-defined-dataType
// >>--------->> array
// type literal
const numberArr: number[] = [1, 2, 3, 4, 5, 6, 7, 8];
console.log(numberArr);
// type inference in array
const combineArr = [1, "mega", true];
console.log(combineArr);

// >>--------->> tuple
console.log(">>--------->> Tuple");
//=>>
let user: [number, string, boolean] = [1, "Mega", true];
console.log(user);
// user.push("Lodon"); //=> ternyata masih bisa di mofif :(
let score: number[] = [1, 2, 3];
let [joko, ...sisaScore] = score;
console.log(score);
console.log("Destructuring");
console.log(joko, sisaScore);

// ? ... rest operator vs spread operator ?
//* >>==>> membawa sisa nilai jadi harus ditaroh di akhir...

//>>--------->> Enum >-> keynya harus PascalCase
console.log(">>--------->> Enum");
//=> Bisa di combine tipe data tetapi valuenya tetap 1
enum Size {
  Small = 1,
  Medium = 2,
  Large = 3,
}

const enum Color {
  Red = "Red",
  Blue = "Blue",
  Black = "Hitam",
  White = "White",
}

const enum MadeBy {
  //   1 = "China",
  America = 2,
}

let torvaldsShoesSize: Size = Size.Medium;
let torvaldsShoesColor: Color = Color.Black;
console.log(
  "Nomor sepatu bapak kita:",
  torvaldsShoesSize,
  "Berwarna",
  torvaldsShoesColor
);

// >>--------->> Nullable Type
console.log("\n>>--------->> Nullable");
function greeting(name: string | null | undefined) {
  if (name) {
    console.log("hallo", name);
  } else {
    console.log("hallo ... what's yourName ?");
  }
}

greeting("Zay");
greeting(null);

// >>--------->> Union Type
//==>> Gabungan dari beberapa type data
//=> By Value jd clg nya 1 1
let dataSiswa: number | String | boolean;
dataSiswa = 3;
dataSiswa = true;
console.log(dataSiswa);
dataSiswa = "Torvalds";
console.log(dataSiswa);

// >>--------->> Intersection
//==>> harus memenuhi semuanya
let tinggiBadan: number & string;
//*==>nanti digunakan contohnya saat ada aplikasi harus bisa drag & Resize
type Dragable = {
  drag: () => void;
};
type Resizeable = {
  resize: () => void;
};
type UIContent = Dragable & Resizeable;
let textBox: UIContent = {
  drag: () => {},
  resize: () => {},
};

//contoh lain bisa juga ketika ingin mengimplement 2 interface berbeda
interface HasId {
  id: number;
}
interface HasName {
  name: string;
}

type BaseEntiti = HasId & HasName;
const userx: BaseEntiti = {
  id: 7,
  name: "Joe",
};

// >>--------->> Alia != tipe data
//==> bisa memberikan nama untuk tipe data kita
console.log(">>--------->> Alias");

type UserId = number;
let userTorvalds: UserId = 1;
console.log("user torvalds:", userTorvalds);

// >>--------->> Object != tipe data
console.log(">>--------->> Object");

let employee: {
  id: number;
  name: string;
} = {
  id: 1,
  name: "Torvalds",
};

console.log(employee);

// ? >>--------->> readOnly --> gakbisa di reAsign
// ? >>--------->> ? (optionatl) --> tidak wajib disertakan

// Bikin type data sendiri
type Empolyee = {
  readonly id: number;
  name: string;
  retrive?: (date: Date) => void;
};
// jadi bisa gini
let employee2: Empolyee = {
  id: 2,
  name: "Linus",
  retrive: (date: Date) => {
    console.log("retrive date", date);
  },
};
// employee2.id = 2; >>--> gak bisa reasign kalau readOnly

console.log(employee2);

//
type HeightEmploye = string | number;
let employeeHeight: HeightEmploye = "177cm";
console.log(employeeHeight);

// >>--------->> Interface
interface EmpolyeInterface {
  id: number;
  name: string;
  retrive?: (date: Date) => void;
}

let employee3: EmpolyeInterface = {
  id: 3,
  name: "Gates",
};
console.log(employee3);

/**
 *! *
 *? Interface --> biasanya untuk class / Object --> untuk kontrak
 *? type/alias --> tergantung kebutuhan, biasanya dipakai untuk union krn type datanya banyak / panjang
 *! *
 */

class BaseEntity {
  readonly id: number;
  readonly createdAt: Date;
  updatedAt: Date;

  constructor(id: number) {
    this.id = id;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }
}

// interface Retire {
//   retireDate: (date: Date) => void;
// }

class User extends BaseEntity {
  public username: string;
  public email: string;

  constructor(id: number, username: string, email: string) {
    super(id);
    this.username = username;
    this.email = email;
  }

  public getProfileInfo(): string {
    return `User: ${this.username}, Email: ${this.email}, ID: ${this.id}`;
  }
}

const userz = new User(1, "Gates", "gates@gmail.com");
console.log(userz);

// >>--------->> Literal Type
//==>>

type Arah = "North" | "East" | "West" | "South";

function jalan(arah: Arah) {
  console.log("Head", arah);
}

jalan("North");

// >>-------->> Optional Chaining

function halloDunia(name: string | null | undefined) {
  //  Optional Chaining
  console.log("Hallo siapa namamu", name?.toUpperCase());

  // Ternary operator
  return name === null
    ? "Hallo siapa namamu ?"
    : "Hallo " + name?.toUpperCase();
}

console.log(">>-------->> ternari");
console.log(halloDunia("Slebew"));
console.log(halloDunia(null));
console.log(halloDunia(undefined));
console.log(">>-------->> Chaining");
halloDunia("Slebew");
halloDunia(null);
halloDunia(undefined);

//
interface Customer {
  id: number;
  name: string;
  beli: boolean;
}

function getCustomer(id: number): Customer | null {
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
console.log(getCustomerTorvalds?.name ?? "Torvalds");
//  ?? >>-->> untuk memberikan nilai default nullish
let getCustomerLinus = getCustomer(1);
console.log(getCustomerLinus);
console.log(getCustomerLinus?.name);
