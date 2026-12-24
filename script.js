// ==========================================
// ECHO NAVIGATION
// ==========================================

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

// EXPLORE ROOMS
const exploreRooms = document.querySelector(".explore");

if (exploreRooms) {
    exploreRooms.addEventListener("click", () => {
        window.location.href = "explore.html";
    });
}

// DAILY ECHO AND RANDOM ECHO
const specialCards = document.querySelectorAll(".special-card");

if (specialCards.length >= 2) {
    specialCards[0].addEventListener("click", () => {
        alert("Daily Echo is coming soon!");
    });

    specialCards[1].addEventListener("click", () => {
        alert("Random Echo is coming soon!");
    });
}

console.log("ECHO navigation initialized.");
// ==========================================
// ECHO PRIVATE ROOM PASSWORD
// ==========================================

const roomVisibility = document.getElementById("roomVisibility");
const passwordSection = document.getElementById("passwordSection");

if (roomVisibility && passwordSection) {
    roomVisibility.addEventListener("change", () => {
        passwordSection.style.display =
            roomVisibility.value === "private" ? "block" : "none";
    });
}

// ==========================================
// ECHO ROOM FORM — FIREBASE
// ==========================================

const roomForm = document.getElementById("roomForm");

if (roomForm) {
roomForm.addEventListener("submit", async function(event) {
event.preventDefault();

    const submitButton = roomForm.querySelector(
        'button[type="submit"]'
    );

    if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Creating room...";
    }

    try {
        if (
            typeof firebase === "undefined" ||
            !firebase.apps.length
        ) {
            throw new Error("Firebase is not connected.");
        }

        const auth = firebase.auth();
        const database = firebase.database();

        const userCredential = await auth.signInAnonymously();
        const user = userCredential.user;

        const durationSelect =
            document.getElementById("roomDuration");

        const durationText =
            durationSelect.selectedOptions[0].textContent ||
            durationSelect.value;

        const durationMatch = durationText.match(/\d+/);

        if (!durationMatch) {
            throw new Error("Please select a valid room duration.");
        }

        const amount = Number(durationMatch[0]);

        let durationMs;

        if (/day/i.test(durationText)) {
            durationMs = amount * 24 * 60 * 60 * 1000;
        } else if (/hour|hr/i.test(durationText)) {
            durationMs = amount * 60 * 60 * 1000;
        } else {
            durationMs = amount * 60 * 1000;
        }

        const password = document.getElementById(
            "roomPassword"
        ).value;

        let passwordHash = "";

        if (password) {
            const encoded = new TextEncoder().encode(password);
            const hash = await crypto.subtle.digest(
                "SHA-256",
                encoded
            );

            passwordHash = Array.from(new Uint8Array(hash))
                .map(byte => byte.toString(16).padStart(2, "0"))
                .join("");
        }

        const now = Date.now();

        const roomData = {
            name: document.getElementById("roomName").value.trim(),
            description: document.getElementById("roomDescription").value.trim(),
            category: document.getElementById("roomCategory").value,
            visibility: document.getElementById("roomVisibility").value,
            passwordHash: passwordHash,
            duration: durationMs,
            capacity: Number(document.getElementById("roomCapacity").value),
            emoji: document.getElementById("roomEmoji").value,
            background: document.getElementById("roomBackground").value,
            accent: document.getElementById("roomAccent").value,
            hostUid: user.uid,
            createdAt: now,
            expiresAt: now + durationMs,
            status: "active",
            participants: 1
        };

        const newRoomRef = database.ref("rooms").push();

        await newRoomRef.set(roomData);

        window.location.href =
            "room.html?room=" + newRoomRef.key;

    } catch (error) {
        console.error("Room creation failed:", error);

        alert("Could not create your room: " + error.message);

        if (submitButton) {
            submitButton.disabled = false;
            submitButton.textContent = "Create Room";
        }
    }
});

}

// ==========================================
// ECHO LIVE ROOM PREVIEW
// ==========================================

const previewName = document.getElementById("previewName");
const previewDescription = document.getElementById("previewDescription");
const previewCategory = document.getElementById("previewCategory");
const previewCard = document.getElementById("previewCard");

const roomNameInput = document.getElementById("roomName");
const roomDescriptionInput = document.getElementById("roomDescription");
const roomCategoryInput = document.getElementById("roomCategory");
const roomEmojiInput = document.getElementById("roomEmoji");
const roomBackgroundInput = document.getElementById("roomBackground");
const roomAccentInput = document.getElementById("roomAccent");

