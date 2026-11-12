'use strict';
(function(){
  const icons = n => '<svg class="ico" aria-hidden="true"><use href="#i-'+n+'"></use></svg>';
  const money = n => 'Rp '+Number(n).toLocaleString('id-ID');
  const safe = v => String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const dateISO = d => [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
  const future = n => { const d = new Date();d.setDate(d.getDate()+n);return dateISO(d); };
  const dateText = s => new Date(s+'T12:00:00').toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'});
  const diffDays = (a,b) => Math.max(0,Math.round((new Date(b+'T12:00:00')-new Date(a+'T12:00:00'))/86400000));
  const properties=[
    {id:'p1',name:'Ngarai House',area:'Kawasan Ngarai',category:'Homestay',price:420000,capacity:4,rooms:2,img:'assets/ngarai.webp',desc:'Konsep homestay hangat dengan area duduk dan sentuhan kayu. Cocok sebagai referensi pengalaman menginap keluarga kecil.',fac:['Wi-Fi','Parkir','Dapur','Air hangat']},
    {id:'p2',name:'Villa Puncak Marapi',area:'Mandiangin',category:'Villa',price:780000,capacity:6,rooms:3,img:'assets/marapi.webp',desc:'Konsep villa berkarakter natural dengan ruang berkumpul yang lapang dan nuansa hijau.',fac:['Wi-Fi','Parkir','Dapur','Sarapan']},
    {id:'p3',name:'Rumah Kayu Koto',area:'Guguk Panjang',category:'Guest House',price:360000,capacity:3,rooms:1,img:'assets/kayu.webp',desc:'Konsep rumah singgah ringkas dengan material hangat dan kamar yang terang.',fac:['Wi-Fi','Parkir','Air hangat']},
    {id:'p4',name:'Bungalow Pagi',area:'Aur Kuning',category:'Resort',price:540000,capacity:4,rooms:2,img:'assets/pagi.webp',desc:'Konsep bungalow santai dengan suasana taman untuk liburan pendek.',fac:['Wi-Fi','Dapur','Sarapan','Parkir']}
  ];
  const screens=[
    {id:'welcome',label:'Splash / Welcome',group:'Pembuka',desc:'Identitas homestay Bukittinggi dan titik masuk pengunjung.',points:['Visual khas perjalanan dan tempat menginap','Tombol masuk atau langsung mulai']},
    {id:'login',label:'Login',group:'Pembuka',desc:'Contoh antarmuka masuk akun, belum terhubung ke sistem identitas.',points:['Kolom email dan kata sandi','Masuk hanya ke sesi simulasi']},
    {id:'register',label:'Register',group:'Pembuka',desc:'Form daftar yang fokus pada informasi pokok.',points:['Nama, email, dan nomor HP','Validasi formulir di browser']},
    {id:'home',label:'Beranda',group:'Eksplorasi',desc:'Pencarian cepat, kategori penginapan, dan rekomendasi konsep.',points:['Cari dengan nama atau kawasan','Kategori dan kartu rekomendasi','Pilih properti untuk detail']},
    {id:'list',label:'Daftar Penginapan',group:'Eksplorasi',desc:'Hasil pencarian dan filter yang bisa diubah.',points:['Filter kategori penginapan','Favorit satu sentuhan','Buka detail properti']},
    {id:'filters',label:'Filter',group:'Eksplorasi',desc:'Saring pilihan lewat jenis, harga, dan fasilitas.',points:['Filter harga per malam','Pilihan fasilitas','Reset atau terapkan']},
    {id:'detail',label:'Detail Penginapan',group:'Reservasi',desc:'Foto ilustrasi, fasilitas, deskripsi dan CTA tanggal.',points:['Informasi properti contoh','Simpan favorit','Lanjut memilih tanggal']},
    {id:'dates',label:'Tanggal & Tamu',group:'Reservasi',desc:'Masukkan tanggal menginap dan jumlah tamu.',points:['Validasi tanggal check-in/out','Penghitung tamu dan unit','Perhitungan harga otomatis']},
    {id:'summary',label:'Ringkasan Booking',group:'Reservasi',desc:'Tinjau pesanan dan isi data pemesan.',points:['Rincian total per malam','Validasi nama dan kontak','Lanjut ke pilihan pembayaran demo']},
    {id:'payment',label:'Pembayaran',group:'Reservasi',desc:'Pemilihan metode tanpa transaksi ke gateway.',points:['Transfer, e-wallet, dan bayar di lokasi sebagai opsi contoh','Tombol hanya membuat pesanan simulasi']},
    {id:'bookings',label:'Pesanan Saya',group:'Akun & bantuan',desc:'Lihat permintaan booking yang dibuat dalam sesi ini.',points:['Kode booking demo dan status','Batal simulasi','Detail tanggal dan total']},
    {id:'favorites',label:'Favorit Saya',group:'Akun & bantuan',desc:'Daftar properti yang disimpan pengunjung.',points:['Favorit tersimpan selama halaman terbuka','Buka detail atau hapus favorit']},
    {id:'chat',label:'Chat / Bantuan',group:'Akun & bantuan',desc:'Antarmuka percakapan konsep dengan balasan otomatis.',points:['Contoh obrolan sederhana','Tidak mengirim pesan ke admin nyata']},
    {id:'account',label:'Akun Saya',group:'Akun & bantuan',desc:'Pusat profil dan navigasi riwayat pengunjung.',points:['Identitas sesi demo','Akses pesanan dan favorit','Keluar dari sesi simulasi']}
  ];
  const defaults=()=>({screen:'home',previous:'home',selected:'p1',category:'Semua',search:'',maxPrice:1000000,facilities:[],inDate:future(7),outDate:future(9),guests:2,units:1,name:'',contact:'',notes:'',payment:'Transfer bank',favorites:[],bookings:[],bookingTab:'Semua',userName:'',chat:[{mine:false,text:'Halo! Ini simulasi fitur bantuan. Ada yang ingin ditanyakan seputar cara booking?'}]});
  let state=defaults(); let history=[]; let toastTimeout;
  const app=document.getElementById('app');
  const byId=id=>properties.find(p=>p.id===id)||properties[0];
  const chosen=()=>byId(state.selected);
  const nights=()=>diffDays(state.inDate,state.outDate);
  const total=()=>chosen().price*nights()*state.units;
  function btnIcon(name,action,cls,aria){return '<button type="button" class="round-btn '+(cls||'')+'" data-action="'+action+'" aria-label="'+aria+'">'+icons(name)+'</button>';}
  function titleBar(label,back){return '<header class="screen-head">'+btnIcon('arrow-left','back','','Kembali')+'<strong class="screen-title">'+label+'</strong><span style="width:37px"></span></header>';}
  function tabbar(){
    const items=[['home','Beranda','home'],['favorites','Favorit','heart'],['bookings','Pesanan','calendar'],['chat','Chat','message'],['account','Akun','user']];
    return '<nav class="app-nav" aria-label="Navigasi utama">'+items.map(([id,label,ico])=>'<button type="button" data-go="'+id+'" class="'+(state.screen===id?'current':'')+'" aria-label="'+label+'" aria-current="'+(state.screen===id?'page':'false')+'">'+icons(ico)+'<span>'+label+'</span></button>').join('')+'</nav>';
  }
  function favButton(id){return '<button class="fav-floating '+(state.favorites.includes(id)?'saved':'')+'" type="button" aria-label="'+(state.favorites.includes(id)?'Hapus favorit':'Simpan favorit')+'" data-fav="'+id+'">'+icons('heart')+'</button>';}
  function card(p){
    return '<article class="property-card" data-property="'+p.id+'" tabindex="0" role="button" aria-label="Lihat '+safe(p.name)+'"><div class="property-image-overlay"><img src="'+p.img+'" loading="lazy" alt="Foto suasana penginapan sebagai ilustrasi, bukan '+safe(p.name)+' yang nyata"><span class="photo-note">FOTO ILUSTRASI</span></div>'+favButton(p.id)+'<div class="property-info"><strong>'+safe(p.name)+'</strong><p class="property-location">'+icons('map')+' '+safe(p.area)+'</p><div class="price">'+money(p.price)+'<small> /malam</small></div></div></article>';
  }
  function listing(p){
    return '<article class="listing-card" data-property="'+p.id+'" tabindex="0" role="button" aria-label="Lihat '+safe(p.name)+'"><img src="'+p.img+'" loading="lazy" alt="Foto ilustrasi interior homestay">'+favButton(p.id)+'<div class="property-info"><strong>'+safe(p.name)+'</strong><p class="property-location">'+icons('map')+' '+safe(p.area)+'</p><div class="list-tags"><span>'+safe(p.category)+'</span><span>'+p.capacity+' tamu</span></div><div class="price">'+money(p.price)+'<small> /malam</small></div></div></article>';
  }
  function filtered(){return properties.filter(p=>(state.category==='Semua'||state.category===p.category)&&p.price<=state.maxPrice&&state.facilities.every(f=>p.fac.includes(f))&&(!state.search||(p.name+' '+p.area+' '+p.category).toLowerCase().includes(state.search.toLowerCase())));}
  function welcome(){
    return '<div class="screen welcome"><div><div class="welcome-mark">'+icons('home')+'</div><h1>Singgah nyaman.<br>Rasa pulang.</h1><p>Jelajahi inspirasi homestay di Bukittinggi.<br>Mulai perjalanan dari sini.</p></div><div class="welcome-illus"><div class="mountain"></div><div class="mountain two"></div><div class="welcome-house"></div></div><div><button class="primary wide-btn" data-go="home">Mulai jelajahi '+icons('arrow-right')+'</button><p class="signin-text">Sudah punya akun? <button data-go="login">Masuk</button></p><p class="disclaimer-inline">Versi demo. Semua properti dan tarif adalah contoh.</p></div></div>';
  }
  function auth(mode){
    const reg=mode==='register';
    return '<section class="screen">'+titleBar(reg?'Buat Akun Baru':'Selamat Datang','welcome')+'<div class="auth-art"><div class="auth-bubble">'+icons(reg?'user':'home')+'</div><h2>'+(reg?'Buat akun baru.':'Selamat datang<br>kembali.')+'</h2><p>'+(reg?'Siapkan informasi dasarmu untuk simulasi pendaftaran.':'Masuk ke sesi demo untuk melanjutkan perjalananmu.')+'</p></div><form class="form-stack" id="'+(reg?'registerForm':'loginForm')+'">'+(reg?'<label class="field">Nama lengkap<input name="fullName" autocomplete="name" placeholder="Nama kamu" required minlength="2" maxlength="80"></label>':'')+'<label class="field">Email<input type="email" name="email" autocomplete="email" placeholder="nama@email.com" required></label>'+(reg?'<label class="field">Nomor HP<input type="tel" name="phone" autocomplete="tel" placeholder="08xxxxxxxxxx" required pattern="[0-9+ ]{9,17}"></label>':'')+'<label class="field">Kata sandi (hanya demo)<input type="password" name="password" placeholder="Minimal 8 karakter" required minlength="8" autocomplete="'+(reg?'new-password':'current-password')+'"></label><p class="tiny">Tidak ada akun yang dibuat. Kata sandi tidak disimpan atau dikirim.</p><button class="primary" type="submit">'+(reg?'Daftar ke sesi demo':'Masuk ke sesi demo')+'</button></form><div class="auth-alt">'+(reg?'Sudah punya akun? <button data-go="login">Masuk</button>':'Belum punya akun? <button data-go="register">Daftar</button>')+'</div><div class="spacer-grow"></div></section>';
  }
  function home(){
    return '<section class="screen"><div class="screen-head" style="padding-bottom:5px"><div class="brand-small">'+icons('home')+' home<span class="brand-emph">stay</span></div><div class="loc-pill">'+icons('map')+' Bukittinggi</div>'+btnIcon('bell','notifications','','Notifikasi demo')+'</div><div class="app-pad"><p class="home-greeting">Halo, selamat datang!<strong>Temukan tempat istirahatmu.</strong></p><form class="search-box" id="searchForm">'+icons('search')+'<input id="searchInput" placeholder="Cari nama atau kawasan..." aria-label="Cari homestay" value="'+safe(state.search)+'"><button type="button" data-go="filters" aria-label="Buka filter">'+icons('sliders')+'</button></form><div class="quick-cats">'+[['Homestay','home'],['Villa','mountain'],['Guest House','users'],['Resort','leaf']].map(([name,ico])=>'<button class="quick-cat" data-category="'+name+'"><span>'+icons(ico)+'</span>'+name+'</button>').join('')+'</div><div class="promo-banner"><div><span class="tag warm">Jelajah Bukittinggi</span><h3>Liburan santai, mulai dari sini.</h3><p>Rencanakan penginapan sesuai kebutuhanmu.</p></div><div class="promo-art"></div></div><div class="section-head"><h2 class="section-title">Pilihan untuk dijelajahi</h2><button data-go="list">Lihat semua</button></div><div class="property-grid">'+properties.slice(0,4).map(card).join('')+'</div><p class="disclaimer-inline">Semua nama homestay, tarif dan foto merupakan data ilustrasi untuk pengujian desain.</p></div>'+tabbar()+'</section>';
  }
  function list(){
    const options=['Semua','Homestay','Villa','Guest House','Resort'];
    const result=filtered();
    return '<section class="screen">'+titleBar('Cari Penginapan','home')+'<div class="app-pad"><form class="search-box" id="searchForm" style="margin-top:3px;margin-bottom:7px">'+icons('search')+'<input id="searchInput" placeholder="Cari homestay atau kawasan" aria-label="Cari homestay" value="'+safe(state.search)+'"><button data-go="filters" type="button" aria-label="Buka filter">'+icons('sliders')+'</button></form></div><div class="chips">'+options.map(c=>'<button class="chip '+(state.category===c?'active':'')+'" data-category="'+c+'">'+c+'</button>').join('')+'</div><div class="app-pad"><div class="list-meta"><span>'+result.length+' pilihan demo ditemukan</span><button class="text-button" data-go="filters">'+icons('sliders')+' Filter</button></div><div class="listings">'+(result.length?result.map(listing).join(''):'<div class="empty-state">'+icons('search')+'<h3>Belum ada yang cocok</h3>Ubah kata kunci atau reset filter.<div style="margin-top:12px"><button class="soft-button" data-action="clear-filter">Reset filter</button></div></div>')+'</div></div>'+tabbar()+'</section>';
  }
  function filters(){
    const cats=['Semua','Homestay','Villa','Guest House','Resort'];const facs=['Wi-Fi','Parkir','Dapur','Sarapan','Air hangat'];
    return '<section class="screen">'+titleBar('Filter Penginapan','list')+'<div class="filter-panel"><div class="filter-group"><h3 class="filter-label">Jenis penginapan</h3><div class="filter-grid">'+cats.map(c=>'<button class="filter-chip '+(state.category===c?'active':'')+'" data-category="'+c+'">'+c+'</button>').join('')+'</div></div><div class="filter-group"><h3 class="filter-label">Harga per malam</h3><div class="range-row"><span>Hingga '+money(state.maxPrice)+'</span><strong>Data simulasi</strong></div><input class="range-input" type="range" min="300000" max="1000000" step="20000" value="'+state.maxPrice+'" id="maxPrice" aria-label="Harga maksimum"></div><div class="filter-group"><h3 class="filter-label">Fasilitas</h3><div class="checks-grid">'+facs.map(f=>'<label class="checkbox-row"><input class="filter-fac" type="checkbox" value="'+f+'" '+(state.facilities.includes(f)?'checked':'')+'>'+f+'</label>').join('')+'</div></div><p class="disclaimer-inline">Filter hanya digunakan pada empat properti fiktif dalam demo.</p><div class="spacer-grow"></div><div class="filter-actions" style="margin-top:30px"><button class="outlined" data-action="clear-filter">Reset</button><button class="primary" data-go="list">Terapkan '+icons('arrow-right')+'</button></div></div></section>';
  }
  function detail(){
    const p=chosen(),isFav=state.favorites.includes(p.id);
    const featIcons={'Wi-Fi':'wifi','Parkir':'car','Dapur':'coffee','Sarapan':'coffee','Air hangat':'leaf'};
    return '<section class="screen"><div class="detail-hero"><img src="'+p.img+'" alt="Foto ilustrasi suasana penginapan, bukan properti asli"><div class="floating-actions">'+btnIcon('arrow-left','back','white','Kembali')+'<div class="right-actions">'+btnIcon('share','share','white','Bagikan informasi demo')+'<button class="round-btn white" data-fav="'+p.id+'" aria-label="'+(isFav?'Hapus favorit':'Simpan favorit')+'" style="color:'+(isFav?'#d66552':'#285a45')+'">'+icons('heart')+'</button></div></div><span class="detail-photo-label">1 / 1 · ilustrasi</span></div><div class="detail-main"><span class="tag">KONSEP '+safe(p.category)+'</span><h1>'+safe(p.name)+'</h1><div class="detail-sub">'+icons('map')+' '+safe(p.area)+', Bukittinggi <span>Hingga '+p.capacity+' tamu</span></div><div class="features">'+p.fac.map(f=>'<div class="feature"><span>'+icons(featIcons[f]||'check')+'</span>'+f+'</div>').join('')+'</div><div class="section-head" style="margin-top:22px"><h2 class="section-title">Tentang penginapan</h2></div><p class="detail-description">'+safe(p.desc)+'</p><p class="disclaimer-inline">Foto, nama, fasilitas, ketersediaan dan tarif adalah contoh untuk desain, bukan listing yang dapat dipesan.</p></div><div class="spacer-grow"></div><div class="detail-footer"><div><small class="tiny">Mulai dari (simulasi)</small><div class="price">'+money(p.price)+'<small> /malam</small></div></div><button class="primary" data-go="dates">Pilih tanggal '+icons('arrow-right')+'</button></div></section>';
  }
  function dates(){
    const p=chosen();
    return '<section class="screen">'+titleBar('Pilih Tanggal & Tamu','detail')+'<div class="app-pad"><h2 style="font-size:20px;margin:10px 0 7px">Kapan ingin menginap?</h2><p class="tiny">Atur tanggal dan jumlah tamu. Harga hanya simulasi.</p></div><div class="date-card"><div class="date-fields"><label class="field">Check-in<input id="inDate" type="date" min="'+future(0)+'" value="'+state.inDate+'"></label><label class="field">Check-out<input id="outDate" type="date" min="'+future(1)+'" value="'+state.outDate+'"></label></div><p class="date-help">'+icons('calendar')+' Minimal 1 malam. Tanggal tersedia tidak terhubung ke inventori asli.</p></div><div class="app-pad"><h3 class="section-title">Jumlah tamu & unit</h3>'+counterRow('Tamu','Maks. '+p.capacity+' orang','guests',state.guests,1,p.capacity)+counterRow('Unit','Contoh pemesanan unit','units',state.units,1,3)+'</div><div class="spacer-grow"></div><div class="calc-box"><div><small>Estimasi '+nights()+' malam × '+state.units+' unit</small><strong style="display:block;margin-top:5px">'+money(total())+'</strong></div>'+icons('calendar')+'</div><div class="wide-bottom"><button class="primary" data-action="to-summary" '+(nights()<1||state.guests>p.capacity?'disabled':'')+'>Lihat ringkasan '+icons('arrow-right')+'</button></div></section>';
  }
  function counterRow(title,desc,key,val,min,max){return '<div class="counter-row"><div><strong>'+title+'</strong><p>'+desc+'</p></div><div class="counter-control"><button type="button" data-counter="'+key+':-1" aria-label="Kurangi '+title+'" '+(val<=min?'disabled':'')+'>−</button><span>'+val+'</span><button type="button" data-counter="'+key+':1" aria-label="Tambah '+title+'" '+(val>=max?'disabled':'')+'>+</button></div></div>';}
  function summary(){
    const p=chosen();
    return '<section class="screen">'+titleBar('Ringkasan Pesanan','dates')+'<div class="app-pad" style="padding-top:14px"><div class="summary-property"><img src="'+p.img+'" alt="Foto ilustrasi"><div><strong>'+safe(p.name)+'</strong><p>'+safe(p.area)+', Bukittinggi</p><span class="tag" style="margin-top:8px">'+p.category+'</span></div></div><div class="summary-box"><h3 class="section-title">Detail menginap</h3>'+summaryLine('Check-in',dateText(state.inDate))+summaryLine('Check-out',dateText(state.outDate))+summaryLine('Durasi',nights()+' malam')+summaryLine('Tamu',state.guests+' orang')+summaryLine('Unit',state.units+' unit')+'</div><div class="summary-box"><h3 class="section-title">Rincian biaya (demo)</h3>'+summaryLine(money(p.price)+' × '+nights()+' malam × '+state.units+' unit',money(total()))+'<div class="summary-line summary-total"><span>Total simulasi</span><strong>'+money(total())+'</strong></div></div><form id="guestForm"><div class="section-head"><h3 class="section-title">Data pemesan</h3></div><div style="display:grid;gap:10px"><label class="field">Nama lengkap<input name="guestName" maxlength="80" minlength="2" required placeholder="Nama sesuai identitas" value="'+safe(state.name)+'"></label><label class="field">Nomor HP / email<input name="contact" maxlength="100" required placeholder="Kontak untuk dihubungi" value="'+safe(state.contact)+'"></label><button class="primary" type="submit" style="min-height:48px;margin-top:5px">Lanjut ke pembayaran demo '+icons('arrow-right')+'</button></div></form><p class="disclaimer-inline">Form ini tidak mengirim data ke server. Informasi hanya dipakai selama sesi demo terbuka.</p></div></section>';
  }
  function summaryLine(a,b){return '<div class="summary-line"><span>'+a+'</span><strong>'+b+'</strong></div>';}
  function payment(){
    return '<section class="screen">'+titleBar('Metode Pembayaran','summary')+'<div class="app-pad"><h2 style="font-size:19px;margin:12px 0 4px">Pilih cara pembayaran</h2><p class="tiny">Belum ada pembayaran aktif. Ini hanya simulasi pilihan metode.</p></div><div class="payment-options">'+[['Transfer bank','credit'],['E-Wallet','phone'],['Bayar di lokasi','home']].map(([name,ico])=>'<button class="payment-option '+(state.payment===name?'selected':'')+'" data-payment="'+name+'">'+icons(ico)+name+'<span class="radio-dot"></span></button>').join('')+'</div><div class="notice">'+icons('lock')+'<span>Tidak ada transaksi, transfer, invoice atau instruksi pembayaran sungguhan pada demo ini.</span></div><div class="spacer-grow"></div><div class="payment-total"><span class="tiny">Total pemesanan simulasi</span><strong>'+money(total())+'</strong><span class="tiny">'+nights()+' malam, '+state.units+' unit</span></div><div class="wide-bottom"><button class="primary" data-action="complete-booking">Buat booking simulasi '+icons('check')+'</button></div></section>';
  }
  function bookings(){
    const items=state.bookings.filter(b=>state.bookingTab==='Semua'||(state.bookingTab==='Aktif'&&b.status!=='Dibatalkan')||(state.bookingTab==='Dibatalkan'&&b.status==='Dibatalkan'));
    return '<section class="screen">'+titleBar('Pesanan Saya','home')+'<div class="chips">'+['Semua','Aktif','Dibatalkan'].map(t=>'<button class="chip '+(state.bookingTab===t?'active':'')+'" data-booking-tab="'+t+'">'+t+'</button>').join('')+'</div><div class="app-pad" style="padding-top:12px">'+(items.length?items.map(b=>{const p=byId(b.property);return '<article class="booking-card"><div class="booking-card-top"><img src="'+p.img+'" alt="Ilustrasi properti"><div><h3>'+safe(p.name)+'</h3><p>'+dateText(b.inDate)+' - '+dateText(b.outDate)+'</p><p>'+safe(b.code)+' · '+b.guests+' tamu</p><span class="status-pill '+(b.status==='Dibatalkan'?'cancel':'')+'">'+b.status+'</span></div></div><div class="booking-card-actions"><span>'+money(b.total)+' · '+safe(b.payment)+'</span>'+(b.status==='Dibatalkan'?'':'<button class="soft-button" data-cancel="'+b.code+'">Batalkan demo</button>')+'</div></article>';}).join(''):'<div class="empty-state">'+icons('calendar')+'<h3>Belum ada pesanan</h3>Buat booking simulasi dari detail homestay untuk melihatnya di sini.<div style="margin-top:12px"><button class="primary" data-go="list">Cari penginapan</button></div></div>')+'<p class="disclaimer-inline">Kode HB-DEMO hanya berlaku selama halaman ini terbuka. Tidak tercatat sebagai reservasi nyata.</p></div>'+tabbar()+'</section>';
  }
  function favorites(){
    const items=properties.filter(p=>state.favorites.includes(p.id));
    return '<section class="screen">'+titleBar('Favorit Saya','home')+'<div class="app-pad"><p class="tiny" style="margin:9px 0 15px">Simpan referensi homestay untuk dilihat lagi selama sesi demo.</p><div class="listings">'+(items.length?items.map(listing).join(''):'<div class="empty-state">'+icons('heart')+'<h3>Daftar favorit kosong</h3>Ketuk ikon hati pada kartu homestay untuk menyimpannya.<div style="margin-top:12px"><button class="primary" data-go="list">Jelajahi penginapan</button></div></div>')+'</div></div>'+tabbar()+'</section>';
  }
  function chat(){
    return '<section class="screen">'+titleBar('Chat & Bantuan','home')+'<div class="app-pad" style="padding:11px 20px;background:white;display:flex;gap:10px;align-items:center;border-bottom:1px solid #ebf0ea"><div class="chat-avatar">'+icons('message')+'</div><div><strong style="font-size:12px">Asisten Demo</strong><p class="tiny" style="margin-top:4px">Balasan otomatis · bukan operator</p></div><span class="tag" style="margin-left:auto">Demo</span></div><div class="chat-thread">'+state.chat.map(c=>'<div class="bubble '+(c.mine?'mine':'')+'">'+safe(c.text)+'</div>').join('')+'</div><form class="chat-compose" id="chatForm"><input name="message" maxlength="250" required placeholder="Tulis pesan demo..." aria-label="Pesan simulasi"><button type="submit" aria-label="Kirim pesan">'+icons('arrow-right')+'</button></form>'+tabbar()+'</section>';
  }
  function account(){
    const rows=[['user','Data pribadi','profile'],['calendar','Riwayat pesanan','bookings'],['heart','Favorit saya','favorites'],['credit','Metode pembayaran','payment-info'],['bell','Notifikasi','notifications'],['help','Pusat bantuan','chat']];
    return '<section class="screen">'+titleBar('Akun Saya','home')+'<div class="profile-hero"><div class="profile-avatar">'+icons('user')+'</div><h2>'+safe(state.userName||'Pengunjung Demo')+'</h2><p>'+(state.userName?'Akun contoh · tidak tersimpan':'Belum masuk · sesi simulasi')+'</p><button class="soft-button" style="margin-top:14px" data-go="'+(state.userName?'register':'login')+'">'+(state.userName?'Edit lewat demo':'Masuk ke akun demo')+'</button></div><div class="profile-menu">'+rows.map(([ico,label,action])=>'<button class="profile-row" data-action="'+action+'">'+icons(ico)+label+icons('arrow-right')+'</button>').join('')+'</div><div style="padding:0 16px"><button class="profile-row danger" style="border-radius:12px" data-action="logout">'+icons('close')+' Reset sesi masuk</button><p class="disclaimer-inline">Semua fitur akun di halaman ini hanya untuk evaluasi desain, tidak terhubung ke backend.</p></div>'+tabbar()+'</section>';
  }
  function render(){
    const renderers={welcome,login:()=>auth('login'),register:()=>auth('register'),home,list,filters,detail,dates,summary,payment,bookings,favorites,chat,account};
    app.innerHTML=renderers[state.screen]();
    const current=screens.find(s=>s.id===state.screen),idx=screens.indexOf(current);
    document.getElementById('screenMenu').innerHTML=screens.map((s,i)=>(i===0||s.group!==screens[i-1].group?'<div class="menu-group-title">'+safe(s.group)+'</div>':'')+'<button class="screen-menu-item '+(state.screen===s.id?'active':'')+'" data-go="'+s.id+'" '+(state.screen===s.id?'aria-current="page"':'')+'><span class="menu-num">'+String(i+1).padStart(2,'0')+'</span>'+safe(s.label)+'</button>').join('');
    document.getElementById('screenNum').textContent=String(idx+1).padStart(2,'0');
    document.getElementById('notesTitle').textContent=current.label;
    document.getElementById('notesDesc').textContent=current.desc;
    document.getElementById('notesPoints').innerHTML=current.points.map(p=>'<div>'+icons('check')+'<span>'+safe(p)+'</span></div>').join('');
    document.getElementById('studioTitle').textContent=state.screen==='home'?'Temukan tempat pulang yang nyaman.':current.label+' · Homestay Bukittinggi';
  }
  function go(screen,fromBack=false){
    if(!screens.some(s=>s.id===screen))return;
    if(state.screen!==screen&&!fromBack)history.push(state.screen);
    state.screen=screen;
    render();app.scrollTop=0;
  }
  function toast(msg){const n=document.getElementById('toast');n.textContent=msg;n.classList.add('show');clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>n.classList.remove('show'),2600);}
  function clearFilters(){state.category='Semua';state.search='';state.maxPrice=1000000;state.facilities=[];render();}
  document.addEventListener('click',e=>{
    const fav=e.target.closest('[data-fav]');if(fav){e.stopPropagation();const id=fav.dataset.fav;state.favorites=state.favorites.includes(id)?state.favorites.filter(x=>x!==id):[...state.favorites,id];render();toast(state.favorites.includes(id)?'Disimpan ke favorit demo':'Dihapus dari favorit');return;}
    const listing=e.target.closest('[data-property]');if(listing){state.selected=listing.dataset.property;go('detail');return;}
    const category=e.target.closest('[data-category]');if(category){state.category=category.dataset.category;if(state.screen!=='filters')go('list');else render();return;}
    const pay=e.target.closest('[data-payment]');if(pay){state.payment=pay.dataset.payment;render();return;}
    const tab=e.target.closest('[data-booking-tab]');if(tab){state.bookingTab=tab.dataset.bookingTab;render();return;}
    const counter=e.target.closest('[data-counter]');if(counter){const [key,delta]=counter.dataset.counter.split(':');let max=key==='guests'?chosen().capacity:3;state[key]=Math.max(1,Math.min(max,state[key]+Number(delta)));render();return;}
    const cancel=e.target.closest('[data-cancel]');if(cancel){if(!window.confirm('Batalkan booking simulasi ini?'))return;const b=state.bookings.find(x=>x.code===cancel.dataset.cancel);if(b)b.status='Dibatalkan';render();toast('Booking demo dibatalkan');return;}
    const action=e.target.closest('[data-action]');if(action){const name=action.dataset.action;
      if(name==='back'){go(history.pop()||'home',true);return;}
      if(name==='prev-screen'||name==='next-screen'){const i=screens.findIndex(s=>s.id===state.screen);go(screens[Math.min(screens.length-1,Math.max(0,i+(name==='next-screen'?1:-1)))].id);return;}
      if(name==='reset'){if(window.confirm('Reset semua data simulasi dan kembali ke beranda?')){state=defaults();history=[];go('home',true);toast('Demo direset');}return;}
      if(name==='clear-filter'){clearFilters();toast('Filter direset');return;}
      if(name==='to-summary'){if(nights()<1)return toast('Tanggal check-out harus setelah check-in');go('summary');return;}
      if(name==='complete-booking'){if(nights()<1||!state.name||!state.contact)return toast('Lengkapi data pemesan dan tanggal');const code='HB-DEMO-'+Math.random().toString(36).slice(2,8).toUpperCase();state.bookings.unshift({code,property:state.selected,inDate:state.inDate,outDate:state.outDate,total:total(),guests:state.guests,units:state.units,payment:state.payment,status:'Menunggu konfirmasi (demo)'});state.bookingTab='Semua';go('bookings');toast('Booking simulasi '+code+' dibuat');return;}
      if(name==='logout'){state.userName='';render();toast('Sesi demo direset');return;}
      if(name==='profile'){go('register');return;}
      if(name==='bookings'||name==='favorites'||name==='chat'){go(name);return;}
      if(name==='notifications'||name==='payment-info'){toast('Fitur '+(name==='notifications'?'notifikasi':'metode pembayaran')+' belum aktif di demo');return;}
      if(name==='share'){if(navigator.clipboard && location.protocol.startsWith('http'))navigator.clipboard.writeText(location.href).then(()=>toast('Tautan demo disalin')).catch(()=>toast('Tautan demo dapat disalin dari browser'));else toast('Tautan demo dapat disalin dari browser');return;}
    }
    const link=e.target.closest('[data-go]');if(link){e.preventDefault();go(link.dataset.go);return;}
  });
  app.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-property]')){e.preventDefault();state.selected=e.target.dataset.property;go('detail');}});
  document.addEventListener('input',e=>{if(e.target.id==='searchInput')state.search=e.target.value;});
  document.addEventListener('change',e=>{
    if(e.target.id==='inDate'){state.inDate=e.target.value;if(state.outDate<=state.inDate){const next=new Date(state.inDate+'T12:00:00');next.setDate(next.getDate()+1);state.outDate=dateISO(next);}render();}
    if(e.target.id==='outDate'){state.outDate=e.target.value;render();}
    if(e.target.id==='maxPrice'){state.maxPrice=Number(e.target.value);render();}
    if(e.target.classList.contains('filter-fac')){const v=e.target.value;state.facilities=e.target.checked?[...new Set([...state.facilities,v])]:state.facilities.filter(x=>x!==v);}
  });
  document.addEventListener('submit',e=>{
    e.preventDefault();
    const form=e.target;
    if(form.id==='searchForm'){go('list');return;}
    if(form.id==='guestForm'){
      const name=form.elements.guestName.value.trim(),contact=form.elements.contact.value.trim();
      if(name.length<2||contact.length<5){toast('Isi nama dan kontak dengan benar');return;}
      state.name=name;state.contact=contact;go('payment');return;
    }
    if(form.id==='loginForm'){state.userName=form.elements.email.value.split('@')[0];go('account');toast('Masuk ke sesi demo, bukan akun nyata');return;}
    if(form.id==='registerForm'){state.userName=form.elements.fullName.value.trim();go('account');toast('Profil demo dibuat, tidak disimpan ke server');return;}
    if(form.id==='chatForm'){const msg=form.elements.message.value.trim();if(!msg)return;state.chat.push({mine:true,text:msg},{mine:false,text:'Terima kasih. Ini contoh balasan otomatis untuk melihat tampilan chat. Belum ada operator yang menerima pesanmu.'});render();app.scrollTop=app.scrollHeight;return;}
  });
  render();
})();
