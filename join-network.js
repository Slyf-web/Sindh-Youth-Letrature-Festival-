/* ==========================================
   SYLF — NETWORK SUBMISSION
========================================== */

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("networkForm");
  if (!form) return;

  const SUPABASE_URL = "https://ixebadhefgraosxamure.supabase.co";
  const SUPABASE_KEY = "sb_publishable_-VqtiLQQuMvcc3qzbsSWig_AT2yRmav";
  const FUNCTION_URL = `${SUPABASE_URL}/functions/v1/network-submit`;
  const msgBox = document.getElementById("networkMessage");

  form.addEventListener("submit", async function(e) {
    e.preventDefault();
    const btn = document.getElementById("submitBtn");
    const originalText = btn.textContent;
    btn.disabled = true;
    btn.textContent = "SUBMITTING...";

    const formData = new FormData(form);
    const payload = {};
    formData.forEach((v, k) => payload[k] = v.trim());

    try {
      const res = await fetch(FUNCTION_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", "apikey": SUPABASE_KEY },
        body: JSON.stringify(payload)
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error || result.message || "Submission failed.");
      msgBox.style.display = "block";
      msgBox.style.background = "#e8f5e9";
      msgBox.style.color = "#176b35";
      msgBox.textContent = `Application submitted successfully! Your Application Code: ${result.application_code}`;
      form.reset();
    } catch (err) {
      msgBox.style.display = "block";
      msgBox.style.background = "#ffe8e8";
      msgBox.style.color = "#a40000";
      msgBox.textContent = err.message || "Something went wrong.";
    } finally {
      btn.disabled = false;
      btn.textContent = originalText;
    }
  });
});
