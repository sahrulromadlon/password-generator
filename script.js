const passwordLengthInput = document.getElementById("passwordLength");
const passwordInput = document.getElementById("password");
const generateButton = document.getElementById("generateButton");
const saveButton = document.getElementById("saveButton");

if (!passwordLengthInput || !passwordInput || !generateButton || !saveButton) {
  throw new Error("Required DOM elements not found");
}

const CHARSET = {
  lower: "abcdefghijklmnopqrstuvwxyz",
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  number: "0123456789",
  symbol: "!@#$%^&*()_+{}[]<>?/",
};

const MIN_LENGTH = 1;
const MAX_LENGTH = 100;

function getRandomInt(max) {
  const array = new Uint32Array(1);
  crypto.getRandomValues(array);
  return array[0] % max;
}

function generatePassword(length) {
  const allChars =
    CHARSET.lower + CHARSET.upper + CHARSET.number + CHARSET.symbol;

  let result = "";

  for (let i = 0; i < length; i++) {
    const randomIndex = getRandomInt(allChars.length);
    result += allChars[randomIndex];
  }

  return result;
}

function handleGeneratePassword() {
  const length = parseInt(passwordLengthInput.value, 10);

  if (!length || length < MIN_LENGTH || length > MAX_LENGTH) {
    alert(`Please enter a valid length (${MIN_LENGTH} - ${MAX_LENGTH})`);
    return;
  }

  passwordInput.value = generatePassword(length);
}

function handleSavePassword() {
  const value = passwordInput.value;

  if (!value) {
    alert("No password to save");
    return;
  }

  const blob = new Blob([`Your password: ${value}`], {
    type: "text/plain",
  });

  const url = URL.createObjectURL(blob);

  const tempLink = document.createElement("a");
  tempLink.href = url;
  tempLink.download = "password.txt";

  document.body.appendChild(tempLink);
  tempLink.click();
  document.body.removeChild(tempLink);

  URL.revokeObjectURL(url);
}

generateButton.addEventListener("click", handleGeneratePassword);
saveButton.addEventListener("click", handleSavePassword);
