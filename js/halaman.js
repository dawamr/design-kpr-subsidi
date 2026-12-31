/* js/halaman.js — Halaman galeri (home), panduan, dan detail/overview per desain.
   Bagian dari Galeri Desain Rumah KPR Subsidi. Script klasik, dimuat berurutan dari index.html;
   urutan muat penting karena file-file ini berbagi scope global. */
"use strict";
/* ============================================================ HOME */
var filterState={q:"",lot:"semua",style:"semua",budget:"semua"};
function budgetBucket(d){
  var b=totalBudget(d),mid=(b[0]+b[1])/2,c=modeCount();
  if(mid<35*c)return"hemat"; if(mid<=60*c)return"menengah"; return"premium";
}
function filtered(){
  return DESIGNS.filter(function(d){
    if(filterState.lot!=="semua"&&lotLabel(d)!==filterState.lot)return false;
    if(filterState.style!=="semua"&&d.style!==filterState.style)return false;
    if(filterState.budget!=="semua"&&budgetBucket(d)!==filterState.budget)return false;
    if(filterState.q){
      var hay=(d.name+" "+d.style+" "+lotLabel(d)+" "+d.tagline).toLowerCase();
      if(hay.indexOf(filterState.q.toLowerCase())<0)return false;
    }
    return true;
  });
}
function cardHTML(d){
  var t=totalLot(d),b=totalBudget(d),c=modeCount();
  return '<article class="card">'+
    '<div class="card-art"><a href="'+designHref(d,"overview")+'" tabindex="-1" aria-hidden="true">'+facadeSVG(d)+'</a>'+
      '<span class="badge">Tipe '+totalTypeLabel(d)+(c===2?" · 2 unit":"")+'</span><span class="badge style">'+esc(d.style)+'</span></div>'+
    '<div class="card-body"><h3><a href="'+designHref(d,"overview")+'">'+esc(d.name)+'</a></h3><p class="desc">'+esc(d.tagline)+'</p>'+
    '<div class="spec-row"><span>Lahan'+(c===2?" gabungan":"")+' <b>'+t[0]+'×'+t[1]+' m ('+(t[0]*t[1])+' m²)</b></span>'+
    '<span><b>'+bedCount(d)+'</b> KT</span><span><b>'+roomCount(d,"bath")+'</b> KM</span>'+
    '<span>Bangunan'+(c===2?" total":"")+' <b>'+(36*c)+' m²</b></span>'+
    (c===2?'<span>Per unit <b>'+lotLabel(d)+' · '+d.lot[0]+'×'+d.lot[1]+' m</b></span>':"")+'</div>'+
    '<div class="budget"><span>Perkiraan renovasi'+(c===2?" gabungan 2 unit":"")+'*</span><b>'+rp(b[0])+'–'+rp(b[1])+'</b></div>'+
    '<div class="card-actions">'+
      '<a class="btn primary" href="'+designHref(d,"overview")+'">Lihat Desain</a>'+
      '<a class="btn" href="'+designHref(d,"2d")+'">Denah 2D</a>'+
      '<a class="btn" href="'+designHref(d,"3d")+'">Model 3D</a>'+
    '</div></div></article>';
}
function renderHome(app){
  var styles=[];DESIGNS.forEach(function(d){if(styles.indexOf(d.style)<0)styles.push(d.style);});
  var featured=DESIGNS[1];
  app.innerHTML=
  '<section class="hero"><div class="hero-grid"><div>'+
    '<span class="eyebrow">Rumah subsidi tipe 36 · 1 rumah atau 2 rumah sekaligus</span>'+
    '<h1>Inspirasi desain rumah subsidi, <span class="hl">lihat denahnya</span>, <span class="hl2">putar model 3D-nya</span>.</h1>'+
    '<p class="lede">Galeri referensi untuk pemilik (atau calon pemilik) rumah KPR subsidi tipe 36. Setiap desain punya denah 2D interaktif dan model 3D yang digenerate dari data ruangan yang sama — jadi yang Anda lihat di denah persis yang Anda putar di 3D. Sedang mempertimbangkan mengambil <b>2 rumah sekaligus</b>, sampingan atau depan–belakang? Pilih konfigurasinya di bawah: kartu, denah, dan model 3D semuanya ikut berubah.</p>'+
    '<div class="hero-cta"><a class="btn primary" href="#galeri" data-scroll="galeri">Jelajahi Galeri</a>'+
    '<a class="btn" href="#/aset">Katalog Aset 3D</a>'+
    '<a class="btn" href="#/panduan">Cara Membaca Denah</a></div>'+
    '<div class="hero-stats"><div><b>'+DESIGNS.length+' desain</b><span>6 gaya berbeda</span></div>'+
    '<div><b>'+(unitMode==="1"?"36/60 &amp; 36/72":"72/120 &amp; 72/144")+'</b><span>'+
      (unitMode==="1"?"dua tipe lahan per unit":unitMode==="samping"?"gabungan 2 unit sampingan":"gabungan 2 unit depan–belakang")+'</span></div>'+
    '<div><b>'+(unitMode==="1"?"1 Rumah":unitMode==="samping"?"Sampingan":"Depan–Belakang")+'</b><span>konfigurasi terpilih</span></div></div>'+
  '</div><figure class="hero-art" style="margin:0">'+facadeSVG(featured,"Ilustrasi fasad "+featured.name)+
    '<figcaption><span><b>'+esc(featured.name)+'</b> · '+esc(featured.style)+'</span><span>Tipe '+totalTypeLabel(featured)+' · '+MODES[unitMode].label+'</span></figcaption></figure>'+
  '</div></section>'+

  '<section class="section" id="galeri"><div class="section-head"><div><h2>Galeri Desain</h2>'+
  '<p>Pilih dulu konfigurasinya — 1 rumah, 2 rumah sampingan, atau 2 rumah depan–belakang — lalu saring berdasarkan tipe lahan per unit, gaya, dan kisaran budget renovasi. Angka di kartu mengikuti konfigurasi terpilih.</p></div></div>'+
  modePickerHTML(false)+

  '<div class="filters" role="search">'+
    '<div class="field"><label for="f-q">Cari desain</label><input id="f-q" type="search" placeholder="mis. japandi, tropis, 36/72…" value="'+esc(filterState.q)+'"></div>'+
    '<div class="field"><label for="f-lot">Tipe lahan per unit</label><select id="f-lot">'+
      '<option value="semua">Semua tipe</option><option value="36/60">36/60 (6×10 m)</option><option value="36/72">36/72 (6×12 m)</option></select></div>'+
    '<div class="field"><label for="f-style">Gaya desain</label><select id="f-style"><option value="semua">Semua gaya</option>'+
      styles.map(function(s){return '<option value="'+esc(s)+'">'+esc(s)+'</option>';}).join("")+'</select></div>'+
    '<div class="field"><label for="f-budget">Budget renovasi'+(modeCount()===2?" gabungan":"")+'*</label><select id="f-budget">'+
      '<option value="semua">Semua kisaran</option><option value="hemat">Hemat (di bawah ±Rp'+(35*modeCount())+' jt)</option>'+
      '<option value="menengah">Menengah (±Rp'+(35*modeCount())+'–'+(60*modeCount())+' jt)</option><option value="premium">Premium (di atas ±Rp'+(60*modeCount())+' jt)</option></select></div>'+
  '</div><p class="result-note" id="result-note"></p><div id="grid"></div></section>'+

  '<section class="section"><div class="section-head"><div><h2>Cara Memakai Galeri Ini</h2></div></div>'+
  '<div class="how">'+
    '<article><span class="num">01</span><h3>Samakan tipe lahan &amp; konfigurasi</h3><p>Cek sertifikat / denah perumahan Anda: 36/60 berarti bangunan 36 m² di lahan 60 m² (umumnya 6×10 m), 36/72 di lahan 72 m² (6×12 m). Mengambil dua unit sekaligus? Pilih mode sampingan atau depan–belakang di atas — denah dan 3D akan menampilkan kedua unitnya.</p></article>'+
    '<article><span class="num">02</span><h3>Uji denahnya di 2D</h3><p>Klik tiap ruangan untuk melihat ukuran dan luasnya. Nyalakan furnitur untuk membayangkan kasur, sofa, dan kitchen set benar-benar muat atau tidak.</p></article>'+
    '<article><span class="num">03</span><h3>Rasakan ruangnya di 3D</h3><p>Putar modelnya, sembunyikan atap, dan potong dinding depan untuk melihat interior seperti rumah boneka (dollhouse).</p></article>'+
  '</div>'+
  '<div class="note"><b>Catatan penting:</b> semua desain, denah, dan angka biaya di halaman ini adalah <b>referensi inspirasi</b> dengan label perkiraan — <b>bukan gambar kerja konstruksi</b>. Sebelum renovasi, cek aturan perumahan/pengembang dan perizinan setempat (PBG/renovasi), jangan mengubah struktur utama (kolom, balok, dinding penopang) tanpa pendampingan tenaga ahli, dan minta RAB tertulis dari tukang/kontraktor untuk angka pastinya.</div>'+
  '</section>'+
  '<footer>Galeri Desain Rumah KPR Subsidi — prototype referensi. Ilustrasi fasad, denah, dan model 3D digenerate prosedural dari satu data per desain; *estimasi renovasi adalah perkiraan kasar fasad + interior ringan di luar harga rumah, dapat berbeda menurut kota, material, dan kondisi bangunan.</footer>';

  var mpNote=wireModePicker(app,function(){gotoMode("#/?"+modeQuery());});
  if(mpNote)mpNote.innerHTML=
    unitMode==="1"?"Mode <b>1 Rumah</b>: kartu menampilkan satu unit tipe 36/60 (6×10 m) atau 36/72 (6×12 m).":
    unitMode==="samping"?"Mode <b>2 Rumah Sampingan</b>: 36/60 menjadi <b>72/120</b> (lahan gabungan 12×10 m) dan 36/72 menjadi <b>72/144</b> (12×12 m). Kamar, kamar mandi, dan perkiraan renovasi di kartu adalah total kedua unit.":
    "Mode <b>2 Rumah Depan–Belakang</b>: 36/60 menjadi <b>72/120</b> (lahan gabungan 6×20 m) dan 36/72 menjadi <b>72/144</b> (6×24 m). Kamar, kamar mandi, dan perkiraan renovasi di kartu adalah total kedua unit; unit belakang diakses lewat koridor samping.";
  document.getElementById("f-lot").value=filterState.lot;
  document.getElementById("f-style").value=filterState.style;
  document.getElementById("f-budget").value=filterState.budget;
  function update(){
    var list=filtered();
    document.getElementById("result-note").textContent=
      (list.length===DESIGNS.length?("Menampilkan semua "+list.length+" desain"):
      ("Menampilkan "+list.length+" dari "+DESIGNS.length+" desain"))+
      " · konfigurasi "+MODES[unitMode].label+".";
    document.getElementById("grid").innerHTML=list.length?
      '<div class="grid">'+list.map(cardHTML).join("")+'</div>':
      '<div class="empty"><b>Tidak ada desain yang cocok.</b><br>Coba longgarkan filter atau kata kuncinya.<br><br><button class="btn" id="reset-filter">Reset Filter</button></div>';
    var rb=document.getElementById("reset-filter");
    if(rb)rb.onclick=function(){filterState={q:"",lot:"semua",style:"semua",budget:"semua"};renderHome(app);};
  }
  document.getElementById("f-q").addEventListener("input",function(e){filterState.q=e.target.value;update();});
  document.getElementById("f-lot").addEventListener("change",function(e){filterState.lot=e.target.value;update();});
  document.getElementById("f-style").addEventListener("change",function(e){filterState.style=e.target.value;update();});
  document.getElementById("f-budget").addEventListener("change",function(e){filterState.budget=e.target.value;update();});
  var sc=app.querySelector("[data-scroll]");
  if(sc)sc.addEventListener("click",function(e){e.preventDefault();
    document.getElementById("galeri").scrollIntoView({behavior:"smooth"});});
  update();
}