if (
    previewCard &&
    previewName &&
    previewDescription &&
    previewCategory &&
    roomNameInput &&
    roomDescriptionInput &&
    roomCategoryInput &&
    roomEmojiInput &&
    roomBackgroundInput &&
    roomAccentInput
) {
    function updateRoomPreview() {
        previewName.textContent =
            (roomEmojiInput.value || "🌙") + " " +
            (roomNameInput.value || "Your room name");

        previewDescription.textContent =
            roomDescriptionInput.value ||
            "Your room description will appear here.";

        previewCategory.textContent =
            roomCategoryInput.value || "General";

        previewCard.style.background = roomBackgroundInput.value;
        previewCard.style.borderColor = roomAccentInput.value;
    }

    [
        roomNameInput,
        roomDescriptionInput,
        roomCategoryInput,
        roomEmojiInput,
        roomBackgroundInput,
        roomAccentInput
    ].forEach(input => {
        input.addEventListener("input", updateRoomPreview);
    });

    updateRoomPreview();
}


// ==========================================
// ECHO ANONYMOUS IDENTITY
// ==========================================

function generateAnonymousIdentity() {
    const identityTypes = [
        "Ghost", "Phantom", "Echo", "Shadow", "Wanderer",
        "Stranger", "Specter", "Nova", "Raven", "Void",
        "Drift", "Mirage", "Unknown", "Lunar", "Mystic",
        "Whisper", "Nebula", "Vortex", "Frost", "Rogue",
        "Cosmic", "Silent", "Lost", "Hidden", "Clover",
        "Orbit", "Dusk", "Dawn", "Storm", "Ember",
        "Blaze", "Fable", "Cipher", "Pixel", "Glitch",
        "Hollow", "Velvet", "Onyx", "Azure", "Comet",
        "Solar", "Arctic", "Nightfall", "Dreamer", "Nomad",
        "Rebel", "Cinder", "Monarch", "Sphinx", "Joker",
        "Wraith", "Horizon", "Ripple", "Flicker", "Tundra",
        "Zenith", "Marble", "Sable"
    ];

    const randomType =
        identityTypes[Math.floor(Math.random() * identityTypes.length)];

    const randomNumber = Math.floor(1000 + Math.random() * 9000);

    return randomType + randomNumber;
}

const identityMode = document.getElementById("identityMode");
const identityLabel = document.getElementById("identityLabel");

const roomId = new URLSearchParams(window.location.search)
    .get("room") || "demo-room";

let anonymousIdentity;

function updateAnonymousIdentity(mode) {
    if (mode === "consistent") {
        anonymousIdentity = localStorage.getItem("echoIdentity");

        if (!anonymousIdentity) {
            anonymousIdentity = generateAnonymousIdentity();
            localStorage.setItem("echoIdentity", anonymousIdentity);
        }
    } else {
        const storageKey = "echoIdentity_" + roomId;

        anonymousIdentity = sessionStorage.getItem(storageKey);

        if (!anonymousIdentity) {
            anonymousIdentity = generateAnonymousIdentity();
            sessionStorage.setItem(storageKey, anonymousIdentity);
        }
    }

    if (identityLabel) {
        identityLabel.textContent = "You are " + anonymousIdentity;
    }

    console.log("Your ECHO identity:", anonymousIdentity);
}


// ==========================================
// ECHO ANONYMOUS AVATAR SYSTEM
// ==========================================

const avatarOptions = [
    "👻", "🎭", "🌙", "🐦‍⬛", "🌑",
    "🦊", "🐺", "🦉", "🕷️", "👽",
    "🤖", "👾", "🦇", "🌟", "🔥",
    "💀", "🎃", "🪐", "☄️", "🌀",
    "🧿", "🎩", "🥷", "🐉", "🦋"
];

const anonymousAvatar = document.getElementById("anonymousAvatar");
const rerollAvatar = document.getElementById("rerollAvatar");
const rerollStatus = document.getElementById("rerollStatus");

function getAvatarKey() {
    return identityMode && identityMode.value === "consistent"
        ? "echoConsistentAvatar"
        : "echoAvatar_" + roomId;
}

function getRerollKey() {
    const mode = identityMode ? identityMode.value : "fresh";

    return "echoRerolled_" + mode + "_" + roomId;
}

