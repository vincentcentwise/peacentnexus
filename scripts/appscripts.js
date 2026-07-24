document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("inquiryForm");
    const submitBtn = document.getElementById("submitBtn");
    const status = document.getElementById("formStatus");

    // Your Google Apps Script Web App URL
    const scriptURL = "https://script.google.com/macros/s/AKfycbzNpMBkhxod5lk0YXILR9YMesy3WUQULlq-sHjIalOdQog89DnBjP4yqr-mXCrdekE/exec";

    form.addEventListener("submit", async (e) => {

        e.preventDefault();

        submitBtn.disabled = true;
        submitBtn.innerHTML = "Sending...";
        status.innerHTML = "";

        const formData = new FormData(form);

        try {

            await fetch(scriptURL, {
                method: "POST",
                body: formData,
                mode: "no-cors"
            });

            status.style.color = "#18a558";
            status.innerHTML = "✔ Thank you! Your inquiry has been submitted successfully.";

            form.reset();

        } catch (err) {

            console.error(err);

            status.style.color = "#d62828";
            status.innerHTML = "Connection error.";

        }

        submitBtn.disabled = false;
        submitBtn.innerHTML = "Send Message";

    });

});