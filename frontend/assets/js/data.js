/* ============================================================
   AL MANSURI — DATA LAYER
   In production this is served by the Django REST API (see /backend).
   For this live front-end preview, the same shapes are persisted to
   localStorage so the Admin Panel changes reflect instantly on the
   public site — exactly like the real Cloudinary + DRF flow would.
   ============================================================ */

const AM = (() => {
  const KEYS = {
    packages: 'am_packages',
    gallery: 'am_gallery',
    reviews: 'am_reviews',
    bookings: 'am_bookings',
    messages: 'am_messages',
    session: 'am_admin_session',
    settings: 'am_settings',
  };

  const IMG = {
    kaaba1: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=1200&auto=format&fit=crop',
    kaaba2: 'https://images.unsplash.com/photo-1565019011521-254b884b9d76?q=80&w=1200&auto=format&fit=crop',
    nabawi1: 'https://images.unsplash.com/photo-1591901206098-1f0e3c5f1f9a?q=80&w=1200&auto=format&fit=crop',
    hotel1: 'assets/images/hotel-kaaba-view-room.jpg',
    hotel2: 'assets/images/hotel-deluxe-room.jpg',
    hotel3: 'assets/images/hotel-kaaba-view-room.jpg',
    hotel4: 'assets/images/hotel-deluxe-room.jpg',
    airplane: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1200&auto=format&fit=crop',
  };

  const seedPackages = [
    {
      id: 'umr-eco-14',
      type: 'umrah',
      name: 'Umrah Barakah — Economy 14 Nights',
      price: 78000,
      currency: '₹',
      duration: '14 Days / 13 Nights',
      image: 'assets/images/gal-kaaba-selfie.jpg',
      hotelMakkah: { name: 'Al Kiswah Towers', rating: 4, distance: '450m from Haram', image: IMG.hotel1 },
      hotelMadinah: { name: 'Dar Al Eiman Royal', rating: 4, distance: '300m from Masjid Nabawi', image: IMG.hotel2 },
      flight: 'Direct return flights — Mumbai/Delhi to Jeddah (Saudia / Air India)',
      bus: 'AC luxury coach for Makkah–Madinah transfers & Ziyarat',
      meals: 'Breakfast & Dinner (Indian/Continental buffet)',
      visa: 'Umrah Visa included',
      guide: 'English & Urdu speaking Guide throughout',
      ziyarat: 'Full Makkah & Madinah Ziyarat included',
      includes: ['Return international flights', 'Hotel accommodation as per package', 'Visa processing', 'Airport transfers', 'Ziyarat in Makkah & Madinah', 'Group Guide/Moulana', 'Laundry service available', 'Zamzam water 5L'],
      excludes: ['Personal expenses', 'Qurbani / Sacrifice', 'Excess baggage charges', 'Travel insurance', 'Anything not mentioned in includes'],
      itinerary: [
        { day: 'Day 1', text: 'Departure from home city, arrival in Jeddah, transfer to Makkah, check-in.' },
        { day: 'Day 2-6', text: 'Umrah performance, daily prayers in Haram, free time for Tawaf & Ibadah.' },
        { day: 'Day 7', text: 'Ziyarat of Makkah — Jabal-e-Noor, Jabal-e-Thawr, Mina, Arafat, Muzdalifah.' },
        { day: 'Day 8', text: 'Transfer to Madinah by luxury coach, check-in near Masjid Nabawi.' },
        { day: 'Day 9-12', text: 'Prayers at Masjid Nabawi, Ziyarat — Quba Mosque, Uhud, Qiblatain, Baqi.' },
        { day: 'Day 13', text: 'Farewell Tawaf, transfer to Jeddah airport.' },
        { day: 'Day 14', text: 'Return flight home.' },
      ],
    },
    {
      id: 'umr-delux-14',
      type: 'umrah',
      name: 'Umrah Deluxe — 5 Star 14 Nights',
      price: 145000,
      currency: '₹',
      duration: '14 Days / 13 Nights',
      image: 'assets/images/gal-jeddah-corniche.jpg',
      hotelMakkah: { name: 'Swissotel Al Maqam', rating: 5, distance: '80m from Haram', image: IMG.hotel3 },
      hotelMadinah: { name: 'Anwar Al Madinah Mövenpick', rating: 5, distance: '50m from Masjid Nabawi', image: IMG.hotel4 },
      flight: 'Direct return flights — Business lounge access, all major cities',
      bus: 'Private AC coach, premium Ziyarat tours',
      meals: 'Full board — Breakfast, Lunch & Dinner buffet',
      visa: 'Umrah Visa included',
      guide: 'Dedicated senior Guide & 24/7 group coordinator',
      ziyarat: 'VIP Ziyarat with reserved transport',
      includes: ['Return international flights', '5-star hotel accommodation', 'Visa processing', 'Private airport transfers', 'Full board meals', 'VIP Ziyarat', 'Complimentary daily laundry service', 'Zamzam water 5L', 'Ihram kit'],
      excludes: ['Personal shopping', 'Qurbani / Sacrifice', 'Travel insurance'],
      itinerary: [
        { day: 'Day 1', text: 'Departure, arrival Jeddah, private transfer to Makkah, Haram-facing check-in.' },
        { day: 'Day 2-6', text: 'Umrah performance, guided Ibadah program, optional Taif day trip.' },
        { day: 'Day 7', text: 'Makkah Ziyarat — historic sites with senior Guide.' },
        { day: 'Day 8', text: 'High-speed Haramain train transfer to Madinah.' },
        { day: 'Day 9-12', text: 'Masjid Nabawi prayers, Riyaz-ul-Jannah visit, Madinah Ziyarat.' },
        { day: 'Day 13', text: 'Farewell Ziyarat, transfer to Jeddah.' },
        { day: 'Day 14', text: 'Return flight home.' },
      ],
    },
    {
      id: 'umr-eco-10',
      type: 'umrah',
      name: 'Umrah Express — 10 Nights',
      price: 62000,
      currency: '₹',
      duration: '10 Days / 9 Nights',
      image: 'assets/images/nabawi-gate.jpg',
      hotelMakkah: { name: 'Al Shohada Hotel', rating: 3, distance: '650m from Haram', image: IMG.hotel1 },
      hotelMadinah: { name: 'Durrat Al Eiman', rating: 3, distance: '400m from Masjid Nabawi', image: IMG.hotel2 },
      flight: 'Return flights via Jeddah, budget-friendly timings',
      bus: 'Shared AC coach for transfers',
      meals: 'Breakfast included',
      visa: 'Umrah Visa included',
      guide: 'Group Guide for Ziyarat days',
      ziyarat: 'Standard Makkah & Madinah Ziyarat',
      includes: ['Return flights', 'Hotel stay', 'Visa', 'Airport transfers', 'Group Ziyarat', 'Laundry service available', 'Zamzam water 5L'],
      excludes: ['Lunch & Dinner', 'Personal expenses', 'Qurbani', 'Travel insurance'],
      itinerary: [
        { day: 'Day 1', text: 'Departure & arrival, transfer to Makkah.' },
        { day: 'Day 2-5', text: 'Umrah rites and daily prayers.' },
        { day: 'Day 6', text: 'Transfer to Madinah.' },
        { day: 'Day 7-9', text: 'Masjid Nabawi prayers and Ziyarat.' },
        { day: 'Day 10', text: 'Return flight home.' },
      ],
    },
    {
      id: 'hajj-eco-2027',
      type: 'hajj',
      name: 'Hajj Economy Package 2027',
      price: 385000,
      currency: '₹',
      duration: '21 Days',
      image: 'assets/images/gal-bus-banner.jpg',
      hotelMakkah: { name: 'Azizyah Towers (walk/shuttle zone)', rating: 3, distance: '1.8km + shuttle to Haram', image: IMG.hotel1 },
      hotelMadinah: { name: 'Al Massa Taibah', rating: 3, distance: '600m from Masjid Nabawi', image: IMG.hotel2 },
      flight: 'Group charter flights as per Hajj schedule',
      bus: 'Ministry-approved Mina/Arafat/Muzdalifah transport',
      meals: 'Breakfast & Dinner, packed meals during Mina/Arafat days',
      visa: 'Hajj Visa included (Ministry of Hajj coordination)',
      guide: 'Experienced Hajj Guide & Moulana with the group throughout',
      ziyarat: 'Complete Hajj rituals support + Makkah/Madinah Ziyarat',
      includes: ['Hajj visa & Ministry coordination', 'Return group flights', 'Hotel + Mina/Arafat tents (AC)', 'All transfers', 'Guide & Moulana support', 'Ehram kit', 'Zamzam water 5L'],
      excludes: ['Qurbani (optional add-on)', 'Personal expenses', 'Excess baggage', 'Laundry'],
      itinerary: [
        { day: 'Day 1-2', text: 'Departure, arrival in Jeddah/Madinah as per group schedule.' },
        { day: 'Day 3-9', text: 'Stay in Madinah, prayers at Masjid Nabawi, Ziyarat.' },
        { day: 'Day 10-12', text: 'Transfer to Makkah, Umrah, preparation for Hajj.' },
        { day: 'Day 13', text: '8th Dhul Hijjah — Move to Mina.' },
        { day: 'Day 14', text: '9th Dhul Hijjah — Day of Arafat.' },
        { day: 'Day 15', text: 'Muzdalifah overnight, collect pebbles.' },
        { day: 'Day 16-18', text: 'Mina — Rami, Qurbani, Tawaf-e-Ziyarat, Halq.' },
        { day: 'Day 19-20', text: 'Return to Makkah, farewell Tawaf.' },
        { day: 'Day 21', text: 'Return flight home.' },
      ],
    },
    {
      id: 'hajj-vip-2027',
      type: 'hajj',
      name: 'Hajj VIP Package 2027',
      price: 725000,
      currency: '₹',
      duration: '18 Days',
      image: 'assets/images/gal-jeddah-street.jpg',
      hotelMakkah: { name: 'Fairmont Makkah Clock Tower', rating: 5, distance: 'Adjacent to Haram', image: IMG.hotel3 },
      hotelMadinah: { name: 'The Oberoi Madinah', rating: 5, distance: '150m from Masjid Nabawi', image: IMG.hotel4 },
      flight: 'Priority group flights with lounge access',
      bus: 'Private VIP transport, air-conditioned Mina camp with attached washrooms',
      meals: 'Full board — premium buffet throughout',
      visa: 'Hajj Visa included, fast-track Ministry coordination',
      guide: 'Personal Guide & Moulana, 24/7 concierge support',
      ziyarat: 'Private VIP Ziyarat with reserved vehicles',
      includes: ['Hajj visa (VIP category)', 'Return flights with lounge access', '5-star hotel + AC Mina camp', 'Private transfers', 'Full board meals', 'Personal Guide', 'Qurbani included', 'Ehram kit & Zamzam 5L'],
      excludes: ['Personal shopping', 'Optional excursions', 'Travel insurance'],
      itinerary: [
        { day: 'Day 1-2', text: 'Departure, arrival Madinah, luxury check-in.' },
        { day: 'Day 3-8', text: 'Masjid Nabawi prayers, private Ziyarat.' },
        { day: 'Day 9-11', text: 'Transfer to Makkah, Umrah, Hajj preparation.' },
        { day: 'Day 12', text: '8th Dhul Hijjah — Mina (VIP AC camp).' },
        { day: 'Day 13', text: 'Day of Arafat — private tent.' },
        { day: 'Day 14', text: 'Muzdalifah, Mina rituals begin.' },
        { day: 'Day 15-16', text: 'Rami, Qurbani, Tawaf-e-Ziyarat.' },
        { day: 'Day 17', text: 'Farewell Tawaf in Makkah.' },
        { day: 'Day 18', text: 'Return flight home.' },
      ],
    },
    {
      id: 'umr-plus-20',
      type: 'umrah',
      name: 'Umrah Plus — 20 Nights',
      price: 95000,
      currency: '₹',
      duration: '20 Days / 19 Nights',
      image: 'assets/images/gal-mountain-bus.jpg',
      hotelMakkah: { name: 'Al Kiswah Towers', rating: 4, distance: '450m from Haram', image: IMG.hotel1 },
      hotelMadinah: { name: 'Dar Al Eiman Royal', rating: 4, distance: '300m from Masjid Nabawi', image: IMG.hotel2 },
      flight: 'Direct return flights — Mumbai/Delhi/Indore to Jeddah (Saudia / Air India)',
      bus: 'AC luxury coach for Makkah–Madinah transfers & Ziyarat',
      meals: 'Breakfast & Dinner (Indian/Continental buffet)',
      visa: 'Umrah Visa included',
      guide: 'English, Urdu & Hindi speaking Guide throughout — accompanies every group personally',
      ziyarat: 'Extended Makkah & Madinah Ziyarat, including Jabal-e-Noor and Jabal-e-Thawr',
      includes: ['Return international flights', 'Hotel accommodation as per package', 'Visa processing', 'Airport transfers', 'Extended Ziyarat in Makkah & Madinah', 'Group Guide/Moulana', 'Laundry service available', 'Zamzam water 5L'],
      excludes: ['Personal expenses', 'Qurbani / Sacrifice', 'Excess baggage charges', 'Travel insurance', 'Anything not mentioned in includes'],
      itinerary: [
        { day: 'Day 1', text: 'Departure from home city, arrival in Jeddah, transfer to Makkah, check-in.' },
        { day: 'Day 2-9', text: 'Umrah performance, daily prayers in Haram, free time for Tawaf & Ibadah.' },
        { day: 'Day 10', text: 'Ziyarat of Makkah — Jabal-e-Noor, Jabal-e-Thawr, Mina, Arafat, Muzdalifah.' },
        { day: 'Day 11', text: 'Transfer to Madinah by luxury coach, check-in near Masjid Nabawi.' },
        { day: 'Day 12-18', text: 'Prayers at Masjid Nabawi, extended Ziyarat — Quba Mosque, Uhud, Qiblatain, Baqi.' },
        { day: 'Day 19', text: 'Farewell Tawaf, transfer to Jeddah airport.' },
        { day: 'Day 20', text: 'Return flight home.' },
      ],
    },
  ];

  const seedGallery = [
    { id:'g1', type:'image', url:'assets/images/nabawi-gate.jpg', caption:'Masjid Nabawi — main courtyard gate', date:'2026-03-12' },
    { id:'g2', type:'image', url:'assets/images/mimbar.jpg', caption:'Riyaz-ul-Jannah, near the Mimbar', date:'2026-03-10' },
    { id:'g3', type:'image', url:'assets/images/group-pilgrims.jpg', caption:'Our pilgrims group — Umrah batch', date:'2026-02-18' },
    { id:'g4', type:'image', url:'assets/images/founder-oasis.jpg', caption:'Al Mansuri team on Ziyarat trail', date:'2026-01-22' },
    { id:'g5', type:'image', url:'assets/images/gal-kaaba-selfie.jpg', caption:'A pilgrim at the Holy Kaaba, Masjid Al Haram', date:'2026-04-02' },
    { id:'g6', type:'image', url:'assets/images/gal-bus-banner.jpg', caption:'Al Mansuri Hind Tours group departure', date:'2026-03-28' },
    { id:'g7', type:'image', url:'assets/images/gal-jeddah-street.jpg', caption:'Makkah Royal Clock Tower, near Haram', date:'2026-03-20' },
    { id:'g8', type:'image', url:'assets/images/gal-jeddah-corniche.jpg', caption:'Our pilgrims at Jeddah Corniche', date:'2026-03-15' },
    { id:'g9', type:'image', url:'assets/images/gal-airport-lounge.jpg', caption:'Pilgrims group at the departure lounge', date:'2026-03-08' },
    { id:'g10', type:'image', url:'assets/images/gal-dua-haram.jpg', caption:'Group Dua near Masjid Al Haram', date:'2026-04-10' },
    { id:'g11', type:'image', url:'assets/images/gal-mountain-bus.jpg', caption:'Ziyarat stop — our coach and pilgrims', date:'2026-04-08' },
    { id:'g12', type:'image', url:'assets/images/gal-night-group.jpg', caption:'Evening Ziyarat walk near Masjid Nabawi', date:'2026-04-05' },
    { id:'g13', type:'image', url:'assets/images/hotel-kaaba-view-room.jpg', caption:'Partner hotel — Kaaba view suite', date:'2025-11-20' },
    { id:'g14', type:'image', url:'assets/images/hotel-deluxe-room.jpg', caption:'Partner hotel — deluxe room', date:'2025-11-02' },
    { id:'g15', type:'image', url:IMG.kaaba1, caption:'Masjid Al Haram at dusk', date:'2025-12-30' },
    { id:'g16', type:'image', url:IMG.kaaba2, caption:'The Holy Kaaba', date:'2025-12-14' },
  ];

  const seedReviews = [
    { id:'r1', name:'Imran Sheikh', city:'Mumbai, India', rating:5, photo:'assets/images/founder-oasis.jpg', text:'Al Mansuri made our Umrah journey completely stress-free. The hotel was steps from the Haram and the guide was so knowledgeable. Truly a five-star experience for our whole family.', video:'' },
    { id:'r2', name:'Ayesha Fatima', city:'Hyderabad, India', rating:5, photo:'assets/images/group-pilgrims.jpg', text:'From visa to Ziyarat, everything was organised perfectly. My parents travelled with them for Hajj and said it was the most peaceful, well-managed trip of their lives.', video:'' },
    { id:'r3', name:'Mohammed Yusuf', city:'Bengaluru, India', rating:4, photo:'assets/images/mimbar.jpg', text:'Very professional team, transparent pricing, and the bus transfers between Makkah and Madinah were always on time. Highly recommend the Deluxe package.', video:'' },
  ];

  function load(key, fallback){
    try{
      const raw = localStorage.getItem(key);
      if(!raw){ localStorage.setItem(key, JSON.stringify(fallback)); return structuredClone(fallback); }
      return JSON.parse(raw);
    }catch(e){ return structuredClone(fallback); }
  }
  function save(key, val){ localStorage.setItem(key, JSON.stringify(val)); }
  function uid(prefix){ return prefix + '_' + Math.random().toString(36).slice(2,9); }

  return {
    IMG, KEYS,
    init(){
      load(KEYS.packages, seedPackages);
      load(KEYS.gallery, seedGallery);
      load(KEYS.reviews, seedReviews);
      load(KEYS.bookings, []);
      load(KEYS.messages, []);
      load(KEYS.settings, {
        siteName:'Al Mansuri Hind Tours and Travels',
        tagline:'Official Hajj & Umrah Partner',
        phone:'+91 98265 33786',
        phone2:'+91 88710 43873',
        phone3:'+91 93009 43873',
        whatsapp:'919826533786',
        email:'sahilmansuri2024@gmail.com',
        address:'Wasila Masjid, Majestic Nagar, Khajrana, Indore, Madhya Pradesh, India',
        hours:'Open Daily: 11:00 AM – 9:00 PM',
        instagram:'https://www.instagram.com/almansurihindtours',
        facebook:'https://www.facebook.com/AlMansuriHindTours',
        youtube:'#',
      });
    },
    getPackages(type){ const all = load(KEYS.packages, seedPackages); return type ? all.filter(p=>p.type===type) : all; },
    getPackage(id){ return load(KEYS.packages, seedPackages).find(p=>p.id===id); },
    savePackage(pkg){ const all = load(KEYS.packages, seedPackages); if(!pkg.id) pkg.id = uid('pkg'); const i = all.findIndex(p=>p.id===pkg.id); if(i>-1) all[i]=pkg; else all.unshift(pkg); save(KEYS.packages, all); return pkg; },
    deletePackage(id){ const all = load(KEYS.packages, seedPackages).filter(p=>p.id!==id); save(KEYS.packages, all); },

    getGallery(){ return load(KEYS.gallery, seedGallery); },
    addGalleryItem(item){ const all = load(KEYS.gallery, seedGallery); item.id = uid('g'); item.date = new Date().toISOString().slice(0,10); all.unshift(item); save(KEYS.gallery, all); return item; },
    deleteGalleryItem(id){ save(KEYS.gallery, load(KEYS.gallery, seedGallery).filter(g=>g.id!==id)); },

    getReviews(){ return load(KEYS.reviews, seedReviews); },
    saveReview(r){ const all = load(KEYS.reviews, seedReviews); if(!r.id) r.id = uid('r'); const i = all.findIndex(x=>x.id===r.id); if(i>-1) all[i]=r; else all.unshift(r); save(KEYS.reviews, all); return r; },
    deleteReview(id){ save(KEYS.reviews, load(KEYS.reviews, seedReviews).filter(r=>r.id!==id)); },

    getBookings(){ return load(KEYS.bookings, []); },
    addBooking(b){ const all = load(KEYS.bookings, []); b.id = uid('bk'); b.status='New'; b.createdAt = new Date().toISOString(); all.unshift(b); save(KEYS.bookings, all); return b; },
    updateBookingStatus(id, status){ const all = load(KEYS.bookings, []); const i = all.findIndex(b=>b.id===id); if(i>-1){ all[i].status = status; save(KEYS.bookings, all);} },
    deleteBooking(id){ save(KEYS.bookings, load(KEYS.bookings, []).filter(b=>b.id!==id)); },

    getMessages(){ return load(KEYS.messages, []); },
    addMessage(m){ const all = load(KEYS.messages, []); m.id = uid('msg'); m.createdAt = new Date().toISOString(); m.read=false; all.unshift(m); save(KEYS.messages, all); return m; },
    markMessageRead(id){ const all = load(KEYS.messages, []); const i = all.findIndex(m=>m.id===id); if(i>-1){ all[i].read = true; save(KEYS.messages, all);} },
    deleteMessage(id){ save(KEYS.messages, load(KEYS.messages, []).filter(m=>m.id!==id)); },

    getSettings(){ return load(KEYS.settings, {}); },
    saveSettings(s){ save(KEYS.settings, s); },

    // --- mock auth (real system: JWT issued by Django SimpleJWT) ---
    login(user, pass){
      if(user === 'admin' && pass === 'AlMansuri@2026'){
        const token = 'mock.' + btoa(user+ '|' + Date.now()) + '.jwt';
        sessionStorage.setItem(KEYS.session, JSON.stringify({token, user, at:Date.now()}));
        return true;
      }
      return false;
    },
    isLoggedIn(){ return !!sessionStorage.getItem(KEYS.session); },
    logout(){ sessionStorage.removeItem(KEYS.session); },
  };
})();

AM.init();
