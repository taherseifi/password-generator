const state = {
  includeUppercase: false,
  includeLowercase: false,
  includeNumbers: false,
  includeSymboles: false,
  length: 4,
  excludeCharacters: "",
  password: "",
};

function renderState() {
  console.log(state);
}

function calculatePasswordStrength(password) {
  let score = 0;

  if (password.length >= 8) score++;
  if (password.length >= 12) score++;

  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  return score;
}


function renderPasswordStrength() {
  const strengthText = document.getElementById("strength-text");
  const strengthBar = document.getElementById("strength-bar");

  const score = calculatePasswordStrength(state.password);

  if (score <= 2) {
    strengthText.innerText = "Weak";
    strengthText.className = "text-sm font-medium text-red-600";
    strengthBar.className ="h-2 rounded-full transition-all duration-300 bg-red-500";
    strengthBar.style.width = "33%";
  } else if (score <= 4) {
    strengthText.innerText = "Medium";
    strengthText.className = "text-sm font-medium text-yellow-600";
    strengthBar.className ="h-2 rounded-full transition-all duration-300 bg-yellow-500";
    strengthBar.style.width = "66%";
  } else {
    strengthText.innerText = "Strong";
    strengthText.className = "text-sm font-medium text-green-600";
    strengthBar.className ="h-2 rounded-full transition-all duration-300 bg-green-500";
    strengthBar.style.width = "100%";
  }
}


function renderPassword() {
  document.querySelector("input[name=password]").value = state.password;
}

function generatePassword() {
  const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lowercase = "abcdefghijklmnopqrstuvwxyz";
  const numbers = "0123456789";
  const symboles = "!@#$%^&*()_+-=[]{}|;:',.<>/?`~";

  let availableCharacters = "";
  let generatedPassword = "";

  if (state.includeUppercase) {
    availableCharacters += uppercase;
  }

  if (state.includeLowercase) {
    availableCharacters += lowercase;
  }

  if (state.includeNumbers) {
    availableCharacters += numbers;
  }

  if (state.includeSymboles) {
    availableCharacters += symboles;
  }

  if (state.excludeCharacters.length > 0) {
    let filteredCharacters = "";

    for (let i = 0; i < availableCharacters.length; i++) {
      if (!state.excludeCharacters.includes(availableCharacters[i])) {
        filteredCharacters += availableCharacters[i];
      }
    }

    availableCharacters = filteredCharacters;
  }

  if (availableCharacters.length === 0) {
    state.password = "";
    renderPassword();
    return;
  }

  for (let i = 0; i < state.length; i++) {
    generatedPassword +=
      availableCharacters[
        Math.floor(Math.random() * availableCharacters.length)
      ];
  }

  state.password = generatedPassword;
  renderPassword();
  renderPasswordStrength();
}


function onIncludeCharactersChange(event) {
  state[event.target.name] = event.target.checked;
  generatePassword();
  renderState();
}

function onExcludeCharactersChange(event) {
  state.excludeCharacters = event.target.value;
  generatePassword();
  renderState();
}

function onLengthChange(event) {
  state.length = parseInt(event.target.value);
  document.querySelector("label[for=length]+span").innerHTML = state.length;
  generatePassword();
  renderState();
}

function setup() {
  const checkboxes = document.querySelectorAll("input[type=checkbox]");
  for (let i = 0; i < checkboxes.length; i++) {
    checkboxes[i].addEventListener("input", onIncludeCharactersChange);
  }

  const slider = document.querySelector("input[name=length]");
  slider.addEventListener("input", onLengthChange);

  const excludeCharactersInput = document.querySelector(
    "input[name=excludeCharacters]"
  );
  excludeCharactersInput.addEventListener("input", onExcludeCharactersChange);

  const btn = document.querySelector("#gpassword-btn");
  btn.addEventListener("click", generatePassword);

  const gBtn = document.querySelector("#g-btn");
  gBtn.addEventListener("click", generatePassword);
}
setup();
