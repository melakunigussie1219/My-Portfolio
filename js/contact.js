const contactForm = document.getElementById("contact-form");
const formstatus = document.getElementById("form-status");
const submitButton = contactForm.querySelector('button[type="submit"]')

contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    const originalText = submitButton.textContent;

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";
    formstatus.textContent = "";

    try {
         const response = await fetch(contactForm.action, {
            method: "POST",
            body: new FormData(contactForm),
            headers: {
                Accept: "application/json"
            }
        });

        if(response.ok) {
            formstatus.textContent = "Your message has been sent successfully!";
            formstatus.className = "success";
            contactForm.reset();
        }else {
            formstatus.textContent = "Something went wrong. Please try again.";
            formstatus.className = "error";
        }
    }catch(error) {
        formstatus.textContent = "Network error. Please check your connection";
        formstatus.className = "error";
    }finally{
        submitButton.disabled = false;
        submitButton.textContent = originalText;
    }
});