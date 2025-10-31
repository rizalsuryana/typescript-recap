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

// funcOne();
// funcTwo();
// funcThree();

// console.log("Last");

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

//*
// 1. pesen kopi
console.log("The process is starting");
function orderingCoffee(argFunc: Function): void {
  console.log("Ordering process is begin");
  setTimeout(() => {
    // console.log("ordering process is on going");
    argFunc();
  }, 4000);
}
// 2. bayar kopi
function payingCoffee(argFunc: Function): void {
  console.log("Payment process is begin");
  setTimeout(() => {
    // console.log("Payment process is on going");
    argFunc();
  }, 2000);
}

// 3. diproses pesanan
function processingCoffee(argFunc: Function): void {
  console.log("Brewing process is begin");
  setTimeout(() => {
    // console.log("Brewing process is on going");
    argFunc();
  }, 2000);
}

// 4. dianter kopi
function sendingCoffee(argFunc: Function): void {
  console.log("Sending process is begin");
  setTimeout(() => {
    // console.log("Sending process is on going");
    argFunc();
  }, 2000);
}

// 5. kopi dikonsumsi
function consumingCoffee(): void {
  console.log("Consuming process is begin");
  setTimeout(() => {
    // console.log("Consuming process is done!");
  }, 2000);
}

// orderingCoffee
// payingCoffee
// processingCoffee
// sendingCoffee
// consumingCoffee
orderingCoffee(() => {
  payingCoffee(() => {
    processingCoffee(() => {
      sendingCoffee(() => {
        consumingCoffee();
      });
    });
  });
});

// Buatkan sebuah simulasi aplikasi chat bernama "EnigmaChat" dengan fitur :
// registerUser → mendaftarkan user baru ke sistem.
// Proses ini memerlukan waktu 2000ms.
// loginUser → login user ke sistem.
// Proses ini memerlukan waktu 1000ms.
// sendMessage → mengirim pesan ke user lain.
// Validasi:
// Pesan tidak boleh kosong.
// Proses ini memerlukan waktu 2500ms.
// receiveMessage → menampilkan pesan yang diterima.
// Proses ini memerlukan waktu 1000ms.

console.log("Selamat datang di EnigChat");

const enigmaChat = (argFunc: Function): void => {
  console.log("Application oppened");
  setTimeout(() => {
    argFunc();
  }, 1000);
};

const registerUser = (
  username: string,
  password: string,
  argFunc: Function
): void => {
  console.log("User registrasion....");
  setTimeout(() => {
    argFunc();
  }, 2000);
};

const loginUser = (
  username: string,
  password: string,
  argFunc: Function
): void => {
  console.log("User Login...");
  setTimeout(() => {
    argFunc();
  }, 1000);
};

const sendMessage = (message: string, argFunc: Function): void => {
  console.log("Sending mesaage ...");
  setTimeout(() => {
    if (message === null) {
      console.log("Message can't b m t..");
    }
    argFunc();
  }, 2500);
};

const receiveMessage = (sender: string, mesaage: string): void => {
  console.log("receiving the message...");
  setTimeout(() => {
    console.log("1 message received");
    console.log("From", sender, "\nMessage:", mesaage);
  }, 1000);
};

enigmaChat(() => {
  const usernameRegist: string = "udin";
  const passwordRegist = "12345";
  //   console.log(typeof usernameRegist);

  registerUser(usernameRegist, passwordRegist, () => {
    const userNameLogin: string = "udin";
    const passwordLogin: string = "12345";
    loginUser(userNameLogin, passwordLogin, () => {
      const message = "Takut gak ama gurita?";
      if (message === null || message.trim().length <= 0) {
        console.log("message tidak boleh kosong..");
        return;
      } else {
        sendMessage(message, () => {
          receiveMessage(userNameLogin, message);
        });
      }
    });
  });
});



