import { getWeather } from "./weather.mjs";

const form = document.querySelector("#weatherForm");
const cityInput = document.querySelector("#cityInput");
const statusText = document.querySelector("#status");

export async function getCoordinates(city) {
  const cleanCity = city.trim();
  if (!cleanCity) return null;

  try {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cleanCity)}&count=1`;
    const res = await fetch(url);
    if (!res.ok) return null;

    const data = await res.json();
    const match = data.results?.[0];
    if (!match) return null;

    return {
      name: match.name,
      latitude: match.latitude,
      longitude: match.longitude,
    };
  } catch {
    return null;
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const city = cityInput.value.trim();
  if (!city) {
    statusText.textContent = "Sheher ka naam likhein";
    return;
  }

  statusText.textContent = `${city} ka mausam dhoond rahe hain...`;

  const coords = await getCoordinates(city);
  if (!coords) {
    statusText.textContent = "Sheher nahi mila";
    return;
  }

  const weather = await getWeather(coords.latitude, coords.longitude, coords.name);

  // Aapke weather.mjs ke hisaab se temperature nikaalein (e.g. weather?.temperature ya weather?.current?.temperature_2m)
  const temp =
    typeof weather === "number"
      ? weather
      : weather?.temperature ?? weather?.current?.temperature_2m ?? null;

  if (temp === null || temp === undefined) {
    statusText.textContent = `${coords.name} ka temperature nahi mil saka`;
    return;
  }

  statusText.textContent = `${coords.name}: ${temp} °C`;
});