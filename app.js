"use strict";
/* Homestay Bukittinggi — demo realistis. Seluruh data adalah contoh (demo). */
const WA_DEMO = "6281200000000";
const PROPERTIES = [
 {id:"ngarai-house",name:"Ngarai House",area:"Ngarai Sianok",type:"Rumah utuh",price:420000,was:525000,rating:4.9,reviews:214,guests:6,bedrooms:3,baths:2,distJam:2.4,distNgarai:0.4,img:"assets/ngarai.webp",gallery:["assets/ngarai.webp","assets/stay-07.svg","assets/stay-09.svg"],badge:"Favorit tamu",facilities:["WiFi cepat","Sarapan","Dapur","Parkir mobil","Air panas","Teras view ngarai"],desc:"Rumah kayu hangat menghadap lembah Ngarai Sianok. Bangun pagi dengan kabut tipis, sarapan lontong sayur, dan kopi dari teras belakang. Cocok untuk keluarga yang ingin tenang tapi tetap dekat pusat kota."},
 {id:"jam-gadang-residence",name:"Jam Gadang Residence",area:"Jam Gadang",type:"Apartemen",price:385000,was:450000,rating:4.8,reviews:327,guests:4,bedrooms:2,baths:1,distJam:0.3,distNgarai:1.8,img:"assets/stay-05.svg",gallery:["assets/stay-05.svg","assets/stay-07.svg","assets/stay-12.svg"],badge:"Dekat Jam Gadang",facilities:["WiFi cepat","AC","Lift","Dapur mini","Mesin cuci","Rooftop"],desc:"Tinggal selangkah dari Jam Gadang dan Pasar Atas. Malam hari tinggal jalan kaki cari sate dan kerupuk kuah. Unit bersih, check-in mandiri, cocok untuk pasangan dan keluarga kecil."},
 {id:"villa-puncak-marapi",name:"Villa Puncak Marapi",area:"Panorama",type:"Villa",price:780000,was:950000,rating:4.9,reviews:156,guests:8,bedrooms:4,baths:3,distJam:3.1,distNgarai:2.2,img:"assets/stay-06.svg",gallery:["assets/stay-06.svg","assets/stay-08.svg","assets/stay-10.svg"],badge:"Sarapan termasuk",facilities:["WiFi cepat","Kolam renang","Sarapan","Dapur lengkap","Parkir 3 mobil","Area BBQ","AC"],desc:"Villa luas dengan halaman dan kolam, latar Gunung Marapi di pagi cerah. Ruang keluarga besar untuk kumpul, dapur lengkap, dan tuan rumah siap bantu sewa mobil wisata."},
 {id:"rumah-kayu-koto",name:"Rumah Kayu Koto",area:"Mandiangin",type:"Rumah utuh",price:360000,was:0,rating:4.7,reviews:98,guests:5,bedrooms:2,baths:1,distJam:2.9,distNgarai:3.4,img:"assets/kayu.webp",gallery:["assets/kayu.webp","assets/stay-07.svg","assets/stay-09.svg"],badge:"Nuansa kampung",facilities:["WiFi","Sarapan","Dapur","Parkir motor","Air panas","Kebun"],desc:"Rumah kayu gaya Minang di kampung yang asri. Pagi dengar ayam berkokok, sore jalan ke sawah. Pengalaman pulang kampung yang sesungguhnya, harga tetap bersahabat."},
 {id:"bungalow-pagi",name:"Bungalow Pagi",area:"Guguk Panjang",type:"Bungalow",price:540000,was:640000,rating:4.8,reviews:187,guests:4,bedrooms:2,baths:2,distJam:1.6,distNgarai:2.0,img:"assets/pagi.webp",gallery:["assets/pagi.webp","assets/stay-10.svg","assets/stay-12.svg"],badge:"Favorit tamu",facilities:["WiFi cepat","AC","Sarapan","Taman","Parkir mobil","Air panas"],desc:"Bungalow mungil di taman rindang, 5 menit berkendara ke Jam Gadang. Kamar terang, kasur empuk, dan sarapan bubur kampiun yang selalu dipuji tamu."},
 {id:"griya-aur-kuning",name:"Griya Aur Kuning",area:"Aur Kuning",type:"Kamar keluarga",price:275000,was:320000,rating:4.6,reviews:243,guests:3,bedrooms:1,baths:1,distJam:1.9,distNgarai:3.0,img:"assets/stay-09.svg",gallery:["assets/stay-09.svg","assets/stay-07.svg","assets/stay-05.svg"],badge:"Harga hemat",facilities:["WiFi","AC","Air panas","Parkir motor","Dispenser"],desc:"Pilihan hemat dekat terminal dan Pasar Aur Kuning, pas untuk transit atau belanja grosir. Kamar bersih, tuan rumah sigap, titip bagasi gratis."},
 {id:"teratai-suite",name:"Teratai Suite Bukittinggi",area:"Jam Gadang",type:"Suite",price:650000,was:780000,rating:4.9,reviews:412,guests:3,bedrooms:1,baths:1,distJam:0.6,distNgarai:2.1,img:"assets/stay-10.svg",gallery:["assets/stay-10.svg","assets/stay-12.svg","assets/stay-08.svg"],badge:"Rating tertinggi",facilities:["WiFi cepat","AC","Sarapan","Bathtub","Gym mini","Resepsionis 24 jam"],desc:"Suite elegan di jantung kota dengan layanan setara hotel bintang empat. Sarapan prasmanan, kamar kedap suara, dan concierge siap atur tur Ngarai Sianok."},
 {id:"pondok-sianok",name:"Pondok Sianok Asri",area:"Ngarai Sianok",type:"Pondok",price:315000,was:0,rating:4.7,reviews:76,guests:2,bedrooms:1,baths:1,distJam:3.8,distNgarai:0.2,img:"assets/stay-11.svg",gallery:["assets/stay-11.svg","assets/ngarai.webp","assets/stay-09.svg"],badge:"View ngarai",facilities:["WiFi","Sarapan","Teras view ngarai","Parkir motor","Air panas"],desc:"Pondok romantis tepat di tepi Ngarai Sianok. Sunset dari teras, malam sejuk alami tanpa AC. Favorit pasangan yang cari ketenangan."},
 {id:"rumah-gadang-stay",name:"Rumah Gadang Stay",area:"Mandiangin",type:"Rumah utuh",price:590000,was:700000,rating:4.8,reviews:134,gurooms:0,bedrooms:3,baths:2,guests:7,distJam:3.3,distNgarai:4.0,img:"assets/marapi.webp",gallery:["assets/marapi.webp","assets/stay-07.svg","assets/stay-10.svg"],badge:"Keluarga besar",facilities:["WiFi cepat","Dapur lengkap","Parkir 2 mobil","Mushola","Air panas","Mesin cuci"],desc:"Rumah besar beratap gonjong untuk rombongan keluarga. Ruang tengah luas untuk acara, dapur siap masak rendang, dan halaman aman untuk anak bermain."},
 {id:"kamar-kota-tua",name:"Kamar Kota Tua",area:"Guguk Panjang",type:"Kamar",price:210000,was:250000,rating:4.5,reviews:189,guests:2,bedrooms:1,baths:1,distJam:1.2,distNgarai:2.6,img:"assets/stay-12.svg",gallery:["assets/stay-12.svg","assets/stay-09.svg","assets/stay-05.svg"],badge:"Harga hemat",facilities:["WiFi","Kipas angin","Kamar mandi dalam","Parkir motor"],desc:"Kamar sederhana dan bersih di kawasan kota tua, dekat Benteng Fort de Kock dan Kebun Binatang. Pas untuk backpacker dan perjalanan dinas singkat."}
];
const REVIEWS = [
 {name:"Rina — Jakarta",stars:5,text:"Bangun pagi lihat kabut di ngarai, sarapannya juara. Tuan rumah ramah banget, dibantu carikan sewa motor.",when:"2 minggu lalu"},
 {name:"Budi & keluarga — Pekanbaru",stars:5,text:"Kamar bersih, air panas lancar, anak-anak betah. Ke Jam Gadang dekat, malam bisa jalan kaki cari kuliner.",when:"1 bulan lalu"},
 {name:"Sari — Padang",stars:4,text:"Suasana tenang dan sejuk. WiFi kencang buat kerja. Parkir agak sempit untuk mobil besar, tapi dibantu tuan rumah.",when:"1 bulan lalu"}
];
const AREAS = ["Semua","Jam Gadang","Ngarai Sianok","Mandiangin","Guguk Panjang","Aur Kuning","Panorama"];
const FACILITY_FILTERS = ["WiFi cepat","Sarapan","AC","Dapur","Parkir mobil","Air panas"];
const rupiah = n => "Rp" + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,".");
function nightsBetween(a,b){ const d=(new Date(b)-new Date(a))/86400000; return Math.round(d); }
function calcPrice(p,nights){ const subtotal=p.price*nights, service=Math.round(subtotal*0.05), tax=Math.round((subtotal+service)*0.10); return {subtotal,service,tax,total:subtotal+service+tax}; }
function filterProps(list,f){
  return list.filter(p=>
    (f.area==="Semua"||p.area===f.area) &&
    p.price<=f.maxPrice && p.rating>=f.minRating && p.guests>=f.guests &&
    f.facilities.every(x=>p.facilities.some(y=>y.toLowerCase().includes(x.toLowerCase().replace(" cepat",""))||y===x)) &&
    (p.name+" "+p.area+" "+p.type).toLowerCase().includes((f.q||"").toLowerCase())
  ).sort((a,b)=> f.sort==="price-asc"?a.price-b.price : f.sort==="price-desc"?b.price-a.price : f.sort==="rating"?b.rating-a.rating : b.reviews-a.reviews);
}
function bookedDates(id){ /* kalender demo deterministik */
  let h=0; for(const c of id) h=(h*31+c.charCodeAt(0))%997;
  const out=new Set(), now=new Date();
  for(let i=2;i<45;i++){ if(((h+i*7)%5)===0){ const d=new Date(now); d.setDate(d.getDate()+i); out.add(d.toISOString().slice(0,10)); } }
  return out;
}
if (typeof module!=="undefined") module.exports={PROPERTIES,calcPrice,filterProps,nightsBetween,bookedDates,rupiah};

