/* ============================================================
   SYLF — SETTINGS LOADER
   Agar #registrationClosed na ho to form ko hi replace karta hai
============================================================ */

(function() {
  const pages = ['visitor-registration', 'volunteer-application', 'join-network'];
  const isFormPage = pages.some(p => location.pathname.includes(p));
  if (!isFormPage) return;

  const hide = () => {
    const f = document.getElementById('registrationForm');
    if (f) f.style.display = 'none';
  };

  hide();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hide);
  }
  setTimeout(hide, 100);
  setTimeout(hide, 400);
})();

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

    const isRegPage = location.pathname.includes('visitor-registration');
    const isVolPage = location.pathname.includes('volunteer-application');
    const isNetPage = location.pathname.includes('join-network');

    function closedMessage(title, message, icon = '◆') {
      return `
        <div style="
          max-width: 720px;
          margin: 0 auto;
          background: #ffffff;
          border: 1px solid rgba(26,26,78,.12);
          border-top: 6px solid #b8243c;
          border-bottom: 6px solid #b8243c;
          border-radius: 8px;
          padding: 60px 40px;
          text-align: center;
          box-shadow: 0 25px 60px rgba(26,26,78,.12);
          position: relative;
          overflow: hidden;
        ">
          <div style="
            position: absolute; top: 0; left: 0; right: 0; height: 6px;
            background: linear-gradient(90deg,
              #b8243c 0%, #b8243c 20%, #d4a04c 20%, #d4a04c 40%,
              #1a1a4e 40%, #1a1a4e 60%, #d4a04c 60%, #d4a04c 80%,
              #b8243c 80%, #b8243c 100%);
          "></div>

          <div style="
            width: 110px; height: 110px; margin: 0 auto 30px;
            display: grid; place-items: center;
            background: linear-gradient(135deg, #1a1a4e 0%, #0e0e2c 100%);
            color: #d4a04c; border-radius: 50%;
            font-family: 'Times New Roman', serif;
            font-size: 52px; font-weight: 800;
            box-shadow: 0 15px 40px rgba(26,26,78,.35);
            border: 3px solid #d4a04c;
          ">${icon}</div>

          <div style="
            display: inline-block; padding: 8px 20px;
            background: rgba(184,36,60,.1);
            border: 1px solid rgba(184,36,60,.3);
            border-radius: 30px;
            font-size: 11px; font-weight: 800;
            letter-spacing: 3px; text-transform: uppercase;
            color: #b8243c; margin-bottom: 20px;
            font-family: 'Times New Roman', serif;
          ">NOTICE</div>

          <h2 style="
            font-family: 'Times New Roman', serif;
            font-size: 36px; font-weight: 800;
            color: #1a1a4e; text-transform: uppercase;
            letter-spacing: 2px; line-height: 1.2;
            margin-bottom: 20px;
          ">${title}</h2>

          <div style="width: 80px; height: 3px; background: #d4a04c; margin: 0 auto 24px;"></div>

          <p style="
            font-family: 'Times New Roman', serif;
            font-size: 16px; line-height: 1.9;
            color: #454555; max-width: 540px;
            margin: 0 auto 32px;
          ">${message}</p>

          <div style="display: flex; gap: 14px; justify-content: center; flex-wrap: wrap;">
            <a href="index.html" style="
              display: inline-flex; align-items: center; justify-content: center;
              gap: 8px; padding: 15px 30px;
              background: #b8243c; color: #faf3e8;
              text-decoration: none;
              font-family: 'Times New Roman', serif;
              font-size: 13px; font-weight: 800;
              letter-spacing: 1px; text-transform: uppercase;
              border-radius: 4px; box-shadow: 0 12px 30px rgba(184,36,60,.35);
            ">← BACK TO HOME</a>

            <a href="contact.html" style="
              display: inline-flex; align-items: center; justify-content: center;
              gap: 8px; padding: 15px 30px;
              background: #ffffff; color: #1a1a4e;
              text-decoration: none;
              font-family: 'Times New Roman', serif;
              font-size: 13px; font-weight: 800;
              letter-spacing: 1px; text-transform: uppercase;
              border: 2px solid #1a1a4e; border-radius: 4px;
            ">CONTACT US →</a>
          </div>

          <div style="
            margin-top: 40px; padding-top: 24px;
            border-top: 1px solid rgba(26,26,78,.1);
            font-family: 'Times New Roman', serif;
            font-size: 13px; font-style: italic;
            color: #d4a04c; letter-spacing: 1px;
          ">Youth First, Literature Always</div>

          <div style="
            position: absolute; bottom: 0; left: 0; right: 0; height: 6px;
            background: linear-gradient(90deg,
              #b8243c 0%, #b8243c 20%, #d4a04c 20%, #d4a04c 40%,
              #1a1a4e 40%, #1a1a4e 60%, #d4a04c 60%, #d4a04c 80%,
              #b8243c 80%, #b8243c 100%);
          "></div>
        </div>
      `;
    }

    /* === Helper: Show closed message === */
    function showClosed(formDiv, closedDiv, title, message, icon) {
      if (closedDiv) {
        closedDiv.style.display = 'block';
        closedDiv.innerHTML = closedMessage(title, message, icon);
        if (formDiv) formDiv.style.display = 'none';
      } else if (formDiv) {
        // Fallback: form div ke andar hi closed message daal do
        formDiv.innerHTML = closedMessage(title, message, icon);
        formDiv.style.display = 'block';
      }
    }

    /* === REGISTRATION === */
    if (isRegPage) {
      const closedDiv = document.getElementById('registrationClosed');
      const formDiv = document.getElementById('registrationForm');

      if (settings.registration_open === 'false') {
        showClosed(
          formDiv, closedDiv,
          'REGISTRATION CLOSED',
          settings.registration_message || 'Audience registration is currently closed. Please check back soon.',
          '◆'
        );
      } else {
        if (closedDiv) closedDiv.style.display = 'none';
        if (formDiv) formDiv.style.display = 'block';
      }
    }

    /* === VOLUNTEER === */
    if (isVolPage) {
      const closedDiv = document.getElementById('registrationClosed');
      const formDiv = document.getElementById('registrationForm');

      if (settings.volunteer_open === 'false') {
        showClosed(
          formDiv, closedDiv,
          'APPLICATIONS CLOSED',
          settings.volunteer_message || 'Volunteer applications are currently closed. Please check back soon.',
          '✦'
        );
      } else {
        if (closedDiv) closedDiv.style.display = 'none';
        if (formDiv) formDiv.style.display = 'block';
      }
    }

    /* === NETWORK === */
    if (isNetPage) {
      const closedDiv = document.getElementById('registrationClosed');
      const formDiv = document.getElementById('registrationForm');

      if (settings.network_open === 'false') {
        showClosed(
          formDiv, closedDiv,
          'NETWORK CLOSED',
          settings.network_message || 'Network membership is currently closed. Please check back soon.',
          '◆'
        );
      } else {
        if (closedDiv) closedDiv.style.display = 'none';
        if (formDiv) formDiv.style.display = 'block';
      }
    }

    /* === CONTACT INFO === */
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

    /* === FESTIVAL INFO === */
    document.querySelectorAll('[data-festival-name]').forEach(el => {
      if (settings.festival_name) el.textContent = settings.festival_name;
    });
    document.querySelectorAll('[data-festival-dates]').forEach(el => {
      if (settings.festival_dates) el.textContent = settings.festival_dates;
    });
    document.querySelectorAll('[data-festival-venue]').forEach(el => {
      if (settings.festival_venue) el.textContent = settings.festival_venue;
    });

  } catch (err) {
    console.error('SYLF Settings error:', err);
  }
})();
