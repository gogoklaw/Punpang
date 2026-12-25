
const envelope = document.getElementById("envelope");
const hint = document.getElementById("hint");

envelope.addEventListener("click", () => {

    envelope.classList.toggle("open");

    if (envelope.classList.contains("open")) {
        hint.textContent = "Made with love ❤️";
    } else {
        hint.textContent = "Click the envelope to open";
    }

});
