(function () {
  emailjs.init("A26i3DSZF_SrE2av2");
})();

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const status = document.getElementById("status");

  emailjs.sendForm("service_b99ka74", "template_3jy4y7g", this).then(
    () => {
      status.innerText = "Message sent successfully!";
      status.style.color = "green";
      this.reset();
    },
    () => {
      status.innerText = "Failed to send message.";
      status.style.color = "red";
    }
  );
});

document.getElementById("toggleTheme").onclick = () => {
  document.body.classList.toggle("dark");
};
