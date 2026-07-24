document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("inquiryForm");
    const submitBtn = document.getElementById("submitBtn");
    const status = document.getElementById("formStatus");

    const scriptURL = "https://script.google.com/macros/s/AKfycbyer5Koc-GNgXW590sCyESL54rsLYJ_3A2KDEAZb8aqYqLH9l1Xkmrijzbcij3vD9aN/exec";

    form.addEventListener("submit", async (e) => {

        e.preventDefault();

        submitBtn.disabled = true;
        submitBtn.innerHTML = "Sending...";
        status.innerHTML = "";

        const formData = {
            name: form.name.value,
            email: form.email.value,
            message: form.message.value
        };

        try {

            const response = await fetch(scriptURL, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(formData)

            });

            const result = await response.json();

            if (result.success) {

                status.style.color = "#18a558";
                status.innerHTML = "✔ " + result.message;

                form.reset();

            } else {

                status.style.color = "#d62828";
                status.innerHTML = "✖ " + result.message;

            }

        } catch (err) {

            console.error(err);

            status.style.color = "#d62828";
            status.innerHTML = "Connection error. Please try again.";

        }

        submitBtn.disabled = false;
        submitBtn.innerHTML = "Send Message";

    });

});