document.addEventListener("DOMContentLoaded", function () {

    // const currentPath = window.location.pathname;
    // if (currentPath.includes('/index')) {
    //   return;
    // }

    // Variables

    // HTML nodes
    const form = document.getElementById("bookingForm");
    const steps = document.querySelectorAll(".step");
    const indicators = document.querySelectorAll(".step-indicator");
    const submitButton = document.getElementById('submitButton');

    const data = {};

    // Steps shower
    function showStep(stepIndex) {
        steps.forEach((step, index) => {
            step.classList.toggle("hidden", index !== stepIndex);
            indicators[index]?.classList.toggle("bg-blue-200", index === stepIndex);
            indicators[index]?.classList.toggle("bg-gray-200", index !== stepIndex);
        });
    }

    // Validations

    // Validating:
    // 1. Input is not empty
    // 2. Selected date > Current date
    function validateStep1() {
        // Taking html elements
        let date = document.getElementById("Date");
        let errorElement = document.getElementById(`error-${date.id}`);

        // Taking today´s date
        let today = new Date().toISOString().split("T")[0];

        // Initial values
        let valid = true;
        let fieldValid = true;

        // Validating current date is not major than selected one
        fieldValid = date.value !== "" && date.value >= today;
        if (!fieldValid) valid = false;

        // When date is not valid error message appears
        errorElement.classList.toggle("error-message-hidden", fieldValid);

        return valid;
    }

    // Validating:
    // 1. Input is not empty
    function validateStep2() {
         // Taking html elements
         let hour = document.getElementById("Hour");
         let errorElement = document.getElementById(`error-${hour.id}`);

         // Initial values
         let valid = true;
         let fieldValid = true;

         // Validating current date is not major than selected one
         fieldValid = hour.value !== "";
         if (!fieldValid) valid = false;

         // When date is not valid error message appears
         errorElement.classList.toggle("error-message-hidden", fieldValid);

         return valid;
    }

    // Validating:
    // 1. Inputs are not empty
    function validateStep3() {

        let valid = true;
        
        document.querySelectorAll("#step-3 input").forEach((field) => {

            let errorElement = document.getElementById(`error-${field.id}`);
            if (!errorElement) return; // Skip fields without error messages

            let fieldValid = true;

            switch (field.id) {
                case "fullName":
                    fieldValid = field.value.trim().length > 3;
                    break;
                case "Phone":
                    fieldValid = /^\d{10}$/.test(field.value.trim());
                    break;
                case "Email":
                    fieldValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
                    break;
                default: 
                    fieldValid = false;
            }

            if (!fieldValid) valid = false;

            errorElement.classList.toggle("error-message-hidden", fieldValid);

        });

        return valid;
    }

    // Steps

    // Next steps
    document.getElementById("next1").addEventListener("click", function () {
        if (validateStep1()) {
            showStep(1);
        }
    });

    document.getElementById("next2").addEventListener("click", function () {
        if (validateStep2()) {
            showStep(2);
        }
    });

    document.getElementById("next3").addEventListener("click", function () {
        if (validateStep3()) {
            populateSummary();
            showStep(3);
        }
    });

    // Prev steps
    document.getElementById("prev2").addEventListener("click", function () {
        showStep(0);
    });

    document.getElementById("prev3").addEventListener("click", function () {
        showStep(1);
    });

    document.getElementById("prev4").addEventListener("click", function () {
        showStep(2);
    });

    // Adding content to the summary
    function populateSummary() {
        const getText = id => document.getElementById(id).value;

        document.getElementById('summary-date').textContent = getText('Date');
        document.getElementById('summary-hour').textContent = getText('Hour');
        document.getElementById('summary-phone').textContent = getText('Phone');
        document.getElementById('summary-email').textContent = getText('Email');
        document.getElementById('summary-fullName').textContent = getText('fullName');

    }

    // Submit form functionality
    form.addEventListener("click", function (e) {
        if (e.target === submitButton) {
            e.preventDefault();
            if (validateStep1() && validateStep2()) {

                let formData = new FormData(form);
                for (const [key, value] of formData.entries()) {
                    data[key] = value;
                }
                // TODO: Change to api js file
                fetch('https://formsubmit.co/ajax/eduardo.gonzalez.dev@gmail.com', {
                    method: 'POST',
                    headers: { 
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(data),
                })
                .then(response => response.json())
                .then(data => {
                    // Clear form inputs on success
                    form.reset();
        
                    // Remove any existing feedback messages
                    const existingFeedback = document.getElementById("form-feedback");
                    if (existingFeedback) {
                        existingFeedback.remove();
                    }
        
                    // Insert success message
                    const feedback = document.createElement("div");
                    feedback.id = "form-feedback";
                    feedback.textContent = "Message sent successfully!";
                    feedback.classList.add("bg-green-100", "border-green-500", "text-green-700", "p-4", "mt-4", "rounded");
                    form.insertAdjacentElement("afterend", feedback); // Insert after the form
                })
                .catch(error => {
                    console.log(error);
        
                    // Remove any existing feedback messages
                    const existingFeedback = document.getElementById("form-feedback");
                    if (existingFeedback) {
                        existingFeedback.remove();
                    }
        
                    // Insert error message
                    const feedback = document.createElement("div");
                    feedback.id = "form-feedback";
                    feedback.textContent = "Something went wrong. Please try again.";
                    feedback.classList.add("bg-red-100", "border-red-500", "text-red-700", "p-4", "mt-4", "rounded");
                    form.insertAdjacentElement("afterend", feedback); // Insert after the form
                });
                
            } else {
                console.log("Validation failed, submission prevented.");
            }
        }
    });

});











