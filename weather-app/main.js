const form = document.querySelector("#weatherForm");
const cityInput = document.querySelector("#cityInput");
const statusText = document.querySelector("#status"); 

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const city = cityInput.value.trim();
    if (!city) {
      statusText.textContent = "Please enter a city name.";
      return;
    }
    statusText.textContent = `${city} ka mausam dhoond rahe hain...`;
});