document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("volunteerForm");
    const message = document.getElementById("formMessage");

    if (!form) return;

    const SUPABASE_URL = "https://ixebadhefgraosxamure.supabase.co";

    const SUPABASE_KEY = "sb_publishable_-VqtiLQQuMvcc3qzbsSWig_AT2yRmav";

    const FUNCTION_URL =
        `${SUPABASE_URL}/functions/v1/submit-volunteer`;

    function showMessage(text, success = false) {
        message.textContent = text;
        message.style.color = success ? "green" : "red";
        message.style.display = "block";
    }

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const submitButton = form.querySelector(
            'button[type="submit"], input[type="submit"]'
        );

        const first = form.querySelector('[name="first_choice"]')?.value;
        const second = form.querySelector('[name="second_choice"]')?.value;
        const third = form.querySelector('[name="third_choice"]')?.value;

        if (!first || !second || !third) {
            showMessage("Please select all three committee preferences.");
            return;
        }

        if (new Set([first, second, third]).size !== 3) {
            showMessage("Please select three different committees.");
            return;
        }

        const consent = form.querySelector('[name="consent"]');

        if (!consent || !consent.checked) {
            showMessage("Please accept the declaration before submitting.");
            return;
        }

        const qualification = form.querySelector(
            '[name="qualification"]'
        )?.value;

        if (qualification === "University Student") {
            const requiredFields = [
                "university",
                "department",
                "current_year",
                "current_semester"
            ];

            for (const field of requiredFields) {
                const input = form.querySelector(`[name="${field}"]`);

                if (!input || !input.value.trim()) {
                    showMessage("Please complete all university details.");
                    return;
                }
            }

            const universityCard = form.querySelector(
                '[name="university_card"]'
            );

            if (!universityCard || !universityCard.files.length) {
                showMessage("Please upload your university ID card.");
                return;
            }
        }

        const formData = new FormData(form);

        try {
            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = "Submitting...";
            }

            showMessage("Your application is being submitted. Please wait.", true);

            const response = await fetch(FUNCTION_URL, {
                method: "POST",
                headers: {
                    "apikey": SUPABASE_KEY
                },
                body: formData
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(
                    result.message || "Application submission failed."
                );
            }

            showMessage(
                "Your volunteer application has been submitted successfully!",
                true
            );

            form.reset();

            const universityFields =
                document.getElementById("universityFields");

            if (universityFields) {
                universityFields.style.display = "none";
            }

        } catch (error) {
            console.error("Volunteer submission error:", error);

            showMessage(
                error.message || "Something went wrong. Please try again."
            );

        } finally {
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = "Submit Application";
            }
        }
    });
});
