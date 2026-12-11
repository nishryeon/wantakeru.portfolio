
document.addEventListener("DOMContentLoaded", function () {

    const enterButton = document.getElementById("enterButton");
    const introScreen = document.getElementById("introScreen");

    // Background music
    const backgroundMusic = new Audio("music/sound 1.mp3");
    backgroundMusic.loop = true;
    backgroundMusic.volume = 0.4;

    enterButton.addEventListener("click", function () {

        // Play music after user clicks
        backgroundMusic.play().catch(error => {
            console.log("Music playback failed:", error);
        });

        // Hide intro
        introScreen.classList.add("hide");
        document.body.classList.remove("locked");

        setTimeout(function () {
            introScreen.style.display = "none";
        }, 800);

    });

});
