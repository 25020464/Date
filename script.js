
/* Password */
function unlockWebsite() {
    const password = document.getElementById("passwordInput").value;
    const message = document.getElementById("passwordMessage");

    if (password === "12345") {
        document.getElementById("passwordScreen").classList.add("hidden");
        document.getElementById("invitationScreen").classList.remove("hidden");
    } else {
        message.textContent = "Wrong password! Try again ❤️";
    }
}

/* When she chooses YES */
function sayYes() {
    document.getElementById("invitationScreen").classList.add("hidden");
    document.getElementById("locationScreen").classList.remove("hidden");
}

/* When she chooses NO */
function sayNo() {
    document.getElementById("answerMessage").textContent =
        "Aww, I was really hoping you'd say yes 😅 But I respect your answer ❤️";
}

/* Restaurants available at each location */
const restaurants = {
    "Thavhani Mall": ["Spur", "Pedro's", "Wimpy"],
    "Mphephu Plaza": ["KFC"],
    "Biyaba": ["KFC"]
};

/* Store the chosen location */
let chosenLocation = "";

/* Location selection */
function chooseLocation(location) {
    chosenLocation = location;

    document.getElementById("locationScreen").classList.add("hidden");
    document.getElementById("restaurantScreen").classList.remove("hidden");

    document.getElementById("selectedLocation").textContent =
        "Location: " + location;

    displayRestaurants(location);
}

/* Display restaurants according to the chosen location */
function displayRestaurants(location) {
    const restaurantContainer =
        document.getElementById("restaurantOptions");

    restaurantContainer.innerHTML = "";

    const availableRestaurants = restaurants[location];

    availableRestaurants.forEach(function(restaurant) {
        const button = document.createElement("button");

        button.textContent = restaurant + " 🍽️";
        button.className = "restaurantButton";

        button.onclick = function() {
            selectRestaurant(restaurant);
        };

        restaurantContainer.appendChild(button);
    });
}

/* Restaurant selection */
function selectRestaurant(restaurant) {
    document.getElementById("restaurantScreen").classList.add("hidden");
    document.getElementById("finalScreen").classList.remove("hidden");

    document.getElementById("finalChoice").textContent =
        chosenLocation + " - " + restaurant;
}

/* Go back to location selection */
function goBack() {
    document.getElementById("restaurantScreen").classList.add("hidden");
    document.getElementById("locationScreen").classList.remove("hidden");
}
