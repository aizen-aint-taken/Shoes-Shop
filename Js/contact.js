document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  
  form.addEventListener("submit", (e) => {
    e.preventDefault(); // prevent page reload


    const firstName = form.querySelector("#first-name").value.trim();
    const lastName = form.querySelector("#last-name").value.trim();
    const email = form.querySelector("#email").value.trim();
    const message = form.querySelector("#message").value.trim();

    if (!firstName || !lastName || !email || !message) {
      alert("Please fill in all fields.");
      return;
    }

   
    console.log("Contact form submitted:", { firstName, lastName, email, message });

    // Reset form
    form.reset();

    // Success feedback
    alert(`Thanks ${firstName}! Your message has been sent.`);
  });
});
