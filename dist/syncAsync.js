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
console.log("The process is starting");
function orderingCoffee(argFunc) {
    console.log("Ordering process is begin");
    setTimeout(() => {
        argFunc();
    }, 4000);
}
function payingCoffee(argFunc) {
    console.log("Payment process is begin");
    setTimeout(() => {
        argFunc();
    }, 2000);
}
function processingCoffee(argFunc) {
    console.log("Brewing process is begin");
    setTimeout(() => {
        argFunc();
    }, 2000);
}
function sendingCoffee(argFunc) {
    console.log("Sending process is begin");
    setTimeout(() => {
        argFunc();
    }, 2000);
}
function consumingCoffee() {
    console.log("Consuming process is begin");
    setTimeout(() => {
    }, 2000);
}
orderingCoffee(() => {
    payingCoffee(() => {
        processingCoffee(() => {
            sendingCoffee(() => {
                consumingCoffee();
            });
        });
    });
});
console.log("Selamat datang di EnigChat");
const enigmaChat = (argFunc) => {
    console.log("Application oppened");
    setTimeout(() => {
        argFunc();
    }, 1000);
};
const registerUser = (username, password, argFunc) => {
    console.log("User registrasion....");
    setTimeout(() => {
        argFunc();
    }, 2000);
};
const loginUser = (username, password, argFunc) => {
    console.log("User Login...");
    setTimeout(() => {
        argFunc();
    }, 1000);
};
const sendMessage = (message, argFunc) => {
    console.log("Sending mesaage ...");
    setTimeout(() => {
        if (message === null) {
            console.log("Message can't b m t..");
        }
        argFunc();
    }, 2500);
};
const receiveMessage = (sender, mesaage) => {
    console.log("receiving the message...");
    setTimeout(() => {
        console.log("1 message received");
        console.log("From", sender, "\nMessage:", mesaage);
    }, 1000);
};
enigmaChat(() => {
    const usernameRegist = "udin";
    const passwordRegist = "12345";
    registerUser(usernameRegist, passwordRegist, () => {
        const userNameLogin = "udin";
        const passwordLogin = "12345";
        loginUser(userNameLogin, passwordLogin, () => {
            const message = "Takut gak ama gurita?";
            if (message === null || message.trim().length <= 0) {
                console.log("message tidak boleh kosong..");
                return;
            }
            else {
                sendMessage(message, () => {
                    receiveMessage(userNameLogin, message);
                });
            }
        });
    });
});
export {};
//# sourceMappingURL=syncAsync.js.map