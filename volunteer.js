/* ==========================================
   SYLF — VOLUNTEER REGISTRATION SYSTEM
========================================== */

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("volunteerForm");
  const message = document.getElementById("formMessage");
  if (!form) return;

  const SUPABASE_URL = "https://ixebadhefgraosxamure.supabase.co";
  const SUPABASE_KEY = "sb_publishable_-VqtiLQQuMvcc3qzbsSWig_AT2yRmav";
  const FUNCTION_URL = `${SUPABASE_URL}/functions/v1/volunteer-submit`;

  const cnic = form.querySelector('[name="cnic"]');
  if (cnic) cnic.addEventListener("input", function () {
    let v = this.value.replace(/\D/g, "").slice(0, 13);
    if (v.length > 5) v = v.slice(0, 5) + "-" + v.slice(5);
    if (v.length > 13) v = v.slice(0, 13) + "-" + v.slice(13);
    this.value = v;
  });

  const phone = form.querySelector('[name="phone"]');
  if (phone) phone.addEventListener("input", function () {
    this.value = this.value.replace(/\D/g, "").slice(0, 11);
  });

  function showMessage(text, success = false) {
    if (!message) { alert(text); return; }
    message.textContent = text;
    message.style.color = success ? "#176b35" : "#a40000";
    message.style.padding = "14px 18px";
    message.style.background = success ? "#e8f5e9" : "#ffe8e8";
    message.style.borderRadius = "4px";
    message.style.display = "block";
  }

  function showSuccessScreen(userName, appId) {
    const container = form.closest(".form-container");
    const html = `
      <div style="text-align:center;padding:50px 20px;animation:fadeIn 0.6s ease;">
        <div style="width:100px;height:100px;margin:0 auto 28px;display:grid;place-items:center;background:#176b35;color:#fff;border-radius:50%;font-size:56px;font-family:'Times New Roman',serif;font-weight:800;box-shadow:0 15px 40px rgba(23,107,53,0.3);">✓</div>
        <h2 style="font-family:'Times New Roman',serif;font-size:32px;font-weight:800;color:#1a1a4e;text-transform:uppercase;letter-spacing:2px;margin-bottom:14px;">APPLICATION RECEIVED!</h2>
        <p style="font-family:'Times New Roman',serif;font-size:20px;color:#b8243c;font-weight:700;margin-bottom:24px;">Thank you, ${userName}!</p>
        <p style="max-width:620px;margin:0 auto 20px;font-size:15.5px;color:#454555;line-height:1.9;">Thank you for your interest in joining the Sindh Youth Literature Festival Volunteer Programme. Your application has been submitted successfully.</p>
        <p style="max-width:620px;margin:0 auto 20px;font-size:15.5px;color:#454555;line-height:1.9;">Our team will carefully review your submission. You will receive an email regarding the status of your application after the review process is complete.</p>
        ${appId ? `<div style="display:inline-block;padding:16px 28px;background:#faf3e8;border:2px dashed #d4a04c;border-radius:6px;margin:20px 0 28px;"><div style="font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#b8243c;font-weight:800;margin-bottom:6px;">APPLICATION ID</div><div style="font-family:'Times New Roman',serif;font-size:22px;font-weight:800;color:#1a1a4e;letter-spacing:2px;">#${appId}</div></div>` : ''}
        <div style="max-width:600px;margin:20px auto 30px;padding:24px;background:#fff;border:1px solid rgba(26,26,78,.12);border-left:4px solid #d4a04c;border-radius:4px;text-align:left;">
          <div style="font-family:'Times New Roman',serif;font-size:15px;font-weight:700;color:#1a1a4e;text-transform:uppercase;letter-spacing:1.5px;margin-bottom:16px;">What Happens Next?</div>
          <div style="font-size:14px;color:#454555;line-height:1.75;">
            <div style="margin-bottom:10px;"><strong style="color:#b8243c;">Step 1:</strong> Application review by the SYLF team</div>
            <div style="margin-bottom:10px;"><strong style="color:#b8243c;">Step 2:</strong> Email notification regarding selection</div>
            <div><strong style="color:#b8243c;">Step 3:</strong> Orientation & training for selected volunteers</div>
          </div>
        </div>
        <div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap;margin-top:30px;">
          <a href="https://wa.me/923243572874" target="_blank" rel="noopener" style="display:
