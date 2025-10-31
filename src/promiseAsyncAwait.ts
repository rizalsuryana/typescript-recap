// TODO: Promise
// * Case >-> Proses edit foto
// 1.Upload Foto
const uploadFoto = (fileName: string): Promise<string> => {
  console.log(`The uploading photos ${fileName} process is starting...`);

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (fileName) {
        resolve(`${fileName} hasbeen uploaded`);
      } else {
        reject(`filed to upload ${fileName}`);
      }
    }, 2000);
  });
};

//2. resize
const resizePhoto = (
  fileName: string,
  size: number
): Promise<[string, number]> => {
  console.log(`start resizing ${fileName}`);

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (fileName && size) {
        // resolve(`Success to resizing ${fileName} to ${size}`);
        resolve(["Resize", size * 2]);
      } else {
        reject(`failed to resize ${fileName}`);
      }
    }, 3000);
  });
};

// apply filter
const applyFilter = (fileName: string, filterName: string): Promise<string> => {
  console.log(`starting apply ${filterName} to ${fileName}`);

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (fileName && filterName) {
        resolve(`filter ${filterName} success apllied to ${fileName}`);
      } else {
        reject(`Failed to apply filter`);
      }
    }, 4000);
  });
};

//download
const downloadPhoto = (fileName: string, fileDir: string): Promise<string> => {
  console.log(`Starting download ${fileName}...`);

  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (fileName && fileDir) {
        resolve(`Download success, ${fileName}, saved to ${fileDir}`);
      } else {
        reject("failed to download");
      }
    }, 5000);
  });
};

// uploadFoto("photo.jpg")
//   .then((uploadResponse) => {
//     console.log("Berhasil upload horee...");
//     return resizePhoto("photo.jpg", 1080);
//   })
//   .then((resizeResponse) => {
//     console.log(resizeResponse);
//     return applyFilter("photo.jpg", "Emo");
//   })
//   .then((filterResponse) => {
//     console.log(filterResponse);
//     return downloadPhoto("photo.jpg", "download");
//   })
//   .then((downloadResponse) => {
//     console.log(downloadResponse);
//   })
//   .catch((err) => {
//     console.log("Terjadi keasalahan", err);
//   })
//   .finally(() => {
//     console.log("Block Finally nih bos...");
//   });

//   TODO: >>------------->> Async Await <<---------------------<<  \\

console.log("===[ Async Await ]===");

const processPhoto = async () => {
  try {
    const uploadResult = await uploadFoto("imamge.jpg");
    console.log(uploadResult);

    const resizeResult = await resizePhoto("imgae.jpg", 1080);
    console.log(resizeResult[1]);

    const applyFilterResult = await applyFilter("photo.jpg", "monochrome");
    console.log(applyFilterResult);

    const downloadResult = await downloadPhoto("photo.jpg", "/Home/Downloads");
    console.log(downloadResult);
  } catch (err) {
    console.log("terjadi kesalahan", err);
  } finally {
    console.log("\n ~~~~~~~~~~ini finally");
  }
};

processPhoto();

const addNumber = (x: number, y: number): Promise<number> => {
  console.log("tatambahan");

  return new Promise((resolve, reject) => {
    if (x != null && y != null) {
      resolve(x + y);
    } else {
      reject("gagal melakukan pertambahan");
    }
  });
};

const substrackNumber = (x: number, y: number): Promise<number> => {
  console.log("pengurangan");

  return new Promise((resolve, reject) => {
    if (x != null && y != null) {
      resolve(x - y);
    } else {
      reject("cannot sub the numbers");
    }
  });
};

const operationMTk = async (x: number, y: number, operation: string) => {
  console.log("operation start:");

  try {
    let hasil;

    switch (operation) {
      case "tambah":
        hasil = await addNumber(x, y);
        console.log(hasil);
        break;
      case "kurang":
        hasil = await substrackNumber(x, y);
        console.log(hasil);
        break;
      default:
        console.log("Tidak tersedia");
    }
  } catch (err) {
    console.log("terjadi kesalahan", err);
  } finally {
    console.log("Matematika mudah dan menyenagkan bukan? BUKAN !!!");
  }
};

operationMTk(1, 2, "tambah");
