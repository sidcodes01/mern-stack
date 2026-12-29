import { getFood } from './promise.mjs';
import { orderTea } from './promise.mjs';

// const serveFood = async () => {
//   try {
//     const msg = await getFood(true);
//     console.log(msg);
//   } catch (err) {
//     console.log(err);  ` 1
//   }
// };

// serveFood();

// const serveTea = async (name) => {
//     try {
//         const msg = await orderTea(name);
//         console.log(msg);
//     } catch (error) {
//         console.log(error);
//     }
// };

// await serveTea("Ali")
// await serveTea("")

const runSequential = async () => {
  console.time("ek-ek");
  try {
    const aliTea = await orderTea("Ali");
    console.log(aliTea);

    const saraTea = await orderTea("Sara");
    console.log(saraTea);
  } catch (err) {
    console.log(err);
  }
  console.timeEnd("ek-ek"); // ~4s
};


const runParallel = async () => {
  console.time("sath");
  try {
    const [aliTea, saraTea] = await Promise.all([
      orderTea("Ali"),
      orderTea("Sara"),
    ]);
    console.log(aliTea);
    console.log(saraTea);
  } catch (error) {
    console.log(error);
  }
  console.timeEnd("sath");
}
await runSequential();
await runParallel();