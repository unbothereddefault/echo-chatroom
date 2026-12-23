// ECHO NAVIGATION

// Welcome page navigation
const enterButton = document.getElementById("enterButton");

if (enterButton) {
enterButton.addEventListener("click", () => {
window.location.href = "home.html";
});
}

const createRoom = document.querySelector(".create");

if (createRoom) {
    createRoom.addEventListener("click", () => {
        window.location.href = "create-room.html";
    });
}

// Explore Rooms
const exploreRooms = document.querySelector(".explore");

if (exploreRooms) {
exploreRooms.addEventListener("click", () => {
alert("Explore Rooms feature coming soon!");
});
}

// Daily Echo and Random Echo
const specialCards = document.querySelectorAll(".special-card");

if (specialCards.length >= 2) {

specialCards[0].addEventListener("click", () => {
    alert("Daily Echo is coming soon!");
});

specialCards[1].addEventListener("click", () => {
    alert("Random Echo is coming soon!");
});

}
// ECHO PRIVATE ROOM PASSWORD

const roomVisibility = document.getElementById("roomVisibility");
const passwordSection = document.getElementById("passwordSection");

if (roomVisibility && passwordSection) {
    roomVisibility.addEventListener("change", () => {
        if (roomVisibility.value === "private") {
            passwordSection.style.display = "block";
        } else {
            passwordSection.style.display = "none";
        }
    });
}

console.log("ECHO navigation initialized.");
