
const detailsButton = document.querySelector("#details-button");
const details = document.querySelector("#details");

// J1: Select HTML elements
const interestForm = document.querySelector("#interest-form");
const nameInput = document.querySelector("#student-name");
const emailInput = document.querySelector("#email");
const eventSelect = document.querySelector("#event");
const message = document.querySelector("#message");

// J2: Click event listener
detailsButton.addEventListener("click", function() {

    // J3: Show or hide event details
    if (details.hidden) {
        details.hidden = false;
        detailsButton.textContent = "Hide event details";
    } else {
        details.hidden = true;
        detailsButton.textContent = "Show event details";
    }
});

// J4: Form submit event listener
interestForm.addEventListener("submit", function(event) {

    // J5: Prevent default form submission
    event.preventDefault();

    // J6: Retrieve input values
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const selectedEvent = eventSelect.value;

    // J7: Check for missing information
    if (name === "" || email === "" || selectedEvent === "") {
        message.textContent = "Please complete all fields.";
        message.style.color = "red";
    }

    // J8: Check for invalid email
    else if (!emailInput.validity.valid) {
        message.textContent = "Please enter a valid email address.";
        message.style.color = "red";
    }

    // J9: Display confirmation message
    else {
        message.textContent = "Thanks, " + name +
            "! You expressed interest in " + selectedEvent + ".";
        message.style.color = "green";
    }
});
