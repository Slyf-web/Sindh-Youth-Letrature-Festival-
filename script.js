const config = window.SYLF_CONFIG;

const db = window.supabase.createClient(
  config.SUPABASE_URL,
  config.SUPABASE_ANON_KEY
);

document.getElementById('year').textContent =
  new Date().getFullYear();

document.getElementById('registrationForm')
.addEventListener('submit', async function(e) {

  e.preventDefault();

  const form = e.currentTarget;
  const button = form.querySelector('[type="submit"]');
  const message = document.getElementById('formMessage');

  button.disabled = true;
  message.textContent = 'Submitting registration...';

  const fd = new FormData(form);

  const data = {
    p_category: fd.get('category'),
    p_full_name: fd.get('full_name'),
    p_father_name: fd.get('father_name') || null,
    p_phone: fd.get('phone'),
    p_email: fd.get('email') || null,
    p_city: fd.get('city'),
    p_age: fd.get('age') ? Number(fd.get('age')) : null,
    p_institution: fd.get('institution') || null,
    p_message: fd.get('message') || null
  };

  try {

    const { data: code, error } = await db.rpc(
      'submit_registration',
      data
    );

    if (error) throw error;

    document.getElementById('registrationCode')
      .textContent = code;

    document.getElementById('qrcode').innerHTML = '';

    new QRCode(
      document.getElementById('qrcode'),
      {
        text: JSON.stringify({
          festival: 'SYLF',
          registration_code: code
        }),
        width: 200,
        height: 200
      }
    );

    document.getElementById('qrResult').hidden = false;

    message.textContent =
      'Registration successfully saved!';

    document.getElementById('qrResult')
      .scrollIntoView({ behavior: 'smooth' });

    form.reset();

  } catch (error) {

    console.error(error);

    message.textContent =
      'Registration failed: ' + error.message;

  } finally {

    button.disabled = false;
  }

});