/* ============================================================ PANDUAN */
function renderGuide(app){
  app.innerHTML='<a class="crumb" href="#/?'+modeQuery()+'">← Kembali ke galeri</a>'+
  '<h1 style="font-size:clamp(28px,4.4vw,42px);margin:6px 0 10px">Panduan Membaca Denah &amp; Merencanakan Renovasi</h1>'+
  '<p class="lede">Hal-hal praktis sebelum meniru desain apa pun dari galeri ini.</p>'+
  '<div class="how">'+
  '<article><span class="num">UKURAN</span><h3>Arti tipe 36/60 dan 36/72</h3><p>Angka pertama luas bangunan (36 m², umumnya 6×6 m), angka kedua luas lahan. 36/60 = lahan 6×10 m, 36/72 = 6×12 m. Lebar muka umumnya sama-sama 6 m; bedanya di kedalaman halaman depan dan belakang.</p></article>'+
  '<article><span class="num">DENAH</span><h3>Membaca denah 2D</h3><p>Bagian bawah denah adalah sisi jalan. Klik ruangan untuk ukuran persisnya (mis. 3×3 m = 9 m²). Patokan cepat: kamar 2,5×3 m cukup untuk kasur double + lemari kecil; di bawah itu terasa sempit.</p></article>'+
  '<article><span class="num">BUDGET</span><h3>Angka renovasi itu perkiraan</h3><p>Kisaran di galeri mencakup fasad, kanopi, kitchen set, dan interior ringan — bukan harga rumah dan bukan RAB. Harga material dan upah berbeda antar kota; selalu minta rincian tertulis sebelum mulai.</p></article>'+
  '<article><span class="num">ATURAN</span><h3>Cek aturan perumahan dulu</h3><p>Banyak perumahan subsidi mengatur pagar, kanopi, warna fasad, dan batas pengembangan (GSB). Tanyakan ke pengembang/pengurus lingkungan dan urus perizinan renovasi yang berlaku di daerah Anda.</p></article>'+
  '<article><span class="num">STRUKTUR</span><h3>Jangan asal bongkar dinding</h3><p>Dinding pada rumah subsidi bisa ikut menopang atap. Menggeser pintu/jendela kecil biasanya aman, tetapi membongkar dinding antar ruangan harus dicek tenaga ahli terlebih dahulu.</p></article>'+
  '<article><span class="num">2 UNIT</span><h3>Mengambil 2 rumah sekaligus</h3><p>Cukup umum orang mengambil dua unit berdampingan (sampingan) atau depan–belakang: digabung jadi rumah besar 72 m², satu dihuni satu dikontrakkan, untuk orang tua/anak, atau satu unit untuk usaha. Di galeri ini pilih mode <b>2 Rumah Sampingan</b> atau <b>2 Rumah Depan–Belakang</b> untuk melihat denah dan model 3D kedua unitnya.</p></article>'+
  '<article><span class="num">SAMPINGAN</span><h3>Kelebihan &amp; catatan sampingan</h3><p>Keduanya menghadap jalan, jadi mudah dipisah, dikontrakkan, atau digabung dengan membuka sekat di dinding bersama. Catatannya: dinding bersama meneruskan suara, dan membuka sekat antarunit harus dicek struktur serta aturan perumahannya dulu.</p></article>'+
  '<article><span class="num">DEPAN–BELAKANG</span><h3>Kelebihan &amp; catatan depan–belakang</h3><p>Unit belakang lebih privat dan tenang, cocok untuk orang tua/anak atau kontrakan jangka panjang. Tetapi unit belakang <b>tidak punya akses jalan langsung</b>: perlu koridor samping melewati lahan unit depan (memakan halaman/carport), parkir mobil di belakang umumnya sulit, dan jalur air/listriknya lebih panjang.</p></article>'+
  '<article><span class="num">PEMBIAYAAN</span><h3>Cek skema KPR 2 unit ke bank/developer</h3><p>Jangan berasumsi kedua unit bisa dibiayai skema subsidi atas nama yang sama. Ketentuan subsidi umumnya terkait kepemilikan rumah pertama dan penghunian, sehingga unit kedua bisa jadi harus komersial atau atas nama pasangan/keluarga. Tanyakan tertulis ke bank penyalur dan developer, dan cek aturan yang berlaku, sebelum memutuskan.</p></article>'+
  '<article><span class="num">BERTAHAP</span><h3>Renovasi bertahap itu wajar</h3><p>Urutan yang umum: amankan atap &amp; saluran air, lalu dapur dan kamar mandi, baru fasad dan dekorasi. Desain di galeri ini disusun agar bisa dikerjakan per tahap.</p></article>'+
  '</div><div class="note"><b>Pengingat:</b> halaman ini referensi inspirasi, bukan gambar kerja konstruksi. Untuk pelaksanaan, gunakan gambar dan perhitungan dari arsitek/insinyur atau kontraktor tepercaya.</div>'+
  '<footer><a href="#/">← Lihat semua desain</a></footer>';
}

