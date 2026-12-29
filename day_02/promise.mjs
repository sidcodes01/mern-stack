export const getFood = (availabe) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (availabe) resolve("Biryani tayyar hai");
            else reject("Biryani khatam ho gayi");
        }, 2000);
    });
};

// getFood(false)
// .then((msg) => console.log(msg))
// .catch((err) => console.log(err));

export const orderTea = (name) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!name || !name.trim()) {
        reject("Naam likhein");
        return;
      }
      resolve(`${name} ki chai tayyar hai`);
    }, 2000);
  });
};

// orderTea("Ali")
//   .then((msg) => console.log(msg))   // 2s baad: Ali ki chai tayyar hai
//   .catch((err) => console.log(err));

// orderTea("")
//   .then((msg) => console.log(msg))
//   .catch((err) => console.log(err)); // 2s baad: Naam likhein