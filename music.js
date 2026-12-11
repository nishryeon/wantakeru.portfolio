
document.addEventListener("DOMContentLoaded", function () {

    const music = new Audio("music/sound 1.mp3");
    music.loop = true;
    music.volume = 0.4;

    const savedTime = Number(localStorage.getItem("musicTime")) || 0;
    const wasPlaying = localStorage.getItem("musicPlaying") === "true";

    music.addEventListener("loadedmetadata", function () {
        if (savedTime < music.duration) {
            music.currentTime = savedTime;
        }

        if (wasPlaying) {
            music.play().catch(() => {
                updateButton("▶ RESUME MUSIC");
            });
        }
    });

    // Save music position
    setInterval(function () {
        if (!music.paused) {
            localStorage.setItem("musicTime", music.currentTime);
        }
    }, 500);

    // Save playback status
    music.addEventListener("play", function () {
        localStorage.setItem("musicPlaying", "true");
        updateButton("Ⅱ PAUSE MUSIC");
    });

    music.addEventListener("pause", function () {
        localStorage.setItem("musicPlaying", "false");
        updateButton("▶ PLAY MUSIC");
    });

    // Create music button
    const musicButton = document.createElement("button");
    musicButton.id = "musicButton";
    musicButton.textContent = "♫ MUSIC";
    document.body.appendChild(musicButton);

    musicButton.style.cssText = `
        position: fixed;
        bottom: 25px;
        right: 25px;
        z-index: 9999;
        background: #111;
        color: white;
        border: 1px solid white;
        padding: 12px 20px;
        cursor: pointer;
        letter-spacing: 2px;
        font-size: 11px;
    `;

    function updateButton(text) {
        musicButton.textContent = text;
    }

    musicButton.addEventListener("click", function () {
        if (music.paused) {
            music.play().catch(() => {
                updateButton("▶ RESUME MUSIC");
            });
        } else {
            music.pause();
        }
    });

    // Start music when ENTER WEBSITE is clicked
    const enterButton = document.getElementById("enterButton");
    const introScreen = document.getElementById("introScreen");

    if (enterButton && introScreen) {
        enterButton.addEventListener("click", function () {

            localStorage.setItem("musicTime", "0");
            music.currentTime = 0;

            music.play().catch(() => {
                updateButton("▶ RESUME MUSIC");
            });

            localStorage.setItem("musicPlaying", "true");

            introScreen.classList.add("hide");
            document.body.classList.remove("locked");

            setTimeout(function () {
                introScreen.style.display = "none";
            }, 800);
        });
    }

});
const music = document.getElementById("background-music");
const musicToggle = document.getElementById("music-toggle");

if (music && musicToggle) {
    musicToggle.addEventListener("click", () => {
        if (music.paused) {
            music.play();
            musicToggle.textContent = "♫ Pause Music";
        } else {
            music.pause();
            musicToggle.textContent = "♫ Play Music";
        }
    });
}