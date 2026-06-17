const passwordBox = document.getElementById("password");
const lengthSlider = document.getElementById("length");
const lengthValue = document.getElementById("lengthValue");

const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");

lengthValue.innerText = lengthSlider.value;

lengthSlider.addEventListener("input", function () {
  lengthValue.innerText = lengthSlider.value;
});

function generatePassword() {
  const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lowerChars = "abcdefghijklmnopqrstuvwxyz";
  const numberChars = "0123456789";
  const symbolChars = "!@#$%^&*()_+{}[]<>?";

  let allChars = "";

  if (uppercase.checked) allChars += upperChars;
  if (lowercase.checked) allChars += lowerChars;
  if (numbers.checked) allChars += numberChars;
  if (symbols.checked) allChars += symbolChars;

  if (allChars === "") {
    alert("Please select at least one option");
    return;
  }

  let password = "";

  for (let i = 0; i < Number(lengthSlider.value); i++) {
    const randomIndex = Math.floor(Math.random() * allChars.length);
    password += allChars[randomIndex];
  }

  passwordBox.value = password;
}

function copyPassword() {
  if (passwordBox.value === "") {
    alert("Generate password first");
    return;
  }

  navigator.clipboard.writeText(passwordBox.value);
  alert("Password copied!");
}

generatePassword();