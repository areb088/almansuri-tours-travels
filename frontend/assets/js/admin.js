/* ============================================================
   AL MANSURI — ADMIN DASHBOARD LOGIC
   In production, every function below maps 1:1 to a Django REST
   endpoint secured with JWT (see /backend/core/views.py) and file
   uploads go to Cloudinary instead of localStorage/base64.
   ============================================================ */

function fileToDataURL(file){
  return new Promise((resolve, reject)=>{
    const reader = new FileReader();
    reader.onload = ()=>resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

const AdminApp = (() => {

  function switchPanel(name){
    document.querySelectorAll('.admin-panel').forEach(p=>p.classList.toggle('active', p.id === 'panel-'+name));
    document.querySelectorAll('.admin-nav a').forEach(a=>a.classList.toggle('active', a.getAttribute('data-panel')===name));
    document.getElementById('admin-page-title').textContent = {
      overview:'Dashboard Overview', packages:'Package Management', hotels:'Hotel Images',
      gallery:'Gallery — Images & Videos', reviews:'Manage Reviews', bookings:'Manage Bookings',
      messages:'Contact Messages', settings:'Website Settings', profile:'My Profile'
    }[name] || 'Dashboard';
    localStorage.setItem('am_admin_lastpanel', name);
    if(name === 'overview') renderOverview();
    if(name === 'packages') renderPackagesTable();
    if(name === 'hotels') renderHotelImages();
    if(name === 'gallery') renderGalleryAdmin();
    if(name === 'reviews') renderReviewsAdmin();
    if(name === 'bookings') renderBookingsAdmin();
    if(name === 'messages') renderMessagesAdmin();
    if(name === 'settings') renderSettingsForm();
  }

  /* ---------------- OVERVIEW ---------------- */
  function renderOverview(){
    const pkgs = AM.getPackages(), bookings = AM.getBookings(), reviews = AM.getReviews(), messages = AM.getMessages();
    document.getElementById('kpi-packages').textContent = pkgs.length;
    document.getElementById('kpi-bookings').textContent = bookings.length;
    document.getElementById('kpi-reviews').textContent = reviews.length;
    document.getElementById('kpi-messages').textContent = messages.filter(m=>!m.read).length + ' new';

    const recent = bookings.slice(0,6);
    document.getElementById('recentBookingsTable').innerHTML = recent.length ? recent.map(b=>`
      <tr>
        <td>${b.name}</td><td>${b.package||'—'}</td><td>${b.phone}</td>
        <td><span class="pill ${b.status==='New'?'new':'done'}">${b.status}</span></td>
        <td>${new Date(b.createdAt).toLocaleDateString('en-IN')}</td>
      </tr>`).join('') : `<tr><td colspan="5" style="text-align:center;color:var(--muted);padding:26px;">No bookings yet — new requests will appear here instantly.</td></tr>`;
  }

  /* ---------------- PACKAGES ---------------- */
  let editingPkgId = null;
  let itinDays = [];

  function renderPackagesTable(){
    const pkgs = AM.getPackages();
    document.getElementById('packagesTable').innerHTML = pkgs.map(p=>`
      <tr>
        <td><img src="${p.image}" style="width:52px;height:40px;object-fit:cover;border-radius:6px;"></td>
        <td>${p.name}</td>
        <td><span class="pill ${p.type==='hajj'?'new':'done'}">${p.type}</span></td>
        <td>${p.currency}${p.price.toLocaleString('en-IN')}</td>
        <td>${p.duration}</td>
        <td>
          <button class="icon-btn" title="Edit" onclick="AdminApp.editPackage('${p.id}')">✎</button>
          <button class="icon-btn" title="Delete" onclick="AdminApp.removePackage('${p.id}')">🗑</button>
        </td>
      </tr>`).join('') || `<tr><td colspan="6" style="text-align:center;color:var(--muted);padding:26px;">No packages yet.</td></tr>`;
  }

  function resetPkgForm(){
    editingPkgId = null;
    itinDays = [{day:'Day 1', text:''}];
    document.getElementById('pkgForm').reset();
    document.getElementById('pkgImagePreview').innerHTML = '';
    document.getElementById('pkgFormTitle').textContent = 'Add New Package';
    renderItinRows();
  }

  function editPackage(id){
    const p = AM.getPackage(id);
    if(!p) return;
    editingPkgId = id;
    const f = document.getElementById('pkgForm');
    f.type.value = p.type; f.name.value = p.name; f.price.value = p.price; f.duration.value = p.duration;
    f.hmName.value = p.hotelMakkah.name; f.hmRating.value = p.hotelMakkah.rating; f.hmDistance.value = p.hotelMakkah.distance;
    f.hdName.value = p.hotelMadinah.name; f.hdRating.value = p.hotelMadinah.rating; f.hdDistance.value = p.hotelMadinah.distance;
    f.flight.value = p.flight; f.bus.value = p.bus; f.meals.value = p.meals; f.visa.value = p.visa; f.guide.value = p.guide; f.ziyarat.value = p.ziyarat;
    f.includes.value = p.includes.join('\n'); f.excludes.value = p.excludes.join('\n');
    document.getElementById('pkgImagePreview').innerHTML = `<img src="${p.image}" style="width:120px;border-radius:8px;margin-top:10px;">`;
    document.getElementById('pkgImagePreview').dataset.url = p.image;
    itinDays = JSON.parse(JSON.stringify(p.itinerary));
    renderItinRows();
    document.getElementById('pkgFormTitle').textContent = 'Edit Package — ' + p.name;
    document.getElementById('panel-packages').scrollIntoView({behavior:'smooth'});
  }

  function removePackage(id){
    if(!confirm('Delete this package? This cannot be undone.')) return;
    AM.deletePackage(id);
    renderPackagesTable(); renderOverview();
    AM_UI.toast('Package deleted');
  }

  function renderItinRows(){
    const wrap = document.getElementById('itinRows');
    wrap.innerHTML = itinDays.map((d,i)=>`
      <div class="day-row">
        <input class="dtitle" data-i="${i}" data-f="day" value="${d.day}" placeholder="Day 1">
        <textarea data-i="${i}" data-f="text" placeholder="What happens this day…">${d.text}</textarea>
        <button type="button" class="icon-btn" onclick="AdminApp.removeItinRow(${i})">🗑</button>
      </div>`).join('');
    wrap.querySelectorAll('input,textarea').forEach(el=>{
      el.addEventListener('input', ()=>{
        const i = +el.dataset.i, f = el.dataset.f;
        itinDays[i][f] = el.value;
      });
    });
  }
  function addItinRow(){ itinDays.push({day:'Day '+(itinDays.length+1), text:''}); renderItinRows(); }
  function removeItinRow(i){ itinDays.splice(i,1); renderItinRows(); }

  async function handlePkgImageUpload(input){
    const file = input.files[0];
    if(!file) return;
    const url = await fileToDataURL(file);
    document.getElementById('pkgImagePreview').innerHTML = `<img src="${url}" style="width:120px;border-radius:8px;margin-top:10px;">`;
    document.getElementById('pkgImagePreview').dataset.url = url;
  }

  function submitPkgForm(e){
    e.preventDefault();
    const f = e.target;
    const imgUrl = document.getElementById('pkgImagePreview').dataset.url || AM.IMG.kaaba1;
    const pkg = {
      id: editingPkgId,
      type: f.type.value,
      name: f.name.value,
      price: Number(f.price.value),
      currency: '₹',
      duration: f.duration.value,
      image: imgUrl,
      hotelMakkah: { name:f.hmName.value, rating:Number(f.hmRating.value), distance:f.hmDistance.value, image:AM.IMG.hotel1 },
      hotelMadinah: { name:f.hdName.value, rating:Number(f.hdRating.value), distance:f.hdDistance.value, image:AM.IMG.hotel2 },
      flight: f.flight.value, bus: f.bus.value, meals: f.meals.value, visa: f.visa.value, guide: f.guide.value, ziyarat: f.ziyarat.value,
      includes: f.includes.value.split('\n').map(s=>s.trim()).filter(Boolean),
      excludes: f.excludes.value.split('\n').map(s=>s.trim()).filter(Boolean),
      itinerary: itinDays.filter(d=>d.text.trim()),
    };
    AM.savePackage(pkg);
    resetPkgForm();
    renderPackagesTable(); renderOverview();
    AM_UI.toast('Package saved — now live on the public site');
  }

  /* ---------------- HOTEL IMAGES ---------------- */
  function renderHotelImages(){
    const list = JSON.parse(localStorage.getItem('am_hotel_images')||'[]');
    document.getElementById('hotelImgGrid').innerHTML = list.map((url,i)=>`
      <div class="th"><img src="${url}"><button class="rm" onclick="AdminApp.removeHotelImage(${i})">✕</button></div>`).join('')
      || `<p style="color:var(--muted);font-size:.85rem;">No hotel images uploaded yet.</p>`;
  }
  async function handleHotelImageUpload(input){
    const list = JSON.parse(localStorage.getItem('am_hotel_images')||'[]');
    for(const file of input.files){ list.unshift(await fileToDataURL(file)); }
    localStorage.setItem('am_hotel_images', JSON.stringify(list));
    input.value = '';
    renderHotelImages();
    AM_UI.toast('Hotel image(s) uploaded');
  }
  function removeHotelImage(i){
    const list = JSON.parse(localStorage.getItem('am_hotel_images')||'[]');
    list.splice(i,1);
    localStorage.setItem('am_hotel_images', JSON.stringify(list));
    renderHotelImages();
  }

  /* ---------------- GALLERY ---------------- */
  function renderGalleryAdmin(){
    const items = AM.getGallery();
    document.getElementById('galleryAdminGrid').innerHTML = items.map(g=>`
      <div class="th">
        ${g.type==='video' ? `<video src="${g.url}" muted></video>` : `<img src="${g.url}">`}
        <button class="rm" onclick="AdminApp.removeGalleryItem('${g.id}')">✕</button>
      </div>`).join('') || `<p style="color:var(--muted);font-size:.85rem;">No media yet.</p>`;
  }
  async function handleGalleryUpload(input){
    for(const file of input.files){
      const url = await fileToDataURL(file);
      const type = file.type.startsWith('video') ? 'video' : 'image';
      AM.addGalleryItem({ type, url, caption: file.name.replace(/\.[^.]+$/,'') });
    }
    input.value='';
    renderGalleryAdmin();
    AM_UI.toast('Uploaded — now visible on the public Gallery page');
  }
  function removeGalleryItem(id){ AM.deleteGalleryItem(id); renderGalleryAdmin(); }

  /* ---------------- REVIEWS ---------------- */
  let editingReviewId = null;
  function renderReviewsAdmin(){
    const list = AM.getReviews();
    document.getElementById('reviewsTable').innerHTML = list.map(r=>`
      <tr>
        <td><img src="${r.photo}" style="width:38px;height:38px;border-radius:50%;object-fit:cover;"></td>
        <td>${r.name}</td><td>${r.city}</td>
        <td class="stars">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</td>
        <td>${r.video ? 'Yes' : 'No'}</td>
        <td>
          <button class="icon-btn" onclick="AdminApp.editReview('${r.id}')">✎</button>
          <button class="icon-btn" onclick="AdminApp.removeReview('${r.id}')">🗑</button>
        </td>
      </tr>`).join('') || `<tr><td colspan="6" style="text-align:center;color:var(--muted);padding:26px;">No reviews yet.</td></tr>`;
  }
  function resetReviewForm(){
    editingReviewId = null;
    document.getElementById('reviewForm').reset();
    document.getElementById('reviewPhotoPreview').innerHTML='';
    document.getElementById('reviewPhotoPreview').dataset.url='';
    document.getElementById('reviewVideoPreview').innerHTML='';
    document.getElementById('reviewVideoPreview').dataset.url='';
    document.getElementById('reviewFormTitle').textContent = 'Add Review';
  }
  function editReview(id){
    const r = AM.getReviews().find(x=>x.id===id);
    if(!r) return;
    editingReviewId = id;
    const f = document.getElementById('reviewForm');
    f.name.value=r.name; f.city.value=r.city; f.rating.value=r.rating; f.text.value=r.text;
    document.getElementById('reviewPhotoPreview').innerHTML = r.photo ? `<img src="${r.photo}" style="width:70px;height:70px;border-radius:50%;object-fit:cover;">` : '';
    document.getElementById('reviewPhotoPreview').dataset.url = r.photo||'';
    document.getElementById('reviewVideoPreview').innerHTML = r.video ? `<video src="${r.video}" style="width:140px;" muted></video>` : '';
    document.getElementById('reviewVideoPreview').dataset.url = r.video||'';
    document.getElementById('reviewFormTitle').textContent = 'Edit Review — ' + r.name;
    document.getElementById('panel-reviews').scrollIntoView({behavior:'smooth'});
  }
  function removeReview(id){ if(!confirm('Delete this review?')) return; AM.deleteReview(id); renderReviewsAdmin(); AM_UI.toast('Review deleted'); }
  async function handleReviewPhoto(input){
    const url = await fileToDataURL(input.files[0]);
    document.getElementById('reviewPhotoPreview').innerHTML = `<img src="${url}" style="width:70px;height:70px;border-radius:50%;object-fit:cover;">`;
    document.getElementById('reviewPhotoPreview').dataset.url = url;
  }
  async function handleReviewVideo(input){
    const url = await fileToDataURL(input.files[0]);
    document.getElementById('reviewVideoPreview').innerHTML = `<video src="${url}" style="width:140px;" muted></video>`;
    document.getElementById('reviewVideoPreview').dataset.url = url;
  }
  function submitReviewForm(e){
    e.preventDefault();
    const f = e.target;
    const review = {
      id: editingReviewId,
      name: f.name.value, city: f.city.value, rating: Number(f.rating.value), text: f.text.value,
      photo: document.getElementById('reviewPhotoPreview').dataset.url || 'assets/images/group-pilgrims.jpg',
      video: document.getElementById('reviewVideoPreview').dataset.url || '',
    };
    AM.saveReview(review);
    resetReviewForm();
    renderReviewsAdmin(); renderOverview();
    AM_UI.toast('Review saved — now live on the public Reviews page');
  }

  /* ---------------- BOOKINGS ---------------- */
  function renderBookingsAdmin(){
    const list = AM.getBookings();
    document.getElementById('bookingsTable').innerHTML = list.map(b=>`
      <tr>
        <td>${b.name}</td><td>${b.phone}<br><span style="color:var(--muted);font-size:.72rem;">${b.email||''}</span></td>
        <td>${b.package||'—'}</td><td>${b.travelDate||'—'}</td><td>${b.travelers||1}</td>
        <td>
          <select onchange="AdminApp.setBookingStatus('${b.id}', this.value)" style="background:var(--black-3);color:var(--ivory);border:1px solid var(--line-soft);border-radius:6px;padding:5px 8px;font-size:.76rem;">
            ${['New','Contacted','Confirmed','Cancelled'].map(s=>`<option ${b.status===s?'selected':''}>${s}</option>`).join('')}
          </select>
        </td>
        <td><button class="icon-btn" onclick="AdminApp.removeBooking('${b.id}')">🗑</button></td>
      </tr>`).join('') || `<tr><td colspan="7" style="text-align:center;color:var(--muted);padding:26px;">No booking requests yet.</td></tr>`;
  }
  function setBookingStatus(id, status){ AM.updateBookingStatus(id, status); renderOverview(); AM_UI.toast('Status updated'); }
  function removeBooking(id){ if(!confirm('Delete this booking record?')) return; AM.deleteBooking(id); renderBookingsAdmin(); renderOverview(); }

  /* ---------------- MESSAGES ---------------- */
  function renderMessagesAdmin(){
    const list = AM.getMessages();
    document.getElementById('messagesTable').innerHTML = list.map(m=>`
      <tr style="${m.read?'':'font-weight:500;'}">
        <td>${m.name}</td><td>${m.email}<br><span style="color:var(--muted);font-size:.72rem;">${m.phone||''}</span></td>
        <td>${m.subject||'—'}</td>
        <td style="max-width:260px;">${m.message}</td>
        <td>${new Date(m.createdAt).toLocaleDateString('en-IN')}</td>
        <td>
          ${!m.read ? `<button class="icon-btn" title="Mark read" onclick="AdminApp.readMessage('${m.id}')">✓</button>` : `<span class="pill done">Read</span>`}
          <button class="icon-btn" onclick="AdminApp.removeMessage('${m.id}')">🗑</button>
        </td>
      </tr>`).join('') || `<tr><td colspan="6" style="text-align:center;color:var(--muted);padding:26px;">No messages yet.</td></tr>`;
  }
  function readMessage(id){ AM.markMessageRead(id); renderMessagesAdmin(); renderOverview(); }
  function removeMessage(id){ AM.deleteMessage(id); renderMessagesAdmin(); renderOverview(); }

  /* ---------------- SETTINGS ---------------- */
  function renderSettingsForm(){
    const s = AM.getSettings();
    const f = document.getElementById('settingsForm');
    Object.keys(s).forEach(k=>{ if(f[k]) f[k].value = s[k]; });
  }
  function submitSettingsForm(e){
    e.preventDefault();
    const f = e.target;
    const s = {};
    ['siteName','tagline','phone','phone2','phone3','whatsapp','email','address','hours','instagram','facebook','youtube'].forEach(k=> s[k] = f[k].value);
    AM.saveSettings(s);
    AM_UI.toast('Settings saved');
  }

  function logout(){
    AM.logout();
    window.location.href = 'admin-login.html';
  }

  function init(){
    if(!AM.isLoggedIn()){ window.location.href = 'admin-login.html'; return; }
    document.querySelectorAll('.admin-nav a[data-panel]').forEach(a=>{
      a.addEventListener('click', (e)=>{ e.preventDefault(); switchPanel(a.getAttribute('data-panel')); });
    });
    document.getElementById('logoutBtn').addEventListener('click', (e)=>{ e.preventDefault(); logout(); });
    document.getElementById('pkgForm').addEventListener('submit', submitPkgForm);
    document.getElementById('pkgResetBtn').addEventListener('click', resetPkgForm);
    document.getElementById('reviewForm').addEventListener('submit', submitReviewForm);
    document.getElementById('reviewResetBtn').addEventListener('click', resetReviewForm);
    document.getElementById('settingsForm').addEventListener('submit', submitSettingsForm);
    resetPkgForm(); resetReviewForm();
    switchPanel('overview');
  }

  return {
    init, switchPanel, editPackage, removePackage, addItinRow, removeItinRow, handlePkgImageUpload,
    handleHotelImageUpload, removeHotelImage, handleGalleryUpload, removeGalleryItem,
    editReview, removeReview, handleReviewPhoto, handleReviewVideo,
    setBookingStatus, removeBooking, readMessage, removeMessage,
  };
})();

document.addEventListener('DOMContentLoaded', AdminApp.init);
