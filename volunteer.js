/* ==========================================
   SYLF — VOLUNTEER REGISTRATION SYSTEM
   Professional Success Message
========================================== */

document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("volunteerForm");
  const message = document.getElementById("formMessage");

  if (!form) return;

  const SUPABASE_URL = "https://ixebadhefgraosxamure.supabase.co";
  const SUPABASE_KEY = "sb_publishable_-VqtiLQQuMvcc3qzbsSWig_AT2yRmav";
  const FUNCTION_URL = `${SUPABASE_URL}/functions/v1/volunteer-submit`;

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

  /* === Phone auto-format === */
  const phone = form.querySelector('[name="phone"]');
  if (phone) {
    phone.addEventListener("input", function () {
      this.value = this.value.replace(/\D/g, "").slice(0, 11);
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
    message.style.display = "block";
  }

  /* === SUCCESS SCREEN (Professional) === */
  function showSuccessScreen(userName, appId) {
    const container = form.closest(".form-container");

    const html = `
      <div style="
        text-align: center;
        padding: 50px 20px;
        animation: fadeIn 0.6s ease;
      ">
        <div style="
          width: 100px;
          height: 100px;
          margin: 0 auto 28px;
          display: grid;
          place-items: center;
          background: #176b35;
          color: #fff;
          border-radius: 50%;
          font-size: 56px;
          font-family: 'Times New Roman', serif;
          font-weight: 800;
          box-shadow: 0 15px 40px rgba(23, 107, 53, 0.3);
        ">✓</div>

        <h2 style="
          font-family: 'Times New Roman', serif;
          font-size: 32px;
          font-weight: 800;
          color: #1a1a4e;
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-bottom: 14px;
        ">APPLICATION RECEIVED!</h2>

        <p style="
          font-family: 'Times New Roman', serif;
          font-size: 20px;
          color: #b8243c;
          font-weight: 700;
          margin-bottom: 24px;
        ">Thank you, ${userName}!</p>

        <p style="
          max-width: 620px;
          margin: 0 auto 20px;
          font-size: 15.5px;
          color: #454555;
          line-height: 1.9;
        ">
          Thank you for your interest in joining the Sindh Youth Literature Festival Volunteer Programme. Your application has been submitted successfully.
        </p>

        <p style="
          max-width: 620px;
          margin: 0 auto 20px;
          font-size: 15.5px;
          color: #454555;
          line-height: 1.9;
        ">
          Our team will carefully review your submission. You will receive an email regarding the status of your application after the review process is complete.
        </p>

        ${appId ? `
        <div style="
          display: inline-block;
          padding: 16px 28px;
          background: #faf3e8;
          border: 2px dashed #d4a04c;
          border-radius: 6px;
          margin: 20px 0 28px;
        ">
          <div style="
            font-size: 11px;
            letter-spacing: 2px;
            text-transform: uppercase;
            color: #b8243c;
            font-weight: 800;
            margin-bottom: 6px;
          ">APPLICATION ID</div>
          <div style="
            font-family: 'Times New Roman', serif;
            font-size: 22px;
            font-weight: 800;
            color: #1a1a4e;
            letter-spacing: 2px;
          ">#${appId}</div>
        </div>
        ` : ''}

        <div style="
          max-width: 600px;
          margin: 20px auto 30px;
          padding: 24px;
          background: #fff;
          border: 1px solid rgba(26,26,78,.12);
          border-left: 4px solid #d4a04c;
          border-radius: 4px;
          text-align: left;
        ">
          <div style="
            font-family: 'Times New Roman', serif;
            font-size: 15px;
            font-weight: 700;
            color: #1a1a4e;
            text-transform: uppercase;
            letter-spacing: 1.5px;
            margin-bottom: 16px;
          ">What Happens Next?</div>

          <div style="font-size: 14px; color: #454555; line-height: 1.75;">
            <div style="margin-bottom: 10px;"><strong style="color:#b8243c;">Step 1:</strong> Application review by the SYLF team</div>
            <div style="margin-bottom: 10px;"><strong style="color:#b8243c;">Step 2:</strong> Email notification regarding selection</div>
            <div><strong style="color:#b8243c;">Step 3:</strong> Orientation &amp; training for selected volunteers</div>
          </div>
        </div>

        <div style="
          display: flex;
          gap: 14px;
          justify-content: center;
          flex-wrap: wrap;
          margin-top: 30px;
        ">
          <a href="https://wa.me/923243572874" target="_blank" rel="noopener" style="
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 14px 28px;
            background: #25D366;
            color: #fff;
            text-decoration: none;
            font-weight: 700;
            font-size: 13px;
            text-transform: uppercase;
            letter-spacing: 1px;
            border-radius: 4px;
          ">WhatsApp Us →</a>

          <a href="index.html" style="
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 14px 28px;
            background: #b8243c;
            color: #fff;
            text-decoration: none;
            font-weight: 700;
            font-size: 13px;
            text-transform: uppercase;
            letter-spacing: 1px;
            border-radius: 4px;
          ">Back to Home →</a>
        </div>
      </div>

      <style>
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      </style>
    `;

    container.innerHTML = html;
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
    const phoneValue = phone.value;
    if (!/^03\d{9}$/.test(phoneValue)) {
      showMessage("Please enter a valid Pakistani mobile number (03xxxxxxxxx).");
      return;
    }

    /* === University fields check === */
    const qualification = form.querySelector('[name="qualification"]');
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
      const userName = formData.get('full_name') || 'Volunteer';

      const response = await fetch(FUNCTION_URL, {
        method: "POST",
        headers: { "apikey": SUPABASE_KEY },
        body: formData
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Submission failed.");
      }

      /* === Show Professional Success Screen === */
      showSuccessScreen(userName, result.application_id);

    } catch (error) {
      console.error("SYLF Volunteer Error:", error);
      showMessage(error.message || "Something went wrong. Please try again.");
      submitButton.disabled = false;
      submitButton.textContent = "Submit Application →";
    }
  });

});
