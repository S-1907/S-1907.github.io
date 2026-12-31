
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    try {
        const response = await fetch("https://portfoliobackend-5879.onrender.com/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                message: message
            })
        });

        const result = await response.text();

        if (response.ok) {
            alert(result);
            contactForm.reset();
        } else {
            alert("Error: " + result);
        }

    } catch (error) {
        alert("Could not connect to the Java backend.");
    }
});
