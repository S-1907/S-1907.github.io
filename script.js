async function checkBackend() {
    const status = document.getElementById("backendStatus");

    if (!status) return;

    try {
        const response = await fetch("/api/health");
        const result = await response.text();

        status.textContent = result;
        status.style.color = "green";
    } catch (error) {
        status.textContent = "Backend connection failed!";
        status.style.color = "red";
    }
}

checkBackend();

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const data = {
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            message: document.getElementById("message").value
        };

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            });

            const result = await response.text();
            alert(result);

            if (response.ok) contactForm.reset();

        } catch (error) {
            alert("Could not connect to Java backend.");
        }
    });
}
