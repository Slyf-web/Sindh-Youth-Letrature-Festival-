const SUPABASE_URL = "https://ixebadhefgraosxamure.supabase.co";

const SUPABASE_KEY =
  "sb_publishable_-VqtiLQQuMvcc3qzbsSWig_AT2yRmav";

const form = document.getElementById("networkForm");

if (form) {
  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const submitButton = form.querySelector(
      'button[type="submit"], input[type="submit"]'
    );

    const originalText = submitButton
      ? submitButton.textContent
      : "";

    const formData = new FormData(form);
    const application = {};

    formData.forEach((value, key) => {
      application[key] = value.trim();
    });

    const messageBox = document.getElementById("networkMessage");

    function showMessage(message, success = false) {
      if (messageBox) {
        messageBox.textContent = message;
        messageBox.style.display = "block";
        messageBox.style.color = success ? "green" : "red";
      } else {
        alert(message);
      }
    }

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Submitting...";
    }

    try {
      const response = await fetch(
        `${SUPABASE_URL}/functions/v1/network-submit`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "apikey": SUPABASE_KEY
          },
          body: JSON.stringify(application)
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || result.message || "Submission failed."
        );
      }

      showMessage(
        `Application submitted successfully! Your Application Code: ${result.application_code}`,
        true
      );

      form.reset();

    } catch (error) {
      console.error("Network submission error:", error);
      showMessage(error.message || "Something went wrong.");
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = originalText || "Submit Application";
      }
    }
  });
}