function updateAvatar() {
    if (!anonymousAvatar) return;

    const avatarKey = getAvatarKey();

    let avatar = localStorage.getItem(avatarKey);

    if (!avatar) {
        avatar = avatarOptions[
            Math.floor(Math.random() * avatarOptions.length)
        ];

        localStorage.setItem(avatarKey, avatar);
    }

    anonymousAvatar.textContent = avatar;

    const alreadyRerolled = sessionStorage.getItem(getRerollKey());

    if (rerollAvatar) {
        rerollAvatar.disabled = !!alreadyRerolled;

        rerollAvatar.textContent = alreadyRerolled
            ? "Avatar already changed"
            : "🔄 Change avatar";
    }

    if (rerollStatus) {
        rerollStatus.textContent = alreadyRerolled
            ? "No changes remaining"
            : "1 avatar change available";
    }
}


// Initialize identity

if (identityMode) {
    identityMode.addEventListener("change", function() {
        updateAnonymousIdentity(identityMode.value);
        updateAvatar();
    });

    updateAnonymousIdentity(identityMode.value);
} else {
    updateAnonymousIdentity("fresh");
}


// Avatar reroll

if (rerollAvatar) {
    rerollAvatar.addEventListener("click", function() {
        const rerollKey = getRerollKey();

        if (sessionStorage.getItem(rerollKey)) return;

        let newAvatar;

        do {
            newAvatar = avatarOptions[
                Math.floor(Math.random() * avatarOptions.length)
            ];
        } while (
            anonymousAvatar &&
            newAvatar === anonymousAvatar.textContent
        );

        localStorage.setItem(getAvatarKey(), newAvatar);
        sessionStorage.setItem(rerollKey, "true");

        updateAvatar();
    });
}

updateAvatar();


// ==========================================
// ECHO MESSAGE REPLIES
// ==========================================

let replyingTo = null;

const replyPreview = document.getElementById("replyPreview");
const replyText = document.getElementById("replyText");
const cancelReply = document.getElementById("cancelReply");

const chatForm = document.getElementById("chatForm");
const messageInput = document.getElementById("messageInput");
const chatMessages = document.getElementById("chatMessages");

if (chatMessages && replyPreview && replyText && cancelReply) {

    chatMessages.addEventListener("click", function(event) {
        const message = event.target.closest(".message");

        if (!message) return;

        const content = message.querySelector("p");

        if (!content) return;

        replyingTo = content.textContent;

        replyText.textContent = replyingTo;
        replyPreview.style.display = "flex";

        if (messageInput) {
            messageInput.focus();
        }
    });

    cancelReply.addEventListener("click", function() {
        replyingTo = null;
        replyPreview.style.display = "none";
        replyText.textContent = "";
    });
}


// ==========================================
// ECHO EMOJI PICKER
// ==========================================

const emojiButton = document.getElementById("emojiButton");
const emojiPicker = document.getElementById("emojiPicker");

if (emojiButton && emojiPicker && messageInput) {

    emojiButton.addEventListener("click", function() {
        emojiPicker.style.display =
            emojiPicker.style.display === "none" ? "flex" : "none";
    });

    emojiPicker.addEventListener("click", function(event) {
        if (event.target.tagName !== "BUTTON") return;

        const emoji = event.target.textContent;

        const start = messageInput.selectionStart;
        const end = messageInput.selectionEnd;

        messageInput.value =
            messageInput.value.slice(0, start) +
            emoji +
            messageInput.value.slice(end);

        messageInput.focus();

        messageInput.selectionStart =
        messageInput.selectionEnd = start + emoji.length;
    });
}


// ==========================================
// ECHO STICKER FUNCTIONALITY
// ==========================================

const stickerButton = document.getElementById("stickerButton");
const stickerPicker = document.getElementById("stickerPicker");

if (stickerButton && stickerPicker && chatMessages) {

    stickerButton.addEventListener("click", function() {
        stickerPicker.style.display =
            stickerPicker.style.display === "none" ? "flex" : "none";
    });

    stickerPicker.addEventListener("click", function(event) {
        const button = event.target.closest("[data-sticker]");

        if (!button) return;

        const sticker = document.createElement("div");

        sticker.className = "message sent sticker-message";
        sticker.textContent = button.dataset.sticker;

        chatMessages.appendChild(sticker);

        chatMessages.scrollTop = chatMessages.scrollHeight;

        stickerPicker.style.display = "none";
    });
}

// ECHO FIREBASE AUTHENTICATION AND MESSAGING

