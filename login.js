const form = document.querySelector(".login-form");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  const storedUser = JSON.parse(localStorage.getItem("espressiaUser"));

  if (!storedUser) {
    showError("No account found. Please sign up first.");
    return;
  }

  if (email === storedUser.email && password === storedUser.password) {
    showSuccess("Login successful! Redirecting to homepage...");
    setTimeout(() => {
      window.location.href = "main.html";
    }, 2000);
  } else {
    showError("Incorrect email or password.");
  }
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
