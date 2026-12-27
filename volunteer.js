/* ==========================================
   SINDH YOUTH LITERATURE FESTIVAL
   VOLUNTEER REGISTRATION SYSTEM
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("volunteerForm");

    if (!form) return;

    const qualification = document.getElementById("qualification");
    const universityFields = document.getElementById("universityFields");
    const message = document.getElementById("formMessage");

    // COMMITTEE LIST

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

    // LOAD COMMITTEE OPTIONS

    const committeeSelects = document.querySelectorAll(".committee-choice");

    committeeSelects.forEach(select => {

        committees.forEach(name => {

            const option = document.createElement("option");

            option.value = name;
            option.textContent = name;

            select.appendChild(option);

        });

    });

    // THREE DIFFERENT COMMITTEE PREFERENCES

    function validateCommittees() {

        const selected = [...committeeSelects]
            .map(item => item.value)
            .filter(value => value !== "");

        const unique = new Set(selected);

        committeeSelects.forEach(select => {
            select.setCustomValidity("");
        });

        if (unique.size !== selected.length) {

            committeeSelects.forEach(select => {

                if (select.value) {
                    select.setCustomValidity(
                        "Please select different committees."
                    );
                }

            });

            return false;
        }

        return true;
    }

    committeeSelects.forEach(select => {
        select.addEventListener("change", validateCommittees);
    });

    // UNIVERSITY INFORMATION

    function updateUniversityFields() {

        const universityStudent =
            qualification.value === "University Student";

        universityFields.hidden = !universityStudent;

        universityFields.querySelectorAll("input").forEach(input => {

            input.required = universityStudent;

        });

    }

    qualification.addEventListener(
        "change",
        updateUniversityFields
    );

    updateUniversityFields();

    // CNIC FORMAT XXXXX-XXXXXXX-X

    const cnic = form.querySelector('[name="cnic"]');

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

    cnic.addEventListener("blur", function () {

        this.setCustomValidity(
            /^\d{5}-\d{7}-\d{1}$/.test(this.value)
                ? ""
                : "Enter a valid CNIC number."
        );

    });

    // PHONE VALIDATION

    const phone = form.querySelector('[name="phone"]');

    phone.addEventListener("input", function () {
        this.value = this.value.replace(/[^\d+]/g, "").slice(0, 15);
    });

    // FILE SIZE VALIDATION

    form.addEventListener("change", function (event) {

        if (event.target.type !== "file") return;

        const file = event.target.files[0];

        if (!file) return;

        const maxSize = 5 * 1024 * 1024;

        if (file.size > maxSize) {

            alert("File size must not exceed 5 MB.");

            event.target.value = "";

        }

    });

    // FORM SUBMISSION VALIDATION

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        message.textContent = "";

        if (!validateCommittees()) {

            alert("Please select three different committees.");

            return;

        }

        if (!form.reportValidity()) {
            return;
        }

        message.textContent =
            "Validation successful. Your application is ready for secure submission.";

        message.style.color = "#a71930";

        console.log("Volunteer form validation successful.");

    });

});
