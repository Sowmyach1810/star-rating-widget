const stars = document.querySelectorAll(".stars span");
const ratingText = document.getElementById("ratingText");
const resetBtn = document.getElementById("resetBtn");

let selectedRating = 0;
let hoverRating = 0;

function updateStars(rating) {
    stars.forEach(star => {
        const value = Number(star.dataset.value);

        if (value <= rating) {
            star.classList.add("active");
        } else {
            star.classList.remove("active");
        }
    });
}

// Hover preview
stars.forEach(star => {
    star.addEventListener("mouseenter", function() {
        hoverRating = Number(star.dataset.value);
        updateStars(hoverRating);
    });

    // Select rating on click
    star.addEventListener("click", function() {
        selectedRating = Number(star.dataset.value);
        ratingText.textContent =
            `You selected ${selectedRating} out of 5 stars!`;
        updateStars(selectedRating);
    });
});

// Restore selected rating after hover
document.getElementById("stars").addEventListener("mouseleave", function() {
    hoverRating = 0;
    updateStars(selectedRating);
});

// Reset rating
resetBtn.addEventListener("click", function() {
    selectedRating = 0;
    hoverRating = 0;
    updateStars(0);
    ratingText.textContent = "No rating selected";
});
