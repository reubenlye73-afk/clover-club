const form = document.querySelector("#access-form");
const statusMessage = document.querySelector("#status");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  // This is only a visual placeholder.
  // Connect this form to secure host/server password protection
  // before using it to restrict access.
  statusMessage.textContent =
    "Password protection needs to be connected to your website host.";
});
