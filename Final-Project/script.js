const contactForm = document.querySelector("form");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameInput = contactForm.querySelector('input[name="name"], input[type="text"]');
    const emailInput = contactForm.querySelector('input[type="email"]');
    const messageInput = contactForm.querySelector("textarea");

    const name = nameInput ? nameInput.value.trim() : "";
    const email = emailInput ? emailInput.value.trim() : "";
    const message = messageInput ? messageInput.value.trim() : "";

    if (!name || !email || !message) {
      alert("Please fill out all fields before submitting.");
      return;
    }

    let statusMessage = document.getElementById("form-status");
    if (!statusMessage) {
      statusMessage = document.createElement("p");
      statusMessage.id = "form-status";
      statusMessage.style.marginTop = "1rem";
      statusMessage.style.fontWeight = "600";
      contactForm.appendChild(statusMessage);
    }
    statusMessage.textContent = `Thank you for your message, ${name}! I will be in touch soon.`;
    statusMessage.style.display = "block";

    contactForm.reset();
  });
}
