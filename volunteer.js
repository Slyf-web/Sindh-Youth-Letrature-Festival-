/* ==========================================
   SYLF - VOLUNTEER REGISTRATION SYSTEM
   Supabase Integration
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("volunteerForm");
    const message = document.getElementById("formMessage");

    if (!form) return;

    const SUPABASE_URL =
        "https://ixebadhefgraosxamure.supabase.co";

    const SUPABASE_KEY =
        "sb_publishable_-VqtiLQQuMvcc3qzbsSWig_AT2yRmav";

    const FUNCTION_URL =
        `${SUPABASE_URL}/functions/v1/volunteer-submit`;

    const qualification =
        document.getElementById("qualification");

    const universityFields =
        document.getElementById("universityFields");

    const committees = [
        "Registration Committee",
        "Reception Committee",
        "Hospitality Committee",
        "Hall Management Committee",
        "Stage Management Committee",
        "Media & Documentation Committee",
        "Social Media & Digital Committee",
        "Food & Refreshment Committee",
        "Volunteer Coordination Committee",
        "Security & Discipline Committee",
        "Information Desk Committee",
        "Stall Management Committee"
    ];

    /* COMMITTEE OPTIONS */
    const committeeSelects =
        document.querySelectorAll(".committee-choice");

    committeeSelects.forEach(select => {
        committees.forEach(name => {
            const option = document.createElement("option");
            option.value = name;
            option.textContent = name;
            select.appendChild(option);
        });
    });

    /* UNIVERSITY FIELDS */
    function updateUniversityFields() {
        const isUniversity =
            qualification.value === "University Student";
        universityFields.hidden = !isUniversity;
        universityFields.querySelectorAll("input").forEach(input => {
            input.required = isUniversity;
        });
    }

    if (qualification) {
        qualification.addEventListener(
            "change",
            updateUniversityFields
        );
        updateUniversityFields();
    }

    /* CNIC FORMAT */
    const cnic = form.querySelector('[name="cnic"]');

    if (cnic) {
        cnic.addEventListener("input", function () {
            let value = this.value.replace(/\D/g, "").slice(0, 13);
            if (value.length > 5) {
                value = value.slice(0, 5) + "-" + value.slice(5);
            }
            if (value.length > 13) {
                value = value.slice(0, 13) + "-" + value.slice(13);
            }
            this.value = value;
        });
    }

    /* MESSAGE */
    function showMessage(text, success = false) {
        message.textContent = text;
        message.style.color = success ? "green" : "red";
    }

    /* SUBMIT FORM */
    form.addEventListener("submit", async function(event) {

        event.preventDefault();

        if (!form.reportValidity()) return;

        const first =
            form.querySelector('[name="first_choice"]').value;

        const second =
            form.querySelector('[name="second_choice"]').value;

        const third =
            form.querySelector('[name="third_choice"]').value;

        if (new Set([first, second, third]).size !== 3) {
            showMessage(
                "Please select three different committees."
            );
            return;
        }

        const consent =
            form.querySelector('[name="consent"]');

        if (!consent.checked) {
            showMessage("Please accept the declaration.");
            return;
        }

        const cnicValue = cnic.value;

        if (!/^\d{5}-\d{7}-\d{1}$/.test(cnicValue)) {
            showMessage("Please enter a valid CNIC number.");
            return;
        }

        const phone =
            form.querySelector('[name="phone"]').value;

        if (!/^03\d{9}$/.test(phone)) {
            showMessage(
                "Please enter a valid Pakistani mobile number."
            );
            return;
        }

        const universityStudent =
            qualification.value === "University Student";

        if (universityStudent) {
            const universityCard =
                form.querySelector('[name="university_card"]');
            if (!universityCard.files.length) {
                showMessage("Upload your University ID Card.");
                return;
            }
        }

        /* FILE VALIDATION */
        const files = form.querySelectorAll('input[type="file"]');

        for (const input of files) {
            if (!input.files.length && input.required) {
                showMessage("Please upload all required documents.");
                return;
            }
            if (input.files.length) {
                const file = input.files[0];
                if (file.size > 5 * 1024 * 1024) {
                    showMessage("Maximum image size is 5 MB.");
                    return;
                }
                if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
                    showMessage("Only JPG, PNG and WEBP images are allowed.");
                    return;
                }
            }
        }

        const submitButton =
            form.querySelector('button[type="submit"]');

        try {
            submitButton.disabled = true;
            submitButton.textContent = "Submitting...";

            showMessage(
                "Your application is being submitted...",
                true
            );

            const formData = new FormData(form);

            /* ✅ Authorization header HATA DIYA - sirf apikey */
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
                    result.message || "Submission failed."
                );
            }

            showMessage(
                "Congratulations! Your Volunteer Application has been submitted successfully.",
                true
            );

            form.reset();
            updateUniversityFields();

        } catch (error) {
            console.error("SYLF Volunteer Error:", error);
            showMessage(
                error.message || "Something went wrong. Please try again."
            );
        } finally {
            submitButton.disabled = false;
            submitButton.textContent = "Submit Application";
        }
    });

});
