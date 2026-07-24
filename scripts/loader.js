// Wait 4 seconds, then hide loader and show content
window.addEventListener("load", function () {
    setTimeout(function () {
        document.getElementById("loader").style.display = "none";
        document.getElementById("main-content").style.display = "block";
    }, 4000); // 4000ms = 4 seconds
});