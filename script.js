
// Task 1: Book Ticket Buttons
let buttons = document.querySelectorAll(".book-btn");

buttons.forEach(function(button) {
    button.addEventListener("click", function() {
        button.classList.toggle("booked");

        if (button.classList.contains("booked")) {
            button.innerText = "Ticket Selected";
        } else {
            button.innerText = "Book Ticket";
        }
    });
});


// Task 2: Show / Hide Event Details
let detailButtons = document.querySelectorAll(".details-btn");

detailButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        let eventCard = button.parentElement;
        let details = eventCard.querySelector(".event-details");

        details.classList.toggle("show");

        if (details.classList.contains("show")) {
            button.innerText = "Hide Details";
        } else {
            button.innerText = "View Details";
        }
    });
});


// Task 3: Automatic Ticket Price Calculator
let eventSelect = document.querySelector("#event");
let ticketInput = document.querySelector("#tickets");
let totalPrice = document.querySelector("#total-price");

let eventPrices = {
    "Avengers: Secret Wars": 250,
    "Movie Night": 200,
    "Arijit Singh Live Concert": 999,
    "Rock Music Festival": 799,
    "India vs Australia": 1500,
    "Football Championship": 500
};

function calculatePrice() {
    let selectedEvent = eventSelect.value;
    let quantity = Number(ticketInput.value);

    let price = eventPrices[selectedEvent] || 0;
    let total = price * quantity;

    totalPrice.innerText = "Total Price: ₹" + total;
}

eventSelect.addEventListener("change", calculatePrice);
ticketInput.addEventListener("input", calculatePrice);


// Task 4: Booking Form Validation
let bookingForm = document.querySelector("#booking-form");

bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.querySelector("#name").value.trim();
    let email = document.querySelector("#email").value.trim();
    let selectedEvent = eventSelect.value;
    let tickets = ticketInput.value;

    if (name === "") {
        alert("Please enter your name.");
        return;
    }

    if (email === "" || !email.includes("@") || !email.includes(".")) {
        alert("Please enter a valid email address.");
        return;
    }

    if (selectedEvent === "") {
        alert("Please select an event.");
        return;
    }

    if (tickets === "" || Number(tickets) < 1 || !Number.isInteger(Number(tickets))) {
        alert("Please enter at least 1 ticket.");
        return;
    }

    // Booking Confirmation Details
    let total = eventPrices[selectedEvent] * Number(tickets);

    document.querySelector("#success-message").innerHTML = `
        <h3>🎉 Booking Confirmed!</h3>
        <p><strong>Customer Name:</strong> ${name}</p>
        <p><strong>Event:</strong> ${selectedEvent}</p>
        <p><strong>Tickets:</strong> ${tickets}</p>
        <p><strong>Total Price:</strong> ₹${total}</p>
    `;

    // Reset Booking Form
    bookingForm.reset();
    totalPrice.innerText = "Total Price: ₹0";
});
