import { esc, fmt, rp, lotLabel } from "./format.js";
import { MODES, unitCount, totalLot, totalBudget, typeLabel, bedCount, roomCount } from "./mode.js";
import { facadeSVG } from "./fasad.js";
import { designUrl } from "./url.js";

function configInfoHTML(mode){
  var info={
    "1":{title:"Konfigurasi 1 Rumah",
      plus:["Biaya awal, cicilan, dan perawatan hanya satu unit — paling ringan untuk rumah pertama.",
            "Akses jalan langsung, carport dan taman depan utuh untuk satu keluarga.",
            "Renovasi bisa bertahap mengikuti budget tanpa memikirkan unit kedua."],
      minus:["Ruang terbatas 36 m²; keluarga yang bertambah cepat terasa sempit.",
             "Pengembangan hanya bisa ke halaman belakang yang sempit (cek aturan perumahan)."],
      use:"Keluarga kecil 3–4 orang, rumah pertama, atau yang ingin cicilan seringan mungkin dulu lalu renovasi bertahap."},
    "samping":{title:"Konfigurasi 2 Rumah Sampingan",
      plus:["Kedua unit menghadap jalan dan punya carport sendiri — paling fleksibel dipisah atau digabung.",
            "Dinding bersama di tengah: sekat antarunit berpotensi dibuka menjadi satu rumah besar 72 m² (4 KT, 2 KM) dengan fasad lebar 12 m.",
            "Satu unit bisa dikontrakkan/dijadikan usaha sementara unit lain dihuni, tanpa mengganggu akses masing-masing."],
      minus:["Harga, cicilan, pajak, dan perawatan dobel dibanding satu unit.",
             "Dinding bersama meneruskan suara antarunit; privasi akustik perlu diperhatikan, apalagi jika satu unit dikontrakkan.",
             "Membuka sekat antarunit tidak boleh asal bongkar: cek dulu struktur (kolom/balok/dinding penopang) dan aturan pengembang/perizinan."],
      use:"Digabung jadi satu rumah besar, satu dihuni satu dikontrakkan, rumah orang tua/anak persis di sebelah, atau satu unit untuk ruang usaha yang butuh muka jalan."},
    "depanbelakang":{title:"Konfigurasi 2 Rumah Depan–Belakang",
      plus:["Unit belakang lebih privat dan tenang, jauh dari kebisingan jalan.",
            "Lahan gabungan memanjang memberi ruang taman/halaman tengah di antara kedua unit.",
            "Pemisahan zona jelas: unit depan bisa untuk usaha/kontrakan, unit belakang untuk hunian keluarga (atau sebaliknya)."],
      minus:["Unit belakang tidak punya akses jalan langsung: penghuni dan tamunya harus lewat koridor samping di lahan unit depan (lihat denah 2D), yang memakan taman/carport dan mengurangi privasi kedua unit.",
             "Parkir mobil untuk unit belakang umumnya tidak bisa masuk; realistisnya hanya motor lewat koridor.",
             "Jalur air, listrik, dan saluran unit belakang lebih panjang, dan menjual/memisahkan unit belakang kelak lebih rumit karena aksesnya menumpang."],
      use:"Satu kesatuan keluarga besar (orang tua di belakang, anak di depan — atau sebaliknya), kontrakan jangka panjang untuk penyewa yang tidak butuh parkir mobil, atau digabung jadi satu rumah memanjang dengan halaman tengah."}
  }[mode];
  function li(items,cls,sign){
    return items.map(function(x){
      return '<li><span class="pm '+cls+'">'+sign+'</span><span>'+esc(x)+'</span></li>';}).join("");
  }
  return '<div class="config-grid">'+
    '<div class="panel"><h3 class="block-title">'+info.title+' — Kelebihan</h3><ul class="plusminus">'+li(info.plus,"","+")+'</ul>'+
    '<h3 class="block-title" style="margin-top:18px">Kekurangan / Catatan</h3><ul class="plusminus">'+li(info.minus,"minus","−")+'</ul></div>'+
    '<div><div class="panel"><h3 class="block-title">Skenario Pemakaian</h3>'+
    '<p style="color:var(--muted);line-height:1.65;margin:0">'+esc(info.use)+'</p></div>'+
    (unitCount(mode)===2?
    '<div class="note" style="margin-top:18px"><b>Catatan pembiayaan 2 unit:</b> jangan berasumsi kedua unit bisa memakai skema KPR subsidi atas nama yang sama. Ketentuan subsidi umumnya terkait kepemilikan rumah pertama dan kewajiban penghunian, sehingga unit kedua mungkin harus memakai skema komersial atau atas nama pasangan/anggota keluarga lain. Ini bukan kepastian hukum — tanyakan tertulis ke bank penyalur dan developer, serta cek aturan yang berlaku, sebelum mengambil keputusan.</div>'
    :'<div class="note" style="margin-top:18px"><b>Mempertimbangkan 2 unit?</b> Ganti konfigurasi di atas ke <b>2 Rumah Sampingan</b> atau <b>2 Rumah Depan–Belakang</b> untuk melihat spesifikasi, denah, dan model 3D kedua unitnya, termasuk catatan akses dan pembiayaannya.</div>')+
    '</div></div>';
}

