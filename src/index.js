
let themeButton = document.getElementById("theme-button");

const toggleDarkMode = () => {
  document.body.classList.toggle("dark-mode");
}

themeButton.addEventListener("click", toggleDarkMode);

const addRSVP = document.getElementById('join');

const addParticipant = (person) => {
  const newJoiner = document.createElement('p');
  newJoiner.textContent = ` Oh? my people: ${person.name} from ${person.hstate} has joined`;

  const partynextdoor = document.querySelector(".rsvp-participants");
  partynextdoor.appendChild(newJoiner);
};

const validateForm = (event) => {
  event.preventDefault();
  let containsErrors = false;

  var rsvpInputs = document.getElementById("rsvp-form").elements;

  const person = {
    name: rsvpInputs[0].value.trim(),
    hstate: rsvpInputs[1].value.trim(),
    email: rsvpInputs[2].value.trim()
  };

  for (let i = 0; i < rsvpInputs.length; i++) {
    const input = rsvpInputs[i];
    if (input.type === "text" || input.type === "email") {
      if (input.value.trim().length < 2) {
        containsErrors = true;
        input.classList.add("error");
      } else {
        input.classList.remove("error");
      }
    }
  }

  if (containsErrors == false) {
    addParticipant(person);

    for (let i = 0; i < rsvpInputs.length; i++) {
      if (rsvpInputs[i].type === "text" || rsvpInputs[i].type === "email") {
        rsvpInputs[i].value = "";
      }
    }
    toggleModal(person);
  }
}

addRSVP.addEventListener("click", validateForm);

const toggleModal = (person) => {
  var modal = document.getElementById("success-modal");
  var modalContent = document.getElementById("modal-text");

  modal.style.display = "flex";
  modalContent.textContent = `Thanks for Joining, ${person.name}!`


  setTimeout(() => {
    modal.style.display = "none";
    rotateFactor = 0;
    modalImage.style.transform = "rotate(0deg)";
  }, 5000);
};

var rotateFactor = 0;
var modalImage = document.getElementById('modal-image');
function animateImage() {
  if (rotateFactor === 0) {
    rotateFactor = -10;
  } else {
    rotateFactor = 0;
    modalImage.style.transform = `rotate(${rotateFactor}deg)`;
  }
}