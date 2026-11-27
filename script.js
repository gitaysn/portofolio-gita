
const experienceTrack = document.getElementById("experienceTrack");
const prevExperience = document.getElementById("prevExperience");
const nextExperience = document.getElementById("nextExperience");
const experienceDots = document.querySelectorAll(".experience-dot");

let currentExperience = 0;

function showExperience(index) {
    currentExperience = index;

    experienceTrack.style.transform =
        `translateX(-${currentExperience * 100}%)`;

    experienceDots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentExperience);
    });

    prevExperience.disabled = currentExperience === 0;
    nextExperience.disabled = currentExperience === 1;
}

prevExperience.addEventListener("click", () => {
    if (currentExperience > 0) {
        showExperience(currentExperience - 1);
    }
});

nextExperience.addEventListener("click", () => {
    if (currentExperience < 1) {
        showExperience(currentExperience + 1);
    }
});

showExperience(0);


document.querySelectorAll(".project-gallery").forEach((gallery) => {
    const track = gallery.querySelector(".gallery-track");
    const images = gallery.querySelectorAll("img");
    const prev = gallery.querySelector(".gallery-prev");
    const next = gallery.querySelector(".gallery-next");
    const counter = gallery.querySelector(".gallery-counter");

    let currentIndex = 0;

    function updateGallery() {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        counter.textContent = `${currentIndex + 1} / ${images.length}`;

        prev.disabled = currentIndex === 0;
        next.disabled = currentIndex === images.length - 1;
    }

    prev.addEventListener("click", () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateGallery();
        }
    });

    next.addEventListener("click", () => {
        if (currentIndex < images.length - 1) {
            currentIndex++;
            updateGallery();
        }
    });

    updateGallery();
});

