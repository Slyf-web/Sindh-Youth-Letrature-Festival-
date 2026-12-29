/* ==========================================
   SYLF — SETTINGS LOADER
   Applies settings to all public pages
========================================== */

(async function loadSylfSettings() {
  try {
    const config = window.SYLF_CONFIG;
    if (!config || !window.supabase) return;

    const db = window.supabase.createClient(
      config.SUPABASE_URL,
      config.SUPABASE_ANON_KEY
    );

    const { data, error } = await db.from('site_settings').select('*');
    if (error || !data) return;

    const settings = {};
    data.forEach(s => { settings[s.setting_key] = s.setting_value; });

    /* === Registration Closed === */
    if (settings.registration_open === 'false') {
      if (location.pathname.includes('visitor-registration')) {
        const container = document.querySelector('.reg-container, .form-container');
        if (container) {
          container.innerHTML = `
            <div style="text-align:center;padding:60px 30px;">
              <div style="font-size:64px;color:#b8243c;margin-bottom:20px;">◆</div>
              <h2 style="font-family:'Times New Roman',serif;font-size:32px;color:#1a1a4e;text-transform:uppercase;margin-bottom:16px;">REGISTRATION CLOSED</h2>
              <p style="color:#6b6b7e;max-width:500px;margin:0 auto;line-height:1.8;">
                ${settings.registration_message || 'Registration is currently closed.'}
              </p>
              <a href="index.html" style="display:inline-block;margin-top:24px;padding:14px 26px;background:#b8243c;color:#fff;font-weight:700;text-transform:uppercase;border-radius:4px;">Back to Home</a>
            </div>
          `;
        }
      }
    }

    /* === Volunteer Closed === */
    if (settings.volunteer_open === 'false') {
      if (location.pathname.includes('volunteer-application')) {
        const container = document.querySelector('.form-container');
        if (container) {
          container.innerHTML = `
            <div style="text-align:center;padding:60px 30px;">
              <div style="font-size:64px;color:#b8243c;margin-bottom:20px;">◆</div>
              <h2 style="font-family:'Times New Roman',serif;font-size:32px;color:#1a1a4e;text-transform:uppercase;margin-bottom:16px;">APPLICATIONS CLOSED</h2>
              <p style="color:#6b6b7e;max-width:500px;margin:0 auto;line-height:1.8;">
                ${settings.volunteer_message || 'Volunteer applications are currently closed.'}
              </p>
              <a href="index.html" style="display:inline-block;margin-top:24px;padding:14px 26px;background:#b8243c;color:#fff;font-weight:700;text-transform:uppercase;border-radius:4px;">Back to Home</a>
            </div>
          `;
        }
      }
    }

    /* === Network Closed === */
    if (settings.network_open === 'false') {
      if (location.pathname.includes('join-network')) {
        const container = document.querySelector('.form-container');
        if (container) {
          container.innerHTML = `
            <div style="text-align:center;padding:60px 30px;">
              <div style="font-size:64px;color:#b8243c;margin-bottom:20px;">◆</div>
              <h2 style="font-family:'Times New Roman',serif;font-size:32px;color:#1a1a4e;text-transform:uppercase;margin-bottom:16px;">NETWORK CLOSED</h2>
              <p style="color:#6b6b7e;max-width:500px;margin:0 auto;line-height:1.8;">
                Network membership is currently closed.
              </p>
              <a href="index.html" style="display:inline-block;margin-top:24px;padding:14px 26px;background:#b8243c;color:#fff;font-weight:700;text-transform:uppercase;border-radius:4px;">Back to Home</a>
            </div>
          `;
        }
      }
    }

    /* === Update Contact Info (data-attributes) === */
    document.querySelectorAll('[data-contact-email]').forEach(el => {
      if (settings.contact_email) el.textContent = settings.contact_email;
    });
    document.querySelectorAll('[data-contact-phone]').forEach(el => {
      if (settings.contact_phone) el.textContent = settings.contact_phone;
    });
    document.querySelectorAll('[data-whatsapp]').forEach(el => {
      if (settings.contact_phone) {
        const phone = settings.contact_phone.replace(/[^0-9]/g, '');
        el.href = `https://wa.me/${phone}`;
      }
    });

  } catch (err) {
    console.error('SYLF Settings error:', err);
  }
})();
