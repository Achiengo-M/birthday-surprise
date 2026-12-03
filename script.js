// Open the surprise
function openSurprise() {
    document.querySelector(".welcome-screen").style.display = "none";
    document.getElementById("birthday").style.display = "flex";
    window.scrollTo(0, 0);
}

// Open the gallery
function showGallery() {
    document.getElementById("birthday").style.display = "none";
    document.getElementById("gallery").style.display = "block";
    window.scrollTo(0, 0);
}

// Enlarge a photo
function enlargePhoto(image) {
    const modal = document.getElementById("imageModal");
    const enlargedImage = document.getElementById("enlargedImage");

    enlargedImage.src = image.src;
    modal.style.display = "flex";
}

// Close enlarged photo
function closePhoto() {
    document.getElementById("imageModal").style.display = "none";
}

// Open the love letter section
function showLetter() {
    document.getElementById("gallery").style.display = "none";
    document.getElementById("letter").style.display = "block";
    window.scrollTo(0, 0);
}

// Open the envelope
function openLetter() {
    const envelope = document.getElementById("envelope");

    envelope.classList.toggle("open");

    const instruction = document.getElementById("envelopeInstruction");

    if (envelope.classList.contains("open")) {
        instruction.textContent = "A little piece of my heart, just for you ❤️";
    } else {
        instruction.textContent = "Tap the envelope to open your letter ❤️";
    }
}

// Floating hearts
function createHeart() {
    const hearts = document.getElementById("hearts");

    if (!hearts) return;

    const heart = document.createElement("span");

    heart.innerHTML = "❤️";
    heart.classList.add("floating-heart");

    heart.style.left = Math.random() * 100 + "%";
    heart.style.animationDuration = (Math.random() * 3 + 3) + "s";
    heart.style.fontSize = (Math.random() * 15 + 10) + "px";

    hearts.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

setInterval(createHeart, 500);