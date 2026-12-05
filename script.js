const form = document.getElementById("registrationForm");
const message = document.getElementById("formMessage");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  message.textContent = "Form completed successfully in this demonstration. No information has been sent to a university server.";
});

form.addEventListener("reset", () => {
  message.textContent = "";
});
