const input = document.querySelector("#inputField");
const button = document.querySelector("#submitButton");
const output = document.querySelector("#output");

button.addEventListener("click", () => {
  output.textContent = `You entered: ${input.value}`;
});