function applyLang(l, save) {
  document.documentElement.dataset.lang = l;
  document.documentElement.lang = l;
  if (save) { try { localStorage.setItem('csb-lang', l); } catch (e) {} }
}
function toggleLang() { applyLang(document.documentElement.dataset.lang === 'en' ? 'es' : 'en', true); }
var csbRooms = {
  any: { es: 'La que esté disponible', en: 'Any available room' },
  reencuentro: { es: 'Reencuentro (Suite Nupcial)', en: 'Reencuentro (Bridal Suite)' },
  bellavista: { es: 'Bellavista', en: 'Bellavista' },
  suenos: { es: 'De los Sueños', en: 'De los Sueños' },
  erudito: { es: 'Erudito', en: 'Erudito' },
  suspiro: { es: 'Suspiro', en: 'Suspiro' },
  jurisconsulto: { es: 'Jurisconsulto', en: 'Jurisconsulto' },
  compania: { es: 'Compañía', en: 'Compañía' }
};
function csbFmt(iso, lang) {
  var p = iso.split('-').map(Number);
  var dt = new Date(p[0], p[1] - 1, p[2]);
  return dt.toLocaleDateString(lang === 'en' ? 'en-US' : 'es-MX', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}
function csbSubmit(prefix, withName) {
  prefix = prefix || 'rsv';
  var lang = document.documentElement.dataset.lang === 'en' ? 'en' : 'es';
  var inp = document.getElementById(prefix + '-in').value;
  var out = document.getElementById(prefix + '-out').value;
  var guests = document.getElementById(prefix + '-guests-es').value;
  var room = document.getElementById(prefix + '-room-es').value;
  var name = withName ? (document.getElementById('rsv-name').value || '').trim() : '';
  var err = document.getElementById(prefix + '-error');
  var msg = '';
  if (!inp || !out) msg = lang === 'en' ? 'Please select check-in and check-out dates.' : 'Selecciona las fechas de llegada y salida.';
  else if (out <= inp) msg = lang === 'en' ? 'Check-out must be after check-in.' : 'La fecha de salida debe ser posterior a la llegada.';
  if (msg) { err.textContent = msg; err.style.display = 'block'; return; }
  err.style.display = 'none';
  var nights = Math.round((new Date(out) - new Date(inp)) / 864e5);
  var label = csbRooms[room][lang];
  var lines = lang === 'en'
    ? ['Hello, I would like to book at Hotel Casa Siete Balcones.', '• Room: ' + label, '• Check-in: ' + csbFmt(inp, lang), '• Check-out: ' + csbFmt(out, lang) + ' (' + nights + (nights === 1 ? ' night)' : ' nights)'), '• Guests: ' + guests]
    : ['Hola, quiero reservar en Hotel Casa Siete Balcones.', '• Habitación: ' + label, '• Llegada: ' + csbFmt(inp, lang), '• Salida: ' + csbFmt(out, lang) + ' (' + nights + (nights === 1 ? ' noche)' : ' noches)'), '• Huéspedes: ' + guests];
  if (name) lines.push((lang === 'en' ? '• Name: ' : '• A nombre de: ') + name);
  window.open('https://wa.me/529515451646?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
}
function csbSync(elm) {
  var id = elm.id;
  var other = id.slice(-3) === '-es' ? id.slice(0, -3) + '-en' : id.slice(0, -3) + '-es';
  var o = document.getElementById(other);
  if (o) o.value = elm.value;
}
function csbReserveCard(btn) {
  var art = btn.closest('article');
  var h3 = art ? art.querySelector('h3') : null;
  var map = { 'Reencuentro': 'reencuentro', 'Bellavista': 'bellavista', 'De los Sueños': 'suenos', 'Erudito': 'erudito', 'Suspiro': 'suspiro', 'Jurisconsulto': 'jurisconsulto', 'Compañía': 'compania' };
  var t = h3 ? h3.textContent.replace(/^\s*\d+\s*/, '').trim() : '';
  var key = map[t] || 'any';
  var es = document.getElementById('rsv-room-es');
  var en = document.getElementById('rsv-room-en');
  if (es) es.value = key;
  if (en) en.value = key;
  var target = document.getElementById('reservar');
  if (target) window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 70, behavior: "smooth" });
}
(function () {
  var s = null; try { s = localStorage.getItem('csb-lang'); } catch (e) {}
  applyLang(s === 'en' || s === 'es' ? s : 'es', false);
  var d = new Date();
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var today = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  ['rsv-in', 'rsv-out', 'rsv2-in', 'rsv2-out'].forEach(function (id) { var e = document.getElementById(id); if (e) e.min = today; });
  ['rsv-guests-es', 'rsv-guests-en', 'rsv2-guests-es', 'rsv2-guests-en'].forEach(function (id) { var e = document.getElementById(id); if (e) e.value = '2'; });
  document.querySelectorAll('[data-hover]').forEach(function (el) {
    var orig = el.getAttribute('style') || '';
    var hov = el.getAttribute('data-hover');
    el.addEventListener('mouseenter', function () { el.setAttribute('style', orig + '; ' + hov); });
    el.addEventListener('mouseleave', function () { el.setAttribute('style', orig); });
  });
  document.querySelectorAll('[data-focus]').forEach(function (el) {
    var orig = el.getAttribute('style') || '';
    var foc = el.getAttribute('data-focus');
    el.addEventListener('focus', function () { el.setAttribute('style', orig + '; ' + foc); });
    el.addEventListener('blur', function () { el.setAttribute('style', orig); });
  });
})();
