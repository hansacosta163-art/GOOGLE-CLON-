const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const luckyBtn = document.getElementById("luckyBtn");

function redirectToGoogle() {
    const query = searchInput.value.trim();

    if (!query) return;

    window.location.href = "https://www.google.com/search?q=" + encodeURIComponent(query);
}

searchForm.addEventListener("submit", function(event) {
    event.preventDefault();
    redirectToGoogle();
});

luckyBtn.addEventListener("click", function() {
    redirectToGoogle();
});