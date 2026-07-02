/* ============================================================
   AL MANSURI — SHARED UI (header, footer, floaters, booking modal)
   ============================================================ */

function svgIcon(name){
  const icons = {
    whatsapp:'<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.7-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.1-.1.2-.3.3-.5.1-.2 0-.4 0-.5C10 9 9.4 7.6 9.1 7c-.2-.5-.4-.4-.6-.5h-.5c-.2 0-.5.1-.7.3-.2.3-1 1-1 2.4s1 2.8 1.1 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.3-.1-.2-.3-.2-.6-.3z"/><path d="M12 2C6.5 2 2 6.5 2 12c0 1.9.5 3.7 1.5 5.3L2 22l4.8-1.5c1.5.8 3.3 1.3 5.2 1.3 5.5 0 10-4.5 10-10S17.5 2 12 2zm0 18.3c-1.7 0-3.4-.5-4.8-1.3l-.3-.2-3.2 1 .9-3.2-.2-.3C3.5 15 3 13.5 3 12c0-5 4-9 9-9s9 4 9 9-4 9-9 9z"/></svg>',
    phone:'<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8c1.4 2.7 3.6 4.9 6.3 6.3l2.1-2.1c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.5.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.6c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.5.1.4 0 .8-.2 1l-2.4 2.3z"/></svg>',
    calendar:'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7 2v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2H7zM5 9h14v11H5V9z"/></svg>',
    plane:'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2.5 1.5V22l3.5-1 3.5 1v-1.5L12 19v-5.5l9 2.5z"/></svg>',
    hotel:'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M4 4h2v10h6V6a2 2 0 0 1 2-2h6v16h-2v-4H6v4H4V4zm10 6h4V6h-4v4z"/></svg>',
    bus:'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v11a2 2 0 0 1-1 1.7V19a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1H8v1a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-1.3A2 2 0 0 1 4 16V5zm2 2v5h12V7H6zm.5 8a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6zm11 0a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6z"/></svg>',
    meal:'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7 2v8a3 3 0 0 0 2 2.8V22h2v-9.2A3 3 0 0 0 13 10V2h-1.5v6h-1V2H9v6H8V2H7zm10 0c-1.7 0-3 2.2-3 5s1.3 5 3 5v10h2V2h-2z"/></svg>',
    doc:'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M6 2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm8 1.5V8h4.5L14 3.5z"/></svg>',
    guide:'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 12c5 0 9 2.5 9 5.5V22H3v-2.5C3 16.5 7 14 12 14z"/></svg>',
    ziyarat:'<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 3 21h18L12 2zm0 5.5 4.8 10.5H7.2L12 7.5z"/></svg>',
    instagram:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>',
    facebook:'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-7.5H16l.5-3H13.5V8.5c0-.9.25-1.5 1.55-1.5H16.5V4.3c-.27-.04-1.2-.12-2.28-.12-2.26 0-3.8 1.38-3.8 3.9V10.5H8v3h2.42V21h3.08z"/></svg>',
    youtube:'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12s0-3.2-.4-4.7c-.24-.86-.92-1.53-1.78-1.77C18.3 5 12 5 12 5s-6.3 0-7.82.53c-.86.24-1.54.91-1.78 1.77C2 8.8 2 12 2 12s0 3.2.4 4.7c.24.86.92 1.5 1.78 1.75C5.7 19 12 19 12 19s6.3 0 7.82-.55c.86-.25 1.54-.89 1.78-1.75.4-1.5.4-4.7.4-4.7zM10 15.5v-7l6 3.5-6 3.5z"/></svg>',
  };
  return icons[name] || '';
}

