// Mobil menü
const burger = document.querySelector('.burger'), menu = document.querySelector('nav ul');
burger && burger.addEventListener('click', () => menu.classList.toggle('open'));
menu && menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

// Kaydırınca görünür olan bloklar
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// İletişim formu: e-posta istemcisinde hazır mesaj açar (sunucu tarafı gerekmez).
// Hosting'de PHP varsa action="gonder.php" ile sunucu tarafına taşınabilir.
const form = document.getElementById('iletisim-form');
form && form.addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(form);
  const konu = encodeURIComponent('Web sitesi iletişim talebi - ' + (d.get('kurum') || d.get('ad')));
  const satirlar = [
    'Ad Soyad: ' + d.get('ad'),
    'Kurum: ' + (d.get('kurum') || '-'),
    'Telefon: ' + (d.get('tel') || '-'),
    'E-posta: ' + d.get('eposta'),
    'İlgilenilen hizmet: ' + d.get('hizmet'),
    '',
    d.get('mesaj')
  ];
  window.location.href = 'mailto:info@emav.com.tr?subject=' + konu + '&body=' + encodeURIComponent(satirlar.join('\n'));
});

const yil = document.getElementById('yil');
yil && (yil.textContent = new Date().getFullYear());
