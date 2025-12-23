// ===== Signup Form Validation and Redirect =====
const form = document.querySelector(".signup-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirm-password");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();
  const confirmPassword = confirmInput.value.trim();

  if (!name || !email || !password || !confirmPassword) {
    showError("Please fill out all fields.");
    return;
  }

  if (password.length < 6) {
    showError("Password must be at least 6 characters long.");
    return;
  }

  if (password !== confirmPassword) {
    showError("Passwords do not match.");
    return;
  }

  // Save user data in localStorage
  const userData = { name, email, password };
  localStorage.setItem("espressiaUser", JSON.stringify(userData));

  showSuccess("Account created successfully! Redirecting to login...");
  form.reset();

  setTimeout(() => {
    window.location.href = "login.html";
  }, 2500);
});

function showError(msg) {
  displayMessage(msg, "error");
}

function showSuccess(msg) {
  displayMessage(msg, "success");
}

function displayMessage(message, type) {
  let existingMsg = document.querySelector(".form-message");
  if (existingMsg) existingMsg.remove();

  const msg = document.createElement("p");
  msg.className = `form-message ${type}`;
  msg.textContent = message;
  form.insertAdjacentElement("beforebegin", msg);

  setTimeout(() => msg.remove(), 3000);
}