if (
    chatForm &&
    messageInput &&
    chatMessages &&
    typeof firebase !== "undefined" &&
    firebase.apps.length > 0
) {

    const auth = firebase.auth();
    const database = firebase.database();

    auth.signInAnonymously()
        .then(() => {

            console.log("ECHO anonymous sign-in successful!");
                        // LOAD ROOM INFORMATION

            const roomRef = database.ref("rooms/" + roomId);

            roomRef.once("value").then(snapshot => {

                if (!snapshot.exists()) {
                    alert("This ECHO room does not exist.");
                    window.location.href = "home.html";
                    return;
                }

                const room = snapshot.val();

                // Display room information

                document.getElementById("roomTitle").textContent =
                    (room.emoji || "🌙") + " " + room.name;

                document.getElementById("roomDescription").textContent =
                    room.description || "An anonymous ECHO room";

                document.getElementById("roomCategory").textContent =
                    "📂 " + room.category;

                document.getElementById("participantCount").textContent =
                    "👥 " + (room.participants || 1) + " participants";

                // Apply room appearance

                document.querySelector(".chat-container").style.background =
                    room.background || "";

                document.querySelector(".chat-container").style.borderColor =
                    room.accent || "";

                // ROOM COUNTDOWN

                const timer = document.getElementById("roomTimer");

                function updateRoomTimer() {

                    const remaining = room.expiresAt - Date.now();

                    if (remaining <= 0) {
    clearInterval(countdownInterval);

    timer.textContent = "Expired";

    roomRef.remove()
        .then(() => {
            alert("This ECHO room has expired and its messages have been deleted.");
            window.location.href = "home.html";
        })
        .catch(error => {
            console.error("Room deletion failed:", error);
            alert("The room expired, but cleanup failed.");
            window.location.href = "home.html";
        });

    return;
}

                    const totalSeconds = Math.floor(remaining / 1000);

                    const hours = Math.floor(totalSeconds / 3600);
                    const minutes = Math.floor((totalSeconds % 3600) / 60);
                    const seconds = totalSeconds % 60;

                    timer.textContent =
                        String(hours).padStart(2, "0") + ":" +
                        String(minutes).padStart(2, "0") + ":" +
                        String(seconds).padStart(2, "0");
                }

                const countdownInterval =
    setInterval(updateRoomTimer, 1000);

updateRoomTimer();

            }).catch(error => {
                console.error("Room loading failed:", error);
                alert("Unable to load this room.");
            });

            const messagesRef = database.ref(
                "rooms/" + roomId + "/messages"
            );

            // RECEIVE MESSAGES

            messagesRef.on("child_added", function(snapshot) {

                const data = snapshot.val();

                if (!data) return;

                const message = document.createElement("div");

                message.className = "message";

                if (data.userId === auth.currentUser.uid) {
                    message.classList.add("sent");
                } else {
                    message.classList.add("received");
                }

                if (data.reply) {
                    const replyQuote = document.createElement("div");
                    replyQuote.className = "reply-quote";
                    replyQuote.textContent = "↪ " + data.reply;
                    message.appendChild(replyQuote);
                }

                const avatar = document.createElement("span");
                avatar.className = "message-avatar";
                avatar.textContent = data.avatar || "👻";

                const username = document.createElement("span");
                username.className = "username";
                username.textContent = data.identity || "Anonymous";

                const content = document.createElement("p");
                content.textContent = data.text || "";

                const time = document.createElement("small");
                time.textContent = data.timestamp
                    ? new Date(data.timestamp).toLocaleTimeString()
                    : "Just now";

                message.append(avatar, username, content, time);

                chatMessages.appendChild(message);

                chatMessages.scrollTop = chatMessages.scrollHeight;
            });

            // SEND MESSAGES

            chatForm.addEventListener("submit", async function(event) {

                event.preventDefault();

                const messageText = messageInput.value.trim();

                if (!messageText) return;
              const roomExpiryRef = database.ref("rooms/" + roomId + "/expiresAt");

const expirySnapshot = await roomExpiryRef.once("value");
const expiryTime = expirySnapshot.val();

if (!expiryTime || Date.now() >= expiryTime) {
    alert("This ECHO room has expired.");
    window.location.href = "home.html";
    return;
}

                messagesRef.push({

                    text: messageText,
                    identity: anonymousIdentity,
                    userId: auth.currentUser.uid,

                    avatar: anonymousAvatar
                        ? anonymousAvatar.textContent
                        : "👻",

                    reply: replyingTo || "",

                    timestamp: firebase.database.ServerValue.TIMESTAMP

                }).then(() => {

                    messageInput.value = "";
                    replyingTo = null;

                    if (replyPreview) {
                        replyPreview.style.display = "none";
                    }

                    if (replyText) {
                        replyText.textContent = "";
                    }

                }).catch(error => {
                    console.error("Message sending failed:", error);
                });

            });

        })
        .catch(error => {
            console.error("ECHO anonymous sign-in failed:", error);
            alert("Unable to connect to ECHO. Please try again.");
        });

} else if (chatForm) {

    console.warn("Firebase is unavailable.");

}