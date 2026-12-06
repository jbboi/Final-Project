// Put your email address between the quotes so messages are addressed to you.
const MY_EMAIL = "";

const form = document.getElementById("contactForm");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  form.classList.add("was-validated");
  if (!form.checkValidity()) return;
  const d = new FormData(form);
  const body = `${d.get("message")}\n\nName: ${d.get("name")}\nEmail: ${d.get("email")}\nPhone: ${d.get("phone")}`;
  window.location.href = `mailto:${MY_EMAIL}?subject=${encodeURIComponent("Portfolio message from " + d.get("name"))}&body=${encodeURIComponent(body)}`;
  document.getElementById("formStatus").textContent = "Your email app should open. Press send there to deliver the message.";
});
