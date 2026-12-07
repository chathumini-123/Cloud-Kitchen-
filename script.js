
// Website Welcome Message
document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to My Website!");

    // Update Footer Year Automatically
    const footer = document.querySelector("footer p");

    if (footer) {
        footer.textContent =
            "© " + new Date().getFullYear() +
            " My Website. All Rights Reserved.";
    }

    // Button Click Event
    const button = document.querySelector("main a");

    if (button) {
        button.addEventListener("click", function () {
            console.log("GitHub button clicked!");
        });
    }

    // Add Smooth Scrolling
    document.documentElement.style.scrollBehavior = "smooth";

});
