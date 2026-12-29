/* ==========================================
   SYLF — SETTINGS LOADER
   Beautiful Closed/Open Messages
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

    /* ==========================================
       BEAUTIFUL CLOSED MESSAGE TEMPLATE
    ========================================== */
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
          <!-- Top Ajrak pattern strip -->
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

          <!-- Icon -->
          <div style="
            width: 110px;
            height: 110px;
            margin: 0 auto 30px;
            display: grid;
            place-items: center;
            background: linear-gradient(135deg, #1a1a4e 0%, #0e0e2c 100%);
            color: #d4a04c;
            border-radius: 50%;
            font-family: 'Playfair Display', serif;
            font-size: 52px;
            font-weight: 800;
            box-shadow: 0 15px 40px rgba(26,26,78,.35);
            position: relative;
            border: 3px solid #d4a04c;
          ">
            ${icon}
          </div>

          <!-- Label -->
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
            font-family: 'DM Sans', sans-serif;
          ">NOTICE</div>

          <!-- Title -->
          <h2 style="
            font-family: 'Playfair Display', serif;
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
            font-family: 'DM Sans', sans-serif;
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
              font-family: 'DM Sans', sans-serif;
              font-size: 13px;
              font-weight: 800;
              letter-spacing: 1px;
              text-transform: uppercase;
              border-radius: 4px;
              transition: .3s;
              box-shadow: 0 12px 30px rgba(184,36,60,.35);
            ">← Back to Home</a>

            <a href="contact.html" style="
              display: inline-flex;
              align-items: center;
              justify-content: center;
              gap: 8px;
              padding: 15px 30px;
              background: #ffffff;
              color: #1a1a4e;
              text-decoration: none;
              font-family: 'DM Sans', sans-serif;
              font-size: 13px;
              font-weight: 800;
              letter-spacing: 1px;
              text-transform: uppercase;
              border: 2px solid #1a1a4e;
              border-radius: 4px;
              transition: .3s;
            ">Contact Us →</a>
          </div>

          <!-- Footer note -->
          <div style="
            margin-top: 40px;
            padding-top: 24px;
            border-top: 1px solid rgba(26,26,78,.1);
            font-family: 'Playfair Display', serif;
            font-size: 13px;
            font-style: italic;
            color: #d4a04c;
            letter-spacing: 1px;
          ">Youth First, Literature Always</div>

          <!-- Bottom Ajrak pattern strip -->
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
       REGISTRATION CLOSED
    ========================================== */
    if (settings.registration_open === 'false') {
      if (location.pathname.includes('visitor-registration')) {
        const closedDiv = document.getElementById('registrationClosed');
        const formDiv = document.getElementById('registrationForm');

        if (closedDiv && formDiv) {
          formDiv.style.display = 'none';
          closedDiv.style.display = 'block';
          closedDiv.innerHTML = closedMessage(
            'REGISTRATION CLOSED',
            settings.registration_message || 'Audience registration is currently closed. Please check back soon or contact us for more information.',
            '◆'
          );
        } else {
          // Fallback — replace container
          const container = document.querySelector('.reg-container');
          if (container) {
            container.innerHTML = closedMessage(
              'REGISTRATION CLOSED',
              settings.registration_message || 'Audience registration is currently closed. Please check back soon.',
              '◆'
            );
          }
        }
      }
    }

    /* ==========================================
       VOLUNTEER CLOSED
    ========================================== */
    if (settings.volunteer_open === 'false') {
      if (location.pathname.includes('volunteer-application')) {
        const container = document.querySelector('.form-container');
        if (container) {
          container.innerHTML = closedMessage(
            'APPLICATIONS CLOSED',
            settings.volunteer_message || 'Volunteer applications are currently closed. Please check back soon or contact us for more information.',
            '✦'
          );
        }
      }
    }

    /* ==========================================
       NETWORK CLOSED
    ========================================== */
    if (settings.network_open === 'false') {
      if (location.pathname.includes('join-network')) {
        const container = document.querySelector('.form-container');
        if (container) {
          container.innerHTML = closedMessage(
            'NETWORK CLOSED',
            settings.network_message || 'Network membership is currently closed. Please check back soon or contact us for more information.',
            '◆'
          );
        }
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

    /* ==========================================
       ANNOUNCEMENTS BANNER
    ========================================== */
    try {
      const { data: anns } = await db
        .from('announcements')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false })
        .limit(1);

      if (anns && anns.length > 0) {
        const ann = anns[0];
        // Show only on homepage
        if (location.pathname === '/' || location.pathname.includes('index.html')) {
          const banner = document.createElement('div');
          banner.id = 'announcementBanner';
          banner.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            max-width: 420px;
            background: #ffffff;
            border: 1px solid rgba(26,26,78,.15);
            border-left: 5px solid ${ann.priority === 'urgent' ? '#b8243c' : ann.priority === 'high' ? '#d4a04c' : '#1a1a4e'};
            border-radius: 6px;
            padding: 20px 24px;
            box-shadow: 0 15px 45px rgba(26,26,78,.2);
            z-index: 9999;
            font-family: 'DM Sans', sans-serif;
          `;
          banner.innerHTML = `
            <button onclick="this.parentElement.remove()" style="
              position: absolute;
              top: 10px;
              right: 12px;
              background: none;
              border: none;
              font-size: 18px;
              color: #6b6b7e;
              cursor: pointer;
            ">×</button>
            <div style="
              font-size: 10px;
              font-weight: 800;
              letter-spacing: 2px;
              text-transform: uppercase;
              color: ${ann.priority === 'urgent' ? '#b8243c' : ann.priority === 'high' ? '#d4a04c' : '#1a1a4e'};
              margin-bottom: 6px;
            ">${ann.priority === 'urgent' ? '◆ URGENT' : ann.priority === 'high' ? '◆ ANNOUNCEMENT' : '◆ UPDATE'}</div>
            <div style="
              font-family: 'Playfair Display', serif;
              font-size: 17px;
              font-weight: 700;
              color: #1a1a4e;
              margin-bottom: 6px;
              line-height: 1.3;
            ">${ann.title}</div>
            <div style="
              font-size: 13px;
              color: #454555;
              line-height: 1.6;
            ">${ann.content}</div>
          `;
          document.body.appendChild(banner);

          // Auto dismiss after 10 seconds
          setTimeout(() => {
            const b = document.getElementById('announcementBanner');
            if (b) b.remove();
          }, 10000);
        }
      }
    } catch(e) {
      console.log('Announcements not loaded');
    }

  } catch (err) {
    console.error('SYLF Settings error:', err);
  }
})();