/* ============================================================ DETAIL */
function detailShell(d,tab,inner){
  var idx=DESIGNS.indexOf(d);
  var prev=DESIGNS[(idx-1+DESIGNS.length)%DESIGNS.length];
  var next=DESIGNS[(idx+1)%DESIGNS.length];
  function tabLink(key,label){
    return '<a href="'+designHref(d,key)+'" class="'+(tab===key?"active":"")+'" '+(tab===key?'aria-current="page"':"")+'>'+label+'</a>';
  }
  var t=totalLot(d);
  return '<a class="crumb" href="#/?'+modeQuery()+'">← Kembali ke galeri</a>'+
  '<div class="detail-head"><div><div class="tags"><span class="tag">'+MODES[unitMode].label+'</span>'+
  '<span class="tag">Tipe '+totalTypeLabel(d)+'</span>'+
  '<span class="tag">'+esc(d.style)+'</span><span class="tag">Lahan '+(modeCount()===2?"gabungan ":"")+t[0]+'×'+t[1]+' m</span>'+
  (modeCount()===2?'<span class="tag">Per unit '+lotLabel(d)+' · '+d.lot[0]+'×'+d.lot[1]+' m</span>':"")+'</div>'+
  '<h1>'+esc(d.name)+'</h1><p class="lede" style="margin:0">'+esc(d.tagline)+'</p></div>'+
  '<button class="btn" id="copy-summary">Salin Ringkasan</button></div>'+
  modePickerHTML(true)+
  '<nav class="tabs" aria-label="Tampilan desain">'+tabLink("overview","Overview")+tabLink("2d","Denah 2D")+tabLink("3d","Model 3D")+'</nav>'+
  inner+
  '<div class="pager"><a href="'+designHref(prev,"overview")+'">← '+esc(prev.name)+'</a>'+
  '<a href="'+designHref(next,"overview")+'">'+esc(next.name)+' →</a></div>'+
  '<footer>Referensi inspirasi — bukan gambar kerja konstruksi. Estimasi biaya bersifat perkiraan; cek aturan perumahan dan perizinan setempat sebelum renovasi.</footer>';
}
function wireDetail(app,d,tab){
  var note=wireModePicker(app,function(){gotoMode(designHref(d,tab));});
  if(note)note.innerHTML=modeNoteText(d);
  wireCopy(d);
}
function wireCopy(d){
  var b=document.getElementById("copy-summary");
  if(!b)return;
  b.onclick=function(){
    var rooms=d.rooms.map(function(r){return "- "+r.name+": "+fmt(r.w)+"×"+fmt(r.d)+" m ("+fmt(r.w*r.d)+" m²)";}).join("\n");
    var t=totalLot(d),b=totalBudget(d),c=modeCount();
    var text=d.name+" ("+d.style+") — "+MODES[unitMode].label+", tipe "+totalTypeLabel(d)+
      ", lahan "+(c===2?"gabungan ":"")+t[0]+"×"+t[1]+" m, bangunan "+(c===2?"total ":"")+(36*c)+" m²"+
      (c===2?" (per unit "+lotLabel(d)+", "+d.lot[0]+"×"+d.lot[1]+" m)":"")+"\n"+
      "Perkiraan renovasi"+(c===2?" gabungan 2 unit":"")+": "+rp(b[0])+"–"+rp(b[1])+" (perkiraan, bukan RAB)\nRuangan"+(c===2?" per unit":"")+":\n"+rooms+
      "\nCatatan: referensi inspirasi, bukan gambar kerja konstruksi.";
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(function(){toast("Ringkasan tersalin — siap ditempel ke chat/catatan.");},
        function(){toast("Gagal menyalin otomatis di browser ini.");});
    }else toast("Clipboard tidak tersedia di browser ini.");
  };
}
function toast(msg){
  var t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");
  clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove("show");},2600);
}

