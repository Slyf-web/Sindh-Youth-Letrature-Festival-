/* ============================================================
   SYLF — SETTINGS LOADER
   Complete: Registration + Volunteer + Network
   Form replaced with beautiful closed message
============================================================ */

(async function loadSylfSettings() {
  try {
    const config = window.SYLF_CONFIG;
    if (!config || !window.supabase) {
      console.log('SYLF Settings: config not loaded');
      return;
    }

    const db = window.supabase.createClient(
      config.SUPABASE_URL,
      config.SUPABASE_ANON_KEY
    );

    /* === PAGE DETECTION === */
    const isRegPage = location.pathname.includes('visitor-registration');
    const isVolPage = location.pathname.includes('volunteer-application');
    const isNetPage = location.pathname.includes('join-network');
    const isFormPage = isRegPage || isVolPage || isNetPage;

    /* === IMMEDIATELY HIDE FORMS (before Supabase loads) === */
    if (isFormPage) {
      const hideAll = () => {
        document.querySelectorAll('#registrationForm, .form-container, .reg-container')
          .forEach(el => { el.style.display = 'none'; });
      };
      hideAll();
      document.addEventListener('DOMContentLoaded', hideAll);
      setTimeout(hideAll, 50);
      setTimeout(hideAll, 200);
      setTimeout(hideAll, 500);
      setTimeout(hideAll, 1000);
    }

    /* === LOAD SETTINGS === */
    const { data, error } = await db.from('site_settings').select('*');
    if (error || !data) {
      console.log('SYLF Settings: unable to load');
      return;
    }

    const settings = {};
    data.forEach(s => { settings[s.setting_key] = s.setting_value; });

    /* ==========================================
       AJRAK THEME CLOSED MESSAGE
    ========================================== */
    function closedHTML(title, message, icon) {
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
          <!-- Top Ajrak strip -->
          <div style="
            position: absolute;
            top: 0; left: 0; right: 0;
            height: 6px;
            background: linear-gradient(90deg,
              #b8243c 0%, #b8243c 20%,
              #d4a04c 20%, #d4a04c 40%,
              #1a1a4e 40%, #1a1a4e 60%,
              #d4a04c 60%, #d4a04c 80%,
              #b8243c 80%, #b8243c 100%);
          "></div>

          <!-- Icon circle -->
          <div style="
            width: 110px;
            height: 110px;
            margin: 0 auto 30px;
            display: grid;
            place-items: center;
            background: linear-gradient(135deg, #1a1a4e 0%, #0e0e2c 100%);
            color: #d4a04c;
            border-radius: 50%;
            font-family: 'Times New Roman', serif;
            font-size: 52px;
            font-weight: 800;
            box-shadow: 0 15px 40px rgba(26,26,78,.35);
            border: 3px solid #d4a04c;
          ">${icon}</div>

          <!-- Notice badge -->
          <div style="
            display: inline-block;
            padding: 8px 20px;
            background: rgba(184,36,60,.1);
            border: 1px solid rgba(184,36,60,.3);
            border-radius: 30px;
            font-size: 11px;
            font-weight: 800;
            letter-spacing: 3px;
            text-transform: uppercase;
            color: #b8243c;
            margin-bottom: 20px;
            font-family: 'Times New Roman', serif;
          ">NOTICE</div>

          <!-- Title -->
          <h2 style="
            font-family: 'Times New Roman', serif;
            font-size: 36px;
            font-weight: 800;
            color: #1a1a4e;
            text-transform: uppercase;
            letter-spacing: 2px;
            line-height: 1.2;
            margin-bottom: 20px;
          ">${title}</h2>

          <!-- Divider -->
          <div style="
            width: 80px;
            height: 3px;
            background: #d4a04c;
            margin: 0 auto 24px;
          "></div>

          <!-- Message -->
          <p style="
            font-family: 'Times New Roman', serif;
            font-size: 16px;
            line-height: 1.9;
            color: #454555;
            max-width: 540px;
            margin: 0 auto 32px;
          ">${message}</p>

          <!-- Buttons -->
          <div style="
            display: flex;
            gap: 14px;
            justify-content: center;
            flex-wrap: wrap;
          ">
            <a href="index.html" style="
              display: inline-flex;
              align-items: center;
              justify-content: center;
              gap: 8px;
              padding: 15px 30px;
              background: #b8243c;
              color: #faf3e8;
              text-decoration: none;
              font-family: 'Times New Roman', serif;
              font-size: 13px;
              font-weight: 800;
              letter-spacing: 1px;
              text-transform: uppercase;
              border-radius: 4px;
              box-shadow: 0 12px 30px rgba(184,36,60,.35);
            ">← BACK TO HOME</a>

            <a href="contact.html" style="
              display: inline-flex;
              align-items: center;
              justify-content: center;
              gap: 8px;
              padding: 15px 30px;
              background: #ffffff;
              color: #1a1a4e;
              text-decoration: none;
              font-family: 'Times New Roman', serif;
              font-size: 13px;
              font-weight: 800;
              letter-spacing: 1px;
              text-transform: uppercase;
              border: 2px solid #1a1a4e;
              border-radius: 4px;
            ">CONTACT US →</a>
          </div>

          <!-- Footer note -->
          <div style="
            margin-top: 40px;
            padding-top: 24px;
            border-top: 1px solid rgba(26,26,78,.1);
            font-family: 'Times New Roman', serif;
            font-size: 13px;
            font-style: italic;
            color: #d4a04c;
            letter-spacing: 1px;
          ">Youth First, Literature Always</div>

          <!-- Bottom Ajrak strip -->
          <div style="
            position: absolute;
            bottom: 0; left: 0; right: 0;
            height: 6px;
            background: linear-gradient(90deg,
              #b8243c 0%, #b8243c 20%,
              #d4a04c 20%, #d4a04c 40%,
              #1a1a4e 40%, #1a1a4e 60%,
              #d4a04c 60%, #d4a04c 80%,
              #b8243c 80%, #b8243c 100%);
          "></div>
        </div>
      `;
    }

    /* ==========================================
       INSERT CLOSED MESSAGE (replaces form)
    ========================================== */
    function insertClosed(title, message, icon) {
      // Remove old closed div
      const oldClosed = document.getElementById('registrationClosed');
      if (oldClosed) oldClosed.remove();

      // Find form container
      const formDiv = document.getElementById('registrationForm');
      const formContainer = formDiv?.closest('.form-container') ||
                            formDiv?.closest('.reg-container') ||
                            formDiv;

      // Create new closed div
      const closed = document.createElement('div');
      closed.id = 'registrationClosed';
      closed.innerHTML = closedHTML(title, message, icon);

      // Replace form container
      if (formContainer && formContainer.parentNode) {
        formContainer.parentNode.insertBefore(closed, formContainer);
        formContainer.style.display = 'none';
        formContainer.remove();
      }
    }

    /* ==========================================
       SHOW FORM (if open)
    ========================================== */
    function showForm() {
      document.querySelectorAll('#registrationForm, .form-container, .reg-container')
        .forEach(el => { el.style.display = 'block'; });
      const closed = document.getElementById('registrationClosed');
      if (closed) closed.remove();
    }

    /* === REGISTRATION PAGE === */
    if (isRegPage) {
      if (settings.registration_open === 'false') {
        insertClosed(
          'REGISTRATION CLOSED',
          settings.registration_message || 'Audience registration is currently closed. Please check back soon or contact us for more information.',
          '◆'
        );
      } else {
        showForm();
      }
    }

    /* === VOLUNTEER PAGE === */
    if (isVolPage) {
      if (settings.volunteer_open === 'false') {
        insertClosed(
          'APPLICATIONS CLOSED',
          settings.volunteer_message || 'Volunteer applications are currently closed. Please check back soon or contact us for more information.',
          '✦'
        );
      } else {
        showForm();
      }
    }

    /* === NETWORK PAGE === */
    if (isNetPage) {
      if (settings.network_open === 'false') {
        insertClosed(
          'NETWORK CLOSED',
          settings.network_message || 'Network membership is currently closed. Please check back soon or contact us for more information.',
          '◆'
        );
      } else {
        showForm();
      }
    }

    /* ==========================================
       UPDATE CONTACT INFO
    ========================================== */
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

    /* ==========================================
       UPDATE FESTIVAL INFO
    ========================================== */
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
