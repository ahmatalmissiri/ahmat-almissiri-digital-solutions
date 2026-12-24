
const contactForm = document.getElementById("contact-form");
const formMessage = document.getElementById("form-message");

contactForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const submitButton = contactForm.querySelector("button");

    submitButton.disabled = true;
    submitButton.textContent = "Envoi en cours...";

    formMessage.textContent = "";

    try {

        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData.entries());

        const response = await fetch(contactForm.action, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (!response.ok || result.success === "false") {
            throw new Error("Échec de l'envoi");
        }

        formMessage.textContent =
            "Votre message a été envoyé avec succès !";

        formMessage.style.color = "#16A36A";

        contactForm.reset();

    } catch (error) {

        formMessage.textContent =
            "Échec de l'envoi. Veuillez réessayer.";

        formMessage.style.color = "#FF5555";

    } finally {

        submitButton.disabled = false;
        submitButton.textContent = "Envoyer le message";

    }

});
