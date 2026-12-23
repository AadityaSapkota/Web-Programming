// Four boxes and their colors
const boxes = document.querySelectorAll(".box");
const colors = ["#ff7f50", "#ffd166", "#06a77d", "#ef476f"];
let timer;

// Make all boxes white
function resetBoxes() {
    boxes.forEach(function (box) {
        box.style.backgroundColor = "white";
    });
}

boxes.forEach(function (box, i) {
    box.addEventListener("mousemove", function () {
        clearTimeout(timer);
        resetBoxes();
        box.style.backgroundColor = colors[i];

        // Turn white again when the mouse stops
        timer = setTimeout(resetBoxes, 300);
    });

    box.addEventListener("mouseleave", resetBoxes);
});

// Login popup
const openLogin = document.getElementById("openLogin");
const loginPopup = document.getElementById("loginPopup");
const successPopup = document.getElementById("successPopup");
const loginForm = document.getElementById("loginForm");

openLogin.addEventListener("click", function (event) {
    event.preventDefault();
    loginPopup.style.display = "flex";
});

// Click outside the login box to close it
loginPopup.addEventListener("click", function (event) {
    if (event.target === loginPopup) {
        loginPopup.style.display = "none";
    }
});

// After login: hide the form and show the success popup
loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    loginForm.reset();
    loginPopup.style.display = "none";
    successPopup.style.display = "flex";
});

// Click anywhere to close the success popup
successPopup.addEventListener("click", function () {
    successPopup.style.display = "none";
});