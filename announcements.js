/* ==========================================
   SYLF — ANNOUNCEMENTS SYSTEM
   Top Banner Display
========================================== */

(async function loadSylfAnnouncements() {
  try {
    const config = window.SYLF_CONFIG;
    if (!config || !window.supabase) {
      console.log('SYLF Announcements: config or supabase not loaded');
      return;
    }

    const db = window.supabase.createClient(
      config.SUPABASE_URL,
      config.SUPABASE_ANON_KEY
    );

    /* === Check if announcement already dismissed === */
    const dismissed = localStorage.getItem('sylf_announcement_dismissed');
    if (dismissed === 'true') return;

    /* === Load active announcement === */
    const { data, error } = await db
      .from('announcements')
      .select('*')
      .eq('is_active', true)
      .eq('show_on_top', true)
      .order('created_at', { ascending: false })
      .limit(1);

    if (error || !data || data.length === 0) return;

    const ann = data[0];

    /* === Priority Colors === */
    const priorityStyles = {
      urgent: {
        bg: '#b8243c',
        text: '#faf3e8',
        badge: '#d4a04c',
        badgeText: '#1a1a4e',
        label: 'URGENT'
      },
      high: {
        bg: '#1a1a4e',
        text: '#faf3e8',
        badge: '#d4a04c',
        badgeText: '#1a1a4e',
        label: 'ANNOUNCEMENT'
      },
      normal: {
        bg: '#2a2a6e',
        text: '#faf3e8',
        badge: '#e8c176',
        badgeText: '#1a1a4e',
        label: 'UPDATE'
      }
    };

    const style = priorityStyles[ann.priority] || priorityStyles.normal;

    /* === Create Banner === */
    const banner = document.createElement('div');
    banner.id = 'sylfTopAnnouncement';
    banner.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 99999;
      background: ${style.bg};
      color: ${style.text};
      padding: 14px 20px;
      font-family: 'Times New Roman', serif;
      box-shadow: 0 4px 20px rgba(0,0,0,.25);
      border-bottom: 3px solid ${style.badge};
      animation: slideDown .5s ease;
    `;

    banner.innerHTML = `
      <style>
        @keyframes slideDown {
          from { transform: translateY(-100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @media (max-width: 768px) {
          #sylfTopAnnouncement {
            padding: 12px 16px !important;
          }
          #sylfTopAnnouncement .announcement-title {
            font-size: 15px !important;
          }
          #sylfTopAnnouncement .announcement-content {
            font-size: 12px !important;
          }
        }
      </style>

      <div style="
        max-width: 1240px;
        margin: 0 auto;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 20px;
        flex-wrap: wrap;
      ">
        <div style="flex: 1; min-width: 0;">
          <div style="
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 4px;
            flex-wrap: wrap;
          ">
            <span style="
              display: inline-block;
              padding: 3px 10px;
              background: ${style.badge};
              color: ${style.badgeText};
              font-size: 9px;
              font-weight: 800;
              letter-spacing: 2px;
              text-transform: uppercase;
              border-radius: 2px;
            ">◆ ${style.label}</span>
            <span class="announcement-title" style="
              font-size: 18px;
              font-weight: 800;
              color: ${style.text};
              letter-spacing: 1.5px;
              text-transform: uppercase;
            ">${ann.title}</span>
          </div>
          <div class="announcement-content" style="
            font-size: 14px;
            color: ${style.text};
            opacity: 0.92;
            line-height: 1.5;
          ">${ann.content}</div>
        </div>

        <button onclick="dismissAnnouncement()" style="
          background: rgba(255,255,255,.15);
          border: 1px solid rgba(255,255,255,.3);
          color: ${style.text};
          padding: 8px 14px;
          border-radius: 4px;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          text-transform: uppercase;
          letter-spacing: 1px;
          white-space: nowrap;
          font-family: 'Times New Roman', serif;
        ">× Dismiss</button>
      </div>
    `;

    document.body.appendChild(banner);

    /* === Adjust body padding === */
    document.body.style.paddingTop = '80px';

    /* === Dismiss Function === */
    window.dismissAnnouncement = function() {
      banner.style.animation = 'slideUp .3s ease forwards';
      setTimeout(() => {
        banner.remove();
        document.body.style.paddingTop = '0';
      }, 300);
      localStorage.setItem('sylf_announcement_dismissed', 'true');
    };

  } catch (err) {
    console.error('Announcement error:', err);
  }
})();
