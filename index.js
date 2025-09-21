let registrationButton = document.getElementById("Reg");
let loginButton = document.getElementById("login");
let container = document.getElementById("container");

registrationButton.addEventListener("click", () => {
  container.classList.add("active");
});
loginButton.addEventListener("click", () => {
  container.classList.remove("active");
});
