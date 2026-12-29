// console.log("1. Oder diya");
// setTimeout(()=> {
//     console.log("2. Khana aa gaya");
// }, 2000);
// console.log("3. Baatein shuru");
console.log("A");
setTimeout(() => {
    console.log("B");
}, 0);
console.log("C");

function orderTea(name, callback) {
    setTimeout(() => {
        callback(`${name} ki chai tayyar hai`)
    }, 2000);
}
orderTea("Ali", (message) => {
    console.log(message);

    setTimeout(() => {
        console.log("Biscuit bhi aa gaya");
    }, 1000);
})