export function ringkasanHTML(d,mode,base){
  const link=(tab)=>designUrl(base,d.id,{mode,tab});
  var c=unitCount(mode),t=totalLot(d,mode),b=totalBudget(d,mode);
  var maxItem=Math.max.apply(null,d.budgetItems.map(function(i){return i[1]*c;}));
  var inner='<div class="overview-grid"><div>'+
    '<figure class="hero-art" style="margin:0">'+facadeSVG(d,mode)+
    '<figcaption><span>Ilustrasi fasad '+esc(d.name)+' · '+MODES[mode].label+'</span><span>Atap '+esc(d.roof)+'</span></figcaption></figure>'+
    '<div class="spec-grid">'+
      '<div class="spec"><span>TIPE'+(c===2?" GABUNGAN":"")+'</span><b>'+typeLabel(d,mode)+'</b></div>'+
      '<div class="spec"><span>LAHAN'+(c===2?" GABUNGAN":"")+'</span><b>'+t[0]+' × '+t[1]+' m ('+(t[0]*t[1])+' m²)</b></div>'+
      '<div class="spec"><span>BANGUNAN'+(c===2?" TOTAL":"")+'</span><b>'+(36*c)+' m²</b></div>'+
      '<div class="spec"><span>PERKIRAAN RENOVASI'+(c===2?" GABUNGAN":"")+'*</span><b>'+rp(b[0])+'–'+rp(b[1])+'</b></div>'+
      (c===2?
      '<div class="spec"><span>PER UNIT</span><b>'+lotLabel(d)+' · '+d.lot[0]+'×'+d.lot[1]+' m · 36 m²</b></div>'+
      '<div class="spec"><span>KAMAR TOTAL</span><b>'+bedCount(d,mode)+' KT · '+roomCount(d,"bath",mode)+' KM</b></div>':
      '<div class="spec"><span>KAMAR</span><b>'+bedCount(d,mode)+' KT · '+roomCount(d,"bath",mode)+' KM</b></div>'+
      '<div class="spec"><span>KONFIGURASI</span><b>1 Rumah</b></div>')+
    '</div>'+
    '<div class="panel" style="margin-top:18px"><h3 class="block-title">Tentang Desain Ini</h3>'+
    '<p style="color:var(--muted);line-height:1.65;margin:0 0 14px">'+esc(d.desc)+'</p>'+
    '<ul class="feat">'+d.features.map(function(f){
      return '<li><span class="dot"><svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M4 12.5 9.5 18 20 6" stroke="var(--primary)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span>'+esc(f)+'</span></li>';
    }).join("")+'</ul>'+
    '<p style="margin:16px 0 0;line-height:1.6"><b>Cocok untuk:</b> <span style="color:var(--muted)">'+esc(d.cocok)+'</span></p></div>'+
  '</div><div>'+
    '<div class="panel"><h3 class="block-title">Ruangan'+(c===2?" per Unit":"")+' (klik untuk lihat di denah)</h3>'+
    '<table class="room-table"><thead><tr><th>Ruangan</th><th class="r">Ukuran</th><th class="r">Luas</th></tr></thead><tbody>'+
    d.rooms.map(function(r,i){
      return '<tr><td><button class="room-link" data-room="'+i+'">'+esc(r.name)+'</button></td>'+
      '<td class="r mono">'+fmt(r.w)+'×'+fmt(r.d)+' m</td><td class="r mono">'+fmt(r.w*r.d)+' m²</td></tr>';
    }).join("")+
    '<tr><td><b>Total bangunan'+(c===2?" per unit":"")+'</b></td><td class="r mono">6×6 m</td><td class="r mono"><b>36 m²</b></td></tr>'+
    (c===2?'<tr><td><b>Total bangunan 2 unit</b></td><td class="r mono">'+MODES[mode].short+'</td><td class="r mono"><b>72 m²</b></td></tr>':"")+
    '</tbody></table>'+
    '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px">'+
    '<a class="btn primary small" href="'+link("2d")+'">Buka Denah 2D</a>'+
    '<a class="btn small" href="'+link("3d")+'">Buka Model 3D</a></div></div>'+

    '<div class="panel" style="margin-top:18px"><h3 class="block-title">Rincian Perkiraan Renovasi'+(c===2?" Gabungan 2 Unit":"")+'*</h3>'+
    d.budgetItems.map(function(it){
      return '<div class="bar-row"><span>'+esc(it[0])+(c===2?" (2 unit)":"")+'</span><b class="mono">±'+rp(it[1]*c)+'</b>'+
      '<div class="bar-track"><div class="bar-fill" style="width:'+Math.round(it[1]*c/maxItem*100)+'%"></div></div></div>';
    }).join("")+
    '<p style="color:var(--muted);font-size:13px;line-height:1.6;margin:4px 0 0">*Perkiraan kasar di luar harga rumah'+(c===2?", dihitung dari perkiraan per unit dikali dua":"")+'. Jika kedua unit digabung, sebagian pekerjaan (mis. pagar/kanopi menyatu) bisa lebih hemat; angka sebenarnya tergantung kota, material, dan kondisi bangunan — minta RAB tertulis sebelum mulai.</p></div>'+

    '<div class="panel" style="margin-top:18px"><h3 class="block-title">Palet Warna Fasad</h3><div class="swatches">'+
    [["Dinding",d.palette.wall],["Aksen",d.palette.accent],["Atap",d.palette.roof],["Pintu",d.palette.door]].map(function(s){
      return '<div class="swatch"><i style="background:'+s[1]+'"></i>'+s[0]+'<br><span class="mono">'+s[1]+'</span></div>';
    }).join("")+'</div></div>'+
  '</div></div>'+configInfoHTML(mode);
  return inner;
}
