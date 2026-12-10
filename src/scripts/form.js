(function () {
  var form = document.getElementById("feedbackForm");
  var status = document.getElementById("formStatus");
  if (!form || !status) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    status.textContent = "Заявка принята! Инженер свяжется с вами в течение 30 минут.";
    form.reset();
  });
})();
