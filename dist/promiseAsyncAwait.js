var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
const uploadFoto = (fileName) => {
    console.log(`The uploading photos ${fileName} process is starting...`);
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (fileName) {
                resolve(`${fileName} hasbeen uploaded`);
            }
            else {
                reject(`filed to upload ${fileName}`);
            }
        }, 2000);
    });
};
const resizePhoto = (fileName, size) => {
    console.log(`start resizing ${fileName}`);
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (fileName && size) {
                resolve(["Resize", size * 2]);
            }
            else {
                reject(`failed to resize ${fileName}`);
            }
        }, 3000);
    });
};
const applyFilter = (fileName, filterName) => {
    console.log(`starting apply ${filterName} to ${fileName}`);
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (fileName && filterName) {
                resolve(`filter ${filterName} success apllied to ${fileName}`);
            }
            else {
                reject(`Failed to apply filter`);
            }
        }, 4000);
    });
};
const downloadPhoto = (fileName, fileDir) => {
    console.log(`Starting download ${fileName}...`);
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (fileName && fileDir) {
                resolve(`Download success, ${fileName}, saved to ${fileDir}`);
            }
            else {
                reject("failed to download");
            }
        }, 5000);
    });
};
console.log("===[ Async Await ]===");
const processPhoto = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const uploadResult = yield uploadFoto("imamge.jpg");
        console.log(uploadResult);
        const resizeResult = yield resizePhoto("imgae.jpg", 1080);
        console.log(resizeResult[1]);
        const applyFilterResult = yield applyFilter("photo.jpg", "monochrome");
        console.log(applyFilterResult);
        const downloadResult = yield downloadPhoto("photo.jpg", "/Home/Downloads");
        console.log(downloadResult);
    }
    catch (err) {
        console.log("terjadi kesalahan", err);
    }
    finally {
        console.log("\n ~~~~~~~~~~ini finally");
    }
});
processPhoto();
const addNumber = (x, y) => {
    console.log("tatambahan");
    return new Promise((resolve, reject) => {
        if (x != null && y != null) {
            resolve(x + y);
        }
        else {
            reject("gagal melakukan pertambahan");
        }
    });
};
const substrackNumber = (x, y) => {
    console.log("pengurangan");
    return new Promise((resolve, reject) => {
        if (x != null && y != null) {
            resolve(x - y);
        }
        else {
            reject("cannot sub the numbers");
        }
    });
};
const operationMTk = (x, y, operation) => __awaiter(void 0, void 0, void 0, function* () {
    console.log("operation start:");
    try {
        let hasil;
        switch (operation) {
            case "tambah":
                hasil = yield addNumber(x, y);
                console.log(hasil);
                break;
            case "kurang":
                hasil = yield substrackNumber(x, y);
                console.log(hasil);
                break;
            default:
                console.log("Tidak tersedia");
        }
    }
    catch (err) {
        console.log("terjadi kesalahan", err);
    }
    finally {
        console.log("Matematika mudah dan menyenagkan bukan? BUKAN !!!");
    }
});
operationMTk(1, 2, "tambah");
export {};
//# sourceMappingURL=promiseAsyncAwait.js.map