function configInfoHTML(d){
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
  }[unitMode];
  function li(items,cls,sign){
    return items.map(function(x){
      return '<li><span class="pm '+cls+'">'+sign+'</span><span>'+esc(x)+'</span></li>';}).join("");
  }
  return '<div class="config-grid">'+
    '<div class="panel"><h3 class="block-title">'+info.title+' — Kelebihan</h3><ul class="plusminus">'+li(info.plus,"","+")+'</ul>'+
    '<h3 class="block-title" style="margin-top:18px">Kekurangan / Catatan</h3><ul class="plusminus">'+li(info.minus,"minus","−")+'</ul></div>'+
    '<div><div class="panel"><h3 class="block-title">Skenario Pemakaian</h3>'+
    '<p style="color:var(--muted);line-height:1.65;margin:0">'+esc(info.use)+'</p></div>'+
    (modeCount()===2?
    '<div class="note" style="margin-top:18px"><b>Catatan pembiayaan 2 unit:</b> jangan berasumsi kedua unit bisa memakai skema KPR subsidi atas nama yang sama. Ketentuan subsidi umumnya terkait kepemilikan rumah pertama dan kewajiban penghunian, sehingga unit kedua mungkin harus memakai skema komersial atau atas nama pasangan/anggota keluarga lain. Ini bukan kepastian hukum — tanyakan tertulis ke bank penyalur dan developer, serta cek aturan yang berlaku, sebelum mengambil keputusan.</div>'
    :'<div class="note" style="margin-top:18px"><b>Mempertimbangkan 2 unit?</b> Ganti konfigurasi di atas ke <b>2 Rumah Sampingan</b> atau <b>2 Rumah Depan–Belakang</b> untuk melihat spesifikasi, denah, dan model 3D kedua unitnya, termasuk catatan akses dan pembiayaannya.</div>')+
    '</div></div>';
}
function renderOverview(app,d){
  var c=modeCount(),t=totalLot(d),b=totalBudget(d);
  var maxItem=Math.max.apply(null,d.budgetItems.map(function(i){return i[1]*c;}));
  var inner='<div class="overview-grid"><div>'+
    '<figure class="hero-art" style="margin:0">'+facadeSVG(d)+
    '<figcaption><span>Ilustrasi fasad '+esc(d.name)+' · '+MODES[unitMode].label+'</span><span>Atap '+esc(d.roof)+'</span></figcaption></figure>'+
    '<div class="spec-grid">'+
      '<div class="spec"><span>TIPE'+(c===2?" GABUNGAN":"")+'</span><b>'+totalTypeLabel(d)+'</b></div>'+
      '<div class="spec"><span>LAHAN'+(c===2?" GABUNGAN":"")+'</span><b>'+t[0]+' × '+t[1]+' m ('+(t[0]*t[1])+' m²)</b></div>'+
      '<div class="spec"><span>BANGUNAN'+(c===2?" TOTAL":"")+'</span><b>'+(36*c)+' m²</b></div>'+
      '<div class="spec"><span>PERKIRAAN RENOVASI'+(c===2?" GABUNGAN":"")+'*</span><b>'+rp(b[0])+'–'+rp(b[1])+'</b></div>'+
      (c===2?
      '<div class="spec"><span>PER UNIT</span><b>'+lotLabel(d)+' · '+d.lot[0]+'×'+d.lot[1]+' m · 36 m²</b></div>'+
      '<div class="spec"><span>KAMAR TOTAL</span><b>'+bedCount(d)+' KT · '+roomCount(d,"bath")+' KM</b></div>':
      '<div class="spec"><span>KAMAR</span><b>'+bedCount(d)+' KT · '+roomCount(d,"bath")+' KM</b></div>'+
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
    (c===2?'<tr><td><b>Total bangunan 2 unit</b></td><td class="r mono">'+MODES[unitMode].short+'</td><td class="r mono"><b>72 m²</b></td></tr>':"")+
    '</tbody></table>'+
    '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px">'+
    '<a class="btn primary small" href="'+designHref(d,"2d")+'">Buka Denah 2D</a>'+
    '<a class="btn small" href="'+designHref(d,"3d")+'">Buka Model 3D</a></div></div>'+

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
  '</div></div>'+configInfoHTML(d);
  app.innerHTML=detailShell(d,"overview",inner);
  wireDetail(app,d,"overview");
  app.querySelectorAll("[data-room]").forEach(function(b){
    b.onclick=function(){navigate(designHref(d,"2d","ruang="+b.getAttribute("data-room")));};
  });
}
