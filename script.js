function darkMode() {
    document.body.classList.toggle("dark");
}

document.addEventListener("DOMContentLoaded", function () {
    if (typeof AOS !== "undefined") {
        AOS.init();
    }
});