if (typeof document!=="undefined"){
const $=s=>document.querySelector(s), main=$("#main");
const store={get(k,d){try{return JSON.parse(localStorage.getItem("hb-"+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem("hb-"+k,JSON.stringify(v))}catch(e){}}};
let favorites=new Set(store.get("favorites",[])), orders=store.get("orders",[]), user=store.get("user",null);
let filters={area:"Semua",maxPrice:800000,minRating:0,guests:1,facilities:[],q:"",sort:"populer"};
let search={checkin:"",checkout:"",guests:2};
const todayPlus=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
search.checkin=todayPlus(7); search.checkout=todayPlus(9);
function toast(msg){const t=$("#toast");t.textContent=msg;t.hidden=false;clearTimeout(t._h);t._h=setTimeout(()=>t.hidden=true,2600)}
function syncChrome(){$("#favCount").hidden=!favorites.size;$("#favCount").textContent=favorites.size;$("#accountBtn").textContent=user?("Halo, "+user.name.split(" ")[0]):"Masuk"}
function stars(r){return "★".repeat(Math.round(r))+"☆".repeat(5-Math.round(r))}
function card(p){
  const fav=favorites.has(p.id), off=p.was?Math.round((1-p.price/p.was)*100):0;
  return `<article class="card reveal">
    <div class="card-img"><img src="${p.img}" alt="Foto ilustrasi ${p.name}, ${p.area}" loading="lazy">
      ${p.badge?`<span class="badge">${p.badge}</span>`:""}${off?`<span class="badge badge-off">-${off}%</span>`:""}
      <button class="fav ${fav?"on":""}" data-fav="${p.id}" aria-label="${fav?"Hapus dari":"Tambah ke"} favorit ${p.name}" aria-pressed="${fav}">♥</button></div>
    <div class="card-body">
      <div class="card-top"><h3>${p.name}</h3><span class="rating" aria-label="Rating ${p.rating} dari ${p.reviews} ulasan">★ ${p.rating} <small>(${p.reviews})</small></span></div>
      <p class="muted card-loc">📍 ${p.area} · ${p.distJam} km ke Jam Gadang</p>
      <p class="muted card-meta">${p.type} · ${p.guests} tamu · ${p.bedrooms} kamar · ${p.baths} kamar mandi</p>
      <p class="fac">${p.facilities.slice(0,3).join(" · ")}</p>
      <p class="price">${p.was?`<s>${rupiah(p.was)}</s> `:""}<strong>${rupiah(p.price)}</strong> <span>/malam</span></p>
      <button class="btn btn-primary btn-block" data-detail="${p.id}">Lihat & pesan</button>
    </div></article>`;
}
function searchBar(){
  return `<form class="searchbar" id="searchForm" aria-label="Pencarian homestay">
    <label>Kawasan<select name="area">${AREAS.map(a=>`<option ${filters.area===a?"selected":""}>${a}</option>`).join("")}</select></label>
    <label>Check-in<input type="date" name="checkin" value="${search.checkin}" min="${todayPlus(0)}" required></label>
    <label>Check-out<input type="date" name="checkout" value="${search.checkout}" min="${todayPlus(1)}" required></label>
    <label>Tamu<select name="guests">${[1,2,3,4,5,6,8].map(n=>`<option value="${n}" ${search.guests===n?"selected":""}>${n} tamu</option>`).join("")}</select></label>
    <button class="btn btn-primary" type="submit">Cari homestay</button></form>`;
}
function viewHome(){
  const featured=[...PROPERTIES].sort((a,b)=>b.rating*b.reviews-a.rating*a.reviews).slice(0,6);
  const promo=PROPERTIES.filter(p=>p.was).slice(0,3);
  main.innerHTML=`
  <section class="hero"><img class="hero-img" src="assets/ngarai.webp" alt="Pemandangan lembah hijau Bukittinggi">
    <div class="wrap hero-inner reveal">
      <p class="eyebrow">UI kit v2 · Casual premium · Kota wisata Sumatera Barat</p>
      <h1>Pulang ke Bukittinggi,<br>menginap seperti di rumah sendiri.</h1>
      <p class="hero-sub">Homestay pilihan dekat Jam Gadang & Ngarai Sianok — harga transparan, sarapan khas Minang, tuan rumah ramah.</p>
      ${searchBar()}
      <p class="hero-stats"><span>★ 4,8 rata-rata rating</span><span>·</span><span>${PROPERTIES.length} homestay pilihan (demo)</span><span>·</span><span>Batal gratis s.d. 3 hari sebelum</span></p>
    </div></section>
  <section class="wrap section"><div class="chips" role="group" aria-label="Kategori kawasan">
    ${AREAS.map(a=>`<button class="chip ${filters.area===a?"on":""}" data-area="${a}">${a}</button>`).join("")}</div></section>
  <section class="wrap section"><div class="sec-head"><h2>Homestay unggulan</h2><button class="link" data-nav="list">Lihat semua →</button></div>
    <div class="grid">${featured.map(card).join("")}</div></section>
  <section class="wrap section"><div class="promo reveal"><div><h2>Promo menginap lebih lama</h2>
    <p>Menginap 3 malam atau lebih, hemat sampai 20% di homestay bertanda promo. Harga coret sudah termasuk sarapan di properti tertentu.</p>
    <button class="btn btn-light" data-nav="list">Lihat promo</button></div>
    <div class="promo-cards">${promo.map(p=>`<button class="promo-card" data-detail="${p.id}"><img src="${p.img}" alt=""><span>${p.name}<br><strong>${rupiah(p.price)}</strong> <s>${rupiah(p.was)}</s></span></button>`).join("")}</div></div></section>
  <section class="wrap section"><h2>Destinasi sekitar</h2><div class="dest-grid">
    ${[["Jam Gadang","Ikon kota, kuliner malam, Pasar Atas","assets/stay-05.svg"],["Ngarai Sianok","Lembah hijau & Lubang Jepang","assets/ngarai.webp"],["Benteng Fort de Kock","Jembatan Limpapeh & kebun binatang","assets/stay-11.svg"],["Pasar Aur Kuning","Pusat grosir & oleh-oleh","assets/stay-07.svg"]].map(d=>`<article class="dest reveal"><img src="${d[2]}" alt="Ilustrasi ${d[0]}" loading="lazy"><div><h3>${d[0]}</h3><p>${d[1]}</p></div></article>`).join("")}
  </div></section>
  <section class="wrap section"><h2>Kata tamu kami</h2><div class="grid grid-3">
    ${REVIEWS.map(r=>`<blockquote class="review reveal"><p class="stars" aria-label="${r.stars} dari 5 bintang">${stars(r.stars)}</p><p>“${r.text}”</p><footer>${r.name} · ${r.when}</footer></blockquote>`).join("")}
  </div><p class="muted small">Ulasan contoh untuk demo.</p></section>
  <section class="wrap section"><div class="why reveal">
    ${[["Harga transparan","Rincian per malam, biaya layanan, dan pajak tampil sebelum bayar. Tidak ada biaya siluman."],["Tuan rumah lokal","Disambut keluarga Bukittinggi, dibantu info wisata, kuliner, dan sewa kendaraan."],["Fleksibel","Ubah tanggal atau batalkan gratis sampai 3 hari sebelum check-in (demo)."]].map(w=>`<div><h3>${w[0]}</h3><p>${w[1]}</p></div>`).join("")}
  </div></section>`;
  bindCommon(); reveal();
  $("#searchForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);
    filters.area=f.get("area");search.checkin=f.get("checkin");search.checkout=f.get("checkout");search.guests=+f.get("guests");filters.guests=search.guests;
    if(nightsBetween(search.checkin,search.checkout)<1){toast("Tanggal check-out harus setelah check-in");return} viewList();});
}
function viewList(){
  const res=filterProps(PROPERTIES,filters);
  main.innerHTML=`<section class="wrap section page">
    <h1>Homestay di Bukittinggi</h1><p class="muted">${res.length} homestay ditemukan · ${search.checkin} → ${search.checkout} · ${search.guests} tamu · data demo</p>
    ${searchBar()}
    <div class="list-layout">
      <aside class="filters" aria-label="Filter">
        <label>Cari nama/kawasan<input type="search" id="fq" value="${filters.q}" placeholder="mis. ngarai, villa…"></label>
        <label>Harga maks /malam <strong id="fpLabel">${rupiah(filters.maxPrice)}</strong>
          <input type="range" id="fp" min="200000" max="800000" step="25000" value="${filters.maxPrice}"></label>
        <label>Rating minimal<select id="fr">${[0,4.5,4.7,4.8].map(r=>`<option value="${r}" ${filters.minRating===r?"selected":""}>${r?r+" ke atas":"Semua"}</option>`).join("")}</select></label>
        <fieldset><legend>Fasilitas</legend>${FACILITY_FILTERS.map(f=>`<label class="check"><input type="checkbox" value="${f}" ${filters.facilities.includes(f)?"checked":""}> ${f}</label>`).join("")}</fieldset>
        <label>Urutkan<select id="fs">${[["populer","Paling populer"],["price-asc","Harga terendah"],["price-desc","Harga tertinggi"],["rating","Rating tertinggi"]].map(o=>`<option value="${o[0]}" ${filters.sort===o[0]?"selected":""}>${o[1]}</option>`).join("")}</select></label>
        <button class="btn btn-ghost btn-block" id="fReset">Reset filter</button>
      </aside>
      <div>${res.length?`<div class="grid grid-2">${res.map(card).join("")}</div>`
        :`<div class="empty reveal"><h2>Belum ada yang cocok</h2><p>Coba longgarkan harga, rating, atau fasilitasnya.</p><button class="btn btn-primary" id="emptyReset">Reset filter</button></div>`}</div>
    </div></section>`;
  bindCommon(); reveal();
  const rerender=()=>viewList();
  $("#fq").addEventListener("input",e=>{filters.q=e.target.value;clearTimeout(e.target._h);e.target._h=setTimeout(()=>{viewList();const q=$("#fq");q.focus();q.setSelectionRange(q.value.length,q.value.length)},350)});
  $("#fp").addEventListener("input",e=>{$("#fpLabel").textContent=rupiah(+e.target.value)});
  $("#fp").addEventListener("change",e=>{filters.maxPrice=+e.target.value;rerender()});
  $("#fr").addEventListener("change",e=>{filters.minRating=+e.target.value;rerender()});
  $("#fs").addEventListener("change",e=>{filters.sort=e.target.value;rerender()});
  document.querySelectorAll(".filters input[type=checkbox]").forEach(c=>c.addEventListener("change",()=>{
    filters.facilities=[...document.querySelectorAll(".filters input[type=checkbox]:checked")].map(x=>x.value);rerender()}));
  const reset=()=>{filters={area:"Semua",maxPrice:800000,minRating:0,guests:1,facilities:[],q:"",sort:"populer"};viewList()};
  $("#fReset").addEventListener("click",reset); const er=$("#emptyReset"); if(er)er.addEventListener("click",reset);
  $("#searchForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);
    filters.area=f.get("area");search.checkin=f.get("checkin");search.checkout=f.get("checkout");search.guests=+f.get("guests");filters.guests=search.guests;viewList()});
}

function calendarHTML(p){
  const booked=bookedDates(p.id), now=new Date(), y=now.getFullYear(), m=now.getMonth();
  let cells=""; const first=new Date(y,m,1), start=(first.getDay()+6)%7, days=new Date(y,m+1,0).getDate();
  for(let i=0;i<start;i++)cells+="<span></span>";
  for(let d=1;d<=days;d++){const iso=new Date(y,m,d).toISOString().slice(0,10), past=d<now.getDate();
    cells+=`<span class="cal-day ${booked.has(iso)?"booked":""} ${past?"past":""}" ${booked.has(iso)?'title="Terisi (demo)"':""}>${d}</span>`}
  const monthName=first.toLocaleDateString("id-ID",{month:"long",year:"numeric"});
  return `<div class="calendar" aria-label="Ketersediaan ${monthName} (demo)"><h3>Ketersediaan — ${monthName}</h3>
    <div class="cal-head">${["Sen","Sel","Rab","Kam","Jum","Sab","Min"].map(d=>`<span>${d}</span>`).join("")}</div>
    <div class="cal-grid">${cells}</div><p class="muted small"><span class="dot booked"></span> Terisi · <span class="dot free"></span> Tersedia (data demo)</p></div>`;
}
function mapHTML(p){
  return `<div class="map" role="img" aria-label="Peta ilustrasi lokasi ${p.name} di ${p.area}, ${p.distJam} kilometer ke Jam Gadang, ${p.distNgarai} kilometer ke Ngarai Sianok">
    <svg viewBox="0 0 400 220" aria-hidden="true"><rect width="400" height="220" fill="#dcead9"/>
    <path d="M0 160 C90 120 150 190 230 150 S360 90 400 110 L400 220 L0 220Z" fill="#b7d3ae"/>
    <path d="M0 60 C120 90 260 30 400 70" stroke="#fff" stroke-width="14" fill="none"/>
    <path d="M60 220 C120 140 200 120 330 40" stroke="#fff" stroke-width="10" fill="none"/>
    <circle cx="200" cy="105" r="10" fill="#e86a2c"/><circle cx="200" cy="105" r="20" fill="#e86a2c" opacity=".25"/>
    <text x="200" y="88" text-anchor="middle" font-size="13" font-weight="700" fill="#135c49">${p.name}</text>
    <circle cx="330" cy="42" r="6" fill="#135c49"/><text x="330" y="30" text-anchor="middle" font-size="11" fill="#333">Jam Gadang · ${p.distJam} km</text>
    <circle cx="70" cy="180" r="6" fill="#135c49"/><text x="70" y="202" text-anchor="middle" font-size="11" fill="#333">Ngarai Sianok · ${p.distNgarai} km</text></svg>
    <p class="muted small">Peta ilustrasi (demo), bukan peta presisi.</p></div>`;
}
function viewDetail(id){
  const p=PROPERTIES.find(x=>x.id===id)||PROPERTIES[0];
  const nights=Math.max(1,nightsBetween(search.checkin,search.checkout)), price=calcPrice(p,nights);
  const fav=favorites.has(p.id);
  const waText=encodeURIComponent(`Halo, saya tertarik menginap di ${p.name} (${p.area}) tanggal ${search.checkin} s.d. ${search.checkout} untuk ${search.guests} tamu. Masih tersedia? (demo)`);
  main.innerHTML=`<section class="wrap section page">
    <button class="link" data-nav="list">← Kembali ke daftar</button>
    <div class="detail-head"><div><h1>${p.name}</h1>
      <p class="muted">★ ${p.rating} (${p.reviews} ulasan) · 📍 ${p.area}, Bukittinggi · ${p.type} · data demo</p></div>
      <button class="btn btn-ghost" data-fav="${p.id}" aria-pressed="${fav}">${fav?"♥ Tersimpan":"♡ Simpan"}</button></div>
    <div class="gallery reveal"><img class="gal-main" id="galMain" src="${p.gallery[0]}" alt="Foto ilustrasi utama ${p.name}">
      <div class="gal-thumbs">${p.gallery.map((g,i)=>`<button data-gal="${g}" aria-label="Lihat foto ${i+1} ${p.name}"><img src="${g}" alt="" loading="lazy"></button>`).join("")}</div></div>
    <div class="detail-layout"><div>
      <h2>Tentang tempat ini</h2><p>${p.desc}</p>
      <p class="muted">${p.guests} tamu · ${p.bedrooms} kamar tidur · ${p.baths} kamar mandi · check-in 14.00 · check-out 12.00</p>
      <h2>Fasilitas</h2><ul class="fac-grid">${p.facilities.map(f=>`<li>✓ ${f}</li>`).join("")}</ul>
      <h2>Lokasi</h2>${mapHTML(p)}
      ${calendarHTML(p)}
      <h2>Aturan rumah</h2><ul class="rules"><li>Check-in mulai 14.00, check-out maks. 12.00 WIB</li>
      <li>Dilarang merokok di dalam kamar</li><li>Tamu tambahan wajib lapor tuan rumah</li><li>Jaga ketenangan setelah 22.00</li></ul>
      <h2>Ulasan tamu</h2><div class="grid grid-3">${REVIEWS.map(r=>`<blockquote class="review"><p class="stars">${stars(r.stars)}</p><p>“${r.text}”</p><footer>${r.name} · ${r.when}</footer></blockquote>`).join("")}</div>
    </div>
    <aside class="book-box reveal" aria-label="Kotak pemesanan">
      <p class="price">${p.was?`<s>${rupiah(p.was)}</s> `:""}<strong>${rupiah(p.price)}</strong> <span>/malam</span></p>
      <form id="bookForm">
        <label>Check-in<input type="date" name="checkin" value="${search.checkin}" min="${todayPlus(0)}" required></label>
        <label>Check-out<input type="date" name="checkout" value="${search.checkout}" min="${todayPlus(1)}" required></label>
        <label>Tamu<select name="guests">${[1,2,3,4,5,6,7,8].map(n=>`<option ${search.guests===n?"selected":""}>${n}</option>`).join("")}</select></label>
        <div class="price-lines" id="priceLines"></div>
        <button class="btn btn-primary btn-block" type="submit">Pesan sekarang</button>
      </form>
      <a class="btn btn-wa btn-block" href="https://wa.me/${WA_DEMO}?text=${waText}" target="_blank" rel="noopener">Chat WhatsApp (demo)</a>
      <p class="muted small">Belum ada pembayaran sungguhan — ini simulasi demo. Batal gratis s.d. 3 hari sebelum check-in.</p>
    </aside></div></section>`;
  bindCommon(); reveal();
  document.querySelectorAll("[data-gal]").forEach(b=>b.addEventListener("click",()=>{$("#galMain").src=b.dataset.gal}));
  const upd=()=>{const f=new FormData($("#bookForm"));const n=nightsBetween(f.get("checkin"),f.get("checkout"));
    if(n<1){$("#priceLines").innerHTML=`<p class="err">Check-out harus setelah check-in.</p>`;return}
    const pr=calcPrice(p,n);
    $("#priceLines").innerHTML=`<p><span>${rupiah(p.price)} × ${n} malam</span><span>${rupiah(pr.subtotal)}</span></p>
      <p><span>Biaya layanan (5%)</span><span>${rupiah(pr.service)}</span></p>
      <p><span>Pajak (10%)</span><span>${rupiah(pr.tax)}</span></p>
      <p class="total"><span>Total</span><span>${rupiah(pr.total)}</span></p>`};
  $("#bookForm").addEventListener("change",upd); upd();
  $("#bookForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);
    search.checkin=f.get("checkin");search.checkout=f.get("checkout");search.guests=+f.get("guests");
    if(nightsBetween(search.checkin,search.checkout)<1){toast("Tanggal tidak valid");return}
    if(search.guests>p.guests){toast(`Maksimal ${p.guests} tamu untuk ${p.name}`);return}
    viewCheckout(p)});
}
function viewCheckout(p){
  const nights=nightsBetween(search.checkin,search.checkout), pr=calcPrice(p,nights);
  main.innerHTML=`<section class="wrap section page narrow">
    <button class="link" data-detail="${p.id}">← Kembali ke ${p.name}</button>
    <h1>Ringkasan pesanan</h1>
    <div class="summary reveal"><img src="${p.img}" alt=""><div><h2>${p.name}</h2>
      <p class="muted">${p.area} · ★ ${p.rating} (${p.reviews} ulasan)</p>
      <p>${search.checkin} → ${search.checkout} · ${nights} malam · ${search.guests} tamu</p></div></div>
    <div class="price-lines box">
      <p><span>${rupiah(p.price)} × ${nights} malam</span><span>${rupiah(pr.subtotal)}</span></p>
      <p><span>Biaya layanan (5%)</span><span>${rupiah(pr.service)}</span></p>
      <p><span>Pajak (10%)</span><span>${rupiah(pr.tax)}</span></p>
      <p class="total"><span>Total bayar</span><span>${rupiah(pr.total)}</span></p></div>
    <form id="payForm" class="form-card">
      <h2>Data pemesan</h2>
      <label>Nama lengkap<input name="name" required value="${user?user.name:""}" autocomplete="name" placeholder="Nama sesuai KTP"></label>
      <label>Nomor WhatsApp<input name="phone" required inputmode="tel" autocomplete="tel" placeholder="08xxxxxxxxxx" pattern="[0-9+ ]{9,16}"></label>
      <fieldset><legend>Metode pembayaran (simulasi)</legend>
        ${["Transfer bank","E-wallet","Bayar di lokasi"].map((m,i)=>`<label class="check"><input type="radio" name="method" value="${m}" ${i===0?"checked":""}> ${m}</label>`).join("")}
      </fieldset>
      <button class="btn btn-primary btn-block" type="submit">Konfirmasi pesanan — ${rupiah(pr.total)}</button>
      <p class="muted small">Demo: tidak ada pembayaran atau data yang dikirim ke server. Pesanan tersimpan di perangkat ini saja.</p>
    </form></section>`;
  bindCommon(); reveal();
  $("#payForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);
    const code="HB-DEMO-"+Math.random().toString(36).slice(2,8).toUpperCase();
    orders.unshift({code,propertyId:p.id,name:p.name,img:p.img,checkin:search.checkin,checkout:search.checkout,guests:search.guests,total:pr.total,method:f.get("method"),guest:f.get("name"),status:"Menunggu konfirmasi"});
    store.set("orders",orders); toast("Pesanan demo dibuat: "+code); viewOrders();});
}
function viewOrders(){
  main.innerHTML=`<section class="wrap section page"><h1>Pesanan saya</h1>
  ${orders.length?orders.map((o,i)=>`<article class="order reveal"><img src="${o.img}" alt="">
    <div><h2>${o.name}</h2><p class="muted">Kode ${o.code} · ${o.checkin} → ${o.checkout} · ${o.guests} tamu</p>
    <p>${o.method} · <strong>${rupiah(o.total)}</strong></p>
    <p>Status: <span class="status ${o.status==="Dibatalkan"?"cancelled":""}">${o.status}</span></p></div>
    ${o.status!=="Dibatalkan"?`<button class="btn btn-ghost" data-cancel="${i}">Batalkan</button>`:""}</article>`).join("")
  :`<div class="empty reveal"><h2>Belum ada pesanan</h2><p>Pesanan demo yang kamu buat akan tersimpan di sini, tetap ada setelah halaman dimuat ulang.</p><button class="btn btn-primary" data-nav="list">Cari homestay</button></div>`}
  </section>`;
  bindCommon(); reveal();
  document.querySelectorAll("[data-cancel]").forEach(b=>b.addEventListener("click",()=>{
    orders[+b.dataset.cancel].status="Dibatalkan";store.set("orders",orders);toast("Pesanan dibatalkan (demo)");viewOrders()}));
}
function viewFavorites(){
  const favs=PROPERTIES.filter(p=>favorites.has(p.id));
  main.innerHTML=`<section class="wrap section page"><h1>Favorit saya</h1>
  ${favs.length?`<div class="grid">${favs.map(card).join("")}</div>`
  :`<div class="empty reveal"><h2>Belum ada favorit</h2><p>Ketuk hati pada homestay untuk menyimpannya. Favorit tersimpan di perangkat ini.</p><button class="btn btn-primary" data-nav="list">Jelajahi homestay</button></div>`}
  </section>`; bindCommon(); reveal();
}
function viewAccount(){
  main.innerHTML=`<section class="wrap section page narrow"><h1>Akun</h1>
  ${user?`<div class="form-card reveal"><p>Halo, <strong>${user.name}</strong></p><p class="muted">${user.email} · akun demo lokal</p>
    <button class="btn btn-ghost" id="logout">Keluar</button></div>`
  :`<form id="loginForm" class="form-card reveal"><h2>Masuk / daftar (demo)</h2>
    <label>Nama<input name="name" required autocomplete="name" placeholder="Nama kamu"></label>
    <label>Email<input name="email" type="email" required autocomplete="email" placeholder="nama@email.com"></label>
    <button class="btn btn-primary btn-block" type="submit">Masuk</button>
    <p class="muted small">Demo lokal: tanpa kata sandi, data hanya tersimpan di perangkat ini.</p></form>`}
  <div class="form-card reveal"><h2>Bantuan & chat</h2>
    <p>Butuh bantuan memilih homestay atau atur tur Ngarai Sianok?</p>
    <a class="btn btn-wa" href="https://wa.me/${WA_DEMO}?text=${encodeURIComponent("Halo Homestay Bukittinggi (demo), saya butuh bantuan.")}" target="_blank" rel="noopener">Chat WhatsApp (demo)</a></div>
  </section>`; bindCommon(); reveal();
  const lf=$("#loginForm"); if(lf)lf.addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);
    user={name:f.get("name"),email:f.get("email")};store.set("user",user);syncChrome();toast("Selamat datang, "+user.name);viewAccount()});
  const lo=$("#logout"); if(lo)lo.addEventListener("click",()=>{user=null;store.set("user",null);syncChrome();viewAccount()});
}
function reveal(){const els=document.querySelectorAll(".reveal");
  if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion: reduce)").matches){els.forEach(e=>e.classList.add("in"));return}
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.08});
  els.forEach(e=>io.observe(e));}
