document.addEventListener("DOMContentLoaded", function () {
  var yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  var accessForm = document.getElementById("access-form");
  if (accessForm) {
    accessForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var input = document.getElementById("access-code");
      var error = document.getElementById("access-error");

      var entered = (input.value || "").trim();

      // >>> CHANGE THIS CODE IF YOU WANT A NEW PASSWORD <<<
      var correctCode = "761953";

      if (entered === correctCode) {
        window.location.href = "prospectus.html";
      } else {
        if (error) {
          error.style.display = "block";
        }
      }
    });
  }
});
