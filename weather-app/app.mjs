import { getWeather } from "./weather.mjs";

const results = await Promise.all([
  getWeather(999, 74.34, "Lahore"),   // jaan boojh kar ghalat latitude
  getWeather(24.86, 67.01, "Karachi"),
  getWeather(33.68, 73.05, "Islamabad"),
  getWeather(34.01, 71.58, "Peshawar"),
]);
console.log("Results:", results);

// const cities = [
//   { city: "Lahore", latitude: 31.55, longitude: 74.34 },
//   { city: "Karachi", latitude: 24.86, longitude: 67.01 },
// ];

// console.time("weather");

// const results = await Promise.allSettled(
//   cities.map(({ latitude, longitude, city }) =>
//     getWeather(latitude, longitude, city)
//   )
// );

// results.forEach((result, index) => {
//   const { city } = cities[index];
//   if (result.status === "fulfilled") {
//     console.log(`${city} ka temperature: ${result.value}°C`);
//   } else {
//     console.log(`${city} error: ${result.reason.message}`);
//   }
// });

// console.timeEnd("weather");