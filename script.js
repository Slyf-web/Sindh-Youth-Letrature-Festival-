(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const config = window.SYLF_CONFIG || {};
  const supabaseReady = !!(config.SUPABASE_URL && config.SUPABASE_ANON_KEY && window.supabase);
  const db = supabaseReady ? window.supabase.createClient(config.SUPABASE_URL, config.SUPABASE_ANON_KEY) : null;
  $('#year').textContent = new Date().getFullYear();

  $('#menuToggle').addEventListener('click', () => $('#mainNav').classList.toggle('open'));
  $$('#mainNav a').forEach(a => a.addEventListener('click', () => $('#mainNav').classList.remove('open')));

  const translations = {
    en: {nav_home:'HOME',nav_about:'ABOUT',nav_festival:'FESTIVAL',nav_programmes:'PROGRAMMES',nav_gallery:'GALLERY',nav_volunteers:'VOLUNTEERS',nav_sponsors:'SPONSORS',nav_register:'REGISTER'},
    ur: {nav_home:'صفحہ اول',nav_about:'تعارف',nav_festival:'فیسٹیول',nav_programmes:'پروگرامز',nav_gallery:'تصاویر',nav_volunteers:'رضاکار',nav_sponsors:'شراکت دار',nav_register:'رجسٹریشن'},
    sd: {nav_home:'گهر',nav_about:'تعارف',nav_festival:'فيسٽيول',nav_programmes:'پروگرام',nav_gallery:'تصويرون',nav_volunteers:'رضاڪارن',nav_sponsors:'ڀائيوار',nav_register:'رجسٽريشن'}
  };
  $('#languageSelect').addEventListener('change', e => {
    const lang=e.target.value, rtl=lang!=='en';
    document.documentElement.lang=lang; document.body.classList.toggle('rtl',rtl);
    $$('[data-i18n]').forEach(el => el.textContent=translations[lang][el.dataset.i18n] || el.textContent);
  });

  let currentCategory='visitor';
  $$('.form-tab').forEach(btn=>btn.addEventListener('click',()=>{
    $$('.form-tab').forEach(b=>b.classList.remove('active'));btn.classList.add('active');
    currentCategory=btn.dataset.form;$('#category').value=currentCategory;
    $('#registrationForm').querySelector('button[type=submit]').textContent =
      currentCategory==='volunteer'?'APPLY AS VOLUNTEER ↗':currentCategory==='stall'?'SUBMIT STALL INTEREST ↗':'SUBMIT REGISTRATION ↗';
  }));
  $$('[data-set-form]').forEach(a=>a.addEventListener('click',()=>{
    const target=a.dataset.setForm;const btn=$(`[data-form="${target}"]`);if(btn)btn.click();
  }));

  function makeId(){return 'SYLF-'+new Date().getFullYear()+'-'+cryptoRandom();}
  function cryptoRandom(){const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0].toString(36).toUpperCase().slice(0,7);}
  async function submitRegistration(payload){
    if(db){
      const {data,error}=await db.from('registrations').insert(payload).select('registration_code').single();
      if(error) throw error; return data.registration_code;
    }
    // Demo mode: records stay only in this browser. Configure Supabase for shared/live registration.
    const records=JSON.parse(localStorage.getItem('sylf_demo_registrations')||'[]');
    records.push({...payload,registration_code:makeId(),created_at:new Date().toISOString()});
    localStorage.setItem('sylf_demo_registrations',JSON.stringify(records));
    return records[records.length-1].registration_code;
  }
  $('#registrationForm').addEventListener('submit',async e=>{
    e.preventDefault();const form=e.currentTarget,button=$('button[type=submit]',form),msg=$('#formMessage');
    button.disabled=true;button.textContent='SUBMITTING…';msg.textContent='';
    const fd=new FormData(form),payload={};
    for(const [k,v] of fd.entries()) payload[k]=String(v).trim();
    payload.category=currentCategory;
    payload.age=payload.age?Number(payload.age):null;
    try{
      const code=await submitRegistration(payload);
      $('#registrationCode').textContent=code;$('#qrcode').innerHTML='';
      const qrData=JSON.stringify({festival:'SYLF',registration_code:code});
      if(window.QRCode) new QRCode($('#qrcode'),{text:qrData,width:180,height:180});
      $('#qrResult').hidden=false;msg.textContent=supabaseReady?'Registration saved successfully.':'Demo registration saved on this device only. Connect Supabase for real online registration.';
      $('#qrResult').scrollIntoView({behavior:'smooth',block:'center'});form.reset();
    }catch(err){msg.textContent='Registration could not be saved. Please check your connection or contact the team.';console.error(err);}
    finally{button.disabled=false;button.textContent='SUBMIT REGISTRATION ↗';}
  });
  $('#newsletterForm').addEventListener('submit',e=>{
    e.preventDefault();$('#newsletterMessage').textContent='Thank you. Newsletter subscription will be enabled when the database is connected.';e.currentTarget.reset();
  });
})();
