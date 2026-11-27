// Mobil menü: sağdan kayan panel
const burger = document.querySelector('.burger'), menu = document.querySelector('nav ul');
if (burger && menu) {
  const overlay = document.createElement('div');
  overlay.className = 'nav-overlay';
  burger.closest('header').appendChild(overlay);
  const setMenu = open => {
    menu.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open);
  };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  overlay.addEventListener('click', () => setMenu(false));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));
}

// Kaydırınca görünür olan bloklar
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// İletişim formu
// 1) Sunucudaki gonder.php'ye gönderir; mesaj doğrudan egitim@emav.com.tr kutusuna düşer.
// 2) Sunucu yanıt vermezse (ör. PHP olmayan test ortamı) ziyaretçinin e-posta programında hazır mesaj açar.
const form = document.getElementById('iletisim-form');
if (form) {
  const en = form.dataset.lang === 'en';
  const status = form.querySelector('.form-status');
  const endpoint = new URL('gonder.php', document.querySelector('script[src$="script.js"]').src).href;

  const mailto = d => {
    const konu = (en ? 'Website contact request - ' : 'Web sitesi iletişim talebi - ') + (d.get('kurum') || d.get('ad'));
    const satirlar = [
      (en ? 'Name: ' : 'Ad Soyad: ') + d.get('ad'),
      (en ? 'Organization: ' : 'Kurum: ') + (d.get('kurum') || '-'),
      (en ? 'Phone: ' : 'Telefon: ') + (d.get('tel') || '-'),
      (en ? 'E-mail: ' : 'E-posta: ') + d.get('eposta'),
      (en ? 'Service: ' : 'İlgilenilen hizmet: ') + d.get('hizmet'),
      '',
      d.get('mesaj')
    ];
    window.location.href = 'mailto:egitim@emav.com.tr?subject=' + encodeURIComponent(konu) + '&body=' + encodeURIComponent(satirlar.join('\n'));
  };

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const d = new FormData(form);
    const btn = form.querySelector('button[type=submit]');
    btn.disabled = true;
    status.className = 'form-status';
    status.textContent = en ? 'Sending…' : 'Gönderiliyor…';
    try {
      const r = await fetch(endpoint, { method: 'POST', body: d, headers: { 'Accept': 'application/json' } });
      const j = await r.json();
      if (!r.ok || !j.ok) throw new Error('send failed');
      status.className = 'form-status ok';
      status.textContent = form.dataset.ok;
      form.reset();
    } catch (err) {
      status.className = 'form-status fail';
      status.textContent = form.dataset.fail;
      mailto(d);
    } finally {
      btn.disabled = false;
    }
  });
}

const yil = document.getElementById('yil');
yil && (yil.textContent = new Date().getFullYear());