function bindCommon(){
  document.querySelectorAll("[data-nav]").forEach(b=>b.onclick=()=>nav(b.dataset.nav));
  document.querySelectorAll("[data-detail]").forEach(b=>b.onclick=()=>{viewDetail(b.dataset.detail);scrollTo({top:0})});
  document.querySelectorAll("[data-area]").forEach(b=>b.onclick=()=>{filters.area=b.dataset.area;viewList();scrollTo({top:0})});
  document.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{const id=b.dataset.fav;
    favorites.has(id)?favorites.delete(id):favorites.add(id);
    store.set("favorites",[...favorites]);syncChrome();
    toast(favorites.has(id)?"Ditambah ke favorit":"Dihapus dari favorit");
    const cur=main.querySelector("h1")?.textContent;
    if(cur==="Favorit saya")viewFavorites(); else if(b.closest(".detail-head"))viewDetail(id);
    else{b.classList.toggle("on",favorites.has(id));b.setAttribute("aria-pressed",favorites.has(id))}});
}
function nav(v){({home:viewHome,list:viewList,orders:viewOrders,favorites:viewFavorites,account:viewAccount}[v]||viewHome)();scrollTo({top:0});
  document.querySelectorAll(".tabbar button,.topnav button").forEach(b=>b.classList.toggle("active",b.dataset.nav===v))}
bindCommon(); syncChrome(); viewHome();
}
