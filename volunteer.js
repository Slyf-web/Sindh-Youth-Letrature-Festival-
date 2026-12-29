/* ==========================================
   SYLF — VOLUNTEER REGISTRATION SYSTEM
   Supabase Integration (with new fields)
========================================== */

document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("volunteerForm");
  const message = document.getElementById("formMessage");

  if (!form) return;

  const SUPABASE_URL = "https://ixebadhefgraosxamure.supabase.co";
  const SUPABASE_KEY = "sb_publishable_-VqtiLQQuMvcc3qzbsSWig_AT2yRmav";
  const FUNCTION_URL = `${SUPABASE_URL}/functions/v1/volunteer-submit`;

  const qualification = document.getElementById("qualification");
  const universityFields = document.getElementById("universityFields");

  /* === CNIC auto-format === */
  const cnic = form.querySelector('[name="cnic"]');
  if (cnic) {
    cnic.addEventListener("input", function () {
      let value = this.value.replace(/\D/g, "").slice(0, 13);
      if (value.length > 5) value = value.slice(0, 5) + "-" + value.slice(5);
      if (value.length > 13) value = value.slice(0, 13) + "-" + value.slice(13);
      this.value = value;
    });
  }

  /* === Message helper === */
  function showMessage(text, success = false) {
    if (!message) { alert(text); return; }
    message.textContent = text;
    message.style.color = success ? "#176b35" : "#a40000";
    message.style.padding = "14px 18px";
    message.style.background = success ? "#e8f5e9" : "#ffe8e8";
    message.style.borderRadius = "4px";
  }

  /* === Form submit === */
  form.addEventListener("submit", async function(event) {

    event.preventDefault();

    if (!form.reportValidity()) return;

    /* === Committee choices === */
    const first  = form.querySelector('[name="first_choice"]')?.value || "";
    const second = form.querySelector('[name="second_choice"]')?.value || "";
    const third  = form.querySelector('[name="third_choice"]')?.value || "";

    if (new Set([first, second, third]).size !== 3) {
      showMessage("Please select three different committees.");
      return;
    }

    /* === Consent === */
    const consent = form.querySelector('[name="consent"]');
    if (!consent.checked) {
      showMessage("Please accept the declaration.");
      return;
    }

    /* === CNIC check === */
    const cnicValue = cnic.value;
    if (!/^\d{5}-\d{7}-\d{1}$/.test(cnicValue)) {
      showMessage("Please enter a valid CNIC number (xxxxx-xxxxxxx-x).");
      return;
    }

    /* === Phone check === */
    const phone = form.querySelector('[name="phone"]').value;
    if (!/^03\d{9}$/.test(phone)) {
      showMessage("Please enter a valid Pakistani mobile number (03xxxxxxxxx).");
      return;
    }

    /* === University fields check === */
    const isUniversity = qualification?.value === "University Student";
    if (isUniversity) {
      const universityCard = form.querySelector('[name="university_card"]');
      if (!universityCard?.files?.length) {
        showMessage("Please upload your University ID Card.");
        return;
      }
    }

    /* === File validation === */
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

    /* === Submit === */
    const submitButton = form.querySelector('button[type="submit"]');

    try {
      submitButton.disabled = true;
      submitButton.textContent = "Submitting...";

      showMessage("Your application is being submitted...", true);

      const formData = new FormData(form);

      /* ✅ Only apikey header (no Authorization) */
      const response = await fetch(FUNCTION_URL, {
        method: "POST",
        headers: {
          "apikey": SUPABASE_KEY
        },
        body: formData
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Submission failed.");
      }

      showMessage(
        "Congratulations! Your Volunteer Application has been submitted successfully.",
        true
      );

      form.reset();

      /* Reset custom dropdowns */
      document.querySelectorAll('.custom-select').forEach(select => {
        select.dataset.value = "";
        select.classList.remove('open');
        const trigger = select.querySelector('.custom-select-trigger');
        const span = trigger?.querySelector('span');
        if (span) {
          span.textContent = select.dataset.placeholder || "Select";
          span.classList.add('placeholder');
          span.classList.remove('selected');
        }
        select.querySelectorAll('.custom-select-option').forEach(o => o.classList.remove('selected'));
        const hidden = select.querySelector('input[type="hidden"]');
        if (hidden) hidden.value = "";
      });

      /* Hide university fields */
      if (universityFields) universityFields.hidden = true;

    } catch (error) {
      console.error("SYLF Volunteer Error:", error);
      showMessage(error.message || "Something went wrong. Please try again.");
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "Submit Application →";
    }
  });

});
