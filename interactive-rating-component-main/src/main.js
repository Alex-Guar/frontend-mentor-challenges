import './style.css'
const form = document.querySelector(".card-form")
const confirmationMessage = document.querySelector(".card-confirmation");
const rankingsValues = Array.from(document.getElementsByClassName("sr-only"));
const rankingValueDisplayElement = document.getElementById("rankingSelectionValue");

rankingsValues.forEach((ranking) => {
  ranking.addEventListener("click", () => {
    rankingValueDisplayElement.textContent = ranking.value;
  })
});


function addAnimatationInputConfirmationMessage() {
  confirmationMessage.classList.add("motion-safe:animate-input")
}

function removeAnimatationInputConfirmationMessage() {
  confirmationMessage.classList.remove("motion-safe:animate-input")
}

function addAnimationOutsideConfirmationMessage() {
  confirmationMessage.classList.add("motion-safe:animate-outside")
}

function removeAnimationOutsideConfirmationMessage() {
  confirmationMessage.classList.remove("motion-safe:animate-outside")
}

function hideConfirmationMessage() {
  removeAnimatationInputConfirmationMessage();
  addAnimationOutsideConfirmationMessage();
  window.setTimeout(() => {
    confirmationMessage.hidden = true;
    removeAnimationOutsideConfirmationMessage();
  }, 1000)
}

function restForm() {
  hideConfirmationMessage();
  window.setTimeout(() => {
    showForm();
  }, 1000)
}

function showConfirmationMessage() {
  confirmationMessage.hidden = false;
}

function hideForm() {
  form.hidden = true;
}

function showForm() {
  form.hidden = false;
}


function hanledSubmit(event) {
  event.preventDefault();
  form.reset();
  hideForm();
  showConfirmationMessage();
  addAnimatationInputConfirmationMessage();
  window.setTimeout(restForm, 2000);

}
form.addEventListener("submit", hanledSubmit);
