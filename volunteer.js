/* =====================================
   SYLF VOLUNTEER REGISTRATION
   JavaScript
===================================== */

(() => {

    const form = document.getElementById("volunteerForm");

    if (!form) return;

    // VOLUNTEER COMMITTEES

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

    // POPULATE COMMITTEE CHOICES

    const committeeSelects =
        document.querySelectorAll(".committee-choice");

    committeeSelects.forEach(select => {

        committees.forEach(committee => {

            const option = document.createElement("option");

            option.value = committee;
            option.textContent = committee;

            select.appendChild(option);

        });

    });

    // PREVENT SAME COMMITTEE SELECTION

    function validateCommittees() {

        const values = [...committeeSelects]
            .map(select => select.value)
            .filter(Boolean);

        const unique = new Set(values);

        committeeSelects.forEach(select => {

            select.setCustomValidity("");

            if (unique.size !== values.length) {

                select.setCustomValidity(
                    "Please select three different committees."
                );

            }

        });

    }

    committeeSelects.forEach(select => {

        select.addEventListener("change", validateCommittees);

    });


    // UNIVERSITY DETAILS

    const qualification =
        document.getElementById("qualification");

    const universityFields =
        document.getElementById("universityFields");

    const universityInputs =
        universityFields.querySelectorAll(
            "input, select"
        );

    function updateUniversityFields() {

        const isUniversityStudent =
            qualification.value === "University Student";

        universityFields.hidden = !isUniversityStudent;

        universityInputs.forEach(input => {

            input.required = isUniversityStudent;

        });

    }

    qualification.addEventListener(
        "change",
        updateUniversityFields
    );


    // CNIC VALIDATION

    const cnicInput = form.querySelector(
        '[name="cnic"]'
    );

    cnicInput.addEventListener("input", () => {

        let value = cnicInput.value.replace(/\D/g, "");

        value = value.slice(0, 13);

        if (value.length > 5) {
            value =
                value.slice(0, 5) +
                "-" +
                value.slice(5);
        }

        if (value.length > 13) {
            value =
                value.slice(0, 13) +
                "-" +
                value.slice(13);
        }

        cnicInput.value = value;

    });


    // FORM VALIDATION

    form.addEventListener("submit", event => {

        event.preventDefault();

        validateCommittees();

        if (!form.reportValidity()) {
            return;
        }

        const message =
            document.getElementById("volunteerMessage");

        message.textContent =
            "Your form has passed validation. Secure document storage and Supabase submission must be configured before applications can be accepted.";

        message.style.color = "#a71930";

    });

    updateUniversityFields();

})();
