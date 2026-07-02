/* ============================================================
   AL MANSURI — FULL PACKAGE CARD RENDERER
   Used on umrah-packages.html and hajj-packages.html
   ============================================================ */

function fullPackageCard(p){
  const stars = (n)=> '★'.repeat(n) + '☆'.repeat(5-n);
  return `
  <div class="pkg-card glass" id="${p.id}">
    <div class="pkg-media">
      <img src="${p.image}" alt="${p.name}" loading="lazy">
      <div class="pkg-badge">${p.type === 'hajj' ? 'Hajj Package' : 'Umrah Package'}</div>
      <div class="pkg-price"><div class="amt">${p.currency}${p.price.toLocaleString('en-IN')}</div><div class="per">per person, twin sharing</div></div>
    </div>
    <div class="pkg-body">
      <div class="pkg-title">${p.name}</div>
      <div class="pkg-meta">
        <span>${svgIcon('calendar')}<b>${p.duration}</b></span>
        <span>${svgIcon('plane')}${p.flight.split('—')[0].trim()}</span>
      </div>

      <div class="hotel-row">
        <img src="${p.hotelMakkah.image}" alt="${p.hotelMakkah.name}">
        <div>
          <div class="hname">Makkah — ${p.hotelMakkah.name}</div>
          <div class="hmeta"><span class="stars">${stars(p.hotelMakkah.rating)}</span> · ${p.hotelMakkah.distance}</div>
        </div>
      </div>
      <div class="hotel-row">
        <img src="${p.hotelMadinah.image}" alt="${p.hotelMadinah.name}">
        <div>
          <div class="hname">Madinah — ${p.hotelMadinah.name}</div>
          <div class="hmeta"><span class="stars">${stars(p.hotelMadinah.rating)}</span> · ${p.hotelMadinah.distance}</div>
        </div>
      </div>

      <div class="pkg-tags">
        <span class="tag">🍽 ${p.meals}</span>
        <span class="tag">🚌 Bus Included</span>
        <span class="tag">📋 ${p.visa}</span>
        <span class="tag">🧭 Guide Included</span>
        <span class="tag">🕌 Ziyarat Included</span>
        ${p.type === 'umrah' ? '<span class="tag">🧺 Laundry Available</span>' : ''}
      </div>

      <details class="pkg-detail">
        <summary>Flight, Bus &amp; Guide Details</summary>
        <div class="detail-cols" style="grid-template-columns:1fr;">
          <p><b style="color:var(--gold-light)">Flight:</b> ${p.flight}</p>
          <p><b style="color:var(--gold-light)">Bus / Transfers:</b> ${p.bus}</p>
          <p><b style="color:var(--gold-light)">Guide:</b> ${p.guide}</p>
          <p><b style="color:var(--gold-light)">Ziyarat:</b> ${p.ziyarat}</p>
        </div>
      </details>

      <details class="pkg-detail">
        <summary>Package Includes / Excludes</summary>
        <div class="detail-cols">
          <div>
            <h5>Includes</h5>
            <ul class="inc">${p.includes.map(i=>`<li>${i}</li>`).join('')}</ul>
          </div>
          <div>
            <h5>Excludes</h5>
            <ul class="exc">${p.excludes.map(i=>`<li>${i}</li>`).join('')}</ul>
          </div>
        </div>
      </details>

      <details class="pkg-detail">
        <summary>Day-Wise Itinerary</summary>
        <div style="padding:10px 2px 4px;">
          ${p.itinerary.map(d=>`<div class="itin-day"><div class="d">${d.day}</div><div class="t">${d.text}</div></div>`).join('')}
        </div>
      </details>

      <div class="pkg-actions" style="margin-top:20px;">
        <a href="#" class="btn btn-gold btn-block" data-open-booking="${p.name}">Book Now</a>
      </div>
    </div>
  </div>`;
}

function initPackagesPage(type){
  const grid = document.getElementById('pkgGrid');
  const chips = document.querySelectorAll('.chip[data-filter]');
  function render(filter){
    let list = AM.getPackages(type);
    if(filter && filter !== 'all'){
      if(filter === 'budget') list = list.filter(p=>p.price < 100000);
      else if(filter === 'hajjeco') list = list.filter(p=>p.price < 500000);
      else if(filter === 'premium') list = list.filter(p=>p.price >= 100000);
      else if(filter === '5star') list = list.filter(p=>p.hotelMakkah.rating >= 5);
    }
    grid.innerHTML = list.map(fullPackageCard).join('');
    if(location.hash){
      const el = document.querySelector(location.hash);
      if(el) setTimeout(()=>el.scrollIntoView({behavior:'smooth', block:'start'}), 200);
    }
  }
  chips.forEach(c=>{
    c.addEventListener('click', ()=>{
      chips.forEach(x=>x.classList.remove('active'));
      c.classList.add('active');
      render(c.getAttribute('data-filter'));
    });
  });
  render('all');
}
