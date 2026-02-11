const ratingButtons = document.querySelectorAll(".rating-btn");
const submitButton = document.getElementById("submit");
const ratingState = document.querySelector(".rating-state");
const thankYouState = document.querySelector(".thank-you-state");
const resultText = document.getElementById("result");

let selectedRating = null;

ratingButtons.forEach((button) => {
  button.addEventListener("click", () => {
    ratingButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");
    selectedRating = button.textContent;
  });
});

submitButton.addEventListener("click", () => {
  if (!selectedRating) {
    alert("Please select a rating first!");
    return;
  }

  resultText.textContent = `You selected ${selectedRating} out of 5`;

  ratingState.classList.add("hidden");
  thankYouState.classList.remove("hidden");
});