const AM_UI = (() => {
  const settings = AM.getSettings();

  const NAV = [
    { href:'index.html', label:'Home', key:'home' },
    { href:'about.html', label:'About Us', key:'about' },
    { href:'umrah-packages.html', label:'Umrah Packages', key:'umrah' },
    { href:'hajj-packages.html', label:'Hajj Packages', key:'hajj' },
    { href:'documents.html', label:'Documents', key:'documents' },
    { href:'gallery.html', label:'Gallery', key:'gallery' },
    { href:'reviews.html', label:'Reviews', key:'reviews' },
    { href:'contact.html', label:'Contact', key:'contact' },
  ];

  function renderHeader(activeKey){
    const root = document.getElementById('site-header-root');
    if(!root) return;
    root.innerHTML = `
    <header id="site-header">
      <div class="wrap">
        <a href="index.html" class="brand">
          <img src="assets/images/logo.png" alt="Al Mansuri Hind Tours and Travels logo">
          <div class="brand-text">
            <div class="name">Al Mansuri</div>
            <div class="tag">Hajj &amp; Umrah Partner</div>
          </div>
        </a>
        <nav class="nav-links">
          ${NAV.map(n=>`<a href="${n.href}" class="${n.key===activeKey?'active':''}">${n.label}</a>`).join('')}
        </nav>
        <div class="nav-cta">
          <a href="contact.html" class="btn btn-gold btn-sm" style="display:none" id="header-book-btn">Book Now</a>
          <a href="contact.html" class="btn btn-gold btn-sm hide-mobile">Book Now</a>
          <button class="burger" id="burgerBtn" aria-label="Open menu"><span></span><span></span><span></span></button>
        </div>
      </div>
    </header>
    <div class="nav-scrim" id="navScrim"></div>
    <div class="mobile-nav" id="mobileNav">
      ${NAV.map(n=>`<a href="${n.href}" class="${n.key===activeKey?'active':''}">${n.label}</a>`).join('')}
      <a href="contact.html" class="btn btn-gold btn-block" style="margin-top:24px;">Book Now</a>
    </div>`;

    const header = document.getElementById('site-header');
    window.addEventListener('scroll', ()=>{ header.classList.toggle('scrolled', window.scrollY>30); });
    const burger = document.getElementById('burgerBtn');
    const mnav = document.getElementById('mobileNav');
    const scrim = document.getElementById('navScrim');
    function toggleNav(open){ mnav.classList.toggle('open',open); scrim.classList.toggle('open',open); }
    burger.addEventListener('click', ()=>toggleNav(!mnav.classList.contains('open')));
    scrim.addEventListener('click', ()=>toggleNav(false));
  }

  function renderFooter(){
    const root = document.getElementById('site-footer-root');
    if(!root) return;
    const s = AM.getSettings();
    root.innerHTML = `
    <footer>
      <div class="wrap">
        <div class="foot-grid">
          <div>
            <div class="foot-brand">
              <img src="assets/images/logo.png" alt="logo">
              <div class="brand-text">
                <div class="name" style="font-family:var(--serif);color:var(--ivory)">${s.siteName || 'Al Mansuri Hind Tours and Travels'}</div>
                <div class="tag" style="color:var(--gold-light);font-size:.65rem;letter-spacing:.16em;text-transform:uppercase;">${s.tagline||'Official Hajj & Umrah Partner'}</div>
              </div>
            </div>
            <p class="foot-about">Trusted, government-registered Hajj &amp; Umrah operator dedicated to a peaceful, guided, and dignified journey to the Haramain for every pilgrim.</p>
            <div class="social-row">
              <a href="${s.instagram||'#'}" target="_blank" rel="noopener" aria-label="Instagram">${svgIcon('instagram')}</a>
              <a href="${s.facebook||'#'}" target="_blank" rel="noopener" aria-label="Facebook">${svgIcon('facebook')}</a>
              <a href="${s.youtube||'#'}" target="_blank" rel="noopener" aria-label="YouTube">${svgIcon('youtube')}</a>
            </div>
          </div>
          <div class="foot-col">
            <h5>Quick Links</h5>
            <a href="about.html">About Us</a>
            <a href="umrah-packages.html">Umrah Packages</a>
            <a href="hajj-packages.html">Hajj Packages</a>
            <a href="documents.html">Documents Required</a>
            <a href="gallery.html">Gallery</a>
          </div>
          <div class="foot-col">
            <h5>Company</h5>
            <a href="reviews.html">Reviews</a>
            <a href="contact.html">Contact Us</a>
            <a href="contact.html">Book Now</a>
            <a href="documents.html">Visa Assistance</a>
          </div>
          <div class="foot-col">
            <h5>Contact</h5>
            <p>${s.address||''}</p>
            <a href="tel:${(s.phone||'').replace(/\s/g,'')}">${s.phone||''}</a>
            <a href="tel:${(s.phone2||'').replace(/\s/g,'')}">${s.phone2||''}</a>
            <a href="tel:${(s.phone3||'').replace(/\s/g,'')}">${s.phone3||''}</a>
            <a href="mailto:${s.email||''}">${s.email||''}</a>
          </div>
        </div>
        <div class="foot-bottom">
          <span>© ${new Date().getFullYear()} ${s.siteName || 'Al Mansuri Hind Tours and Travels'}. All rights reserved.</span>
          <span>Crafted with care for the journey of a lifetime · <a href="documents.html">Terms</a> · <a href="contact.html">Privacy</a></span>
        </div>
      </div>
    </footer>`;
  }

  function renderFloaters(){
    const root = document.getElementById('floaters-root');
    if(!root) return;
    const s = AM.getSettings();
    root.innerHTML = `
    <div class="floaters">
      <a class="float-btn book" href="contact.html">${svgIcon('calendar')}<span>Book Now</span></a>
      <a class="float-btn call" href="tel:${(s.phone||'').replace(/\s/g,'')}" aria-label="Call us">${svgIcon('phone')}</a>
      <a class="float-btn wa" target="_blank" rel="noopener" href="https://wa.me/${s.whatsapp||''}?text=${encodeURIComponent('Assalamu Alaikum, I would like to know more about your Hajj/Umrah packages.')}" aria-label="WhatsApp us">${svgIcon('whatsapp')}</a>
    </div>`;
  }

  function initReveal(){
    const els = document.querySelectorAll('.reveal');
    if(!('IntersectionObserver' in window)){ els.forEach(e=>e.classList.add('in')); return; }
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold:0.12 });
    els.forEach(e=>io.observe(e));
  }

  function starField(container, count=40){
    if(!container) return;
    let html='';
    for(let i=0;i<count;i++){
      const top = Math.random()*100, left = Math.random()*100, delay = (Math.random()*5).toFixed(2);
      html += `<span style="top:${top}%;left:${left}%;animation-delay:${delay}s"></span>`;
    }
    container.innerHTML = html;
  }

  /* ---------------- Booking modal (shared across pages) ---------------- */
  function ensureBookingModal(){
    if(document.getElementById('bookingModal')) return;
    const div = document.createElement('div');
    div.innerHTML = `
    <div class="modal-scrim" id="bookingModal">
      <div class="modal-box glass">
        <button class="modal-close" id="bookingClose">&times;</button>
        <h3>Reserve Your Journey</h3>
        <p class="sub">Fill in your details and our travel consultant will confirm your booking within 24 hours.</p>
        <div class="form-success" id="bookSuccess">Jazakallah Khair! Your booking request has been received. Our team will contact you shortly on WhatsApp / phone.</div>
        <form id="bookingForm">
          <div class="form-grid">
            <div class="field"><label>Full Name *</label><input required name="name" type="text" placeholder="Your full name"></div>
            <div class="field"><label>Phone Number *</label><input required name="phone" type="tel" placeholder="+91 9XXXXXXXXX"></div>
            <div class="field"><label>WhatsApp Number *</label><input required name="whatsapp" type="tel" placeholder="+91 9XXXXXXXXX"></div>
            <div class="field"><label>Email *</label><input required name="email" type="email" placeholder="you@example.com"></div>
            <div class="field"><label>City *</label><input required name="city" type="text" placeholder="Your city"></div>
            <div class="field"><label>Selected Package *</label>
              <select required name="package" id="bookingPackageSelect"></select>
            </div>
            <div class="field"><label>Preferred Travel Date *</label><input required name="travelDate" type="date"></div>
            <div class="field"><label>Number of Travelers *</label><input required name="travelers" type="number" min="1" value="1"></div>
            <div class="field full"><label>Special Requirements</label><textarea name="notes" placeholder="Wheelchair assistance, dietary needs, room-sharing preference, etc."></textarea></div>
          </div>
          <button type="submit" class="btn btn-gold btn-block">Submit Booking Request</button>
          <p class="form-note">By submitting, you agree to be contacted by Al Mansuri Hind Tours and Travels regarding your Hajj/Umrah booking.</p>
        </form>
      </div>
    </div>`;
    document.body.appendChild(div.firstElementChild);

    const modal = document.getElementById('bookingModal');
    document.getElementById('bookingClose').addEventListener('click', ()=>closeBookingModal());
    modal.addEventListener('click', (e)=>{ if(e.target===modal) closeBookingModal(); });

    const select = document.getElementById('bookingPackageSelect');
    const pkgs = AM.getPackages();
    select.innerHTML = `<option value="">Select a package…</option>` + pkgs.map(p=>`<option value="${p.name}">${p.name} — ${p.currency}${p.price.toLocaleString('en-IN')}</option>`).join('') + `<option value="Custom / Not sure yet">Custom / Not sure yet</option>`;

    document.getElementById('bookingForm').addEventListener('submit', (e)=>{
      e.preventDefault();
      const fd = new FormData(e.target);
      const booking = Object.fromEntries(fd.entries());
      AM.addBooking(booking);
      document.getElementById('bookSuccess').classList.add('show');
      e.target.reset();
      setTimeout(()=>{ closeBookingModal(); document.getElementById('bookSuccess').classList.remove('show'); }, 2600);
    });
  }
  function openBookingModal(packageName){
    ensureBookingModal();
    const modal = document.getElementById('bookingModal');
    modal.classList.add('open');
    document.body.style.overflow='hidden';
    if(packageName){
      const sel = document.getElementById('bookingPackageSelect');
      [...sel.options].forEach(o=>{ if(o.value===packageName) sel.value = packageName; });
    }
  }
  function closeBookingModal(){
    const modal = document.getElementById('bookingModal');
    if(modal){ modal.classList.remove('open'); document.body.style.overflow=''; }
  }

  function toast(msg){
    let t = document.getElementById('am-toast');
    if(!t){ t = document.createElement('div'); t.id='am-toast'; t.className='toast'; document.body.appendChild(t); }
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(()=>t.classList.remove('show'), 2600);
  }

  function initPage(activeKey){
    renderHeader(activeKey);
    renderFooter();
    renderFloaters();
    ensureBookingModal();
    document.querySelectorAll('[data-open-booking]').forEach(btn=>{
      btn.addEventListener('click', (e)=>{ e.preventDefault(); openBookingModal(btn.getAttribute('data-open-booking') || null); });
    });
    initReveal();
    document.querySelectorAll('.star-field').forEach(sf=>starField(sf, 46));
  }

  return { initPage, openBookingModal, closeBookingModal, toast, starField, NAV };
})();
