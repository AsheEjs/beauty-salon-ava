// ─── Salon Ava — Shared App Functions ─────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initScrollReveal();
  initMobileNav();
});

function initNav() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  const onScroll = () => navbar.classList.toggle('scrolled', window.scrollY > 60);
  window.addEventListener('scroll', onScroll);
  onScroll();
}

function initMobileNav() {
  const btn   = document.querySelector('.hamburger');
  const nav   = document.querySelector('.mobile-nav');
  const close = document.querySelector('.mobile-nav .close-btn');
  if (!btn || !nav) return;
  btn.addEventListener('click',   () => nav.classList.add('open'));
  close?.addEventListener('click',() => nav.classList.remove('open'));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
}

function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.08 });
  els.forEach(el => io.observe(el));
}

// ── Shared Nav ────────────────────────────────────────────────────
function renderNav(active) {
  const pages = [
    { href:'index.html',       label:'خانه' },
    { href:'services.html',    label:'خدمات' },
    { href:'team.html',        label:'تیم ما' },
    { href:'reservation.html', label:'رزرو نوبت' },
    { href:'blog.html',        label:'وبلاگ' },
    { href:'consult.html',     label:'مشاوره آنلاین' },
    { href:'contact.html',     label:'تماس' },
  ];
  return `
    <nav class="navbar">
      <div class="container nav-inner">
        <a href="index.html" class="nav-logo">آوا <span>سالن زیبایی</span></a>
        <ul class="nav-links">
          ${pages.map(p => `<li><a href="${p.href}"${p.label===active?' class="active"':''}>${p.label}</a></li>`).join('')}
        </ul>
        <div class="nav-actions">
          <a href="reservation.html" class="btn btn-rose btn-sm">رزرو نوبت</a>
        </div>
        <button class="hamburger"><span></span><span></span><span></span></button>
      </div>
    </nav>
    <div class="mobile-nav">
      <button class="close-btn"><i class="fas fa-times"></i></button>
      ${pages.map(p => `<a href="${p.href}">${p.label}</a>`).join('')}
      <a href="reservation.html" class="btn btn-rose" style="width:fit-content;">رزرو نوبت</a>
    </div>`;
}

// ── Shared Footer ─────────────────────────────────────────────────
function renderFooter() {
  return `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <div class="footer-logo">آوا</div>
            <p>سالن زیبایی آوا؛ جایی که زیبایی شما اولویت ماست.</p>
            <div class="footer-social">
              <a href="#" title="اینستاگرام"><i class="fab fa-instagram"></i></a>
              <a href="#" title="تلگرام"><i class="fab fa-telegram"></i></a>
              <a href="#" title="واتساپ"><i class="fab fa-whatsapp"></i></a>
            </div>
          </div>
          <div class="footer-col">
            <h4>خدمات</h4>
            <ul>
              <li><a href="services.html">خدمات پوست</a></li>
              <li><a href="services.html">خدمات مو</a></li>
              <li><a href="services.html">خدمات ناخن</a></li>
              <li><a href="services.html">آرایش</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>لینک‌ها</h4>
            <ul>
              <li><a href="team.html">تیم ما</a></li>
              <li><a href="blog.html">وبلاگ</a></li>
              <li><a href="consult.html">مشاوره آنلاین</a></li>
              <li><a href="reservation.html">رزرو نوبت</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>تماس</h4>
            <div class="f-contact"><i class="fas fa-map-marker-alt"></i> تهران، ولیعصر، بالاتر از ونک</div>
            <div class="f-contact"><i class="fas fa-phone"></i> ۰۲۱-۸۸۴۴۳۳۲۲</div>
            <div class="f-contact"><i class="fas fa-envelope"></i> info@ava-salon.ir</div>
            <div class="f-contact"><i class="fas fa-clock"></i> ش تا پ: ۹ صبح – ۹ شب</div>
          </div>
        </div>
        <div class="footer-bottom">
          <p>© ۱۴۰۳ سالن زیبایی آوا. تمام حقوق محفوظ است.</p>
          <p>طراحی شده با <span style="color:var(--rose);">♥</span> برای زیبایی ایرانی</p>
        </div>
      </div>
    </footer>`;
}

// ── Helpers ───────────────────────────────────────────────────────
function formatPrice(n) { return Number(n).toLocaleString('fa-IR') + ' تومان'; }
function formatDate(iso) {
  try { return new Date(iso).toLocaleDateString('fa-IR', { year:'numeric', month:'long', day:'numeric' }); }
  catch { return iso; }
}
function formatTime(iso) {
  try { return new Date(iso).toLocaleTimeString('fa-IR', { hour:'2-digit', minute:'2-digit' }); }
  catch { return ''; }
}

// ── Toast ─────────────────────────────────────────────────────────
function showToast(msg, type) {
  let el = document.getElementById('siteToast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'siteToast';
    el.className = 'site-toast';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.className   = 'site-toast show' + (type === 'error' ? ' error' : '');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 3500);
}
