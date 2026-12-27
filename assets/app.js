window.addEventListener("error",function(e){
  var el=document.getElementById("err");
  el.style.display="block"; el.textContent="Ada yang tersendat: "+(e.message||"unknown error");
});
var REDUCED=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}
function rp(n){return "Rp "+n.toLocaleString("id-ID");}

/* ================= DATA: paket asli biro wisata (harga referensi) ================= */
/* main = landmark utama wilayah; subs = sub-destinasi yang muncul saat wilayah dibuka */
var REGIONS={
 jogja:{name:"Jogja",area:"DI Yogyakarta & Magelang",x:-4,z:9.5,modes:["open","private"],
   grad:"linear-gradient(135deg,#b45309,#f59e0b)",
   shape:[[-4.6,-2.2],[-2.4,-3.4],[0.6,-3.8],[3.4,-3.2],[5.0,-1.4],[4.4,1.2],[2.6,2.6],[0.2,3.4],[-2.6,3.0],[-4.8,1.2]],
   main:{name:"Borobudur",type:"borobudur",desc:"Candi Buddha terbesar di dunia, diselimuti kabut pagi di Magelang."},
   subs:[
     {name:"Prambanan",type:"prambanan",desc:"Menara candi Hindu menjulang, sendratari Ramayana saat senja."},
     {name:"Keraton Jogja",type:"keraton",desc:"Istana Kesultanan Yogyakarta, jantung budaya Jawa."},
     {name:"Taman Sari",type:"tamansari",desc:"Bekas taman air keraton dengan lorong dan kolam pemandian."},
     {name:"Malioboro",type:"malioboro",desc:"Jalan legendaris untuk jalan santai, kuliner, dan oleh-oleh."},
     {name:"Lava Tour Merapi",type:"merapi",desc:"Naik jeep menyusuri jalur lava Gunung Merapi."},
     {name:"Tebing Breksi",type:"breksi",desc:"Tebing bekas tambang berukir dengan panorama kota Jogja."},
     {name:"HeHa Sky View",type:"heha",desc:"Taman langit berteras di Patuk: balon, Sky Glass, Zona Aksi & lampu kota."},
     {name:"Obelix Hills",type:"obelix",desc:"Bukit batu purba Prambanan: gapura pelangi, Casa Mexicana, beanbag & sunset."},
     {name:"Obelix Sea View",type:"seaview",desc:"Tebing karst Giricahyo: amphitheatre mosaik, infinity pool & sunset Samudra Hindia."},
     {name:"Pinus Pengger",type:"pengger",desc:"Hutan pinus Dlingo: tangan raksasa Panca Wara, spot jempol & lampu kota Jogja."},
     {name:"Hutan Pinus Mangunan",type:"mangunan",desc:"Hutan pinus Dlingo: boardwalk menurun, gejog lesung, kabut pagi & amphitheatre bangku lengkung."},
     {name:"Pantai Parangtritis",type:"beach",desc:"Pasir hitam & senja Bantul: tiket terusan Depok, gumuk pasir, seafood & Bukit Paralayang."},
     {name:"Pantai Timang",type:"beach2",desc:"Tebing Gunungkidul: jeep jalur berbatu, gondola kuning 1997, jembatan tali & lobster Pak Sis."},
     {name:"Goa Jomblang",type:"cave",desc:"Luweng Semanu: turun tali manual 60 m ke hutan purba, lorong lumpur & cahaya surga Grubug."},
     {name:"Goa Pindul",type:"cave",desc:"Karangmojo: cave tubing 350 m zona terang–gelap, Soko Guru, cahaya surga & river tubing Sungai Oyo."},
     {name:"Bukit Bintang",type:"viewpoint",desc:"Strip pinggir jalan Hargodumilah: bangku beton, jagung bakar, teras warung & karpet lampu kota Jogja."},
     {name:"Alun-alun Kidul",type:"alkid",desc:"Lapangan selatan Keraton: masangin beringin kembar, odong-odong neon & angkringan lesehan malam."},
     {name:"Pasar Beringharjo",type:"beringharjo",desc:"Pasar batik Malioboro: fasad menara kembar putih tulang, los batik, jamu-rempah, bakpia & es dawet."},
     {name:"Museum Ullen Sentalu",type:"ullen",desc:"Labirin taman Kaliurang: Guwa Sela Giri bawah tanah, Kampung Kambang, Esther Huis & Beukenhof."},
     {name:"Bhumi Merapi",type:"bhumi",desc:"Agrowisata Kaliurang: mini zoo & feeding, Hobbit, Langlang Buana, Santorini mini biru-putih & gondola Venesia."},
     {name:"Ibarbo Park",type:"ibarbo",desc:"Taman wahana Sleman Jl. Magelang KM 14: aviary ±2 ha, Funtown donat pink, Carnival Land bebek, Splash & parade malam."},
     {name:"Suraloka Interactive Zoo",type:"suraloka",desc:"Mini-zoo Kaliurang Jl. Boyong 97: Nocturnal-Aquatic-Reptile indoor, feeding alpaca, aviary, kandang bertumpuk 3 lantai & otter show."},
     {name:"Ledok Sambi",type:"ledok",desc:"Lembah sungai Kaliurang KM 19,2: donasi sukarela, tangga curam, piknik tikar Kali Kuning, flying fox, outbound & camping."},
     {name:"Ratu Boko",type:"ratuboko",desc:"Bukit istana Prambanan: gerbang 3 & 5 pintu, Pembakaran, paseban, pendopo, 35 kolam kaputren, goa & sunset Andrawina."},
     {name:"Candi Ijo",type:"candiijo",desc:"Candi tertinggi Sleman di Sambirejo: 11 teras naik ke timur, candi utama hadap barat, 3 perwara & panorama sawah-runway Adisutjipto."},
     {name:"Pantai Indrayanti",type:"indrayanti",desc:"Teluk pasir putih Gunungkidul: TPR Rp15rb 23 pantai, resto gazebo kanopi putih, Bukit Karang & senja."},
     {name:"Pantai Drini",type:"drini",desc:"Banjarejo Tanjungsari: pulau karang hijau + jembatan putih, laguna timur kano, barat nelayan & rip current, Drini Park, On The Rock & Tomorrow Beach."},
     {name:"Pantai Wediombo",type:"wediombo",desc:"Jepitu Girisubo: teluk sabit barat rindang, TPR Rp8rb juga Jungwok, surfing berpemandu, laguna zamrud 600 m & senja."},
     {name:"Pantai Sadranan",type:"sadranan",desc:"Pulegundes Sidoharjo Tepus: teluk kecil 200 m, TPR Rp15rb 23 pantai QRIS, parkir bus barat, laguna kano-snorkeling & batu karang berhutan."},
     {name:"Pantai Nglambor",type:"nglambor",desc:"Purwodadi Tepus: TPR kawasan Siung-Nglambor-Jogan, parkir atas sempit, ojek turun, laguna snorkeling-kano Rp50rb & batu kura-kura Kalong-Kuntul."},
     {name:"Pantai Siung",type:"siung",desc:"Purwodadi Tepus: TPR kawasan Rp5rb tunai, teluk karang raksasa, panjat tebing, camping & trek Bukit Pengilon-Banyu Tibo."},
     {name:"Pantai Ngobaran",type:"ngobaran",desc:"Kanigoro Saptosari: TPR kawasan Rp8-10rb, bus dikawal ke terminal atas, pelataran Pura Segara Wukir, Prasasti naga-Wisnu, karang alga hijau & Masjid Aolia."},
     {name:"Air Terjun Sri Gethuk",type:"waterfall",desc:"Bleberan Playen Gunungkidul: tiket Rp15rb termasuk Goa Rancang Kencono, gethek drum Sungai Oyo Rp10rb, air terjun 3 tingkat & kolam travertine."},
     {name:"Puncak Segoro",type:"viewpoint",desc:"Wiloso Girikarto Panggang Gunungkidul: bus besar tidak bisa masuk (shuttle Elf), Cliff Bar Rp55rb turun tangga curam, Segoro Hinggil Rp80rb naik inclinator, voucher Rp25rb, villa & senja tebing."},
     {name:"Kalibiru",type:"pengger",desc:"Kulon Progo Menoreh: kini sepi sebagian tutup, tiket Rp10rb + parkir Rp2rb Des 2026, bus besar tidak bisa naik, warung tutup, spot terkunci/berantai, Gardu Pandang 1, Sermo surut & dek sofa."},
     {name:"Pule Payung",type:"pengger",desc:"Soropati Hargotirto Kokap Kulon Progo: tiket Rp20rb, spot termasuk/ekstra konflik, bus besar tanpa parkir, Keranjang Sultan, Café Angkasa robusta, Wolu-Lollipop-Jembatan Surga, wahana harness & Sermo surut."},
     {name:"Waduk Sermo",type:"lake",desc:"Kokap Kulon Progo Menoreh: tiket Rp10rb, perahu Rp10rb min 5 pelampung wajib, camping Bukit Semar Rp15rb, puncak bendungan ditutup, air surut Nov 2026 makam Nggudang terbuka, mi ayam-bakso Pak Giyanto."},
     {name:"Goa Kiskendo",type:"cave",desc:"Jatimulyo Girimulyo Kulon Progo Menoreh 700 mdpl: tiket Rp10rb + parkir motor Rp2rb, bus besar belum terverifikasi, wajah baru dua kepala bertaring & prajurit kera, legenda Subali-Sugriwa, goa licin guano kelelawar sungai bawah tanah, Sumitro terpisah Rp350rb, dawet sambal geblek."},
     {name:"Museum Sonobudoyo",type:"museum",desc:"Pangurakan No.6 utara Alun-Alun: tiket Rp10rb Selasa-Minggu 08.00-21.00 Senin tutup, bus besar uji coba larangan Senopati, pendopo gamelan, Thomas Karsten, Hasta Brata 6 lantai, Saraswati temporer."},
     {name:"Benteng Vredeburg",type:"museum",desc:"Margo Mulyo No.6 Titik Nol: tiket resmi Rp15-25rb buka malam Senin tutup, bus di Ngabean/Menara Kopi, 4 diorama 55 minirama, bastion Jayawisesa-Jayaprayitna, fountain Tirta Abirawa Jum-Min malam."},
     {name:"Taman Pintar",type:"ferris",desc:"Senopati 1-3: Oval-Kotak Rp14-24rb 08.30-16.00 Senin konflik, bus drop Sriwedani parkir Ngabean/Menara Kopi, Koridor Air, Planetarium, Fosil, Dino Adventure."},
     {name:"Jogja Bay",type:"lake2",desc:"Maguwoharjo Sleman: Colorful Adventure 2026, 09.00-16.00, high season Rp85rb, 14 wahana rotasi, South Beach, Brando, Ziggy, Museum Air, parkir ±30 bus."},
     {name:"Candi Sambisari",type:"temple",desc:"Purwomartani Kalasan Sleman: candi Siwa 6,5 m di bawah tanah, tiket resmi Rp9.750 dibulatkan Rp10rb, dinding putih 50x48 m, 3 perwara reruntuhan barat, utama andesit gelap hadap barat, lingga-yoni bercerat naga."},
     {name:"Candi Kalasan",type:"temple",desc:"Kalibening Tirtomartani Sleman sisi selatan Jl. Solo: Tarabhavana Tara 778 M Rakai Panangkaran, tiket resmi Rp5rb/asing Rp10rb, jam konsensus 08-17, konservasi perancah + pita kuning, tangga belum terpasang cella dilarang dimasuki, 52 stupa, bajralepa putih-emas tinggal jejak di andesit gelap, barisan artefak & tenda pekerja di tengah permukiman."},
     {name:"Candi Sari",type:"temple",desc:"Bendan Tirtomartani Kalasan Sleman utara Jl. Solo: vihara 778 M tiga ruang dua lantai kayu hilang, tiket resmi Rp9.750 vs klaim Rp12rb, jam tutup 15/17 konflik, bus belum terverifikasi, ruang masih dimasuki, perancah belakang, 9 stupa, vajralepa putih-kuning, kelelawar."},
     {name:"HeHa Ocean View",type:"seaview",desc:"Bolang Girikarto Panggang: tebing Samudra Hindia bukan Sky View Patuk, HTM Rp30/35rb + retribusi Rp8rb, 11 spot foto gratis sejak Apr 2026, amphitheater, Cliff Lounge, glamping & kabin."}]},
 dieng:{name:"Dieng",area:"Wonosobo & Banjarnegara",x:-10.5,z:5.4,modes:["open"],
   grad:"linear-gradient(135deg,#0e7c8c,#f59e0b)",
   main:{name:"Bukit Sikunir",type:"sikunir",desc:"Sembungan 2.263 mdpl: bus besar berhenti di Wonosobo lanjut minibus, tiket ±Rp15rb jam konflik, naik tangga 20-45 menit subuh, sunrise Sindoro-Sumbing di atas lautan awan bisa tertutup kabut."},
   subs:[
     {name:"Telaga Warna",type:"lake",desc:"Telaga kawah ±40 ha Dieng Wetan berubah toska-hijau-kuning karena belerang, tiket ±Rp22/27rb angka lama basi, dek bundar dan jalur tepi 1,5 km, kembarannya Pengilon si cermin gelap."},
     {name:"Batu Pandang Ratapan Angin",type:"viewpoint",desc:"Dua boulder andesit ±2.100 mdpl di atas Dieng Plateau Theatre: telaga kembar Warna-Pengilon dan Prau dalam satu bingkai, tiket ±Rp15rb combo Telaga/Theatre belum jelas."},
     {name:"Candi Arjuna",type:"temple",desc:"Dieng Kulon Banjarnegara: 5 candi abad ke-7 s.d. ke-9 tertua di Jawa, Semar di depan Arjuna, kain jarik dipinjamkan, terusan Sikidang Rp30/35rb, panggung ruwatan DCF."},
     {name:"Kawah Sikidang",type:"crater",desc:"Lapangan lumpur-uap aktif Dieng Kulon: boardwalk Jembatan Kahyangan >1 km, kawah utama berpindah seperti kidang, masker dianjurkan, satu tiket dengan Arjuna."},
     {name:"Nepal van Java",type:"nepal",desc:"Dusun Butuh Kaliangkrik Magelang di lereng Sumbing: rumah warna-warni bertumpuk, teras daun bawang toska, tiket Rp10rb, ojek keliling Rp35rb, bus besar parkir di bawah, sunrise lautan awan sebelum kabut 09.00."},
     {name:"Telaga Menjer",type:"lake2",desc:"Maron Garung Wonosobo ±70 ha 1.300 mdpl: bus besar transit Kalianget lanjut micro-bus, pintu utama Rp5rb, Pandangan Pertama Rp10rb, Kahyangan Rp15rb, perahu bersama Rp20rb, camping tepi utara."},
     {name:"Silancur Highland",type:"viewpoint",desc:"Dadapan Mangli Kaliangkrik Magelang ±1.300 mdpl lereng Sumbing: minibus saja bus besar sulit, tiket Rp10/15rb, taman bunga berteras, jembatan kaca, kafe berlevel, cottage marun, glamping silinder, sunrise 05.00-07.00."}]},
 bandung:{name:"Bandung–Lembang",pin:"Bandung",area:"Ciwidey · Lembang · Pangalengan",x:-17.5,z:9.5,modes:["open","private"],
   grad:"linear-gradient(135deg,#059669,#84cc16)",
   main:{name:"Kawah Putih Ciwidey",type:"kawahputih",desc:"Ciwidey: bus berhenti di bawah Rp48rb, paket Rp63rb WNI ontang-anting oranye naik 5 km, plaza atas tanpa warung, danau toska pH 0,5-1,3 surut akhir 2026, Jembatan Apung baru 2025 Rp17,5rb, Gua Belanda, sunrise Sunan Ibu; jam konflik cek loket."},
   subs:[
     {name:"Tangkuban Parahu",type:"crater",desc:"Lembang Cikole: loket WNI Rp30/40rb jam buka konflik tutup 17.00, bus parkir bawah shuttle naik, rim Kawah Ratu Tugu Macan, Upas ditutup, Domas berpemandu rebus telur."},
     {name:"Farmhouse Lembang",type:"flower",desc:"Jl. Raya Lembang 108 seberang Great Asia Afrika: gerbang belok kiri, Gembok Cinta, plaza Eropa kincir merah, Paris Train, petting zoo, tukar susu; tiket konflik cek loket, slide tutup perbaikan."},
     {name:"Great Asia Africa",type:"flower",desc:"Jl. Raya Lembang 71 seberang Farmhouse: lembah berteras 5 ha, tiket Rp50rb flat+voucher, Korea-Thailand-Turki-India-Indonesia-Jepang-Afrika, Skyride Rp30rb, River Train Rp25rb, gondola Rp10rb; tarif bus & weekend cek pengelola."},
     {name:"Orchid Forest Cikole",type:"pengger",desc:"Cikole Lembang hutan pinus menurun: parkir A/B bus Rp50rb kapasitas belum terverifikasi, gerbang WNI Rp40rb+LHI Rp9/11rb jam Sen/Jum konflik weekend 08-19, Aspasia, Terrace Paphio, Golden Pine biru, Orchid House segitiga, catur-bazar, bola pingpong, Rabbit Forest, Orchid Castle Rp40rb, golf Rp10rb, Wood Bridge maks 5 di atas Garden of Light, flying fox Rp20rb gabungan, shuttle gratis ke parkir."},
     {name:"Floating Market Lembang",type:"lake2",desc:"Jl. Grand Hotel 33E danau Situ Umar: tiket Rp40rb tukar minuman jam weekday cek loket, Kota Mini, Rainbow Slide puncak Rp30/15rb, Kereta Danau Rp35rb ke Pasar Apung bayar koin, Kyotoku terapung; tarif bus belum terverifikasi."},
     {name:"Dusun Bambu",type:"pengger",desc:"Cisarua Lembang 15 ha menanjak: parkir bawah bus bisa masuk tarif konfirmasi, gelang Rp25/30/40rb jam musiman cek resmi, shuttle gratis naik, Pasar Khatulistiwa, Path of Water dinding oval, Taman Arimbi, Water Coaster, go-kart di atas playground, Lembur Urang, danau Purbasari, malam Mystical Forest."},
     {name:"Saung Angklung Udjo",type:"museum",desc:"Jl. Padasuka 118 Bandung 1,2 ha bambu sejak 1966 UNESCO 2010: loket WNI Rp85rb pelajar Rp60rb kalung angklung mini, snack sambutan, workshop meraut-stem, Buruan Sari Asih, Bale Karesmen bangku U 6 tingkat kapasitas 500 show 15.30-17.00, 9 segmen wayang-helaran-topeng-mini-arumba-masal-interaktif satu nada-trio-menari bersama; jam gerbang konflik cek resmi."},
     {name:"Trans Studio Bandung",type:"ferris",desc:"Indoor 4,2 ha Trans Studio Mall lantai 2 Gatot Subroto 289A: resmi 20 wahana 3 zona, setiap hari 10.00-17.00 tukar tiket maks 15.30, Sen-Jum Rp200rb Sab-Min/peak Rp300rb usia 1+, Studio Central Hollywood Eiffel pink Racing Coaster 120 km/jam Vertigo Giant Swing CNN Dunia Anak, Lost City Kong-Jelajah basah-Sky Pirates, Magic Corner Black Heart-Dragon-Dunia Lain horor-Negeri Raksasa; tenant & Pulau Liliput verifikasi lokasi."},
     {name:"Pangalengan",type:"tea",desc:"Hamparan kebun teh dan udara sejuk pegunungan."},
     {name:"Jalan Braga",type:"braga",desc:"Kawasan heritage Bandung, kafe dan bangunan kolonial."}]},
 karimunjawa:{name:"Karimunjawa",pin:"Karimunjawa",area:"Menjangan \u00b7 Cemara \u00b7 Kemujan \u00b7 Tanjung Gelam \u00b7 Bukit Love",x:0.5,z:-3,modes:["open"],
   grad:"linear-gradient(135deg,#0284c7,#2dd4bf)",
   main:{name:"Penangkaran Hiu Menjangan Besar",type:"sharkpool",desc:"Timur Menjangan Besar boardwalk kolam laut pagar dangkal 10 hiu karang 60 cm-1 m Jul 2026 perahu kota 5-15 menit tiga spot campur konfirmasi crew, tiket anggaran 40rb operator TN WNI libur 30rb WNA 200rb jam konflik, gigitan 2016 tutup BTN 2018 permit TN belum terverifikasi etika lumba 2017 110 mati 2019 petition, boardwalk saja aman tanpa 360 resmi monsoon fleksibel."},
   subs:[
     {name:"Pulau Karimunjawa & Kota Pelabuhan",type:"karimunmain",desc:"Kota kompak harbour barat daya Dermaga Baru Express Siginjai Jepara harga jadwal konflik app Ferizy alun-alun seafood malam Pelabuhan Wisata hopping Legon Bajak Dewadaru Kemujan utara Semarang Lawit bukan mingguan, mangrove Telaga tutup sejak 19 Dec 2025 guide masih list buka, monsoon Dec-Feb batal berhari buffer TN WNI 20-30rb WNA 200rb e-SIMAKSI khusus, tanpa 360 resmi."},
     {name:"Bukit Love & Joko Tuo",type:"bukitlove",desc:"Dua bukit pisah 1,6 km Love Jatikerep open 06.00-22.00 Maps phone-confirmed anggaran tiket 20rb mungkin 3 hari listing 15rb props LOVE nest hobbit Whaleys view barat sunset curam tanpa wheelchair, Joko Tuwo bar resto 07.00-00.00 entry sekitar 20rb orang motor belum jelas skeleton tasbih survive belum konfirmasi, cash pisah TN pisah baratan path licin, tanpa 360 official Street View Love saja."},
     {name:"Pantai Tanjung Gelam",type:"tanjunggelam",desc:"Ujung barat sunset beach akses strip beton parkir warung beanbag kelapa miring ikon tak guarantee watersport harga konflik cape granit Batu Topeng, gate anggaran 20rb expect 10-20rb TN libur WNI 30rb WNA 200rb pisah cash small jam resmi tak ada sunset 17.52 tiba 16.30 renang dangkal tanpa lifeguard assume torch pulang, tanpa beach closure mangrove tutup monsoon BMKG buffer, tanpa 360 official Maps sphere."},
     {name:"Pulau Menjangan Kecil",type:"menjangankecil",desc:"46 ha first stop barat spit pasir ayunan gazebo resort canoe coral garden 1-5 m anemone clownfish slope 15 m Maer belum official, pen hiu Kecil lawan Besar status tanya skip, ticket stack TN WNI 20/30rb WNA 200rb entry resort 30rb sharing 195-245rb pisah Express Siginjai harga konflik app Ferizy crossing konflik daylight monsoon BMKG buffer 2-3 hari mangrove pisah, tanpa 360 official TelusuRI 2020 replay tak ada."},
     {name:"Pulau Cemara Besar",type:"cemarabesar",desc:"Uninhabited boat-only lunch swim stop grove cemara spit gosong area fasilitas konflik assume minimal wade bag atas swim santai reef utama pisah bukan scuba inflate, BBQ ikan bakar crew vegetarian booking, TN 20/30/200rb entry KKP 5/50rb HTM 10rb bundled free jangan rely boat 30-45 menit sharing private Traveloka OR Geleang voucher trap monsoon BMKG buffer, photosphere user Mei 2023 bukan 360 official."},
     {name:"Pulau Cemara Kecil & Gosong Cemara",type:"cemarakecil",desc:"Kecil 1,5 ha uninhabited sand ring shade only tanpa fasilitas wade knee-waist, Gosong tide sandbar antara Kecil Besar Seloka separate calm guide saja layout synthesis route barat east switch snorkel 1-5 m rules float dive marketing unverified, TN 20/30/200rb snorkel clarify sharing private Express Siginjai konflik app Ferizy jam operator monsoon buffer BMKG forecast mangrove tutup pisah, tanpa 360 official chapter Kecil 04.34."},
     {name:"Kemujan & Hutan Mangrove",type:"kemujan",desc:"TUTUP trekking mangrove Resort Telaga sejak 19 Dec 2025 sampai ditentukan reopening belum announce virtual only jangan plan walk, gallery itinerary restoration bukan proof lokasi bridge dimensi konflik, TN 20/30/200rb bukan reopen surcharge 10rb unverified jam unresolved, Legon Bajak Lawit DAMRI 2026 saja Dewadaru flight konflik, virtual 2021 flat bukan 360 TelusuRI 2020 sequence."},
     {name:"Bandara Dewadaru",type:"dewadaru",desc:"KWB WAHU Class III Kemujan Susi Air Mon/Fri/Sun SRG JOG Adisutjipto bukan YIA rotation Dec fare live SRG 1.177.195 JOG 1.520.325 Sabtu extra inference no data sold out seat baggage konflik, runway built 1400 lawan verified 950 ATR jangan infer terminal 2.401 m2 22 km town DAMRI 2026 extension unknown history vacuum FlyJaya ash monsoon, tanpa 360 official promo 2025 Maps user sphere."}]},
 malang:{name:"Malang–Batu",pin:"Malang",area:"Malang Raya, Jawa Timur",x:3.5,z:11.5,modes:["open","private"],
   grad:"linear-gradient(135deg,#7c3aed,#db2777)",
   main:{name:"Museum Angkut",type:"angkut",desc:"Batu: Pasar Apung depan, tiket Rp110rb flat Des 2026 buka 12.00-20.00, Main Hall, Pecinan, Gangster Town, Eropa, Buckingham, Hollywood, parade 16.30."},
   subs:[
     {name:"Jatim Park 2",type:"jatim2",desc:"Batu: mulut harimau, loket Rp150rb weekday bundle Eco/Drive Rp175-200rb buka 08.30-16.30, aquarium bawah tanah, savana kaca, feeding pelikan, Tiger Land, Museum Satwa."},
     {name:"Santerra de Laponte",type:"santerra",desc:"Pujon, Kab. Malang: kubah pintu masuk, loket reguler Rp30/35rb terusan 21 wahana Rp70/85rb buka 08.00-17.00, Little Amsterdam, taman bunga, Bianglala 45 m, Dino World."},
     {name:"Petik Apel",type:"petikapel",desc:"Batu dua operator: Kusuma Agrowisata shuttle jatah 4 buah makan di tenda harga cek loket, Kebun 8 Bumiaji Rp25rb makan sepuasnya bawa pulang Rp35rb/kg Jul 2026, rujakan bawah pohon."},
     {name:"Bromo (dari Malang)",type:"bromomalang",desc:"Sunrise Bromo naik jeep via Tumpang/Jemplang, kawah kini dilihat dari minimal 1 km."},
     {name:"Jatim Park 1",type:"jatim1",desc:"Batu: fasad ungu rusa emas dan gong, loket Rp110rb satu harga buka 08.30-16.30, kepala Bagong Museum Tubuh, Mega Science baru Sep 2026, Kampung Nusantara, 5 coaster, Sky Swinger, Waterboom."},
     {name:"Batu Night Spectacular",type:"bns",desc:"Batu: taman malam 15.00-23.00, reguler Rp45/65rb termasuk Maze, Lampion Garden & Stunt Show, terusan Rp115/125rb, wahana satuan Rp15rb, Gokart Rp60rb."},
     {name:"Jatim Park 3",type:"jatim3",desc:"Batu: Dino Park 10.00-19.00 gerbang sauropoda, Jelajah 5 Zaman, Sky Ride 350 m baru 2025, Ice Age, Legend Stars, Glow Garden, Fun Tech s.d. 21.00, harga cek jtp.id."},
     {name:"Taman Rekreasi Selecta",type:"selecta",desc:"Bumiaji Batu: reguler Rp50rb termasuk kolam Belanda, waterpark, akuarium koi, taman bunga & DinoRanch, Paket Wahana Rp80rb terusan X Mikutopia Rp145rb, Sky Bike, Bianglala merak."},
     {name:"Coban Rondo",type:"cobanrondo",desc:"Pujon Kab. Malang: loket teal reguler Rp25rb terusan Rp35/40rb labirin-archery-shooting, parkir bus Rp20rb, Fun Park, camping pinus, air terjun 84 m."},
     {name:"Coban Rais",type:"cobanrais",desc:"Batu: bus parkir bawah pinus, loket Rp10-15rb tutup 15.00, Kenz's Hill sunrise di bekas Batu Flower Garden, trek sungai 2-2,5 km, air terjun pita sempit."},
     {name:"Kampung Jodipan",type:"jodipan",desc:"Malang: tiga pintu Juanda tiket Rp5rb cek papan, gang payung, plaza Jiwa Arema, jembatan kaca kuning, Tridi tiket lagi Rp5rb, Biru Arema backdrop, parkir bus belum terverifikasi."},
     {name:"Pantai Balekambang",type:"balekambang",desc:"Bantur Kab. Malang: gerbang merah tiket ±Rp20rb cek loket, Regen satu tiket, muara tenang, jembatan rel cyan ke Pura Amerta Jati terkunci, Jembatan Panjang Rp10rb, laut lepas dilarang berenang."},
     {name:"Taman Safari Prigen",type:"prigen",desc:"Prigen Pasuruan lereng Arjuno: gerbang gading gajah buka 08.30 masuk terakhir 16.00, Explorer dewasa Rp145/165rb Adventure Plus Rp190/200rb cek booking, safari satu arah Eropa-Amerika ke Afrika karnivora jendela tutup, presentasi, Night Safari Jingle Jungle 24-30 Des."},
     {name:"Madakaripura",type:"madakaripura",desc:"Probolinggo: Bailey sementara beban belum terverifikasi, parkir pertama lanjut ojek, loket tiket konflik cek loket, helm biru ponco warna-warni, 4 penyeberangan sungai, Coban Kembar, tirai hujan satu orang, amfiteater ±200 m."}]},
 bromo:{name:"Bromo–Tumpak Sewu",pin:"Bromo",area:"Probolinggo & Lumajang",x:11.5,z:7.5,modes:["open"],
   grad:"linear-gradient(135deg,#334155,#f97316)",
   main:{name:"Gunung Bromo",type:"bromo",desc:"Sunrise Penanjakan, lautan pasir abu-hitam, Pura Poten, kawah dari minimal 1 km (Level II), savana dan jembatan kaca Seruni."},
   subs:[
     {name:"Penanjakan",type:"viewpoint",desc:"Sunrise 2.770 mdpl menghadap Bromo, Batok dan Semeru, 5-10°C sebelum subuh."},
     {name:"Pasir Berbisik",type:"sandsea",desc:"Dataran abu berdesis angin, terkenal sebagai lokasi film."},
     {name:"Savana Lembah Watangan",type:"savanna",desc:"Ex-Bukit Teletubbies: hijau musim hujan, emas musim kemarau, di selatan kaldera."},
     {name:"Tumpak Sewu",type:"waterfall",desc:"Tirai ±120 m di Pronojiwo Lumajang: loket Rp20rb, tangga terpisah baru Des 2026, Goa Tetes, Kapas Biru."}]},
 bali:{name:"Bali",area:"Pulau Dewata",x:19,z:13.5,modes:["open","private"],
   grad:"linear-gradient(135deg,#059669,#f59e0b)",
   main:{name:"Ulun Danu Beratan",type:"ulundanu",desc:"Pura air Dewi Danu di tepi barat Danau Beratan Bedugul 1.200 mdpl, tiket resmi rata sejak 1 Jul 2026 domestik 50rb/25rb asing 100rb/75rb, taman-tepi danau-pulau meru 11+3 dilihat saja tanpa jembatan masuk, halaman ibadah eksterior, stupa Budha di darat, dermaga perahu dalam kawasan speedboat resmi 200rb, jam 07.00-19.00 lazim berselisih konfirmasi gerbang, parade budaya musiman 24 Des-3 Jan, levy Bali 150rb terpisah, 360 resmi tidak terverifikasi."},
   subs:[
     {name:"Tanah Lot",type:"tanahlot",desc:"Pura laut Tabanan tiket resmi Des 2026 domestik 30rb/20rb asing 75rb/40rb kenaikan Apr 2026 ditunda, gerbang-Pasar Seni-Penataran, cabang surut ke dasar batu-mata air-ular suci tanpa interior, jalur tebing Penyawang-Jero Kandang-Enjung Galuh-Batu Bolong-Batu Mejan, sunset lawan Kecak De Jukung, jam 06.00-19.00 dilaporkan buka belum resmi, levy Bali 150rb terpisah, 360 provinsi 37 node bukan DTW."},
     {name:"Uluwatu",type:"uluwatu",desc:"Pura tebing kapur 70 m tiket Des 2026 asing 60rb/40rb domestik 40rb/30rb FAQ lama 50rb jebakan, sarong gratis, Alas Kekeran, jalur tebing utara-selatan eksterior saja pura dalam tertutup, monyet penjaga suci jangan kejar, Kecak amfiteater 1.200 kursi 18.00 terpisah 150rb/75rb show kedua kadang, jam 07.00-19.00, levy Bali 150rb terpisah, 360 resmi tidak ada peta gambar saja."},
     {name:"GWK",type:"gwk",desc:"GWK Cultural Park Ungasan patung 120,9/121 m sayap 64 m, tiket resmi Des 2026 satu harga Reguler 150rb Ultimate Top of Statue 400rb anak <100cm gratis, Bhagawan-Tirta-Street Theatre-Amphitheatre-Kura-Kura-70 tangga-Wisnu 23m-Garuda 18m-Lotus Pond kering-Iconic Alley-Festival Park-dasar patung-museum lt9-panorama lt23-Titian 239m, Kecak lawan BarAong bentrok 18.00, jam 09.00-21.00 cek resmi, levy 150rb terpisah, 360 resmi tidak ada."},
     {name:"Pantai Melasti",type:"beach",desc:"Melasti Ungasan pasir putih 1 km tebing kapur gerbang Des 2026 domestik 10rb asing 15rb rentang 10-25rb, Twin Hills-Angsoka-Kori Agung-parkir kapal kayu-pantai publik zona bendera-titik terselatan, strip club barat Minoo-TT-Uma/Palmilla-White Rock, Kecak harian akhir Des 18.00 online 120-130rb loket 150rb, sunset balik tanjung, teleport terpisah Surga/Karma/Sundays/Klive akses sendiri, jam gerbang +-07.00-19.00 tak resmi, levy 150rb, 360 resmi tidak ada."},
     {name:"Pantai Pandawa",type:"beach2",desc:"Pandawa Kutuh jalan tebing enam patung Kunti-Pandawa, tarif Perda 8/2025 asing 25/15rb WNI 15/10rb parkir ekstra, barat zona bendera penjaga-Kecak Lelangon akhir pekan-mercusuar-Roosterfish 10.00-20.00 tanpa penjaga bersertifikat-timur Oka Warung-Timbis paralayang-Tanah Barak shuttle Lelangon, jam gerbang +-07.00-18.00 konflik, sunset balik tebing, levy 150rb terpisah, 360 resmi tidak ada."},
     {name:"Jimbaran",type:"jimbaran",desc:"Teluk Jimbaran 4 km Kelan-Pasar Ikan Kedonganan-24 kafe desa-tengah Pemelisan-Muaya Menega/Teba-Four Seasons Sundara, pantai publik gratis parkir motor 2-5rb mobil 5-10rb, seafood pasar-bakar berdua 115-220rb kafe set indikatif sepakati total, sunset 25 Des 18.38 duduk 17.30, renang Muaya bendera rob/sampah Des cek, levy 150rb Love Bali, 360 resmi tidak ada."},
     {name:"Kuta",type:"kuta",desc:"Kuta pasir kontinu Tuban-Baruna-Beachwalk-Poppies-Legian, pantai gratis 24 jam kecuali Nyepi parkir jalan motor 2rb mobil 4rb lot beda QRIS+tunai, Beachwalk resmi Sen-Jum 10-22 Sab-Min 10-23, Ground Zero hening, surf pemula grup 190-455rb, renang bendera merah-kuning rip waspada, sampah rob erosi pemecah ombak 2026, levy 150rb, 360 Kuta resmi tak terverifikasi."},
     {name:"Nusa Dua",type:"nusadua",desc:"ITDC gerbang gratis Bali Collection 10.00-23.00 Museum Pasifika asing 110rb KTP 77rb Mengiat renang pasang promenade Samuh Peninsula Water Blow dilarang renang asing 25rb WNI 15rb status/jam cek gerbang tiba 16.00, Geger kaki terpisah Sawangan pasang menengah-tinggi, shuttle listrik 09.00-21.00, BMKG rob 26-27 Des, levy 150rb, 360 ITDC resmi tidak ada."},
     {name:"Sanur",type:"sanur",desc:"Promenade utara-selatan Matahari Terbit harbour fast boat Penida anggaran 200rb+Klungkung 25rb Le Mayeur pagi tiket konflik tunai 100rb Segara Sindhu pasar renovasi ICON 10.00-22.00 live Karang Duyung Semawang Mertasari, pantai gratis parkir 2rb/5rb renang pasang tinggi sunrise 05.30-07.00 surut tonton, rob 25-27 Des, levy 150rb, 360 provinsi Sanur Pier rusak live."},
     {name:"Denpasar & Bajra Sandhi",type:"bajrasandhi",desc:"Dua klaster kendaraan antara: Pasar Badung/Kumbasari pagi Gajah Mada Catur Muka Puputan Badung 20 Sep 1906 Museum Bali tutup atap buka lagi belum terkonfirmasi Jagatnatha, lalu Renon Margarana Bajra Sandhi 45 m Tri Mandala tiket asing 100rb domestik 30rb 33 diorama searah Tapak Dara suci, pasar/lapangan gratis bawa tunai, levy 150rb, 360 provinsi scene belum terverifikasi."},
     {name:"Ubud Monkey Forest",type:"monkeyforest",desc:"Lobby timur 09.00-18.00 terakhir 17.00 asing 130rb/100rb live KTP 90rb/60rb konfirmasi gerbang 28 Des tutup awal 16.30/17.30, Central banyan Dragon Bridge Beji Prajapati Dalem Agung eksterior pura saja edaran 7/2025, jangan sentuh/beri makan/kontak mata makanan plastik loker ranting jatuh, tari Sab/Min 11.00/16.00, levy 150rb, 360 resmi redirect peta pengganti."},
     {name:"Tegalalang",type:"tegalalang",desc:"Ceking rim barat panorama timur pilih satu pintu masuk 15-50rb konflik tanpa harga/jam resmi checkpoint donasi petani 10-20rb bawa 100rb nota kecil turun licin sungai pematang timur jangan injak plot, subak tradisi BUKAN komponen UNESCO, swing Pakudui 200rb Alas Harum masuk 70rb, longsor Jan/Nov 2026 cek BPBD, levy 150rb, 360 provinsi scene belum terkonfirmasi."},
     {name:"Tirta Empul",type:"tirtaempul",desc:"Pura melukat hidup Manukaya asing 75rb anak 50rb jam Maps 07.00-18.00 panduan 08.00 tiba 07.30-08.00 sarong kering mandi terpisah doa canang kolam kiri-kanan lewati dua pancuran funerary ikuti attendant jangan hitung nomor, cuntaka hormat jeroan izin doa guide konfirmasi loket, levy 150rb, 360 provinsi Tirta Gangga bukan Empul."},
     {name:"Besakih",type:"besakih",desc:"Manik Mas terminal asing 150rb domestik 80rb live termasuk guide lokal sarong shuttle listrik sekali antar 07.00-18.00, eksterior dipandu guide Penataran Agung 26 pura Padma Tiga meru Batu Madeg Kiduling Gelap jalur gerbang jangan masuk dalam sightseeing, Agung Level I Normal akhir Des, levy 150rb terpisah, 360 Besakih belum terkonfirmasi."},
     {name:"Kintamani & Batur",type:"kintamani",desc:"Penelokan rim pagi turun Kedisan Toya Bungkah, guide wajib praktik SE 7/2025 asosiasi BKSDA asing 100rb retribusi Kintamani siang 50rb levy 150rb, trek 03.30 rim kawah jauhi vent jeep lereng kaldera BUKAN summit Black Lava, status Level I 23 Des recheck MAGMA, Batur Natural hot spring asing 200rb 07.00-19.00 resmi channel, tanpa 360 resmi."},
     {name:"Lempuyang",type:"lempuyang",desc:"Terminal Utama asing 100rb shuttle pulang 50rb parkir tip tunai bawa 200rb jam resmi 07.00-17.00 praktik shuttle 05.30 antre nomor 2-4 jam pagi, gerbang putih Penataran Agung bingkai Agung cermin bawah lensa TIDAK ada danau, tiga naga tengah dewa jangan pose tujuh pura 1.700 tangga summit bukan gerbang, pujawali harap Jan 2027 Agung Level I levy 150rb 360 resmi tak ada."},
     {name:"Amed",type:"amed",desc:"Strip 14 km Amed Jemeluk gratis parkir 2-10rb Bunutan Lipah wreck kayu 1,5 m Japanese wreck baja Banyuning bukan Lipah parkir anggaran 30rb tunai, alat full 100rb boat per boat jukung per orang Japanese paket konfirmasi, Tulamben Liberty terpisah barat laut, snorkel 08.00-10.30 pasang keselamatan kerikil arus, levy 150rb, 360 provinsi tanpa Amed."},
     {name:"Lovina",type:"lovina",desc:"Strip 9-10 km Kalibukbuk patung lumba gratis jukung pasir fajar 05.30 shared 100-150rb private 400-600rb etika 50 m jangan kejar jangan renang bersama, inland Banjar air panas asing 45rb domestik 15rb Minggu cek operator Brahmavihara donasi 20-35rb bawa 50rb mini Borobudur, levy 150rb, tanpa 360 resmi, Nyepi 8 Mar 2027 tanpa perahu."},
     {name:"Jatiluwih",type:"jatiluwih",desc:"Centre Point Penebel kaki Batukaru tiket resmi asing 75rb anak 50rb WNI 25rb 15rb satu tiket lima jalur warna parkir 08.00-18.00 WITA tiba 08-10, UNESCO 2012 komponen Catur Angga Batukaru subak Tri Hita Karana pura guide saja tetap jalur drone izin 300rb, Desember panen bajak bukan hijau penuh, levy 150rb, galeri virtual resmi 404."},
     {name:"Sekumpul",type:"sekumpul",desc:"Sawan lembah Sekumpul Hidden Fiji bayar Ticket Center resmi saja View 20rb Medium 150rb Long 250rb guide praktik wajib bawah viewpoint scam post jalan abaikan tunai tanpa ATM, rim tangga 300-400 curam sungai licin tiba 08.00 turun terakhir 14.00, longsor 3 Dec hujan 21-31 Dec air coklat balik, levy 150rb, tanpa 360 resmi."},
     {name:"Menjangan & Gilimanuk",type:"menjangan",desc:"TN Bali Barat Labuan Lalang charter bukan feri Gilimanuk tiket resmi MataDewa WNA 200rb hari kerja libur WNI 20rb 30rb scuba 25rb snorkel tanpa levy resmi boat 525rb-1,2jt guide konflik tiba 08.00 Pos 1 pasir putih hutan Pos 2 tiga pura Wall Coral Garden, Gilimanuk feri Ketapang Ferizy cek ASDP blokade Dec restriksi freight 5 Jan, levy 150rb terpisah, 360 provinsi tanpa Menjangan Gilimanuk."},
     {name:"Nusa Penida",type:"penida",desc:"Barat Kelingking Broken Angel Crystal timur Diamond Atuh Molenteng pisah hari fast boat Sanur balik 17.00 retribusi asing 25rb online OGOD 25rb tiap site Diamond Atuh anggaran 60rb konflik, renang dilarang Kelingking Diamond Angel Atuh anggap no-swim lift kaca tak pernah beroperasi tangga permanen path tutup tahap mungkin, jalan driver lokal levy 150rb pisah, 360 Sampalan unavailable."}]},
 bajo:{name:"Labuan Bajo",pin:"Labuan Bajo",area:"Labuan Bajo · Taman Nasional Komodo · Flores Barat",x:28,z:10,modes:["open", "private"],
   grad:"linear-gradient(135deg,#0f766e,#f59e0b)",
   main:{name:"Pulau Padar",type:"padar",desc:"Kecil curam Komodo Rinca tiga teluk putih dermaga merah selatan hitam barat tangga teras savana emas lontar komodo tak, tiket asing250rb WNI50rb/75rb libur pelajar25/37,5 selam25 usul350 belum berlaku, Selatan sesi05.00-08.00/08.00-11.00/15.00-18.00 WITA 11.00-15.00 tutup330/sesi hike20-45menit tangga780-830 naungan tak, KSOP21-24Dec2026 Rinca saja buka25 malam larang cuaca tahan, SiOra H-1 cap1000 nama ID ranger150rb grup harbour konflik,360 resmi tak ada VR180 3menit YouTube16.00 preview."},
   subs:[
     {name:"Pulau Komodo",type:"komodo",desc:"Terbesar taman savana emas monsun teluk Loh Liang dermaga pos asam trek komodo lidah kuning, tiket poster BTNK asing250rb WNI50rb/75rb libur pelajar25/37,5 selam25 drone2jt usul350 belum berlaku, jam Liang07.00-12.00/13.00-16.00 WITA pemetaan sekunder, KSOP layar Padar Komodo Pink21-24Dec2026 tutup Rinca saja buka25 malam larang basah henti ulang, SiOra muka wajib1000 nominal Sep-Dec500 konflik kalender465/477 biru27-31 0 merah arti ragu, ranger wajib guide grup konflik,360 resmi tak ada VR180 komersial Street View2014."},
     {name:"Pink Beach",type:"pinkbeach",desc:"Pantai Merah timur Komodo selatan Loh Liang sabit merah foraminifera koral putih tanjung kering terumbu tosca, bukan Long Pink Padar substitusi day trip operator nama pulau tanya, tiket asing250rb WNI50rb/75rb libur pelajar25/37,5 Pink pisah tak snorkel termasuk selam25 usul350 belum, jam Pink resmi tak sesi tiga Selatan Padar assign jangan aggregator konflik, KSOP21-24Dec2026 tutup buka25 malam larang SPB cuaca, SiOra muka tanggal kuota500/1500 konflik denda5x,360 resmi tak ada VR180 YouTube13.45 preview."},
     {name:"Pulau Rinca",type:"rinca",desc:"Dekat Flores savana emas lontar Loh Buaya boardwalk mangrove pos ranger komodo rusa kerbau kubangan, tiket asing250rb WNI50rb/75rb libur Sabtu26Dec sengketa50/75 per hari guide200rb grup BTNK150 operator usul350 belum, jam Buaya07.00-11.00/13.00-17.00 WITA sesi tiga zona konflik e-ticket govern, KSOP21-24Dec2026 Padar Komodo tutup Rinca saja buka25 malam larang, SiOra muka1000 cap500 ekstra kalender465/477 0 lain ranger jarak3/5m konflik drone Buaya larang,360 resmi tak ada VR180 teks satelit."},
     {name:"Kota Labuan Bajo",type:"labuanbajo",desc:"Kota pelabuhan barat Flores: Marina Waterfront, phinisi, Soekarno Hatta, Kampung Ujung. Tak ada satu tiket virtual tour kota — 360 resmi 2020 gratis historis, buggy Urban Discovery Rp735rb dewasa/anak Rp0 jemput 09.00/14.00 (sore 26 Des, pagi 27 Des saat dicek), masuk TN Komodo PP36 Rp250rb/50–75rb via SiOra + SPB; Padar/Komodo tutup 21–24 Des 2026, buka 25 Des."},
     {name:"Puncak Waringin",type:"puncakwaringin",desc:"Dek kerucut Manggarai 45–54 m atas pelabuhan maks 20 orang, Rumah Tenun/amfiteater. Tiket lokal Rp10rb/Indonesia Rp20rb/asing Rp50rb tunai/QRIS tanpa surcharge Nataru ditemukan; jam registry Sisparnas 08.00–19.00 konflik 16/18/24 jam, tiba 17.30 sunset Des 18.18–18.21 konfirmasi gerbang. Inspeksi Nataru 18 Des 2026 siap, tanpa izin/booking/SiOra. Tanpa 360 resmi."},
     {name:"Pulau Kelor",type:"kelor",desc:"Kecil punuk curam Labuan mini-Padar puncak emas ekor pasir punggungan pelabuhan hike10-20menit tangga railing naungan tak panorama Flores Rinca Laut, kabupaten luar TN snorkel asing50rb Indonesia20rb selam100/50rb KSOP Marina amendemen Dec2026 ragu park gabung250/50/75rb contoh asing300rb Indonesia Minggu95rb bundle750 markup, jam resmi tak45-90menit siang best07.00-09.00/15.30-17.00 listing konflik, KSOP21-24Dec2026 Rinca buka25 Kelor nama tak SPB cuaca, tenggelam Jul2026 vest guide lisensi bay marked arus barat,360 resmi tak puncak panorama orang."},
     {name:"Pulau Kanawa",type:"kanawa",desc:"Rendah hijau15km32ha dua bukit pasir palem terumbu snorkel bungalow dermaga lama basi jetty bongkar11Aug2024 resort fungsi tak day stop air reef pasir, kabupaten Aug2025 luar TN retribusi snorkel asing50rb Indonesia20rb KSOP counter pulau pungut hak tak operator konflik gratis150rb landing100rb kapal breakdown tulis park gabung250/50/75 SIORA, jam gerbang resmi tak06-18/07-18/24 konflik kapal SPB siang malam larang, KSOP21-24Dec2026 TN Rinca Kanawa nama tak buka25 sekitar,360 resmi tak 9y recent2026 normal."},
     {name:"Manta Point",type:"mantapoint",desc:"Karang Makassar gosong Taka sabit tosca dangkal manta sayap segitiga ekor cambuk sengat tak kedalaman core8-18m musim konflik sighting janji jangan, tiket asing250rb WNI50rb/75rb selam25 usul350 belum SiOra H-1 nama tanggal kuota1000/1500/500 konflik kalender465/477 27-31Dec2026 0 soldout, KSOP21-24 tutup buka25 malam larang SPB delay, jam Manta resmi tak operator siang air20-60menit jam06-16/08-22 karang, ranger total itemisasi SIMAKSI drone1-2,1jt konflik,360 resmi tak ada VR180 tanpa film Manta VR360 2019 chapter tak."},
     {name:"Pulau Kalong",type:"kalong",desc:"Sarang kalong mangrove dekat Rinca (Koaba) — ada Kalong kedua dekat Komodo, pastikan yang mana. Nonton dari perahu tanpa mendarat; labuh 17.00–17.30 WITA, kalong Desember keluar ~18.10–18.40. Tiket taman PP36 Rp250rb asing, WNI Rp50/75rb via SiOra + SPB; kuota 27–31 Des 2026 habis saat dicek, larangan gerak malam, drone dilarang. Tanpa 360 resmi."},
     {name:"Taka Makassar",type:"taka",desc:"Gosong sabit surut lapangan bola kecil naungan fasilitas jetty tak kapal Manta Padar Pink pasangan bukan Makassar kota, tiket asing250rb WNI50rb Senin-Sabtu/75rb libur pelajar25/37,5 snorkel termasuk selam25 usul350 belum ranger150-200rb harbour25 tulis, jam pisah tak pasang surut tengah cuaca kapal Padar sesi transfer jangan aggregator06-17 karang, KSOP21-24Dec2026 Komodo Padar tutup Rinca buka25 malam larang Taka scope inferensi order nama tak, SiOra H-1 nama tanggal1000 adaptif drone2jt SIMAKSI,360 resmi tak ada APSARA2020 DJ chapter tak."},
     {name:"Pulau Sebayur",type:"sebayur",soon:1,desc:"Pulau hijau rendah lebih jauh ke barat laut: dinding terumbu jatuh di sisi selatannya, pelampung tambat perahu selam, dan snorkeling di atas taman karang."},
     {name:"Gili Lawa",type:"gililawa",desc:"Punggungan savana Gili Lawa Darat utara Komodo (Laut = selam), hike curam 20–45 menit tanpa naungan/air. Tiket PP36 Rp250rb asing, WNI Rp50/75rb, guide Rp200rb/grup≤5, kapasitas 25/hari via SiOra + SPB; jam 07–12 & 15–17/18 konflik, slot e-tiket berlaku. Stop berlayar 21–24 Des 2026, lanjut 25 Des. Tanpa 360 resmi."},
     {name:"Pantai Waecicu",type:"waecicu",desc:"Teluk pasir putih tenang barat laut Labuan Bajo, muka publik + resor AYANA/Sylvia/Plataran. Publik efektif gratis + uang kecil retribusi/parkir, resor minimum spend Rp150–300rb; tanpa jam resmi (24 jam = tak berpagar, AYANA 07–19), tiba 17.30 WITA sunset. Daratan Flores — tanpa SiOra/tiket TN (inferensi); stop perahu KSOP 21–24 Des 2026 tak menutup akses darat. Tanpa 360 resmi (Street View Nov 2017)."},
     {name:"Gua Batu Cermin",type:"batucermin",desc:"Gua karst daratan Labuan Bajo kelola kabupaten: tiket lokal Rp10rb/nusantara Rp20rb/asing Rp50rb + guide Rp20–50rb/grup (tanya termasuk), jam rencana 09.00–17.00 WITA tiba 09.30 berkas cahaya, helm wajib bungkuk ~1 m, guide praktik wajib bagian gelap, tanpa SiOra/tiket TN. Inspeksi Nataru 18 Des 2026 siap, jam Natal tak terbit. Tanpa 360 resmi (Kominfo datar 50:38)."},
     {name:"Gua Rangko",type:"rangko",desc:"Kolam air asin gua via jetty Tanjung Boleng + perahu desa + jalan batu licin. Tiket asing Rp50rb/domestik Rp20rb/lokal Rp10rb tunai, perahu Rp200–500rb pulang-pergi nego basis, guide opsional Rp100–150rb; jam resmi Sisparnas 08.00–17.00 WITA, cahaya di dalam ~12.30–14.30 cerah. Luar TN — tanpa SiOra; stop KSOP 21–24 Des 2026 tak menyebut Rangko tapi cuaca bisa tunda. Tanpa 360 resmi."},
     {name:"Bukit Sylvia",type:"sylvia",desc:"Bukit savana utara Labuan Bajo arah Waecicu pin GVPG+M65, naik 5–15 menit tanpa railing/lampu. Konsensus Des 2026 gratis/tanpa tiket resmi + uang kecil parkir (konflik Rp25rb domestik, asing 150/250rb ragu); klaim 24 jam Maps tanpa jam, tiba 17.15 WITA sunset Des ~18.14–18.15 senter turun. Tanpa izin/SiOra; drone ~3 km bandara anggap persetujuan-perlu. Tanpa 360 resmi."},
     {name:"Bukit Amelia",type:"amelia",desc:"Viewpoint bukit rumput tak berstaf utara Waecicu pin GVPG+4CH, bukan atraksi formal. Tiket konflik gratis vs Rp10–20rb Des 2026 vs Rp30rb Jun — bawa tunai Rp10–30rb/orang tanya cakupan, tanpa izin/reservasi; Maps tanpa jam, sunset 25–26 Des 18.18–18.19 WITA tiba 17.15–17.30 pulang senja, jalur Des licin tanpa lampu/railing. Tanpa tutup Des ditemukan, drone aturan bandara/lahan. Tanpa 360 resmi."},
 {name:"Parapuar",type:"parapuar",desc:"Kawasan BPOLBF hutan Nggorang Bowosie Natas 238 mdpl/Taman 184 mdpl panorama 360, 129,6 ha venue. Tiket online asing Rp50/75rb Nusantara Rp20/30rb lokal Rp10/15rb pelajar Rp5/8rb weekday/weekend, harga acara WAP Nov 5/10rb beda; jam 08.30–18.00 WITA libur bisa berubah, tanpa tutup Des situs. Zipline target 2028 belum operasi, drone ~3 km bandara tanya izin. Tanpa 360 resmi, NONA chat."}
]},
 rajaampat:{name:"Raja Ampat",pin:"Raja Ampat",area:"Wayag \u00b7 Waigeo \u00b7 Waisai \u00b7 Pianemo \u00b7 Misool",x:39,z:-9,modes:["open","private"],
   grad:"linear-gradient(135deg,#0369a1,#2dd4bf)",
   main:{name:"Pianemo (Piaynemo)",type:"pianemo",desc:"Viewpoint karst Fam mini Wayag dek tangga ~300 anak konflik, Telaga Bintang. Piaynemo buka Des 2026 Wayag tutup; jam siang/cuaca/perahu bukan Google 10–17 weekday. Dua fee: SIPARI asing Rp1jt/Indonesia Rp300rb + kartu laut 700/425rb vs kenaikan asing Rp1jt Agu ditunda — anggarkan asing Rp2jt mungkin terkoleksi Rp1,7jt, daftar online sebelum libur, fee desa ~Rp300rb/perahu tunai konflik. Tanpa 360 resmi."},
   subs:[
     {name:"Wayag (Virtual Saja)",type:"wayag",desc:"VIRTUAL SAJA — Wayag tutup hukum adat Des 2026 tanpa tiket/jam/tanggal buka, klaim buka 16 Des 2025/Apr 2026 kalah Oasis close again. Jangan bayar mendarat/viewpoint kecuali izin adat tertulis minggu perjalanan + refund; Piaynemo pengganti buka. Area buka SIPARI asing Rp1jt + PIN Rp700rb/1jt konflik anggarkan total Rp2jt. Tanpa 360 resmi baru, 360 tak resmi 2021 1:35."},
     {name:"Waigeo & Teluk Mayalibit",type:"waigeo",soon:1,desc:"Pulau terbesar dari empat raja, membentang barat\u2013timur di timur laut peta. Siluet penandanya Teluk Mayalibit: laut pedalaman panjang barat laut\u2013tenggara yang nyaris membelah pulau jadi dua, hanya tersambung tanah genting sempit di utara, dengan pulau-pulau batu kecil di dalamnya. Pedalaman hutan kasar, massa tertinggi di timur\u2013tengah, karst lebih rendah di barat daya; tanpa kerucut gunung api, tanpa salju."},
     {name:"Waisai",type:"waisai",soon:1,desc:"Bukan pulau tersendiri: kota pelabuhan kecil dan menyebar di pantai selatan Waigeo, ibu kota Kabupaten Raja Ampat dan gerbang feri dari Sorong. Dermaga feri beton menjorok ke selatan dengan feri cepat putih, promenade Pantai WTC di timur pelabuhan, deretan blok 1\u20133 lantai beratap warna-warni, dan Masjid Agung Raja Ampat berkubah banyak sebagai bangunan penanda. Landasan pendek Marinda di barat kota; tanpa gedung tinggi."},
     {name:"Misool",type:"misool",soon:1,desc:"Daratan besar kedua, jauh di selatan seberang celah laut terbuka \u2014 jangan digambar menempel Waigeo. Pulau utamanya lebih rendah dari Waigeo: dataran rendah timur laut, perbukitan karst di tengah, bund selatan. Penanda aslinya pinggiran timur dan selatan yang larut jadi ratusan pulau kapur kecil dan laguna tertutup, termasuk laguna berbentuk hati berwarna tosca di dalam karst hijau gelap, danau ubur-ubur pedalaman, dan tebing gua lukisan batu."},
     {name:"Arborek",type:"arborek",desc:"Desa wisata hidup ~7 ha/44 KK homestay lokal, snorkel dermaga siang tanpa gerbang/jam resmi, Minggu tanpa dive. Fee SIPARI asing Rp1jt/Indonesia Rp300rb + PIN Rp700/425rb vs kenaikan asing Rp1jt Agu ditunda — anggarkan asing Rp1,7–2jt tertulis, tunai desa Rp20–150rb umum sepakati muka. Manta Sandy cap 20 booking ≥3 hari. Kantor/feri libur 23–27 Des konfirmasi. Tanpa 360 resmi."},
     {name:"Teluk Kabui",type:"kabui",desc:"Teluk karst Waigeo–Gam Batu Pensil/Passage tanpa gerbang, buka normal akhir 2026 Wayag tutup beda, perahu siang 07/08–17.00. Levy SIPARI asing Rp1jt live/Indonesia Rp300rb + PIN Rp700rb vs Rp1jt Agu ditunda — anggarkan asing Rp2jt mungkin Rp1,7jt tertulis, lokal Batu Pensil lama Rp300rb/speedboat belum konfirmasi. Feri/counter libur Natal konfirmasi buffer Sorong. Tanpa 360 Kabui resmi."},
     {name:"Pasir Timbul",type:"pasirtimbul",desc:"Sandbar surut generik Mansuar/Kri/Gam tanpa gerbang/fasilitas, perahu 1–2 jam sekitar surut; model tide 25–27 Des beda ~1,5 jam operator/lokal penentu. Levy Rp1jt/300rb + PIN Rp700rb vs Rp1jt Agu ditunda anggarkan asing Rp1,7–2jt tertulis, fee lokal rinci. Tanpa tutup, pasang tinggi efektif tutup, feri libur buffer Sorong. Tanpa 360 resmi halaman historis mati."}]},



 banten:{name:"Banten",area:"Anyer \u00b7 Carita \u00b7 Tanjung Lesung \u00b7 Ujung Kulon \u00b7 Baduy \u00b7 Krakatau",x:-34,z:8,modes:["open", "private"],
   grad:"linear-gradient(135deg,#0284c7,#2dd4bf)",
   main:{name:"Pantai Anyer",type:"anyer",desc:"Bukan satu gerbang: pita jalan pesisir Cilegon-Anyer Kidul-Sambolo-Bandulu-Karang Bolong-Cinangka, loket sendiri tiap pantai/hotel Rp10-20rb+ kendaraan, mercusuar Cikoneng 1885 terkunci + titik nol Anyer-Panarukan, Anyer Wonderland Rp30/45rb, Sambolo watersport, Marbella laguna, Aston foam party, Sirih pucat, Karang Bolong Rp15rb tebing berlubang jangan renang di batu, The Nice, camping Cibeureum, perahu Sangiang; harga/jam konflik bawa tunai."},
   subs:[
     {name:"Pantai Carita",type:"carita",desc:"Bukan satu gerbang: pasir putih landai Pandeglang dibagi Pasir Putih Rp10rb incl asuransi Jasa Raharja (inspeksi 24 Des 2025), Lagundi tenang, Pandan cafe rasa Bali Rp20/40rb tutup Kamis, watersport keramba jet ski Rp380rb/15mnt, seafood-villa, Bengkung alami, Kodok cek air, sunset Anak Krakatau Level III jangan mendarat, hutan Tahura 1.595,9 ha, Curug Gendang-Tebing-Putri Little Green Canyon Rp35rb 07.00-17.00; harga per operator bawa uang kecil minta karcis."},
     {name:"Tanjung Lesung",type:"tanjunglesung",desc:"KEK pariwisata 1.500 ha Panimbang Pandeglang, 4 pantai: Lalassa beach club watersport tiket resmi Rp100rb incl makan-minum-kayak, Bodur sunset Rp50rb, pantai hotel/Kalicaa privat khusus tamu menginap, Ladda sunrise; Mongolian Culture Center, Kampoeng Joglo 100-300 tahun, Container Inn, golf, Cikadu; tiket kawasan umum tidak diterbitkan, panduan Rp25/40-45rb gerbang lain/lama, skydiving Salakanagara target Des 2026 belum terverifikasi buka, DAMRI bandara Rp175rb."},
     {name:"Pantai Sawarna",type:"sawarna",desc:"Desa pesisir Samudra Hindia Bayah Lebak, pita barat-timur bukan satu pantai: tiket desa Rp10rb Perdes 11/2020 gerbang terpisah tunai Bokor Rp15-20rb Pulo Manuk Rp10rb Lalay +-Rp5rb, Ciantir surfing jangan renang, Tanjung Layar dua karang layar sunset jangan panjat, Legon Pari satu-satunya berenang sunrise, Karang Taraje tangga air terjun laut, Goa Langir-Lalay, homestay Rp150-600rb; garis pantai +-10 vs +-20 km berselisih, Jakarta 6-7 jam 2D1N."},
     {name:"Ujung Kulon",type:"ujungkulon",desc:"TNUK +-122.950 ha UNESCO 1991 Geopark 2023: basis Peucang maks +-120/hari tanpa camping/mancing dermaga, tiket WNI Rp10rb kerja/Rp15rb libur WNA Rp150rb pelajar Rp5/7,5rb di luar perahu-pemandu, booking online resmi rusak cek live 24 Des 2026, semenanjung tertutup sejak 1 Nov 2023 demi badak Jawa tanpa pin/tanpa janji lihat, Handeuleum ditutup sementara Jun 2026, Cidaon/Tanjung Layar verifikasi, Panaitan surfing Agu-Okt, Anak Krakatau Level II titik pandang saja."},
     {name:"Baduy",type:"baduy",desc:"Saba Budaya Baduy, hanya Baduy Luar: Ciboleger registrasi+pemandu lokal wajib tidak ada tarif universal kontribusi dilaporkan Rp5rb, Kaduketug rumah panggung bilik atap kiray tanpa paku, leuit cakram anti-tikus, tenun gedogan Adu Mancung, homestay Rp250rb, kamera berhenti di jembatan bambu Ciujung, Dalam tanpa citra WNA dilarang Dalam+Gajeboh sejak Okt 2025, drone dilarang seluruh ulayat, Kawalu 2026 tutup Dalam 3 bulan."},
     {name:"Krakatau",type:"krakatau",desc:"Tur virtual saja, jangan mendarat: Gugus Pulau Anak Krakatau cagar alam BKSDA bukan destinasi wisata, tidak ada tiket masuk wisata, SIMAKSI hanya riset-edukasi, teguran 7 Okt 2026 ke 34 operator. Anak Krakatau Level II Waspada sejak 26 Nov 2026 radius larangan 2 km + 1 km pulau baru, cek MAGMA hari kunjungan. Pandang legal dari Sebesi, Sebuku, Umang-Umang, pantai Anyer-Carita, perahu di luar cagar; operator trekking Rp380rb-2,875jt bertentangan regulator."},
     {name:"Banten Lama & Serang",type:"bantenlama",soon:1,desc:"Banten Lama \u00b110 km utara Serang di pantai utara: Masjid Agung beratap tumpang lima tingkat genting merah dengan menara oktagonal 24 m mirip mercusuar, reruntuhan Keraton Surosowan & Kaibon, dan Benteng Speelwijk persegi (1682)."}]},
 jakarta:{name:"Jakarta",area:"Ibu Kota \u00b7 Kepulauan Seribu",x:-29,z:4,modes:["open", "private"],
   grad:"linear-gradient(135deg,#334155,#f59e0b)",
   main:{name:"Kota Tua",type:"kotatua",desc:"Hub-and-spine Jakarta lama: Stasiun Jakarta Kota 1929, deret Museum Bank Indonesia Rp5rb dan Mandiri, Taman Fatahillah gratis 4 sisi (Sejarah Stadhuis 1707-1710 selatan, Wayang 6.000+ barat, Seni Rupa-Keramik timur, Cafe Batavia utara), museum DKI Rp10rb weekday/Rp15rb weekend tutup Senin jam malam weekend berselisih 15.00 vs 20.00, sepeda ontel Rp20-30rb, Kali Besar-Toko Merah +-1730-Jembatan Kota Intan, cabang utara Bahari VOC 1652-Syahbandar-Sunda Kelapa pinisi tanpa railing, cabang Glodok-Vihara; revitalisasi 2026-2027 kawasan berubah."},
   subs:[
     {name:"Monas",type:"monas",desc:"Monumen Nasional 132 m di Taman Medan Merdeka +-80 ha gratis: masuk lewat terowongan utara dekat Patung Diponegoro ke loket, relief sejarah, Museum Sejarah Nasional 51 diorama, Ruang Kemerdekaan teks proklamasi asli, Pelataran Cawan 45x45 m di 17 m, lift tunggal ke Pelataran Puncak 11x11 m di +-115 m, Lidah Api perunggu lapis emas. Tiket museum+cawan Rp8rb dewasa/Rp5rb mahasiswa/Rp3rb anak, ke puncak Rp24rb/Rp13rb/Rp6rb, Senin tutup. Interior tugu dilaporkan tutup sejak 9 Sep 2026 untuk pembersihan, target buka lagi Des 2026 belum terkonfirmasi 24 Des; Monas masuk daftar gratis 24/25/31 Des 2026 & 1 Jan 2027, cakupan puncak belum jelas."},
     {name:"TMII",type:"tmii",desc:"Taman budaya +-147 ha Cipayung pasca-revitalisasi Indonesia Opera: Danau Archipelago kepulauan mini dikelilingi Anjungan Daerah 6 zona gratis 08.00-16.00 (jumlah 33 vs 38 berselisih), masuk Rp25rb hari kerja/Rp35rb weekend-libur Gate 3 tiap hari 05.00-20.00, angling listrik gratis, Kereta Gantung A Keong Emas-B Papua-C parkir Rp50/60rb, Museum Indonesia Rp10rb dengan 360 resmi, Jagat Satwa Burung-Komodo-Air Tawar-Serangga, Keong Emas 50/75/100rb, Skyworld tutup Jumat, museum gratis Pusaka-Hakka-Batik, Tirta Cerita 18.30 gratis drone Sab-Min-libur; Istana Anak tutup eksterior saja, LRT Stasiun TMII shuttle gratis."},
     {name:"Ancol & Dufan",type:"dufan",desc:"Dufan +-21 ha di dalam Ancol Jakarta Utara sejak 1985, 9 zona Fantasi Keliling Dunia dan 31 wahana resmi + Conjuring +Rp35rb: gerbang Ancol Rp35rb lalu Dufan normal 275/300/400rb cek tanggal, puncak 19 Des-3 Jan 10.00-20.00 HoliDeals H-1 Rp320rb lawan hari-H Rp400rb, anak <100 cm gratis, Turangga-Rangga 40 kuda, Halilintar 1987 loop-corkscrew >125 cm, Hysteria-Tornado >145 cm, Bianglala senja, Arung Jeram-Niagara basah, Ice Age indoor, Happy Family simulator sejak 1 Des 2025; status wahana harian cek ancol.com, tur 360 resmi lama tidak ditemukan."},
     {name:"Masjid Istiqlal",type:"istiqlal",desc:"Istiqlal & Katedral berhadapan di Jl. Katedral, keduanya gratis: kubah 45 m 12 kolom 5 lantai kapasitas 200.000, Gate 5 Al-Fattah tur gratis pinjam jubah, menara 96,66 m bedug raksasa, Teras Raksasa; Katedral 1901 menara kembar 60 m Rozeta, nave 60 m, Gua Maria 1979, museum pindah 2017; Terowongan Silaturahmi belum terbuka luas untuk umum, akses terarrange, jam khusus Natal, rute publik zebra cross."},
     {name:"Pulau Pari",type:"pulaupari",desc:"Kepulauan Seribu selatan-ke-utara: 360 resmi gratis Tidung Kecil dan Bidadari, feri Kali Adem Rp44-80rb speedboat cek dermaga 2026, Pari Pasir Perawan, Pramuka hatchery-keramba, Harapan, Sebira."},
     {name:"Pulau Tidung",type:"pulautidung",desc:"Tidung Besar kampung sepeda Lampu Delapan Saung Cemara Kasih, Jembatan Cinta +-800 m senja, Tidung Kecil museum kerangka paus rehabilitasi penyu nemo camping; 360 resmi Tidung Kecil hidup, Tidung Besar belum."},
     {name:"Pulau Harapan",type:"pulaulharapan",desc:"Hub hopping utara Kelapa Dua penyu, Dolphin-Bira snorkel, jembatan bakau senja, lanjut Sebira terjauh; open trip feri Rp370rb speedboat Rp950rb, musim barat Des-Feb cek ombak."}]},
 bogor:{name:"Bogor\u2013Puncak\u2013Sukabumi",pin:"Bogor",area:"Bogor \u00b7 Puncak \u00b7 Cianjur \u00b7 Sukabumi",x:-27.5,z:11,modes:["open", "private"],
   grad:"linear-gradient(135deg,#059669,#84cc16)",
   main:{name:"Taman Safari Bogor",type:"tamansafari",soon:1,desc:"Cisarua di Jalan Raya Puncak: safari drive-through 170 ha, jerapah, gajah, zebra, harimau dan Panda Palace dengan sepasang patung panda."},
   subs:[
     {name:"Kebun Raya Bogor",type:"kebunrayabogor",soon:1,desc:"87 ha sejak 1817 samping Istana Bogor Jl. Juanda 13, pintu pengunjung 1/3/4, Sen-Jum 08.00-16.00 weekend 07.00-16.00, tiket Rp15.500/25.500 cek resmi, avenue Kenari, Kolam Gunting, Museum Zoologi Immerzoa, Taman Meksiko, Jembatan Gantung Ciliwung, Griya Anggrek, Astrid Avenue."},
     {name:"Istana Bogor",type:"istanabogor",soon:1,desc:"28,86 ha Jl. Ir. H. Juanda No.1 samping Kebun Raya: kunjungan istana gratis khusus rombongan maks 100 Sen-Jum 08.00-13.00 surat resmi >=7 hari, individu belum dilayani laporan Nov 2026, Gedung Induk Ruang Garuda 16 pilar-Teratai-Kaca Seribu, sayap kiri Panca Negara, rusa tutul, Museum Balai Kirti gratis Sel-Min 09.00-15.00 surat >=7 hari plus Virtual Museum 35 panorama."},
     {name:"Tugu Kujang",type:"tugukujang",soon:1,desc:"Obelisk putih 25 m di persimpangan Pajajaran, puncaknya bilah kujang Sunda keemasan; angkot hijau berputar di bawahnya."},
     {name:"Gunung Salak & Curug Nangka",type:"salak",soon:1,desc:"Massa gelap basah 2.211 m di barat Bogor, kawah Kawah Ratu berasap di lerengnya, Curug Nangka jatuh di hutan lereng utara."},
     {name:"Curug Cilember",type:"cilember",desc:"Curug 7 Cilember Megamendung hutan pinus Perhutani/Econique 800-900 mdpl: tujuh curug satu jalur menanjak nomor terbalik, Curug 7 paling bawah 300 m 5-15 menit gerbang kolam utama keluarga, Butterfly Dome 500 m2 12+ spesies Hobbit House Rabbit Park, sepeda layang flying fox panahan terapi ikan Jembatan Cinta, Curug 6 area bawah, Curug 5 bertingkat 450 m di atas 7 total 30-45 menit Camp 5 monyet laporan lama, Curug 4-3 licin anti selip, Curug 2 ujung trekking aman Perhutani, Curug 1 Kembar sekitar 50 m akses pemandu saja belum terverifikasi jangan janjikan. Tiket jangan kunci: operator Econique Jun 2026 Rp28.000, rentang Des 2026 Rp25.000-30.000 asing dan jam 17.00/18.00/21.00 berselisih konfirmasi loket, camping Camp 7-Camp 5-Lembah Pakis sekunder Rp35.000 tenda Rp180-350 ribu, longsor 20 Mar 2023 dua pedagang, hujan petir berhenti, 360 resmi penuh tidak ada."},
     {name:"Kebun Teh Gunung Mas",type:"gunungmas",soon:1,desc:"Hamparan teh mengikuti kontur di kedua sisi Jalan Raya Puncak KM 87, 800\u20131.200 mdpl, pemetik teh di antara barisan perdu."},
     {name:"Masjid Atta'awun & Telaga Warna",type:"attaawun",soon:1,desc:"Di puncak pas \u00b11.500 m: masjid berkubah bertumpuk mirip jamur raksasa, Telaga Warna kehijauan dan paralayang melingkar di atasnya."},
     {name:"Cimory Riverside \u00b7 Dairyland Riverside",type:"cimoryriverside",desc:"Dairyland Riverside Puncak, berganti nama dari Cimory Riverside 1 Jan 2023, Jl. Raya Puncak-Gadog KM.77 No.435 Leuwimalang Cisarua tepi Ciliwung: strip selatan parkir, Cimory Shop, restoran 3 lantai, Monster Aquarium arapaima-hiu-piranha, loket lalu Dairyland Bridge merah ke Forest Walk petting zoo, deret satwa timur, Rabbit Garden, kafe tikungan sungai, Duck Pond Dove Castle, halaman tengah berkuda-face painting-Catch The Fish, Fun Archery, busur utara domba Garut-Merino kambing Jawa keledai, ATV utara, malam Hutan Menyala 17.00-20.00, keluar River Walk jembatan merah kedua. Tiket resmi online 24 Des 2026 Combo 3 Siang Rp45.000 dan Combo 2 Malam Rp39.000 anak bawah 80 cm gratis deposit kartu Rp10.000 refund, combo lain dilaporkan belum di daftar resmi, Digital Forest-Moo Moo Playland laporan 2026 belum di peta resmi, Museum Lulu-Chocomory-Go Kart lama belum terverifikasi, 360 resmi tidak ditemukan."},
     {name:"Kebun Raya Cibodas",type:"cibodas",desc:"Cimacan Cipanas Cianjur 84,99 ha kaki Gede-Pangrango 1.300-1.425 mdpl sejak 1852, Sen-Jum 08.00-16.00 libur 07.00-16.00, tiket kebun 15,5rb/25,5rb PP 13/2026 plus retribusi kawasan 7rb sejak 14 Mei 2026 pengelola beda, kendaraan 35 lawan 40rb berselisih, Sakura 27 mekar Jan-Feb Jul-Agu Desember belum, Jalan Air Cibogo 15-18 m dekat gerbang, Kolam Besar 26 sejak 1901, Araucaria 320 m ditanam 1866, Rhododendron lambang, Obat Liana Gesneriaceae, Amorphophallus bonus mekar 4 tahunan, Paku, Taman Lumut 33 1.500 m2 buka lagi 13 Apr 2026 tetap di jalur, Nepenthes 32 sekitar 80 spesies sejak Des 2024, Konservatori 34, Mawar Batu Wornojiwo, kafe villa shuttle 30rb e-bike 35rb, trek Ciismun 1,1 km 25 m, Cibeureum bukan di kebun beda tiket TNGGP, Tour De 50/100/300rb, 360 resmi tidak ada."},
     {name:"Curug Cibeureum",type:"cibeureum",desc:"TNGGP Cibodas Sindangjaya Cipanas Cianjur, bukan Cibeureum Sukabumi/Bogor nama sama: jalur linear 2,8 km gerbang 1-1,5 jam sekali jalan pulang-pergi 5,6 km, Pos 1 jalur batu, Telaga Biru 1,4 km 0,25 ha biru-hijau alga, boardwalk Rawa Gayonggong baru sekitar 300 m kayu-plastik komposit 2026 GP100 digeser 25-27 Des, persimpangan Panyangcangan 2,4 km kiri puncak berizin kanan curug 15 menit, jalur sungai, tiga curug Cibeureum utama lumut merah Sphagnum gedeanum Cidendeng ramping Cikundul tersembunyi tinggi sekitar 40-50 m sumber lain 60 m. Tiket basis PP 36/2024 WNI 22/32rb pelajar 5+ 12/17rb parkir motor 5rb mobil 10rb plus retribusi kawasan 7rb sejak 14 Mei 2026 bisa menumpuk, angka lama 16/18,5rb dan pendakian 29/34rb masih beredar WNA belum terverifikasi, jam berselisih datang 07.00-09.00 masuk terakhir sekitar 14.00, wisata air buka lagi 21 Okt 2026 SE 25/2026 puncak dilaporkan tutup 3 Des beda aturan, Mandalawangi camping terpisah, open trip Jakarta 425-475rb laporan, 360 resmi tidak ada."},
     {name:"Istana Cipanas",type:"cipanas",soon:1,desc:"Istana presiden 1.100 mdpl di kaki Gede: rumah putih berveranda kayu keliling, kolam sumber air panas berasap di tamannya."},
     {name:"Taman Bunga Nusantara",type:"tamanbunga",desc:"Sukaresmi Kab. Cianjur dipasarkan Bogor 35 ha sejak 1995: gerbang Rp50.000 Garden Tram 60rb Exotic 70rb lawan tiket.com live Rp68.175 jam 08/09-17.00 berselisih domain lama dialihkan judi jangan tautkan, joglo cascade merak 25.000 topiari 60.000 karpet ganti 2-3 bulan kucing pita pink Baik Car, Jam Romawi dinosaurus, Air Victoria Mawar, Perancis, Labirin 1 ha dua pintu, Menara tinggi-lantai konflik, Bali Candi Bentar, Palem 100+, Mediterania kaktus, Jepang pagoda koi, Amerika, Danau Angsa amphitheatre, Rumah Kaca begonia 5rb, Alam Imajinasi 7 ha ATV go-kart kereta mini, Keranjang Sultan OTA 50.500 rute belum, 360 resmi-denah survei tidak ada."},
     {name:"Cianjur & Sawah Pandanwangi",type:"cianjur",desc:"Dua klaster terpisah, bukan satu tiket: Kampung Budaya Padi Pandanwangi Warungkondang bertiket Rp7.000 (Nov 2026) jam berselisih 08.00-16.00 lawan 07.00-17.00, 12 ha sawah terasering kaki Gede, tujuh rumah adat Sunda lima tipe atap, leuit, museum tani terkunci di video Okt 2026, gedung edukasi dan calon restoran masih dibangun, kereta gantung-menara pandang baru rencana 2021 belum terbukti ada, alamat Tegalega/Tegallega lawan Maps Mekarwangi berselisih; klaster kota gratis Alun-alun-Masjid Agung 1810-Pendopo eksterior saja, jam alun-alun dan akses pendopo belum terverifikasi, 360 resmi tidak ditemukan."},
     {name:"Gunung Gede\u2013Pangrango",type:"gedepangrango",desc:"VIRTUAL SAJA: pendakian puncak DITUTUP sejak Agu 2026 SE.21/2026 tanpa tanggal buka, pelanggar bisa blacklist, Gede Level I Normal penutupan karena kebakaran dan pemulihan ekosistem. Jalur Cibodas bercabang di Kandang Badak: Gede 2.958 m-Suryakencana atau Pangrango 3.019 m-Mandalawangi, Suryakencana bukan di antara keduanya. Tarif terakhir terbit 2H1M WNI 72/92rb pelajar 52/62rb WNA 435rb belum bisa dibeli saat tutup, kuota 300/hari laporan Apr 2026 lawan kerangka SOP 900/hari berselisih, zero waste sampah turun, edelweiss jangan dipetik blacklist 2 tahun SOP, Kawah Wadon jangan didekati 600 m, 360 resmi tidak ditemukan."},
     {name:"Situ Gunung",type:"situgunung",desc:"Kadudampit Sukabumi TWA +-100 ha TNGGP dua lapis tiket: gerbang 16/18,5rb lawan 22/32rb PP 36/2024 berselisih, jalur Merah 50rb 3,7 km pulang Anggrek status jembatan utama dipertentangkan, Kuning 75rb 2,5 km tanpa shuttle-Keranjang Sultan, Hijau/VIP mulai 100rb 1,5 km shuttle welcome drink, bundel pemula 150rb laporan, Ekspedisi Lembah Purba 300rb 6 km pemandu min 4, jam 07.00-16.00 weekday 17.00 weekend operator indeks bukan live. Loop loket menanjak, cabang danau floating lodge glamping, flying fox 733 m 150rb terpisah, Keranjang Langit baru 523 m +-160 m insiden 14 Jun 2026 jangan sentuh kontrol, Suspension Bridge 243x1,8 m tinggi 121 lawan 161 m, amphitheater musik, warung, Curug Sawer 35 m tubing, Keranjang Sultan rendah 3-5 m 100 lawan 200 m, Jembatan Merah +-196 m goyangan intens, Valley Spider Web, Jembatan Lembah Purba klaim 535 lawan 414 m jangan campur 243 m, rantai Tarzan-Ki Haji-Tanjakan Lumut-Malawangi-Ki Enteh-Walen-Tebe Batu-Dermaha urutan belum survei, Curug Kembar, 360 resmi tidak ada."},
     {name:"Sukabumi & Kebun Teh Goalpara",type:"sukabumi",desc:"Dua lapis jangan dicampur: kebun teh Goalpara 1908 PTPN I Regional 2 dan Goalpara Tea Park Desa Cisarua Sukaraja dibuka Des 2023 beroperasi Des 2026 ulang tahun ke-3 6 Des 2026, tiket staf Okt 2026 dewasa Rp40.000 anak 3-10 Rp30.000 wahana ekstra, jam dilaporkan 09.00-17.00 lawan lama 10.00-17.00 konfirmasi, posisi coaster-water play-kopi-Mini Zoo perkiraan, water play anak dan danau perahu bukan kolam dewasa, luas taman 5,85 ha PTPN lawan 10 ha blog; kota Alun-alun gratis Lapang Merdeka Tugu Kujang Masjid Agung tahun diperselisihkan museum dan mochi, 360 resmi tidak ditemukan."},
     {name:"Pelabuhanratu",type:"pelabuhanratu",desc:"Palabuhanratu ibu kota Kab. Sukabumi kota nelayan pantai selatan sekitar 60 km selatan Kota Sukabumi, bukan satu gerbang: hub Gadobangkong-TPI pasar ikan Hari Nelayan ke-65 21 Mei 2025, deret pantai barat Citepus-IP Citepus Samudra Beach legenda kamar 308 Cimaja surf karang 1-2 m Karang Hawu batu tungku Sumur Tujuh legenda Cibangban Sukawayana camping muara, cabang Geyser Cisolok, Goa Lalay Rawakalong kelelawar senja bukan Bogor, Geopark Ciletuh timur Palangpang 37,7 km sehari penuh green card UNESCO 2026-2029. Tiket semua berselisih Citepus 0-15rb Cimaja sekitar 5rb Karang Hawu 0-5rb Sukawayana 15/5rb camping 35rb Geyser 12/7rb rentang 5-12rb Goa Lalay parkir lawan 20rb, Parkir Someah Des 2026 resmi Perda 2rb motor 3rb mobil 2 jam pertama lawan lapangan 5rb/10rb tanpa karcis minta karcis bawa tunai, banjir kota berulang arus balik jangan berenang jauh, 360 resmi tidak ada."},
     {name:"Pantai Cimaja",type:"cimaja",desc:"Desa Cimaja Cikakak Kab. Sukabumi sekitar 8-10 km barat Palabuhanratu, pin -6.9612678,106.4858039 rating 4,6/132: pantai kerikil batu besar selancar bukan pasir putih renang, deret desa surf camp Cimaja Square Arya Grand Desa Nurda, jalur sawah sekitar 300 m, The Point kanan menengah ke atas Apr-Okt pagi 06.00-10.00, Indicators ahli, Karang Papak pemula nama Sunset berselisih lawan Karang Hawu jangan gabung. Tiket gratis sampai Rp7.000 menurut pintu masuk parkir tunai motor sekitar 3-10rb mobil 10-20rb verifikasi lokasi, fasilitas mengumpul di desa ulasan terbaru di pin tanpa warung, sewa papan 75-100rb les 200 lawan 400-475rb per 2 jam, Beach Club tutup permanen, Boardriders 16-17 Agu 2025, 360 resmi tidak ada klip 360 hanya 9 detik."},
     {name:"Geopark Ciletuh",type:"ciletuh",desc:"Ciletuh-Palabuhanratu UNESCO Global Geopark Sukabumi sejak Apr 2018, green card tertinggi revalidasi 30 Jun-4 Jul 2025 periode 2026-2029, bukan satu gerbang: luas 126.100 lawan sekitar 128.000 ha 74 desa 8 kecamatan 3 geoarea Ciletuh Simpenan-Jampang Cisolok berselisih, inti Ciemas amfiteater tapal kuda terbesar Indonesia sekitar 15x9 lawan 12x7 km membuka ke Samudra Hindia, rim Puncak Darma sekitar 230 lawan 340 mdpl dan Panenjoan 250-300 lawan 342 mdpl, basecamp Pantai Palangpang Ciwaru, rantai curug Cimarinjung sekitar 50 m Sodong kembar 20 m Cikanteh trek naik 30 menit Awang mini-Niagara 40x60 m Puncakmanik sekitar 100 m, Pulau Kunti perahu 400-600rb per perahu pendaratan rencana dibatasi sejak akhir 2023 verifikasi jangan promosikan mendarat. Tanpa tiket pusat jalan dan pantai terbuka umumnya gratis tiap titik retribusi sendiri 3-15rb parkir sekitar 3rb motor 5rb mobil bawa tunai kecil konfirmasi pengelola, jam curug sekitar 08.00-17.00 perkiraan, rute Loji Puncak Darma dulu lawan Waluran Panenjoan dulu Jakarta 4,5-6 lawan 7-8 jam tampilkan 5-8 jam berangkat pagi hindari gunung malam, ekstensi Pangumbahan penyu Geyser Cisolok Batik Purwasedar museum Tamanjaya, 360 resmi utuh tidak ditemukan."},
     {name:"Situs Gunung Padang",type:"gunungpadang",desc:"Karyamukti Campaka Cianjur, cagar budaya nasional sejak 2014: lima teras batu T1 utara terendah-terbesar ke T5 selatan tertinggi-terkecil sumbu barat laut-tenggara, tangga batu curam umumnya 370 anak tangga angka lain 378 dan 468 berselisih, tangga semen landai dan ojek loket-gerbang. Tiket resmi Hayuka Cianjur Rp5.000-15.000 jam 08.00-17.00 terverifikasi 24 Des 2026, laporan lokal 20 Des 2026 tutup 16.30 Jumat dari 13.00 pemandu sekitar Rp100.000 berselisih cek sebelum berangkat. Usia teras tampak sekitar 2.000 tahun arang 117-45 SM terbit, klaim piramida 27.000 tahun ditarik Mar 2024, pengumuman 6.000 SM Nov 2025 belum peer-review, rekonstruksi diresmikan 15 Des 2025 di Teras 5 lanjut T4 ke T1 sampai akhir 2026, zona inti usulan 3,57 ke 13,97 ha belum ketetapan. Sumur mata air kaki T1, batu kecapi jangan dipukul, nama lokal singgasana-kanuragan-kujang verifikasi juru pelihara, panorama kebun teh dan Gede-Pangrango, licin basah jangan duduk-panjat-pindah batu, 360 resmi terkini tidak ada."},
     {name:"Cimory Dairyland",type:"cimory",desc:"Dairyland Farm Theme Park Puncak Megamendung bukan Cisarua Riverside: 3 zona Dairyland petting zoo, Magic Village Hobbit selatan, De Windmills kincir barat GoKart Skyride ATV, combo 3 zona online resmi Rp75.000 anak di bawah 80 cm gratis, jam Sen-Jum 08.00-17.30 akhir pekan 07.00-18.00 loket tutup 60 menit sebelumnya, harga per zona sekunder berselisih, waterpark klaim belum terverifikasi tidak dimodelkan, tarif parkir belum pasti, 360 resmi tidak ditemukan."}]},
 garut:{name:"Garut\u2013Tasik\u2013Pangandaran",pin:"Garut",area:"Garut \u00b7 Tasikmalaya \u00b7 Pangandaran",x:-21,z:15,modes:["open", "private"],
   grad:"linear-gradient(135deg,#0e7c8c,#84cc16)",
   main:{name:"Pantai Pangandaran",type:"pangandaran",desc:"Semenanjung satu kawasan bertiket Rp20.000 per orang termasuk Batu Hiu parkir terpisah: Pantai Barat sunset renang keluarga Skywalk lifeguard sewa ATV, Pantai Timur sunrise watersport seafood Plaza Air Mancur, ujung selatan TWA Pananjung tiket terpisah berselisih WNI 10-22rb Gua Jepang Lanang Pasir Putih bangkai Viking jangan panjat, cabang TPI Cikidang Aquarium eks Piamari Jembatan Merah, barat Kampung Turis Taman Suarsih 2025 Sunset Park Cikembulan Karangtirta belum pasti Batu Hiu, Batukaras-Madasari zona terpisah, kawasan dilaporkan 24 jam wahana siang, 360 resmi tidak ditemukan."},
   subs:[
     {name:"Gunung Papandayan",type:"papandayan",desc:"TWA Gunung Papandayan Cisurupan Garut 2.665 mdpl erupsi terakhir 2002 sekitar 225 ha: jalur pemula Grade II Camp David 1.900-2.000 mdpl, Pos 5-6 kawah belerang lewat saja sejak blue fire 24 Sep 2026 buka lagi 29 Sep Level I Normal, Kawah Mas Baru Nangklak Pengantin, Pos 7, Ghober Hoet, Pondok Saladah 2.288 mdpl, Hutan Mati cantigi hitam 2002 ujung pendakian pembatasan 7 Des 2026, Tegal Alun edelweiss cek izin, total 5,60 km loop 7-8,5 km. Tiket domestik berselisih 20-30rb kerja 30-45rb libur menurut sumber asing konsisten 200/300rb camping tambahan sekitar 35rb status camp Saladah dilarang manajer 7 Des lawan klaim buka 2 Des verifikasi pengelola, jam berselisih kementerian 07.30-16.00 lawan manajer Sabtu 24 jam, menara pandang kolam termal Brondong Camp, Tepas Papandayan infinity pool terpisah sekitar 10rb, 360 resmi tidak ditemukan."},
     {name:"Cipanas Garut",type:"cipanasgarut",desc:"Kawasan air panas Tarogong Kaler kaki Gunung Guntur sekitar 6 km dari Garut, bukan satu gerbang: Sabda Alam waterpark keluarga resmi 45/60rb tutup 16.00, Nagara screen pool malam harga dewasa berselisih cek operator, Kampung Sumber Alam bungalow ijuk di atas kolam ikan Tasik Madu 40/50rb, Danau Dariza rumah Nusantara seluncuran 38 m 35/40rb, Cipanas Indah hemat 15-25rb, bilik tradisional Ciengang tiket belum pasti, Cahaya Villa tur 360 resmi 91 titik, mobil masuk kawasan 10rb simpan karcis, sumber air sekitar 49 derajat berendam singkat."},
     {name:"Tasikmalaya & Galunggung",type:"tasikmalaya",desc:"Galunggung Linggajati Sukaratu bibir kawah saja jangan turun atau berenang danau, tangga kuning 620 biru 510 Perhutani, danau zamrud kerucut sinder 1982-83, Level I Normal 4 Des 2026 cek MAGMA, tarif kawah 15-17rb Cipanas 11-20rb laporan berselisih jam jangan janjikan malam, Cipanas 37-50 derajat, kota Alun-alun gratis Masjid Agung atap emas 1886-88 Cihideung payung kelom kuliner TO kupat tahu, 360 resmi tidak ditemukan."},
     {name:"Green Canyon",type:"greencanyon",desc:"Cukang Taneuh Kertayasa Cijulang Kab. Pangandaran, sungai linear bukan taman bebas: Dermaga Ciseureuh ketinting 3 km Sungai Cijulang, Mulut Gua Palatar hujan abadi, Batu Tengah terminus perahu, berenang bertali Batu Payung lompat 4-5 m dikutip tak dijanjikan, Kolam Putri panjatan licin 5 m, body rafting terbalik Guha Bau 5/10 km jeram nama belum pasti. Masuk Rp10.000 resmi kabupaten, perahu 150-235rb per perahu berselisih bertanggal, rafting khas 160-250rb/orang tutup Jumat kuota 500/hari usia berselisih, jam 07.30/08.00-16.00 Jumat 13.00 berselisih, penutupan level air perahu 100 cm rafting 60 cm cek pagi ini, jembatan tanah sebagian runtuh belum pasti, 360 khusus tidak ditemukan."},
     {name:"Pantai Batu Karas",type:"batukaras",desc:"Desa Batukaras Cijulang Kab. Pangandaran, teluk U sekitar 600 m utara-selatan diapit Bukit Batu Karas dan Bukit Bungalow: gerbang dan parkir Legok Pari, deret desa Jl Pantai kafe warung seafood rental homestay, Legok Pari beach break pasir lembut untuk les pemula, The Point ombak kanan panjang longboard, Karang reef pasang tinggi dan Bulak Benda perahu untuk menengah, selatan dekat bukit berbatu lebih tenang renang keluarga tangga-jembatan panorama, perahu nelayan, muara Cijulang Dermaga Laguna bakau Jembatan Cinta Bojong Salawe perahu operator berselisih, kafe senja Le Pari. Tiket zonasi 2026 Rp15.000 per orang termasuk Madasari parkir terpisah konfirmasi di lot, tabel per kendaraan lama basi jangan pakai, papan 75-100rb les 150-350rb rentang berselisih, musim kering Apr-Okt selancar pagi, Green Canyon 6-7 km tiket terpisah, tur 360 khusus tidak ditemukan."},
     {name:"Darajat Pass",type:"darajat",desc:"Waterpark air panas geotermal bertingkat Jl. Darajat Km 14 Karyamekar Pasirwangi Garut sekitar 25 km dari kota via Samarang, dilaporkan buka 24 jam: kolam anak bawah ember tumpah, kolam atas lebih panas kedalaman 30-190 cm, Rainbow Slide sekitar 120 m, outbound ATV kuda flying fox trampolin bayar per wahana, Resto Cileuleuy, penginapan Sukasari sampai Bungalow Pasirwangi, camping, panorama Cikuray. Tiket berselisih 30rb hari kerja, akhir pekan anak 30 dewasa 35rb, provinsi 35rb, Lebaran 40rb, situs resmi darajatpass.com mati 403 per 24 Des 2026 konfirmasi operator, Puncak Darajat Km 15 area kedua jangan gabung, tur 360 resmi tidak ditemukan."},
     {name:"Citumang",type:"citumang",desc:"Body rafting berpelampung Desa Bojong Parigi Pangandaran sekitar 15 km 30 menit dari Pantai Pangandaran, Wana Wisata Perhutani 6,6 ha: Parkir 1 titik kumpul Parkir 2 shelter terpisah, kolam terapi ikan gazebo warung, jungle trek sekitar 500 m, cabang Green Valley tambahan 25rb panjang 700 m lawan 1 km berselisih, Goa Citumang start gua 50 lawan 30-35 m berselisih, loncat sekitar 8 m opsional tinggi 7-12 m berselisih, Tarzan 2-3 m, Curug Kalinumpang 3 m Rere 0,5 m Dori 1 m titik keluar evakuasi, DAM irigasi, kolam finis nasi liwet, rute 1,5 km 1,5-2 jam. Tiket masuk kawasan saja 20rb kerja 25rb akhir pekan, paket online 69-150rb per orang menurut rombongan Lengkap 85 lawan 100rb berselisih walk-in 125-150rb, jam mulai 07.30-14.00 lawan 08.00-15.00 kawasan 08.00-17.00 cek hari sama, banjir bandang 19 Okt 2025 50 diselamatkan hujan hulu, tur 360 resmi tidak ditemukan."},
     {name:"Kampung Naga",type:"kampungnaga",desc:"Kampung adat Sunda Desa Neglasari Salawu Tasikmalaya di lembah Sungai Ciwulan sekitar 26 km dari Garut, inti tanpa listrik jaringan: turun 400+ tangga batu angka berselisih, tiga zona suci bersih kotor, rumah panggung ijuk seragam pintu utara-selatan timur-barat pamali bangunan sekitar 109-113 berselisih, Bale Patemon masjid bedug kentongan leuit anyaman angklung, Bumi Ageung dan hutan keramat tertutup tanpa foto. Tanpa tiket masuk bayar parkir pemandu lokal tarif terperinci Mei 2024 basi parkir motor 3rb mobil 10rb bus 40rb pemandu 150rb, jam 08.00-17.00, tutup 1 Jun-31 Agu 2026 pemulihan ekosistem Des 2026 tampak buka konfirmasi dulu, tur 360 resmi tidak ditemukan."},
     {name:"Masjid Agung Tasikmalaya",type:"masjidtasik",desc:"Masjid Agung Kota Tasikmalaya Jl. Mesjid Agung No.01 Yudanagara Tawang di barat Alun-Alun sekitar 1 km dari stasiun, dibangun 1886-1888 bentuk sekarang renovasi total 2000 Slamet Wirasonjaya konsep masjid terbuka: lahan 7.215 m2 bangunan 2.456 m2 kapasitas sekitar 8.000, lima atap kerucut aksen emas, empat menara 33 m gaya Masjidil Haram, pelataran taman plaza palem serambi, ruang ibadah karpet hijau mimbar pembatas, wudu toilet terpisah, sekretariat DKM mukena Al-Qur'an, pendopo bedug MURI terbesar 4 m kondisi kulit belum terverifikasi. Masuk gratis buka 24 jam, parkir berselisih gratis-sukarela lawan motor 2rb mobil 5rb, foto di luar waktu salat, naik menara belum terverifikasi, denah resmi dan tur 360 resmi Ancol tidak ditemukan, klaim 360 Smart City Bidadari perlu dicek."}]},
 cirebonvac:{name:"Cirebon\u2013Kuningan",pin:"Cirebon",area:"Cirebon \u00b7 Kuningan \u00b7 Majalengka",x:-20,z:3,modes:["open", "private"],
   grad:"linear-gradient(135deg,#a84a38,#1d4e7e)",
   main:{name:"Keraton Kasepuhan",type:"keratonkasepuhan",desc:"Keraton Kasepuhan Jl. Kasepuhan No.43 Lemahwungkuk Cirebon, sumbu utara-selatan bergerbang: Alun-alun Sangkala Buana Masjid Agung Sang Cipta Rasa barat Panca Ratna-Niti, Kali Sipadu Kreteg Pangrawit, Siti Inggil podium bata merah 1529 lima mande piring porselen 1745, Pengada Langgar Agung, Museum Pusaka Kereta Singa Barong naga-belalai-sayap buraq, Lawang Gledegan Taman Dewandaru macan putih, Museum CAVE AI LOTUS 2024, Jinem Pangrawit bangsal Panembahan, Kaputren-Dalem Arum privat eksterior, petilasan Pakungwati lapisan 1430 sumur-sumur, Lawang Sanga. Tiket-jam berselisih resmi mulai Rp20.000 08.00-17.00 lawan terusan Rp25.000 Des 2025 tutup 18.00 sumber lain konfirmasi loket, pemandu nego, 360 resmi belum terbit."},
   subs:[
     {name:"Gunung Ciremai",type:"ciremai",desc:"TNGC dibuka lagi 1 Des 2026 lima jalur resmi setelah tutup musim kemarau dan kebakaran 289 ha, booking ketat min 4 orang tenggat H-2 lawan hari-H berselisih, all-in Apuy-Palutungan 110/120rb, tulang punggung Apuy Berod-Arban-Tegal Pasang-Masawa-Jamuju-Sanghyang Rangkah-Simpang-Goa Walet-Puncak Sunan Cirebon 3.078 mdpl bibir saja jangan turun kawah, air kamp utama terbatas, kuota Palutungan aman 450/hari jalur lain belum pasti, 360 resmi tidak ditemukan."},
     {name:"Masjid Agung Sang Cipta Rasa",type:"sangciptarasa",desc:"Masjid Agung Sang Cipta Rasa Jl. Kasepuhan No.43 Lemahwungkuk Cirebon di barat alun-alun samping Keraton Kasepuhan, masjid aktif gratis dilaporkan buka 24 jam infak sukarela pemandu Rp50-75rb parkir motor Rp3rb mobil Rp10rb: dinding bata merah berpiring porselen gapura paduraksa, pintu Narpati 2,40x1,24 m hari buka berselisih, serambi luar timur pawestren lokasi berselisih, Prabayaksa Pemandangan, bedug Sang Guru Mangir, Banyu Cis diyakini setara Zamzam, sembilan pintu rendah Wali Songo, ruang utama 17,8x13,3 m 30 tiang saka tatal, mihrab Surya Majapahit tiga ubin Iman Islam Ihsan, mimbar Sang Renggakosa dua maksurah Kasepuhan-Kanoman, Adzan Pitu tujuh muazin Jumat, atap limasan tumpang tiga tanpa kubah tanpa memolo legenda Banten, tahun 1480 lawan 1498-1500 berselisih, 360 resmi interior tidak ditemukan."},
     {name:"Gua Sunyaragi",type:"sunyaragi",desc:"Taman Air Guha Sunyaragi Jl. Sunyaragi No.5 Kesambi Cirebon, gua buatan Keraton Kasepuhan dikelola BPTAGS: gerbang barat-selatan, Alun-alun Pandekemasan Kolam Simanyang, Pengawal bengkel senjata, Jinem Mande Beling, Langse tirai air, Peteng Puncit Gajah, Kaputren, Candi Bentar, Kelanggengan Padang Ati, Monumen China bukan makam, Bale Kambang, Arga Jumut ruang 1x1 m bukan terowongan Mekkah, Pesanggrahan 1848. Tahun 1703 lawan fase 1529/1536/1596 dan luas 15 lawan 3 ha berselisih, tiket gerbang Rp15.000 pelajar Rp10.000 08.00-17.00 WIB Des 2026 Traveloka Rp17.000 kanal, pemandu sekitar Rp50.000, sistem air banyak kering, wahana verifikasi, 360 resmi tidak ditemukan."},
     {name:"Astana Sunan Gunung Jati",type:"gunungjati",desc:"Makam Sunan Gunung Jati Jl. Alun-Alun Ciledug No.53 Astana Gunung Jati Kab. Cirebon 5-6 km utara kota tepi Pantura, Astana Gunung Sembung dua bukit lawan Gunung Jati Datuk Kahfi seberang jalan, buka 24 jam tanpa tiket resmi infak sukarela parkir terpisah tarif resmi tidak ditemukan: alun-alun beringin Mande Mangu Pendopo Ringgit, Gapura Wetan umum Kulon Syawalan keluarga sultan, Sumur Jati, Gedung Jimat sepuluh guci Ming, Balemangu Pajajaran 9,80x9,80 m 1479, Pendopo Soka, Weregu Pekemitan juru kunci, halaman tahlil piring porselen 29 kelompok makam, Gedong Raja Sulaeman, Pelayonan Pintu Mergu Ong Tien, berhenti sebelum Lawang Pesujudan batas pintu 3-4-5 berselisih, diagram terbatas Ratnakomala-Teratai, cabang Datuk Kahfi Puser Bumi Goa Garba Iman, penataan Jun 2026, 360 resmi tidak ditemukan."},
     {name:"Kampung Batik Trusmi",type:"trusmi",desc:"Batik Trusmi Weru-Plered Cirebon, tiga hal jangan dicampur: Kampung/Kawasan Batik gratis galeri sekitar 08.00-21.00, BT Batik Trusmi Jl. Trusmi No.148 toko besar sejak 2011 sekitar 08.30-20.00 Sabtu sampai 21.00 sebagian daftar, dan Pasar Batik Trusmi pasar tematik pemerintah diresmikan 14 Apr 2015. Koridor Jl. Syekh Datul Kahfi H. Abbas Trusmi tiga zona belanja kuliner budaya makam Ki Buyut Trusmi koperasi pelatihan, motif Mega Mendung Singa Payung Naga Saba Taman Arum, Trupark Museum berbayar harga 2023 Rp50rb weekday Rp60rb weekend anak Rp35rb belum terkonfirmasi 2026 jam berselisih, Batik Kitchen tahu gejrot nasi lengko empal gentong, membatik canting malam bawa pulang, oleh-oleh sirup tjampolay terasi kerupuk seblak. Inspeksi Wamenpar 15 Des 2026 puncak Nataru 25-27 Des, 360 BT di 360Go terdaftar tetapi tautan Lihat VT 404 terverifikasi live 25 Des 2026."},
     {name:"Pantai Kejawanan",type:"kejawanan",desc:"Wisata Bahari Kejawanan (WBK) Jl. Pelabuhan Perikanan Pegambiran Lemahwungkuk Kota Cirebon di samping Pelabuhan Perikanan Nusantara, diresmikan 22 Okt 2023 dikelola PPN Kejawanan: tiket Rp5.500 termasuk pantai mangrove spot foto asuransi plus portal parkir terpisah simpan karcis, jam resmi tiap hari Senin-Jumat 06.00-18.00 weekend 05.30-18.30 WIB daftar Senin Selasa tutup basi, huruf WBK, kuliner seafood halal verifikasi, playground, tiga gazebo, tanggul beton sunset Ciremai, jembatan kayu, ayunan di laut tergantung pasang surut, terapi lumpur bukan obat terbukti, perahu Rp15-25rb, Taman Mangrove barat Jan 2025 Dermaga Rindu, pemecah ombak terbatas, air keruh kecokelatan bukan pasir putih, inspeksi Wamenpar 15 Des 2026 Nataru sampai 10.000 per hari, 360 resmi tidak ditemukan."},
     {name:"Setu Patok",type:"setupatok",desc:"Setu Patok (Situ Patok) Desa Setupatok Mundu Kab. Cirebon sekitar 12 km dari alun-alun, waduk Belanda 1921-1925 Sungai Cikaramat irigasi kini sekitar 1.900 ha: masuk gratis daftar 24 jam tanpa pengelola khusus, parkir motor Rp2-3rb mobil Rp5rb, getek bukit tengah sekitar Rp20rb pelampung sepakati, luas 175 lawan 45 ha berselisih, tanggul sunset siluet Ciremai jangan berenang di waduk, deret warung tiba 16.00, mancing mujair nila gabus alat sendiri, cobek batu desa, bukit pulau tengah curam perahu saja, Makam Pangeran Glotak ziarah Kamis-Jumat hormat, legenda patok benang tradisi lisan, Goa Jepang barat tidak terkelola, kafe Sinarancang selatan, Taman Siwalk status tiket belum terverifikasi, musim surut tepi jadi savana, jalan berlubang Nov 2026, 360 resmi tidak ditemukan."},
     {name:"Telaga Biru Cicerem",type:"cicerem",desc:"Telaga Biru (Talaga Biru/Situ Cicerem) Desa Kaduela Pasawahan Kab. Kuningan kaki Ciremai dikelola BUMDes Arya Kamuning, luas 2,7 lawan 2 ha berselisih: tiket pengelola Des 2026 Rp15.000 dewasa-anak rombongan 30+ diskon 10% buka 07.00-17.00 parkir motor Rp3rb mobil Rp5rb bus Rp25rb, dermaga kayu koi jangan berenang kedalaman berselisih, ayunan tunggal-ganda sarang burung Rp10rb, love jembatan cinta gazebo atas air Rp5rb, perahu Rp10rb, kayak transparan Rp100rb/20mnt foto Rp150rb drone Rp250rb, gazebo Rp50rb, Pendopo Kidama 200 orang Rp300rb, food court mushola Al-Mughnii, jeep pinus 4km Rp450rb 6km Rp550rb, patilasan wali meja batu patung verifikasi, flying fox mungkin pensiun, akses kursi roda belum ada, Cirebon 20-21km Kuningan 30-33km, 360 resmi tidak ditemukan."},
     {name:"Talaga Remis",type:"talagaremis",desc:"Telaga Remis (Talaga Remis) Desa Kaduela Pasawahan Kab. Kuningan kaki Ciremai dikelola Perumda Aneka Usaha, kawasan hutan sekitar 13 ha telaga sekitar 3,25 ha: tiket paling sering disebut Rp20.000 parkir Rp3-5rb wahana bila jalan Rp5-20rb, jam Maps 09.00-16.00 lawan artikel 08.00-17.00 berselisih, jalan Kaduela-Remis 3 km dihotmix Okt 2026, jembatan-causeway ikon foto, gazebo piknik warung, ayunan air sepeda bebek perahu flying fox status operasi belum terverifikasi ulasan terbaru sepi kurang terawat eceng, jalur keliling hutan licin hujan, mancing-renang-kemah aturan berselisih, legenda Pangeran Selingsingan, Cicerem dan Nilem tiket terpisah, akses kursi roda belum ada, 360 resmi tidak ditemukan."},
     {name:"Gedung Linggarjati",type:"linggarjati",desc:"Museum Gedung Perundingan Linggarjati Desa Linggarjati Cilimus Kab. Kuningan kaki Ciremai, rumah kolonial putih genting merah jendela hijau bekas Hotel Rustoord: tiket paling didukung Rp10.000 dewasa Rp5.000 anak-pelajar Perda 1/2024 indonesia.travel mulai Rp5.000, jam Selasa-Minggu 08.00-16.00 lawan tiap hari berselisih Senin belum pasti, parkir Rp2-5rb tidak konsisten tiket online belum live, relief Sjahrir-Killearn-van Mook, ruang masuk diorama maket teks 17 pasal, ruang perundingan meja hijau papan nama notulen hitungan meja berselisih jangan duduk, 7 kamar delegasi, ruang makan servis sekretaris, ruang belakang Soekarno-Killearn, taman belakang monumen pokok persetujuan batu hitam lima pilar, kolam rusa lapak laporan lama verifikasi, paviliun garasi akses belum jelas, revitalisasi digital AI Apr 2026 rencana belum terkonfirmasi selesai, 360 resmi belum terbit."},
     {name:"Cibulan",type:"cibulan",desc:"Objek Wisata Cibulan Desa Maniskidul Jalaksana Kab. Kuningan kaki Ciremai, pemandian mata air dingin bukan air panas diresmikan 1939 sekitar 5 ha: tiket bertingkat hari biasa anak Rp18rb dewasa Rp20rb akhir pekan anak Rp20rb dewasa Rp22rb hari raya sampai Rp25rb tabel ringkas Sisparnas Rp20-25rb parkir motor Rp3rb mobil Rp5rb bus Rp25rb jam sering 08.00-17.00 sebagian 07.00 konfirmasi loket, kolam historis 35x15 m dan 45x15 m dangkal 60/120 cm ikan dewa kancra bodas keramat jangan ditangkap pakan apel merah fish kiss petugas, kini lima kolam kapasitas 6.000 hitungan 2/3/5 berselisih, waterpark terapi ikan sepeda bebek flying fox panahan operasi harga verifikasi, Tujuh Sumur barat Kejayaan Kemulyaan Pengabulan Cirancana legenda kepiting emas Cisadane Kemudahan Keselamatan petilasan Prabu Siliwangi Kawin Cai hormat, Taman Narayana dan Situ Batu Gajah baru 2025-2026 gazebo gratis Situs Batu Gajah kepercayaan Pajajaran Galuh, toilet difabel tidak tercatat, 360 resmi tidak ditemukan."},
     {name:"Curug Putri Palutungan",type:"curugputri",desc:"Curug Putri Buper Palutungan Desa Cisantana Cigugur Kab. Kuningan lereng Ciremai kawasan TNGC sekitar 10 km kota Kuningan dikelola koperasi: tiket terbaru LPPL Des 2026 dewasa Rp20rb hari biasa Rp25rb akhir pekan anak Rp15rb daftar lain masih Rp15-17,5rb jam berselisih konfirmasi loket parkir Rp6-50rb, jalan pinus sekitar 200 m licin, kolam alami bertingkat tepi dangkal, tirai putih sekitar 20 m sumber umum lawan 9 m kutipan 2019 di lava Gegerhalang, legenda bidadari gaun putih label mitos, camping Rp25rb per orang per malam glamping harga tanya pengelola, hammock saung warung spot foto tebing ATV verifikasi, hujan lebat tinggalkan sungai risiko air bah, 360 resmi tidak ditemukan."},
     {name:"Taman Kota Kuningan",type:"tamkot",desc:"Taman Kota Kuningan Tamkot Jl. Veteran No.36 seberang Masjid Agung Syiarul Islam, alun-alun gratis nominal 24 jam bayar parkir Rp2-5rb wahana kuliner, bekas Kuningan Plaza proyek 2008 revitalisasi Jawa Barat 2020-2022 diresmikan 30 Jan 2022 luas 3.500 m2 satu sumber biaya berselisih Rp15M lawan Rp23,5M lawan Rp25M kontraktor tidak ditemukan: monumen KM-0 merah bukan titik nol asli 160 m Pasar Kulon, JPO warna-warni ke masjid, kolam air mancur taman relief, patung kuda Si Windu hitungan 1 lawan 4, jogging CFD latar Ciremai, area colosseum belakang, jembatan merah food court Puspa PKL dipersoalkan Nov 2026 tahu lumbung hucap, wahana gowes neon skuter lukis, lingkar delman kuda Rp10-20rb panduan, 360 resmi tidak ditemukan."},
     {name:"Waduk Darma",type:"wadukdarma",desc:"Waduk Darma Desa Jagara Darma Kab. Kuningan sekitar 12 km kota jalur Cirebon-Kuningan-Ciamis latar Ciremai, danau irigasi Cisanggarung luas berselisih 400 lawan 425 lawan 437-440 ha kawasan wisata Jaswita Jabar 4,5 ha Pergub 21/2023: tiket Des 2026 dewasa Rp17.500-20.000 anak Rp12.500-15.000 jam 08.00-17.30/18.00 buka 07 lawan 08 situs resmi error konfirmasi, plaza boardwalk sculpture tahap revitalisasi belum terverifikasi lengkap, pedestrian jogging ramah disabilitas, gazebo saung, dermaga perahu sekitar Rp20rb, banana Rp35-40rb gladiator Rp40-50rb combo Rp125rb, playground foodcourt UMKM tutut masjid, camping campervan pitch Rp75rb satu video luxury camp Rp550-650rb, sunset 16.30-18.00, keramba Nusa Munjul Goong irigasi 22.600 ha kapasitas 29 lawan 37,9 juta m3 kedalaman 100 m tidak kredibel, bendungan urugan PT Gateni dimensi tahun 1962 lawan 1972 berselisih akses puncak belum terkonfirmasi, Jagara Eco Park terpisah BUMDes tiket parkir Rp5rb fun slide Rp25rb jam berselisih, 360 resmi tidak ditemukan."},
     {name:"Bandara Kertajati",type:"kertajati",desc:"BIJB Kertajati KJT WICA Majalengka satu terminal T1 landasan 14/32 3.000 m wide-body atap merak skylight ETFE motif Megamendung: lantai 1 aula publik informasi ATM BJB Mandiri suvenir batik Trusmi jajanan Ciayumajakuning antarmoda, lantai 2 check-in mata merak ruang tunggu lounge Roti O tenant berubah, domestik stop 2 Jun 2025 hanya Scoot Singapura frekuensi jam tarif berselisih cek maskapai, haji musiman divert 777 Sep 2026, rencana MRO Jan 2026 belum terverifikasi, sepi parkir kosong 21-22 Des 2026 rumor alih kelola belum resmi, tur edukasi resmi Rp32.500 formulir rombongan, DAMRI Bandung-Indramayu Rp60.000 jadwal Sep 2026 konfirmasi, 360 resmi tidak ditemukan."},
     {name:"Jatiwangi Genteng",type:"jatiwangi",desc:"Jatiwangi Majalengka Kota Terakota genteng tanah liat: Jatiwangi Square ex Pabrik Gula gerbang terakota lapangan Rampak Genteng triennial sejak 2012 terakhir 11 Nov 2024 berikut cadence 2027 belum terkonfirmasi tiket tidak ditemukan, Jebor Hall ex pabrik genteng JaF sejak 2005 Jl Makmur 71 Jatisura lawan 604, Museum Kebudayaan Tanah 2018 dari kreweng gratis sumber lama jam cek JaF, galeri studio radio residensi Apamart Forum 27-an, jebor kerja 157 industri kecil izin pemilik galian giling pres Palentong 29x22 lawan 29x20 Morando 33x25 rak jemur tungku hawu sortir SNI 9360:2025 38 IKM SNI, asal 1905 lawan 1957, Gentengisasi 8 Nov 2026 Pasar Lama 2,4 juta genteng tuntas 30 Nov 600 truk MURI, harga genteng sinyal lama cek pabrik, 360 resmi tidak ditemukan."},
     {name:"Masjid Al-Imam Majalengka",type:"alimam",desc:"Masjid Agung Al-Imam Majalengka Kulon di sisi barat Alun-Alun Majalengka: kubah dan 4 menara menghadap lapangan rumput sintetis, strip air mancur tengah, blok terakota amfiteater-rooftop-perpustakaan di timur, 4 gerbang, pendopo dan foodcourt selatan. Alun-alun gratis 24 jam parkir terpisah, masjid aktif tanpa tiket terdokumentasi jam tidak diterbitkan Maps sempat bertanda tutup sementara bertentangan kegiatan Jumat Berkah 11 Des 2026, bentuk kini renovasi 2018 diresmikan 20 Mar 2020 alun-alun 21 Apr 2021, asal wakaf KH Imam Safari tahun berdiri 1860-an sampai 1880-an belum pasti, luas 2.475 m2 kapasitas 2.500 satu sumber blog, tur 360 resmi tidak ditemukan hanya 3 panorama eksterior Google Maps."},
     {name:"Terasering Panyaweuyan",type:"panyaweuyan",desc:"Terasering Panyaweuyan Sukasari Kidul Argapura Majalengka lereng Ciremai, ladang aktif bawang dan sayur mengikuti kontur bukit bukan sawah tergenang: masuk Rp5.000-Rp12.000 parkir motor Rp2-3rb mobil Rp5-10rb jam Maps Senin-Jumat 07.00-17.00 akhir pekan 06.00-18.00 WIB klaim 24 jam lama ditolak, jalan desa sempit menanjak, warung gazebo toilet musala, tangga warna-warni naik sekitar 300 m, dek pandang sekitar 20x15 m laporan 2022 latar Ciremai, puncak papan nama, jalur ladang jangan injak tanaman, hijau terdalam Des-Jan lawan Mei-Jul berselisih, cahaya 05.30-08.00 izin sunrise konfirmasi, cabang Lawang Saketeng dek kayu amfiteater saung segitiga tiket gabungan belum terverifikasi, ketinggian berselisih tidak dikunci, tur 360 resmi tidak ditemukan Street View dan 16.520 foto Maps."},
     {name:"Curug Ibun Pelangi",type:"curugibun",desc:"Curug Ibun Pelangi Argapura Majalengka lereng Ciremai, Green Canyon-nya Majalengka di Sungai Cilongkrang: alamat Maps Sukadana 45462 lawan panduan Desa Sukasari Kaler tampilkan keduanya, masuk dilaporkan Rp12.000 rentang Rp10.000-Rp15.000 parkir motor Rp3.000 mobil Rp5.000 jam Maps 08.00-16.00 panduan lain 06.00-17.00 cek pengelola, parkir mobil di halaman warga jalan desa sempit bus besar tidak disarankan, jalan semen sekitar 100 m ke loket warung toilet gazebo musala papan info IPB 2024, turun sekitar 150 tangga warna-warni curam licin tanpa akses kursi roda, persimpangan cabang Leuwi Kancah, jembatan gantung warna-warni sekitar 20 m historis maks 5 orang plus jembatan kayu bawah dilaporkan verifikasi, dasar ngarai dinding lava andesit sekitar 20 m kabut pelangi ray of light pagi musim kemarau sekitar 07.30-10.00 tidak dijamin, jangan di bawah air terjun, Gua Lalai Grand Canyon tutup sementara tidak dimasuki, tur 360 resmi tidak ditemukan."},
     {name:"Situ Cipanten",type:"situcipanten",desc:"Situ Cipanten Desa Gunung Kuning Sindang Majalengka sekitar 16 km kota, danau buatan irigasi 1,2 ha tujuh mata air jernih kedalaman dilaporkan 5 m: koi premium sekitar 2.160 ekor dilepas Jan 2026 berenang memberi makan foto, BUMDes Karya Mekar QRIS ramah difabel toilet musala, tiket dewasa Rp10.000 anak Rp5.000 parkir motor Rp5rb mobil Rp10rb bus Rp25rb dilaporkan jam resmi 07.30-17.00 lawan 07.00 dan 08.00 cek loket, ayunan mulai Rp5rb lawan Rp10rb, dayung Rp10rb bebek Rp20rb satuan cek, sepeda gantung karpet terbang Rp20-25rb, kayak transparan Explorer Rp250.000 jam konfirmasi, Jembatan Cinta, Titanic gardu love flying fox verifikasi, waterboom mini outbound anak, gazebo food court, camping Rp300rb cottage mulai Rp250rb, warna air biru jernih ke hijau, denah dan 360 resmi tidak ditemukan."},
     {name:"Museum Talaga Manggung",type:"talagamanggung",desc:"Museum Talaga Manggung Jl. Talaga Majalengka No.1 Talagawetan Kec. Talaga 26-28 km kota, pusaka Kerajaan Talaga 1371-1819 bekas Bumi Alit museum 1991: renovasi terakota Candi Jiwa diresmikan lagi 3 Agu 2026 Nyiramkeun Pusaka WBTb, gerbang lengkung, batu Lingga Yoni Palungguhan, 3 ruang silsilah gamelan Goong Renteng perunggu baru senjata keramik, kereta kencana, Bale Sawala Agung, Leuit Kemendeti rumah tradisional, tiket donasi sukarela lawan Rp5rb dewasa Rp2,5rb anak jam 07-18 lawan 08-17 cek yayasan, 360 resmi sedang disiapkan belum terbit, jangan tertukar GGM GOR Talaga Manggung di Majalengka Kulon."},
     {name:"Kebun Teh Cipasung",type:"cipasung",desc:"Kebun Teh Cipasung Lemahsugih Majalengka selatan kaki Gunung Cakrabuana sekitar 58 ha Koperasi Buana Mukti juga Culamega KNPI MPI, Maps 4,3 bintang 1.208 ulasan: keadaan 2026 sepi sebagian gundul ulasan Agu 2026 tanpa warung dikenai Rp25rb lawan panduan Rp5.000-Rp10.000 jam 08.00-17.00 lawan Maps 24 jam belum resmi bawa tunai konfirmasi pos, jalan barat tanjakan sempit tanpa akses kursi roda, baris teh kontur tea walk hiking sepeda, petani petik musiman izin foto, lingkar tanah pucat puncak, gardu pandang tertinggi kondisi cek, teras gazebo warung toilet musala warisan mungkin kosong bawa bekal, pabrik eksterior saja akses belum terverifikasi jangan gabung pabrik daftar jual terpisah, kampung KNPI timur laut bukan tiket, Pos satu MPI utara tutup sementara Maps, Farm Culamega tenggara pandang luar, kabut tipis Cakrabuana ketinggian berselisih, tanpa wahana, 360 resmi tidak ditemukan."}]},
 tegal:{name:"Tegal\u2013Pekalongan",pin:"Tegal",area:"Tegal \u00b7 Pekalongan \u00b7 Pemalang \u00b7 Brebes",x:-15,z:1.5,modes:["open", "private"],
   grad:"linear-gradient(135deg,#0369a1,#db2777)",
   main:{name:"Guci Pancuran 13",type:"guci",desc:"Guci lereng utara Gunung Slamet Tegal 1.050-1.300 mdpl udara 17-20°C air ±41°C 6 sumber, Tegal ±46 km Slawi ±30 km: banjir 20 Des 2025 merusak Pancuran 5/13 dan dua jembatan, Pancuran 5 + Jembatan Pancuran 13 diresmikan lagi 16 Des 2026, TWA Pancuran 13 dibuka lagi 23 Des 2026 e-ticket AKTN kuota, retribusi QRIS anak Rp13/18rb dewasa Rp15/20rb menginap bebas bukti reservasi, Pancuran 5 gratis termasuk retribusi, Pancuran 13 terpisah harga pascapembukaan cek AKTN catatan lama ±Rp25/27,5rb, Pancuran 7 cek status, Curug Jedor ±Rp5rb Serwiti ±Rp10rb Sibeong hangat, Guciku Rp40/45rb, Rindu Alam Rp20/25rb, Baron Hill kaca 43 m tiket berselisih mulai Rp15rb, Golden Park slide 74-87 m berselisih Rp20-30rb, Guci Forest pinus Rp25-28rb kamping ±Rp300rb, Bukit Bintang Rp15-20rb, bogana sate kambing muda rujak teplak wedang, luapan sungai 24 Nov 2026 cek cuaca, 360 resmi belum ditemukan."},
   subs:[
     {name:"Curug Cantel",type:"cantel",soon:1,desc:"Air terjun tinggi di celah tebing hijau Sigedong, Bumijawa, dekat Guci: pita putih jatuh ke kolam di kaki lereng Slamet."},
     {name:"Bukit Bintang & Baron Hill Guci",type:"baronhill",soon:1,desc:"Dek pandang di atas Guci dengan jembatan kaca Baron Hill membentang di atas lembah pinus, tenda camping dan lampu bintang di malam hari."},
     {name:"Waduk Cacaban",type:"cacaban",soon:1,desc:"Waduk era 1952 di tengah jalan pantai ke Guci: dinding bendungan, warung apung dan perahu di airnya yang tenang."},
     {name:"Alun-alun Tegal & Masjid Agung",type:"alunaluntegal",soon:1,desc:"Jantung Kota Tegal: lapangan hijau, air mancur menari, tulisan Tegal Bahari dan Masjid Agung di sisi barat alun-alun."},
     {name:"Monumen Bahari",type:"monumenbahari",soon:1,desc:"Di dalam Pantai Alam Indah: monumen berbentuk kapal perang memajang tank PT-76, pesawat Nomad N-22, meriam dan torpedo."},
     {name:"Pantai Alam Indah",type:"pai",soon:1,desc:"Pantai kota Tegal yang tenang di Laut Jawa: pasir pucat, promenade, pohon peneduh dan perahu nelayan, tanpa ombak besar."},
     {name:"Teh Poci & Warteg Tegal",type:"tehpoci",soon:1,desc:"Ikon Tegal Kota Warteg: poci tanah liat teh melati dengan gula batu, dan warung tegal dengan bangku panjang serta etalase kaca lauk."},
     {name:"Pantai Purwahamba Indah",type:"purwahamba",soon:1,desc:"Taman pantai di timur Kota Tegal: deretan cemara, pasir pucat, kolam dan wahana air menghadap Laut Jawa yang kalem."},
     {name:"Pantai Widuri Pemalang",type:"widuri",soon:1,desc:"Pantai Pemalang di tengah jalur Pantura: dermaga kayu Dermaga Cinta menjorok ke laut tenang, hutan cemara dan sirkuit kecil."},
     {name:"Museum Batik Pekalongan",type:"museumbatik",soon:1,desc:"Gedung kolonial putih bekas balai kota di kawasan Jetayu, Pekalongan: jendela-jendela tinggi dan kain batik pesisir warna-warni tergantung di fasadnya."},
     {name:"Kampung Batik Kauman",type:"kaumanbatik",soon:1,desc:"Gang-gang sempit workshop batik Pekalongan: kain Jlamprang dan Buketan cerah pink-biru-kuning di jemuran, canting dan wajan malam di teras rumah."},
     {name:"Masjid Agung Al-Jami' Kauman",type:"aljami",soon:1,desc:"Masjid tua Pekalongan di tepi alun-alun sejak 1852: atap joglo-limasan bertingkat tanpa kubah besar dan menara ramping di sisinya."},
     {name:"Pantai Pasir Kencana",type:"pasirkencana",soon:1,desc:"Garis pantai terbangun Pekalongan: promenade melengkung, plaza, amfiteater bertangga dan panggung budaya menghadap laut tenang."},
     {name:"Mangrove Park Pekalongan",type:"mangrovepark",soon:1,desc:"Boardwalk kayu zigzag di antara rumpun mangrove Pekalongan dengan menara pandang menjulang di ujungnya."},
     {name:"Black Canyon Petungkriyono",type:"blackcanyon",soon:1,desc:"Kedung Sipingit di hutan hujan Petungkriyono: dinding batu hitam menjepit Sungai Welo yang jernih kehijauan, ban tubing mengapung di celahnya."},
     {name:"Curug Bajing",type:"bajing",soon:1,desc:"Air terjun bertingkat tinggi di Petungkriyono sekitar 1.300 mdpl: air jatuh berundak di atas tangga batu di tengah hutan hujan."},
     {name:"Linggoasri Kajen",type:"linggoasri",soon:1,desc:"Kawasan rekreasi pinus di jalan Kajen, selatan Pekalongan: lawn hijau, hutan pinus dan udara sejuk kaki perbukitan."},
     {name:"Pantai Sigandu & Alas Roban",type:"sigandu",soon:1,desc:"Pantai tenang Batang di ujung timur peta, taman eco-park berpohon dengan latar perbukitan hutan Alas Roban."},
     {name:"Mangrove Pandansari",type:"pandansari",soon:1,desc:"Hutan mangrove Brebes di pantai utara barat Tegal: boardwalk di antara bakau dan tambak yang tenang."},
     {name:"Kota Lama Jetayu Pekalongan",type:"jetayu",soon:1,desc:"Lapangan heritage terbuka Pekalongan dikelilingi gedung kolonial: landmark BATIK, Eks Karesidenan, Kantor Pos, Museum Batik dan Brug Loji ke Pecinan."},
     {name:"Pantai Slamaran Pekalongan",type:"slamaran",soon:1,desc:"Pantai alami cemara Pekalongan: promenade tanggul dan riprap, jetty pemancing Bagan Watu, warung senja Degayu dan Cemoro Sewu."},
     {name:"Kampung Batik Pesindon",type:"pesindon",desc:"Kampung Batik Pesindon Kergon Pekalongan Barat kampung produksi terbuka utara Jl. Hayam Wuruk gapura berhadapan Pasar Anyar barat Sungai Pekalongan, Kampung Batik Warna Alam sejak 2017 \u226533 showroom membuka dapur produksi 4 gapura 5 mulut gang denah gerbang: lorong mural, Pusat Batik tutup 20.00, Gg. 1 Kenong Dannis Art Ganglimo Deenar, Jl. Pesindon Raya, Syahrina, Gg. 2 Larissa Feno alamat Gg.2 No.12, proses canting cap celup warna alam pelorodan, Techa Batik Tulis tepi sungai, Lapangan Elang Hitam festival Pesindon Batik Vibes kirab kain 116 m, kuliner Mamamimi Daily FLO kedai mbak ike. Tiket masuk tidak ditemukan di sumber mana pun kampung terbuka konfirmasi pengelola 0857-1000-5099, workshop membatik berbayar harga belum terverifikasi, toko buka rata-rata 8/9 pagi terbaik Sen-Kam 09.00-15.30, tahun berdiri 2010/2011/penetapan 2020 berselisih, telecenter mati 2022 parkir bus kurang, tur 360 resmi tidak ditemukan."}]},
 purwokerto:{name:"Purwokerto\u2013Kebumen\u2013Cilacap",pin:"Purwokerto",area:"Banyumas \u00b7 Kebumen \u00b7 Cilacap",x:-13,z:13,modes:["open", "private"],
   grad:"linear-gradient(135deg,#0f766e,#b45309)",
   main:{name:"Baturraden Pancuran Pitu",type:"baturraden",soon:1,desc:"Lokawisata di lereng selatan Gunung Slamet: Pancuran Pitu, tujuh pancuran air panas belerang dari tebing keemasan ke kolam-kolam berteras, uap naik di antara pinus."},
   subs:[
     {name:"Gunung Slamet",type:"slamet",soon:1,desc:"Gunung tertinggi di Jawa Tengah, kerucut simetris raksasa di utara Purwokerto: lereng bawah berhutan pinus, bagian atas kerikil abu-merah gundul dan kawah kecil berasap di puncak."},
     {name:"Curug Jenggala",type:"jenggala",soon:1,desc:"Tiga air terjun sejajar di lereng Slamet dekat Baturraden, yang tengah paling lebar, dengan jembatan kayu foto di depannya dan kolam di bawah."},
     {name:"Telaga Sunyi",type:"telagasunyi",soon:1,desc:"Kolam mata air kecil sebening kristal di hutan pinus Limpakuwus, timur Baturraden, dengan air terjun mini dan batu-batu di tepinya."},
     {name:"Curug Cipendok",type:"cipendok",soon:1,desc:"Air terjun tunggal sangat tinggi di hutan tropis Cilongok, barat Banyumas: pita putih ramping jatuh dari celah tebing ke danau kecil."},
     {name:"Menara Pandang Teratai",type:"menarateratai",soon:1,desc:"Ikon modern Purwokerto sejak 2022: menara ramping bermahkota bunga teratai mekar, jembatan lantai kaca dan kulit LED warna-warni di malam hari."},
     {name:"Alun-alun Purwokerto & Pendopo Si Panji",type:"alunalunpurwo",soon:1,desc:"Lapangan kota Purwokerto dengan Pendopo Si Panji beratap joglo bertingkat, beringin besar dan jalur pejalan di rumput hijau."},
     {name:"Museum BRI Purwokerto",type:"museumbri",soon:1,desc:"Museum asal-usul BRI di Jl. Jenderal Sudirman No. 57 Purwokerto: gedung baru 4 lantai tampak selesai Des 2026 tetapi belum dibuka kembali, replika Bank Priyayi 1895 dan monumen Raden Aria Wirjaatmadja dipertahankan."},
     {name:"Banyumas Lama & Museum Wayang",type:"banyumaslama",soon:1,desc:"Banyumas Lama (Kota Lama Banyumas) dan Museum Wayang Sendang Mas Jl. Budi Utomo No. 1: status museum konflik tutup revitalisasi 30 Sep-31 Des 2026 lawan kunjungan Nov 2026 cek pengelola, tiket pra-tutup Rp2.000 Sen-Sab 09-15 Min 09-14.30, patung Bawor, gagrag berputar, kelir barcode animasi 3D, Sumur Mas, Bale Adipati Mrapat, koridor Mruyung-Pungkuran lampu Ayam Puger, tur 360 resmi belum terbit."},
     {name:"Masjid Saka Tunggal Cikakak",type:"sakatunggal",soon:1,desc:"Masjid Saka Tunggal Baitussalam Cikakak Wangon Banyumas: buka 07.00-17.00 WIB tiap hari terverifikasi Maps 25 Des 2026, tarif resmi terkini belum ditemukan gratis-Rp10.000 konfirmasi gerbang, satu saka guru kayu bersayap empat berkaca papat kiblat lima pancer, tahun 1288 M lawan 1288 H=1871-72 berselisih jangan klaim tertua, kera 300+ ekor, makam Kyai Mustolih hanya via juru kunci, Rewanda Bojana, Pasar Antap Sab-Min, tur 360 resmi tidak ada."},
     {name:"Benteng Van der Wijck",type:"vanderwijck",soon:1,desc:"Benteng bata merah segi delapan di Gombong, Kebumen: drum oktagonal dua lantai berjendela lengkung, atap-atap kecil bata dan halaman tengah."},
     {name:"Waduk Sempor",type:"sempor",soon:1,desc:"Waduk Sempor Desa Sempor Kebumen \u00b17\u20138 km utara Gombong: tiga pintu Kulon-Monas-Dermaga, tiket dewasa dilaporkan 2026 Rp5.000 Sen\u2013Jum / Rp10.000 akhir pekan-libur tarif resmi primer belum ditemukan, jam berselisih 24 jam lawan layanan \u00b107.00\u201317.00 WIB konfirmasi loket, jalan tepian kabut pagi senja, bendungan urugan batu berinti kedap diresmikan 1 Mar 1978 puncak 220\u00d710 m tangkapan 43,38 km\u00b2 bukan luas waduk, monumen kegagalan 1967 korban >100 berselisih, dermaga perahu keliling \u00b130 menit harga tidak tetap rompi pelampung, saung mendoan amba, keramba nila/mujair, padang rumput negeri dongeng viral titik survei, tidak berenang kasual, Nataru pengunjung 3\u20134\u00d7 layanan bisa berhenti cuaca buruk, tur 360 resmi tidak ada."},
     {name:"Watu Kelir Karangsambung",type:"watukelir",soon:1,desc:"Geosite Watu Kelir Desa Seboro Sadang Kebumen (Karangsambung nama kawasan geotrail, bukan desanya), UNESCO Global Geopark Apr 2025: dinding rijang merah tegak \u00b1100\u00d73 m terdokumentasi klaim 600 m belum terverifikasi, lava bantal kenong, eklogit 119\u2013117 Ma, tiket Rp5.000\u2013Rp10.000 dan jam 07.00\u201317.00 lawan 24 jam berselisih konfirmasi pos desa, jalan kaki pematang 500 m\u20131,5 km tidak bebas tangga, Kali Muncar jangan diarungi, tur 360 resmi tidak ada."},
     {name:"Goa Jatijajar",type:"jatijajar",soon:1,desc:"Gua kapur di Ayah, Kebumen, dengan patung dinosaurus raksasa di mulut gua menyemburkan air sendang dari mulutnya, stalaktit di dalam gelapnya."},
     {name:"Pantai Menganti",type:"menganti",soon:1,desc:"Pantai Menganti Karangduwur Ayah Kebumen dua zona: pasir terang perahu nelayan TPI warung watersport di bawah, bukit karst gazebo Jembatan Merah Tanjung Karangbata dan mercusuar Gunung Gadung di atas; tiket Rp20-25rb berselisih cek papan tarif."},
     {name:"Pantai Karangbolong",type:"karangbolong",soon:1,desc:"Pantai Karangbolong Desa Karangbolong Buayan Kebumen menghadap Samudra Hindia sebelah Suwuk muara Telomoyo, dua produk satu gerbang: pantai gua walet tebing timur \u00b130x10x5 m dan Sagara View eks Bukit Hud dibuka Okt 2023 bukit barat \u00b1140-150 m, \u00b131-40 km dari Kebumen rute menentukan jalan curam berkelok rem sehat: tiket berselisih pantai Rp5.000 Perda 10/2025 + Sagara Rp20.000 = gabungan Rp25.000 dilaporkan Mei 2026 lawan klaim pantai Rp15/20rb akhir 2026 belum terkonfirmasi resmi, parkir motor Rp3-5rb mobil Rp5-10rb konfirmasi loket/082220974747, jam Sagara resmi 07.00-22.00 pantai terbaru 07.00-18.00 rencanakan 07.00-17.00 wahana shuttle sub-jam verifikasi, DILARANG BERENANG ombak besar arus balik, longsor Goa Contoh 27 Feb-1 Mar 2026 BPBD papan peringatan gua lihat dari luar cek status video 24 Des 2026 bukan bukti izin, Ngunduh Sarang Walet 4x/tahun adat wayang tayub festival 27-28 Jun 2026, breksi lahar Formasi Gabon 30-15 Ma bukan gua kapur, gazebo warung tanda foto patung burung, shuttle \u00b1200 m dilaporkan gratis, Puncak Sagara Jengger Samudera, jembatan kaca balon spot sebagian \u00b1Rp10rb belum terverifikasi, Mega/Rainbow Slide 10x\u00b1100 m diresmikan 13 Jun 2024, Cinema 7D playground food court, glamping \u00b118 kabin Rp400-600rb kisaran cek tanggal villa hotel camping, lifeguard evakuasi tsunami akses kursi roda belum terverifikasi, tur 360 resmi tidak ditemukan."},
     {name:"Pantai Suwuk\u2013Logending",type:"suwuk",soon:1,desc:"Pantai pasir abu panjang di antara bukit kapur Ayah, mangrove dan perahu wisata di muara Logending."},
     {name:"Benteng Pendem Cilacap",type:"pendem",soon:1,desc:"Benteng Belanda segi lima yang setengah terpendam di ujung timur Teluk Penyu: parit melingkar, atap-atap gundukan rumput dan deretan meriam, rendah bukan istana tinggi."},
     {name:"Pantai Teluk Penyu",type:"telukpenyu",soon:1,desc:"Pantai pasir vulkanik cokelat-hitam Cilacap: perahu nelayan warna-warni, promenade dan warung, menghadap selat ke Nusakambangan."},
     {name:"Pulau Nusakambangan",type:"nusakambangan",soon:1,desc:"Pulau punggungan hutan panjang yang melindungi pelabuhan Cilacap, teluk pasir putih di ujung timurnya dan benteng kecil Karang Bolong."},
     {name:"Segara Anakan & Kampung Laut",type:"segaraanakan",soon:1,desc:"Laguna mangrove di barat Cilacap antara daratan dan Nusakambangan: labirin kanal bakau, dataran lumpur, rumah panggung Kampung Laut dan perahu compreng."},
     {name:"Kilang Pertamina Cilacap",type:"pertamina",soon:1,desc:"Skyline industri Cilacap di belakang Benteng Pendem: tangki-tangki penyimpanan putih dan cerobong kilang RU IV."},
     {name:"Muara Serayu & Widarapayung",type:"widarapayung",soon:1,desc:"Sungai Serayu bermuara ke Samudra Hindia di pantai panjang Widarapayung, garis buih ombak di beting pasir muaranya."},
     {name:"Pantai Logending",type:"logending",desc:"Pantai Logending (Pantai Ayah) Desa Ayah Kecamatan Ayah Kebumen 54473 di muara Sungai Bodo/Kali Ijo perbatasan Kebumen-Cilacap, dari Purwokerto ±59 km ±1 jam 24 menit mobil lewat Gombong-Jatijajar jalan karst berkelok bus besar hati-hati, Goa Jatijajar ±8 km lawan 11,5 km berselisih, Menganti ±7 km: empat zona satu kawasan gerbang-loket parkir luas mushola toilet, muara perahu warna-warni TPI/PPI, hutan mangrove jembatan warna-warni boardwalk kayu gardu pandang, pantai terbuka pasir cokelat gelap lawan klaim putih ombak besar DILARANG BERENANG jauh SAR siaga Nataru 24 Des 2026, batu beruang mitos Nyai Roro Kidul label folklor, hutan jati-pinus Perhutani camping izin pengelola gardu bukit Pegunungan Gajah sejarah Belanda/Jepang 1948-50, warung seafood grobi gula kelapa suvenir anyaman pandan kerang sebagian sepi/tutup: tiket 2026 Rp5.000 hari biasa Rp10.000 akhir pekan-libur-cuti bersama per orang cek loket, parkir motor ±Rp3rb mobil ±Rp5rb, perahu Sungai Bodo ±Rp15rb/orang nego pelampung wajib, jam berselisih 24 jam lawan 06.00-22.00 layanan pagi-17.00, banana boat ATV kolam status 2026 belum terverifikasi, mangrove edu-ekowisata Telkom University Purwokerto-KTH Pansela 21 Des 2026, 360 resmi belum ditemukan."},
     {name:"Pantai Petanahan (Pandan Kuning)",type:"petanahan",desc:"Pantai Petanahan = Pantai Pandan Kuning Karanggadung Petanahan Kebumen, satu pantai dua nama, dari Purwokerto 74,3 km lewat Jl. Nasional III mobil ±2 jam 7 menit motor ±1 jam 47 menit lalu lintas live 25 Des 2026 pagi, Kebumen kota ±18–20 km: gerbang besar loket anggarkan Rp5.000–Rp5.500/orang tunai (Perda 10/2025 rata Rp5.000 lawan Rp11.000/dua orang 21 Des 2026 dan HTM event Rp5.500 pembagian belum pasti) jam buka berselisih belum terverifikasi, garpu pantai kiri wahana kanan, parkir luas teduh cemara nyaris kosong 2026, piknik cemara, warung sebagian tutup mendoan contoh Rp4rb Mei 2026, panggung karaoke sepi, ayunan area anak lengang, bekas WC dan 3 lapak terbengkalai Mei 2026, pasir abu-gelap lebar gumuk indeks, pemancing dan layang naga ±30 m, DILARANG BERENANG ombak besar Samudra Hindia, Pandan Kuning Park gerbang istana plaza patung putra-putri buaya putih wahana 2023 Rp10–15rb terusan Rp50–75rb status operasi Des 2026 belum terverifikasi, Cemara Sewu seberang tembok lebih ramai tiket per kendaraan motor Rp3rb mobil Rp10rb Mei 2026, tambak BUBK konteks penyu-gumuk, 360 resmi belum ditemukan."}]},
 semarang:{name:"Semarang\u2013Ambarawa",pin:"Semarang",area:"Semarang \u00b7 Ambarawa \u00b7 Bandungan",x:-8,z:0,modes:["open", "private"],
   grad:"linear-gradient(135deg,#7c3aed,#f59e0b)",
   main:{name:"Lawang Sewu",type:"lawangsewu",desc:"Lawang Sewu Semarang Jl. Pemuda 160 bundaran Tugu Muda kompleks 18.232 m2: Gedung A L 1904-1907 menara kembar tandon 7.000 liter tangga agung kaca patri Schouten koridor pintu 429 lawan 928 bukaan lawan 342 seribu julukan, museum Edmonson, Gedung B 1916-1918 ballroom lawan loteng sengketa basement Kelderverkenning dibuka lagi 3 Des 2024 wajib pemandu APD usia 13-60 kamera loker harga 2026 cek WA 0812-1516-8808, Gedung C 1900 persinyalan Alkmaar, Area Immersive Rp15rb, tiket reguler Rp20rb anak Rp10rb asing Rp30rb bundel Rp30rb jam berselisih Senin berisiko, 360 resmi belum ada karya UNNES 2025."},
   subs:[
     {name:"Kota Lama Semarang",type:"braga",desc:"Kota Lama Semarang Little Netherland inti kolonial sekitar 31 ha daftar tentatif UNESCO gratis 24 jam: Stasiun Tawang 1868 Polder Tawang, Museum Kota Lama layar 3D imersif Lunpia tiket-jam berselisih, Gedung Marba bata merah, Taman Srigunting paradeplein VOC 1.020 m2, Gereja Blenduk GPIB Immanuel 1753 kubah tembaga oktagon mimbar jati orgel Barok diresmikan kembali 7 Sep 2025 interior Sen Jum 09-16 Sab 09-12 donasi berselisih cek pengelola, Spiegel 1895 Tekodeko, Klitikan, galeri Old City 3D, Jembatan Berok, Semawis Jum-Min malam, 360 resmi Blenduk belum ada."},
     {name:"Sam Poo Kong",type:"temple",desc:"Sam Poo Kong Semarang Jl. Simongan 129 kompleks 3,2 ha klenteng Tionghoa tertua-terbesar Semarang: dua zona umum plaza patung perunggu Cheng Ho 10,7 m panggung kostum Rp80rb Jum-Min lawan terusan lima klenteng utara-selatan Tho Tee Kong Kyai Juru Mudi Sam Poo Tay Djien Gua Batu Kyai Jangkar Kyai Cundrik Bumi relief Pohon Rantai Fushimi Inari, tiket umum mulai Rp15rb terusan Rp35rb harga-jam berselisih cek loket, harmoni Tri Dharma peziarah Muslim, tur resmi Pemkot virtualtour.semarangkota.go.id sampookong.co.id bukan resmi lagi."},
     {name:"Dusun Semilir",type:"flower",desc:"Dusun Semilir Eco Park Bawen Jl. Soekarno-Hatta 49 sekitar 14 ha dibuka 2019, 1,5 km exit tol Bawen: tujuh kubah stupa Borobudur Warisan Indonesia Gunungan Resto panorama lima gunung, Jembatan Senggol, Alas Tirta Osil, Prosotan Pelangi ±30 m panjang-jalur berselisih min 120 cm, Sepoi-Sepoi, Jalan Kenangan, Alun Eropa gondola tram Wonderlight cek jadwal, Banyu Biru, Alas Angon, Kidz Paradise 5.000 m2 klaim terbesar, Dusun Salju Dino, Omah Suwung, Go Kart, Bale Agung, Dusun the Villas, tiket reguler Rp30/40rb combo Rp65/75rb terusan Rp120rb jam-harga liburan berselisih cek @dusunsemilir, tur 360 ApiLilin 46 spot, dusunsemilir.com spam jangan dipercaya."},
     {name:"Saloka Theme Park",type:"ferris",desc:"Saloka Theme Park Jl. Fatmawati 154 Lopait Tuntang Kab. Semarang 12 ha 25 wahana 5 zona Pesisir Balalantara Kamayayi Ararya Arung Jeram lawan Segara Prada berselisih, tema Baru Klinthing: tiket terusan Sen-Jum Rp120rb Sab-Min/libur Rp150rb <90 cm gratis 55+ diskon 50% KTP, jam Sen-Kam 10-18 Jum 12-19 Sab-Min 10-19 Light Christmas 24 Des-3 Jan 10-20, Cakrawala 33 m Kapal Jenju Jejogedan Dancing Fountain 15.00 Baru Klinthing 18.00 lawan 18.15, Galileo indoor, Resi Waringin Angon Ingon Kumbang Layang Adu Nyali Ijo Royo-Royo satwa baru, Kamayayi anak, Paku Bumi 38 m Lika-Liku Bengak-Bengok Senggal Senggol, Gonjang Ganjing 360 m Zulu Daimami, syarat-rombongan-membership berselisih cek salokapark.com, 360 resmi tidak ada."},
     {name:"Candi Gedong Songo",type:"temple",desc:"Candi Gedong Songo Bandungan lereng Gunung Ungaran sekitar 1.200-1.270 m: sembilan candi Hindu Siwa-Parwati abad ke-8/9 dalam lima kelompok Gedong I-V bukan sembilan utuh berderet, I terendah tertua, III terawat terbaik Siwa-Parwati-Nandi relung Ganesha Durga Agastya, kawah belerang dan pemandian air panas antara III-IV, IV-V reruntuhan di barat ngarai belerang, V tertinggi panorama Merbabu Merapi Sumbing Sindoro Telomoyo saat cerah, Ayanaz taman foto tiket terpisah dekat Gedong I, kuda sewa rute, tiket domestik Rp10rb hari biasa Rp15rb akhir pekan asing Rp75rb jam buka berselisih konfirmasi pengelola, legenda candi kesepuluh hanya legenda, tur 360 resmi tidak ditemukan."},
     {name:"Eling Bening",type:"lake",desc:"Eling Bening Ambarawa resto bukit Jl. Sarjono Bawen sekitar 700 mdpl dibuka 2015 luas sekitar 10 ha view Rawa Pening Merbabu Telomoyo Andong Ungaran: gedung putih berpilar garden restaurant, dek tulisan merah, bahtera naga putih, ayunan bunga kupu-kupu, taman bougenville sayap malaikat, jembatan cinta paviliun Caping baru, infinity pool, playground, outbound flying fox, camping panggung, tiket Rp30rb hari biasa Rp35rb akhir pekan anak 5+ bayar pool tambah Rp20rb jam-parkir berselisih cek @eling_bening, banyak tangga, villa ATV belum terverifikasi."},
     {name:"Danau Rawa Pening",type:"lake",desc:"Danau Rawa Pening Ambarawa sekitar 2.670 ha Ambarawa Bawen Tuntang Banyubiru cekungan Merbabu Telomoyo Ungaran legenda Baru Klinting multi-gerbang bukan satu tiket: Eling Bening Rp30/35rb, Sumurup Jembatan Biru, Stasiun Tuntang perahu Korea Rp15rb 20 menit, Radesa Eiffel bambu 38 m sabana kemarau status belum pasti, New Bukit Cinta sejak 1 Des 2026 masuk Rp15/20rb incl 3 wahana bundling 13 Rp65/75rb 09.00-21.00 dek naga wahana darat-air glamping belum pasti, enceng gondok keramba, Kampoeng Rawa masuk Rp2/3rb terusan Rp90/100rb saung apung, heritage Ambarawa add-on, Bejalen Kampung Pelangi, Warung Apung Rawa Bening dan kano Rowoboni, Gembok Cinta gardu pandang, ekologi enceng gondok sekitar 70% dan pendangkalan musiman, 360 resmi tidak ditemukan."},
     {name:"Museum Kereta Api Ambarawa",type:"museum",desc:"Museum Kereta Api Ambarawa ex-Stasiun Willem I Jl. Stasiun No.1 Panjang Ambarawa Kab. Semarang +474,40 m kode ABR dibuka 1873 dibangun ulang 1907 ditutup 1976 museum 1978 KAI Wisata: buka tiap hari 08.00-17.00 WIB masuk Rp20rb anak Rp10rb asing Rp30rb, stasiun pulau kanopi 21,75 m 4 jalur, koleksi 26 uap 4 diesel 5 gerbong 6 wagon angka lama 21 berselisih, B25 Esslingen 1902 rel gigi status berselisih, B5112 Hanomag Baru Klinthing uap bulanan harga 2025 Rp395-495rb, CC50 29 artikulasi 1928 CC200 15 D301 44, gerbong Sultan Madura, artefak Edmondson Morse, halte Cicayur Cikoya, turntable menara air, kereta Tuntang PP 60 menit tidak tiap hari Des 2026 CR Rp80/125rb VIP Rp150/250rb masuk belum termasuk reservasi 0813-2570-9010, Bedono gigi charter saja, Cho-Cho Rp10rb sumber tunggal, VR resmi URL tidak ditemukan."},
     {name:"Masjid Agung Jawa Tengah",type:"majt",desc:"Masjid Agung Jawa Tengah (MAJT) Semarang Jl. Gajah Raya Sambirejo Gayamsari 50166 kompleks ±10 ha bentuk U diresmikan 14 Nov 2006 arsitek Ahmad Fanani tanah wakaf Kauman: masuk kawasan dan ruang salat gratis masjid buka 24 jam, Al-Qanathir 25 pilar 25 nabi, plaza 6 payung hidrolik 20 m Nabawi dibuka Jumat dan Id saja hari biasa terlipat, ruang utama atap limas kubah 20 m 4 menara sudut 62 m motif batik tumpal kawung parang, Mushaf Al-Akbar 145x95 cm lokasi pajang berselisih, Bedug Ijo 310x220 cm, perpustakaan dan auditorium 2.000, Menara Al-Husna 99 m 19 lantai infaq resmi Rp10.000/orang 08.15-20.45 WIB jeda 11.30-12.30 dan 17.30-18.30 Jumat 11.30-13.00 museum lantai 2-3 restoran berputar lantai 18 tutup dek rukyatul hilal lantai 19, pujasera Graha Agung 23 kamar miniatur Ka'bah, parkir dan tarif anak cek gerbang/loket, etika pakaian sopan sepatu dilepas jangan foto jamaah, tur 360 resmi tidak ditemukan."}]},
 solo:{name:"Solo\u2013Klaten",pin:"Solo",area:"Surakarta \u00b7 Klaten \u00b7 Karanganyar",x:0.5,z:5.5,modes:["open", "private"],
   grad:"linear-gradient(135deg,#92400e,#db2777)",
   main:{name:"Keraton Solo",type:"keratonsolo",desc:"Keraton Kasunanan Surakarta Hadiningrat Baluwarti Pasar Kliwon Solo sumbu utara-selatan Gladag Alun-Alun Lor beringin Dewadaru-Jayadaru Masjid Agung Pasar Klewer Pagelaran Sasana Sumewa meriam Kyai Pancawura Siti Hinggil Lor Kamandungan Brajanala tembok Baluwarti Sri Manganti Smarakatha-Marcukundha Kedhaton pasir hitam Sasana Sewaka sawo kecik Ndalem Ageng Prabasuyasa tertutup Sasana Handrawina Panggung Sangga Buwana segi delapan 30 m museum Suaka Budaya 1963 13 ruang kereta Kyai Garuda Rojomolo wayang gamelan: tiket dewasa Rp35rb pelajar Rp25rb asing Rp60rb kamera pro Rp50rb pemandu termasuk Sen-Kam 09-14 Sab-Min 09-15 Jumat tutup, Des 2026 revitalisasi 13 titik rute alternatif Museum Kereta konfirmasi hari kunjungan, tur 360 resmi belum terbit kratonsurakarta.com beralih judi jangan dibuka."},
   subs:[
     {name:"Pura Mangkunegaran",type:"mangkunegaran",desc:"Pura Mangkunegaran Jl Ronggowarsito 83 Keprabon Banjarsari Solo istana kadipaten 1757 Raden Mas Said Mangkunegara I kediaman Mangkunegara X gradasi privasi selatan-utara Pamedan Legiun pagar besi halaman air mancur Pendhapa Ageng 1814 3.500 m2 pareanom jati Alas Kethu tanpa paku gamelan pusaka Kyai Seton Kanyut Mesem Lipur Sari langit-langit Kumudawati Hastabrata Pringgitan wayang Dalem Ageng 1804 museum koleksi sejak 1926 petanen Dewi Sri Keputren Pracimayasa privat eksterior saja Pracima Tuin barat Pracimasana Pracimaloka reservasi terpisah Rekso Pustoko 1867 timur: sesi terpandu harian 09.00-16.00 tiap 30 menit terakhir 15.30 mulai Rp35rb sumber akhir 2026 harga resmi belum terverifikasi live reservasi online non-tunai bawah 5 gratis wajib juru cerita tanpa parang-lereng beludru sandal jepit kamera pro dilarang lepas alas kaki, revitalisasi zona inti Rp21 M target Des 2026 status belum terverifikasi, tur 360 resmi belum diterbitkan."},
     {name:"De Tjolomadoe",type:"tjolomadoe",desc:"De Tjolomadoe bekas Pabrik Gula Colomadu Jl Adi Sucipto No.1 Malangjiwan Colomadu Karanganyar barat Solo dekat bandara: didirikan Mangkunegara IV arsitek R. Kampf \u0192400.000 batu pertama 8 Des 1861 dibuka 1862 fasad ANNO 1928 cerobong 46 m tutup 1998 derelict \u00b120 tahun revitalisasi PT Sinergi Colomadu desain Airmas Asri kontraktor PT PP dibuka lagi 24 Mar 2018, rute stasiun Gilingan mesin Jerman Karbonatasi museum instalasi interaktif Penguapan deret ketel Ketelan boiler Besali Cafe kafe retail Sarkara Hall Tjolomadoe Hall konser 2.000-3.000 tribun 520 amphitheatre: tiket berselisih resmi Rp40rb tiap hari 09-17 footer 2021 lawan kabupaten Jul 2026 Rp50rb panduan Senin tutup konfirmasi WA 0811-2631-861, tur 360 resmi belum ditemukan."},
     {name:"Masjid Raya Sheikh Zayed",type:"zayed",desc:"Masjid Raya Sheikh Zayed Solo Jl A Yani No.121 Gilingan Banjarsari bekas depo Pertamina dekat Tirtonadi-Balapan replika kecil Abu Dhabi hadiah UEA diresmikan Jokowi-Mohamed bin Zayed 14 Nov 2022 publik 28 Feb/1 Mar 2023: masuk gratis tanpa tiket 03.00-22.00 WIB ruang utama jendela salat, parkir halaman gratis Okt 2026 60 mobil 100 motor bus Kemenag, pelataran kolam refleksi serambi kawung pohon Sala, 4 menara 75 m tertutup publik kubah utama 65 m jumlah kubah 82 lawan 56, ruang salat 32 kolom karpet Batik Dua Negeri mezzanine putri kapasitas 10.000, mihrab Asmaulhusna, Mushaf Akbar Jokowi 501 kg, wudhu basement 606 keran, perpustakaan 20 m2, arsitek Arkonin-Airmas Asri kontraktor Waskita biaya berselisih, busana sopan bawa penutup kepala non-Muslim boleh, iluminasi biru malam Traxon, tur 360 resmi belum ada pakai Street View Maps."},
     {name:"Candi Sukuh",type:"sukuh",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."},
     {name:"Candi Cetho",type:"cetho",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."},
     {name:"Grojogan Sewu",type:"grojogansewu",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."},
     {name:"Umbul Ponggok",type:"ponggok",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."},
     {name:"Candi Plaosan",type:"plaosan",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."},
     {name:"Candi Sewu",type:"sewu",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."}]},
 lamonganvac:{name:"Lamongan\u2013Tuban",pin:"Lamongan",area:"Lamongan \u00b7 Tuban",x:8.5,z:8,modes:["open", "private"],
   grad:"linear-gradient(135deg,#0284c7,#84cc16)",
   main:{name:"Wisata Bahari Lamongan",type:"wbl",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."},
   subs:[
     {name:"Maharani Zoo",type:"maharani",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."},
     {name:"Goa Akbar",type:"goaakbar",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."},
     {name:"Air Terjun Nglirip",type:"nglirip",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."}]},
 surabayavac:{name:"Surabaya\u2013Madura",pin:"Surabaya",area:"Surabaya \u00b7 Madura \u00b7 Bawean",x:14.5,z:11,modes:["open", "private"],
   grad:"linear-gradient(135deg,#065f46,#f59e0b)",
   main:{name:"Tugu Pahlawan",type:"tugupahlawan",desc:"Monumen 41,15 m + Museum Sepuluh Nopember bawah tanah Selasa–Minggu 08.00–15.00 Senin/libur tutup, 26–27 & 29–31 Des reguler cek portal pagi. Museum Rp8rb WNI/WNA pelajar Surabaya gratis/non-Surabaya Rp3rb asing loket mungkin Rp15rb, grounds Rp5rb Senin Rp500 anomali jam resmi 07–08 error konfirmasi UPTD total portal Rp13rb. Grup >24 approval. SIMVONI 360 gratis partner ©2021."},
   subs:[
     {name:"House of Sampoerna (Virtual Saja)",type:"sampoerna",desc:"VIRTUAL SAJA — resmi PT HM Sampoerna 30 Sep 2026 dibuka terbatas hanya tamu undangan, tanpa jam/tiket/booking publik Des 2026 jangan walk-in. Jam 09–18/gratis aggregator salinan pra-pandemi basi, domain museum DNS mati. Tanpa 360 resmi, historis SHT Zoom 2020–21 + pameran 2021 mati, YouTube siswa/personal. Akses hanya konfirmasi perusahaan + bukti undangan."},
     {name:"Kebun Binatang Surabaya",type:"kbs",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."},
     {name:"Surabaya North Quay",type:"northquay",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."},
     {name:"Bukit Jaddih",type:"bukitjaddih",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."},
     {name:"Gili Labak",type:"gililabak",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."},
     {name:"Pulau Bawean",type:"bawean",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."}]},
 blitar:{name:"Blitar\u2013Kediri\u2013Tulungagung",pin:"Blitar",area:"Blitar \u00b7 Kediri \u00b7 Tulungagung",x:6,z:16,modes:["open", "private"],
   grad:"linear-gradient(135deg,#7c2d12,#f59e0b)",
   main:{name:"Makam Bung Karno",type:"makambungkarno",soon:1,desc:"Makam proklamator di utara Kota Blitar: pendopo joglo tembaga tiga tingkat, gapura bentar, patung Bung Karno berpeci menunjuk, perpustakaan dan bendera merah putih."},
   subs:[
     {name:"Candi Penataran",type:"penataran",soon:1,desc:"Kompleks candi Hindu terbesar di Jawa Timur di lereng barat daya Kelud: tiga halaman berurutan menanjak ke gunung, Candi Naga, dan candi utama tiga teras tanpa atap batu dengan relief Ramayana."},
     {name:"Istana Gebang",type:"istanagebang",soon:1,desc:"Rumah masa kecil Bung Karno di Blitar, bangunan kolonial putih sejak 1884 beratap limasan genteng dengan pohon rindang besar di halamannya."},
     {name:"Pantai Tambakrejo",type:"tambakrejo",soon:1,desc:"Pantai selatan Blitar: bentangan pasir putih panjang dan lurus, deretan perahu nelayan warna-warni di pasir, tempat pelelangan ikan, di antara dua muara sungai."},
     {name:"Gunung Kelud",type:"kelud",soon:1,desc:"Gunung api di timur laut Kediri\u2013Blitar: bukan kerucut sempurna, melainkan kubah lava tak beraturan dengan kawah terbuka, danau kawah hijau-toska, pulau kubah gelap dan alur lahar pucat ke barat daya."},
     {name:"Simpang Lima Gumul",type:"slg",soon:1,desc:"Monumen lengkung kemenangan setinggi 25 m di timur laut Kota Kediri, di pertemuan lima jalan: satu lengkung besar tembus, deretan lubang kecil di atasnya, lima ruas jalan memancar dan patung Ganesha di sudutnya."},
     {name:"Gereja Puhsarang & Gua Maria",type:"puhsarang",soon:1,desc:"Gereja batu kali gelap tahun 1936 di lereng Wilis barat Kediri: atap genteng melengkung seperti bahtera/perahu, menara gapura bentar, dan gua Maria Lourdes dengan patung Bunda Maria putih."},
     {name:"Candi Tegowangi",type:"tegowangi",soon:1,desc:"Candi era Majapahit di utara Kediri: menara batu andesit gelap ramping berundak dengan pintu berkepala kala."},
     {name:"Candi Surowono",type:"surowono",soon:1,desc:"Candi Majapahit di timur laut Kediri, lebih lebar dari Tegowangi dengan alas berelief dan tubuh batu andesit berundak."},
     {name:"Goa Selomangleng & Gunung Klotok",type:"selomangleng",soon:1,desc:"Bukit berbatu Gunung Klotok di tepi barat Kediri dengan dua mulut gua kecil berelief di lerengnya."},
     {name:"Air Terjun Dolo",type:"dolo",soon:1,desc:"Air terjun bertingkat di lereng timur Gunung Wilis, barat daya Kediri: pita putih jatuh berundak di tebing hijau ke kolam, dikelilingi pinus sejuk."},
     {name:"Pantai Kedung Tumpang",type:"kedungtumpang",soon:1,desc:"Pesisir tenggara Tulungagung tanpa pasir: teras batu kapur berundak dengan enam sampai delapan laguna alami tosca di ketinggian berbeda, ombak Samudra Hindia pecah di bawahnya."},
     {name:"Pantai Popoh",type:"popoh",soon:1,desc:"Teluk nelayan barat daya Tulungagung yang terlindung bukit hijau: pelabuhan dan pelelangan ikan, dermaga, perahu berkerumun dan warung seafood."},
     {name:"Pantai Gemah",type:"gemah",soon:1,desc:"Pantai lebar di jalur lintas selatan Tulungagung: pasir luas, deretan pohon cemara dan warung di tepinya."},
     {name:"Waduk Wonorejo",type:"wonorejo",soon:1,desc:"Bendungan di kaki Gunung Wilis barat laut Tulungagung: dinding bendungan tanah melengkung panjang, danau waduk biru di antara bukit hijau dan perahu kecil."},
     {name:"Marmer Campurdarat",type:"marmer",soon:1,desc:"Identitas Tulungagung sebagai penghasil marmer: teras tambang marmer putih-krem berundak, tumpukan lempeng marmer poles, patung dan bengkel kerajinan."},
     {name:"Candi Dadi",type:"candidadi",soon:1,desc:"Candi kecil era Majapahit akhir di Kalidawir, selatan Tulungagung: shrine batu andesit berundak di atas bukit kecil."},
     {name:"Kampung Coklat",type:"kampungcoklat",soon:1,desc:"Wisata edukasi kakao di selatan Kota Blitar: kebun pohon kakao berbuah polong oranye-merah, penjemuran biji kakao, dan rumah cokelat tempat olahan serta galeri cokelat."}]},
 pacitan:{name:"Pacitan",area:"Pacitan \u00b7 gua & pantai selatan",x:-1,z:15.5,modes:["open", "private"],
   grad:"linear-gradient(135deg,#0369a1,#2dd4bf)",
   main:{name:"Pantai Klayar",type:"klayar",soon:1,desc:"Pantai barat Pacitan: batu karang berbentuk Sphinx, karang bolong melengkung, dan Seruling Samudra \u2014 semburan air laut dari celah karang yang berbunyi seperti seruling di teluk pasir putih."},
   subs:[
     {name:"Goa Gong",type:"goagong",soon:1,desc:"Gua kapur Punung yang ditampilkan terbelah seperti irisan bukit: ruang kubah besar berisi stalaktit padat di langit-langit, stalagmit dan tiang menyatu di lantai, tirai flowstone, lampu amber-toska dan jalan setapak kecil."},
     {name:"Goa Tabuhan",type:"tabuhan",soon:1,desc:"Gua musikal dekat Goa Gong: mulut gua lebih kecil di bukit karst dengan gong gamelan di pintu masuknya, batu-batunya berbunyi bila dipukul."},
     {name:"Pantai Banyu Tibo",type:"banyutibo",soon:1,desc:"Teluk tebing di barat Pacitan tempat air terjun putih jatuh langsung ke pasir pantai, sesuai namanya: air jatuh."},
     {name:"Pantai Buyutan",type:"buyutan",soon:1,desc:"Pantai pasir putih lebar dengan satu batu karang lepas pantai tinggi berbentuk mahkota bergerigi, dijuluki Mahkota Dewa Narada."},
     {name:"Pantai Watu Karung & Kasap",type:"watukarung",soon:1,desc:"Pringkuku: gugusan lima sampai tujuh pulau karst kecil bertopi hijau di air tosca \u2014 Kasap dijuluki Raja Ampat-nya Jawa Timur \u2014 dengan ombak surfing kelas dunia Watu Karung."},
     {name:"Pantai Srau",type:"srau",soon:1,desc:"Tiga teluk pasir putih Srau I, II dan III yang terhubung, dipisahkan dua tanjung berbatu karang."},
     {name:"Sungai Maron",type:"sungaimaron",soon:1,desc:"Sungai zamrud berkelok dari pedalaman Pacitan ke Pantai Ngiroboyo, terowongan kanopi pohon rindang seperti Amazon-nya Jawa, dilalui perahu wisata."},
     {name:"Pantai Teleng Ria & Kota Pacitan",type:"telengria",soon:1,desc:"Teluk Pacitan: kota di lembah teluk, pantai Teleng Ria yang lebar landai dan tenang tanpa batu karang, serta pelabuhan nelayan."}]},
 banyuwangi:{name:"Banyuwangi\u2013Jember",pin:"Banyuwangi",area:"Banyuwangi \u00b7 Jember \u00b7 Situbondo",x:15.5,z:17,modes:["open", "private"],
   grad:"linear-gradient(135deg,#0f766e,#84cc16)",
   main:{name:"Kawah Ijen",type:"ijen",soon:1,desc:"Kawah gunung api di perbatasan Banyuwangi\u2013Bondowoso: danau kawah tosca susu selebar sekitar 1 km di dalam mangkuk kerucut terpotong, bibir belerang kuning, pipa-pipa keramik, api biru dari gas belerang terbakar, dan penambang memikul keranjang belerang kuning."},
   subs:[
     {name:"Baluran",type:"baluran",soon:1,desc:"Savana emas \u2018Africa van Java\u2019 di ujung timur laut Jawa: dataran Bekol kering berpohon akasia payung, banteng, rusa dan merak di kubangan, menara pandang, Gunung Baluran kerucut rata di belakangnya, lalu Pantai Bama berpasir putih di Selat Bali."},
     {name:"Gunung Raung",type:"raung",soon:1,desc:"Gunung api raksasa 3.260 m di barat Ijen: kerucut abu-abu besar berkaldera kosong di puncak dan kepulan abu tipis \u2014 tanpa danau dan tanpa api biru, latar belakang yang lebih besar tapi lebih redup dari Ijen."},
     {name:"Kota Banyuwangi & Feri Ketapang",type:"ketapang",soon:1,desc:"Kota di pantai timur menghadap Selat Bali dengan patung penari Gandrung, pelabuhan Ketapang, dan feri putih-biru menyeberang selat tersempit sekitar 2,4 km menuju Gilimanuk di potongan kecil Bali seberang."},
     {name:"De Djawatan",type:"djawatan",soon:1,desc:"Hutan trembesi raksasa di Benculuk, selatan Banyuwangi: pohon-pohon payung berumur sekitar 100\u2013150 tahun berbatang bengkok raksasa, cabang berlumut dan tirai pakis menjuntai membentuk terowongan di atas jalan tanah, berkas cahaya menembus celah kanopi."},
     {name:"Alas Purwo & G-Land",type:"alaspurwo",soon:1,desc:"Hutan dataran rendah lebat memenuhi Semenanjung Blambangan di ujung tenggara Jawa: padang Sadengan tempat banteng merumput, dan ombak kiri panjang Plengkung (G-Land) yang menggulung di Teluk Grajagan."},
     {name:"Pulau Merah",type:"pulaumerah",soon:1,desc:"Pulau kecil kerucut berhutan lebat tepat di lepas pantai selatan Banyuwangi, tanah merahnya menyembul di antara hijau pepohonan, dihubungkan gosong pasir saat surut, dengan papan selancar di pantainya."},
     {name:"Meru Betiri & Sukamade",type:"merubetiri",soon:1,desc:"Pantai pasir gelap Sukamade di pesisir selatan antara Papuma dan Pulau Merah: hutan lebat di belakangnya dan penyu hijau naik bertelur meninggalkan jejak di pasir."},
     {name:"Pantai Papuma \u00b7 Jember",type:"papuma",soon:1,desc:"Di pesisir selatan Jember, jauh di barat daya Banyuwangi: bulan sabit pasir putih Pasir Putih Malikan di kaki tanjung berhutan, deretan batu karang lepas pantai berdiri di ombak tosca Samudra Hindia."}]},
 /* ---- ZIARAH ---- */
 medan:{name:"Medan",area:"Medan \u00b7 Berastagi \u00b7 Danau Toba \u00b7 Samosir",x:-29.5,z:-14,modes:["open", "private"],
   grad:"linear-gradient(135deg,#0e7c8c,#12b5a5)",
   main:{name:"Danau Toba",type:"toba",desc:"Medan Parapat 4-5jam Samosir layout TigaRaja Tuktuk Ajibata Ambarita Tomok Simanindo Tigaras barat Pangururan Holbung Tele Sibea-bea Nimo Sibisa daratan Dec puncak bukan tutup: Tomok5 lawan10rb Siallagan10 Perda5 museum tutup tanggal merah25Dec risiko jam10 lawan08 harga10 lawan20 Parbaba air stop17 bukan tutup pantai Nimo bundle60-115rb VR lokasi, feri Ambarita21-26Dec05.45-22 27Dec-3Jan03-23.15 diskon22Dec-10Jan kaki10 motor25 mobil170rb tarif dasar ASDP lawan panduan Ferizy live TigaRaja25rb terakhir18 lawan19, tanpa360 resmi bekerja Caldera2020 blank video barat chapter BMKG hujan konflik jangan rata-rata."},
   subs:[
     {name:"Istana Maimun",type:"maimun",desc:"TUTUP Dec2026 virtual saja revitalisasi Kemenbud sekitar Rp65miliar sejak awal Nov2026 6 kerja lawan7 publik Pemko20Nov konfirmasi buka target akhirFeb lawan setelah Lebaran2027 belum tetap Nataru tutup eksterior belum pasti listing buka basi abaikan: pra tutup harian08-17 tiket10-15rb dewasa10 anak5 asing20 varian kostum foto15-50 panduan, tanpa360 resmi istana QR AR lokasi usang dukungan stop2024 virtualmaimun riset8situs lambat tile tak lengkap 360 komersial placeholder ISI video riset11Dec5.04 tanpa chapter living heritage galeri UMKM arsitek alamat konflik."},
     {name:"Masjid Raya Al-Mashun",type:"almashun",desc:"Masjid aktif Dec2026 bukan tutup bedakan Istana tutup revitalisasi: gratis infak sukarela +-10rb norma bukan tiket tanpa booking, jam ibadah konflik 04.30-22 lawan 04-00 lawan 24jam lawan 05-22, wisata non-Muslim luar sholat 09-16 terbaik 09-11 hindari Jumat siang jeda sholat jam sholat selisih 2-4menit iqamah belum verifikasi, tanpa notice Nataru, virtualmaimun riset PFR bukan resmi panorama live full360 macet loading interior belum verifikasi tanpa360 resmi Dinas audio Lokali7menit, busana sopan bawa penutup pinjaman belum verifikasi interior aula lawan galeri pintu foto halaman akses tangga parkir tip belum verifikasi, 1906-1909 1873 keliru menara biaya alamat No61 lawan74c15 178 konflik."},
     {name:"Tjong A Fie & Kesawan",type:"tjongafie",desc:"Resmi live tjongafiemansion.org bukan .com: harian09-17 masuk terakhir16.30 tutup Imlek saja klaim Senin tutup abaikan, Rp35rb termasuk pemandu ID/EN tanpa tier resmi pelajar20rb tiket27.5 tier lama sekunder jangan diasumsikan, Nataru tanpa notice News basi2016 konfirmasi telepon IG keyakinan sedang, Maimun tutup Nov pisah, Ahmad Yani105 Kesawan keluar Palang Merah 35kamar2lantai1895-1900 8000m2 museum2009, durasi45-60 lawan2jam tip booking bayar foto belum verifikasi walk-in sekunder, tanpa360 resmi 360Kesawan akademik depan tanpa URL VR USU tanpa tautan, vlog chapter2.48-6.23 Short label AI."},
     {name:"Sri Mariamman",type:"srimariamman",desc:"Teuku Umar18 Kampung Madras kuil Hindu tertua Medan 1881-1884 cagar2021 Perhimpunan: gratis donasi tanpa tiket harian06-12 dan16-20 tutup12-16 malam21 hanya kegiatan Jumat ramai19 pagi tenang, tanpa tutup Dec Deepavali8Nov Thaipusam1Feb2026 Natal listing normal bukan bukti, tanpa situs telepon 360 resmi Maps belum diklaim foto360 pengguna2018/2020 jangan pakai smt.org.sg Singapura, sopan sepatu cuci kaki lapor penjaga tanpa foto tiga shrine mulasthanam pendeta saja akses tangga roda terbatas aturan berhalangan sekunder, alamat tahun festival foto konflik video2Dec2026 pendeta2025."},
     {name:"Pelabuhan Belawan",type:"belawan",desc:"Pelabuhan kerja TERBATAS ISPS bukan wisata walk-up tanpa360 resmi: kargo24/7 Nataru Bandar Deli arus15Dec ramalan+5% Nggapulu ekstra3 libur bukan tutup, pass orang5rb2024 konfirmasi Pelni Batam Kelud listing ekonomi diskon229.200 stimulus30% tarif konflik checkout pelni.co.id, Port Visit institusi PPE bukan individu klaim tur150rb tak dikuatkan, alamat fasilitas konflik bus K3 konflik jam listing lawan pelayaran museum Maritim Jakarta galeri Belawan 360 konflik jadwal s.d.19Dec video Kelud23Dec feri internasional basi cuaca cek BMKG."},
     {name:"Bukit Lawang",type:"bukitlawang",desc:"Trek hutan dijual live26-31Dec2026 mulaiUS$131/2hari HPI€120 min2 online€100-151 izin cek hari: tiket taman regulasi asing150rb Indonesia10rb pelajar5rb perhari tabel Minggu225rb lama konflik, pemandu HPI registrasi wajib tanpa mandiri jaga10m tanpa feeding lihat tak dijamin platform lama tutup, summit Kedah tutup24Dec-3Jan hujan rute pendakian sejak1Sep Bukit Lawang tak disebut Dec tapi cuaca sungai batal konfirmasi tertulis, Dec basah jam gerbang resmi tak ada, tanpa360 resmi2025-26 Arts2022 NGO360Cities lama video tanpa chapter jarak konflik."},
     {name:"Berastagi & Pasar Buah",type:"berastagi",desc:"Pasar Buah Jl.Gundaling Maps live08-21 tiap hari termasuk25Dec2026 tanpa tutup Dec lapak bisa awal sepi19.00 pagi siang terbaik: gratis masuk recent Rp20rb2025 konflik bayar buah jeruk15-22rb markisa15-25rb/kg Dec cek parkir delman50-100rb panduan tunai kecil QRIS sebagian, revitalisasi Rp43,5miliar17Dec tanpa jadwal tutup, tanpa situs telepon tarif360 resmi StreetView Google tanggal tak tampil vendor bukan resmi, video HeriPro04:25 panduan belum playback vlog5:26-8:34 Short malam macet libur, jam alamat Pajak Buah harga konflik."},
     {name:"Gunung Sibayak",type:"sibayak",desc:"Buka lagi23Nov2026 setelah tutup15Oct-15Nov perpanjang5Dec kontroversi ekskavator1,65km investigasi Kemenhut7Dec kritik buka awal panduan16Dec buka cek Tahura gerbang hari H tutup mendadak mungkin: dorman normal1/5 bukan level PVMBG 1881 MAGMA harian tak ada live blank Sinabung beda eksklusi, tiket anggaran15rb domestik asing25-30rb parkir pemandu konflik Perda belum ada tunai kuitansi, rute Jaranguda SemangatGunung54 pemandu dini hari bahaya fumarol masker grip ketinggian2212 lawan2181 lawan2094, tanpa360 resmi 360Cities tak bertanggal FPV25Nov18:44 tanpa chapter."},
     {name:"Gunung Sinabung (Virtual Saja)",type:"sinabung",desc:"VIRTUAL SAJA summit Lau Kawar: MAGMA live25Dec LevelII bukanIII Dec erupsi31Aug naikIII turun17Oct laporan24Dec asap100-500m, eksklusi3km radial sektoral SE6km laporan lawan4km pakai ketat desa relokasi lahar, Lau Kawar tutup19Aug tanpa buka tiket sah harga pra tutup konflik komersial ghost village jangan andalkan, Sibayak buka gunung beda surat tutup salah label, tanpa360 resmi2025-26 360 Lau Kawar2021 drone Sep2026 motovlog Feb2026 tanpa chapter explainer3:45, alat monitoring rusak petir elevasi2460 konflik."},
     {name:"Taman Alam Lumbini",type:"lumbini",desc:"Dolat Rayat Barusjahe replika Shwedagon emas46,8m2010:09-17 tiap hari Maps live25Dec gratis donasi konsensus5rb lama tak didukung kostum30-80rb parkir konflik tunai, tanpa tutup Nataru ditemukan video11Dec interior buka jam akses agama Waisak bisa berubah long weekend macet telepon nomor konflik Maps dulu, sopan bahu lutut alas kaki topi lepas tanpa makan minum taman rokok alkohol foto ponsel tanpa flash DSLR drone tanya, tanpa360 resmi tombol video YouTube home StreetView tanggal cek Edy20:34 cap Joshua4:07 jembatan Dec belum konfirmasi jam tiket konflik."},
     {name:"Desa Lingga",type:"lingga",desc:"Desa hidup Simpang Empat15km Berastagi museum pisah1km:desa07-18 tiap hari Maps live25Dec museum Sen-Jum08-18 tutup Sab-Min26-27Dec listing petugas Natal belum verifikasi telepon dulu, tanpa tarif resmi tunai10-20rb klaster10rb lama5rb donasi parkir pemandu konfirmasi, tanpa360 resmi museum disiapkan belum terbit StreetView482foto video recent tanpa paku2:08 Astra lama bukan360, etiket izin masuk foto rumah dihuni pemandu lokal pintu rendah alas kaki jangan sentuh ukiran duduk geriten jambur keluarga, rumah umur hitungan nama jam tiket konflik SEO AI."},
     {name:"Air Terjun Sipiso-piso",type:"sipisopiso",desc:"Tongging Merek Karo bibir utara Toba listing Pengambaten kawasan sama: rencana08-17 terbaik08-11 pelangi danau jernih sore kabut jam konflik07-18/24jam aggregator bukan aman malam, tanpa tarif resmi Dec2026 anggaran dewasa10rb Perda2024 rentang5-15rb parkir mobil10rb asing konflik QRIS RKUD Nov2026 lawan BPK FY2025 simpan bukti tunai cadangan, tanpa360 resmi recent 360 lama0:49 non-resmi video jalan8Nov2026 turun20 naik25 total50-60 tangga651 konflik licin pagar rusak pondok lapuk tunda hujan deras, tanpa penutupan ditemukan Operasi Lilin bukan jaminan nama piso pisau lawan Dolok konflik."},
     {name:"Pulau Samosir",type:"samosir",desc:"Pulau Danau Toba tanpa tiket tunggal tiap situs bayar baseline Kemenpar Nov2025 Tomok5 Siallagan10 lawan Perda5 panduan15 anggaran15 museum10 lawan20 profil tutup tanggal merah25Dec1Jan risiko konflik panduan08-17 Holbung5 lawan10 Tele20 lawan Perbup5/10 pergi09-17 Sibea pejalan20 mobil150 Efrata7 Parbaba air stop17 bukan tutup pantai, Dec tanpa tutup umum pos Nataru22Dec-3Jan hiburan batas22 feri Ajibata-Ambarita21-26Dec05.45-22 27Dec-3Jan03-23.15 diskon kaki10 motor25 mobil170 laporan aritmetika konflik percaya checkout Ferizy blank belum verifikasi, tanpa360 resmi2025-26 swasta2020 aplikasi2025 isi belum cek video barat chapter AI legenda bukan lapangan."},
     {name:"Ambarita Huta Siallagan",type:"ambarita",soon:1,desc:"Huta Siallagan di utara Tuktuk: kampung berdinding batu, lingkaran kursi dan meja batu pengadilan di bawah pohon besar, dikelilingi rumah bolon."},
     {name:"Tuktuk Samosir",type:"tuktuk",soon:1,desc:"Semenanjung hijau di pantai timur Samosir: jalan lingkar, penginapan beratap aksen Batak, dermaga-dermaga kayu dan perahu penumpang ke Parapat."},
     {name:"Tomok & Rumah Bolon",type:"tomok",soon:1,desc:"Pelabuhan feri selatan Tuktuk: sarkofagus batu raja Sidabutar, museum Batak, boneka kayu sigale-gale seukuran manusia, dan klaster rumah bolon beratap ijuk hitam dengan gorga merah-putih-hitam."},
     {name:"Parapat",type:"parapat",soon:1,desc:"Kota pelabuhan di dinding kaldera timur yang curam: hotel bertingkat menaiki lereng, dermaga Tiga Raja dan feri RoRo Ajibata menyeberang ke Tomok dan Tuktuk."},
     {name:"Pusuk Buhit & Pangururan",type:"pusukbuhit",soon:1,desc:"Gunung suci asal-usul Batak di barat Samosir: kerucut rumput mulus tanpa kawah, teras air panas Aek Rangat putih-tosca di kakinya, dan jembatan Pangururan menyeberangi Kanal Tano Ponggol."},
     {name:"Sibea-bea & Bukit Holbung",type:"sibeabea",soon:1,desc:"Bukit di rim barat Danau Toba: patung Yesus raksasa ±60 m berlengan terentang di atas punggungan, jalan berkelok menaikinya, menara pandang Tele dan bukit-bukit hijau bergelombang Holbung di dekatnya."}
]},
 padang:{name:"Padang",area:"Padang \u00b7 Bukittinggi \u00b7 Harau \u00b7 Mentawai",x:-36,z:-8,modes:["open", "private"],
   grad:"linear-gradient(135deg,#b45309,#f59e0b)",
   main:{name:"Jam Gadang Bukittinggi",type:"jamgadang",desc:"Bukittinggi bukan Padang plaza gratis tiap hari24jam portal Dinas live tiket strip interior tutup naik izin tertulis2016 tanpa tiket publik aggregator10rb08-17 template jangan plaza, tanpa360 resmi2025-26 Blibli2020 historis audio lokasi bukan360 video jalan13Dec terbit19Dec20:28 tanpa chapter, Dec conblock jalan alternatif Car Free Night19Dec jam belum jelas pedestrian tahap2 600m resmikan20Dec Senin benar21 Operasi Lilin23Dec-3Jan tetap buka umum NYE kendaraan18.00 rencana eskalasi merah parkir luar, menara26 lawan27m IIII gonjong arsitek tanggal1926 lawan resmikan1927 mesin Recklinghausen kirim Rotterdam konflik situs dekat Panorama20/15/25 Kinantan25 sekunder."},
   subs:[
     {name:"Masjid Raya Sumatera Barat",type:"masjidrayasumbar",desc:"Nama resmi2024 Syekh Ahmad Khatib Al-Minangkabawi Khatib Sulaiman Padang Utara: gratis tanpa tiket konsensus2026 parkir konflik donasi sukarela jam FAQ resmi04-21 live koroborasi NovAug2026 aggregator24jam jangan wisata FAQ mungkin lama situs basi2023, tanpa360 resmi Wisata Religi galeri masjid lain360Indonesia penampil kosong live video Dinas2022 5:05 eksterior cap transkrip, Dec tanpa penutupan ditemukan Jumat25Dec zuhur12.18 ramai31Dec acara00.00 terbatas, etiket pria aurat sopan wanita penutup kepala lengan panjang rok celana bawa sendiri tenang aula foto izin, menara85m lift profil operasi harga belum verifikasi kapasitas konflik."},
     {name:"Ngarai Sianok",type:"sianok",desc:"Taman Panorama Lobang Jepang satu tiket dewasa20 anak15 asing25rb Lobang termasuk dua portal Dinas sepakat jam konflik baru07-18 lama08-17 sekunder08-18 rencana irisan08-17 konfirmasi gerbang pemandu parkir QRIS resmi tak sebut tunai tanya, gratis22Dec Barasok situs beda Panorama Baru5rb pisah jangan campur, Dec pos Nataru isyarat buka tanpa tutup resmi longsor jalan Agam18Dec bukan taman NYE kendaraan Jam Gadang18.00 merah, tanpa360 resmi kini Ngatour2022 adopsi ragu tesis2024 video AI7:28 chapter tradisi lisan, terowongan portal1470m40m1944 lawan6km1942 tangga132 lawan130/135 sengketa hormat."},
     {name:"Lembah Harau",type:"harau",desc:"Lima Puluh Kota dekat Payakumbuh bukan Bukittinggi Padang: tiket berlapis retribusi Perda10rb lapangan Oct2026 5rb Sarasah Bunta mulai10 ban parkir pisah Dream Park terusan40 Swarnabhumi25.250 cek16Dec amendemen Perda2026 garis ragu jebakan10.500 Air Manis, objek08-17 Dream Park kerja09-17 lembah24jam lanskap saja tanpa360 resmi Plantamor bot-blocked video cap2025, banjir Dec16 lebih1m17 naik20 belum surut24 satu lokal bebas BMKG Waspada25 siaga18Jan aman belum resmi cek Disparpora loket cuaca pagi hindari air terjun sungai hujan, tebing100-300 lawan500 Sarasah50-90 lawan150-200 konflik."},
     {name:"Danau Maninjau & Kelok 44",type:"maninjau",desc:"Tanpa tiket danau tunggal tepi Kelok gratis24jam parkir3/5 Puncak Lawang20 Senin-Sabtu25 Minggu-libur08-18 terbaik Dec2026 konflik datar25 buka07 35rb lama anggaran25-35 konfirmasi gerbang Lawang Park Linggai pisah basi, tanpa tutup Nataru terencana risiko17Dec longsor Lubuk Sao bukan Kelok buka21 lapor21-22Dec Polres Kelok Lubuk Sao longsor sempit rusak kerusakan Nov2025 separuh jalan bergantian cek pagi hujan lewati turun malam hindari, tanpa360 resmi tautan indeks tak live VR akademik video motor11Dec2026 chapter04:46 resmi festival2022, stats dalam luas jarak konflik atribusi."},
     {name:"Danau Singkarak",type:"singkarak",desc:"Dermaga Solok buka Dec2026 pernyataan19Dec pos Nataru23Dec-3Jan tanpa tutup Natal siaga bencana provinsi16Nov-18Jan Solok banjir20Dec bukan Dermaga jalan Sitinjau Lembah Anai Arosuka insiden cek hari itu24jam bukan jaminan aman: tiket resmi Dermaga hari kerja6/3 libur10/5rb tanpa tanggal efektif jam resmi tak ada tepi gratis parkir5/10 perahu nego watersport pisah jam fasilitas konflik siang rencana, tanpa360 resmi blog West Sumatra360 Jan2024 advertorial28Nov klaim lemah hotline placeholder video motovlog19Dec datar tanpa chapter banjir gelondongan2025 bukan kini, Festival5Danau26-28Nov TdS jeda kembali2027 stats107,8km2."},
     {name:"Kepulauan Mentawai",type:"mentawai",desc:"Siberut Sipora Pagai uma ijuk bukan gonjong ombak Hindia: feri Dec2026 Nataru jalan tanpa tutup libur Mentawai Fast sementara19-31Dec Tuapejat Siberut Sikakap absen lawan poster Apr2026 tanpa Senin Minggu10 kembali15 Jumat Sikakap situs live tanpa jadwal tarif WhatsApp07-17 konfirmasi tanggal kursi sebelum pesawat tarif350/450 lawan280/350 konflik hujan lebat25-27 batal jangan perahu informal, ASDP Ambu roster cermin Gambolo ragu Ferizy loket100-160 diskon rute ragu, retribusi selancar asing2jt15hari domestik500 Perda2024 usul500 tak sah online Elok QRIS kartu2.070 non-peselancar konflik, tanpa360 resmi Hidden Bay swasta Siberut video27Nov tanpa chapter."},
     {name:"Jembatan Siti Nurbaya",type:"sitinurbaya",desc:"Jembatan jalan publik gratis Rp0 24jam terbaik16.30-21.00 sunset malam foto sisi aman lalu lintas aktif, Dec2026 tanpa tutup diumumkan13Dec Peradi2000 revitalisasi trotoar2km akhir Dec PKL parkir ubah kontrol Nataru ragu,360Indonesia privat Aerial undated resmi tak ada video Nov2026 privat8:17 tanpa chapter, Gunung Padang seberang cek loket mungkin10/5rb08-18 jangan transfer Cianjur campur listing5rb USD95 paket bukan tiket panjang sekitar156m struktur biaya konflik."},
     {name:"Pantai Air Manis & Batu Malin Kundang",type:"airmanis",desc:"Batu relief legenda1980an Dasril Ibenzani bukan petrifikasi terbukti,360 komersial360Indonesia Batu Aerial undated tanpa resmi Jadesta gallery kosong video gerbang Vacalicius22:59 Traventure Pisang surut judul Batu misleading, tiket Sisparnas10rb kartu10,5/5,5rb panduan15rb budget10-15rb jam08-17 jangan24jam gerbang, Dec2026 buka Nataru aman23Dec PKL relokasi22Dec layout warung beda cuaca Waspada25-26 Siaga27Dec ombak renang konflik patuhi petugas pasang Pisang cek BMKG."},
     {name:"Gunung Singgalang (Virtual Saja)",type:"singgalang",desc:"VIRTUAL SAJA TWA Singgalang Tandikat tutup tak tentu BKSDA30Dec2025 fasilitas aman evaluasi Feb2026 20pendaki ditindak patroli Tahun Baru opini21Dec2026 masih tutup tanpa izin tanpa buka2025-2026 tanpa tiket sah Dec2026 harga10+20rb2021 Jadesta25rb tanpa tanggal Traveloka10-20 basi penjual paket tak resmi, tanpa360 resmi hasil badge tempat lain video cap2020 Telaga Dewi26:13 Sep2026 Pandai Sikek unggah legalitas ragu game Roblox tak resmi, elevasi2877 lawan2887 Telaga2762 lawan2819 rute3 lawan4 konflik dokumen BKSDA langsung belum verifikasi."},
     {name:"Gunung Marapi (Virtual Saja)",type:"marapi",desc:"VIRTUAL SAJA puncak kawah MAGMA live Level II Waspada laporan24Dec2026 larang masuk3km Kawah Verbeek lahar lembah hujan erupsi15Dec abu2200m21Dec seismik VONA oranye penerbangan, gerbang TWA semua rute tutup tak tentu BKSDA Dec2025 kesepakatan Jan2025 Level II-IV jangan beli tiket listing10rb24 booking2023 afiliasi profil KSDAE kosong, tanpa360 resmi drone IB Hobbies360 Apr2025 geser Viewyas DEM sintetis video erupsi asal ragu pandang Bukittinggi luar3km cek MAGMA hari itu, Marapi Sumbar2891 Verbeek bukan Merapi Jawa Level III elevasi rute konflik."},
     {name:"Istano Basa Pagaruyung",type:"pagaruyung",desc:"Rumah gadang Tanah Datar 5km Batusangkar 11gonjong 72tonggak 3lantai rangkiang surau, tanpa360 resmi terbit museum siap belum terbit radio promo tanpa tautan Novi360 personal Feb2025 5:33, jam konflik07.30-18/08-17/08-18/08-16 aman08-16 tiket15/7,5 lawan20/10/30 lawan21/11/31 budget atas parkir bus konflik QRIS area4Dec2026 loket ragu bawa tunai, Dec tanpa tutup diumumkan19Dec rawat cat pos Lilin23Dec-3Jan jam25Dec/1Jan ragu revitalisasi ruang jadwal ragu."}
]},
 palembang:{name:"Palembang",area:"Palembang \u00b7 Sungai Musi \u00b7 Pagar Alam\u2013Dempo",x:-42,z:-2.5,modes:["open", "private"],
   grad:"linear-gradient(135deg,#0369a1,#38bdf8)",
   main:{name:"Jembatan Ampera",type:"ampera",desc:"Ikon1965 menara merah63m jarak75m Musi Ilir-Ulu ketek LRT sejajar panjang1177m konflik, jembatan tepi gratis Rp0 24jam terbaik16.30-21 parkir makan ketek150-300rb Benteng LRT pisah GoTravela22-01/5rb outlier jangan, Dec CFD Minggu05.30-08/09 kabut CFN Sabtu17.30 akhir konflik Dishub normal31Dec kendaraan total tutup22.30 Sudirman satu sisi tanpa akhir pejalan ragu, Palembang360 charmingpalembang resmi dulu live redirect judi jangan buka Short plaza tak resmi explainer chapter02:21-03:51 menara deck jadwal ragu."},
   subs:[
     {name:"Benteng Kuto Besak",type:"kutobesak",desc:"Plaza tepi Musi sign PALEMBANG Ampera mungkin gratis Dec2026 bawa5rb cadangan parkir Perda motor1rb mobil2rb perahu20-50rb museum pisah, interior Bastion Kodam/RS Gani bukan tiket publik buka luas awal2027 tahap3, jam plaza24 lawan operasi08-21 terbaik sore sunset, Dec akses konflik Tribun seng belum buka pengunjung19-21Dec pengamen CCTV Wakil belum final tutup lagi parsial batas NYE ragu31Dec Ampera kendaraan22.30,360 resmi charming live redirect judi jangan Short tiny planet tak resmi promo YouTube Aug tanpa Benteng."},
     {name:"Pulau Kemaro",type:"kemaro",desc:"Delta Musi6km Ampera pagoda merah9tingkat sisi8 kelenteng Hok nama konflik pohon cinta dermaga ketek luas tinggi konflik,360 Aerial01 partner asal resmi2022 endorsement kini ragu video360 lama5:52, masuk gratis donasi sukarela perahu bersama20rb charter100-300rb perahu speed200-500rb basis nego jaket tunggu ponton Cap Go Meh saja jangan Dec, jam08-16/17 sampai24 konflik aman09-15.30 tinggal16/17 pulang konfirmasi Dec tanpa tutup23Dec pejabat hujan Siaga pasang operator suspend mungkin."},
     {name:"Masjid Agung Palembang",type:"masjidagungpalembang",desc:"SMB I Jayo Wikramo Sudirman19Ilir30111 bangun1738-1748 cagar aktif atap tingkat3 menara halaman kolam, gratis parkir sepatu donasi24jam ibadah bukan wisata luar jamaah tenang08-10.30/15.30-17 Jumat11-13.15 hindari25Dec2026 Natal Jumat Dzuhur12.04 Dec aktif tanpa tutup cat pagar ragu, etiket sopan kerudung bawa sepatu tanya staf nonMuslim halaman foto izin konflik AI SMB II, Palembang360 charming redirect judi situs masjid DNS mati Maps360 interior pengguna video2021 chapter taman3:14 dalam6:29 drone7:36."},
     {name:"Museum Sultan Mahmud Badaruddin II",type:"museumsmb",desc:"Kolonial putih Musi Kuto Besak serambi kolom genteng merah Kesultanan Darussalam, jam resmi konflik ID Selasa-Minggu08-15.30/09-14.30 Senin tutup Inggris harian09-17 registry Senin-Kamis Jumat11.30 libur tutup aman Selasa-Kamis09-14.30 Dec26-27 tiba09 28 tutup29-31 terbaik25Dec Natal buka ragu songket3Dec akhir ragu, tiket Dinas dewasa5rb anak2rb asing20rb ID pelajar1rb mahasiswa2rb Inggris10rb bawa cadangan bayar meja QRIS ragu, virtual app2022-23 link tak ada museum.co.id360 belum terbit YouTube2023 narasi0:04-0:42 musik."},
     {name:"Jakabaring Sport City",type:"jakabaring",desc:"Seberang Ulu5km Musi Gelora lintasan merah atap biru songket danau dayung area325/360ha kapasitas23rb2026 konflik, Dec2026 tanpa tutup acara run bola motorsport karate danau ramai Natal23/25Dec wahana aman jaket banana konflik jam Senin-Jumat06-21 Sabtu-Minggu05-21 khusus Natal Tahun tak terbit gerbang orang2rb sepeda2rb motor5rb mobil10rb bus40rb gratis parkir konflik Aquatic20rb indikatif,360 resmi tak ada charming redirect judi domain JSC spam jangan tiket login video danau drone2026 tanpa chapter."},
     {name:"Gunung Dempo & Pagar Alam",type:"dempo",desc:"Pasemah298km Palembang3173m MAGMA kerucut hijau danau kawah warna tosca lawan hijau abu2025 teh teras Pagar Alam, kawasan buka ramai21-25Dec2026 antri25 puncak31Dec-2Jan gerbang dewasa5rb anak2rb Perda09/2023 karcis parkir atraksi pisah aggregator10-30 campur, MAGMA Level II24Dec asap tak amati tremor lemah PCKD off eksklusi1km kawah2km barat laut-utara erupsi2025-2026 tutup ulang tektok larang izin puncak25Dec primer ragu aggregator konflik,360 resmi tak ada Dinas podcast Short tosca film ragu."}
]},
 lombok:{name:"Lombok",area:"Lombok \u00b7 Gili \u00b7 Mandalika",x:24.5,z:14.5,modes:["open", "private"],
   grad:"linear-gradient(135deg,#059669,#34d399)",
   main:{name:"Gunung Rinjani",type:"rinjani",desc:"3726 Grade IV Sembalun summit Senaru rim Torean TUTUP 23 Sep 2026 fire blacklist south gates, ticket Class1 foreign 250rb WNI 50/75 Class2 200rb insurance premium 290rb konflik, all six tutup 1 Jan-31 Mar 2027 cutoff 29 Dec 23.59 WITA quota 700 eRinjani app guide max4 waste blacklist, Segara Anak no swim Barujari Level II Aik Kalak test, tanpa 360 official Sebumi video quota old."},
   subs:[
     {name:"Gili Trawangan",type:"trawangan",desc:"East harbour strip NE Turtle Point north coral west sunset south hill loop 6,5-7 km NW push, harbour 07-18 WITA coop 85rb levy 20/10rb Bangsal public 23rb land terminal Bali fast channel date Banjar live Nataru office bukan harbour, e-bike BAN 13 Nov 92 removed pedal saja water outage Sep hotel tanya BMKG spike overload tout counter, tanpa 360 official private claim video chapter."},
     {name:"Gili Meno",type:"meno",desc:"Quiet west Nest 48 figure 100 m 3-6 m free swim best 08-11 jangan touch, salt lake west mangrove sebelum 10 jangan swim fish drone boardwalk unconfirmed, harbour east pier Bali offshore check public Bangsal 21rb fast 85rb slow 40-45 pisah Padang 5 hari book leg first boat holiday weather levy draft, bird park CLOSED years turtle hours unverified, BASK resort 360 bukan island official."},
     {name:"Gili Air",type:"giliair",desc:"Circular 1,5 km loop 5 km harbour south-SE east sunrise Rinjani snorkel north quiet west sunset Agung village mosque bike cidomo e-bike tightening, Bangsal public fare 15/18/20rb hours capacity konflik counter full coop fast charter hopping resale levy cash Bali Padang guide live 26 Dec 425-650rb Nyepi March wet morning buffer, tanpa 360 official walkthrough timestamp."},
     {name:"Senggigi & Batu Bolong",type:"senggigi",desc:"Strip resor tertua Lombok pantai barat sekitar 10 km dan Pura Batu Bolong sekitar 2 km SELATAN pusat Senggigi (bukan utara) — dua bagian bawah Ratu Gede dan atas batu hitam 4 m menghadap Agung. Tiket/jam konflik: budget donasi 20–30rb notes kecil + parkir, sarong+sash, tiba 17.30 sunset 18.34 WITA, yield worshippers. Pasar Seni revamp sejak akhir 2024, video lama outdated. Tanpa official 360; Maps user 360 saja. Natal tanpa bukti tutup, Purnama 23 Des crowd/restrict possible."},
     {name:"Kuta\u2013Mandalika",type:"mandalika",desc:"Kota pantai selatan dan sirkuit Mandalika 4,3 km 17 tikungan timur Kuta menuju Seger. Promo Nataru MGPA verified live 19 Des 2026-10 Jan 2027 Lampaq 100rb promo, weekday 09-18 weekend 06-18 WITA, MotoGP Oct bukan December. Seger gate cash 5-10rb konflik confirm total, Bukit Seger steep wet, Bazaar NYE pedestrian. Tanpa official 360 current; Bukit 360 deck fisik Turn 10."},
     {name:"Bukit Merese & Tanjung Aan",type:"merese",desc:"Ridge rumput di atas Tanjung Aan horseshoe 2 km, climb 5-10 menit first viewpoint sunset Desember 18.28 WITA. Tiket konflik parking 5-10rb plus possible retribusi 10rb/person cash confirm, jam 24h no gate attendant conflict. Cliff unfenced stay 5m wet grass torch descent monkeys, Aan calm shallow no lifeguard, Bongo scramble open ocean. Warung cleared 2025 wall gate, open Dec 2026 crowded, tanpa official 360."},
     {name:"Lumbung Sasak",type:"lumbung",desc:"Dusun Sade Desa Rembitan Pujut jalan Praya-Kuta 25-30 menit bandara 15 menit Mandalika tanpa transport umum: terbakar malam 22 Agu 2026 dibuka lagi 15 Des 2026 belum penuh 67/75 rumah masjid 70% plaza lumbung UMKM masih dikerjakan target 31 Des lawan 5-6 bulan, tiket konflik Rp15rb pra-kebakaran lawan donasi sukarela Des 2026 tiket tetap baru dibahas, pemandu adat 50 orang Rp50-100rb seikhlasnya sepakati gerbang buffer Rp100rb, jam konflik aman 08.30-10.00 jangan lewat 17.00, lumbung alang tiang dibagi 5-6 keluarga bale tani pintu 1,5m sesangkok 3 tangga dalem lantai kotoran kerbau, tenun gedogan kain Rp50-400rb, Museum Adat Sade VR pra-kebakaran di tempat, media lama pra-kebakaran berlabel, tanpa 360 online resmi."}
]},
 makassar:{name:"Makassar",area:"Makassar \u00b7 Rammang-Rammang \u00b7 Tana Toraja",x:18.5,z:-10.5,modes:["open", "private"],
   grad:"linear-gradient(135deg,#7c3aed,#db2777)",
   main:{name:"Pantai Losari",type:"losari",desc:"Anjungan beton Jl. Penghibur Ujung Pandang menghadap Selat Makassar, bukan pantai pasir berenang: gratis 24 jam sunset resmi 16.30-18.30 WITA, bayar parkir barrier gate sejak 11 Sep 2026 tarif resmi belum diterbitkan perkiraan Rp3-10rb berselisih, empat platform Toraja-Mandar Losari Bugis-Makassar Metro urutan berselisih, huruf PANTAI LOSARI patung pahlawan, Masjid Terapung Amirul Mukminin di air, 99 Kubah pemandangan dari CPI selatan, pinisi tertambat sewa perahu, pisang epe strip kuliner malam, Minggu car-free sampai 10.00, Festival Muara 11-13 Des 2026 selesai, revitalisasi masih FGD 17 Des tanpa penutupan Benteng Rotterdam yang tutup, malam tahun baru tanpa acara kembang api tetap bisa jalan, tanpa 360 resmi Makaverse demo booth, video 2026 tanpa timestamp."},
   subs:[
     {name:"Benteng Rotterdam",type:"fortrotterdam",desc:"TUTUP revitalisasi sejak 5 Nov 2026 sampai batas belum ditentukan, virtual saja, museum La Galigo ikut tutup tanpa tanggal buka lagi: benteng penyu Panyua Jalan Ujung Pandang dinding 7m lima bastion Bone Buton Bacan Mandarsyah Amboina plus Ravelin hilang, 1545 Raja Gowa IX diteruskan X dinding batu 1634 lawan 1639 Bongaya Speelman, 13 bangunan ringkasan lawan 15 huruf SIMCABUD Gedung D 1686 Speelman, La Galigo 4.999 objek Gedung D dan M nomor berselisih, penjara Diponegoro Bacan barat daya, tiket jam pra-tutup konflik kawasan gratis museum direktori Rp5rb 08.00-16.00 lawan portal Rp10-20rb, tanpa 360 resmi tertaut klaim VR BPCB tanpa URL nusaVR 360 2022 non-resmi konflik transkrip video Kemenbud 16 Des 2026 bukan 360."},
     {name:"Rammang-Rammang",type:"rammang",desc:"Desa Wisata Salenrang Bontoa Maros geopark UNESCO Maros-Pangkep 32 km bandara: Dermaga 1 atau 2 konfirmasi titik temu, jolloro Sungai Pute 15 lawan 20-30 menit ke Dermaga 3 Kampung Berua 15 KK rumah panggung jalan papan sebagian berlubang, perahu pulang-pergi Rp200rb 1-4 orang Rp250rb tengah Rp300rb besar batas kapasitas berselisih foto Rp350rb tunai rincian sebelum naik, masuk Berua Rp7rb domestik Rp15rb asing gua Kingkong sekitar Rp10rb topi Rp10rb kelapa Rp15rb, Gua Berlian kilau 15.00-17.00 jangan sentuh cap tangan merah Pasaung, Laku Hutan Batu Telaga Bidadari, jam resmi tak diterbitkan berselisih tiba dermaga 07.30-09.00 keluar sebelum 17.00-17.30, tanpa penutupan Nataru puncak 24 Des hujan Desember debit sungai risiko, tanpa 360 resmi prototipe skripsi 2017 vlog Des 2026 perahu 12.14."},
     {name:"Bantimurung",type:"bantimurung",desc:"Pembukaan terbatas sejak 23 Des 2026 debit sungai air terjun tinggi keruh bisa tutup sementara cek hari sama balai 0411-3880139: gerbang patung kupu-kupu KM12 Poros Maros-Bone, tiket domestik Rp35rb biasa Rp40rb libur pelajar Rp15-20rb asing Rp200rb museum kupu-kupu +Rp5rb tutup libur nasional harga lama Rp30rb tergantikan, pesan Ayo ke Taman Nasional VA QRIS harga online belum pasti, jam konflik rencana 08.00-16.00 kupu-kupu sebelum 09.00, air terjun 15x20m 200m gerbang jangan dekati saat debit tinggi, sanctuary kiri Helena Sky Bridge sekitar Rp15rb, tangga kiri jalur 800-900m Gua Mimpi 1.415m rute 830m gelap licin sewa lampu Gua Batu panjang 30 lawan 400m akses gua tanya pos, BNPB zona awas banjir, tanpa 360 resmi museum belum terbit."},
     {name:"Tana Toraja \u2014 Ke'te Kesu",type:"tongkonan",desc:"Kampung hidup makam leluhur aktif Panta'nakanlolo Kesu Toraja Utara dekat Rantepao, Daftar Tentatif UNESCO sejak 2009 bukan Warisan Dunia: tarampak tongkonan beratap perahu berhadapan alang hitungan 6 lawan 8 berselisih fasad ukiran empat warna tanduk kerbau, museum tongkonan bengkel ukir, tanah upacara menhir 50m utara, Buntu Kesu erong gantung tau-tau tulang jangan sentuh izin foto, tiket konflik anggaran Rp20rb domestik Rp35rb asing Jadesta mulai Rp15rb Pemkab dikutip Rp5-10rb bayar loket tunai pemandu Rp100-150rb per jam, jam resmi tak ada kunjungan siang tiba sebelum 16.00 pos Ops Lilin 23 Des-3 Jan tanpa penutupan Desember ditemukan, Rambu Solo izin keluarga lewat pemandu, tanpa 360 resmi video Wonderful lama bukan khusus Ke'te."},
     {name:"Masjid 99 Kubah",type:"masjid99",desc:"Masjid Kubah 99 Asmaul Husna CPI Tanjung Bunga reklamasi selatan Losari karya Ridwan Kamil bangunan 72x45m aktif Des 2026 kajian resmi sampai 24 Des tanpa penutupan ditemukan: masuk gratis dominan parkir motor Rp2rb mobil Rp5rb sumber mulai Rp5rb pencilan, jam 04.00-23.00 lawan 24 jam belum resmi sunset 16.30-18.30 WITA, pelataran 8.190 lantai 1 pria 3.880 mezzanine perempuan 1.005 total rincian 13.075 semi-basement parkir wudu galeri, warna kubah dan peresmian 2022 lawan 2023 berselisih, perbaikan bocor atap bertahap bukan penutupan, kajian Kamis Magrib kanal resmi bukan tur, tanpa 360 resmi video 2022 eksterior tidak resmi berperancah, jangan tertukar Al-Markaz dan Masjid Terapung."},
     {name:"Pulau Samalona",type:"samalona",desc:"Pulau karang 2,34 ha 6,8 km dari Makassar Lae-Lae Ujung Pandang perahu 20-30 menit Dermaga Kayu Bangkoa utama depan Benteng Rotterdam tutup dermaga cek: charter Rp300-500rb per perahu pulang-pergi nego kapasitas klaim 8-15 tanpa tiket masuk resmi perahu bersama Rp25-30rb jadwal belum terverifikasi, pulau 24 jam bukan perahu 24 jam berangkat pagi pulang sebelum gelap, BMKG 25-28 Des 2026 gelombang Selat Makassar selatan 1,25-2,5m di atas ambang perahu kecil jangan paksakan cek pagi itu, snorkeling terumbu utara terbaik alat Rp50-100rb per set paket pemandu lama minta harga ulang diving bangkai operator saja, jaket pelampung wajib tolak kelebihan muatan, tanpa 360 resmi aplikasi VR 2022 prototipe vlog YooHan Jun 2026."},
     {name:"Trans Studio Makassar",type:"ferris",desc:"THEME PARK TUTUP 29 Okt 2019 jangan beli tiket hantu Rp138-200rb pra-2020 halaman agregator basi: lahan kini New Trans Studio Mall Makassar Windows of the World mal 10.00-22.00 XXI L2 Uniqlo Kidzoona L1 dan Trans Snow World Level 1 Jl Metro Tanjung Bunga 51A sejak 21 Apr 2023 sliding chairlift ski snowplay, Snow resmi 11.00-19.00 WITA masuk terakhir 17.00 sesi 2 jam harga sama semua usia reguler single sekitar Rp227.250 promo Des bertanggal Holiday Package Rp480rb 19 Des-5 Jan overtime penalti 50-100%, tutup akhir pekan 20.00 konflik jangan andalkan, tanpa penutupan Nataru ditemukan jam khusus 25 Des 1 Jan belum pasti, empat zona lama Studio Central Lost City Cartoon City Magic Corner arsip pra-2019, tanpa 360 resmi walkthrough 2025-2026 tanpa chapter klip resmi Snow 2023 30 detik."}
]},
 manado:{name:"Manado",area:"Manado \u00b7 Bunaken \u00b7 Tomohon \u00b7 Tondano",x:29.5,z:-9,modes:["open", "private"],
   grad:"linear-gradient(135deg,#0891b2,#22d3ee)",
   main:{name:"Pulau Bunaken",type:"bunaken",desc:"TN Bunaken 73.983,29 ha portal resmi lebih 53 titik selam perahu Manado sekitar 60 menit: tiga loket 07.30-17.00 WITA Dermaga Baru Mainland Gate Pantai Liang pelajar Rp5-7,5rb WNI Rp10-15rb WNA Rp150rb satuan per kunjungan lawan per hari konflik aktivitas diving-snorkeling Rp25rb snorkeling murni konfirmasi hiking Rp20rb camping Rp5rb, 25-27 Des 2026 WNI dive day Rp40rb pelajar Rp32,5rb WNA Rp175rb di luar perahu alat QR tanpa refund reschedule, perahu publik Kalimas 14.00-15.00 sekitar Rp50rb pulang besok pagi Minggu Natal belum terverifikasi day trip charter pagi pulang 15-17, dive operator 08.00 14.30 malam 17.45 musim Apr-Okt jernih Des basah, BMKG gelombang 1,25-2,5m 24-27 Des Basarnas siaga, hiking Manado Tua tutup sejak 14 Aug 2026, tanpa 360 resmi terbaru Siladen bukan Bunaken vlog Nov 2026 chapter."},
   subs:[
     {name:"Pulau Manado Tua",type:"manadotua",desc:"SUMMIT TUTUP preventif sejak 14 Aug 2026 kekeringan karhutla El Nino sampai BTN Bunaken evaluasi lapangan umumkan aman buka, buka belum terverifikasi 17 Nov dan pencarian Des 2026 jangan hiking jangan karang tanggal, pulau TIDAK terbakar api Sulut tempat lain, lingkup jalur summit bukan tentu desa pesisir dive tapi operasi pesisir akhir Des belum terverifikasi pesisir bukan izin jalur, tiket TN resmi domestik Rp10rb per hari libur mungkin Rp15rb asing Rp150rb per kunjungan lawan per hari konflik angka basi 5rb 50rb gratis jangan pakai, perahu resmi sekitar 90 menit tarif jadwal konflik charter speedboat indikatif Rp1,2-1,8jt PP sharing Rp150-250rb cermin Rp20rb tak andal jadwal Bunaken jangan transfer Des-Feb gelombang besar, elevasi 655 lawan 764 lawan 800-an Signase 412-420m waktu konflik vulkanik dormant lawan aktif, tanpa 360 resmi panorama bukan video embed operator belum terverifikasi tanpa timestamp."},
     {name:"Pulau Siladen",type:"siladen",desc:"TN Bunaken portal resmi tanpa jam penutupan Siladen jam sekunder 24 jam lawan 07.00-17.00 WITA konflik kendala perahu siang: tiket domestik Rp10rb per hari libur antisipasi Rp15rb asing Rp150rb per kunjungan lawan per hari menginap resor konflik angka basi 5rb 50rb pin, feri Calaca sekitar 14.00 pulang besok pagi tanpa transfer sunset charter 20-45 menit Rp300rb-1,2jt PP panduan Tiwoho 30+20 menit Kuda Laut pendaratan pantai, perahu publik Natal 25 dan Minggu 27 Des belum terverifikasi laporan Bunaken dicampur konfirmasi H-1, BMKG gelombang 1,25-2,5m hujan banjir pesisir 25-28 Des operator bisa batal, snorkeling reef SW drop-off Nov 2026, Manado Tua jalur tutup bukan Siladen COVID 2020 bukan kini, tanpa 360 terbaru 360 lama 8-9 tahun UNSRAT 2023 tanpa tautan film Vivid Labs 2025 Siladen 39.32 Coral Eye rebrand 15 Des 2026."},
     {name:"Pulau Mantehage",type:"mantehage",desc:"Pulau terbesar terdata TN Bunaken Wori Minahasa Utara desa Buhias Bango Tangkasi Tinongko mangrove luas dive Tanjung Kopi: tiket TN WNI Rp10rb hari biasa Rp15rb libur pelajar Rp5-7,5rb WNA Rp150rb satuan kunjungan hari tahun konflik loket tiga titik Mainland Gate 07.30-17.00 WITA tanpa loket Mantehage aktivitas diving Rp25rb e-tiket wajib denda belum resmi, perahu resmi sekitar 90 menit Manado Tiwoho 1 jam Tinongko publik pola Bunaken bukan Mantehage charter pagi harga konflik kebanyakan kutipan Bunaken, jalur mangrove video resmi 2021 1.200m tiga rute menara 30m shelter toilet 20 spesies kolam burung kondisi Des belum pasti panjang fasilitas Jadesta kontradiksi homestay listing tak lengkap, Nataru 36 objek tutup Bunaken tak disebut contoh bukan bukti Basarnas siaga Des basah tutup cuaca mungkin Manado Tua jalur tutup beda, tanpa 360 resmi video resmi 2021 2023 bukan terbaru."},
     {name:"Pulau Nain",type:"nain",desc:"Pasir Timbul Bungin Nain gosong pasang surut wisata rumput laut desa TN Bunaken tanpa jam resmi tetap jendela surut klaim pagi puncak 11.00-14.00 tabel Des belum terverifikasi luas desa konflik: tiket domestik Rp10rb hari libur Rp15rb asing Rp150rb per kunjungan lawan per hari konflik basi 5rb scuba 25rb, perahu resmi 120 menit operator 60 konflik publik Nain tak terverifikasi open trip 3 pulau Travel Buddies Rp350rb Megamas Des 2026 disabled live bukan tutup lawan Tiket 26 Des BoatRia Rp250rb Marina Sab-Min private Rp1,85jt maks 8 di luar masuk lokal Bunaken Rp1,2-2jt, urutan Nain pagi lawan sore ikut surut, tanpa tutup Nain Bunaken Des ditemukan daftar 36 Nataru tak lengkap Basarnas harap aktivitas cuaca berawan Natal laporan, tanpa 360 resmi Insta360 loan bukan tur video BoatRia Jun 2026 Nain 0.30."},
     {name:"Kota Manado & Boulevard",type:"manadocity",desc:"Strip waterfront publik Jl Pierre/Piere Tendean B on B 4,1-4,3km reklamasi gratis 24/7 bukan gerbang tiket Boulevard II Sindulang ikan bakar kopi Jembatan Soekarno 1.127m Megamas Marina Megamall MTC Mantos 10.00-22.00 God Bless Pasir Putih Sario: Christmas Market Pasir Putih 20 Nov selesai malam 22 Dec 2026 angka konflik MBW Malalayang festival beda sampai 25 Dec Bahu bukan Pierre, Megamall kebakaran May 2026 buka 16 Sep 10-22 Megamall 2 soft opening 17 Dec bertahap sebagian tenant grand sebelum Lebaran 2027, jam mall Natal Tahun Baru persis belum pasti bank tutup beda, tanpa tutup jalan Nataru parkir towing trotoar drainase pengerjaan seksi tak rata Minggu tutup klaim lama basi, arcade bukan tiket Boulevard, tanpa 360 resmi proyek UNSRAT 2016 31 lokasi Street View tanggal belum pasti video malam 14 Dec 2026 tanpa chapter."},
     {name:"Patung Yesus Memberkati",type:"yesusmemberkati",desc:"CitraLand Winangun Satu Malalayang patung sekitar 30m penopang total 50m resmikan 2 Nov 2007 sudut 20-35 derajat konflik material baja serat: Indonesia.travel listing setiap hari 24 jam gratis parkir mungkin tapi estate perumahan TravelClub Dec 2026 review Oct 2026 gerbang khusus warga bagian terbatas bukan taman bebas penuh siang checkpoint viewpoint izin telepon CitraLand 0431-827888 trip khusus, anggaran Rp0 jangan tiket 10-20rb lift kaca 25rb tak koroborasi nama sama Buntu Burake Sibea-bea Gollu Potto Waterpark beda, Jalan Salib 14 stasi 200 tangga Plaza Getsemani nonwarga belum pasti, tanpa tutup Natal ditemukan libur 24-27 Dec kerumun keamanan risiko, tanpa tur 360 YouTube resmi paper UNSRAT 2016 Sibea-bea 360 bukan Manado embed 429 belum verifikasi."},
     {name:"Klenteng Ban Hin Kiong",type:"banhinkiong",desc:"Tridharma Konghucu Tao Buddha tertua Manado Jl DI Panjaitan No70 signage Kampung Cina didirikan 1819 Kong Tek Su tahun konflik bakar 14 Mar 1970 kini 3 lantai Mazu Buddha Konghucu Laozi Guanyin meriam VOC dua lawan tiga 1778 konflik: jam listing Maps unclaimed 06.00-18.00 WITA ibadah 08.00-17.00 lunar 1/15 sampai 20.00 tengah pagi, gratis tanpa tiket donasi sukarela Evendo 30-50rb estimasi tur bukan gerbang, tanpa tutup Natal Tahun Baru ditemukan Maps 25-26 buka listing telepon 0431-851657 konfirmasi, etika sopan suara pelan tanya foto jemaat altar jangan sentuh ambang sepatu juru kunci, Imlek Cap Go Meh Toa Peh Kong ramai Dec bukan puncak, tanpa virtual resmi 360 lama 2018 unofficial Maps pengguna video PISOK 2024 Kelas Teologi 2025 timestamp caveat usia meriam."},
     {name:"Gunung Klabat",type:"klabat",desc:"Stratovolkano dormant 1.968m GVP lawan 1.995m panduan danau kawah 170x250m tanpa erupsi terverifikasi gain 1.700m bukan pemula: akses Dec 2026 belum resmi terkonfirmasi bukan terbukti tutup panduan komersial 7 Dec buka tak daftar tutup Kemenhut 1 Sep tapi api kaki Desa Klabat Airmadidi 19 Sep-Oct 2026 651 lawan 1.149,20ha satelit tanpa notice pasca api tutup fatal Aug 2025 buka resmi tak ditemukan, konfirmasi Polsek Airmadidi pos SPAMU relawan Dinas Minut sebelum pergi, tiket gratis Rp5rb registrasi Rp10-30rb pemandu Rp200-500rb total Rp300rb-1jt jam 24 klaim Bobobox naik basah Dec 6-10 jam pos air konflik sampah manifest cek turun, Dec hujan licin shower 25-27, tanpa 360 resmi UNSRAT Klabat kuis VR 2022 tanpa tautan drone FPV Jun 2026 hike Sep 2026 tanpa chapter publish bukan film pasca api."},
     {name:"Gunung Lokon",type:"lokon",desc:"TUTUP hiking Dec 2026 virtual saja: MAGMA Level II Waspada 24 Dec 1.580m asap putih 25-150m 13 gempa dangkal eksklusi 1,5km Kawah Tompaluan freatik gas lahar VONA Orange 16 Dec tanpa abu bukan level darat, Pemkot Tomohon tutup batasi Lokon Empung Mahawu 30 Aug 2026 api vulkanik buka diumumkan tanpa pengumuman sampai 25 Dec panduan 15 Dec tutup api CA Oct lebih100 lawan300ha inspeksi militer bukan buka, tanpa tiket sah estimasi Rp10-30rb lama konflik gratis donasi izin tak perlu CA BKSDA bukan wisata riset edukasi Pelangi kebun beda, trailhead Kakaskasen Kinilow historis jangan pakai tur komersial bukan izin Expedia ganti Tampusu, tanpa 360 resmi drone2022 judul flat Pano2VR2021 BKSDA URL tak ada CCTV18Dec channel tak verifikasi video AI23Dec chapter2.53-4.43 film tak tahu bukan bukti buka."},
     {name:"Gunung Mahawu",type:"mahawu",desc:"Hiking tutup belum terkonfirmasi buka virtual saja Dec 2026: MAGMA Level I Normal 23 Dec digest indeks jangan lama kawah aktif fumarol bukan izin hiking, Pemkot Tomohon tutup batasi Lokon Empung Mahawu 30 Aug 2026 karhutla hutan lindung BKSDA PVMBG poster dilarang keras buka diumumkan tanpa pengumuman sampai 25 Dec AllTrails CLOSED Sep update Oct, akses historis 7km Tomohon tangga 160-200 kawah 180x140 danau sulfur elevasi 1.299-1.331 waktu rute konflik AllTrails 13km, tiket pra tutup Rp5-35rb parkir portal open daily stale Bukit Doa lereng pisah Rp20-25rb, tanpa 360 resmi Pig360 true360 aerial nonresmi 1 Jan 2026 tanpa chapter pra tutup Panji Sep upload pasca tutup film tak tahu bukan bukti buka."},
     {name:"Kota Tomohon",type:"tomohon",desc:"Kota bunga rute usulan riset bukan resmi tanpa 360 resmi baru 2025-2026: Tinoor Alfa Omega Gereja Sion jam konflik 24 lawan 08-18 lawan 09-15, Pasar Beriman buka ramai 24 Dec 2026 bantah klaim tutup 24-26 lapak 25-26 belum pasti bunga pagi daging opsional larangan 2023 nominal 2025, Kakaskasen Pelangi Rp10-15rb 08-20 sumber AI, Bukit Doa Rp20-25rb 09-17, KaiSanti Rp35rb termasuk minum 08.30-20, Linow anggaran Rp40rb rencana 11-20 konflik, hiking Lokon Empung Mahawu tutup 30 Aug 2026 Level II eksklusi 1,5km tanpa buka 25 Dec lihat jauh, TIFF 7-12 Aug 2026 Collaboration of Spirit VIP Rp200rb gratis jalan sekunder float 33-36 konflik target 400rb hasil 325rb, stream resmi 5.01.13 lompat 3.30 float bukan 360, krisan Dec Rp15-30-65rb tersibuk 23-25, anggaran hari berbayar Rp100-115rb sintesis."},
     {name:"Pagoda Ekayana",type:"ekayana",desc:"Kakaskasen Tomohon Utara pagoda kompleks Vihara Buddhayana Ekayana ibadah Buddha Tiga Ajaran 18 Lohan view Lokon tanpa situs listing diklaim jam tiket tutup 360 resmi: dua Maps duplikat belum klaim tanpa jam telepon nama jalan Dua Tiga konflik, jam 10-19 agregator 24jam lama tutup18.30 anekdot pegang siang pagi sore awal Minggu27Dec ibadah pagi tenang, gratis buku tamu donasi lawan tetap Rp10rb anggaran tunai 25rb itu KaiSanti parkir belum pasti, lepas sepatu topi dalam tanpa foto makan dalam jangan duduki patung sopan, 360 foto pengguna May2025 walkthrough21Dec2026 6.42 bukan resmi tingkat9 lawan8 akses kursi roda listing konflik telepon lama konflik."},
     {name:"Desa Woloan",type:"woloan",desc:"Tomohon Barat desa kerja industri rumah panggung Minahasa knock-down Jalan Tatow Woloan1Utara bukan gerbang tunggal tanpa 360 resmi: jalan desa display tanpa fee spesifik izin masuk mungkin fee kecil siang hari kerja, showroom Maps harian08-17 buka Sab26Dec Natal siang belum bukti, Amphitheater tiket20 lawan5+parkir lawan gratis2023 tanya lokasi Maps Sen-Jum08-17.30 akhir pekan tutup acara Minggu pernah, jeda kerja MinSen tradisi2019, KaiSanti35rb pisah, StreetView tanggal tak tampil walkthrough31Dec2024 interior sejarah1948-2000 Shorts jalan NovDec2026 tipe ekspor kayu konflik tur swasta bukan tiket."},
     {name:"Danau Linow",type:"linow",desc:"Lahendong Tomohon Selatan danau berubah warna belerang cahaya deck kafe: anggaran Rp40rb orang parkir tunai 30rb retribusi 10rb Kombi Aug 2025 live Traveloka Jun 2025 harga 25-30rb lama sebagian resmi Dec belum terbit, buka klaster 11.00 WITA tutup kafe 18 gerbang 19 Grand Linow 20 outlier 08 24jam jangan pegang libur bisa berubah, tanpa notice tutup Dec promo BNI potong 25rb min150rb 1-31 Dec bukan tiket jam Natal belum terbukti, jangan berenang belerang asam jauhi vent perahu ekstra tukar teh kopi, tanpa 360 resmi tautan generik 404 vlog nonresmi 8.47-10.18 Instagram danaulinowresort tanpa YouTube resmi."},
     {name:"Danau Tondano",type:"tondano",desc:"Minahasa danau besar berpenghuni bukan satu gerbang tiket tanpa 360 resmi: View Point dan Peleloan SISPARNAS gratis 24 jam titik itu saja live, Sumaru Endo Remboken buka lagi 23 Jan 2026 08-17 tarif Dec belum terbit gratis hanya 23-25 Jan harga 4-5rb basi, Astound Hill tiket 10 lawan 20-30rb jam konflik telepon 08114301954, Benteng Moraya gratis parkir 3-5rb kafe 10-22 Traveloka, perahu 50-150rb jam negosiasi parkir 5-10rb panduan, tanpa notice tutup Natal privat bisa tutup patroli Nataru, hujan 26-27 Dec weather.com bukan BMKG, Festival dibuka 18 Nov 2025 tanggal Sep Oct konflik, video Dec flat 360 nama drone chapter dokumenter 1.58 12.48 luas elevasi bervariasi."},
     {name:"Bukit Kasih",type:"bukitkasih",desc:"Kanonang Kawangkoan Barat Minahasa lima rumah ibadah satu bukit toleransi aset Pemprov Sulut tanpa kontak resmi 360: tiket terbaik Rp5rb orang parkir motor10 mobil15 besar30rb Perda 1/2024 jurnal Nov2025 review Oct2026 2 mobil 25rb panduan 2026 Rp15rb konflik kontingensi ekstra pijat40rb25mnt foto10-25rb vendor, rencana 08-17 WITA Maps 08-18 belum diklaim Minggu02 meragukan staf tutup17-18, tanpa notice tutup Natal Maps25Dec jam normal bukan jaminan, revitalisasi tahap2 tangga railing toilet rusak laporan jalan akses sempit aspal rencana2026, walkthrough Sep2026 31.01 bukan360 tangga salib tahun konflik."}
]},
 cirebon:{name:"Cirebon \u00b7 Gunung Jati",pin:"Cirebon",area:"Rute Wali 9 \u00b7 Astana Gunung Sembung \u00b7 Sang Cipta Rasa",x:-18.5,z:5,modes:["ziarah"],
   grad:"linear-gradient(135deg,#0a6b3c,#12b76a)",
   main:{name:"Sunan Gunung Jati",type:"gunungjati",desc:"Rute 9 (ujung barat): Astana Gunung Sembung \u2014 bukit kembar, sembilan gapura Lawang Sanga menanjak selatan ke utara di teras bata merah berhias piring porselen Tiongkok, cungkup di puncak."},
   subs:[{name:"Masjid Agung Sang Cipta Rasa",type:"sangciptarasa",desc:"Satelit kota: masjid bata merah berdinding pola belah ketupat, atap tumpang piramida tanpa menara dan tanpa kubah, sembilan pintu rendah."}]},
 demak:{name:"Demak \u00b7 Kalijaga",pin:"Demak",area:"Rute Wali 6 \u00b7 Kadilangu \u00b7 Masjid Agung Demak",x:-1.5,z:4.2,modes:["ziarah"],
   grad:"linear-gradient(135deg,#0a6b3c,#f59e0b)",
   main:{name:"Sunan Kalijaga",type:"kalijaga",desc:"Rute 6: makam Kadilangu \u2014 cungkup ber-mustaka bersayap dan masjid kecil beratap tumpang, di dataran tambak bekas selat Demak."},
   subs:[{name:"Masjid Agung Demak",type:"demakmosque",desc:"Satelit ikonik: atap sirap piramida tiga tingkat raksasa tanpa kubah, serambi terbuka lebar bertiang saka guru, mustaka di puncak, alun-alun dan beringin kembar di depan."}]},
 kudus:{name:"Kudus \u00b7 Muria",pin:"Kudus",area:"Rute Wali 7\u20138 \u00b7 Menara Kudus \u00b7 Colo, Gunung Muria",x:1.8,z:3.4,modes:["ziarah"],
   grad:"linear-gradient(135deg,#92400e,#12b76a)",
   main:{name:"Sunan Kudus",type:"kudustower",desc:"Rute 7: Menara Kudus \u2014 menara bata merah gaya Majapahit \u00b118\u201320 m, piring porselen biru-putih tertanam di bata, paviliun kayu dan bedug di puncak; makam ber-kelambu putih di belakang masjid."},
   subs:[{name:"Sunan Muria",type:"muria",desc:"Rute 8: makam di bahu Gunung Muria di atas Colo (bukan puncak) \u2014 tangga panjang berkelok \u00b1430 anak tangga, cungkup dan masjid beratap sirap dua tingkat, kabut di kerucut hijau belakangnya."}]},
 tuban:{name:"Tuban \u00b7 Bonang",pin:"Tuban",area:"Rute Wali 5 \u00b7 Astana Bonang \u00b7 Masjid Agung Tuban",x:6.2,z:3.6,modes:["ziarah"],
   grad:"linear-gradient(135deg,#0a6b3c,#0e7c8c)",
   main:{name:"Sunan Bonang",type:"sunanbonang",desc:"Rute 5: Astana Bonang \u2014 tiga halaman berdinding selatan ke utara, cungkup joglo ber-kelambu putih, gapura paduraksa berhias piring porselen Tiongkok, pendopo dan Sumur Qur'an."},
   subs:[{name:"Masjid Agung Tuban",type:"tubanmosque",desc:"Satelit masa kini di tepi alun-alun: kubah modern warna-warni biru-emas dan menara kembar \u2014 penanda Tuban hari ini, sengaja sekunder dari cungkup Bonang."}]},
 lamongan:{name:"Lamongan \u00b7 Drajat",pin:"Lamongan",area:"Rute Wali 4 \u00b7 Paciran, pesisir utara",x:9,z:3.8,modes:["ziarah"],
   grad:"linear-gradient(135deg,#0e7c8c,#12b76a)",
   main:{name:"Sunan Drajat",type:"drajat",desc:"Rute 4: makam berteras menanjak di bukit pesisir Paciran \u2014 tujuh anak teras dalam tiga tingkat utama, teras atas bata seperti candi mini, gapura Kori Agung dan reruntuhan Supit Urang, Laut Jawa di belakang."},
   subs:[{name:"Museum Sunan Drajat",type:"museum",desc:"Gedung museum di timur cungkup: gamelan peninggalan Sunan Drajat dan papan Catur Piwulang."}]},
 gresik:{name:"Gresik \u00b7 Malik Ibrahim & Giri",pin:"Gresik",area:"Rute Wali 2\u20133 \u00b7 kota Gresik \u00b7 bukit Giri",x:11.8,z:4.2,modes:["ziarah"],
   grad:"linear-gradient(135deg,#0a6b3c,#84cc16)",
   main:{name:"Maulana Malik Ibrahim",type:"malikibrahim",desc:"Rute 2: cungkup persegi bertiang kayu, atap genting dua tingkat berujung melengkung ke atas, gapura paduraksa putih, dan nisan marmer putih gaya Gujarat/Cambay berprofil lunas kapal \u2014 penanda uniknya, di antara kamboja."},
   subs:[{name:"Sunan Giri",type:"sunangiri",desc:"Rute 3: kompleks puncak bukit kapur tiga teras \u2014 gapura candi bentar berkepala naga kembar, cungkup gebyok ukir beratap sirap tiga tingkat ber-mustaka, pintu kecil untuk membungkuk masuk."}]},
 surabaya:{name:"Surabaya \u00b7 Ampel",pin:"Surabaya",area:"Rute Wali 1 \u00b7 Ampel, delta Surabaya",x:13.8,z:4.6,modes:["ziarah"],
   grad:"linear-gradient(135deg,#065f46,#f59e0b)",
   main:{name:"Sunan Ampel",type:"ampelmasjid",desc:"Rute 1 (awal timur): Masjid Ampel beratap tajug tiga tingkat bertiang putih tinggi, menara putih seperti mercusuar, lima gapura berurutan, makam sederhana tanpa kubah ber-kain hijau di halaman berdinding, kampung Arab\u2013Tionghoa rapat di sekeliling."},subs:[]},
 bangkalan:{name:"Bangkalan",area:"Madura, Jawa Timur",x:16.2,z:2.8,modes:["ziarah"],
   grad:"linear-gradient(135deg,#0a6b3c,#db2777)",
   main:{name:"Syaikhona Kholil",type:"tomb",desc:"Makam Syaikhona Kholil Bangkalan, guru para kiai Nusantara."},subs:[]},
 jombang:{name:"Jombang",area:"Jawa Timur",x:9.5,z:10.5,modes:["ziarah"],
   grad:"linear-gradient(135deg,#0a6b3c,#f59e0b)",
   main:{name:"Gus Dur Tebuireng",type:"tomb",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."},
   subs:[]},
 bantenz:{name:"Banten",pin:"Banten Ziarah",area:"Kesultanan Banten",x:-34,z:3,modes:["ziarah"],
   grad:"linear-gradient(135deg,#0a6b3c,#0e7c8c)",
   main:{name:"Sultan Hasanuddin",type:"tomb",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."},
   subs:[
     {name:"Sultan Ageng Tirtayasa",type:"tomb",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."},
     {name:"Syekh Nawawi al-Bantani",type:"tomb",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."}]},
 pamijahan:{name:"Pamijahan & Jabar",pin:"Pamijahan",area:"Tasikmalaya \u00b7 Karawang \u00b7 Garut",x:-23,z:12.5,modes:["ziarah"],
   grad:"linear-gradient(135deg,#065f46,#84cc16)",
   main:{name:"Syekh Abdul Muhyi Pamijahan",type:"tomb",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."},
   subs:[
     {name:"Syekh Quro Karawang",type:"tomb",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."},
     {name:"Godog Garut",type:"tomb",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."}]},
 jatengz:{name:"Jawa Tengah",pin:"Jateng Ziarah",area:"Klaten \u00b7 Grobogan \u00b7 Pati \u00b7 Pekalongan",x:-6,z:4,modes:["ziarah"],
   grad:"linear-gradient(135deg,#0a6b3c,#db2777)",
   main:{name:"Sunan Bayat",type:"tomb",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."},
   subs:[
     {name:"Ki Ageng Selo",type:"tomb",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."},
     {name:"Syekh Jangkung",type:"tomb",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."},
     {name:"Habib Luthfi Pekalongan",type:"tomb",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."}]},
 jogjaz:{name:"Jogja Imogiri",pin:"Imogiri",area:"Imogiri \u00b7 Kotagede, Yogyakarta",x:-4,z:14.5,modes:["ziarah"],
   grad:"linear-gradient(135deg,#92400e,#12b76a)",
   main:{name:"Makam Raja Imogiri",type:"tomb",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."},
   subs:[
     {name:"Kotagede Panembahan Senopati",type:"tomb",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."},
     {name:"Makam Diponegoro",type:"tomb",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."}]},
 pasuruan:{name:"Pasuruan",area:"Pasuruan \u00b7 Jombang-Kediri \u00b7 Trowulan",x:12.5,z:12,modes:["ziarah"],
   grad:"linear-gradient(135deg,#0a6b3c,#7c3aed)",
   main:{name:"KH Abdul Hamid Pasuruan",type:"tomb",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."},
   subs:[
     {name:"Sirkuit Jombang\u2013Kediri",type:"tomb",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."},
     {name:"Troloyo Trowulan",type:"tomb",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."}]},
 madura:{name:"Madura",area:"Sumenep \u00b7 Pamekasan",x:18.5,z:3.5,modes:["ziarah"],
   grad:"linear-gradient(135deg,#0a6b3c,#f59e0b)",
   main:{name:"Asta Tinggi Sumenep",type:"tomb",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."},
   subs:[
     {name:"Batu Ampar Pamekasan",type:"tomb",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."}]},
 pesantren:{name:"Pesantren Religi",pin:"Pesantren",area:"Kediri \u00b7 Pasuruan \u00b7 Jombang \u00b7 Tuban \u00b7 Ponorogo",x:4,z:8.5,modes:["ziarah"],
   grad:"linear-gradient(135deg,#065f46,#f59e0b)",
   main:{name:"Pesantren Lirboyo",type:"tomb",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."},
   subs:[
     {name:"Pesantren Sidogiri",type:"tomb",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."},
     {name:"Pesantren Tebuireng",type:"tomb",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."},
     {name:"Pesantren Langitan",type:"tomb",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."},
     {name:"Pondok Modern Gontor",type:"tomb",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."},
     {name:"Pesantren Ploso",type:"tomb",soon:1,desc:"Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip."}]}
};
var ORDER=Object.keys(REGIONS);
function regionCount(id){return 1+REGIONS[id].subs.length;}
function modeRegions(mode){return ORDER.filter(function(id){return mode==="all"||REGIONS[id].modes.indexOf(mode)>=0;});}

/* Paket referensi dari biro wisata yang sudah berjalan — harga mulai/rentang, bukan harga final Simba */
var PACKAGES=[
 {mode:"open",region:"jogja",title:"Open Trip Jogja 3D2N",days:"3H2M",price:975000,priceLabel:"Rp 975rb – 1,64jt",itin:"Keraton · Taman Sari · Prambanan · Malioboro · Borobudur · Merapi · Tebing Breksi"},
 {mode:"open",region:"dieng",title:"Open Trip Dieng 3D2N",days:"3H2M",price:790000,priceLabel:"mulai Rp 790rb",itin:"Sunrise Sikunir · Telaga Warna · Candi Arjuna · Kawah Sikidang"},
 {mode:"open",region:"dieng",title:"Magelang–Dieng 3D2N",days:"3H2M",price:995000,priceLabel:"Rp 995rb",itin:"Silancur · Nepal van Java · Telaga Menjer · Sikunir"},
 {mode:"open",region:"bromo",title:"Bromo–Tumpak Sewu 4D3N",days:"4H3M",price:1175000,priceLabel:"mulai Rp 1,175jt",itin:"Sunrise Bromo naik jeep · Penanjakan · Pasir Berbisik · Savana · Tumpak Sewu · petik apel Malang"},
 {mode:"open",region:"karimunjawa",title:"Karimunjawa 3D2N / 4D3N",days:"3H2M–4H3M",price:1450000,priceLabel:"Rp 1,45jt (start Jepara) · 4H3M Rp 2,185jt (start Jabodetabek)",itin:"Kapal Express Bahari · snorkeling · dokumentasi drone · penangkaran hiu"},
 {mode:"open",region:"bali",title:"Open Trip Bali 5D4N",days:"5H4M",price:2185000,priceLabel:"Rp 2,185jt · grup 3H2M Rp 1,2–1,5jt",itin:"Tanah Lot · GWK · Melasti · Uluwatu · Pandawa · Jimbaran · Ulun Danu"},
 {mode:"open",region:"bandung",title:"Kawah Putih Ciwidey Sunrise",days:"1 hari",price:395000,priceLabel:"Rp 395rb",itin:"Sunrise Kawah Putih Ciwidey, berangkat dini hari"},
 {mode:"open",region:"malang",title:"Malang–Batu–Bromo 3D2N",days:"3H2M",price:1950000,priceLabel:"Rp 1,95–3,3jt",itin:"Santerra · Jatim Park 2 · sunrise Bromo · Museum Angkut · petik apel"},
 {mode:"open",region:"bajo",title:"Open Trip Labuan Bajo 3D2N",days:"3H2M",price:4350000,priceLabel:"Rp 4,35jt (low season)",itin:"Pulau Padar · Komodo · Pink Beach · snorkeling Kanawa"},
 {mode:"open",region:"rajaampat",title:"Open Trip Raja Ampat 3D2N",days:"3H2M",price:5100000,priceLabel:"mulai Rp 5,1jt",itin:"Pianemo · Telaga Bintang · Waigeo · Waisai"},
 {mode:"private",region:"jogja",title:"Private Trip Jogja 3D2N",days:"3H2M",price:910000,priceLabel:"mulai Rp 910rb/orang",itin:"Borobudur · Prambanan · Tebing Breksi · destinasi bebas custom"},
 {mode:"private",region:"bandung",title:"Private Trip Bandung Sehari",days:"1 hari",price:600000,priceLabel:"Rp 600rb/orang",itin:"Pilih rute: Lembang · Ciwidey · Pangalengan · Braga heritage"},
 {mode:"private",region:"bali",title:"Private Trip Bali 3D2N",days:"3H2M",price:1500000,priceLabel:"Rp 1,5–3,05jt",itin:"Pandawa · Uluwatu · Jimbaran · Ulun Danu · Tanah Lot, rute fleksibel"},
 {mode:"private",region:"malang",title:"Private Malang–Bromo 2D1N",days:"2H1M",price:1090000,priceLabel:"Rp 1,09–1,92jt",itin:"Jatim Park / Museum Angkut · petik apel · jeep sunrise Bromo"},
 {mode:"private",region:"bajo",title:"Private Boat Labuan Bajo",days:"custom",price:4350000,priceLabel:"charter phinisi/speedboat, harga menyesuaikan",itin:"Padar · Komodo · Pink Beach · Kanawa, kapal khusus grupmu"},
 {mode:"private",region:"rajaampat",title:"Private Boat Raja Ampat",days:"custom",price:5100000,priceLabel:"charter kapal, harga menyesuaikan",itin:"Pianemo · Telaga Bintang · Waigeo · Waisai"},
 {mode:"ziarah",region:"surabaya",title:"Ziarah Wali 5 Jatim",days:"1 malam",price:300000,priceLabel:"Rp 300rb (min. 10 orang)",itin:"KH Hamid Pasuruan · Sunan Bonang · Sunan Drajat · Sunan Gresik · Sunan Giri · Sunan Ampel"},
 {mode:"ziarah",region:"bangkalan",title:"Wali 5 Elite + Syaikhona Kholil",days:"2H2M",price:650000,priceLabel:"Rp 650rb",itin:"Wali 5 Jatim + Syaikhona Kholil Bangkalan · hotel · makan 6x"},
 {mode:"ziarah",region:"gresik",title:"Ziarah Wali 9 Lengkap",days:"4H3M",price:1450000,priceLabel:"mulai Rp 1,45jt",itin:"Gunung Jati · Kalijaga · Kudus · Muria · Drajat · Bonang · Giri · Gresik · Ampel, didampingi tour leader & ustadz"},
 {mode:"ziarah",region:"kudus",title:"Ziarah Wali Jawa Tengah",days:"custom",price:450000,priceLabel:"harga menyesuaikan rombongan",itin:"Sunan Muria · Sunan Kudus · Sunan Kalijaga · Masjid Raya Sheikh Zayed Solo · Malioboro"}
];
var AGENTS=[
 {name:"Rina",city:"Jakarta Selatan",km:"2,4 km",quota:"18/25 kursi",color:"#ff5a3c"},
 {name:"Budi",city:"Bekasi",km:"6,1 km",quota:"11/20 kursi",color:"#0e7c8c"},
 {name:"Sari",city:"Surabaya",km:"3,0 km",quota:"21/25 kursi",color:"#f59e0b"},
 {name:"Andi",city:"Yogyakarta",km:"1,8 km",quota:"9/20 kursi",color:"#7c3aed"},
 {name:"Maya",city:"Semarang",km:"4,2 km",quota:"15/25 kursi",color:"#059669"}
];
var MENUS=[
 {id:"open",label:"Open Trip"},{id:"private",label:"Private Trip"},{id:"ziarah",label:"Ziarah"},
 {id:"destinations",label:"Destinasi"},{id:"agents",label:"Agen"}
];
var state={menu:"open",mode:"open",expanded:null,at:null,booking:null,people:2};

/* ==== SIMBA FRONT 3D v2 BEGIN ==== */
/* Front v2 (2026-12-23). Everything between BEGIN and END is the front page 3D (scene, islands, regions,
   avatar, camera travel, pins). Tours, data, panels and the render loop sit outside and are untouched.
   v2 adds: plan data fixes applied at runtime, merged meshes (fewer draw calls), chibi traveller avatar,
   and the Jogja sample: real regency outline, all 47 places pinned, detailed landmarks with 3 detail levels. */
var SF={version:"8.105.0-central50-skillset",stats:{}};
/* --- plan decisions 3-6: data fixes, applied here so the data block outside stays byte-identical --- */
(function sfDataPatch(){
  var SOON="Virtual tour segera hadir \u2014 antrean riset & pembangunan Simba Trip.";
  function eachSub(fn){Object.keys(REGIONS).forEach(function(id){REGIONS[id].subs.forEach(function(s){fn(s,id);});});}
  eachSub(function(s){
    if(s.name==="Krakatau"){s.name="Krakatau (virtual saja)";}
    if(s.name==="Makam Diponegoro"){s.name="Museum Sasana Wiratama (Tegalrejo)";s.type="museum";}
    if(s.name==="Habib Luthfi Pekalongan"){s.name="Kanzus Sholawat Pekalongan";}
  });
  var ADD={jogja:[["Candi Kalasan","temple"],["Candi Sari","temple"],["HeHa Ocean View","viewpoint"]],
    tegal:[["Museum Batik Pekalongan","museum"],["Pantai Ujungnegoro","beach"]],
    semarang:[["Masjid Agung Jawa Tengah","demakmosque"],["Museum Kereta Api Ambarawa","museum"],["Rawa Pening","lake"]],
    surabayavac:[["Monumen Kapal Selam","monkasel"],["Jembatan Suramadu","suramadu"],
      ["Api Tak Kunjung Padam","apitakpadam"],["Sunan Ampel","ampelmasjid"],
      ["Kenjeran Kwan Im","kenjeran"],["Patung Sura-Baya","sbyicon"],
      ["Jembatan Merah","jembatanmerah"],["Masjid Al-Akbar","alakbar"],
      ["Karapan Sapi","karapansapi"],["Mercusuar Sembilangan","sembilangan"],
      ["Masjid Agung Sumenep","sumenepmosque"],["Pantai Lombang","lombang"],
      ["Pantai Camplong","camplong"],["Sunan Giri","sunangiri"]],
    lamonganvac:[["Sunan Drajat & Sendang Duwur","drajat"],["Tugu Bandeng Lele","bandenglele"],
      ["Masjid Agung Tuban","tubanmosque"],["Sunan Bonang","sunanbonang"],
      ["Klenteng Kwan Sing Bio","kwansingbio"]],
    jakarta:[["Katedral Jakarta","katedral"],["Museum Gajah","museumgajah"],
      ["Bundaran HI","bundaranhi"],["GBK Senayan","gbk"],
      ["Glodok Vihara Dharma Bhakti","glodok"],["Sunda Kelapa","sundakelapa"],
      ["Jakarta International Stadium","jis"],["Pelabuhan Tanjung Priok","tanjungpriok"],
      ["Ragunan","ragunan"],["Setu Babakan","setubabakan"],
      ["Tebet Eco Park","tebet"],["Blok M & MRT","blokm"],
      ["Velodrome Rawamangun","velodrome"],["Halim Perdanakusuma","halim"],
      ["Pulau Bidadari","pulaubidadari"],["Pulau Pramuka","pulaupramuka"],
      ["Pantjoran PIK","pantjoran"]],
    pasuruan:[["Makam Setono Gedong","tomb"]],
    solo:[["Masjid Raya Sheikh Zayed","zayed"],["Pasar Gede","pasargede"],
      ["Kampung Batik Laweyan","laweyan"],["Taman Balekambang","tamanbalekambang"],
      ["Kebun Teh Kemuning","kemuning"],["Air Terjun Jumog","jumog"],
      ["Candi Prambanan","prambanan"],["Rawa Jombor","rawajombor"]]};
  Object.keys(ADD).forEach(function(id){var r=REGIONS[id];if(!r)return;
    ADD[id].forEach(function(a){function nz(x){return String(x).toLowerCase().replace(/[^a-z0-9]/g,"");}var n=nz(a[0]);if(nz(r.main.name)===n||r.subs.some(function(s){var k=nz(s.name);return k===n||(k.length>=6&&n.indexOf(k)===0)||(n.length>=6&&k.indexOf(n)===0);}))return;r.subs.push({name:a[0],type:a[1],soon:1,desc:SOON});});});
  REGIONS.solo.subs.forEach(function(s){if(s.name==="Pasar Gede"){delete s.soon;s.desc="Pasar Gede Hardjonagoro Jl. Jend. Urip Sumoharjo Sudiroprajan Jebres Solo, pasar tradisional ikonik Balong pecinan seberang Balai Kota dekat Klenteng Tien Kok Sie dan Kali Pepe: masuk gratis Rp0 bayar kuliner-belanja-parkir, pedagang dari sekitar 05.00 kuliner tradisional terbaik 07.00-10.00 sayur-buah tutup 15.00-17.00 tenant lantai 2 gedung barat s.d. 21.00-22.00, dua gedung 2 lantai terbelah Jl. Urip Sumoharjo gedung timur induk sembako-sayur-bumbu-jamu-jajanan-daging-ikan gedung barat buah di bawah kopi-dimsum-modern di atas, Tugu Jam gerbang utama, Es Dawet Telasih Bu Dermi sejak 1930-an sekitar Rp10-14rb panduan, lenjongan brambang asem sekitar Rp5rb, Tahok Pak Citro, Nasi Liwet Bu Sri, Timlo Sastro sejak 1952 sisi timur, los daging sapi-babi-ikan laut-ayam satu-satunya pasar tradisional Solo ber-los babi khusus, Kopi Podjok utara + taman baru diinspeksi 15 Des 2026, Uma Yum Cha dimsum sekitar Rp3rb/pc dan TFP French Press lantai 2 barat, parkir Gedung Ketandan motor Rp2rb mobil Rp3rb per jam tarif 2022-2023 konfirmasi papan 2026, arsitek Belanda Ir. Herman Thomas Karsten era Pakubuwono X kontraktor N.V. Braat dan Hollandsche Beton dibuka Jan 1930 tanggal 12 lawan 13 berselisih atap bertingkat ventilasi alami rangka besi-jati, Des 2026 Nataru kuliner 3.500 ke 6.200 porsi/hari lorong sempit padat jaga barang bawa tunai QRIS di tenant modern, rencana kelola BUMD bukan mal sewa tidak naik, tur 360 resmi belum ada pakai walkthrough YouTube.";}});
  REGIONS.solo.subs.forEach(function(s){if(s.name==="Kampung Batik Laweyan"){delete s.soon;s.desc="Kampung Batik Laweyan Solo kampung hidup \u00b124 ha di selatan Jl. Dr. Rajiman, batas selatan Sungai Kabanaran/Jenes: masuk gratis tanpa gerbang, bayar workshop-parkir-belanja-kuliner, galeri sekitar 08.00-20.00 produksi rumahan sering selesai 16.00 datang pagi-siang, Peta Wisata resmi 124 titik (56 showroom batik, 30 makan, 10 penginapan, 21 toko, 4 publik, 3 sekolah; 8 di antaranya katalog online) TIC Jl. Sidoluhur 75, layanan Workshop cap-canting Tur Sejarah Spot Foto tarif-jadwal resmi belum diterbitkan tanya WA +62 851-9135-2525, kursus panduan 30x30 Rp30-75rb 50x50 Rp50-100rb/orang panduan lain mulai Rp60rb bukan tarif resmi, parkir berselisih motor Rp5rb mobil Rp10rb lawan Rp2rb/Rp5rb, spine Sidoluhur-Tiga Negeri-Nitik tembok tinggi regol gang senggol, Titik Nol, Gang Mural, ndalem saudagar, Bunker Setono, Makam Dowo >3 m, Langgar Merdeka, Masjid Laweyan 1546 tertua di Solo, gerbang Makam Ki Ageng Henis, eks Bandar Kabanaran, Tugu Nitik, ledre-apem-wedangan, Villa Tria 1902 Roemahkoe Solia Zigna, alamat beredar Rajiman 521 Nitik 5 Sidoluhur 75/6 pakai TIC, tur 360 resmi belum ditemukan.";}});
  REGIONS.solo.subs.forEach(function(s){if(s.name==="Candi Sukuh"){delete s.soon;s.desc="Candi Sukuh Dukuh Sukuh Berjo Ngargoyoso Karanganyar lereng barat Lawu ±36 km/1-1,5 jam dari Solo jalan menanjak berliku, kompleks andesit kemerahan ±5.500 m2 linear barat-timur 3 teras punden berundak makin suci ke timur: gapura paduraksa kronogram 1437 kini bukan pintu masuk, relief lingga-yoni ambang, gapura bentar dwarapala 1456, panel Sudamala ruwatan Durga 1439, Garudeya 1441 kura-kura amerta, pewara arca tanpa kepala, candi induk piramida terpancung tapak 15x15 m tinggi 8,7 vs ±12 m berselisih tangga curam puncak sesaji lingga 1,82 m kini Museum Nasional; pembangun tidak diketahui era Ratu Suhita 1437-1456 hipotesis istana vs pertapa lokal, ketinggian 910 vs 1.186 mdpl berselisih; tiket-jam konflik daftar lokal Rp15.000 jam 07.00-15.00 lawan 07.30-17.00 dan asing Rp50.000 kunjungan 11 Des 2026, Sisparnas live tanpa harga/jam, anggaran aman datang sebelum 15.00 bawa kain konfirmasi loket; fasilitas parkir mushola pendopo suvenir, Grebeg Sukuh, tur 360 resmi belum ditemukan.";}});
  REGIONS.solo.subs.forEach(function(s){if(s.name==="Candi Cetho"){delete s.soon;s.desc="Candi Cetho Dusun Ceto Gumeng Jenawi Karanganyar lereng barat/barat laut Lawu 1,5-2 jam dari Solo jalan menanjak tikungan tajam, kompleks Hindu akhir Majapahit \u00b11451-1470 punden berundak 190x30 m \u00b11.496 mdpl masih aktif ibadah kain poleng wajib: sumbu barat rendah ke timur suci 14 teras semula 13 teridentifikasi 9 dipugar nomor teras berselisih, arca penjaga candi bentar rekonstruksi 1970-an, petilasan Krincingwesi, prasasti 1475 ruwatan, lantai kura-kura Garuda Surya Majapahit, relief Sudamala, pendapa luar-dalam berpasangan, Bima Kalacakra Ganesha, Sabdapalon Nayagenggong tradisi, Kuntobimo Brawijaya V, puncak kubus patirtan kadang terkunci, cabang Puri Taman Saraswati 2004 Sendang Pundi Sari dan Candi Kethek hutan pinus; tiket-jam laporan Des 2026 \u00b1Rp15.000 domestik Rp30.000 asing jam 07.30/08.00-16.30/17.00 berselisih konfirmasi loket, pendakian Lawu via Cetho terpisah \u00b1Rp25.000 kuota 500/hari, tur 360 resmi belum ditemukan.";}});
    REGIONS.solo.subs.forEach(function(s){if(s.name==="Grojogan Sewu"){delete s.soon;s.desc="Grojogan Sewu Tawangmangu Karanganyar Jl Raya Tawangmangu Beji lereng barat Lawu ±37-40 km timur Solo, air terjun ±81 m kawasan wisata hutan 20 ha halaman resmi (60,30 ha taman wisata alam materi lama): dua pintu loop bukan satu jalur, Loket 1 atas parkir besar 550 anak tangga turun hutan pinus-monyet-warung ke jembatan kayu Kretek Pegat mitos pasangan legenda, dasar sungai dilarang mandi di bawah falls, kolam anak-dewasa, flying fox-tubing status belum terverifikasi, keluar 700 anak tangga naik tangga berbeda total loop ±1.250 tandu tarif cek petugas; Loket 2 bawah sisi River Hill/Tengklik lebih landat dekat jalan sempit bus tidak masuk shuttle gratis dilaporkan jadwal belum terverifikasi bukan bebas tangga terverifikasi; tiket domestik Rp27.000 hari biasa Rp29.500 akhir pekan/libur asing Rp125.000 jam 08.00-16.00 WIB Minggu 16.30 belum terverifikasi, halaman resmi indeks live 502 25 Des 2026 sejalan Solopos Mei 2026 PNBP PP 36/2024; keadaan 2026 sepi <100/hari hari biasa ±500 akhir pekan pedagang ±70 dari 141 kontrak PT Duta Indonesia Jaya s.d. 2029 konservasi RKPPA, tur 360 resmi terkini belum ditemukan.";}});
  REGIONS.solo.subs.forEach(function(s){if(s.name==="Kebun Teh Kemuning"){delete s.soon;s.desc="Kemuning Sky Hills Kebun Teh Kemuning Ngargoyoso Karanganyar Jl Karangpandan-Ngargoyoso Sumbersari sekitar 38-45 km timur Solo lereng Lawu antara Sukuh-Cetho dekat Jumog dibuka 1 Jan 2023 The Lawu Group PT Rumpun Sari Kemuning Disparpora, estate teh Belanda 1925 437 ha 800-1.540 mdpl lawan klaim 1.200 ha: tiket Des 2026 kawasan Rp10.000 jembatan kaca +Rp30.000 terusan Rp40.000 online sekitar Rp9.050/Rp37.774 Sky View +Rp30.000 perosotan pelangi kereta kebun Rp20.000 masing-masing parkir motor Rp3.000 mobil Rp5.000 jam 08.00/09.00-18.30/19.00 anak gratis bawah 7 lawan 10 berselisih harga indeks bukan checkout live konfirmasi loket; kafe rumah kaca bawah pintu jembatan, rak sepatu tanpa alas kaki fotografer berbayar tutup hujan, jembatan panjang 120-125 m operator lawan 65 m lama tinggi teknis 10-38 m lawan klaim 60 m batas operasional sekitar 150, Bukit Teletubbies kostum tip, Sky View jembatan gantung maks 3 menara pandang kereta gantung mini perawatan Sep 2026 status belum terkonfirmasi ayunan langit sepeda gantung 2 unit, spot foto kincir flamingo bingkai sabit tangan, senja city light, jeep ATV paralayang terpisah Ngargoyoso Fest 11-13 Des 2026, cable car Dubai Bukit Mitis batal Jul 2026 Mitis Skyline terpisah Tawangmangu sejak 20 Mar 2026, tur 360 resmi belum ditemukan.";}});
  REGIONS.solo.subs.forEach(function(s){if(s.name==="Air Terjun Jumog"){delete s.soon;s.desc="Air Terjun Jumog Taman Batu Tiban Jl Jumog Gandu Berjo Ngargoyoso Karanganyar lereng Lawu ±500 m barat Candi Sukuh dibuka 7 Agu 2004 BUMDes Berjo, jangan tertukar Jumog Putri Gondosuli Tawangmangu swasta: dari Solo ±37-45 km/1-2 jam rentang, tiket Rp20.000 domestik Rp50.000 asing kata direktur BUMDes Okt 2026 konfirmasi loket angka lama Rp15.000 basi, jam berselisih 08.00-16.00 akhir pekan 17.00-17.30 cek @air_terjun_jumog parkir perkiraan motor Rp2.000 mobil Rp5.000; parkir terpisah loket turun 116 anak tangga ±400 m tidak bebas tangga licin basah hujan lebat bisa tutup, kolam anak area bermain, sungai dangkal tikar warung sate kelinci harga cek warung, jembatan lengkung kayu spot foto utama, dasar Pengantin ±30 m tiga cabang Klueng-Kusumajati-Jubleg, gazebo panggung aula mushola toilet suvenir fasilitas resmi posisi skematik, tubing swasta Rp25.000 ±800 m 20 menit Jul 2026 start Masjid Jumog finish bawah jembatan cek operator, Minggu ±5.800 pengunjung hari biasa sepi Padusan jelang Ramadan, combo Sukuh Madirda Kemuning Cetho, tur 360 resmi belum ditemukan.";}});
  REGIONS.solo.subs.forEach(function(s){if(s.name==="Umbul Ponggok"){delete s.soon;s.desc="Umbul Ponggok Jl Delanggu-Polanharjo Jeblogan Ponggok Polanharjo Klaten 57474 BUMDes Tirta Mandiri sekitar 40-60 menit dari Solo via Delanggu, kolam mata air alami jernih ikan air tawar bebas dasar pasir-batu, luas berselisih 50x25 m 1.250 m2 lawan kolam +-3.000 m2 kawasan +-5.580 m2 kedalaman sepakat 1,5-2,6 m tepian +-1 m: tiket resmi hari biasa Rp10.000 akhir pekan-libur Rp15.000, jam resmi Klaten 08.00-16.00 tiap hari lawan sekunder akhir pekan 07.00-17.00 cek @umbul_ponggok, QRIS dilaporkan Des 2026 bawa tunai, sewa pelampung Rp10rb masker Rp15rb fin Rp10rb lawan Rp15rb long fins Rp60rb/3 jam satu laporan pakan ikan-toilet Rp2rb, properti foto tenggelam berputar per periode C70 onthel Vespa meja makan meja laptop TV tenda ayunan jangan janjikan yang spesifik, foto bawah air +-Rp60-100rb properti Rp90-160rb sekunder, underwater walker Rp150rb 15-20 menit briefing, diving Rp250rb durasi berselisih 60 lawan 15-20 menit, warung gazebo mushola bilas, pagi sebelum 09.00 paling jernih, tur 360 resmi belum ditemukan kajian akademik 2023 saja.";}});
  REGIONS.solo.subs.forEach(function(s){if(s.name==="Candi Plaosan"){delete s.soon;s.desc="Candi Plaosan Jl Candi Plaosan Dukuh Plaosan Bugisan Prambanan Klaten 57454 kompleks Buddha abad ke-9 prasasti 825-850 M (pejabat kini abad 8-pertengahan 9) koridor Solo-Yogyakarta 1-2,7 km dari Prambanan, KRL turun Brambanan + ojek 1,5-2,5 km jarak Solo belum terverifikasi: Lor utara candi kembar menghadap barat dwarapala mandapa relief gender tafsir Bodhisattwa alas kosong, Kidul selatan sepi runtuh mandapa dasar, terpisah jalan kampung, tiket resmi Klaten Rp5.000 jam 07.30-16.30 Jumat 08.00-16.00 parkir motor Rp3rb mobil Rp5rb lawan laporan 2026 Rp10rb dewasa Rp2rb anak Rp50rb asing sampai 17.00 cek loket 0272-328055, gerbang tap parkir toilet jalur kayu Tahap I 21 Jan 2026, perwara Deret II No.19 23 Okt 2025 + 5 Djarum 9 Sep 2026, bukan UNESCO tiket Prambanan terpisah, siluet sawah sunrise-sunset Merapi pagi cerah, virtual 360 Jogja360 2021 17 spot.";}});
  REGIONS.solo.subs.forEach(function(s){if(s.name==="Candi Sewu"){delete s.soon;s.desc="Candi Sewu Bugisan Prambanan Klaten kompleks Buddha Mahayana abad ke-8 Manjusrigrha prasasti Kelurak 782 M dan Manjusrigrha 792 M, 800 m utara Prambanan Hindu dalam Taman Wisata Candi Prambanan jalan Yogyakarta-Solo, UNESCO Prambanan Temple Compounds, dari Solo KRL turun Brambanan sekitar 1 jam tarif datar Rp8rb panduan terkini + jalan/ojek 1,3-2 km: mandala 185x165 m satu sumber 185x252, 249 bangunan 1 utama salib 20 sudut 29 m 30 m + 8 apit tersisa 3 vs 5 berselisih + 240 perwara deret 28/44/80/88, empat gerbang Dwarapala 2,3 m gerbang utama timur tiba nyata selatan via Lumbung Bubrah, alas teratai kosong Manjusri perunggu 4 m hilang Waisak tahunan, restorasi dipercepat 2026 batu asli titik tertentu 10-30%, satu tiket Prambanan domestik Rp50rb hari biasa Rp65rb akhir pekan anak Rp25/35rb terverifikasi operator 25 Des 2026 asing Rp400/250rb indeks jam 06.30-17.00 area s.d. 17.30 berselisih Senin Sewu buka Prambanan utama tutup, Tayo Ride Rp25rb sepeda Rp25rb/20 menit, 360 operator khusus Sewu belum ditemukan Street View 2015.";}});
  delete REGIONS.purwokerto.main.soon;REGIONS.purwokerto.main.desc="Pancuran Pitu/Tujuh lereng selatan Slamet Kalipagu Ketenger Baturaden Banyumas 14 km dari Purwokerto 640 mdpl hutan pinus-damar: parkir atas loket gapura, turun 200+ tangga 10-15 menit licin, teras warung mendoan, tujuh pancuran belerang tebing rendah sumber 70-90C mandi 35-55C maks 10-15 menit bilas, petilasan Mbah Atas Angin legenda pitulungan, pijat lulur mulai Rp10rb, Tsuyura Pitu Onsen renovasi 2024 gerbang kayu lampion merah kolam komunal pisah gender privat Rp150rb/5 orang kafe sakura yukata, Tebing Selirang emas, Gua Selirang, Sarabadak ditutup longsor, gerbang Rp20/25rb Pitu/onsen publik Rp15rb bertumpuk berselisih cek loket buka 08.00-16.00 WIB, 360 resmi belum ditemukan.";
  REGIONS.purwokerto.subs.forEach(function(s){if(s.name==="Gunung Slamet"){delete s.soon;s.desc="Gunung Slamet 3.428 mdpl MAGMA tertinggi Jawa Tengah Banyumas Purbalingga Pemalang Tegal Brebes, Level II Waspada 24 Des 2026 dilarang <2 km kawah puncak: Purwokerto Menara Teratai, Lokawisata Baturraden promo Des 2026 Rp14/17,5rb s.d. 31 Des normal Rp20/25rb, Taman Botani harga berselisih, Pancuran Pitu, Curug Jenggala, Kebun Raya 143,5 ha, Telaga Sunyi tutup air keruh, BC Baturraden Lestari 613 m bundel Rp50rb min tim 3 kuota 20-30 status jalur cek basecamp, Pos1 Percit 1085 Pos2 Sintok Pos3 Bongkrek Pos4 Katik air utama Pos5 Kantong Semar Pos6 Kuda-kuda Pos7 Simbar Angin Pos8 Cantigi Plawangan 3092 Batas Aman 3115 berhenti, puncak virtual saja, Bambangan Pos9 3182 pembanding, 360 resmi tidak ditemukan.";}});
  REGIONS.purwokerto.subs.forEach(function(s){if(s.name==="Curug Jenggala"){delete s.soon;s.desc="Curug Jenggala Kalipagu Ketenger Baturraden Banyumas lereng selatan Slamet 14-15 km dari Purwokerto, dulu Tempuhan diganti 2016: HTM Rp15.000/orang 1 tiket 5 curug Jenggala Mertelu Bengang Pengantin Rambat, laporan tunggal libur besar Rp17.000, buka 07.30-16.30 WIB terbaru lawan tutup 16.00 Tribun cek @curug_jenggala, parkir motor Rp3.000, trek batu 800-900 m sawah-kebun pipa PLTA Ketenger 15-45 menit, hutan curam licin, Gapura 150 m, Sendang Candrakirana folklor 1030, dek hati ganda DAM, Love Deck tiga aliran Banjaran+Mertelu tinggi 20-30 m berselisih, tangga turun tidak bebas tangga, Jembatan Cinta dilarang berenang, cabang Pengantin kembar 50 m satu laporan trek 1-1,2 km 30-90 menit, Mertelu 40 menit loket, Bengang lebar, Rambat berundak, urutan cabang belum terverifikasi, 360 resmi belum ditemukan.";}});
  REGIONS.purwokerto.subs.forEach(function(s){if(s.name==="Telaga Sunyi"){delete s.soon;s.desc="Telaga Sunyi Limpakuwus Sumbang Banyumas 53183 kawasan Baturraden timur Lokawisata \u00b116 km Purwokerto, kolam alami kecil jernih dingin hutan pinus-damar bukan danau besar bukan gerbang Lokawisata: tiket Rp15.000 jam 08.00-16.00 WIB terverifikasi portal Baturraden 25 Des 2026 jam lama berselisih tunai kecil parkir terpisah angka berselisih, setapak hutan aliran samping 5 lawan 15 menit bukan kursi roda, jembatan pagar kuning-hitam handrail diperbaiki pascabanjir, kolam toska dangkal 0,5-1 m dalam dilaporkan +-5-6 m berselisih, air terjun mini musiman, gua lumut 6-7 m, snorkeling-freediving hanya pemandu +-Rp200rb historis konfirmasi ulang, gazebo warung mendoan toilet ganti musala pelampung cek loket, folklor bukan sejarah, Hutan Pinus +-1 km Lokawisata 3-4 km tiket sendiri, banjir 24 Jan 2026 buka lagi Jun 2026 kejernihan +-80% tutup saat keruh-debit naik cek status hari-H kontak berselisih, lifeguard belum terverifikasi, 360 resmi tidak ditemukan.";}});
  REGIONS.purwokerto.subs.forEach(function(s){if(s.name==="Curug Cipendok"){delete s.soon;s.desc="Curug Cipendok Karangtengah Cilongok Banyumas lereng Slamet \u00b125 km barat Purwokerto 45-60 menit, air terjun \u00b192 m sebagian sumber 93 m: jalan Losari \u00b18 km tanjakan berkelok kebun seledri-tomat-cabai warung mendoan susu segar BBPTU, gerbang Wana Wisata loket tiket mulai \u00b1Rp10rb akhir pekan-libur Rp12.500-15.000 parkir terpisah jam aman 08.00-16.00 WIB harga-jam-pembayaran berselisih konfirmasi pengelola tunai kecil, parkir warung toilet musala gazebo area bermain pos info, jalan hutan \u00b1500 m 15-20 menit tangga batu licin, menara pandang status belum terverifikasi, lutung elang jawa jangan beri makan 99 kupu-kupu riset 2009-2010, Pos 2 pandangan jauh, turunan licin, panggok platform kayu semprotan foto tanpa masuk aliran, kolam dasar arus kuat kedalaman belum terverifikasi tepi saja, legenda pendok Raden Ranusentika dibuka 1987 lawan 1986, hilir Kali Pangkon banjir 24 Jan 2026 tutup sementara buka kembali belum terkonfirmasi eksplisit, Telaga Pucung camping outbound operasi belum terverifikasi, musim hujan debit dramatis berisiko kering Apr-Okt lebih aman pagi 08.00-11.00, 360 resmi tidak ditemukan.";}});
REGIONS.purwokerto.subs.forEach(function(s){if(s.name==="Alun-alun Purwokerto & Pendopo Si Panji"){delete s.soon;s.desc="Alun-alun Purwokerto & Pendopo Si Panji Jl. Jenderal Sudirman pusat -7.424489 109.230113: lapangan publik gratis 24 jam ramai sore-malam, utara Jl. Kabupaten Pendopo kompleks Pemkab, barat Jl. Masjid Masjid Agung Baitussalam terbesar Banyumas, selatan Rita SuperMall, timur Jl. Pengadilan BNI, tulisan PURWOKERTO air mancur menari LED jadwal show belum terverifikasi, rumput kini boleh diinjak tutup berkala perawatan jadwal persis belum terverifikasi, loop pejalan bangku area bermain kuliner mulai \u00b1Rp5rb perkiraan, beringin lapuk dekat videotron diganti 18 Des 2026 beringin sungsang \u00b135 tahun \u00b16 m dari Basarnas Sokaraja, ada sebelum 1937 dulu terbelah jalan disatukan 2009 beringin kembar hilang tahun renovasi perkiraan, parkir zona C motor Rp1rb mobil Rp2rb bus Rp5rb Perda 1/2024 lapangan bisa lebih tinggi sisi selatan larangan parkir, acara salat Id upacara Kirab Pusaka wayang, Pendopo Si Panji Jl. Kabupaten No.1 Sokanegara joglo 36 pilar atap tajug kuncungan timur diboyong 1937 tradisi hindari Serayu duplikat Banyumas lama, cagar budaya Kepbup 430/128/2019 tahun berdiri 1582/1706/\u00b11743/pasca-1775 berselisih, tanpa tiket jam kunjungan publik interior izin Pemkab/Setda, 360 resmi tidak ditemukan.";}});
  REGIONS.purwokerto.subs.forEach(function(s){if(s.name==="Benteng Van der Wijck"){delete s.soon;s.desc="Benteng Van der Wijck Jl Secata Sidayutengah Sidayu Gombong Kebumen 54416 (panduan lama Sapta Marga 100), oktagon bata merah 2 lantai luas disebut satu-satunya benteng segi delapan Indonesia, cagar budaya nasional CB.1022 SK 184/M/2017: tiket resmi Pemkab Kebumen terverifikasi live 25 Des 2026 Rp25.000 harian 08.00-16.00 WIB tanpa rincian inklusi, panduan lain tutup 17.00 kereta atap-kolam termasuk lawan kereta atap terpisah \u00b1Rp5rb/15 menit cek loket, parkir panduan motor Rp3rb mobil Rp5rb. Dari Purwokerto \u00b156 km \u00b11 jam satu sumber 2026 lain s.d. 2 jam, kereta ke Gombong + lokal \u00b12 km jadwal KAI belum terverifikasi. Parkir \u00b1250 m kereta antar, hotel bekas barak kiri Kampung Kuliner-kolam-wahana-dinosaurus kanan, halaman palem meriam tank patung prajurit, gerbang penanda 1818 lawan versi 1839-1843 dan 1844-1848 Fort Cochius nama Van der Wijck 4 kandidat riset Leiden direncanakan, lingkar luar dinding 1,4 m tinggi 9,67+cerobong 3,33 m luas 7.168 m2 hitungan lantai tidak pas, halaman tengah 8 dinding lokasi The Raid 2, lantai 1 16+27 ruang 72 jendela 63 pintu pameran foto, tangga lengkung, lantai 2 16+25 ruang 84 jendela 70 pintu, atap bukit-piramida bata cerobong kereta mini \u00b115 menit bila beroperasi, Gedung Diponegoro \u00b11.000, Kerkhof \u00b1400-600 m Roemah Martha Tilaar eks DKT, renovasi awal 2026 revitalisasi museum-pusat budaya didorong Kebumen Travel Mart 27-29 Agu 2026 akses bisa berubah, tur 360 resmi belum ditemukan.";}});
  REGIONS.purwokerto.subs.forEach(function(s){if(s.name==="Menara Pandang Teratai"){delete s.soon;s.desc="Menara Pandang Teratai Jl Bung Karno Kedungwuluh Purwokerto Barat Banyumas (sebagian daftar Timur), dibuka 27 Apr 2022, tinggi 114 m resmi Dolan/provinsi lawan 117 m Wikipedia: tiket naik anggarkan Rp20.000 hari biasa Rp25.000 akhir pekan-libur 09.00-22.00 WIB terbaru, situs resmi masih Rp15.000 tampak basi, diskon 30% Banyumas Panen Diskon Rp14/17,5rb s.d. 31 Des 2026 syarat rombongan minimal 10 lawan umum berselisih cek loket/Dolan, halaman acara To Seoul From Bangkok 19 Des 2026-5 Jan 2027, L1 lobi loket pojok baca pameran patung Soekarno komik Babad Banyumas taman literasi warung musala area dasar dilaporkan gratis, L2 kantor Soekarno Circle bukan wisata biasa, 2 lift petugas kapasitas dilaporkan 20 ke L3-L4, L3 dek indoor ber-AC jembatan kaca 2,5-3 m di 70-80 m lepas alas kaki batas lama +-15 menit, L4 dek terbuka kawat 360 panorama Slamet saat cerah, L5 rooftop tangga saja batas lama +-10 menit Teratai Cafe jam dilaporkan 14.30-22.00/09.00-22.00, mahkota teratai mekar filosofi manusia-alam-Tuhan LED malam, pemilik Pemkab Banyumas pinjaman PEN PT SMI Rp191,92 M paket wisata bukan menara saja, kontraktor/arsitek belum ditemukan, 360 resmi belum ditemukan.";}});
  REGIONS.purwokerto.subs.forEach(function(s){if(s.name==="Goa Jatijajar"){delete s.soon;s.desc="Goa Jatijajar Jl Jatijajar Palamarta Desa Jatijajar Ayah Kebumen 54473, bukan Purwokerto gerbang 55-65 km 1,5-2 jam Gombong 23 km Kebumen 32-33 km, kompleks 5,5 ha Dempok Intan, geosite UNESCO Global Geopark Kebumen Apr 2025: tiket resmi Pemkab Rp15.500-20.500 buka 08.00-17.00 WIB rincian akhir pekan anak parkir PanduanWisata kontak 0819-1774-0690 harga lama basi, wahana kolam labirin bebek ATV cek operator revitalisasi 2026 belum terkonfirmasi, shuttle dinosaurus air sendang, koridor 250 m lebar 15 m tinggi 12-25 m licin lampu berwarna, kanopi fosil Kalipucang, 8 diorama 32 patung Kamandaka urutan adegan belum terverifikasi, lubang cahaya 1802, Sendang Mawar Kantil folklor, Puser Bumi Jombor Intan terbatas izin, keluar satu arah kios, 360 resmi belum ditemukan.";}});
  REGIONS.purwokerto.subs.forEach(function(s){if(s.name==="Pantai Suwuk\u2013Logending"){s.name="Pantai Suwuk";delete s.soon;s.desc="Pantai Suwuk Dusun Suwuk Desa Tambakmulyo/Tambakmulya Puring Kebumen, dari Purwokerto \u00b159 km \u00b11,5-1,75 jam lewat Banyumas-Sumpiuh-Gombong rute cek peta live, Gombong \u00b122 km: Pintu Barat tiket berselisih Rp5-10rb (Pintu Barat 11 Jun 2025 dewasa Rp6.500 anak Rp3.500 parkir motor Rp2rb mobil Rp5rb lawan hari biasa Rp5rb akhir pekan Rp10rb) cek papan tarif, jam berselisih 24 jam lawan 07.30-16.00 lawan warung/kolam \u00b107.00-18.00 datang pagi jangan andalkan senja, parkir masjid Al-Mutaqien, warung seafood pecel peyek undur-undur hari kerja banyak tutup, sabuk teduh cemara udang kelapa pandan, pasir hitam lebar DILARANG BERENANG pantai curam \u00b135 derajat ombak besar arus balik berenang hanya kolam anak, ATV nego Rp25-50rb/jam kuda berpawang Rp10-20rb, Boeing 737-200 bekas 1986 ex TNI AU/Merpati menghadap laut kabin film 3D status belum terverifikasi Rp5rb lawan Rp15rb, kolam anak Rp5rb, muara Telomoyo perahu \u00b15-6 orang Rp10rb/orang laporan lama, tiga bukit Karangbolong, bentangan timur sepi, kebun binatang mini historis, 360 resmi belum ditemukan.";}});
  REGIONS.purwokerto.subs.forEach(function(s){if(s.name==="Pulau Nusakambangan"){delete s.soon;s.desc="Pulau Nusakambangan Cilacap rute dua pantai dari Purwokerto 75-85 km 1-2 jam mobil shuttle Rp55rb 05.00-22.00 +-3 jam berangkat pagi: daratan Teluk Penyu Rp7.500 pengelola lawan Rp8.000 agregator Des 2026 cek loket Benteng Pendem Rp7.500 terpisah, Kampung Laut Segara Anakan modul terpisah, perahu compreng nego Rp25-40rb/orang sepakati jam jemput 10-20 menit pulang 16.00-17.00 hujan gelombang bisa batal, timur cagar alam Karang Pandan Pasir Putih Timur Majeti monyet Karangtengah sepi, trek hutan 1 km 30 menit persimpangan Grojogan Sewu, Benteng Karangbolong Belanda abad 19 tahun 1716/1837 vs 1873 berselisih lorong ke pantai, Kalipat trek 2,5 km gratis tanpa warung, Kali Kencana rute belum terkonfirmasi, barat zona penjara Permisan Batu Besi Kembangkuning dan Goa Ratu izin pemandu konteks berpagar tanpa interior, sehari +-Rp70-80rb tanpa menginap, 360 resmi belum ditemukan.";}});
  REGIONS.purwokerto.subs.forEach(function(s){if(s.name==="Pantai Teluk Penyu"){delete s.soon;s.desc="Pantai Teluk Penyu Kelurahan Cilacap Cilacap Selatan ±2 km pusat kota, dari Purwokerto ±1,5-2 jam mobil jarak berselisih shuttle ±3 jam kereta Kamandaka cek KAI, kompleks dua tiket barat-timur: gerbang THR plaza air mancur suvenir Jl Dayung promenade teduh pasir cokelat gelap plang trekdam perahu nelayan tanker warung seafood pasar ikan Jl Pasir Emas panorama Nusakambangan, Benteng Pendem ujung barat 1861-1879 ±10,5 ha, perahu Pasir Putih/Karang Pandan, sunrise timur sunset barat, Sedekah Laut Festival Nelayan cek kalender: tiket pantai Rp7.500 Benteng Rp7.500 terpisah Mar 2026 blog Rp5/8/10rb basi parkir motor Rp3-5rb mobil Rp5-10rb pantai 07.00-18.00 Benteng 08.00-18.00 batas aset vital 18.00, Des 2026 dilarang berenang tanpa wahana baru Nataru, perahu Rp25-35rb PP nego pulang ±17.00, terowongan Benteng ke Nusakambangan belum terbukti, nama penyu masa lalu tanpa janji melihat penyu, warung digeser dekat PPC 2026 revitalisasi usulan, 360 resmi belum ditemukan.";}});
  REGIONS.purwokerto.subs.forEach(function(s){if(s.name==="Segara Anakan & Kampung Laut"){delete s.soon;s.desc="Segara Anakan & Kampung Laut Cilacap kecamatan berpenghuni \u00b114.000 jiwa 4 desa Ujungalang Ujunggagak Klaces Panikel di tanah timbul laguna antara Jawa-Nusakambangan barat, bukan taman berpagar: tanpa tiket tunggal tanpa jam kawasan, rute perahu Dermaga Sleko compreng 2,5-3 jam ke Klaces, prolog Hutan Payau Tritih Kulon, kanal bakau penjara lihat-saja, sedimentasi BRIN 4.150 ha 1978 ke \u00b1400 ha 2020, Kolak Sekancil arboretum mangrove, Batik Kampung Laut, Goa Masigit Sela ziarah, jembatan apung Klaces-Ujung Alang 47 m 2017 lawan 71 m EPS 2024, Klaces puskesmas satu-satunya, Panikel-Ujung Gagak, Pantai Rancababakan tanpa penjual, Majingklak verifikasi: compreng reguler mulai Rp12rb laporan 2025 carter terpisah indikatif sepakati jemput pulang, pelampung semua, rob cek BMKG, izin foto warga, tur 360 resmi tidak ditemukan.";}});
  REGIONS.purwokerto.subs.forEach(function(s){if(s.name==="Kilang Pertamina Cilacap"){delete s.soon;s.desc="Kilang Pertamina Cilacap RU IV Jl. MT Haryono No. 77 Lomanis objek vital nasional: TANPA tiket/jam tur publik terbit, kunjungan nyata undangan institusi saja (warga Okt 2025, mahasiswa Des 2025, media Sep 2026) briefing Patra Graha/Gedung Diklat, HSSE Demo Room wearpack-sepatu-helm, bus terkawal, control room, paket lama Rp30rb tanpa tanggal basi, aturan kamera/usia/ID belum terverifikasi, KPI 348.000 bpd NCI 7,4 Pertalite-Pertamax-Solar-Pertadex-Avtur-LPG-Paraxylene-Benzene-Base Oil-Asphalt, \u00b1250 ha operasional \u00b160% BBM Jawa 1.492 pekerja lawan estate 526,5 ha, FOC I/II LOC paraxylene LPG/SRU RFCC tank farm utilitas jetty Crude Island, Green Refinery SAF jelantah tahap 3.000/6.000 barel, sejarah Fluor 1976 100.000 bpd rawa Donan, nama KPI vs Patra Niaga pasca-merger konfirmasi, tur 360 resmi tidak ditemukan.";}});
  REGIONS.banten.subs.forEach(function(s){if(s.name==="Banten Lama & Serang"){delete s.soon;s.desc="Banten Lama & Serang dua babak bukan satu gerbang: Kasemen ±10 km utara Serang kota pelabuhan berdinding bekas ibu kota Kesultanan Banten, Vihara Avalokitesvara ±08.00-17.00 gratis donasi, Benteng Speelwijk VOC gratis daftar 24 jam parkir motor Rp5rb mobil Rp10rb terbaik pagi-sore jangan reruntuhan gelap, Pecinan Tinggi, Masjid Agung atap tumpang lima menara oktagonal 24 m tiyamah makam sultan Watu Gilang gratis ibadah-ziarah 24 jam parkir motor Rp2-5rb mobil Rp5-15rb adab masjid aktif, Museum Situs Kepurbakalaan tarif gratis/Rp5rb/Rp20rb dan jam berselisih belum terverifikasi telepon dulu, Museum Negeri Banten Islamic Center sejak Sep 2023 gratis hari kerja ±08.00-15.00 akhir pekan berselisih, Keraton Surosowan dan Kaibon cagar budaya nasional 11 Des 2026 tetapi revitalisasi Surosowan kontrak 13 Nov 2026 49 hari dan Kaibon dilaporkan berpagar Ditutup Sementara 24 Des 2026 sumber tunggal akses belum terkonfirmasi BPK Wilayah VIII, Pengindelan Emas-Putih-Abang penyaring air Danau Tasikardi tiket ±Rp10rb jam berselisih, Masjid Kasunyatan, rute jalan kaki ±3-4 jam Stasiun Karangantu kereta dilaporkan Rp3rb; babak Serang ±10 km selatan alun-alun Masjid Ats-Tsauroh payung Madinah gratis 24 jam, Gedung Juang 45 perpustakaan gratis Sen-Jum 08.00-16.00 tutup akhir pekan, rabeg, bawa tunai kecil sepakati tarif darurat 112, tur 360 resmi belum ditemukan.";}});
  REGIONS.jakarta.subs.forEach(function(s){if(s.name==="Pulau Bidadari"){delete s.soon;s.desc="Pulau Bidadari Kepulauan Seribu Selatan \\u00b16 ha \\u00b115 km dari Jakarta, resort PT Sea Breeze/Ancol paket bukan tiket bebas: Ancol resmi Marina Ancol 08.00 pulang 15.00 promo Rp500.000/orang s.d. 31 Des 2026, agen Rp550.000-600.000 pulang 16.00, klaim speedboat pindah Sunda Kelapa/Baywalk berselisih konfirmasi dermaga H-1, gerbang Gateway to Batavia, restoran Wi-Fi Digital Nomad Island, kolam infinity barat sunset berenang utama snorkeling air keruh tidak direkomendasikan, 43 cottage tematik cottage terapung dan lumba-lumba belum terverifikasi, Pohon Jodoh mitos, Pantai Tiga Warna timur sunrise, watersport Rp300.000/15 menit satuan berselisih, hopping Kelor-Cipir-Onrust Rp650.000, hutan utara loop biawak, Benteng Martello tahun 1805 vs 1850 bukan pasti VOC, Pulau Sakit rumah sakit kusta VOC 1679, menginap 2D1N Rp1.100.000-1.450.000, tanpa denah resmi, 360 resmi Ancol tidak ditemukan klaim Smart City cek.";}});
  REGIONS.jakarta.subs.forEach(function(s){if(s.name==="Pulau Pramuka"){delete s.soon;s.desc="Pulau Pramuka ibu kota kabupaten Kepulauan Seribu \\u00b116 ha padat berpenghuni bukan resort: Dishub Kali Adem Rp54.000 + admin Rp5.000, speedboat Sunda Kelapa Rp205.000-250.000, Marina Ancol belum pasti layanan reguler konfirmasi operator H-1 Baywalk belum terverifikasi, dermaga utama barat Masjid Al Makmuriyah RSUD Plaza Kabupaten Tugu Adipura, gang homestay Rp297.000-636.000/kamar warung ikan bakar, Pantai Sunrise timur pasir karang mangrove boardwalk, penangkaran penyu sisik TN retribusi Rp5.000/7.500 resmi vs Rp15.000+Rp2.000 praktik berselisih, RPTRA Tanjung Elang belum persis, Dermaga TPI nelayan, Pantai Sunset barat, Nusa Keramba keramba apung perahu saja tidak bisa jalan kaki, snorkeling Pulau Air Semak Daun harga rental belum terverifikasi karang memutih, diving Soft Coral, sepeda bentor Rp5.000, tanpa zona renang resmi, tanpa 360 resmi khusus Pramuka.";}});
  REGIONS.bogor.subs.forEach(function(s){if(s.name==="Istana Cipanas"){delete s.soon;s.desc="Istana Cipanas Jl. Raya Cipanas No. 105 Cipanas Cianjur kaki Gede \u00b11.100 mdpl \u00b126 ha, istana presiden tertua asal 1740/pembangunan 1742-1746 berselisih: Istura gratis berpemandu pra-daftar rombongan bukan walk-in, jadwal resmi terakhir Setneg 2022 Sel-Kam 09.00-12.00 daftar online H-2 terkini belum terverifikasi, Gedung Induk 982 m2 publik serambi saja tidak masuk interior virtual saja, paviliun Pandawa dan Gedung Bentol 1954 interior belum terverifikasi, air panas belerang diklaim dua arah berendam belum pasti, Herbalia 300+, museum akhir alur 2017, masjid internal, hutan lindung 2,5 ha kandang \u00b119 kuda grounds akses belum pasti, 360 resmi kosong, TBN pasar terpisah.";}});
  REGIONS.purwokerto.subs.forEach(function(s){if(s.name==="Muara Serayu & Widarapayung"){delete s.soon;s.desc="Muara Serayu & Pantai Widarapayung Cilacap DUA tempat \u00b116 km terpisah bukan satu gerbang: Widarapayung Binangun pantai terkelola tiket Rp7.500/orang parkir motor Rp2-3rb mobil Rp5rb tunai tiga gerbang desa utama Wetan, pantai 24 jam loket \u00b106/07.00-18.00 berselisih lifeguard-kolam-wahana siang saja, klaim \u00b1500 ha pasir gelap landai cemara udang-kelapa, Tugu Payung memorial tsunami 17 Jul 2006 tanda PIW, warung yutuk-mendoan lebar-pecel kecombrang, gazebo pentol camping playground, surf break Balawista pasca-1999 jangan renang jauh, kuda/delman/ATV sepakati harga, kolam anak Rp10.000 bilas Rp5.000, BMKG Des 2026 gelombang 1,25-2,5 m situs klaim 0,9 m aman belum terverifikasi jangan dipakai, tur 360 84 spot 2025 domain mati; Muara Serayu bedahan antara PLTU Karangkandri-Bunton TANPA tiket/jam/lifeguard/fasilitas, Jembatan Penggalang, Winong-Slarang pasiran groin batu, Bunton Adipala, sedimentasi beting berpindah tanpa-pendaratan, mancing Jul-Okt kakap-bekukon-barramundi, bukan pantai renang.";}});
  REGIONS.purwokerto.subs.forEach(function(s){if(s.name==="Benteng Pendem Cilacap"){delete s.soon;s.desc="Benteng Pendem Cilacap Kustbatterij op de Landtong te Tjilatjap di Teluk Penyu Cilacap Selatan, dibangun 1861-1879 digali 1986 dibuka 1987, denah segi lima 6,5 ha dari 10,5 ha sisa tangki Pertamina, masuk gerbang timur: tiket Rp7.500/orang terkonfirmasi pengelola 2026 Teluk Penyu Rp7.500 terpisah parkir agregator Rp2.500/Rp5.000 pemandu tanya gerbang, jam acuan resmi 08.00-18.00 WIB (2021) jam tutup 2026 belum pasti datang pagi, pengelola transisi ke Kodim 2026 usulan cagar budaya nasional Mei 2026, parit 500-519 m, Barak 14 1877 103 m 14 kamar ranjang besi, klinik 1879, penjara 1861 3 blok 9 sel, terowongan 1868 100/113/150 m 4 pintu banjir pasang sepaha-1 m gelap total masuk surut pemandu senter tidak terhubung Nusakambangan, pertahanan 330 m 112 ruang tembak, 11 landasan meriam 6 Samudra 5 selat, gudang amunisi ruang senjata, akomodasi dapur perwira, rusa bebas dinosaurus non-asli Monumen 2 Peluru, bata berlumut tangga rusak sepatu grip, tur 360 resmi tidak ditemukan, jangan campur Benteng Pendem Ambarawa.";}});
  REGIONS.solo.subs.forEach(function(s){if(s.name==="Rawa Jombor"){delete s.soon;s.desc="Rawa/Rowo Jombor waduk Desa Krakitan Bayat Klaten 8 km dari kota Klaten, dari Solo sekitar 1 jam jarak 27 lawan 39 km berselisih, luas 198 ha resmi lawan 178 ha Solopos: masuk gratis 07.00-21.00 WIB resmi terverifikasi live 25 Des 2026 jam lain 09.00-21.00/Rp5rb lama basi, parkir motor Rp2-3rb mobil Rp5rb, hub timur Taman+Plaza Nyi Ageng Rakit amfiteater patung joglo kuliner 17 warung apung pindah 2021, dermaga perahu Rp10rb/orang 30 menit perahu+makan Rp40-50rb Solopos Nov 2026 52 perahu, speedboat Rp80rb/perahu berhenti surut Okt 2026 air 0,4-1 m, keramba tengah, jalan lingkar 5,8-7,5 km berselisih, Bukit Sidoguro-Patrum utara, bendungan senja barat, 360 resmi belum ditemukan.";}});
  REGIONS.solo.subs.forEach(function(s){if(s.name==="Taman Balekambang"){delete s.soon;s.desc="Taman Balekambang Solo Manahan Banjarsari utara Stadion Manahan, taman warisan 1921 Mangkunegara VII untuk Partini-Partinah ditata ulang diresmikan 25 Jul 2024 kawasan 12,8 ha (lama 9,8 ha): masuk selatan loket QRIS Rp5.000 per 25 Des 2026 asing Rp25.000 show Rp15.000 parkir terpisah, mulai awal Jan 2027 dilaporkan Rp10.000 umum show Rp30.000 rencana gratis difabel-anak <10 tanggal 1 vs 2 Jan belum pasti; jam berubah Sel-Min 07.00-18.00 Senin tutup pertengahan 2026 lawan tiap hari 07.00-20.00 Des 2026 event s.d. 21.00 cek @balekambangsolo; Kolam Partini barat dancing fountain patung tengah, Bale Apung asal nama, Bale Tirtayasa, Partinah Bosch hutan kota pohon langka, skywalk 228 m, amphitheatre Ramayana purnama kapasitas berselisih, gedung 324 kursi teleskopik MURI, Bale Piniji atap pinisi, Pangenggar, Bojana JIC Gastronomi timur, mina padi, rusa berpagar outbound playground, parametrik malam, Sumur Bandung Batu Asmara legenda, Palereman kolam retensi, Magical Christmas salju 11.00/15.00/18.30 s.d. 3 Jan 2027, tur 360 resmi belum ditemukan.";}});
  REGIONS.jakarta.subs.forEach(function(s){if(s.name==="Bundaran HI"){delete s.soon;s.desc="Engsel Thamrin-Sudirman, Monumen Selamat Datang 1962 Henk Ngantung-Edhi Sunarso pulau lihat saja, skydeck Halte Astra lantai 2 tap-in dilaporkan Rp3.500 jam 05.00-21.00 lawan 21.30 cek Transjakarta, MRT terminus utara konkors Muara 1-2 target Jun 2027 belum buka, Plaza Indonesia-Grand Hyatt, Grand Indonesia-Kempinski asli 1962, Mandarin Oriental, Pullman-Wisma Nusantara, Imam Bonjol ke Menteng, CFD Minggu 05.30-10.00 sejak Jun 2026 tanpa panggung di HI, ganjil-genap Sen-Jum 06-10 & 16-21, Light Festival 22-31 Des Purple Jakarta 23-30 Des, NYE pusat kota jam tutup belum diumumkan, drone wajib izin.";}});
  REGIONS.jakarta.subs.forEach(function(s){if(s.name==="GBK Senayan"){delete s.soon;s.desc="Kompleks 279,1 ha Jl. Pintu Satu Senayan, Stadion Utama oval 1962 atap temu gelang kapasitas berselisih 77.193 lawan 78.000, ring road dan Hutan Kota gratis jam-panjang berselisih tutup Senin?, track atletik reservasi Rp100.000/jam check-in Pintu Kuning, Indonesia Arena 16.500 Wi-Fi 7, Istora Indonesia Open, Basket Hall tukar gelang konser, Madya 9.170, Akuatik 7.800, tiba MRT Istora Mandiri Pintu 6, mode konser Des 2026 pintu 16.30 show 19.00, tur 360 resmi tidak ditemukan cek gbk.id.";}});
  REGIONS.jakarta.subs.forEach(function(s){if(s.name==="Glodok Vihara Dharma Bhakti"){delete s.soon;s.desc="Pecinan tertua Jakarta segitiga Gang Gloria-Pancoran-Petak Sembilan, kawasan gratis tanpa tiket loop +-3 jam: Gapura Chinatown, Pantjoran Tea House 1928 teh gratis jam kedai berselisih, Soto Afung Rp50rb Kopi Tak Kie 1927 habis sebelum 13.00 Kari Lam 1973, toko herbal Ban Seng 1933, Petak Enam halal ditandai s.d. 21.00, pasar 06.00-15.30, Dharma Bhakti 1650 donasi, Toasebio, Santa Maria de Fatima, Fat Cu Kung Bio biru, Candra Naya jam-kamera cek meja jaga, MRT Fase 2A dibangun belum buka.";}});
  REGIONS.jakarta.subs.forEach(function(s){if(s.name==="Museum Gajah"){delete s.soon;s.desc="Museum Nasional Museum Gajah Jl. Medan Merdeka Barat 12: gajah perunggu 1871, masuk Hall Majapahit B1 zona publik tanpa tiket sejak 2026, tiket dewasa Rp50rb pelajar Rp30rb asing Rp150rb KITAS Rp50rb ImersifA +Rp35rb, Sel-Kam 08.00-18.00 Jum-Min 08.00-20.00 Senin tutup, ARAMSA gratis Rabu kedua 16.00-20.00, Taman Arca Bhairawa ukuran berselisih Prajnaparamita, Sejarah Awal Java Man Des 2025, Pendar-Numismatik lantai 2 Apr 2026 maks 30/30, Misykat-Melawan Tanpa Gentar lantai atas, Paras Nusantara AI 78 lukisan Pirngadie, Dua Wajah topeng Gedung C s.d. 31 Jan 2027, Gedung B skema lama belum tentu 2026, kebakaran 2023 enam ruang menunggu renovasi, Purple stamp rally 22 Des-3 Jan fasad ungu 25-30 Des, foto ponsel tanpa flash kamera pro dilarang, 360 resmi masih pra-2024.";}});
  REGIONS.jakarta.subs.forEach(function(s){if(s.name==="Blok M & MRT"){delete s.soon;s.desc="Blok M Kebayoran Baru tanpa tiket gerbang kawasan: MRT Blok M BCA ke Bundaran HI Rp8rb tarif minimum berselisih, Taman Literasi gratis jam berselisih, Blok M Plaza Bulungan 76 terhubung MRT, terminal TransJakarta Rp3.500 sepanjang 2026, Blok M Hub kuliner UMKM bekas mal Mei 2025 tanggal berselisih 25.000 pengunjung per hari, transformasi Ultimate TOD target 2029, Square buku-rekaman-basement, Pasaraya, Gang Viral tenant cepat berganti, Little Tokyo Melawai, gultik malam Melawai 3, M Bloc Space bekas Peruri masuk umum gratis acara bertiket jam berselisih, Falatehan lebih dewasa, parkir hanya area resmi penertiban Nov 2026.";}});
  REGIONS.jakarta.subs.forEach(function(s){if(s.name==="Pantjoran PIK"){delete s.soon;s.desc="Pantjoran PIK Golf Island Pantai Maju Penjaringan Jakarta Utara, sisi PIK 1 bukan PIK 2 Tangerang: dibuka Nov 2020 Agung Sedayu+Salim dikurasi Amantara, perluasan 2022 pagoda merah 5 lantai tinggi 21m satu sumber belum pasti interior belum terkonfirmasi, masuk kawasan gratis, GBTI dibuka 23 Jan 2026 tiket dewasa Rp50rb pelajar Rp35rb Kam-Jum 12-21 Sab-Min 11-21 POPULARIA s.d. 21 Feb 2027, jam kawasan 07.00-23.00 lawan hari kerja 10.00 cek @pantjoranpik, Gerbang Kemakmuran, taman zodiak 12 patung, jembatan batu, 8 diorama, mural, Wong Fu Kie 1925 Tak Kie 1927 Zangrandi 1930 tenant 80 lawan 100+ lawan 160 halal ditandai grazing Rp25-150rb, jalur lampion terbaik 16.30-17.00, Guan Yin Guan Gong Cai Shen Ye sepeda koin musiman Laughing Buddha, TransJakarta 1A Food Street jalan 250m parkir tarif belum pasti, Dongzhi Fair 18-31 Des dan Pagoda Pyro 31 Des daftar sekunder.";}});
  REGIONS.jakarta.subs.forEach(function(s){if(s.name==="Sunda Kelapa"){delete s.soon;s.desc="Pelabuhan pinisi kerja Penjaringan muara Ciliwung, rute Free Guided Walking Tour Historical Port diluncurkan 9 Mei 2026 gratis daftar @kotatua.jkt dua kali seminggu sesi cek ulang: Gerbang Amsterdam, Gudang Timur VOC, Jembatan Kota Intan, Museum Bahari gudang VOC + Menara Syahbandar 1839 tiket Rp10rb weekday/Rp15rb weekend pelajar Rp5rb asing Rp50rb tutup Senin jam tutup berselisih, Pasar Ikan, Masjid Luar Batang 1739 eksterior, Kampung Tongkol tepi publik, gerbang pelabuhan tarif berselisih Rp2.500 lawan gratis/Rp3.500/Rp5.000 siapkan uang kecil, dermaga pinisi Bugis >1 km tanpa naungan-railing forklift hak jalan naik dek izin kapten, sampan Rp50-100rb tawar, finis Batavia Marina senja akses lantai 5 belum pasti, heritage port Perda DKI 7/2024 menuju Jakarta 500 tahun 2027, belum ada 360 resmi.";}});
  REGIONS.jakarta.subs.forEach(function(s){if(s.name==="Jakarta International Stadium"){delete s.soon;s.desc="Stadion 82.000 kursi tiga tingkat atap buka-tutup Papanggo Tanjung Priok, kandang Persija operator Jakpro: Stadium Tour + Sky View Gelora.id 11 spot 120 menit weekday Rp145rb umum/Rp80rb pelajar weekend Rp320rb/Rp160rb sesi 10.00-18.00 lawan jam tur 10.00-16.00 konfirmasi Admin 0812 9587 8236, VVIP West Lobby-Royal Lounge-lorong-ruang ganti-loker-pemanasan-pers-corporate box-concourse-Sky View lift maks 15 fobia ketinggian dilarang, lapangan 105x68 rumput hibrida, fasad garis harimau Betawi, atap ETFE truss 3.900 ton, Stasiun KRL JIS + JPO BTN 466 m ke Ancol dibuka 22 Jun 2026 KRL 05.30-21.00, Transjakarta 14/14A/14B/12P, konser BIGBANG 16-17 Jan 2027 ENHYPEN 23 Jan 2027, 360 resmi mutakhir belum ada tur 2021 kedaluwarsa, Museum Persija direncanakan belum buka.";}});
  REGIONS.jakarta.subs.forEach(function(s){if(s.name==="Tebet Eco Park"){delete s.soon;s.desc="Taman 7,3 ha Jl. Tebet Barat Raya Jakarta Selatan revitalisasi 2022 bekas Taman Honda-Taman Bibit, 8 zona resmi: TEP Plaza paviliun-amfiteater-UMKM-musala, Thematic Garden pohon leda, Community Lawn bauhinia, Infinity Link Bridge oranye infinity +-6 m dilaporkan +-280 m, sungai naturalisasi 714 m, Wetland Boardwalk pakan ikan dari pengelola, Children Playground swamp buaya raksasa dilaporkan, Community Garden bekas Taman Bibit + paviliun, Forest Buffer pohon tua, Pet Park berpagar pengecualian aturan hewan; masuk gratis terverifikasi live, jam berselisih dua sesi 06-11/13-18 lawan 06.00-22.00 lawan aktivasi 24 jam, JAKI historis wajib kini belum pasti cek @tebetecopark, aturan tanpa rokok sepeda dituntun dilarang lompat jembatan-berenang sungai, Transjakarta 9/9A/9C/7D KRL Cawang parkir terbatas tarif belum pasti, Design of the Year 2023 SIURA, 360 Smart City URL hilang.";}});
  REGIONS.jakarta.subs.forEach(function(s){if(s.name==="Setu Babakan"){delete s.soon;s.desc="Perkampungan Budaya Betawi Srengseng Sawah Jagakarsa 289 ha Perda DKI 3/2005 permukiman-hutan kota-Setu Babakan +-32 ha-Mangga Bolong, masuk tanpa tarif resmi + Museum Betawi gratis Rp0 QR Sel-Jum 09-15 Sab-Min 09-20 Senin tutup dikonfirmasi Okt-Des 2026 parkir belum terverifikasi uang kecil, Zona A 3,2 ha Rumah Kebaya-Wisma-Museum 2017 L1 8 Ikon+Pengantin L2 Rumah Betawi L3 temporer Golok Si Rajut +-4,5 m ondel-ondel, amfiteater kolam melingkar 6 rumah F1-F6 pertunjukan dilaporkan Sabtu 14.00 dua minggu sekali cek @pbbsetubabakan, promenade-keramba-perahu dilaporkan Rp15rb belum terverifikasi, penataan Okt 2026 216 pedagang direlokasi lokbin Zona B 57-63 lapak kerak telor-soto-bir pletok-gabus pucung foto 250 lapak kedaluwarsa, Zona C replika izin terbatas luas berselisih 2,8 lawan 3,2-3,3 ha, 360 resmi belum ada tur 2020-Metaverse 2022 domain lama diklaim dibajak hati-hati.";}});
  REGIONS.jakarta.subs.forEach(function(s){if(s.name==="Halim Perdanakusuma"){delete s.soon;s.desc="Bandara domestik kompak HLP/WIHH Makasar Jakarta Timur berbagi runway 06/24 3.000x45 m dengan TNI AU dan VIP Naratama/VVIP Naratetama, 1.364.341 penumpang 2025, masuk terminal gratis gate perlu tiket sah tur publik umumnya tidak tersedia, +-24 penerbangan pindah ke Soekarno-Hatta sejak 1 Agu 2025 cek e-tiket HLP lawan CGK +-38 km tol 1-2 jam, 20 counter alokasi 2025 bisa basi, gate 8-10 diperluas 2026 keamanan ke gate terjauh +-3 menit, Saphire Lounge harga-lokasi berselisih, 3 belt bagasi, T-Shuttle Stasiun Halim Rp40.000 Whoosh+LRT TransJakarta Rp3.500 Mikrotrans Rp0, tarif parkir-taksi lama basi, 360 resmi tidak ditemukan.";}});
  REGIONS.bogor.subs.forEach(function(s){if(s.name==="Kebun Raya Bogor"){delete s.soon;}if(s.name==="Istana Bogor"){delete s.soon;}if(s.name==="Tugu Kujang"){delete s.soon;s.desc="Obelisk putih sekitar 25 m tapak 26x23 m persimpangan Pajajaran-Otista-Baranangsiang Mei 1982 era Achmad Sobana, ornamen kujang dilaporkan 7 m 800 kg tanggal 4 lawan 14 Mei berselisih, gratis 24 jam tanpa loket foto trotoar aman jangan menyeberang-memanjat, Tepas Lawang Salapan 2016 10 pilar 9 pintu 2 rotunda, Botani Square-IPB-Terminal Baranangsiang-Kebun Raya biaya terpisah, angkot 03 merah rute-tarif verifikasi, status cagar budaya belum: evaluasi Jan 2026 umur 43 belum 50 tahun, jangan tertukar Pancakarsa Sentul emas 14 m Des 2025, 360 resmi tidak ditemukan.";}if(s.name==="Gunung Salak & Curug Nangka"){delete s.soon;s.desc="Sukajadi Tamansari Kab. Bogor di TNGHS lereng Salak sekitar 750 mdpl hutan pinus 20-22 derajat, tiga curug bercabang: koridor sungai 50-100 m ke Curug Nangka sekitar 17-25 m kolam selutut, tangga ke Curug Daun sekitar 2-6 m, trek 1 km pos pantau ke Curug Kawung (Kaung) sekitar 17-25 m. Tiket total dilaporkan Rp30.000-37.000, PNBP WNI Rp10rb weekday Rp15rb weekend sejak 3 Nov 2025 plus operator, MONALISA atau gerbang, jam 07.00-17.00 varian portal, parkir 200 m, jalur pinus 700 m, camping warung gazebo gardu pandang, monyet jangan diberi makan, canyoning operator terpisah, hujan deras keluar sungai peringatan TNGHS 18 Des 2026, 360 resmi tidak ditemukan.";}});
  delete REGIONS.bogor.main.soon;REGIONS.bogor.main.desc="Jl. Kapten Harun Kabir No.724 Cibeureum Cisarua Kab. Bogor: Safari Journey drive-through +-45 menit herbivora feeding lalu karnivora jendela tutup, hub rekreasi Baby Zoo-7 exhibit-8 presentasi, +-24 wahana, Waterpark-Curug Jaksa, shuttle naik Istana Panda 1.800 mdpl Cai Tao-Hu Chun-Rio panda pertama lahir di Indonesia 27 Nov 2025 lihat Rio 10.30-15.00, Safari Trek tanaman obat-Poo Paper, Safari Malam Sabtu saja kereta terbuka Fire Dance 20.00; harga-jam resmi berselisih grafik Safari Siang lawan blog tiket 5 Okt 2026 cek tanggal, gerbang tutup 16.00, 360 resmi terkini tidak ditemukan tur Zoom era Covid saja.";
  REGIONS.bogor.subs.forEach(function(s){if(s.name==="Kebun Teh Gunung Mas"){delete s.soon;s.desc="Agrowisata Gunung Mas PTPN I Regional 2 Jl. Raya Puncak KM 87 Tugu Selatan Cisarua 800-1.200 mdpl, tiga klaster jangan dicampur: inti berbayar, Indjanie Hill di Tea Corner, Rest Area terpisah 7 ha 516 UMKM. Tiket Rp15.500 weekday Rp20.000 weekend usia 3+ tukar sachet teh, wahana-parkir terpisah berselisih, jam berselisih cek hari ini dan satu arah/ganjil-genap. Tea Bridge 260 m kayu 10rb kaca 25rb laporan, Kereta Wisata Papa elevated sejak Mei 2026 tarif belum terverifikasi, Tea Walk 20-35rb, Rainbow Slide 100-120 m, kolam anak 10rb, paintball 95rb, harga wahana daftar lama konfirmasi, paralayang area 13rb bukan tandem, cottage 1,2 jt glamping 600-700rb laporan. Penyegelan KLH 2025 dilaporkan tetapi operasi normal Des 2026, status bisa berubah konfirmasi dulu, denah resmi internal tidak ditemukan.";}});
  REGIONS.bogor.subs.forEach(function(s){if(s.name==="Masjid Atta'awun & Telaga Warna"){delete s.soon;s.desc="Masjid Atta'awun Jl. Raya Puncak KM 90 Tugu Selatan Cisarua: masuk gratis buka 24 jam cukup bayar parkir tarif terkini belum terverifikasi angka lama motor Rp5rb mobil Rp10rb, tangga panjang ke halaman beraspal spot foto kubah jamur putih menara, kolam melingkar depan, titip sandal lalu kolam cuci kaki setinggi mata kaki tradisi Jawa, lantai 1 pria mihrab kaligrafi kaca patri lantai jati ditinggikan 50 cm kapasitas sekitar 700, lantai 2 wanita, kolam koi air terjun mini sisi taman, aliran mata air belakang dikatakan tidak pernah kering, wudu batu air sangat dingin. Awalnya Al-Muttaqien 1987 masjid pekerja teh PT Gunung Mas, dibangun ulang era Gubernur Nuriana rereongan sarumpi, nama berarti tolong-menolong, tanggal 1997-1999 dan ketinggian tesis 1.326,794 mdpl lawan wisata 1.700-2.000 berselisih. Nov 2026 pengelolaan beralih provinsi ke Pemkab Bogor masa transisi. Telaga Warna dan paralayang tetangga dekat Puncak Pass bukan di dalam masjid, 360 resmi tidak ditemukan.";}});
  REGIONS.jakarta.subs.forEach(function(s){if(s.name==="Pelabuhan Tanjung Priok"){delete s.soon;s.desc="Museum Maritim Indonesia di dalam pelabuhan Jl. Raya Pelabuhan No.9 re-opening Sep-19 Des 2026 Rp0 reservasi wajib tiket.maritimemuseum.id boarding pass digital sesudah 19 Des belum diketahui footer Sel-Min lawan fase Jum-Min, Galeri Barat Austronesia-Majapahit-Eropa Galeri Timur Belawan-Tanjung Perak-Sunda Kelapa label berselisih sumber lama, Gudang Rempah VOC anak sentuh-cium, Ruang Nakhoda, Audiovisual Lt.2 Tugi 10.00 dan 14.00, KARGO temporer, 368 keramik karam, Walk Indies De Haven van Tandjoengpriok Rp245rb presale/Rp275rb normal 3,5 jam 2,5 km angkot carteran Stasiun Priok-batterij-dermaga berizin-Havenmeester, Enggano masjid 1958 gereja 1957 Pasar Ular, pelabuhan teraman izin Pelindo/PMLI, 360 resmi belum terbit sedang disiapkan.";}});
  REGIONS.jakarta.subs.forEach(function(s){if(s.name==="Velodrome Rawamangun"){delete s.soon;s.desc="Jakarta International Velodrome Rawamangun Jl. Balap Sepeda No.35 sebagian daftar Jl. Pemuda No.6, UCI Kategori 1 Asian Games 2018: kawasan luar plaza-berm-loop jogging +-1 km-basket dilaporkan gratis jam berselisih 06-22 lawan 06-21 cek @jakartainternationalvelodrome, LRT Velodrome + TransJakarta Koridor 4, fasad membran lampion senja, lahan 5,2 ha lawan +-9,5 ha kompleks, lintasan kayu 250 m x 7 m miring +-40 derajat spruce Siberia lisensi wajib tes dilaporkan Rp250rb keanggotaan harga 2020 jangan dipakai, infield 2.800 m2 futsal-voli-konser Gerbang A-D tribune E infield akun 2023 tribune terhalang lintasan, kapasitas berselisih 2.050+5.000 lawan 3.500/8.500 lawan klaim fest 10.000, Rawamangun Fest 26-27 Des 2026 dilaporkan Rp150-650rb harian Rp220rb tetapi Loket live 24 Des 0 acara verifikasi @rawamangunfest sebelum bayar, AFC Futsal-MPL-SEA V.League harga lampau, COX-Schuermann-ES Global-Wika biaya berselisih, 360 resmi belum ditemukan Google Earth luar + audio Muunie gratis.";}});
  REGIONS.jakarta.subs.forEach(function(s){if(s.name==="Ragunan"){delete s.soon;s.desc="127 ha Pasar Minggu, +-2.270 satwa, Sel-Min 07.00-16.00 Senin libur satwa, dewasa Rp4.000 anak Rp3.000 JakCard/e-ticket per 24 Des 2026 usulan naik Rp10rb belum diputuskan: Pintu Utara TransJakarta WILDZOO, Children Zoo Rp2.500 pelikan feeding 10.30 akuarium, kuda nil, zebra-anoa-kapibara timur, buaya 11.00, singa-harimau-beruang tenggara Danau Jogging Track, Schmutzer Rp6.000/7.500 gorila 10.30 simpanse-owa-siamang, orangutan 10.00, reptil-unggas, Komodo, gajah 10.00, jerapah 11.00, kereta Rp20rb sepeda Rp15rb, Night at Ragunanzoo Sab 18.00-21.00 buggy; gratis 24/25/31 Des & 1 Jan, malam tutup tanggal itu.";}});
  REGIONS.jakarta.subs.forEach(function(s){if(s.name==="Katedral Jakarta"){delete s.soon;s.desc="Katedral Jakarta 1901 berhadapan dengan Istiqlal di Jl. Katedral, gratis donasi sukarela: menara kembar 60 m Turris Davidica dan Menara Gading, Angelus Dei 45 m, Rozeta Rosa Mystica 12 rasul, nave salib Latin 60 m vault 17 m kunjungan di luar Misa, Pieta replika Michelangelo, Gua Maria 1979 batu Lourdes, museum bekas pastoran sejak 2017 jam verifikasi paroki, Misa Natal registrasi bertahap; Terowongan Silaturahmi ke Istiqlal akses terarrange, rute publik zebra cross.";}});
  REGIONS.tegal.subs.forEach(function(s){if(s.name==="Waduk Cacaban"){delete s.soon;s.desc="Waduk Cacaban Desa Penujah Kedungbanteng Kab. Tegal, kawasan wisata \u00b16,6 ha dibuka lagi 26 Okt 2022 di tepi waduk \u00b1790 ha bendungan 1952-1958: parkir-gerbang, playground, Mushola Al-Ikhlas, pujasera 47 kios/52 UMKM ikan air tawar, gardu pandang joglo-bata merah panorama pulau-bukit savana, tangga timur sign 3D panggung terbuka, dermaga apung dilarang berenang, perahu \u00b1Rp15rb 20-30 menit Pulau Gendu-Bukit Teletubbies, jogging track gazebo, mancing nila-gabus wisata hutan, Sedekah Waduk Juli dan Ekraf Fest lampion Desember, camping ground direncanakan 2026 belum terverifikasi buka. Tiket dewasa Rp9-10rb anak Rp8rb harga 2022 Rp4-5rb basi, jam berselisih cek loket, 360 resmi belum ditemukan.";}});
  REGIONS.tegal.subs.forEach(function(s){if(s.name==="Curug Cantel"){delete s.soon;s.desc="Curug Cantel Dukuh Kalipedes Desa Sigedong Bumijawa Kab. Tegal, dekat Guci lereng Slamet tapi bukan di dalam kawasan Guci: air terjun \u00b160 m tersembunyi bukit melengkung, gerbang-parkir luas, tangga loket \u00b1Rp10rb sebagian listing Rp5rb cek loket parkir motor \u00b1Rp3rb mobil \u00b1Rp5-7rb jam \u00b107.30/08.00-17.00 WIB bukan 24 jam, trek punggungan \u00b1300-400 m 15-30 menit, papan peringatan, persimpangan: gardu pandang berpagar foto utuh kering atau turun curam Kali Pedes jembatan bebatuan berlumut kolam dasar dilarang berenang di bawah jatuhan jalur banjir, warung gazebo musala toilet camping izin, canyoning \u00b1Rp375rb satu ulasan wajib booking cek operator, mitos jodoh folklor.";}});
  REGIONS.tegal.subs.forEach(function(s){if(s.name==="Alun-alun Tegal & Masjid Agung"){delete s.soon;s.desc="Alun-Alun Kota Tegal Jl. Pancasila Mangkukusuman Tegal Timur, ruang publik gratis tanpa loket lapangan \u00b14.817 m2 revitalisasi 2021: air mancur menari kering taman lingkaran rumput sintetis, flying deck \u00b12 m rampa timur, lintasan lari 466 m sesi 06.00-09.00 & 15.00-18.00 lawan jarum jam, akses dibatasi 00.00-02.00 perawatan arah hijau-rekreasi-literasi bukan berdagang, parkir terpusat 2026 motor \u00b1Rp2rb mobil Rp3-5rb berselisih cek rambu. Masjid Agung barat 4 menara 2015 atap tumpang kapasitas \u00b14.500 sejarah 1803-1809 vs 1825-1830 berselisih interior izin takmir, Taman Pancasila Garuda Tugu lokomotif D301, koridor Jl. Pancasila ke Stasiun \u00b1500-800 m Gedung SCS 1913 Waterleiding, Balai Kota selatan, 360 resmi tidak ditemukan VR 2023 usang.";}});
  REGIONS.tegal.subs.forEach(function(s){if(s.name==="Monumen Bahari"){delete s.soon;s.desc="Monumen Bahari di dalam Pantai Alam Indah Jl. Sangir No. 7 Mintaragen Tegal Timur Kota Tegal, bangunan kapal perang \u00b110 m diresmikan 20 Des 2008 BKR Laut 30 Sep 1945 bukan kapal asli: di kiri gerbang \u00b120 m, koleksi luar Nomad N-22 tank PT-76 Pintam BRDM meriam 85 mm Mounting Seacat torpedo MK 44 ranjau tanduk buoyancy jangkar lampu navigasi jangan memanjat, interior miniatur KRI berselisih belum terverifikasi, plaza foto pagi-sore, lanjut pantai anjungan dermaga apung jogging mangrove kuliner senja. Tiket PAI Perda 4/2025 dewasa Rp5rb kerja Rp10rb libur anak Rp3-5rb parkir terpisah monumen termasuk umumnya, jam berselisih irisan aman 08.00-18.00 cek gerbang, 360 resmi tidak ditemukan Jelajah 360 prototipe tanpa URL monumen.";}});
  REGIONS.tegal.subs.forEach(function(s){if(s.name==="Pantai Alam Indah"){delete s.soon;s.desc="Pantai Alam Indah (PAI) Jl. Sangir Mintaragen Tegal Timur Kota Tegal, pantai kota menghadap utara Laut Jawa 3,7 km dari Alun-Alun: masuk gerbang barat Sangir e-parking nontunai, Monumen Bahari kapal perang tank PT-76 pesawat Nomad torpedo meriam, signage promenade pasir gelap bukan putih, cemara gazebo warung mushola playground waterboom tercatat tutup, jogging track, anjungan senja, dermaga apung pemecah ombak licin, perahu watersport operator, boardwalk mangrove timur, keluar gerbang timur Halmahera. Tiket Perda 4/2025 dewasa Rp5rb hari kerja Rp10rb libur anak Rp3-5rb parkir terpisah, jam berselisih 24 jam lawan Nataru 06.00-18.00 cek pengelola, pantai 500 m lawan klaim lama 1.000 m, 360 resmi belum ditemukan.";}});
    REGIONS.tegal.subs.forEach(function(s){if(s.name==="Museum Batik Pekalongan"){delete s.soon;s.desc="Museum Batik Pekalongan museum khusus Tipe B kota diresmikan 12 Jul 2006, gedung bekas balai kota/kantor keuangan pabrik gula era Belanda Jl. Jetayu Panjang Wetan (No.1 resmi lawan No.3 panduan verifikasi), bangunan \u00b12.500 m2 lahan 3.675 m2 koleksi \u00b11.261-1.267 (2019): lobi loket-info HKI, tiga ruang pamer nama berganti (I pesisir Pekalongan-Cirebon-Batang-Rembang + canting cap malam kain wayang beber ATBM, II kain sumbangan SBY-Boediono-Hatta Rajasa-Ainun Habibie/Nusantara Adik Baji buketan Tiga Negeri, III Nusantara Banten-Kalimantan-Garut-Madura-Papua motif Lunglungan Terang Bulan Jlamprang Encim Lokcan), taman dalam arca Durga-Ganesha-Wisnu, pameran temporer Green Batik 23 Okt-Des 2026 14 pembatik mini IPAL, workshop membatik tarif berselisih, perpustakaan audio-visual aula Kajian Batik, penyimpanan cap, kedai batik. Jam resmi harian 08.00-15.00 WIB, tiket \u00b1Rp7rb/3rb/20rb non-resmi terbaru lawan resmi lama Rp5rb/Rp1rb konfirmasi loket (0285) 431698, tur virtual resmi kota 503 terverifikasi 25 Des 2026.";}});
REGIONS.tegal.subs.forEach(function(s){if(s.name==="Bukit Bintang & Baron Hill Guci"){delete s.soon;s.desc="Bukit Bintang & Baron Hill Guci Desa Guci Bumijawa Kab. Tegal lereng Slamet adalah DUA situs terpisah gerbang-tiket-pengelola sendiri, bukan satu: Baron Hill (2018, Jl. Raya Karangsari-Guci) teras spot foto jembatan merah kastel Herbie rumah pohon ayunan rotan gerbang Jepang balon Dino Land, ikon jembatan kaca Tangan Emas 43x1,5 m kapasitas diklaim 40 tinggi 8 lawan 90 m tidak diterbitkan, pendopo kafe mushola kolam anak 40-50 cm, tiket kisaran Rp15-25rb dugaan tambahan jembatan berselisih jam 07-20 lawan 10-17 cek loket; Bukit Bintang (5 Mar 2021, klaim 1.400 mdpl, gang sempit curam bus besar tidak bisa) gerbang kastel kursi bulan sabit patung panglima menara warna-warni gazebo panorama Slamet-city lights bingkai matahari LOVE desa Asia Timur restoran Korea status cek glamping pinus Rp375-450rb Jul 2025 kamping klaim Rp25-35rb, tiket kisaran Rp15-25rb jam 24 jam tidak terkonfirmasi. Retribusi Guci terpisah Rp9-15rb QRIS, Golden Park-Geong-Guci Forest-Pancuran 13 situs lain, status Des 2026 pascabanjir kedua bukit belum terkonfirmasi, 360 resmi tidak ditemukan.";}});
  REGIONS.tegal.subs.forEach(function(s){if(s.name==="Pantai Purwahamba Indah"){delete s.soon;s.desc="Pantai Purwahamba Indah (Purin) Desa Purwahamba Suradadi Kab. Tegal di tepi Pantura Jl. Pantura No. 40, pita pantai pasir cokelat gelap bukan putih menghadap Laut Jawa: revitalisasi 92% per 20 Des 2026 Rp2,4 miliar target peresmian 22 Des belum terkonfirmasi sesudahnya, plaza beton tangga setengah lingkaran tulisan PURIN COMING SOON terekam drone akhir Des 2026, RTH taman depan, Grebeg Degan tahunan 1.500 kelapa muda, kuliner pesisir gazebo lesehan cemara-pandan, playground sepeda air pelampung, dermaga kondisi cek, senja barat dan abrasi. Ikon lama dinosaurus T-Rex, Boeing 737 film 3D, waterboom dan Taman Ria Sosro Permai status belum terverifikasi satu sumber klaim dibongkar. Tiket panduan 15 Des 2026 \u00b1Rp5-10rb excl. kolam harga lain berselisih retribusi lama basi, jam Maps tutup \u00b121.00 WIB cek gerbang, 360 resmi tidak ditemukan.";}});
  REGIONS.tegal.subs.forEach(function(s){if(s.name==="Pantai Pasir Kencana"){delete s.soon;s.desc="Taman Wisata Laut Pantai Pasir Kencana Pekalongan taman laut keluarga buatan \u00b11,5 ha dibuka kembali Mar 2022 Jl. Wr. Supratman Panjang Wetan (Maps 51118 lawan agregator Jl. Pantai 51153): bukan pantai pasir melainkan breakwater batu dan skywalk tepi Laut Jawa, Panggung Keong ikon tengah event dangdut-akustik, Tower Batik 10 m, kolam renang-keceh-waterboom favorit anak, panggung akustik dekat kolam sejak Syawalan 2026, perahu bebek, skuter, plaza air mancur, kuliner, mushola/toilet/P3K; tarif resmi 2026 normal Rp10rb/Rp7,5rb pelajar event-libur Rp25rb jam 07.30-21.00 WIB (Maps tutup 20.00, tarif lama berselisih, konfirmasi loket), akses rawan genangan rob.";}});
  REGIONS.tegal.subs.forEach(function(s){if(s.name==="Kota Lama Jetayu Pekalongan"){delete s.soon;s.desc="Kota Lama/Kawasan Budaya Jetayu Panjang Wetan Pekalongan Utara, utara Alun-alun Kota: bukan kota tua berpagar melainkan lapangan heritage terbuka gratis 24 jam (parkir-kuliner-sewa bayar tarif cek lokasi) dikelilingi gedung kolonial yang masih dipakai \u2014 landmark BATIK tengah lapangan, ring pejalan kuliner becak hias sore-malam olahraga pagi, Tugu Mylpaal Km 0, Eks Karesidenan \u00b11850 Bakorwil s.d. 2016 venue Kreakota 2026, Kantor Pos 1920 cagar budaya 2021 bekas rel pelabuhan, gereja Protestan GKJ/GKI verifikasi, Gedung Pertani bank pertama Nederlandsch-Indische Handelsbank, Societeit/GOR Jetayu sejak 2003, galeri Dekranasda eks Batik TV launching awal 2027 untuk 189 UMKM, Museum Batik satu-satunya berbayar tiket \u00b1Rp3/7/20rb harian 08.00-15.00 harga resmi terakhir Jul 2024 konfirmasi loket, Masjid Al-Ikhlas kubah emas; ekstensi timur Limun Oriental Jl. Rajawali 15 sejak \u00b11923, sisa Benteng Fort Peccalongan \u00b11754 di kompleks Rutan eksterior, Brug Loji renovasi 2016 lampu malam ke segitiga toleransi Pecinan Jl. Belimbing (Po An Thian 1882, Santo Petrus, Vihara Vajra Bumi). Okt 2025 19 dari \u00b1100 objek resmi cagar budaya; tur virtual resmi kota 503 terverifikasi 25 Des 2026.";}});
  REGIONS.tegal.subs.forEach(function(s){if(s.name==="Pantai Slamaran Pekalongan"){delete s.soon;s.desc="Pantai Slamaran/Slamaran Indah Krapyak Lor Pekalongan Utara \u00b15 km/10-15 menit pusat kota, timur Pasir Kencana terpisah mulut PPN, satu dari empat objek kelolaan Pemkot bertema wisata alam cemara luas \u00b13,5 ha (sumber lama 7 ha): strip Jl. Pantai Dewi inti barat berloket (gerbang dilaporkan ambruk angin kencang Feb 2026, perbaikan cek lokasi), tulisan foto, gazebo cemara, warung seafood-es kelapa, Toilet Timur-Kamar Bilas, Masjid Al-Bahar/Musholla Assalamah, promenade tanggul beton-riprap senja 15.30-18.00 dilarang berenang, jetty Pemecah Gelombang Bagan Watu Ujung Anyar, gardu pandang, petilasan Dewi Lanjar folklor izin juru kunci, Muara Sungai Banger, Posko Mancing Mania, warung senja Degayu kutipan parkir saja, Cemoro Sewu; tiket praktik Rp5rb lawan resmi Perwali 2022 Rp3.750-10.750 parkir motor Rp2rb mobil Rp5rb jam umumnya 06.00-17.00 Maps tanpa jam verifikasi loket/Dinparbudpora, Maps tanpa pintu kursi roda.";}});
REGIONS.tegal.subs.forEach(function(s){if(s.name==="Kampung Batik Kauman"){delete s.soon;s.desc="Kampung Batik Kauman Pekalongan Timur kampung batik hidup terbuka di belakang Masjid Agung Al-Jami' 1852 dan alun-alun, gapura selatan masjid, ditetapkan 2007, 14 gang gang 1 utama 4-5 m gang lain 2,5-3 m campur kendaraan: lorong mural, Omah Lawang Songo 9 pintu interior cek izin, Gang 5 galeri rumahan, Omah Kreatif Hayam Wuruk No.2 Gg.5 showroom bersama PKBK 2018 workshop tarif belum terverifikasi, pranggok canting ngengreng-celup-pelorodan dan cap tembaga bedakan printing, motif Jlamprang Encim Buketan Parang Benji Pakem Kaumanan 2021, \u00b18 bengkel produksi 30-40 pengusaha regenerasi 2026, pewarna alam IPAL, Kauman Batik Art Fest tiap Oktober 2025 17 Okt 2026 edisi 9 23-25 Okt, kuliner megono garang asem tauto lontong opor. Masuk kampung gratis dilaporkan Des 2026 belanja workshop parkir per pengelola, jam toko \u00b108.00-20.00 per toko berselisih konfirmasi @kampbatikkauman, rombongan parkir jalan utama jalan masuk, tur 360 resmi terkini tidak ditemukan usulan 2016 26 spot, jangan tertukar Kauman Solo.";}});
REGIONS.tegal.subs.forEach(function(s){if(s.name==="Pantai Sigandu & Alas Roban"){delete s.soon;s.desc="Pantai Sigandu Batang koridor pesisir Klidang Lor-Depok \u00b14-4,5 km Alun-Alun Batang, TIGA tiket jangan dicampur: (A) pantai publik Rp5.000/orang parkir motor Rp3rb mobil Rp5rb (satu sumber motor Rp2rb) jam dilaporkan 06.00-18.00 sumber lain berselisih verifikasi gerbang \u2014 tulisan SIGANDU tepi terabrasi jangan janji pasir putih, hamparan pasir voli-ATV harga lama-flying fox-playground, gazebo cemara, kolam pemancingan masak di tempat dermaga cek kondisi, mangrove \u00b12.000 pohon + 1.250 bibit Mageri Segoro 5 Jun 2025, sunrise-sunset awasi anak insiden tenggelam Jul 2025 tercatat; (B) Beach Safari Batang/Safari Beach Jateng tiket terpisah terverifikasi live situs resmi 25 Des 2026 weekday anak Rp40rb dewasa Rp55rb weekend anak Rp55rb dewasa Rp75rb jam resmi 08.00-20.00 lawan reseller zoo 08.30-17.00 penyesuaian tarif akhir tahun diumumkan Nov 2026 batas usia anak belum terverifikasi \u2014 Kampung Afrika \u00b1280 satwa feeding mulai Rp10rb jerapah-primata diumumkan Nov-Des 2026 belum terkonfirmasi buka, Palka reptil-akuarium kolam sentuh kura, Dolphin Show jadwal berselisih bisa berubah, Fun Zone ATV Rp50rb gokart Rp80rb sejak 24 Des 2025, family beach BLU Resto; (C) strip kafe Depok gaya Bali urutan persis belum terverifikasi tiap usaha jam-harga sendiri \u2014 SEA Cafe 10.00-21.00 akhir pekan 22.00 rooftop, La Vanya bean bag, Pantai Merah Putih 10.00-20.00, Ngopa-Ngopi Di Sini Kopi Salala Lazy Bloom, Cemoro Sewu-Karang Maheso lanjut Ujungnegoro. Abrasi cukup parah studi 22 Des 2026 mangrove-tanggul laut usulan Jan 2027, tur 360 resmi tidak ditemukan.";}});
REGIONS.tegal.subs.forEach(function(s){if(s.name==="Teh Poci & Warteg Tegal"){delete s.soon;s.desc="Teh Poci & Warteg Tegal tiga klaster nyata jangan dipadatkan: Kota Tegal jalan kaki Stasiun-Taman Pancasila Lokomotif D300 Gedung Birao-Jl. Pancasila-Alun-Alun Masjid Agung gratis aturan jam cek, gerobak malam 16.00-24.00 tahu aci mendoan lengko kupat glabed paket poci 2-3 orang Rp8-15rb gorengan Rp1-2,5rb; Warma Pi'an KH. Zaenal Arifin timur stasiun 06.30-16.00 lengko Rp15-24rb sauto sate pisang pukul teh poci tahun 1926/1928 berselisih tunai; Baharia Jl. Udang 10 listing 15.00-01.00 cek ulang; ritual moci wasgitel wangi panas sepet legi kenthel gula batu tidak diaduk poci tidak digosok sabun Tradisi Moci WBTB 2026; warteg klasik etalase kaca bangku panjang Bu Mitri Serayu 113 Barokah AR. Hakim samping rel, modern Kharisma Werkudoro 9 Mamoka Sudirman pin A. Yani 48 berselisih, touchscreen Japasun Melati 10 porsi Rp7-25rb, di Tegal papan umumnya warung bukan warteg; empat pabrik Gopek Dua Tang Cap Poci Tong Tji oleh-oleh set poci tanah liat Rp135-155rb; Slawi belasan km Tugu Poci bundaran A. Yani Procot, Alun Hanggawana Festival Moci 24-26 Jul 2026 Moci Bareng target 1.700, TRASA es lontrong; satelit Bang Awi Adiwerna 09.00-22.00 sate batibul Rp5,5-7,25rb/tusuk, Kampung Warteg Sidapurna-Sidakaton Dukuhturi eksterior saja rumah pribadi. Harga-jam round-up Des 2026 konfirmasi ulang, tur 360 resmi tidak ditemukan.";}});
  REGIONS.tegal.subs.forEach(function(s){if(s.name==="Pantai Widuri Pemalang"){delete s.soon;s.desc="Pantai Widuri Pemalang Jl. Yos Sudarso \u00b13,4 km utara Alun-Alun, dua zona barat dermaga timur sirkuit: direktori resmi Pemkab terverifikasi live 25 Des 2026 buka tiap hari 06.00-18.00 tiket Rp5.000, tetapi gerbang tercatat Rp6.500+parkir Rp10.000 Mar 2026 dan Lebaran 2025 Rp12.500, pintu masuk aktif berselisih konfirmasi loket resmi waspada parkir tak resmi \u2014 tulisan pantai WIDURI/TAMAN WIDURI, promenade cemara \u00b1500 m, 12 saung ayunan, Dermaga Cinta gardu pandang Love senja, berenang dilarang ikuti petugas, perahu harga lama Rp15rb verifikasi, kuliner mendoan teh poci simping kepiting, Taman Creative Space panggung aula playground jadwal cek, Sirkuit road race Dandim Cup Sep 2026 255 starter bangku warna, Widuri Waterpark TUTUP terbengkalai sejak Covid harga SEO basi jangan datang untuk itu, Mercusuar/TPI Tanjungsari barat Susukan timur, legenda Nyi Widuri Patih Sampun, tur 360 resmi tidak ditemukan.";}});
  REGIONS.tegal.subs.forEach(function(s){if(s.name==="Masjid Agung Al-Jami' Kauman"){delete s.soon;s.desc="Masjid Agung Al-Jami' Kauman Pekalongan sisi barat alun-alun Jl. KH. Wahid Hasyim No.17 sejak 1852 Bupati Adinegoro, masjid jemaah aktif tanpa tiket: listing Maps terverifikasi live 25 Des 2026 buka 24 jam tetapi gerbang tercatat terkunci setelah 23.00 aturan resmi tidak ditemukan tanya takmir, gapura kotak, serambi koridor plafon bergaris, ruang utama atap limasan tumpang tanpa kubah besar 8 pilar kayu asli, mihrab tengah mimbar kanan ruang bupati 1907 kiri, menara 27 m 99 tangga 1933 akses naik belum terverifikasi, tarawih dua jemaah 11 dan 23 rakaat, Ramadan 600 takjil pemudik, Kampung Batik Kauman di selatan, tur 360 resmi tidak ditemukan alternatif Google Street View & 360.";}});
  REGIONS.tegal.subs.forEach(function(s){if(s.name==="Mangrove Park Pekalongan"){delete s.soon;s.desc="Pekalongan Mangrove Park Kandang Panjang Pekalongan Utara ±4,5 km pusat kota, diresmikan akhir 2013 eks tambak udang sabuk hijau anti-abrasi PIM/PRPM, rusak rob-abrasi lalu dihidupkan Pokdarwis Cipta Pesona Mandiri sejak Jun 2026 edu-ekowisata: tiket TERBARU Pemkot 24 Nov 2026 buka 24 jam sejak awal Nov 2026 Rp4.000 hari kerja Rp5.000 akhir pekan hari khusus Rp10.000 Perda 1/2025 parkir motor Rp2rb mobil Rp5rb bus Rp20rb listing 06.00-18.00/Rp3rb basi, rob bisa tutup gerbang parkir terbatas jalan sempit bus boardwalk belum andal kursi roda, gedung PIM galeri kolam sentuh cek petugas, boardwalk pagar bambu lampu obor, Lorong Cinta, menara pandang cek kondisi, gazebo apung senja, Resto Apung segera buka target akhir 2026-awal 2027 konfirmasi, silvofishery bandeng-kepiting Berkah Mina Samudra Kolam Nila, Rumah Bibit KTH KAPA Asri, guludan 7.547 tanam 1.332 hidup Okt 2026, breakwater sabuk hijau 88 vs 90 ha, memancing titik khusus, kano muara konfirmasi harga, Ecotrip 6 titik PMP 03 WA 0817 931 6456, tur 360 resmi tidak ditemukan.";}});
  REGIONS.tegal.subs.forEach(function(s){if(s.name==="Black Canyon Petungkriyono"){delete s.soon;s.desc="Black Canyon Petungkriyono = Kedung Sipingit Sungai Welo berdinding batu hitam Dukuh Tinalum Kayupuring Pekalongan, \u00b130 km 1\u20131,5 jam via Doro jalan gunung rem sehat: jam normal Maps terverifikasi live 25 Des 2026 Sen\u2013Kam 08.30\u201316.00 Jum\u2013Min 08.00\u201316.00 WIB klaim 16.30/24 jam kamping berselisih, tiket konsensus Rp5.000 pelampung Rp10.000 kamping Rp20.000/orang incl tiket+pelampung lahan Rp10.000 parkir motor Rp3rb mobil Rp5rb satu sumber Rp5/8rb telepon berselisih asuransi belum terverifikasi \u2014 \u26a0\ufe0f 13 Des 2026 debit naik mendadak hujan hulu pengunjung dievakuasi tali semua selamat, aktivitas sungai diminta berhenti musim hujan DARAT SAJA konfirmasi pengelola, loket papan nama, camping ground, kafe Coffee Camp saung sawah urap pakis, tangga licin jarak berselisih, toilet-ganti-mushola, bantaran titik evakuasi kedalaman 3\u20135 m pelampung wajib, kedung bawah, kedung atas air terjun mini cliff jumping hanya pemandu, foto atas tebing, tubing/body rafting hanya musim kemarau Mei\u2013Sep saat dibuka, sungai tidak bebas tangga, Kedung Saphire terpisah tutup izin, tur 360 resmi tidak ditemukan.";}});
  REGIONS.tegal.subs.forEach(function(s){if(s.name==="Curug Bajing"){delete s.soon;s.desc="Curug Bajing Petungkriyono air terjun bertingkat \u00b175 m (sumber 60\u201375 m) hutan pegunungan Tlogopakis Gumelem Pekalongan 51193, Maps terverifikasi live 25 Des 2026 pin -7.1713012,109.7286795 RPHH+FF 4,5\u2605 1.661 ulasan tanpa jam/telepon/situs tanpa pintu kursi roda, Perhutani BKPH Doro + LMDH, akses \u00b140\u201345,6 km 1,5\u20132 jam via Doro jalan gunung rem sehat ujung berbatu, jalan kaki \u00b1300 m \u00b115 menit: \u26a0\ufe0f imbauan 22 Des 2026 wisata Petungkriyono tutup sementara Nataru debit tinggi sekecamatan bukan penutupan khusus terkonfirmasi + Dinporapar 20 Des, konfirmasi pengelola & BMKG, tiket BERSELISIH Rp5.000\u2013Rp10.000 parkir motor Rp2\u20133rb mobil Rp5rb jam harian 07/08.00\u201316/17.00 Maps tanpa jam 24 jam hanya parkir, gerbang oranye, setapak hutan owa Jawa, warung-musholla-toilet-gazebo, jembatan bambu licin, platform hati-anjungan-balon keberadaan Des 2026 belum terverifikasi, batu hilir \u00b150 m main hanya titik diizinkan, pandang tengah legenda bajingan, warung hijau akses atas akhir pekan tutup jangan memanjat, kolam utama \u00b13 m DILARANG BERENANG, camp area harga belum terverifikasi, water sliding belum terkorroborasi tidak digambarkan, musim terbaik Mei\u2013Sep, tur 360 resmi tidak ditemukan.";}});
  REGIONS.tegal.subs.forEach(function(s){if(s.name==="Linggoasri Kajen"){delete s.soon;s.desc="Linggoasri Kajen kawasan rekreasi keluarga pegunungan \u00b13,5 ha \u00b1700 mdpl Yosorejo Desa Linggoasri Kajen Kab. Pekalongan 51161 jalan Kajen\u2013Paninggaran \u00b114 km ibu kota kabupaten dibuka 1986, bukan satu taman berpagar: inti UPT dalam Desa Wisata, tetangga tiket terpisah Museum Taman Candi Nusantara-Banyumili Garden-kafe, rafting Kali Paingan situs terpisah Tenogo Paninggaran. Maps terverifikasi live 25 Des 2026 pin -7.1060148,109.5870037 VHVP+HR 4,3\u2605 2.843 ulasan tel. 0858-0100-0603 jam harian 08.00\u201316.00 WIB tanpa pintu kursi roda, tiket kutipan kepala UPT 13 Jun 2026 kerja Rp7.500 libur Rp10.000 anak Rp5.000 parkir motor Rp2rb mobil Rp5rb agregator Rp12/25rb berselisih tarif resmi tidak ditemukan konfirmasi telepon \u2014 kunjungan turun \u226550% sejak Covid pedagang \u00b130\u2192\u00b110, gajah Dio & Sinta dipindah 2024 jangan harapkan tunggangan gajah, pengganti taman kelinci-area domba-playground penyelesaian Jun 2026 glamping baru usulan, gerbang-parkir festival 1 Jan 2027, Mini World torii Roma-Belanda-Inggris-India, kolam seluncuran cek petugas, piknik pinus gazebo, panggung aula mushola warung, Mini Zoo cek kandang, Purwalingga/Celosia jam berselisih, Banyumili catatan Des 2024, Bumi Perkemahan jambore Jun 2026, outbound flying fox belum terverifikasi operasi, TCN miniatur 1:25 Rp10rb 09.00\u201317.00, lingga-yoni Masjid At-Taqwa\u2013Pura Kalingga \u00b150 m moderasi 2023 eksterior saja, tur 360 lama mahasiswa 3DVista URL publik tidak ditemukan.";}});
  REGIONS.tegal.subs.forEach(function(s){if(s.name==="Mangrove Pandansari"){delete s.soon;s.desc="Desa Wisata Mangrove Pandansari / Dewi Mangrove Sari, Dukuh Pandansari, Desa Kaliwlingi, Brebes, dikelola Pokdarwis/KMPHP: situs resmi mangrovesari.com mengklaim 440 ha, 4.479.500 batang, 26 spesies, 250 pekerja, 30 usaha (Visit Jateng 2024: 200 ha/>2 juta pohon, berselisih), diluncurkan 30 Apr 2016, boardwalk >1 km. Wajib perahu \u00b110\u201315 menit susur muara termasuk tiket, pelampung wajib: gerbang-loket-posko-parkir-warung-suvenir-dermaga, gerbang selfie, warung pulau-angklung, Jembatan Pink, Asmara Brug Sungai Ponggol, Lorong Cinta, ikon ikan glodog, gazebo-musala-toilet, menara pandang klaim 3 view Laut Jawa-Slamet-Ciremai cek kondisi, kepiting soka-bandeng cabut duri, Pulau Pasir hanya surut. Klaster desa Learning Center 2025 pusat belajar nasional SOLUSI 26 Nov 2026 + TPS3R, Joglo, homestay 15 rumah, batik pewarna alami, garam perebusan, anglur. Tiket perkiraan 19 Des 2026 jam 07.00\u201317.00 dewasa Rp20rb/Rp25rb anak Rp10rb parkir Rp2/5rb, situs resmi tanpa tarif konfirmasi pengelola; sebagian fasilitas rusak s.d. 2023, speed/banana boat belum terverifikasi, tur 360 resmi tidak ditemukan.";}});
  REGIONS.tegal.subs.forEach(function(s){if(s.name==="Pantai Ujungnegoro"){delete s.soon;s.desc="Pantai Ujungnegoro Rowokudo Kandeman Batang, pantai tebing/karang langka di Pantura: tiket resmi Rp5.000/orang parkir motor Rp2.000 (2026), jam Maps 06.30–16.30 berselisih sumber lain 17.30/18.00 — sunset cek pengelola 085727028756, tanpa pintu kursi roda. Pantai utama barat pasir cokelat-hitam warung terasi rebon-pecel mie kenyol, ayunan sunset, anjungan 2 lumba-lumba, speedboat 2026 Rp25rb/orang Rp150rb/perahu akhir pekan cuaca permitting ke arah Sigandu, musala At Taqwa, jalur tebing tulisan BATANG dilaporkan hilang/rusak, puncak tebing, makam/petilasan Syekh Maulana Maghribi (diperdebatkan), Goa Aswatama/Aswotomo + mata air, karang timur batu mancing berlatarkan jetty/cerobong PLTU, bekas kafe Ujung Senja ruin 2025 jangan dijual beroperasi, KKLD ±6.800 ha, tur 360 resmi tidak ditemukan.";}});
})();
/* --- merge a group of meshes into a few vertex-coloured meshes (one per material kind) --- */
function sfMatKey(m){return [m.transparent?1:0,(m.opacity||1).toFixed(2),m.metalness||0,m.emissive?m.emissive.getHex():0,m.side||0,m.roughness==null?0.85:m.roughness.toFixed(2)].join("|");}
function sfBake(group,opts){
  opts=opts||{};group.updateMatrixWorld(true);
  var inv=new THREE.Matrix4().copy(group.matrixWorld).invert(),buckets={},keep=[];
  group.traverse(function(o){
    if(!o.isMesh)return;
    if(o.isInstancedMesh||o.userData.sfKeep){keep.push(o);return;}
    var src=o.geometry,g=src.index?src.toNonIndexed():src.clone();
    g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld));
    var mm0=Array.isArray(o.material)?o.material[0]:o.material,vc=mm0.vertexColors&&g.attributes.color?g.attributes.color.array.slice():null;
    Object.keys(g.attributes).forEach(function(k){if(k!=="position"&&k!=="normal")g.deleteAttribute(k);});
    if(!g.attributes.normal)g.computeVertexNormals();
    g.morphAttributes={};
    var mm=Array.isArray(o.material)?o.material[0]:o.material,c=mm.color||new THREE.Color(1,1,1),n=g.attributes.position.count,a=new Float32Array(n*3);
    for(var i=0;i<n;i++){a[i*3]=c.r*(vc?vc[i*3]:1);a[i*3+1]=c.g*(vc?vc[i*3+1]:1);a[i*3+2]=c.b*(vc?vc[i*3+2]:1);}
    g.setAttribute("color",new THREE.BufferAttribute(a,3));
    var key=sfMatKey(mm);(buckets[key]=buckets[key]||{m:mm,geos:[],cast:false}).geos.push(g);
    if(o.castShadow)buckets[key].cast=true;
  });
  var out=new THREE.Group();out.position.copy(group.position);out.quaternion.copy(group.quaternion);out.scale.copy(group.scale);
  Object.keys(buckets).forEach(function(k){
    var b=buckets[k],geo=THREE.BufferGeometryUtils.mergeGeometries(b.geos,false);
    b.geos.forEach(function(g){g.dispose();});
    var m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:b.m.roughness==null?0.85:b.m.roughness,metalness:b.m.metalness||0,
      transparent:!!b.m.transparent,opacity:b.m.opacity==null?1:b.m.opacity,side:b.m.side||THREE.FrontSide,flatShading:!!opts.flat});
    if(b.m.emissive&&b.m.emissive.getHex()){m.emissive=b.m.emissive.clone();m.emissiveIntensity=b.m.emissiveIntensity;}
    if(b.m.transparent)m.depthWrite=b.m.depthWrite!==false;
    var mesh=new THREE.Mesh(geo,m);mesh.castShadow=opts.cast==null?b.cast:opts.cast;mesh.receiveShadow=true;out.add(mesh);
  });
  keep.forEach(function(o){var w=new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld);o.parent.remove(o);
    w.decompose(o.position,o.quaternion,o.scale);if(opts.cast!=null)o.castShadow=opts.cast;out.add(o);});
  return out;
}
/* --- turn instanced meshes into plain merged meshes (same triangles, one draw call after sfBake) --- */
function sfFlatten(group){var list=[];group.traverse(function(o){if(o.isInstancedMesh)list.push(o);});
  list.forEach(function(im){if(!im.count||!im.parent)return;var src=im.geometry.index?im.geometry.toNonIndexed():im.geometry,M=new THREE.Matrix4(),c=new THREE.Color(),
      base=im.material.color||new THREE.Color(1,1,1),vc=im.material.vertexColors&&src.attributes.color?src.attributes.color:null,geos=[];
    for(var i=0;i<im.count;i++){im.getMatrixAt(i,M);var g=new THREE.BufferGeometry();g.setAttribute("position",src.attributes.position.clone());
      if(src.attributes.normal)g.setAttribute("normal",src.attributes.normal.clone());g.applyMatrix4(M);
      if(im.instanceColor)im.getColorAt(i,c);else c.setRGB(1,1,1);var n=g.attributes.position.count,a=new Float32Array(n*3);
      for(var k=0;k<n;k++){a[k*3]=base.r*c.r*(vc?vc.getX(k):1);a[k*3+1]=base.g*c.g*(vc?vc.getY(k):1);a[k*3+2]=base.b*c.b*(vc?vc.getZ(k):1);}
      g.setAttribute("color",new THREE.BufferAttribute(a,3));if(!g.attributes.normal)g.computeVertexNormals();geos.push(g);}
    var mesh=new THREE.Mesh(THREE.BufferGeometryUtils.mergeGeometries(geos,false),new THREE.MeshStandardMaterial({vertexColors:true,roughness:im.material.roughness==null?0.85:im.material.roughness}));
    geos.forEach(function(g){g.dispose();});mesh.position.copy(im.position);mesh.quaternion.copy(im.quaternion);mesh.scale.copy(im.scale);mesh.castShadow=im.castShadow;mesh.receiveShadow=true;
    im.parent.add(mesh);im.parent.remove(im);});
  return group;}
/* ================= SCENE ================= */
var container=document.getElementById("scene");
var scene=new THREE.Scene();
scene.fog=new THREE.Fog(0xcdeffd,140,280);
var camera=new THREE.PerspectiveCamera(46,innerWidth/innerHeight,0.1,500);
var LOWFX=innerWidth<760;
var renderer=new THREE.WebGLRenderer({antialias:!LOWFX,alpha:true,powerPreference:LOWFX?"low-power":"high-performance"});
renderer.setPixelRatio(1);
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true; renderer.shadowMap.type=THREE.PCFShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.12;
container.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xeaf7ff,0x3aa58c,0.95));
var sun=new THREE.DirectionalLight(0xfff2d8,2.1);
sun.position.set(38,54,28); sun.castShadow=true;
sun.shadow.mapSize.set(1024,1024);
sun.shadow.camera.left=-66; sun.shadow.camera.right=66;
sun.shadow.camera.top=52; sun.shadow.camera.bottom=-52;
sun.shadow.camera.far=170; sun.shadow.bias=-0.0006;
scene.add(sun);
var fill=new THREE.DirectionalLight(0xbfe9ff,0.5); fill.position.set(-40,24,-30); scene.add(fill);

var _matCache={};
function mat(c,rough){var k=c+"|"+(rough==null?0.85:rough);if(!_matCache[k])_matCache[k]=new THREE.MeshStandardMaterial({color:c,roughness:rough==null?0.85:rough,metalness:0});return _matCache[k];}
function add(parent,geo,material,x,y,z,ry){
  var m=new THREE.Mesh(geo,material); m.position.set(x||0,y||0,z||0);
  if(ry)m.rotation.y=ry; m.castShadow=true; m.receiveShadow=true; parent.add(m); return m;
}
function box(p,w,h,d,c,x,y,z,ry){return add(p,new THREE.BoxGeometry(w,h,d),mat(c),x,y,z,ry);}
function cyl(p,rt,rb,h,c,x,y,z,seg){return add(p,new THREE.CylinderGeometry(rt,rb,h,seg||14),mat(c),x,y,z);}
function cone(p,r,h,c,x,y,z,seg){return add(p,new THREE.ConeGeometry(r,h,seg||10),mat(c),x,y,z);}
function sph(p,r,c,x,y,z){return add(p,new THREE.SphereGeometry(r,LOWFX?10:14,LOWFX?7:10),mat(c),x,y,z);}
var M={sand:mat(0xf6dc9f),grass:mat(0x3fbf72),grassD:mat(0x2da35e),leaf:mat(0x1f9d63),
 trunk:mat(0x8a5a34),stone:mat(0x8d8378),stoneD:mat(0x6f665b),white:mat(0xffffff,0.6),
 gold:new THREE.MeshStandardMaterial({color:0xffc531,roughness:0.3,metalness:0.55,emissive:0x8a5c00,emissiveIntensity:0.25}),
 coral:mat(0xff5a3c,0.6),lava:mat(0x3b332c)};

var sea=new THREE.Mesh(new THREE.CircleGeometry(190,LOWFX?40:64),
  new THREE.MeshStandardMaterial({color:0x17b6c9,roughness:0.35,metalness:0.05}));
sea.rotation.x=-Math.PI/2; sea.position.y=-0.55; sea.receiveShadow=true; scene.add(sea);
var seaDeep=new THREE.Mesh(new THREE.RingGeometry(78,190,LOWFX?40:64),
  new THREE.MeshBasicMaterial({color:0x0e93b8,transparent:true,opacity:0.35,depthWrite:false}));
seaDeep.rotation.x=-Math.PI/2; seaDeep.position.y=-0.5; scene.add(seaDeep);

function island(x,z,sx,sz,ry,h){
  var g=new THREE.Group(); g.position.set(x,0,z); if(ry)g.rotation.y=ry;
  var rim=add(g,new THREE.SphereGeometry(1,LOWFX?18:28,LOWFX?12:16),M.sand,0,-0.35,0); rim.scale.set(sx*1.13,(h||1)*0.75,sz*1.13);
  var top=add(g,new THREE.SphereGeometry(1,LOWFX?18:28,LOWFX?12:16),M.grass,0,-0.1,0); top.scale.set(sx,h||1,sz);
  scene.add(g); return g;
}
SF.staticStart=scene.children.length;
island(-36,-8,12,4.2,0.72,1.15);       /* Sumatra */
island(-6,7.5,31,5.4,0.02,1.0);        /* Jawa */
island(-10,-19,11,8.5,0.2,1.2);        /* Kalimantan */
island(20,-15,4.2,6.5,0.5,1.05);       /* Sulawesi */
island(26,-11,5.5,2.6,-0.5,0.95);
island(48,-6,10,5.2,-0.25,1.25);       /* Papua */
island(19,13.5,3.6,2.6,0.15,0.9);      /* Bali */
island(24.5,14.5,3,2.1,0,0.85);        /* Lombok (latar) */
island(30,10,6.5,2.1,-0.12,0.9);       /* Flores */
island(39,-9,4.8,3.8,0.3,0.7);         /* Raja Ampat */
island(0.5,-3,3.4,2.8,0.2,0.7);     /* Karimunjawa */
island(16.5,2.4,3.6,1.7,0.25,0.8);     /* Madura */

var seed=11;
function rnd(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646;}
function tree(parent,x,z,s){
  var g=new THREE.Group(); g.position.set(x,0.55,z); g.scale.setScalar(s||1);
  add(g,new THREE.CylinderGeometry(0.07,0.1,0.7,6),M.trunk,0,0.35,0);
  add(g,new THREE.SphereGeometry(0.42,10,8),rnd()>0.5?M.leaf:M.grassD,0,0.95,0);
  add(g,new THREE.SphereGeometry(0.3,10,8),M.leaf,0.28,0.78,0.12);
  parent.add(g);
}
function scatter(cx,cz,rx,rz,n,y){
  if(LOWFX)n=Math.ceil(n/2);
  for(var i=0;i<n;i++){
    var a=rnd()*Math.PI*2,r=Math.sqrt(rnd())*0.92;
    var holder=new THREE.Group();
    holder.position.set(cx+Math.cos(a)*rx*r,y||0.4,cz+Math.sin(a)*rz*r);
    scene.add(holder); tree(holder,0,0,0.8+rnd()*0.9);
  }
}
scatter(-36,-8,10,3.2,24,0.5); scatter(-6,7.5,28,4.2,44,0.45);
scatter(-10,-19,9.5,7,28,0.55); scatter(48,-6,8.5,4,22,0.55);
scatter(21,-14,4,5,12,0.5); scatter(30,10,5.5,1.6,10,0.45);
[[-15,-22,2.6],[-5,-16,2.1],[-11,-13,1.7],[-40,-12,2.2],[-31,-4,1.8],[45,-9,2.4],[52,-4,2.0],[19,-18,1.9]].forEach(function(h){
  add(scene,new THREE.ConeGeometry(h[2]*0.85,h[2],9),M.grassD,h[0],h[2]/2+0.3,h[1]);
});
SF.staticEnd=scene.children.length;
var clouds=[];
function cloud(x,y,z,s){
  var g=new THREE.Group(); g.position.set(x,y,z); g.scale.setScalar(s);
  var cm=new THREE.MeshStandardMaterial({color:0xffffff,roughness:1,transparent:true,opacity:0.92});
  [[0,0,0,1.6],[1.5,-0.15,0.2,1.15],[-1.5,-0.2,0,1.05],[0.6,0.35,-0.3,1.0]].forEach(function(p){
    var m=new THREE.Mesh(new THREE.SphereGeometry(p[3],LOWFX?10:14,LOWFX?7:10),cm);
    m.position.set(p[0],p[1],p[2]); m.scale.y=0.55; g.add(m);
  });
  scene.add(g); clouds.push(g);
}
cloud(-40,25,-40,1.4); cloud(-6,28,-46,1.8); cloud(28,26,-42,1.3);
cloud(54,29,-34,1.6); cloud(-58,27,-8,1.2); cloud(62,25,4,1.3);
var boats=[];
function boat(x,z,ry,color){
  var g=new THREE.Group(); g.position.set(x,-0.25,z); g.rotation.y=ry;
  box(g,2.4,0.5,0.85,color,0,0.25,0);
  cyl(g,0.05,0.05,2.1,0x8a5a34,0,1.4,0,6);
  var sh=new THREE.Shape(); sh.moveTo(0,0); sh.lineTo(0,1.7); sh.lineTo(1.15,0.15); sh.closePath();
  var sail=new THREE.Mesh(new THREE.ShapeGeometry(sh),
    new THREE.MeshStandardMaterial({color:0xffffff,side:THREE.DoubleSide,roughness:0.8}));
  sail.position.set(0.06,0.55,0); sail.castShadow=true; g.add(sail);
  scene.add(g); boats.push({g:g,phase:rnd()*6,baseY:-0.25});
}
boat(-24,-4,0.7,0xff5a3c); boat(10,-4,-0.5,0x0e7c8c); boat(34,2,0.9,0xf59e0b); boat(-4,-9,0.2,0xdb2777);

/* ---------- pembangun landmark per tipe ---------- */
function palm(g,x,z,s){
  var p=new THREE.Group(); p.position.set(x,0,z); p.scale.setScalar(s||1); g.add(p);
  var tr=cyl(p,0.07,0.11,1.9,0x8a5a34,0,0.95,0,6); tr.rotation.z=0.16;
  for(var k=0;k<6;k++){
    var a=k/6*Math.PI*2;
    var leaf=cone(p,0.16,1.25,0x1f9d63,Math.cos(a)*0.45+0.3,2.0,Math.sin(a)*0.45,5);
    leaf.rotation.z=1.15; leaf.rotation.y=a;
  }
}
function joglo(g,w,cRoof,cWall){
  box(g,w,1.1,w*0.8,cWall||0xf3e5cf,0,0.55,0);
  var r1=cone(g,w*0.78,0.85,cRoof||0x7c2d12,0,1.5,0,4); r1.rotation.y=Math.PI/4; r1.scale.z=0.8;
  var r2=cone(g,w*0.42,0.7,cRoof||0x7c2d12,0,2.15,0,4); r2.rotation.y=Math.PI/4; r2.scale.z=0.8;
  box(g,0.5,0.85,0.08,0x5b3a1e,0,0.45,w*0.41);
}
function mosque(g,cDome,big){
  var s=big?1.25:1;
  box(g,2.2*s,1.3*s,2.2*s,0xffffff,0,0.65*s,0);
  var dome=sph(g,0.95*s,cDome||0x0a6b3c,0,1.55*s,0); dome.scale.y=0.95;
  cone(g,0.16*s,0.7*s,0xffc531,0,2.75*s,0,8);
  [[-1.45,-1.45],[1.45,-1.45],[-1.45,1.45],[1.45,1.45]].forEach(function(p){
    cyl(g,0.13*s,0.17*s,2.5*s,0xffffff,p[0]*s,1.25*s,p[1]*s,8);
    cone(g,0.3*s,0.7*s,cDome||0x0a6b3c,p[0]*s,2.85*s,p[1]*s,8);
  });
  box(g,0.62*s,1.0*s,0.1,0x0e7c8c,0,0.5*s,1.12*s);
}
function buildLandmark(type){
  var g=new THREE.Group();
  if(type==="borobudur"){
    for(var i=0;i<5;i++){var s=4.6-i*0.72; box(g,s,0.52,s,i%2?0x6f665b:0x8d8378,0,0.28+i*0.52,0);}
    for(var r=0;r<2;r++){
      var ring=3.1-r*1.05,n=10-r*2;
      for(var j=0;j<n;j++){
        var a=j/n*Math.PI*2+r*0.3,sx=Math.cos(a)*ring*0.62,sz=Math.sin(a)*ring*0.62,sy=2.35+r*0.52;
        sph(g,0.3,0x6f665b,sx,sy,sz); cone(g,0.13,0.42,0x6f665b,sx,sy+0.42,sz,6);
      }
    }
    sph(g,0.72,0x8d8378,0,3.15,0); cone(g,0.2,0.85,0x6f665b,0,4.05,0,8);
  }
  else if(type==="prambanan"){
    var spire=function(x,z,h,rr){
      var c=cyl(g,rr*0.32,rr,h,0x8d8378,x,h/2,z,4); c.rotation.y=Math.PI/4;
      var t=cone(g,rr*0.42,h*0.34,0x6f665b,x,h+h*0.16,z,4); t.rotation.y=Math.PI/4;
      box(g,rr*1.7,0.5,rr*1.7,0x6f665b,x,0.25,z);
    };
    spire(0,-0.4,4.6,1.05); spire(-1.7,0.5,3.4,0.82); spire(1.7,0.5,3.4,0.82);
    spire(-0.95,1.6,2.0,0.55); spire(0.95,1.6,2.0,0.55);
  }
  else if(type==="keraton"){ joglo(g,3.2,0x5b3a1e,0xf7ead2); box(g,4.4,0.35,3.4,0xd9c9a8,0,0.18,0.4);
    cyl(g,0.09,0.09,2.6,0x8a5a34,-2,1.3,1.6,6); cyl(g,0.09,0.09,2.6,0x8a5a34,2,1.3,1.6,6); }
  else if(type==="tamansari"){
    box(g,3.6,1.5,0.5,0xe8dcc4,0,0.75,-1.2);
    var arch=cyl(g,0.55,0.55,0.56,0xc9a86a,0,1.15,-1.2,14); arch.rotation.x=Math.PI/2;
    var pool=cyl(g,1.7,1.7,0.3,0x1d9fd1,0,0.18,0.7,24); pool.scale.z=0.62;
    box(g,0.9,0.5,0.9,0xe8dcc4,0,0.45,0.7); cone(g,0.62,0.6,0xb45309,0,1.0,0.7,4);
  }
  else if(type==="malioboro"){
    var cols=[0xff5a3c,0xf59e0b,0x0e7c8c,0xdb2777,0x7c3aed];
    for(var i=0;i<5;i++){var h=1.2+((i*37)%10)/7;
      box(g,0.95,h,1.1,cols[i],-2+i, h/2,-0.7);
      box(g,1.05,0.16,1.2,0x5b3a1e,-2+i,h+0.08,-0.7);}
    box(g,5.4,0.14,1.5,0x9ca3af,0,0.08,0.9);
    cyl(g,0.06,0.06,1.7,0x334155,-1.6,0.85,0.9,6); sph(g,0.17,0xffc531,-1.6,1.8,0.9);
    cyl(g,0.06,0.06,1.7,0x334155,1.6,0.85,0.9,6); sph(g,0.17,0xffc531,1.6,1.8,0.9);
  }
  else if(type==="merapi"||type==="bromoSmall"){
    cyl(g,0.85,2.5,3.0,0x8a7a68,0,1.5,0,18);
    cyl(g,0.86,0.86,0.26,0x3b332c,0,3.02,0,18);
    var gl=cyl(g,0.5,0.5,0.12,0xff7a2f,0,3.16,0,14);
    gl.material=new THREE.MeshStandardMaterial({color:0xff7a2f,emissive:0xff5a1f,emissiveIntensity:0.9,roughness:0.5});
    for(var i=0;i<3;i++){var pf=sph(g,0.36+i*0.14,0xffffff,0.22*i,3.6+i*0.5,-0.1*i);
      pf.material=new THREE.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:0.78-i*0.15,roughness:1}); pf.castShadow=false;}
    box(g,0.95,0.5,0.6,0xff5a3c,1.9,0.42,1.5,0.5); box(g,0.7,0.42,0.55,0x334155,1.9,0.85,1.5,0.5);
  }
  else if(type==="breksi"){
    for(var i=0;i<4;i++) box(g,3.6-i*0.55,0.62,1.1,0xc9a86a,0,0.32+i*0.6,-0.6+i*0.28);
    box(g,1.1,1.5,0.4,0xb45309,0,1.1,0.9); cone(g,0.75,0.7,0x7c2d12,0,2.15,0.9,4);
  }
  else if(type==="obelix"){
    cone(g,2.6,2.0,0x8a8074,0,0.8,-0.5,12);
    box(g,3.6,0.5,1.9,0x6b6257,0,1.85,0.2);
    box(g,1.2,1.0,0.9,0x1d4ed8,-1.4,2.5,0.4);box(g,0.9,0.8,0.9,0xec4899,-0.3,2.4,0.4);
    cone(g,0.95,0.8,0x1464c8,1.5,2.7,0.2,10);
    var os=sph(g,0.42,0xffa03c,2.1,3.4,-0.9);
    os.material=new THREE.MeshStandardMaterial({color:0xffa03c,emissive:0xff7a1f,emissiveIntensity:0.85,roughness:0.4});
  }
  else if(type==="seaview"){
    cone(g,2.7,2.1,0x7d8a6a,0,0.85,-0.6,12);
    box(g,3.7,0.45,1.8,0xd8d2c2,0,1.95,0.1);
    var svPool=cyl(g,0.85,0.85,0.22,0x1d9fd1,-1.15,2.28,0.35,18);svPool.scale.z=0.72;
    box(g,1.15,1.05,0.95,0x23272e,1.25,2.7,-0.15);
    box(g,2.5,0.3,1.15,0x1464c8,0,0.28,1.75);
    box(g,2.5,0.14,0.4,0xffffff,0,0.5,1.45);
    var svSun=sph(g,0.42,0xffa03c,-2.0,3.35,0.9);
    svSun.material=new THREE.MeshStandardMaterial({color:0xffa03c,emissive:0xff7a1f,emissiveIntensity:0.85,roughness:0.4});
  }
  else if(type==="heha"){
    cone(g,2.5,2.2,0x2da35e,0,0.9,-0.5,12);
    box(g,3.4,0.22,1.7,0xd9c9a8,0,2.15,0.3);
    box(g,3.4,0.5,0.14,0xffffff,0,2.5,1.1);
    var hs=sph(g,0.42,0xffc531,1.7,3.2,-0.9);
    hs.material=new THREE.MeshStandardMaterial({color:0xffc531,emissive:0xff9a00,emissiveIntensity:0.8,roughness:0.4});
    box(g,1.3,0.9,0.9,0xffffff,-1.5,1.5,0.7); cone(g,0.95,0.6,0xb45309,-1.5,2.25,0.7,4);
  }
  else if(type==="pengger"){
    for(var i=0;i<5;i++){var px=-1.9+i*0.95,pz=(i%2)*0.9-0.4;
      cyl(g,0.09,0.13,1.5,0x6b4a2c,px,0.75,pz,6);
      cone(g,0.62,1.9,0x1e7d46,px,2.2,pz,8);}
    box(g,2.6,0.16,1.3,0xd9c9a8,0,0.35,1.3);
  }
  else if(type==="mangunan"){
    for(var mi2=0;mi2<5;mi2++){var mpx=-1.9+mi2*0.95,mpz=(mi2%2)*0.9-1.1;
      cyl(g,0.08,0.12,1.9,0x5a4030,mpx,0.95,mpz,6);
      cone(g,0.55,1.7,0x2e5d33,mpx,2.55,mpz,8);}
    for(var mr=0;mr<3;mr++)for(var ms=-2;ms<=2;ms++){if(!ms)continue;
      var mang=ms*0.42,mrad=1.1+mr*0.55;
      var mbench=box(g,0.28,0.16,0.85,0x7a5a3e,Math.cos(mang)*mrad-0.4,0.3+mr*0.28,Math.sin(mang)*mrad+0.9);
      mbench.rotation.y=-mang;}
    box(g,2.4,0.5,0.24,0xf2c200,0,0.55,-1.75);
  }
  else if(type==="beringharjo"){
    box(g,4.8,1.9,1.1,0xede6d6,0,0.95,-0.9);
    [-1.85,1.85].forEach(function(x){
      box(g,1.05,3.1,1.25,0xf3ecdc,x,1.55,-0.9);
      var pr=cone(g,0.85,0.8,0x7c2d12,x,3.5,-0.9,4);pr.rotation.y=Math.PI/4;});
    box(g,2.2,0.5,0.14,0x1d4ed8,0,1.85,-0.28);
    box(g,1.15,1.25,0.14,0x274b5c,0,0.62,-0.28);
    [[-1.5,0x7c4a21],[-0.5,0xdb2777],[0.5,0x0e7c8c],[1.5,0xf59e0b]].forEach(function(q){
      box(g,0.85,1.05,0.55,q[1],q[0],0.55,0.85);});
    box(g,4.9,0.16,1.5,0x9ca3af,0,0.1,1.55);
    cyl(g,0.06,0.06,1.6,0x1e4d2b,-2.1,0.8,1.55,6);sph(g,0.17,0xffc531,-2.1,1.72,1.55);
    cyl(g,0.06,0.06,1.6,0x1e4d2b,2.1,0.8,1.55,6);sph(g,0.17,0xffc531,2.1,1.72,1.55);
  }
  else if(type==="alkid"){
    box(g,4.6,0.22,4.2,0xcbb98f,0,0.12,0.25);
    box(g,4.9,0.14,0.5,0x2e2e33,0,0.1,2.45);box(g,4.9,0.14,0.5,0x2e2e33,0,0.1,-1.95);
    [-0.85,0.85].forEach(function(x){
      cyl(g,0.13,0.2,1.25,0x5a4632,x,0.72,0.25,7);
      var bc=sph(g,0.95,0x1e4d2b,x,1.85,0.25);bc.scale.y=0.78;});
    box(g,3.4,0.85,0.8,0xf5f1e6,0,0.55,-1.85);
    var ar=cone(g,1.55,0.95,0x7a3e22,0,1.45,-1.85,4);ar.rotation.y=Math.PI/4;ar.scale.set(1.5,1,0.6);
    [[-1.9,2.45,0xff2e9a],[0.2,2.45,0x00e5ff],[2.0,0.4,0xffb300],[-2.0,-0.6,0x7cff2e]].forEach(function(q){
      var nb=box(g,0.85,0.5,0.55,q[2],q[0],0.42,q[1]);
      nb.material=new THREE.MeshStandardMaterial({color:q[2],emissive:q[2],emissiveIntensity:0.55,roughness:0.4});});
  }
  else if(type==="ullen"){
    box(g,5.0,0.22,4.4,0x2c5530,0,0.11,0.2);
    box(g,2.2,1.15,1.5,0xe3d9c6,-1.15,0.8,-0.75);
    var ur=cone(g,1.65,0.85,0x3b332c,-1.15,1.8,-0.75,4);ur.rotation.y=Math.PI/4;ur.scale.set(1,1,0.7);
    box(g,1.7,0.95,1.25,0xefe6d4,1.35,0.7,-0.95);
    var ur2=cone(g,1.3,0.7,0x3b332c,1.35,1.52,-0.95,4);ur2.rotation.y=Math.PI/4;ur2.scale.set(1,1,0.72);
    box(g,1.9,0.5,1.15,0x4e4a45,-1.5,0.45,1.15);
    var pond=cyl(g,0.85,0.9,0.16,0x3f5a52,0.55,0.3,1.2,18);pond.scale.z=0.75;
    box(g,0.95,0.55,0.7,0xe3d9c6,0.55,0.62,1.2);
    [[-2.15,0.15],[2.15,0.5],[1.9,-1.75],[-0.1,-1.8]].forEach(function(q){
      cyl(g,0.07,0.1,1.15,0x5a4636,q[0],0.75,q[1],6);
      var uc=sph(g,0.62,0x274e2b,q[0],1.65,q[1]);uc.scale.y=0.9;});
    box(g,0.34,1.7,0.14,0xc8c8c2,2.25,1.05,1.55);
    box(g,0.55,0.18,0.18,0xd97a2b,2.25,0.28,1.55);
  }
  else if(type==="bhumi"){
    box(g,5.2,0.22,4.6,0x406e38,0,0.11,0.2);
    box(g,1.9,1.25,1.5,0xf5f1e6,-1.35,0.85,-0.85);
    var bd=sph(g,0.72,0x1d4ed8,-1.35,1.72,-0.85);bd.scale.y=0.72;
    box(g,0.62,0.95,0.14,0x1d4ed8,-1.35,0.68,-0.06);
    box(g,1.5,1.05,1.3,0x1d4ed8,0.55,0.75,-1.0);
    box(g,0.55,0.85,0.14,0xf5f1e6,0.55,0.62,-0.3);
    var bb=sph(g,0.42,0xd946ef,1.55,1.25,-0.75);bb.scale.y=0.8;
    box(g,2.5,0.16,0.85,0x2aa7c9,0.65,0.3,1.25);
    box(g,1.35,0.3,0.42,0x1f2937,0.65,0.52,1.25);
    box(g,1.15,0.62,0.62,0x8a5a34,-1.75,0.62,1.15);
    cyl(g,0.16,0.2,0.75,0x8a5a34,-1.15,0.95,1.15,7);
    [[-2.3,-0.2],[2.25,0.35],[2.0,-1.8]].forEach(function(q){
      cyl(g,0.07,0.1,1.1,0x5a4636,q[0],0.72,q[1],6);
      var bc2=sph(g,0.6,0x2e5d33,q[0],1.6,q[1]);bc2.scale.y=0.9;});
  }
  else if(type==="ibarbo"){
    box(g,5.4,0.22,4.8,0x4a7d3a,0,0.11,0.2);
    var idonut=add(g,new THREE.TorusGeometry(0.85,0.42,10,22),mat(0xec4899,0.55),-1.15,1.55,-0.7);
    box(g,0.22,1.15,0.22,0x7c1d3a,-1.15,0.65,-0.7);
    box(g,1.7,0.95,1.25,0xbfdbfe,1.25,0.7,-0.95);
    var idome=sph(g,0.62,0xd9a514,1.25,1.45,-0.95);idome.scale.y=0.72;
    var iduck=sph(g,0.52,0xfacc15,1.55,0.62,0.95);iduck.scale.set(1.25,0.9,0.9);
    sph(g,0.34,0xfacc15,2.15,1.08,0.95);
    box(g,0.4,0.14,0.32,0xf97316,2.52,1.02,0.95);
    box(g,2.3,0.18,1.15,0x38bdf8,-1.35,0.3,1.3);
    var isl=box(g,0.5,0.14,1.7,0xef4444,-2.15,0.85,1.3);isl.rotation.z=0.55;
    [[-2.35,-1.7],[2.4,-1.9],[0.1,1.9]].forEach(function(q){
      cyl(g,0.07,0.1,1.05,0x5a4636,q[0],0.68,q[1],6);
      var ic=sph(g,0.55,0x2e5d33,q[0],1.55,q[1]);ic.scale.y=0.9;});
  }
  else if(type==="suraloka"){
    box(g,5.4,0.22,4.8,0x4a7d3a,0,0.11,0.2);
    box(g,0.28,1.9,0.28,0x6b3f22,-1.9,1.05,-1.2);
    box(g,0.28,1.9,0.28,0x6b3f22,1.9,1.05,-1.2);
    box(g,4.4,0.5,0.24,0x6b3f22,0,2.15,-1.2);
    var slogo=sph(g,0.42,0xf2b705,0,2.75,-1.2);slogo.scale.set(1.3,0.8,0.4);
    box(g,1.7,1.15,1.3,0x17130f,-1.5,0.75,0.9);
    box(g,1.7,1.15,1.3,0x0b5fa5,0.35,0.75,0.9);
    box(g,1.5,1.7,1.2,0x7a6a52,2.05,1.05,0.75);
    var salp=sph(g,0.42,0xf2ead8,-0.55,0.62,1.95);salp.scale.set(1.3,0.9,0.85);
    cyl(g,0.09,0.11,0.85,0xf2ead8,-0.05,1.25,1.95,7);
    sph(g,0.2,0xf7f4ec,0.05,1.78,1.95);
    [[-2.35,0.2],[2.4,-0.4]].forEach(function(q){
      cyl(g,0.07,0.1,1.05,0x5a4636,q[0],0.68,q[1],6);
      var sc2=sph(g,0.55,0x2e7d32,q[0],1.55,q[1]);sc2.scale.y=0.9;});
  }
  else if(type==="ledok"){
    box(g,5.6,0.5,1.6,0x4e9b47,0,0.85,-1.7);
    box(g,5.6,0.5,1.6,0x4e9b47,0,0.85,1.9);
    box(g,5.6,0.22,2.2,0x4f7d72,0,0.28,0.1);
    var lb=sph(g,0.42,0x4a4a48,-1.2,0.5,0.1);lb.scale.y=0.7;
    var lb2=sph(g,0.3,0x6b6b66,0.9,0.45,-0.2);lb2.scale.y=0.7;
    box(g,1.5,0.65,0.9,0xf5ead2,-1.6,1.35,-1.7);
    var lr=cone(g,1.05,0.55,0x9a4a2e,-1.6,1.95,-1.7,4);lr.rotation.y=Math.PI/4;lr.scale.z=0.7;
    var lt=cone(g,0.62,0.85,0xcbb98a,1.7,1.5,1.9,4);lt.rotation.y=Math.PI/4;
    var lt2=cone(g,0.5,0.7,0x7a7d4a,0.55,1.42,2.05,4);lt2.rotation.y=Math.PI/4;
    box(g,0.14,1.7,0.14,0x5a3a20,-2.3,1.9,-1.9);
    box(g,0.14,1.1,0.14,0x5a3a20,2.3,1.6,1.7);
    var lc=box(g,4.9,0.045,0.045,0x334155,0,2.55,-0.1);lc.rotation.z=-0.13;lc.rotation.y=0.72;
    var lf=sph(g,0.2,0xdb2777,0.1,2.15,0.05);lf.scale.y=1.25;
    [[-2.45,0.9],[2.45,-0.9],[1.2,-2.15]].forEach(function(q){
      cyl(g,0.06,0.08,1.0,0x5a4636,q[0],1.15,q[1],6);
      var lcc=sph(g,0.5,0x2e7d32,q[0],1.95,q[1]);lcc.scale.y=0.9;});
  }
  else if(type==="ratuboko"){
    var rh=box(g,5.6,0.9,4.6,0x5da854,0,0.45,0.1);
    box(g,5.6,0.22,1.5,0xb59a6e,0,0.11,2.6);
    [[-1.5,0.62],[-0.75,0.95],[0.75,0.95],[1.5,0.62]].forEach(function(q){
      box(g,0.34,1.9*q[1]+0.7,0.34,0x3f3d3a,q[0]-0.4,0.9+0.95*q[1],-0.5);});
    box(g,0.36,0.3,0.36,0x2b2118,-0.4,2.85,-0.5);
    box(g,1.5,0.5,1.5,0x55524c,1.35,1.15,-1.15);
    box(g,0.9,0.35,0.9,0xe3d7bd,1.35,1.55,-1.15);
    var rp1=cyl(g,0.42,0.42,0.22,0x2f4a3a,1.55,1.0,0.95,14);
    var rp2=cyl(g,0.34,0.34,0.22,0x2f4a3a,0.75,1.0,1.35,14);
    var rsun=sph(g,0.42,0xffb347,-2.45,2.5,-0.5);
    rsun.material=new THREE.MeshBasicMaterial({color:0xffb347});
    [[-2.2,1.3],[2.35,-1.7]].forEach(function(q){
      cyl(g,0.06,0.09,0.95,0x5a4636,q[0],1.35,q[1],6);
      var rc=sph(g,0.52,0x2e5d33,q[0],2.15,q[1]);rc.scale.y=0.9;});
  }
  else if(type==="candiijo"){
    box(g,5.8,0.5,4.4,0x6f8f3e,0,0.25,0.2);
    box(g,4.6,0.5,3.8,0x86b84a,0.5,0.75,0.1);
    box(g,3.4,0.5,3.2,0xa9a05e,1.0,1.25,0);
    var cm=cyl(g,0.32,0.85,2.5,0x4a423a,1.55,2.7,-0.2,4);cm.rotation.y=Math.PI/4;
    cone(g,0.34,0.8,0x3a332c,1.55,4.3,-0.2,4).rotation.y=Math.PI/4;
    [[0.35,-1.15],[0.35,0.75]].forEach(function(q){
      var cp=cyl(g,0.2,0.5,1.35,0x5d5145,q[0],2.15,q[1],4);cp.rotation.y=Math.PI/4;});
    var csun=sph(g,0.42,0xffb347,-2.35,3.1,-0.6);
    csun.material=new THREE.MeshBasicMaterial({color:0xffb347});
    box(g,1.7,0.08,0.5,0x9fd8a8,-1.9,0.55,1.35);
  }
  else if(type==="indrayanti"){
    box(g,5.8,0.22,2.0,0x0b6e8c,0,0.12,1.55);
    box(g,5.8,0.24,1.7,0xe8d7b0,0,0.14,0.15);
    var ih1=cone(g,1.25,1.9,0x4e7a3a,-2.45,0.95,-0.35,10);ih1.scale.z=1.25;
    var ih2=cone(g,1.25,1.9,0x4e7a3a,2.45,0.95,-0.35,10);ih2.scale.z=1.25;
    box(g,0.95,0.42,0.14,0xf2b705,2.45,1.35,0.42);
    box(g,0.95,0.3,0.14,0xd63a2f,2.45,0.98,0.42);
    [-1.35,-0.45,0.45,1.35].forEach(function(x){
      box(g,0.8,0.5,0.7,0xf4f1e8,x,0.48,-0.95);
      var ic=cone(g,0.58,0.42,0xb65a32,x,0.95,-0.95,4);ic.rotation.y=Math.PI/4;});
    [[-1.1,0xd63a2f],[0.1,0x2563a8],[1.15,0xf2b705]].forEach(function(q){
      cone(g,0.42,0.34,q[1],q[0],0.72,0.55,9);
      cyl(g,0.035,0.035,0.62,0x5a3a26,q[0],0.4,0.55,5);});
    var isun=sph(g,0.4,0xffb347,-2.5,2.35,0.9);
    isun.material=new THREE.MeshBasicMaterial({color:0xffb347});
  }
  else if(type==="drini"){
    box(g,5.8,0.22,2.1,0x14507a,0,0.12,1.6);
    box(g,2.6,0.24,1.9,0x3e8e8a,1.6,0.16,1.45);
    box(g,5.8,0.24,1.6,0xe6d2a4,0,0.14,0.05);
    var disl=cone(g,1.05,1.9,0x2f6b33,0,1.05,1.85,12);disl.scale.z=0.85;
    box(g,0.34,0.14,1.9,0xf2f2ed,0,0.62,0.75);
    [[-1.7,0xd63a2f],[-0.7,0x2563a8],[1.15,0xf2b705],[2.05,0xdb2777]].forEach(function(q){
      cone(g,0.42,0.34,q[1],q[0],0.72,0.25,9);
      cyl(g,0.035,0.035,0.62,0x5a3a26,q[0],0.4,0.25,5);});
    box(g,0.85,0.28,0.4,0xf472b6,1.75,0.42,1.65,0.4);
    box(g,0.85,0.28,0.4,0xf2b705,2.35,0.42,1.15,-0.3);
    var dhill=cone(g,1.5,1.7,0x4e7a3a,0.4,0.85,-1.55,12);dhill.scale.z=0.8;
    cyl(g,0.5,0.5,0.12,0x38bdf8,0.4,1.72,-1.55,14);
    box(g,1.1,0.55,0.7,0xe8dcc4,2.45,1.05,-0.75);
    cone(g,0.72,0.5,0x8a6a42,2.45,1.55,-0.75,4).rotation.y=Math.PI/4;
  }
  else if(type==="wediombo"){
    box(g,2.0,0.22,4.4,0x0b6fa4,-1.9,0.12,0);
    box(g,1.5,0.24,4.4,0x17a8b8,-0.7,0.15,0);
    box(g,1.9,0.24,4.4,0xe8dcc0,0.75,0.14,0);
    box(g,1.1,0.26,4.4,0x2e6b2e,2.2,0.16,0);
    var wh1=cone(g,0.95,1.5,0x4a423c,-0.5,0.75,-1.95,10);wh1.scale.z=0.8;
    var wh2=cone(g,0.95,1.4,0x6b5d4f,-0.4,0.7,1.95,10);wh2.scale.z=0.8;
    cyl(g,0.62,0.62,0.16,0x19b99a,0.9,0.3,1.75,16);
    [[0.1,-1.0,0x1f8a7a],[0.5,-0.2,0xc0392b],[0.1,0.6,0x1f8a7a]].forEach(function(q){
      cone(g,0.42,0.34,q[2],q[0],0.72,q[1],9);
      cyl(g,0.035,0.035,0.62,0x5a3a26,q[0],0.4,q[1],5);});
    box(g,0.85,0.5,0.9,0xf6e7c8,2.15,0.5,-0.9);
    cone(g,0.72,0.5,0x8a6a42,2.15,1.0,-0.9,4).rotation.y=Math.PI/4;
    var wsun=sph(g,0.4,0xffb347,-2.6,2.2,0);
    wsun.material=new THREE.MeshBasicMaterial({color:0xffb347});
  }
  else if(type==="sadranan"){
    box(g,4.6,0.22,1.5,0x14708f,0,0.12,1.75);
    box(g,4.6,0.24,1.2,0x4fbfb2,0,0.15,0.75);
    box(g,4.6,0.26,1.3,0xe7d2a4,0,0.17,-0.45);
    box(g,4.6,0.28,1.1,0x3f6b34,0,0.19,-1.6);
    var sh1=cone(g,0.85,1.5,0x6a6055,-2.2,0.75,0.4,10);sh1.scale.z=0.8;
    var sh2=cone(g,0.85,1.4,0x3f6b34,2.2,0.7,0.4,10);sh2.scale.z=0.8;
    var isl=cone(g,0.95,1.6,0x3f6b34,0.9,0.8,1.85,11);isl.scale.z=0.75;
    [[-1.2,0xd63a2f],[-0.35,0xf2b705],[0.5,0x2e9bd6]].forEach(function(q){
      cone(g,0.42,0.34,q[1],q[0],0.72,-0.45,9);
      cyl(g,0.035,0.035,0.62,0x5a3a26,q[0],0.4,-0.45,5);});
    box(g,1.1,0.32,0.45,0xf0be2e,-0.7,0.35,1.15,0.3);
    box(g,1.1,0.32,0.45,0xe85d9e,0.15,0.35,1.35,-0.25);
    box(g,1.7,0.5,0.8,0x7a5a38,-1.5,0.5,-1.55);
    cone(g,0.95,0.55,0x9a7b4f,-1.5,1.0,-1.55,4).rotation.y=Math.PI/4;
  }
  else if(type==="nglambor"){
    box(g,4.6,0.22,1.4,0x0b5e7a,0,0.12,1.85);
    box(g,4.6,0.24,1.3,0x1fbfae,0,0.15,0.7);
    box(g,4.6,0.26,1.1,0xead9b0,0,0.17,-0.5);
    box(g,4.6,0.3,1.2,0x3f6b34,0,0.2,-1.65);
    [[-1.5,1.9],[1.4,2.0]].forEach(function(q){
      var isl2=cone(g,0.85,1.15,0x4a423c,q[0],0.55,q[1],11);isl2.scale.z=0.75;
      var cap=cone(g,0.6,0.8,0x3f8f3a,q[0],1.05,q[1],11);cap.scale.z=0.75;});
    box(g,0.09,0.09,2.6,0x222222,1.15,1.25,0.55).rotation.x=0.5;
    box(g,1.15,0.3,0.45,0x14b8a6,-0.5,0.35,1.0,0.3);
    box(g,0.9,0.45,0.7,0xf6e7c8,-1.6,0.55,-1.55);
    cone(g,0.72,0.5,0xb65a32,-1.6,1.05,-1.55,4).rotation.y=Math.PI/4;
    box(g,0.55,0.85,0.14,0x14532d,0.6,0.75,-0.9);
    box(g,0.16,0.85,0.16,0xf2b705,0.25,0.75,-0.9);
    box(g,0.16,0.85,0.16,0x111827,0.95,0.75,-0.9);
  }
  else if(type==="siung"){
    box(g,4.6,0.22,1.4,0x0b5e7a,0,0.12,1.85);
    box(g,4.6,0.24,1.2,0x1fbfae,0,0.15,0.75);
    box(g,4.6,0.26,1.1,0xead9b0,0,0.17,-0.4);
    box(g,4.6,0.3,1.3,0x3f8f3a,0,0.2,-1.6);
    [[-1.8,0.9],[1.8,0.9]].forEach(function(q){
      var k=cone(g,0.85,2.1,0x8a6f4d,q[0],1.05,q[1],8);k.scale.z=0.75;
      var cap=sph(g,0.55,0x3f6b34,q[0],2.05,q[1]);cap.scale.y=0.45;});
    box(g,0.08,1.5,0.08,0xd63a2f,-1.35,1.0,0.75);
    cone(g,0.62,0.45,0xf2b705,0,0.55,-0.35,10);
    box(g,0.95,0.42,0.7,0xf6e7c8,-1.5,0.5,-1.6);
    cone(g,0.72,0.5,0xb65a32,-1.5,0.95,-1.6,4).rotation.y=Math.PI/4;
    cone(g,0.55,0.85,0xff8a3c,1.45,0.62,-1.45,4).rotation.y=Math.PI/4;
  }
  else if(type==="ngobaran"){
    box(g,4.6,0.22,1.3,0x0e4d6b,0,0.12,1.9);
    box(g,4.6,0.24,1.1,0x5fae2e,0,0.15,0.85);
    box(g,4.6,0.26,0.9,0xf2e6cc,0,0.17,-0.05);
    box(g,4.6,0.3,1.6,0xcbb59a,0,0.2,-1.25);
    [[1.15,-1.15],[1.85,-1.15]].forEach(function(q){
      var tw=cone(g,0.42,1.7,0xc94f38,q[0],1.05,q[1],4);tw.rotation.y=Math.PI/4;});
    box(g,0.7,0.5,0.5,0x1e1a17,1.5,0.45,-1.15);
    var dr=cone(g,0.4,1.3,0x8a8378,-1.6,0.85,-0.9,6);dr.rotation.z=0.5;
    box(g,0.95,0.42,0.7,0xf6e7c8,-0.4,0.5,-1.55);
    cone(g,0.6,0.5,0x2e9bd6,-0.4,0.95,-1.55,8);
    sph(g,0.34,0x3f6b34,0.35,0.75,-1.6);
  }
  else if(type==="sikunir"){
    cone(g,2.7,2.6,0x2da35e,0,1.3,0,12); cone(g,1.7,1.9,0x3fbf72,1.5,0.95,0.9,10);
    var sunBall=sph(g,0.55,0xffc531,-1.7,3.1,-0.8);
    sunBall.material=new THREE.MeshStandardMaterial({color:0xffc531,emissive:0xff9a00,emissiveIntensity:0.85,roughness:0.4});
    box(g,1.5,0.16,0.16,0x8a5a34,0,2.75,0.4);
  }
  else if(type==="lake"||type==="lake2"){
    var lk=cyl(g,2.2,2.35,0.34,type==="lake"?0x2dd4bf:0x1d9fd1,0,0.2,0,26); lk.scale.z=0.72;
    cone(g,1.5,1.9,0x2da35e,-2.2,0.95,-1.1,9); cone(g,1.25,1.6,0x1f9d63,2.3,0.8,-1.0,9);
    cone(g,0.9,1.2,0x3fbf72,0.4,0.6,-1.7,9);
  }
  else if(type==="temple"){
    var tw=function(x,z,h,rr){var c=cyl(g,rr*0.4,rr,h,0x8d8378,x,h/2,z,4);c.rotation.y=Math.PI/4;
      var t=cone(g,rr*0.5,h*0.32,0x6f665b,x,h+h*0.15,z,4);t.rotation.y=Math.PI/4;};
    tw(0,0,2.6,0.85); tw(-1.4,0.5,1.9,0.62); tw(1.4,0.5,1.9,0.62);
    box(g,4.2,0.24,3,0x9fd8a8,0,0.12,0.2);
  }
  else if(type==="crater"){
    cyl(g,1.7,2.6,1.15,0xd9c9a8,0,0.58,0,20);
    var pool2=cyl(g,1.45,1.45,0.18,0xe7f5c8,0,1.18,0,20);
    pool2.material=new THREE.MeshStandardMaterial({color:0xd9f99d,emissive:0xa3b86b,emissiveIntensity:0.35,roughness:0.4});
    for(var i=0;i<3;i++){var st=sph(g,0.34+i*0.12,0xffffff,-0.4+i*0.45,1.75+i*0.42,0);
      st.material=new THREE.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:0.8-i*0.16,roughness:1}); st.castShadow=false;}
  }
  else if(type==="nepal"){
    for(var r2=0;r2<4;r2++)for(var c2=0;c2<4-r2;c2++){
      var hx=-1.7+c2*1.05+r2*0.5,hz=1.2-r2*0.85,hy=0.35+r2*0.62;
      box(g,0.82,0.66,0.72,[0xff5a3c,0xf59e0b,0x38bdf8,0x34d399,0xf472b6][(r2+c2)%5],hx,hy,hz);
      var rf=cone(g,0.6,0.42,0x7c2d12,hx,hy+0.53,hz,4); rf.rotation.y=Math.PI/4;
    }
    cone(g,2.4,2.4,0x2da35e,0.6,1.0,-2.2,10);
  }
  else if(type==="kawahputih"){
    cyl(g,1.9,3.0,1.7,0xe8e2d4,0,0.85,0,22);
    var kw=cyl(g,1.62,1.62,0.2,0xa7f3d0,0,1.72,0,22);
    kw.material=new THREE.MeshStandardMaterial({color:0x99f6e4,emissive:0x5eead4,emissiveIntensity:0.3,roughness:0.3});
    cone(g,0.9,1.6,0x1f9d63,-2.5,0.8,1.0,8); cone(g,0.75,1.35,0x2da35e,2.6,0.68,0.9,8);
    var sb=sph(g,0.45,0xffc531,2.0,3.1,-1.2);
    sb.material=new THREE.MeshStandardMaterial({color:0xffc531,emissive:0xff9a00,emissiveIntensity:0.8,roughness:0.4});
  }
  else if(type==="lembang"){
    cone(g,1.9,2.4,0x5b8c5a,-1.1,1.2,-0.9,14); cyl(g,0.55,0.55,0.2,0x8d8378,-1.1,2.42,-0.9,14);
    box(g,1.5,1.0,1.2,0xffffff,1.5,0.5,0.5); var fr=cone(g,1.15,0.8,0xb45309,1.5,1.4,0.5,4); fr.rotation.y=Math.PI/4;
    for(var i=0;i<5;i++){var fl=sph(g,0.17,[0xf472b6,0xffc531,0xff5a3c,0xa78bfa,0xffffff][i],-0.4+i*0.55,0.32,1.6);}
  }
  else if(type==="tea"){
    for(var i=0;i<4;i++){var hill=sph(g,1.9-i*0.28,0x2da35e,0,0.1,-1.5+i*0.95); hill.scale.set(1.5,0.42,0.62);}
    for(var j=0;j<6;j++) sph(g,0.2,0x1f9d63,-2+j*0.8,0.62,1.5);
  }
  else if(type==="braga"){
    var bc=[0xf3e5cf,0xe8dcc4,0xf7ead2,0xe5d3b3];
    for(var i=0;i<4;i++){var bh=1.7+((i*53)%10)/8;
      box(g,1.05,bh,1.2,bc[i],-1.8+i*1.2,bh/2,-0.6);
      box(g,1.15,0.18,1.3,0x7c2d12,-1.8+i*1.2,bh+0.09,-0.6);
      box(g,0.6,0.8,0.08,0x0e7c8c,-1.8+i*1.2,0.42,0.02);}
    box(g,5.2,0.14,1.4,0x9ca3af,0,0.08,1.0);
  }
  else if(type==="snorkel"||type==="coral"){
    var w=cyl(g,2.5,2.65,0.3,0x22d3ee,0,0.16,0,26); w.scale.z=0.75;
    var isl=sph(g,1.15,0xf6dc9f,-1.5,0.22,-0.7); isl.scale.set(1.25,0.42,0.85);
    palm(g,-1.7,-0.8,0.95); palm(g,-1.1,-0.4,0.7);
    [[0.7,0.7,0xff5a3c],[1.35,0.25,0xf472b6],[0.2,1.15,0xf59e0b],[1.7,0.95,0xa78bfa]].forEach(function(p){
      cone(g,0.3,0.62,p[2],p[0],0.42,p[1],7); sph(g,0.2,p[2],p[0]+0.26,0.34,p[1]+0.14);});
    var ring=add(g,new THREE.TorusGeometry(0.34,0.13,8,18),mat(0xff5a3c,0.55),0.95,0.42,-0.75);
    ring.rotation.x=Math.PI/2.4;
  }
  else if(type==="shark"){
    var sp=cyl(g,2.1,2.25,0.42,0x1d9fd1,0,0.22,0,24); sp.scale.z=0.74;
    var fin=cone(g,0.42,0.95,0x64748b,0.2,0.72,0,4); fin.scale.z=0.28; fin.rotation.z=-0.25;
    var fin2=cone(g,0.3,0.7,0x64748b,-1.15,0.6,0.5,4); fin2.scale.z=0.28;
    box(g,4.6,0.18,0.7,0x8a5a34,0,0.5,1.55);
  }
  else if(type==="island"){
    var is2=sph(g,1.9,0xf6dc9f,0,0.1,0); is2.scale.set(1.3,0.45,0.9);
    var gr=sph(g,1.55,0x3fbf72,0,0.34,0); gr.scale.set(1.25,0.45,0.85);
    palm(g,-0.7,-0.3,1.05); palm(g,0.75,0.25,0.85); palm(g,0.1,-0.75,0.7);
    box(g,1.5,0.36,0.55,0x0e7c8c,1.9,0.3,1.25,0.6);
  }
  else if(type==="museum"){
    box(g,3.6,1.7,2.0,0xf3e5cf,0,0.85,-0.7);
    box(g,3.9,0.3,2.3,0x7c3aed,0,1.85,-0.7);
    box(g,1.5,0.62,0.75,0xff5a3c,0,0.55,1.35);
    box(g,0.85,0.5,0.68,0x38bdf8,-0.08,1.08,1.35);
    [[-0.5,1.76],[0.5,1.76],[-0.5,0.94],[0.5,0.94]].forEach(function(p){
      var wh=cyl(g,0.21,0.21,0.14,0x1f2937,p[0],0.24,p[1],12); wh.rotation.x=Math.PI/2;});
  }
  else if(type==="ferris"){
    var wheel=add(g,new THREE.TorusGeometry(1.55,0.09,8,28),mat(0xdb2777,0.55),0,2.15,0);
    for(var i=0;i<8;i++){var a=i/8*Math.PI*2;
      box(g,0.42,0.42,0.42,[0xffc531,0x38bdf8,0x34d399,0xf472b6][i%4],Math.cos(a)*1.55,2.15+Math.sin(a)*1.55,0);
      var spoke=cyl(g,0.035,0.035,1.55,0x9ca3af,Math.cos(a)*0.78,2.15+Math.sin(a)*0.78,0,5);
      spoke.rotation.z=a+Math.PI/2;}
    var legL=cyl(g,0.07,0.07,2.3,0x64748b,-0.62,1.05,0,6); legL.rotation.z=0.3;
    var legR=cyl(g,0.07,0.07,2.3,0x64748b,0.62,1.05,0,6); legR.rotation.z=-0.3;
  }
  else if(type==="flower"){
    box(g,1.7,1.25,1.3,0xffffff,0,0.63,-1.0);
    var froof=cone(g,1.35,0.95,0xdb2777,0,1.72,-1.0,4); froof.rotation.y=Math.PI/4;
    var fc=[0xf472b6,0xffc531,0xff5a3c,0xa78bfa,0xffffff,0x38bdf8];
    for(var r3=0;r3<3;r3++)for(var c3=0;c3<6;c3++)
      sph(g,0.19,fc[(r3+c3)%6],-1.9+c3*0.76,0.3,0.35+r3*0.72);
  }
  else if(type==="apple"){
    for(var i=0;i<3;i++){var tx=-1.5+i*1.5;
      cyl(g,0.11,0.15,1.15,0x8a5a34,tx,0.58,0,7);
      sph(g,0.78,0x1f9d63,tx,1.55,0);
      for(var j=0;j<6;j++){var aa=j/6*Math.PI*2;
        sph(g,0.13,0xef4444,tx+Math.cos(aa)*0.66,1.45+Math.sin(aa*2)*0.28,Math.sin(aa)*0.66);}}
  }
  else if(type==="bromo"){
    cyl(g,1.15,3.1,3.1,0x9a7b5f,0,1.55,0,22);
    cyl(g,1.18,1.18,0.34,0x3b332c,0,3.12,0,22);
    var gv=cyl(g,0.72,0.72,0.14,0xff7a2f,0,3.3,0,18);
    gv.material=new THREE.MeshStandardMaterial({color:0xff7a2f,emissive:0xff5a1f,emissiveIntensity:0.9,roughness:0.5});
    cone(g,1.35,2.5,0x2da35e,-3.1,1.25,1.2,9); cone(g,0.95,1.8,0x1f9d63,3.2,0.9,1.5,9);
    for(var i=0;i<4;i++){var pf2=sph(g,0.42+i*0.16,0xffffff,0.25*i,3.85+i*0.55,-0.12*i);
      pf2.material=new THREE.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:0.75-i*0.13,roughness:1}); pf2.castShadow=false;}
  }
  else if(type==="viewpoint"){
    cone(g,2.3,2.5,0x5b8c5a,0,1.25,-0.5,11);
    box(g,2.0,0.22,1.1,0x8a5a34,0,2.35,0.35);
    box(g,0.95,0.5,0.6,0xf59e0b,1.65,0.42,1.45,-0.5); box(g,0.7,0.42,0.55,0x334155,1.65,0.85,1.45,-0.5);
    var sb2=sph(g,0.42,0xffc531,-1.9,3.2,-1.1);
    sb2.material=new THREE.MeshStandardMaterial({color:0xffc531,emissive:0xff9a00,emissiveIntensity:0.85,roughness:0.4});
  }
  else if(type==="sandsea"){
    for(var i=0;i<4;i++){var dune=sph(g,1.7,0xe7d3ac,-2.1+i*1.45,0.05,(i%2?0.65:-0.55)); dune.scale.set(1.25,0.34,0.8);}
    box(g,1.0,0.52,0.62,0xff5a3c,0.4,0.55,0.9,0.4); box(g,0.72,0.44,0.56,0xffffff,0.4,1.0,0.9,0.4);
    cone(g,1.15,2.0,0x9a7b5f,-2.3,1.0,-1.5,10);
  }
  else if(type==="savanna"){
    for(var i=0;i<4;i++){var hv=sph(g,1.75,0x4ade80,-2.2+i*1.5,0.02,(i%2?0.7:-0.6)); hv.scale.set(1.3,0.42,0.85);}
    cyl(g,0.09,0.13,1.0,0x8a5a34,0.8,0.75,0.6,6); sph(g,0.55,0x1f9d63,0.8,1.5,0.6);
    cyl(g,0.09,0.13,0.85,0x8a5a34,-1.3,0.65,-0.2,6); sph(g,0.45,0x2da35e,-1.3,1.3,-0.2);
  }
  else if(type==="waterfall"){
    box(g,3.8,2.9,1.1,0x6f665b,0,1.45,-1.25);
    box(g,3.8,0.5,1.3,0x2da35e,0,3.05,-1.25);
    for(var i=0;i<5;i++){
      var fall=box(g,0.5,2.7,0.16,0x7dd3fc,-1.45+i*0.73,1.45,-0.62);
      fall.material=new THREE.MeshStandardMaterial({color:0x7dd3fc,transparent:true,opacity:0.85,roughness:0.25});}
    var wp=cyl(g,2.0,2.15,0.28,0x22d3ee,0,0.16,0.85,24); wp.scale.z=0.62;
    cone(g,0.85,1.5,0x1f9d63,-2.5,0.75,0.4,8); cone(g,0.7,1.25,0x2da35e,2.55,0.63,0.3,8);
  }
  else if(type==="ulundanu"){
    var dl=cyl(g,2.6,2.75,0.3,0x1d9fd1,0,0.16,0.5,26); dl.scale.z=0.72;
    box(g,1.7,0.5,1.7,0x8d8378,0,0.42,-0.5);
    for(var i=0;i<5;i++){
      var tw2=box(g,1.35-i*0.2,0.34,1.35-i*0.2,0x5b3a1e,0,0.85+i*0.52,-0.5);
      var rf2=cone(g,1.0-i*0.15,0.5,0x2f2a26,0,1.22+i*0.52,-0.5,4); rf2.rotation.y=Math.PI/4;}
    cone(g,1.4,2.2,0x2da35e,-2.7,1.1,-1.4,9); cone(g,1.15,1.8,0x1f9d63,2.8,0.9,-1.3,9);
  }
  else if(type==="tanahlot"){
    var tw3=cyl(g,2.5,2.65,0.3,0x1d9fd1,0,0.16,0.4,26); tw3.scale.z=0.75;
    cone(g,1.25,1.7,0x6f665b,0,0.85,-0.4,9);
    box(g,1.0,0.55,1.0,0x5b3a1e,0,1.85,-0.4);
    var trf=cone(g,0.85,0.85,0x2f2a26,0,2.5,-0.4,4); trf.rotation.y=Math.PI/4;
    var trf2=cone(g,0.5,0.6,0x2f2a26,0,3.1,-0.4,4); trf2.rotation.y=Math.PI/4;
  }
  else if(type==="uluwatu"){
    box(g,3.4,2.2,1.8,0x9a7b5f,0,1.1,-0.9);
    var gate=function(x){
      var t=cyl(g,0.34,0.68,2.5,0xb4552d,x,3.35,-0.9,4); t.rotation.y=Math.PI/4; t.scale.z=0.62;
      cone(g,0.32,0.7,0x8a3b1d,x,4.9,-0.9,4);};
    gate(-0.72); gate(0.72);
    var uw=cyl(g,2.3,2.45,0.28,0x22d3ee,0,0.15,1.5,24); uw.scale.z=0.55;
    var sb3=sph(g,0.44,0xff8a3c,2.2,2.6,0.9);
    sb3.material=new THREE.MeshStandardMaterial({color:0xff8a3c,emissive:0xff5a1f,emissiveIntensity:0.8,roughness:0.4});
  }
  else if(type==="gwk"){
    box(g,2.0,1.1,2.0,0xe8e2d4,0,0.55,0);
    cyl(g,0.42,0.62,2.1,0x0e7c8c,0,2.1,0,12);
    sph(g,0.5,0xf2b98a,0,3.45,0);
    cone(g,0.55,0.95,0xffc531,0,4.2,0,8);
    var wingL=box(g,2.0,1.15,0.18,0x0e7c8c,-1.45,2.7,-0.25); wingL.rotation.z=0.5;
    var wingR=box(g,2.0,1.15,0.18,0x0e7c8c,1.45,2.7,-0.25); wingR.rotation.z=-0.5;
  }
  else if(type==="beach"||type==="beach2"||type==="pinkbeach"||type==="jimbaran"){
    var sandC=type==="pinkbeach"?0xfbcfe8:0xf6dc9f;
    var bs=sph(g,2.4,sandC,0,0.02,0.7); bs.scale.set(1.35,0.3,0.85);
    var bw=cyl(g,2.5,2.6,0.26,0x22d3ee,0,0.14,1.9,24); bw.scale.z=0.5;
    box(g,3.6,1.7,0.9,0xe8e2d4,0,0.85,-1.35);
    palm(g,-1.8,-0.2,0.95); palm(g,1.9,-0.35,0.8);
    if(type==="jimbaran"){
      [[-0.9,0.9],[0.85,1.05]].forEach(function(p){
        cyl(g,0.05,0.05,1.05,0x8a5a34,p[0],0.62,p[1],6);
        cone(g,0.72,0.42,0xff5a3c,p[0],1.3,p[1],10);
        box(g,0.85,0.16,0.6,0xffffff,p[0],0.32,p[1]+0.35);});
    } else {
      cone(g,0.72,0.42,type==="pinkbeach"?0xdb2777:0xffc531,0.5,0.95,0.75,10);
      cyl(g,0.05,0.05,0.95,0x8a5a34,0.5,0.5,0.75,6);
    }
  }
  else if(type==="padar"){
    cone(g,1.9,2.9,0x7fb069,-1.3,1.45,-0.7,9);
    cone(g,1.45,2.2,0x2da35e,1.15,1.1,-1.0,9);
    cone(g,1.05,1.6,0x1f9d63,0.2,0.8,0.9,9);
    var pw=cyl(g,2.7,2.85,0.26,0x22d3ee,0,0.12,0.4,26); pw.scale.z=0.78;
  }
  else if(type==="komodo"){
    var dr=new THREE.Group(); dr.position.set(0,0.1,0.5); dr.rotation.y=-0.6; g.add(dr);
    var body=sph(dr,0.72,0x6b7c5e,0,0.42,0); body.scale.set(1.5,0.62,0.72);
    sph(dr,0.38,0x5c6e50,1.2,0.5,0);
    var tail=cone(dr,0.34,1.7,0x6b7c5e,-1.55,0.36,0,8); tail.rotation.z=Math.PI/2.15;
    [[0.62,0.48],[0.62,-0.48],[-0.62,0.48],[-0.62,-0.48]].forEach(function(p){
      cyl(dr,0.12,0.15,0.48,0x5c6e50,p[0],0.2,p[1],6);});
    box(dr,0.55,0.05,0.1,0xef4444,1.72,0.44,0);
    cone(g,1.25,1.9,0x7fb069,-1.9,0.95,-1.2,9); cone(g,0.95,1.45,0x2da35e,2.1,0.73,-1.1,9);
  }
  else if(type==="piaynemo"||type==="kabui"){
    var lg=cyl(g,3.4,3.55,0.3,0x2dd4bf,0,0.14,0,30); lg.scale.z=0.82;
    var karsts=[[-1.7,-1.0,2.6,1.1],[0.35,-1.6,3.2,1.3],[1.95,-0.5,2.2,0.95],[-0.6,0.85,1.9,0.85],[1.45,1.3,1.5,0.72],[-2.3,0.8,1.4,0.65]];
    karsts.forEach(function(k){
      cyl(g,k[3]*0.42,k[3],k[2],0x8a9a7b,k[0],k[2]/2,k[1],9);
      var cap=sph(g,k[3]*0.62,0x1f9d63,k[0],k[2]+0.1,k[1]); cap.scale.y=0.55;});
    if(type==="kabui"){ cyl(g,0.16,0.42,3.1,0x8a9a7b,0.2,1.55,1.9,8); sph(g,0.34,0x1f9d63,0.2,3.25,1.9); }
  }
  else if(type==="lagoon"){
    var lg2=cyl(g,2.5,2.65,0.3,0x22d3ee,0,0.16,0,26); lg2.scale.z=0.8;
    for(var i=0;i<6;i++){var a=i/6*Math.PI*2;
      cone(g,0.85,1.7+((i*29)%10)/9,0x8a9a7b,Math.cos(a)*2.15,0.95,Math.sin(a)*1.65,8);
      sph(g,0.42,0x1f9d63,Math.cos(a)*2.15,1.95+((i*29)%10)/9,Math.sin(a)*1.65);}
  }
  else if(type==="river"){
    box(g,4.6,0.35,3.2,0x2da35e,0,0.18,0);
    var rv=box(g,4.8,0.2,0.95,0x38bdf8,0,0.42,0.25,0.35);
    rv.material=new THREE.MeshStandardMaterial({color:0x38bdf8,emissive:0x0284c7,emissiveIntensity:0.3,roughness:0.25});
    [[-1.8,-1.1],[1.7,-1.15],[-0.4,-1.3],[1.9,1.2],[-1.9,1.25]].forEach(function(p){
      cyl(g,0.09,0.13,1.05,0x8a5a34,p[0],0.85,p[1],6); sph(g,0.58,0x1f9d63,p[0],1.65,p[1]);});
  }
  else if(type==="tomb"){ joglo(g,2.7,0x0a6b3c,0xffffff);
    cyl(g,0.07,0.07,2.0,0xffffff,-1.9,1.0,1.1,7); cone(g,0.26,0.6,0x0a6b3c,-1.9,2.3,1.1,8);
    cyl(g,0.07,0.07,2.0,0xffffff,1.9,1.0,1.1,7); cone(g,0.26,0.6,0x0a6b3c,1.9,2.3,1.1,8);
    box(g,3.6,0.22,2.9,0xd9e8d9,0,0.11,0.3); }
  else if(type==="giri"||type==="muria"){
    cone(g,2.6,2.1,0x2da35e,0,1.05,-0.6,12);
    var top=new THREE.Group(); top.position.set(0,1.95,-0.6); top.scale.setScalar(0.72); g.add(top);
    joglo(top,2.6,0x0a6b3c,0xffffff);
    for(var i=0;i<4;i++) box(g,1.1,0.18,0.5,0xd9c9a8,0,0.28+i*0.46,1.75-i*0.42);
  }
  else if(type==="demakmosque"){
    box(g,3.0,1.25,3.0,0xf3e5cf,0,0.63,0);
    var dr1=cone(g,2.35,1.15,0x5b3a1e,0,1.85,0,4); dr1.rotation.y=Math.PI/4;
    var dr2=cone(g,1.55,1.0,0x5b3a1e,0,2.75,0,4); dr2.rotation.y=Math.PI/4;
    var dr3=cone(g,0.85,0.9,0x7c2d12,0,3.55,0,4); dr3.rotation.y=Math.PI/4;
    cone(g,0.16,0.65,0xffc531,0,4.3,0,8);
    box(g,0.7,1.0,0.1,0x0a6b3c,0,0.5,1.52);
  }
  else if(type==="kudustower"){
    var twr=cyl(g,0.62,0.95,3.9,0xb4552d,0,1.95,-0.5,4); twr.rotation.y=Math.PI/4;
    box(g,1.55,0.5,1.55,0x8a3b1d,0,3.95,-0.5);
    var krf=cone(g,1.0,1.05,0x5b3a1e,0,4.7,-0.5,4); krf.rotation.y=Math.PI/4;
    sph(g,0.34,0xffffff,0,4.0,0.32);
    var side=new THREE.Group(); side.position.set(1.85,0,0.55); side.scale.setScalar(0.78); g.add(side);
    joglo(side,2.4,0x0a6b3c,0xffffff);
  }
  else if(type==="cave"){
    cone(g,2.3,2.4,0x6f665b,0,1.2,-0.5,12);
    var mouth=sph(g,0.85,0x1f2937,0,0.85,0.95); mouth.scale.set(1,1.15,0.5);
    box(g,3.4,0.22,2.2,0xd9c9a8,0,0.11,1.0);
    cone(g,0.7,1.5,0x2da35e,-2.0,0.75,0.4,8); cone(g,0.55,1.2,0x1f9d63,2.0,0.6,0.3,8);
  }
  else if(type==="ampel"){ mosque(g,0x0a6b3c,true); }
  else { mosque(g,0x0e7c8c,false); }
  return g;
}

/* ---------- wilayah: landmark utama + bentuk wilayah + sub-destinasi ---------- */
function regionSpread(id){
  /* wilayah dengan banyak destinasi membuka bentuk 3D jauh lebih besar,
     sub-landmark tersebar, bukan menumpuk di satu lingkaran kecil */
  var n=REGIONS[id].subs.length;
  return n>=20?2.7:n>=12?2.1:n>=8?1.75:n>=5?1.4:1;
}
function shapePoints(id){
  var k=regionSpread(id);
  if(REGIONS[id].shape) return REGIONS[id].shape.map(function(p){return[p[0]*k,p[1]*k];});
  var pts=[],n=12,base=ORDER.indexOf(id)*1.37;
  for(var i=0;i<n;i++){
    var a=i/n*Math.PI*2;
    var rr=(4.55+Math.sin(a*3+base)*0.55+Math.cos(a*2-base)*0.35)*k;
    pts.push([Math.cos(a)*rr*1.12,Math.sin(a)*rr*0.8]);
  }
  return pts;
}
var regionObjs={};
ORDER.forEach(function(id){
  var r=REGIONS[id];
  var root=new THREE.Group(); root.position.set(r.x,0.5,r.z); scene.add(root);
  var disc=add(scene,new THREE.CylinderGeometry(2.25,2.45,0.5,LOWFX?18:22),mat(0xf6dc9f),r.x,0.28,r.z);
  var main=null; /* landmark utama dibangun saat wilayah pertama tampil di mode aktif */
  /* platform bentuk wilayah dibangun saat wilayah pertama dibuka */
  var platWrap=new THREE.Group(); platWrap.position.set(r.x,0,r.z);
  platWrap.visible=false; scene.add(platWrap);
  /* sub-destinasi melingkar di dalam bentuk wilayah */
  var subGroup=new THREE.Group(); subGroup.position.set(r.x,0.72,r.z); subGroup.visible=false; scene.add(subGroup);
  var subObjs=r.subs.map(function(s,i){
    var many=r.subs.length>14,spread=regionSpread(id);
    var rings=many?3:(r.subs.length>7?2:1);
    var ring=i%rings,perRing=Math.ceil(r.subs.length/rings);
    var a=(Math.floor(i/rings)/Math.max(1,perRing))*Math.PI*2-Math.PI/2+0.35+ring*0.3;
    var rr=(rings===1?3.85:(2.7+ring*1.55))*spread;
    var dx=Math.cos(a)*rr,dz=Math.sin(a)*rr*0.72;
    var holder=new THREE.Group(); holder.position.set(dx,0,dz);
    subGroup.add(holder);
    return {holder:holder,dx:dx,dz:dz,delay:Math.min(i,14)*110,type:s.type,
      scale:many?0.64:(r.subs.length>7?0.46:0.52),built:false};
  });
  regionObjs[id]={root:root,main:main,disc:disc,platWrap:platWrap,subGroup:subGroup,subObjs:subObjs,
    pop:0,target:0,from:0,start:0,dur:750,expand:0,expandTarget:0,expandFrom:0,expandStart:0};
});
/* Ziarah Wali Songo: pita rute emas Pantura, timur (1 Ampel) ke barat (9 Gunung Jati),
   Laut Jawa di belakang (utara), panah chevron mengarah ke barat. */
var waliRoute=new THREE.Group();waliRoute.visible=false;scene.add(waliRoute);
(function(){
  var pts=[["surabaya",1],["gresik",2],["gresik",3],["lamongan",4],["tuban",5],["demak",6],["kudus",7],["kudus",8],["cirebon",9]]
    .map(function(a,i){var r=REGIONS[a[0]];
      var off=i===2?[-0.9,1.1]:i===7?[0.9,-1.3]:[0,0];
      return new THREE.Vector3(r.x+off[0],1.05,r.z+off[1]);});
  var gold=new THREE.MeshStandardMaterial({color:0xf5b921,roughness:0.35,metalness:0.25,emissive:0x7a4d00,emissiveIntensity:0.35});
  for(var i=0;i<pts.length-1;i++){var a=pts[i],b=pts[i+1],d=b.clone().sub(a),L=d.length();
    var seg=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.09,L,8),gold);
    seg.position.copy(a).add(b).multiplyScalar(0.5);
    seg.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());waliRoute.add(seg);
    var mid=a.clone().add(b).multiplyScalar(0.5);
    var ch=new THREE.Mesh(new THREE.ConeGeometry(0.34,0.8,4),gold);
    ch.position.copy(mid);ch.position.y=1.25;ch.rotation.z=Math.PI/2;ch.rotation.y=Math.PI/4;waliRoute.add(ch);}
  pts.forEach(function(p){var s=new THREE.Mesh(new THREE.SphereGeometry(0.3,14,10),gold);
    s.position.copy(p);s.position.y=1.2;waliRoute.add(s);});
})();
function easeOutBack(t){var c=1.70158,u=t-1;return 1+(c+1)*u*u*u+c*u*u;}
function applyMode(mode){
  state.mode=mode;waliRoute.visible=(mode==="ziarah");
  var shown=0,now=performance.now();
  ORDER.forEach(function(id){
    var o=regionObjs[id];
    var show=mode==="all"||REGIONS[id].modes.indexOf(mode)>=0;
    if(show)ensureMainLandmark(id);
    o.from=o.pop; o.target=show?1:0; o.dur=show?750:460;
    o.start=now+(show?100+shown*55:ORDER.indexOf(id)*35);
    if(show)shown++;
    if(!show&&state.expanded===id)collapseRegion(id);
  });
}
function ensureMainLandmark(id){
  var o=regionObjs[id];if(!o||o.main)return;
  o.main=buildLandmark(REGIONS[id].main.type);o.main.scale.setScalar(0.82);o.root.add(o.main);
}
function ensureSubLandmarks(id){
  var o=regionObjs[id];if(!o||o.subsBuilt)return;o.subsBuilt=true;
  ensureMainLandmark(id);
  if(!o.platBuilt){o.platBuilt=true;
    var r=REGIONS[id],pts=shapePoints(id),sh=new THREE.Shape();
    pts.forEach(function(pt,i){ if(i===0)sh.moveTo(pt[0],-pt[1]); else sh.lineTo(pt[0],-pt[1]); });
    sh.closePath();
    var plat=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:0.34,bevelEnabled:false}),
      new THREE.MeshStandardMaterial({color:r.modes.indexOf("ziarah")>=0?0xbbf7d0:0xfde68a,
        roughness:0.9,transparent:true,opacity:0.96}));
    plat.rotation.x=-Math.PI/2;plat.position.y=0.32;
    plat.receiveShadow=true;plat.castShadow=false;o.platWrap.add(plat);
    var linePts=pts.map(function(pt){return new THREE.Vector3(pt[0],0.72,pt[1]);});
    linePts.push(linePts[0].clone());
    o.platWrap.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(linePts),
      new THREE.LineBasicMaterial({color:0xff5a3c,transparent:true,opacity:0.95})));
  }
  o.subObjs.forEach(function(so){
    if(so.built)return;so.built=true;
    var lm=buildLandmark(so.type);lm.scale.setScalar(so.scale);
    if(r.subs.length>14){
      /* wilayah besar: landmark mini cukup siluetnya — simpan 7 mesh
         terbesar saja agar peta depan tetap ringan di 44 destinasi */
      var meshes=[];lm.traverse(function(o){o.castShadow=false;if(o.isMesh)meshes.push(o);});
      if(meshes.length>7){
        meshes.forEach(function(o){
          o.geometry.computeBoundingBox();
          var bb=o.geometry.boundingBox;
          o.userData._vol=Math.abs((bb.max.x-bb.min.x)*(bb.max.y-bb.min.y)*(bb.max.z-bb.min.z));});
        meshes.sort(function(a,b){return b.userData._vol-a.userData._vol;});
        meshes.slice(7).forEach(function(o){if(o.parent)o.parent.remove(o);});
      }
    }
    so.holder.add(lm);
    var sd=add(so.holder,new THREE.CylinderGeometry(1.35,1.45,0.24,LOWFX?14:20),mat(0xffffff),0,0.02,0);
    sd.castShadow=false;
  });
}
function expandRegion(id){
  ensureSubLandmarks(id);
  if(state.expanded&&state.expanded!==id)collapseRegion(state.expanded);
  state.expanded=id;
  var o=regionObjs[id];
  o.expandFrom=o.expand; o.expandTarget=1; o.expandStart=performance.now();
}
function collapseRegion(id){
  var o=regionObjs[id]; if(!o)return;
  o.expandFrom=o.expand; o.expandTarget=0; o.expandStart=performance.now();
  if(state.expanded===id)state.expanded=null;
}

/* ---------- penjelajah: chibi traveller (plan decision 7) ----------
   Proportions follow the C04 chibi kit (big round head, short body). Built here in code because the C04 GLB
   is not in this file yet; same joints and names as before, so the walk/idle in animate() still drive it. */
var avatar=new THREE.Group(); avatar.scale.setScalar(1.22); scene.add(avatar);
var avBody,avLegL,avLegR,avArmL,avArmR;
(function buildAvatar(){
  function sm(c,r){return new THREE.MeshStandardMaterial({color:c,roughness:r==null?0.7:r,metalness:0});}
  var SKIN=sm(0xf2c9a5,0.75),HAIR=sm(0x4a2c22,0.55),TOP=sm(0xff5a3c,0.8),SHORT=sm(0x23305e,0.85),SHOE=sm(0xffffff,0.6),
      SOLE=sm(0xffc531,0.6),CAP=sm(0x0e7c8c,0.7),PACK=sm(0xffc531,0.7),EYE=sm(0x3a1d0e,0.3),WHITE=sm(0xffffff,0.3),BLUSH=sm(0xff9fae,0.9);
  BLUSH.transparent=true;BLUSH.opacity=0.6;
  function leg(x){
    var g=new THREE.Group();g.position.set(x,0.72,0);avatar.add(g);
    add(g,new THREE.CapsuleGeometry(0.115,0.36,4,10),SHORT,0,-0.28,0);
    add(g,new THREE.CapsuleGeometry(0.1,0.2,4,10),SKIN,0,-0.52,0);
    var s=add(g,new THREE.CapsuleGeometry(0.12,0.16,4,10),SHOE,0,-0.66,0.06);s.rotation.x=Math.PI/2;
    add(g,new THREE.BoxGeometry(0.24,0.05,0.4),SOLE,0,-0.72,0.06);
    return g;
  }
  avLegL=leg(-0.15);avLegR=leg(0.15);
  avBody=new THREE.Group();avBody.position.y=0.72;avatar.add(avBody);
  var torso=add(avBody,new THREE.CapsuleGeometry(0.27,0.26,6,14),TOP,0,0.34,0);torso.scale.set(1,1,0.8);
  add(avBody,new THREE.CylinderGeometry(0.27,0.29,0.12,16),SHORT,0,0.06,0);
  var pk=add(avBody,new THREE.BoxGeometry(0.42,0.46,0.2),PACK,0,0.38,-0.3);
  add(avBody,new THREE.BoxGeometry(0.3,0.16,0.06),sm(0xe0a400,0.7),0,0.3,-0.42);
  function arm(x){
    var g=new THREE.Group();g.position.set(x,0.56,0);avBody.add(g);
    add(g,new THREE.CapsuleGeometry(0.095,0.1,4,10),TOP,0,-0.06,0);
    add(g,new THREE.CapsuleGeometry(0.075,0.26,4,10),SKIN,0,-0.26,0);
    add(g,new THREE.SphereGeometry(0.09,12,10),SKIN,0,-0.45,0);
    return g;
  }
  avArmL=arm(-0.36);avArmR=arm(0.36);
  add(avBody,new THREE.CylinderGeometry(0.09,0.1,0.1,12),SKIN,0,0.66,0);
  var head=new THREE.Group();head.position.y=1.12;avBody.add(head);
  var hd=add(head,new THREE.SphereGeometry(0.5,32,24),SKIN,0,0,0);hd.scale.set(1,0.93,0.95);
  var hair=add(head,new THREE.SphereGeometry(0.53,32,18,0,Math.PI*2,0,1.45),HAIR,0,0.04,-0.03);hair.rotation.x=-0.38;
  var fr=add(head,new THREE.SphereGeometry(0.42,24,12,0,Math.PI*2,0,1.15),HAIR,0,0.2,0.11);fr.scale.set(1.15,0.55,1.05);
  var cap=add(head,new THREE.SphereGeometry(0.54,28,12,0,Math.PI*2,0,1.05),CAP,0,0.1,-0.02);
  var brim=add(head,new THREE.CylinderGeometry(0.32,0.32,0.04,20,1,false,-Math.PI/2,Math.PI),CAP,0,0.3,0.3);brim.rotation.x=0.18;
  var tail=add(head,new THREE.CapsuleGeometry(0.12,0.38,4,10),HAIR,0,-0.05,-0.56);tail.rotation.x=0.85;
  [-1,1].forEach(function(sx){
    var ew=add(head,new THREE.SphereGeometry(0.1,16,12),WHITE,sx*0.18,-0.03,0.42);ew.scale.set(1,1.15,0.5);
    var ir=add(head,new THREE.SphereGeometry(0.075,14,12),EYE,sx*0.18,-0.035,0.455);ir.scale.set(1,1.1,0.45);
    add(head,new THREE.SphereGeometry(0.025,8,6),WHITE,sx*0.18+0.025,0.01,0.49);
    var bl=add(head,new THREE.SphereGeometry(0.07,10,8),BLUSH,sx*0.3,-0.16,0.36);bl.scale.set(1.3,0.6,0.4);bl.castShadow=false;
  });
  var mouth=add(head,new THREE.TorusGeometry(0.06,0.014,6,14,Math.PI),EYE,0,-0.2,0.44);mouth.rotation.z=Math.PI;
})();
avatar.position.set(-1,0.85,15.5); avatar.rotation.y=Math.PI;
/* library traveller swap: the C04 chibi (front-v3-traveller.js) replaces the stand-in once it arrives.
   The stand-in's joints stay (hidden), so animate() still runs unchanged; the C04 walk/idle clips play from scene.onBeforeRender. */
SF.trav=null;
SF.useTraveller=function(make){
  var tv=make(THREE),sc=avatar.scale.x,bb=new THREE.Box3().setFromObject(avatar),h=(bb.max.y-bb.min.y)/sc;
  var S=(h>0.5&&h<5?h:2.3)/tv.height;tv.mesh.scale.setScalar(S);
  avatar.children.forEach(function(ch){ch.visible=false;});avatar.add(tv.mesh);
  var prev=new THREE.Vector3().copy(avatar.position),last=performance.now(),ob=scene.onBeforeRender;
  scene.onBeforeRender=function(){if(typeof ob==="function")ob.apply(this,arguments);
    var now=performance.now(),dt=Math.min(0.05,(now-last)/1000);last=now;if(dt<=0)return;
    var walking=!!travel&&!travel.overview,dx=avatar.position.x-prev.x,dz=avatar.position.z-prev.z;prev.copy(avatar.position);
    var sp=Math.sqrt(dx*dx+dz*dz)/dt,rate=sp/(tv.walkSpeed*S*avatar.scale.x);
    tv.tick(dt,walking,walking?rate:1,REDUCED&&!walking);};
  SF.trav=tv;SF.stats.traveller={tris:Math.round(tv.tris),height:+h.toFixed(2)};
};


/* Duet chibi rig (dark overshirt+glasses) — same size as current avatar:
   measured bbox height of procedural avatar, chibi is 1.25m at scale 1. */
var _chibiGltf=null,_chibiLoading=false;
function loadChibiAvatar(){
  if(_chibiLoading||_chibiGltf||!THREE.GLTFLoader)return;_chibiLoading=true;
  new THREE.GLTFLoader().load("assets/chibi_rig_lite.glb?v="+SF.version,function(gltf){
    _chibiGltf=gltf;window.__chibiGltf=gltf;
    var sc=avatar.scale.x,bb=new THREE.Box3().setFromObject(avatar),h=(bb.max.y-bb.min.y)/sc;
    if(!(h>0.5&&h<5))h=2.5;
    var root=gltf.scene,S=h/1.25;root.scale.setScalar(S);
    avatar.children.forEach(function(ch){ch.visible=false;});avatar.add(root);
    var mixer=new THREE.AnimationMixer(root),actions={};
    gltf.animations.forEach(function(c){actions[c.name]=mixer.clipAction(c);});
    var cur=null;
    function play(name,rate){
      if(cur!==name){if(actions[cur])actions[cur].fadeOut(0.18);
        if(actions[name])actions[name].reset().fadeIn(0.18).play();cur=name;}
      if(actions[name])actions[name].timeScale=Math.max(0.4,Math.min(2.5,rate||1));
    }
    play("idle",1);
    var prev=new THREE.Vector3().copy(avatar.position),last=performance.now(),ob=scene.onBeforeRender;
    scene.onBeforeRender=function(){if(typeof ob==="function")ob.apply(this,arguments);
      var now=performance.now(),dt=Math.min(0.05,(now-last)/1000);last=now;if(dt<=0)return;
      var dx=avatar.position.x-prev.x,dz=avatar.position.z-prev.z;prev.copy(avatar.position);
      var sp=Math.sqrt(dx*dx+dz*dz)/dt,walking=sp>0.15;
      play(walking?"walk":"idle",walking?sp/(0.189*S*avatar.scale.x):1);
      mixer.update(dt);};
    SF.stats.chibi={height:+h.toFixed(2),scale:+S.toFixed(2),clips:Object.keys(actions)};
  },undefined,function(){_chibiLoading=false;/* keep procedural avatar */});
}

var stones=new THREE.Group(); scene.add(stones);
/* SF: stepping stones share one geometry and two materials (the old code made 29 new ones per walk and never freed them) */
var sfStoneG=new THREE.CylinderGeometry(0.62,0.72,0.22,9),sfStoneM=[new THREE.MeshStandardMaterial({color:0xffd76a,roughness:0.6}),new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.6})];
function buildStones(curve){
  clearStones();
  for(var i=1;i<30;i++){
    var p=curve.getPoint(i/30);
    var s=new THREE.Mesh(sfStoneG,sfStoneM[i%2]);
    s.position.set(p.x,Math.max(0.05,p.y-0.14),p.z); s.receiveShadow=true; stones.add(s);
  }
}
function clearStones(){while(stones.children.length)stones.remove(stones.children[0]);}

/* ---------- kamera & perjalanan ---------- */
/* Overview: fit seluruh Indonesia (semua pin kota utama) ke area peta yang
   benar-benar terlihat — di atas panel bawah (mobile) / di kiri panel (desktop),
   di bawah nav. Solver proyeksi iteratif: geser pusat + jarak sampai bbox
   kepulauan pas di rect target. */
function overviewCam(){
  var W=innerWidth,H=innerHeight,mobile=W<760;
  var bounds=state.mode==="ziarah"?[-38,22,-3,18]:[-45,45,-21,17];
  var panelEl=document.getElementById("panel"),navEl2=document.getElementById("nav");
  var pr=panelEl?panelEl.getBoundingClientRect():null;
  var nr=navEl2&&navEl2.children.length?navEl2.getBoundingClientRect():null;
  var tx0=8,ty0=(nr?nr.bottom:(mobile?178:128))+8,tx1=W-8,ty1=H-8;
  if(mobile){if(pr&&pr.height>40&&pr.top<H)ty1=Math.min(ty1,pr.top-6);}
  else if(pr&&pr.width>40)tx1=Math.min(tx1,pr.left-14);
  if(tx1-tx0<200)tx1=W-8;
  if(ty1-ty0<120)ty1=H-8;
  var el=(mobile?56:48)*Math.PI/180,sinEl=Math.sin(el),cosEl=Math.cos(el);
  var fov=(W/H<0.7?64:W/H<1.1?54:46)*Math.PI/180;
  var tanV=Math.tan(fov/2),tanH=tanV*W/H;
  var cx=(bounds[0]+bounds[1])/2,cz=(bounds[2]+bounds[3])/2,d=150;
  function proj(x,y,z){
    var vx=x-cx,vy=y-d*sinEl,vz=z-(cz+d*cosEl);
    var camy=vy*cosEl-vz*sinEl,depth=-(vy*sinEl+vz*cosEl);
    return[(vx/(depth*tanH)*0.5+0.5)*W,(-camy/(depth*tanV)*0.5+0.5)*H];
  }
  for(var it=0;it<36;it++){
    var minX=1e9,maxX=-1e9,minY=1e9,maxY=-1e9;
    [bounds[0],bounds[1]].forEach(function(x){[bounds[2],bounds[3]].forEach(function(z){
      [0,6.5].forEach(function(y){var p=proj(x,y,z);
        if(p[0]<minX)minX=p[0];if(p[0]>maxX)maxX=p[0];
        if(p[1]<minY)minY=p[1];if(p[1]>maxY)maxY=p[1];});});});
    d*=Math.max((maxX-minX)/(tx1-tx0),(maxY-minY)/(ty1-ty0));
    var wpp=2*d*tanV/H;
    cx+=((minX+maxX)/2-(tx0+tx1)/2)*wpp;
    cz+=((minY+maxY)/2-(ty0+ty1)/2)*wpp/sinEl;
  }
  return{pos:new THREE.Vector3(cx,d*sinEl,cz+d*cosEl),look:new THREE.Vector3(cx,0,cz)};
}
function regionCam(id){
  var r=REGIONS[id];
  if(id==="jogja"&&innerWidth<760)return{pos:new THREE.Vector3(r.x+0.5,54,r.z+42),look:new THREE.Vector3(r.x+0.5,0,r.z+10.5)};
  var wide=(innerWidth<760?1.18:1)*(0.66+regionSpread(id)*0.36);
  return{pos:new THREE.Vector3(r.x+3.5*wide,13.5*wide,r.z+20*wide),
         look:new THREE.Vector3(r.x,1.6,r.z+(innerWidth<760?6.5*wide:0))};
}
function pointCam(x,z){
  var wide=innerWidth<760?1.15:1;
  return{pos:new THREE.Vector3(x+1.6*wide,5.2*wide,z+8.5*wide),look:new THREE.Vector3(x,1.6,z)};
}
function fitFov(){
  var a=innerWidth/innerHeight;
  camera.fov=a<0.7?64:a<1.1?54:46; camera.aspect=a; camera.updateProjectionMatrix();
}
fitFov();
var _ov=overviewCam();
var camPos=_ov.pos.clone(),camLook=_ov.look.clone();
var userYaw=0,userPitch=0,userZoom=1,travel=null;
function ease(t){return t<0.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;}

function startTravel(toPos,lookAtPos,cam,label,onArrive){
  var from=avatar.position.clone(),dist=from.distanceTo(toPos);
  userYaw=0;userPitch=0;userZoom=1;
  if(dist<1.2||REDUCED){
    avatar.position.copy(toPos);
    avatar.rotation.y=Math.atan2(lookAtPos.x-toPos.x,lookAtPos.z-toPos.z);
    camPos.copy(cam.pos);camLook.copy(cam.look);
    if(onArrive)onArrive();
    return;
  }
  var mid=from.clone().add(toPos).multiplyScalar(0.5);
  var curve=new THREE.QuadraticBezierCurve3(from.clone(),
    new THREE.Vector3(mid.x,1.7,mid.z),toPos.clone());
  buildStones(curve);
  travel={curve:curve,t:0,dur:Math.min(4.2,1.7+dist*0.055),cam:cam,onArrive:onArrive,toPos:toPos,lookAtPos:lookAtPos};
  document.body.classList.add("traveling");
  document.getElementById("travelTitle").textContent="Berjalan ke "+label+"…";
  document.getElementById("travelSub").textContent="Ikuti batu pijakan melintasi miniatur";
  document.getElementById("travelFill").style.width="0%";
}
function finishTravel(){
  if(!travel)return;
  var tr=travel;travel=null;
  if(tr.overview){camPos.copy(tr.toCam);camLook.copy(tr.toLook);}
  else{
    avatar.position.copy(tr.toPos);
    avatar.rotation.y=Math.atan2(tr.lookAtPos.x-tr.toPos.x,tr.lookAtPos.z-tr.toPos.z);
    camPos.copy(tr.cam.pos);camLook.copy(tr.cam.look);
  }
  document.body.classList.remove("traveling");
  setTimeout(clearStones,900);
  if(tr.onArrive)tr.onArrive();
}
document.getElementById("skip").addEventListener("click",finishTravel);
function flyOverview(onArrive){
  var ov=overviewCam();userYaw=0;userPitch=0;userZoom=1;
  if(REDUCED||camPos.distanceTo(ov.pos)<2.5){
    camPos.copy(ov.pos);camLook.copy(ov.look);if(onArrive)onArrive();return;
  }
  travel={overview:true,t:0,dur:2.0,onArrive:onArrive,
    fromCam:camPos.clone(),fromLook:camLook.clone(),toCam:ov.pos,toLook:ov.look};
  document.body.classList.add("traveling");
  document.getElementById("travelTitle").textContent="Kembali melihat seluruh kepulauan…";
  document.getElementById("travelSub").textContent="Seluruh Indonesia, satu miniatur";
  document.getElementById("travelFill").style.width="0%";
}
/* map zoom/pan: only the 3D camera moves, UI (panel/slider/buttons) stays fixed */
var ZOOM_MIN=0.07,ZOOM_MAX=2.4; /* much closer: frame one destination model */
function setMapZoom(z){userZoom=Math.max(ZOOM_MIN,Math.min(ZOOM_MAX,z));}
document.getElementById("mapZoomIn").addEventListener("click",function(){setMapZoom(userZoom*0.66);});
document.getElementById("mapZoomOut").addEventListener("click",function(){setMapZoom(userZoom*1.5);});
document.getElementById("mapFit").addEventListener("click",function(){if(!tour.active)goMenu(state.menu);});
renderer.domElement.addEventListener("dblclick",function(e){if(!tour.active)setMapZoom(userZoom*0.5);});
var dragging=false,lastX=0,lastY=0,mapPointers={},pinchDist=0;
function pointerDist(){var p=Object.keys(mapPointers).map(function(k){return mapPointers[k];});
  return p.length<2?0:Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);}
function clampMapPan(){
  var bx0=-58,bx1=58,bz0=-38,bz1=38;
  if(state.expanded&&REGIONS[state.expanded]){var r=REGIONS[state.expanded];
    bx0=r.x-27;bx1=r.x+27;bz0=r.z-27;bz1=r.z+27;}
  var cx=Math.max(bx0,Math.min(bx1,camLook.x))-camLook.x;
  var cz=Math.max(bz0,Math.min(bz1,camLook.z))-camLook.z;
  camLook.x+=cx;camLook.z+=cz;camPos.x+=cx;camPos.z+=cz;
}
renderer.domElement.addEventListener("pointerdown",function(e){
  if(tour.active)return;
  mapPointers[e.pointerId]={x:e.clientX,y:e.clientY};
  if(Object.keys(mapPointers).length===2)pinchDist=pointerDist();
  dragging=true;lastX=e.clientX;lastY=e.clientY;
  try{renderer.domElement.setPointerCapture(e.pointerId);}catch(err){}
});
function endMapPointer(e){
  delete mapPointers[e.pointerId];
  if(Object.keys(mapPointers).length<2)pinchDist=0;
  if(!Object.keys(mapPointers).length)dragging=false;
  lastX=e.clientX;lastY=e.clientY;
}
renderer.domElement.addEventListener("pointerup",endMapPointer);
renderer.domElement.addEventListener("pointercancel",endMapPointer);
renderer.domElement.addEventListener("pointermove",function(e){
  if(!dragging||travel||tour.active)return;
  if(mapPointers[e.pointerId])mapPointers[e.pointerId]={x:e.clientX,y:e.clientY};
  if(Object.keys(mapPointers).length>=2){
    var d=pointerDist();
    if(pinchDist>0&&d>0)setMapZoom(userZoom*pinchDist/d);
    pinchDist=d;lastX=e.clientX;lastY=e.clientY;return;
  }
  var dx=e.clientX-lastX,dy=e.clientY-lastY;
  lastX=e.clientX;lastY=e.clientY;
  var k=camPos.distanceTo(camLook)*userZoom*0.0016;
  var theta=Math.atan2(camPos.x-camLook.x,camPos.z-camLook.z);
  var rx=Math.cos(theta),rz=-Math.sin(theta);
  var fx=-Math.sin(theta),fz=-Math.cos(theta);
  var mx=(-rx*dx+fx*dy)*k,mz=(-rz*dx+fz*dy)*k;
  camLook.x+=mx;camLook.z+=mz;camPos.x+=mx;camPos.z+=mz;
  clampMapPan();
});
renderer.domElement.addEventListener("wheel",function(e){
  if(tour.active)return;
  e.preventDefault();
  setMapZoom(userZoom*Math.exp(e.deltaY*0.0012));
},{passive:false});
/* stop the page itself pinch-zooming when the gesture starts on the map */
document.getElementById("scene").addEventListener("gesturestart",function(e){e.preventDefault();});
document.getElementById("scene").addEventListener("touchmove",function(e){
  if(e.touches.length>1)e.preventDefault();
},{passive:false});

/* ---------- pin ---------- */
var pinsEl=document.getElementById("pins");
var pinEls={},subPinEls={};
ORDER.forEach(function(id){
  var r=REGIONS[id],n=regionCount(id);
  var b=document.createElement("button");
  b.type="button";b.className="pin";
  b.setAttribute("aria-label","Buka wilayah "+r.name+", "+n+" destinasi");
  b.innerHTML='<span class="tag">'+esc(r.pin||r.name)+(n>1?'<span class="badge">'+n+'</span>':'')+
    '</span><span class="stem"></span><span class="head"></span>';
  b.addEventListener("click",function(){goRegion(id);});
  pinsEl.appendChild(b);pinEls[id]=b;
  subPinEls[id]=[];
  var names=[r.main.name].concat(r.subs.map(function(s){return s.name;}));
  names.forEach(function(nm,idx){
    var sb=document.createElement("button");
    sb.type="button";sb.className="pin sub";sb.style.display="none";
    sb.setAttribute("aria-label","Lihat "+nm);
    sb.innerHTML='<span class="tag">'+esc(nm)+'</span><span class="stem"></span><span class="head"></span>';
    sb.addEventListener("click",function(){goSub(id,idx-1);});
    pinsEl.appendChild(sb);subPinEls[id].push(sb);
  });
});
var projV=new THREE.Vector3(),projV2=new THREE.Vector3();
function placePin(el,x,y,z,big){
  projV.set(x,y,z).project(camera);
  if(projV.z>1||projV.x<-1.05||projV.x>1.05||projV.y<-1.05||projV.y>1.05){el.style.display="none";return null;}
  el.style.display="flex";
  var px=(projV.x*0.5+0.5)*innerWidth,py=(-projV.y*0.5+0.5)*innerHeight;
  el.style.left=px+"px";
  el.style.top=py+"px";
  var dist=camera.position.distanceTo(projV2.set(x,3,z));
  el.style.opacity=travel?"0.3":"1";
  el.style.pointerEvents=travel?"none":"auto";
  var s=big?Math.max(innerWidth<760?0.72:0.85,Math.min(1,60/dist))
           :Math.max(0.58,Math.min(0.92,23/dist));
  el.style.transform="translate(-50%,-100%) scale("+s+")";
  return{px:px,py:py,s:s};
}
/* Pin kota utama: selalu diusahakan tampil semua di overview (stagger label
   ke atas/samping, stem memanjang), pin lain tampil bila tidak bertabrakan. */
var MAIN_PINS={banten:1,jakarta:1,bogor:1,bandung:1,cirebonvac:1,tegal:1,purwokerto:1,semarang:1,jogja:1,solo:1,
  surabayavac:1,malang:1,bali:1,lombok:1,bajo:1,rajaampat:1,medan:1,padang:1,
  palembang:1,makassar:1,manado:1,blitar:1,pacitan:1,banyuwangi:1,karimunjawa:1};
var pinPlaceCache={key:"",sol:{}};
function layoutRegionPins(items){
  var key=[innerWidth,innerHeight,state.mode,state.expanded||"",
    items.map(function(it){return it.id;}).join(","),
    Math.round(camPos.x),Math.round(camPos.y),Math.round(camPos.z),
    Math.round(camLook.x),Math.round(camLook.z),Math.round(userZoom*40)].join("|");
  var sol;
  if(key===pinPlaceCache.key){sol=pinPlaceCache.sol;}
  else{
    var obstacles=[];
    ["nav","panel","mapZoom"].forEach(function(id){
      var e=document.getElementById(id);if(!e)return;
      var r=e.getBoundingClientRect();
      if(r.width>0&&r.height>0)obstacles.push({x0:r.left,y0:r.top,x1:r.right,y1:r.bottom});
    });
    var cand=[];
    [0,-24,-48,-72,-96,-120,-144,-168,-192].forEach(function(dy){
      (dy===0?[0]:[-0.85,-0.45,0,0.45,0.85]).forEach(function(dxf){cand.push({dxf:dxf,dy:dy});});
    });
    function rectFor(it,c){
      var lx=Math.max(4+it.w/2,Math.min(innerWidth-4-it.w/2,it.px+c.dxf*it.w));
      var top=it.py-(26-c.dy)*it.s-it.h;
      return{x0:lx-it.w/2,y0:top,x1:lx+it.w/2,y1:top+it.h,lx:lx};
    }
    function clash(r,placed){
      for(var i=0;i<placed.length;i++){var q=placed[i];
        if(!(r.x1<q.x0+2||r.x0>q.x1-2||r.y1<q.y0+2||r.y0>q.y1-2))return true;}
      return false;
    }
    var seed=1234567+items.length*131;
    function rng(){seed=(seed*1103515245+12345)%2147483648;return seed/2147483648;}
    var prev=pinPlaceCache.sol,best=null,bestScore=-1e18;
    var trials=items.length>24?42:72;
    for(var t=0;t<trials;t++){
      var order=items.slice();
      for(var a=order.length-1;a>0;a--){var b=Math.floor(rng()*(a+1));var tmp=order[a];order[a]=order[b];order[b]=tmp;}
      /* kota utama selalu duluan; pin lain mengisi celah */
      order.sort(function(p,q){return (q.main?1:0)-(p.main?1:0);});
      var placed=obstacles.slice(),cur={},mainPlaced=0,placedN=0,cost=0;
      order.forEach(function(it){
        var cs=cand.slice();
        for(var a2=cs.length-1;a2>0;a2--){var b2=Math.floor(rng()*(a2+1));var tmp2=cs[a2];cs[a2]=cs[b2];cs[b2]=tmp2;}
        var pv=prev[it.id];
        function candCost(c){
          var r=rectFor(it,c),cross=0;
          items.forEach(function(o){
            if(o===it)return;
            if(o.px>r.x0+7&&o.px<r.x1-7&&r.y1<o.py-8&&r.y0<o.py)cross++;
          });
          return Math.abs(c.dy)*0.6+Math.abs(c.dxf)*18+cross*34+
            (pv&&(pv.dxf!==c.dxf||pv.dy!==c.dy)?14:0);
        }
        cs.forEach(function(c){c._cost=candCost(c)+rng()*46;});
        cs.sort(function(p,q){return p._cost-q._cost;});
        for(var ci=0;ci<cs.length;ci++){
          var r=rectFor(it,cs[ci]);
          if(r.y0<58||r.y1>innerHeight-2)continue;
          if(!clash(r,placed)){
            placed.push(r);
            cur[it.id]={dxf:cs[ci].dxf,dy:cs[ci].dy,lx:r.lx};
            placedN++;if(it.main)mainPlaced++;
            cost+=cs[ci]._cost;
            break;
          }
        }
      });
      var score=mainPlaced*10000+placedN*100-cost;
      if(score>bestScore){bestScore=score;best=cur;}
    }
    sol=best||{};
    pinPlaceCache={key:key,sol:sol};
  }
  items.forEach(function(it){
    var c=sol[it.id];
    if(!c){it.el.style.display="none";return;}
    it.el.style.display="flex";
    var stemExtra=Math.min(52,-c.dy);
    it.el.children[1].style.height=(13+stemExtra)+"px";
    it.el.children[1].style.flexBasis=(13+stemExtra)+"px";
    it.el.children[0].style.transform="translate("+((c.lx-it.px)/it.s)+"px,"+(c.dy+stemExtra)+"px)";
  });
}
function updatePins(){
  var items=[];
  ORDER.forEach(function(id){
    var r=REGIONS[id],o=regionObjs[id];
    var isMain=!!MAIN_PINS[id]||(state.mode==="ziarah"&&r.modes.length===1&&r.modes[0]==="ziarah");
    var far=camera.position.distanceTo(camLook)*userZoom>95;
    var visible=o.target===1&&o.pop>0.4&&(!far||isMain);
    if(!visible||state.expanded===id){pinEls[id].style.display="none";}
    else{
      var p=placePin(pinEls[id],r.x,6.1,r.z,1);
      if(p){
        var el=pinEls[id],nowMs=performance.now();
        if(!el._tagW||nowMs-(el._tagAt||0)>2500){
          el._tagW=el.children[0].offsetWidth;el._tagH=el.children[0].offsetHeight;el._tagAt=nowMs;
        }
        el.style.zIndex=isMain?3:2;
        items.push({id:id,el:el,px:p.px,py:p.py,s:p.s,
          w:el._tagW*p.s+10,h:el._tagH*p.s+2,main:isMain});
      }
    }
    subPinEls[id].forEach(function(el,idx){
      if(state.expanded!==id||o.expand<0.55){el.style.display="none";return;}
      el.classList.toggle("min",REGIONS[id].subs.length>14);
      if(idx===0){placePin(el,r.x,6.3,r.z);}
      else{
        var so=o.subObjs[idx-1];
        placePin(el,r.x+so.dx,3.6,r.z+so.dz);
      }
    });
  });
  if(items.length)layoutRegionPins(items);
}
/* ---------- v3: richer overview, same island shapes: bumpy terrain with colour, beaches, foam, reefs, rocks, palms, dense forest, ridged mountains ---------- */
(function sfOverview(){
  if(SF.staticStart==null)return;
  var HI=!LOWFX,list=scene.children.slice(SF.staticStart,SF.staticEnd),isl=[],hills=[];
  list.forEach(function(o){if(o.isGroup&&o.children.length===2&&o.children[1].scale&&o.children[1].scale.x>2)isl.push(o);else if(o.isMesh&&o.geometry&&o.geometry.type==="ConeGeometry")hills.push(o);});
  var s0=91;function rr(){s0=(s0*16807)%2147483647;return(s0-1)/2147483646;}
  function noise(x,z){return Math.sin(x*1.7+0.3)*Math.cos(z*2.3-0.7)*0.5+Math.sin(x*4.1-z*3.3)*0.25+Math.cos(x*7.9+z*6.1)*0.12;}
  var discs=ORDER.map(function(id){return[REGIONS[id].x,REGIONS[id].z];});
  function nearDisc(x,z,r){for(var i=0;i<discs.length;i++){var d=discs[i];if((x-d[0])*(x-d[0])+(z-d[1])*(z-d[1])<r*r)return true;}return false;}
  var foamG=new THREE.Group(),shallow=new THREE.Group(),deco=new THREE.Group();
  var palmMs=[],rockMs=[],treeA=[],treeB=[],fieldMs=[],fieldC=[];
  isl.forEach(function(g,gi){g.updateMatrixWorld(true);var rim=g.children[0],top=g.children[1],sx=top.scale.x,sz=top.scale.z,h=top.scale.y;
    /* terrain: denser sphere, gentle bumps, colour from beach-green to forest green, kept low near region discs */
    var W=HI?Math.min(72,Math.round(32+sx*1.4)):Math.min(40,Math.round(20+sx*0.7)),Hs=HI?26:14,geo=new THREE.SphereGeometry(1,W,Hs,0,Math.PI*2,0,Math.PI/2),p=geo.attributes.position,col=[];
    var c1=new THREE.Color(0x4fc16f),c2=new THREE.Color(0x2f9e58),c3=new THREE.Color(0x7fd36a),wp=new THREE.Vector3();
    for(var i=0;i<p.count;i++){var x=p.getX(i),y=p.getY(i),z=p.getZ(i);wp.set(x*sx,y*h-0.1,z*sz);wp.applyMatrix4(g.matrixWorld);
      var n=noise(wp.x*0.35,wp.z*0.35),k=y>0.25?1+n*0.05*(nearDisc(wp.x,wp.z,3.2)?0:1):1;p.setY(i,y*k);
      var c=c3.clone().lerp(c1,Math.min(1,y*2.2)).lerp(c2,Math.max(0,Math.min(1,(n+0.3)*0.9))*Math.min(1,y*1.6));col.push(c.r,c.g,c.b);}
    geo.setAttribute("color",new THREE.Float32BufferAttribute(col,3));geo.computeVertexNormals();top.geometry=geo;
    top.material=new THREE.MeshStandardMaterial({vertexColors:true,roughness:0.9});
    var rg=new THREE.SphereGeometry(1,W,Math.round(Hs*0.7),0,Math.PI*2,0,Math.PI/2);rim.geometry=rg;
    /* foam line and shallow reef water around each island */
    var ry=g.rotation.y,cx=g.position.x,cz=g.position.z;
    var fr=new THREE.Mesh(new THREE.RingGeometry(0.985,1.05,HI?96:40,1),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.85,depthWrite:false}));
    fr.rotation.x=-Math.PI/2;fr.rotation.z=ry;fr.scale.set(sx*1.16,sz*1.16,1);fr.position.set(cx,-0.535,cz);foamG.add(fr);
    var sh=new THREE.Mesh(new THREE.RingGeometry(0.9,1.35,HI?96:40,1),new THREE.MeshBasicMaterial({color:0x6fe3e8,transparent:true,opacity:0.45,depthWrite:false}));
    sh.rotation.x=-Math.PI/2;sh.rotation.z=ry;sh.scale.set(sx*1.16,sz*1.16,1);sh.position.set(cx,-0.545,cz);shallow.add(sh);
    var cr=Math.cos(ry),sr=Math.sin(ry);function wpt(a,k){var lx=Math.cos(a)*sx*k,lz=Math.sin(a)*sz*k;return[cx+lx*cr+lz*sr,cz-lx*sr+lz*cr];}
    /* palms on the beach ring, rocks at the waterline */
    var np=Math.round((HI?1.6:0.7)*(sx+sz));for(var j=0;j<np;j++){var a=rr()*Math.PI*2,q=wpt(a,1.06+rr()*0.04);if(nearDisc(q[0],q[1],2.6))continue;palmMs.push([q[0],0.05,q[1],rr()*6,0.32+rr()*0.18]);}
    var nk=Math.round((HI?2.2:0.9)*(sx+sz));for(var k2=0;k2<nk;k2++){var a2=rr()*Math.PI*2,q2=wpt(a2,1.12+rr()*0.06);rockMs.push([q2[0],-0.5,q2[1],rr()*6,0.18+rr()*0.3]);}
    /* forest on the uplands; fields on the lowland edge */
    var nt=Math.round((HI?2.6:1.1)*sx*sz);for(var t=0;t<nt;t++){var a3=rr()*Math.PI*2,d=Math.sqrt(rr())*0.86,q3=wpt(a3,d);if(nearDisc(q3[0],q3[1],3.0))continue;
      var yy=h*Math.sqrt(Math.max(0,1-d*d))-0.1-0.02;(rr()<0.35?treeB:treeA).push([q3[0],yy,q3[1],rr()*6,0.5+rr()*0.5]);}
    if(sx>8){var nf=HI?Math.round(sx*1.4):Math.round(sx*0.6);for(var f=0;f<nf;f++){var a4=rr()*Math.PI*2,d4=0.78+rr()*0.12,q4=wpt(a4,d4);if(nearDisc(q4[0],q4[1],3.0))continue;
      var y4=h*Math.sqrt(Math.max(0,1-d4*d4))-0.1;fieldMs.push([q4[0],y4,q4[1],ry+a4,0.9+rr()*0.6]);fieldC.push([0xb9e36a,0x9fd65a,0xd8e86f,0x8ccf52][f%4]);}}
  });
  function im(geo,matl,L,cols){if(!L.length)return null;var m=new THREE.InstancedMesh(geo,matl,L.length),o=new THREE.Object3D();
    L.forEach(function(t,i){o.position.set(t[0],t[1],t[2]);o.rotation.set(0,t[3],0);o.scale.setScalar(t[4]);o.updateMatrix();m.setMatrixAt(i,o.matrix);if(cols)m.setColorAt(i,new THREE.Color(cols[i]));});
    m.castShadow=HI;m.receiveShadow=true;return m;}
  var VCM=new THREE.MeshStandardMaterial({vertexColors:true,roughness:0.85}),WH=new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.85});
  var palmGeo=(function(){var g=new THREE.Group(),tr=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.09,1.6,HI?6:5),mat(0x8a5a34));tr.position.set(0.12,0.8,0);tr.rotation.z=-0.15;g.add(tr);
    for(var k=0;k<(HI?7:5);k++){var a=k/(HI?7:5)*Math.PI*2,f=new THREE.Group();f.position.set(0.25,1.6,0);f.rotation.y=a;var l=new THREE.Mesh(new THREE.ConeGeometry(0.12,1.0,4),mat(k%2?0x1f9d63:0x27ad6c));l.position.set(0.45,-0.08,0);l.rotation.z=1.25;l.scale.z=0.35;f.add(l);g.add(f);}
    var b=sfBake(g),geo=null;b.traverse(function(x){if(x.isMesh&&!geo)geo=x.geometry;});return geo;})();
  var rockGeo=new THREE.DodecahedronGeometry(1,0);rockGeo.scale(1,0.55,1);
  var tA=(function(){var g=new THREE.Group();var t=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.09,0.55,5),mat(0x8a5a34));t.position.y=0.27;g.add(t);
    var a=new THREE.Mesh(new THREE.IcosahedronGeometry(0.42,HI?1:0),mat(0x2f9e58));a.position.y=0.8;g.add(a);if(HI){var b2=new THREE.Mesh(new THREE.IcosahedronGeometry(0.28,1),mat(0x3fb56a));b2.position.set(0.22,0.68,0.1);g.add(b2);}
    var b=sfBake(g),geo=null;b.traverse(function(x){if(x.isMesh&&!geo)geo=x.geometry;});return geo;})();
  var tB=(function(){var g=new THREE.Group();var t=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.08,0.5,5),mat(0x8a5a34));t.position.y=0.25;g.add(t);
    var c1=new THREE.Mesh(new THREE.ConeGeometry(0.42,0.75,HI?8:6),mat(0x23864a));c1.position.y=0.8;g.add(c1);var c2=new THREE.Mesh(new THREE.ConeGeometry(0.3,0.6,HI?8:6),mat(0x2c9a55));c2.position.y=1.15;g.add(c2);
    var b=sfBake(g),geo=null;b.traverse(function(x){if(x.isMesh&&!geo)geo=x.geometry;});return geo;})();
  var fieldGeo=new THREE.BoxGeometry(1.1,0.05,0.7);
  /* forest goes into cells so an opening region can hide what is under its plateau */
  var cells={};function cellOf(t){var k=Math.floor(t[0]/8)+":"+Math.floor(t[2]/8);return cells[k]=cells[k]||{A:[],B:[],P:[],F:[],FC:[]};}
  treeA.forEach(function(t){cellOf(t).A.push(t);});treeB.forEach(function(t){cellOf(t).B.push(t);});palmMs.forEach(function(t){cellOf(t).P.push(t);});fieldMs.forEach(function(t,i){var c=cellOf(t);c.F.push(t);c.FC.push(fieldC[i]);});
  SF.ovCells=Object.keys(cells).map(function(k){var p=k.split(":").map(Number),c=cells[k],g=new THREE.Group();
    [im(tA,VCM,c.A),im(tB,VCM,c.B),im(palmGeo,VCM,c.P),im(fieldGeo,WH,c.F,c.FC)].forEach(function(m){if(m)g.add(m);});sfFlatten(g);return{key:k,x:p[0]*8+4,z:p[1]*8+4,r:5.7,raw:g,hidBy:null};});
  var rocks=im(rockGeo,mat(0x9a8f80),rockMs);if(rocks){rocks.castShadow=false;scene.add(rocks);}
  scene.add(sfBake(foamG,{cast:false}));scene.add(sfBake(shallow,{cast:false}));
  /* ridged mountains in place of the plain cones */
  hills.forEach(function(m,hi){var g0=m.geometry.parameters,R=g0.radius,H=g0.height,seg=HI?48:20,rows=HI?14:6,geo=new THREE.CylinderGeometry(R*0.08,R,H,seg,rows,true),p=geo.attributes.position,col=[];
    for(var i=0;i<p.count;i++){var y=p.getY(i),a=Math.atan2(p.getZ(i),p.getX(i)),t=(y+H/2)/H,rid=1+0.12*Math.sin(a*7+hi)*(1-t)*(t>0.02?1:0)+0.05*Math.sin(a*17+hi*3)*(1-t);p.setX(i,p.getX(i)*rid);p.setZ(i,p.getZ(i)*rid);
      var c=new THREE.Color(0x2f9e58).lerp(new THREE.Color(0x6b8f4e),t*0.8);if(t>0.82)c.lerp(new THREE.Color(0xe9e4d8),(t-0.82)*4);col.push(c.r,c.g,c.b);}
    geo.setAttribute("color",new THREE.Float32BufferAttribute(col,3));geo.computeVertexNormals();m.geometry=geo;m.material=VCM;});
  /* softer, rounder clouds */
  SF.ovStats={islands:isl.length,palms:palmMs.length,rocks:rockMs.length,trees:treeA.length+treeB.length,fields:fieldMs.length,cells:SF.ovCells.length};
})();
/* ---------- v3: merge static scenery and landmark meshes (fewer draw calls) ---------- */
(function sfMergeStatic(){
  if(SF.staticStart==null)return;
  var grp=new THREE.Group(),grpJ=new THREE.Group(),cells={},list=scene.children.slice(SF.staticStart,SF.staticEnd),r=REGIONS.jogja;
  list.forEach(function(o){scene.remove(o);var isTree=o.children.length&&o.children[0].isGroup,isHill=o.isMesh&&o.geometry&&o.geometry.type==="ConeGeometry";
    if(isTree||isHill){var k=Math.floor(o.position.x/8)+":"+Math.floor(o.position.z/8);(cells[k]=cells[k]||new THREE.Group()).add(o);return;}
    grp.add(o);});
  scene.add(sfBake(grp));SF.staticJogja=sfBake(grpJ);scene.add(SF.staticJogja);
  /* one baked mesh per 8x8 cell: old scenery trees and the new forest together */
  (SF.ovCells||[]).forEach(function(c){(cells[c.key]=cells[c.key]||new THREE.Group()).add(c.raw);});
  SF.cells=Object.keys(cells).map(function(k){var p=k.split(":").map(Number),b=sfBake(cells[k],{cast:!LOWFX});scene.add(b);return{x:p[0]*8+4,z:p[1]*8+4,r:5.7,obj:b,hidBy:null};});
})();
var sfBuildLandmarkOrig=buildLandmark;
buildLandmark=function(type){return sfBake(sfBuildLandmarkOrig(type));};

/* ---------- v3: detail kit, Jogja module and the other regions, loaded after first paint or on demand ---------- */
var SFJ=null,SFR=null,SFKIT=null,sfMods={},sfQueue=[];
function sfScript(name,ok,fail){var s=document.createElement("script");s.async=true;s.src=(window.SIMBA_ASSET_BASE||"assets/")+name+"?v="+SF.version;
  s.onload=ok;s.onerror=fail;document.head.appendChild(s);}
function sfCtx(){return{THREE:THREE,REGIONS:REGIONS,regionObjs:regionObjs,sfBake:sfBake,LOWFX:LOWFX,renderer:renderer,state:state,camLook:camLook,avatar:avatar,
  subPinEls:subPinEls,placePin:placePin,buildLandmark:buildLandmark,ORDER:ORDER,SF:SF,KIT:SFKIT,sfFlatten:sfFlatten,travel:function(){return travel;}};}
function sfRG(id){if(id==="jogja")return SFJ;return SFR&&SFR.has(id)?SFR.get(id):null;}
function sfHandles(id){return id==="jogja"?!sfMods.jogja||sfMods.jogja!=="failed":!sfMods.regions||sfMods.regions!=="failed";}
/* when a module arrives, swap in its overview landmark and rebuild an already-open region */
function sfRefresh(id){var o=regionObjs[id];if(!o)return;if(o.main){o.root.remove(o.main);o.main=null;ensureMainLandmark(id);}
  if(o.sfWaiting||state.expanded===id){o.sfWaiting=false;o.subsBuilt=false;ensureSubLandmarks(id);}
  if(state.expanded===id&&state.regionFitPending===id&&!travel){state.regionFitPending=null;
    var cam=regionCam(id);camPos.copy(cam.pos);camLook.copy(cam.look);userYaw=0;userPitch=0;userZoom=1;}}
function sfFallback(id){var o=regionObjs[id];if(o&&o.sfWaiting&&!o.subObjs.some(function(q){return q.holder.children.length;})){o.sfWaiting=false;o.subsBuilt=false;sfEnsureSubOrig(id);}}
function sfLoadAll(){if(sfMods.started)return;sfMods.started=true;
  function mod(key,file,make,after){sfMods[key]="loading";sfScript(file,function(){try{make();sfMods[key]="ok";after();}catch(e){sfMods[key]="failed";if(window.console)console.error("SimbaFront "+key+" failed, keeping the old front for it",e);after(true);}},
    function(){sfMods[key]="failed";if(window.console)console.warn("SimbaFront "+key+" file not found, keeping the old front for it");after(true);});}
  function rest(){
    mod("jogja","front-v2-jogja.js",function(){SFJ=window.SimbaFrontJogja(sfCtx());},function(bad){if(bad)sfFallback("jogja");else sfRefresh("jogja");});
    mod("regions","front-v3-regions.js",function(){SFR=window.SimbaFrontRegions(sfCtx());},function(bad){ORDER.forEach(function(id){if(id==="jogja")return;if(bad)sfFallback(id);else if(SFR.has(id))sfRefresh(id);});});}
  mod("kit","front-v3-kit.js",function(){SFKIT=window.SimbaKit(THREE,sfBake,LOWFX,sfFlatten);},function(){rest();});}
/* QA perf: front kit+regions (1.0MB) load on first region intent, not idle.
   Chibi avatar GLB lazy-loads idle after first paint. */
(window.requestIdleCallback||function(f){return setTimeout(f,1200);})(function(){loadChibiAvatar();},{timeout:3000});
document.addEventListener("pointerover",function(e){
  if(e.target.closest&&e.target.closest(".pin,nav button"))sfLoadAll();
  var vt=e.target.closest&&e.target.closest("[data-virtual-tour]");
  if(vt)preloadTour(vt.dataset.virtualTour);
},{passive:true});
document.addEventListener("focusin",function(e){
  var vt=e.target.closest&&e.target.closest("[data-virtual-tour]");
  if(vt)preloadTour(vt.dataset.virtualTour);
});

var sfEnsureMainOrig=ensureMainLandmark;
ensureMainLandmark=function(id){var a=sfRG(id);if(!a)return sfEnsureMainOrig(id);var o=regionObjs[id];if(!o||o.main)return;o.main=a.overviewMain();o.root.add(o.main);};
var sfEnsureSubOrig=ensureSubLandmarks;
SF.lru=[];
function sfKeepRecent(id){SF.lru=SF.lru.filter(function(x){return x!==id;});SF.lru.push(id);var extra=SF.lru.length-3,keep=[];
  SF.lru.forEach(function(x){if(extra>0&&x!==id&&x!=="jogja"&&SFR&&SFR.has(x)){var g=SFR.get(x);if(g.release&&g.release()){extra--;return;}}keep.push(x);});SF.lru=keep;}
ensureSubLandmarks=function(id){var a=sfRG(id);if(a){ensureMainLandmark(id);sfKeepRecent(id);a.ensure();return;}
  var o=regionObjs[id];if(!o)return;if(!sfHandles(id)||sfMods[id==="jogja"?"jogja":"regions"]==="ok")return sfEnsureSubOrig(id);
  o.subsBuilt=true;o.sfWaiting=true;sfLoadAll();};
var sfStartTravelOrig=startTravel;
startTravel=function(toPos,lookAtPos,cam,label,onArrive){
  var id=state.expanded,a=id?sfRG(id):null,r=id?REGIONS[id]:null;
  if(a&&a.built!==undefined){
    a.sel=label;
    if(label===r.main.name&&Math.abs(lookAtPos.x-r.x)<0.01&&Math.abs(lookAtPos.z-r.z)<0.01){var dx=a.mainLocal[0],dz=a.mainLocal[1];
      toPos=toPos.clone().add(new THREE.Vector3(dx,0,dz));lookAtPos=lookAtPos.clone().add(new THREE.Vector3(dx,0,dz));cam=pointCam(r.x+dx,r.z+dz);}
    if(a.inside(toPos.x,toPos.z)||a.inside(lookAtPos.x,lookAtPos.z)){toPos=toPos.clone();toPos.y=a.TOP+0.03;
      if(label!==r.name){var fr=a.footR(label),c=[[fr+0.4,fr*0.3],[0.3,fr+0.4],[-fr-0.4,fr*0.3],[fr*0.3,-fr-0.4]];
        for(var ci=0;ci<c.length;ci++){if(a.inside(lookAtPos.x+c[ci][0],lookAtPos.z+c[ci][1])){toPos.x=lookAtPos.x+c[ci][0];toPos.z=lookAtPos.z+c[ci][1];break;}}}}
  }
  if(SFJ&&a!==SFJ)SFJ.sel=null;
  return sfStartTravelOrig(toPos,lookAtPos,cam,label,onArrive);
};
var sfRegionCamOrig=regionCam;
regionCam=function(id){var a=sfRG(id);if(!a)return sfRegionCamOrig(id);var r=REGIONS[id],ph=innerWidth<760,s=id==="jogja"?1:Math.max(0.55,Math.max(a.box.hx,a.box.hz)/15.4);
  if(id==="jogja")return ph?{pos:new THREE.Vector3(r.x+0.5*s,54*s,r.z+42*s),look:new THREE.Vector3(r.x+0.5*s,0,r.z+10.5*s)}:{pos:new THREE.Vector3(r.x+6*s,31*s,r.z+30*s),look:new THREE.Vector3(r.x+5.5*s,0,r.z+1.5*s)};
  if(id==="solo")return ph?{pos:new THREE.Vector3(r.x+0.5*s,30*s,r.z+22.5*s),look:new THREE.Vector3(r.x+0.5*s,0,r.z+2.6*s)}:{pos:new THREE.Vector3(r.x+3.4*s,16.5*s,r.z+16*s),look:new THREE.Vector3(r.x+3.2*s,0,r.z+0.4*s)};
  if(id==="surabayavac")return ph?{pos:new THREE.Vector3(r.x+1.1,36*s,r.z+26*s),look:new THREE.Vector3(r.x+1.1,0,r.z+3.4)}:{pos:new THREE.Vector3(r.x+4.5*s,20*s,r.z+20*s),look:new THREE.Vector3(r.x+1.3,0,r.z+2.8)};
  if(id==="jakarta")return ph?{pos:new THREE.Vector3(r.x+1.2,42*s,r.z+27*s),look:new THREE.Vector3(r.x+1.2,0,r.z+1.4)}:{pos:new THREE.Vector3(r.x+3.4*s,21*s,r.z+21*s),look:new THREE.Vector3(r.x+2.6*s,0,r.z+1.2)};
  if(id==="lamonganvac")return ph?{pos:new THREE.Vector3(r.x+0.5,33*s,r.z+24*s),look:new THREE.Vector3(r.x+0.5,0,r.z+1.2)}:{pos:new THREE.Vector3(r.x+4*s,18.5*s,r.z+18*s),look:new THREE.Vector3(r.x+0.8,0,r.z+0.2)};
  if(id==="banten")return ph?{pos:new THREE.Vector3(r.x+0.3,41*s,r.z+26.5*s),look:new THREE.Vector3(r.x+0.3,0,r.z+2.4)}:{pos:new THREE.Vector3(r.x+3.2*s,20*s,r.z+19.5*s),look:new THREE.Vector3(r.x+0.6,0,r.z+1.8)};
  if(id==="bogor")return ph?{pos:new THREE.Vector3(r.x+0.2,50*s,r.z+32*s),look:new THREE.Vector3(r.x+0.2,0,r.z+1.9)}:{pos:new THREE.Vector3(r.x+3.6*s,22*s,r.z+21.5*s),look:new THREE.Vector3(r.x+0.4,0,r.z+1.0)};
  if(id==="cirebonvac")return ph?{pos:new THREE.Vector3(r.x+0.2,46*s,r.z+29*s),look:new THREE.Vector3(r.x+0.2,0,r.z+1.6)}:{pos:new THREE.Vector3(r.x+3.6*s,21*s,r.z+20.5*s),look:new THREE.Vector3(r.x+0.4,0,r.z+0.8)};
  if(id==="purwokerto")return ph?{pos:new THREE.Vector3(r.x+0.2,50*s,r.z+31*s),look:new THREE.Vector3(r.x+0.2,0,r.z+1.8)}:{pos:new THREE.Vector3(r.x+3.8*s,22*s,r.z+21.5*s),look:new THREE.Vector3(r.x+0.4,0,r.z+0.9)};
  if(id==="tegal")return ph?{pos:new THREE.Vector3(r.x+0.4,48*s,r.z+29*s),look:new THREE.Vector3(r.x+0.4,0,r.z+1.2)}:{pos:new THREE.Vector3(r.x+4.0*s,21*s,r.z+21*s),look:new THREE.Vector3(r.x+0.6,0,r.z+0.4)};
  if(id==="blitar")return ph?{pos:new THREE.Vector3(r.x+0.2,52*s,r.z+31*s),look:new THREE.Vector3(r.x+0.2,0,r.z+1.6)}:{pos:new THREE.Vector3(r.x+3.8*s,22*s,r.z+22*s),look:new THREE.Vector3(r.x+0.4,0,r.z+0.8)};
  if(id==="pacitan")return ph?{pos:new THREE.Vector3(r.x+0.2,50*s,r.z+30*s),look:new THREE.Vector3(r.x+0.2,0,r.z+1.6)}:{pos:new THREE.Vector3(r.x+3.6*s,21*s,r.z+21.5*s),look:new THREE.Vector3(r.x+0.4,0,r.z+0.8)};
  if(id==="banyuwangi")return ph?{pos:new THREE.Vector3(r.x+0.2,52*s,r.z+31*s),look:new THREE.Vector3(r.x+0.2,0,r.z+1.6)}:{pos:new THREE.Vector3(r.x+3.8*s,22*s,r.z+22*s),look:new THREE.Vector3(r.x+0.4,0,r.z+0.8)};
  if(id==="lombok")return ph?{pos:new THREE.Vector3(r.x-0.6,54*s,r.z+32*s),look:new THREE.Vector3(r.x-0.6,0,r.z+1.4)}:{pos:new THREE.Vector3(r.x+3.2*s,22.5*s,r.z+22.5*s),look:new THREE.Vector3(r.x-0.2,0,r.z+0.6)};
  if(id==="makassar")return ph?{pos:new THREE.Vector3(r.x-0.8,56*s,r.z+33*s),look:new THREE.Vector3(r.x-0.8,0,r.z+0.8)}:{pos:new THREE.Vector3(r.x+2.4*s,23*s,r.z+23*s),look:new THREE.Vector3(r.x-0.6,0,r.z+0.4)}; /* portrait SW Sulawesi: sea W, Toraja top */
  if(id==="manado")return ph?{pos:new THREE.Vector3(r.x+0.2,42*s,r.z+24*s),look:new THREE.Vector3(r.x+0.2,0,r.z+0.2)}:{pos:new THREE.Vector3(r.x+2.2*s,19.5*s,r.z+20.5*s),look:new THREE.Vector3(r.x-0.4,0,r.z+0.4)}; /* portrait N Sulawesi tip: sea NW, islands top-left, Tondano bottom-right */
  if(id==="medan")return ph?{pos:new THREE.Vector3(r.x+0.2,50*s,r.z+28*s),look:new THREE.Vector3(r.x+0.2,0,r.z+0.6)}:{pos:new THREE.Vector3(r.x+2.6*s,21.5*s,r.z+21.5*s),look:new THREE.Vector3(r.x-0.2,0,r.z+0.6)};
  if(id==="padang")return ph?{pos:new THREE.Vector3(r.x+0.2,50*s,r.z+28*s),look:new THREE.Vector3(r.x+0.2,0,r.z+0.6)}:{pos:new THREE.Vector3(r.x-2.2*s,21.5*s,r.z+21.5*s),look:new THREE.Vector3(r.x+0.4,0,r.z+0.4)}; /* portrait W Sumatra: ocean+Mentawai W, Padang SW coast, plateau+Jam Gadang behind */ /* portrait NE Sumatra: Malacca strait top/right, Medan top, Berastagi mid-left, Toba diagonal bottom */
  if(id==="bajo")return ph?{pos:new THREE.Vector3(r.x+0.2,50*s,r.z+29*s),look:new THREE.Vector3(r.x+0.2,0,r.z+0.6)}:{pos:new THREE.Vector3(r.x-2.6*s,22.5*s,r.z+23*s),look:new THREE.Vector3(r.x+0.2,0,r.z+0.4)}; /* landscape W Flores-Komodo: Komodo W, Padar/Pink centre, Rinca S, harbour E */
  if(id==="palembang")return ph?{pos:new THREE.Vector3(r.x+0.2,46*s,r.z+27*s),look:new THREE.Vector3(r.x+0.2,0,r.z+0.4)}:{pos:new THREE.Vector3(r.x+3.2*s,20.5*s,r.z+21*s),look:new THREE.Vector3(r.x+0.2,0,r.z+0.2)}; /* landscape S Sumatra: Dempo SW, brown Musi diagonal, Palembang inset NE */
  if(id==="rajaampat")return ph?{pos:new THREE.Vector3(r.x+0.2,52*s,r.z+30*s),look:new THREE.Vector3(r.x+0.2,0,r.z+0.8)}:{pos:new THREE.Vector3(r.x+2.6*s,22*s,r.z+22*s),look:new THREE.Vector3(r.x-0.2,0,r.z+0.4)}; /* portrait compressed-sea: Wayag NW, Waigeo NE, Pianemo mid-W, Misool far S */
  if(id==="karimunjawa")return ph?{pos:new THREE.Vector3(r.x+0.2,46*s,r.z+26.5*s),look:new THREE.Vector3(r.x+0.2,0,r.z+3.4)}:{pos:new THREE.Vector3(r.x-2.4*s,22*s,r.z+23*s),look:new THREE.Vector3(r.x+0.2,0,r.z+0.4)}; /* landscape compressed-sea: Cemara NW, twin islands centre-east, Menjangan S of town, Jepara inset SE */
  return ph?{pos:new THREE.Vector3(r.x+0.5*s,37*s,r.z+28*s),look:new THREE.Vector3(r.x+0.5*s,0,r.z+5.2*s)}:{pos:new THREE.Vector3(r.x+4*s,19.5*s,r.z+18.5*s),look:new THREE.Vector3(r.x+3.6*s,0,r.z+0.6*s)};};
var sfPointCamOrig=pointCam;
pointCam=function(x,z){var id=state.expanded,a=id?sfRG(id):null;if(!a||!a.inside(x,z))return sfPointCamOrig(x,z);var ph=innerWidth<760,k=1;
  a.heroes.forEach(function(h){var w=h.holder.getWorldPosition(new THREE.Vector3());if(Math.hypot(w.x-x,w.z-z)<0.3)k=Math.max(0.7,Math.min(2.6,a.footR(h.name)*0.95));});
  if(k===1)k=0.55;
  var T=a.TOP;return ph?{pos:new THREE.Vector3(x+0.85*k,T+4.1*k,z+6.1*k),look:new THREE.Vector3(x,T+0.55*k,z+0.55*k)}:{pos:new THREE.Vector3(x+1.5*k,T+2.1*k,z+3.9*k),look:new THREE.Vector3(x+0.8*k,T+0.45*k,z+0.1*k)};};
var sfUpdatePinsOrig=updatePins;
updatePins=function(){sfUpdatePinsOrig();
  if(SFJ){SFJ.tick();SFJ.pins();}
  if(SFR)ORDER.forEach(function(id){if(id==="jogja"||!SFR.has(id))return;var a=SFR.get(id);if(!a)return;a.tick();a.pins();});
  if(!state.expanded){var cs=avatar.scale.x;if(Math.abs(cs-1.22)>0.005)avatar.scale.setScalar(cs+(1.22-cs)*0.35);if(!travel&&avatar.position.y>1.0)avatar.position.y=0.95;}
  if(SF.cells)SF.cells.forEach(function(c){c.obj.visible=!c.hidBy;});};
/* debug/inspection handle for previews and merge checks (read-only use) */
window.SimbaFront={version:SF.version,get SF(){return SF;},get SFJ(){return SFJ;},get SFR(){return SFR;},get KIT(){return SFKIT;},get mods(){return sfMods;},get renderer(){return renderer;},get scene(){return scene;},get camera(){return camera;},get state(){return state;},
  get regionObjs(){return regionObjs;},get regions(){return REGIONS;},get tour(){return typeof tour!=="undefined"?tour:null;},rg:function(id){return sfRG(id);},
  goRegion:function(id){return goRegion(id);},goSub:function(id,i){return goSub(id,i);},goMenu:function(m){return goMenu(m);},
  startVirtualTour:function(id){return startVirtualTour(id);},exitVirtualTour:function(){return exitVirtualTour();},get travel(){return travel;}};
/* ==== SIMBA FRONT 3D v2 END ==== */

/* ---------- UI ---------- */
var panel=document.getElementById("panel");
var navEl=document.getElementById("nav");
MENUS.forEach(function(m){
  var b=document.createElement("button");
  b.type="button";b.dataset.menu=m.id;
  b.innerHTML='<span class="dot">●</span>'+esc(m.label);
  b.addEventListener("click",function(){goMenu(m.id);});
  navEl.appendChild(b);
});
function setNav(){
  Array.prototype.forEach.call(navEl.children,function(b){
    b.classList.toggle("active",b.dataset.menu===state.menu);
  });
}
var toastTimer=null;
function toast(msg){
  var t=document.getElementById("toast");
  t.textContent=msg;t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer=setTimeout(function(){t.classList.remove("show");},3400);
}
var MODE_LABEL={open:"Open Trip",private:"Private Trip",ziarah:"Ziarah",all:"Semua"};
function tripToggle(active){
  return '<div class="trip-toggle" role="group" aria-label="Pilih jenis trip">'+
    ["open","private","ziarah"].map(function(m){
      return '<button type="button" class="'+(active===m?"sel"+(m==="ziarah"?" z":""):"")+
        '" data-menu-go="'+m+'">'+MODE_LABEL[m]+'</button>';
    }).join("")+'</div>'+
    '<p class="mode-note">'+
    (active==="open"?"Hanya destinasi Open Trip yang muncul dari tanah — Private & Ziarah disembunyikan. Ketuk pin ber-badge untuk membuka wilayahnya.":
     active==="private"?"Hanya destinasi Private Trip yang muncul dari tanah — Open Trip & Ziarah disembunyikan. Ketuk pin ber-badge untuk membuka wilayahnya.":
     "Pita pesisir Pantura: Laut Jawa di belakang, rute ziarah emas 1\u20139 berjalan timur ke barat \u2014 Ampel \u2192 Malik Ibrahim \u2192 Giri \u2192 Drajat \u2192 Bonang \u2192 Kalijaga \u2192 Kudus \u2192 Muria \u2192 Gunung Jati. Ketuk pin untuk membuka kompleksnya.")+'</p>';
}
function pkgCard(p,idx){
  var r=REGIONS[p.region];
  return '<button type="button" class="pkg" data-book-pkg="'+idx+'">'+
    '<span class="thumb" style="background:'+r.grad+'"><b>'+esc(r.name)+'</b></span>'+
    '<span class="body"><b class="t">'+esc(p.title)+'</b>'+
    '<span class="sub" style="display:block">'+p.days+' · '+esc(p.itin)+'<br>'+
    '<span class="price">'+esc(p.priceLabel)+'</span> / orang</span></span></button>';
}
function regionCards(mode){
  return '<div class="grid">'+modeRegions(mode).map(function(id){
    var r=REGIONS[id],n=regionCount(id);
    var pkgs=PACKAGES.filter(function(p){return p.region===id&&(mode==="all"||p.mode===mode);});
    var cheapest=pkgs.length?pkgs.reduce(function(a,b){return a.price<b.price?a:b;}):null;
    return '<button type="button" class="card" data-region="'+id+'">'+
      '<span class="thumb" style="background:'+r.grad+'"><b>'+esc(r.name)+'</b>'+
      (n>1?'<span class="count">'+n+' destinasi</span>':'')+'</span>'+
      '<span class="meta">'+esc(r.main.name)+(n>1?' + '+(n-1)+' lainnya':'')+'<br>'+
      r.modes.map(function(m){return '<span class="avail '+m+'">'+MODE_LABEL[m]+'</span>';}).join(" ")+
      (cheapest?'<br><b>'+esc(cheapest.priceLabel)+'</b>':'')+'</span></button>';
  }).join("")+'</div>';
}
function renderMode(mode){
  var hero={
    open:{k:"Open Trip · Berangkat bareng, harga hemat",
      h:'Jelajahi <span class="hl">Indonesia</span> sebelum kamu berangkat.',
      p:"Paket open trip terencana dengan bus bersama dan harga bersahabat — diadaptasi dari paket biro wisata yang sudah berjalan. Kuota belum penuh? Kami tetap berangkat, dengan kendaraan lebih kecil."},
    private:{k:"Private Trip · Rute sesukamu",
      h:'Grupmu, rutemu, <span class="hl">waktumu.</span>',
      p:"Ceritakan bentuk trip yang kamu mau. Tim Simba menegosiasikan hotel, makanan, kendaraan, dan pemandu langsung untuk grupmu — keluarga, komunitas, atau perusahaan."},
    ziarah:{k:"Ziarah · Wali Songo & para ulama",
      h:'Ziarah khusyuk, perjalanan <span class="hl">terurus.</span>',
      p:"Rute Wali Songo menyusuri pita pesisir utara Jawa dari timur ke barat: 1 Ampel, 2 Malik Ibrahim, 3 Giri, 4 Drajat, 5 Bonang, 6 Kalijaga, 7 Kudus, 8 Muria, 9 Gunung Jati \u2014 masjid beratap tajug tanpa kubah bawang, gapura, dan cungkup di tiap kompleks. Didampingi tour leader dan ustadz; bus, penginapan, dan makan diatur Simba."}
  }[mode];
  var pkgs=PACKAGES.map(function(p,i){return{p:p,i:i};}).filter(function(x){return x.p.mode===mode;});
  panel.innerHTML=
    '<div class="kicker">'+hero.k+'</div>'+
    tripToggle(mode)+
    '<h1>'+hero.h+'</h1><p>'+hero.p+'</p>'+
    '<div class="stats"><div class="stat"><b>'+modeRegions(mode).length+'</b><span>wilayah</span></div>'+
    '<div class="stat"><b>All-in</b><span>hotel · makan · bus</span></div>'+
    '<div class="stat"><b>DP</b><span>pembayaran fleksibel</span></div></div>'+
    '<h3>Paket '+MODE_LABEL[mode]+'</h3>'+
    pkgs.map(function(x){return pkgCard(x.p,x.i);}).join("")+
    '<h3>Wilayah &amp; destinasi</h3>'+
    '<p>Angka pada pin adalah jumlah destinasi di wilayah itu. Ketuk wilayahnya — bentuk wilayahnya terbuka di peta 3D dan semua destinasinya muncul.</p>'+
    regionCards(mode)+
    '<p class="note">Harga adalah rentang referensi paket biro wisata yang sudah berjalan, bukan harga final Simba. Harga final mengikuti musim dan hasil negosiasi mitra, dikonfirmasi sebelum kamu membayar. DP tidak dapat dikembalikan — dijelaskan jelas di awal.</p>';
  panel.scrollTop=0;
}
function renderRegion(id){
  var r=REGIONS[id],n=regionCount(id);
  var pkgs=PACKAGES.map(function(p,i){return{p:p,i:i};})
    .filter(function(x){return x.p.region===id&&(state.mode==="all"||x.p.mode===state.mode);});
  panel.innerHTML=
    '<button type="button" class="back" data-menu-go="'+(state.mode==="all"?"destinations":state.mode)+'">← Kembali</button>'+
    '<div class="kicker">'+esc(r.area)+' · '+r.modes.map(function(m){return MODE_LABEL[m];}).join(" · ")+'</div>'+
    '<h2 style="font-size:30px">'+esc(r.name)+(n>1?' <span class="avail open" style="vertical-align:middle">'+n+' destinasi</span>':'')+'</h2>'+
    '<p>'+(n>1?"Wilayah "+esc(r.name)+" terbuka di peta — landmark utamanya <b>"+esc(r.main.name)+"</b>, ditambah "+(n-1)+" destinasi lain di dalamnya. Ketuk salah satu untuk berjalan ke sana."
              :"Destinasi ziarah di "+esc(r.area)+".")+'</p>'+
    (n>1?'<h3>'+n+' destinasi di '+esc(r.name)+' — ketuk untuk memilih</h3><div class="chips">'+
      ['<button type="button" class="chip" data-sub="'+id+':-1">★ '+esc(r.main.name)+'</button>']
      .concat(r.subs.map(function(s,i){
        return '<button type="button" class="chip" data-sub="'+id+':'+i+'">'+esc(s.name)+'</button>';
      })).join("")+'</div><h3>Virtual Tour 3D</h3>':"")+
    (id==="jakarta"
      ?'<button type="button" class="vt-cta" data-virtual-tour="kotatua"><span class="play">▶</span><span>Mulai Virtual Tour Kota Tua Jakarta<small>Stasiun 1929, bank BI-Mandiri, Taman Fatahillah gratis 4 museum, ontel, Kali Besar-Toko Merah-Kota Intan, Bahari-Sunda Kelapa, Glodok</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="monas"><span class="play">▶</span><span>Mulai Virtual Tour Monas<small>Taman 80 ha gratis, terowongan utara-loket, museum 51 diorama, Ruang Kemerdekaan, cawan 45x45, lift ke puncak 115 m, lidah api; interior dilaporkan tutup pembersihan sejak 9 Sep 2026 cek status</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="tmii"><span class="play">▶</span><span>Mulai Virtual Tour TMII<small>Danau Archipelago, anjungan 6 zona gratis 08.00-16.00, angling gratis, kereta gantung A-B-C Rp50/60rb, Keong Emas, Jagat Satwa, Tirta Cerita 18.30 gratis; Istana Anak tutup</small></span></button>'+
      '<button type="button" class="vt-cta" data-virtual-tour="dufan"><span class="play">▶</span><span>Mulai Virtual Tour Ancol & Dufan<small>Gerbang Ancol Rp35rb + Dufan cek tanggal, 9 zona 31 wahana, Halilintar-Hysteria-Bianglala senja, Happy Family 2025; Conjuring +35rb</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="istiqlal"><span class="play">▶</span><span>Mulai Virtual Tour Istiqlal &amp; Katedral Jakarta<small>Jl. Katedral dua rumah ibadah gratis: Gate 5 tur gratis pinjam jubah, kubah 45 m 12 kolom 5 lantai, menara 96,66 m bedug, Teras Raksasa, terowongan terarrange zebra cross, Katedral 1901 Rozeta menara 60 m, Gua Maria, museum 2017, Natal registrasi parkir Istiqlal</small></span></button>'+'<button type="button" class="vt-cta" data-virtual-tour="seribu"><span class="play">▶</span><span>Mulai Virtual Tour Kepulauan Seribu Jakarta<small>Selatan ke utara: dermaga Jakarta feri Rp44-80rb speedboat Rp175-300rb cek dermaga 2026 Sunda Kelapa/Baywalk, 360 resmi gratis Tidung Kecil-Bidadari, Bidadari Martello, Onrust, Untung Jawa, Tidung Jembatan Cinta, Pari Pasir Perawan, Pramuka hatchery-keramba, Harapan-Kelapa Dua, Sebira</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="ragunan"><span class="play">▶</span><span>Mulai Virtual Tour Ragunan Jakarta<small>Pintu Utara Rp4.000 anak Rp3.000 Senin libur satwa, Children Zoo Rp2.500, pelikan, kapibara timur, singa-harimau tenggara, gorila Schmutzer Rp6.000/7.500, orangutan, Komodo, gajah, jerapah, kereta keliling, malam Sabtu buggy</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="bundaranhi"><span class="play">▶</span><span>Mulai Virtual Tour Bundaran HI Jakarta<small>Monumen Selamat Datang 1962 lihat saja, skydeck Astra tap-in Rp3.500 cek jam, MRT konkors 2027, Plaza Indo-Kempinski-Mandarin-Pullman, CFD Minggu 05.30-10.00, Light Festival-Purple Jakarta, NYE jam tutup belum diumumkan</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="gbk"><span class="play">▶</span><span>Mulai Virtual Tour GBK Senayan Jakarta<small>Stadion Utama oval temu gelang 1962 kapasitas berselisih, ring road &amp; Hutan Kota gratis, track reservasi Rp100rb/jam, Indonesia Arena-Istora-Madya-Akuatik, konser tukar gelang Basket Hall</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="glodok"><span class="play">▶</span><span>Mulai Virtual Tour Glodok Jakarta<small>Pecinan gratis: Gapura Chinatown, sarapan Gang Gloria Tak Kie-Kari Lam, toko herbal 1933, Petak Enam s.d. 21.00, pasar Petak Sembilan, Vihara Dharma Bhakti 1650, Candra Naya</small></span></button>'
      :id==="banten"
      ?'<button type="button" class="vt-cta" data-virtual-tour="anyer"><span class="play">▶</span><span>Mulai Virtual Tour Pantai Anyer<small>Jalan pesisir utara-selatan loket tiap spot, mercusuar 1885, Wonderland, Sambolo, Marbella-Aston, Karang Bolong, Sangiang</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="carita"><span class="play">▶</span><span>Mulai Virtual Tour Pantai Carita<small>Pasir Putih Rp10rb berasuransi, Pandan rasa Bali tutup Kamis, watersport keramba, Curug Putri Little Green Canyon, sunset Krakatau</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="tanjunglesung"><span class="play">▶</span><span>Mulai Virtual Tour Tanjung Lesung<small>KEK 1.500 ha 4 pantai: Lalassa Rp100rb watersport, Bodur sunset Rp50rb, Kalicaa privat tamu menginap, Ladda sunrise, Mongolian, Joglo</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="sawarna"><span class="play">▶</span><span>Mulai Virtual Tour Pantai Sawarna<small>Pita barat-timur Bayah: tiket desa Rp10rb gerbang lain tunai, Ciantir surfing, sunset Tanjung Layar, berenang hanya Legon Pari, Karang Taraje</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="ujungkulon"><span class="play">▶</span><span>Mulai Virtual Tour Ujung Kulon<small>Basis Peucang maks +-120/hari, tiket WNI Rp10/15rb, semenanjung tertutup demi badak, Handeuleum tutup, Krakatau Level II</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="baduy"><span class="play">▶</span><span>Mulai Virtual Tour Saba Budaya Baduy<small>Hanya Baduy Luar: Ciboleger registrasi+pemandu wajib, Kaduketug tenun gedogan, kamera berhenti di jembatan Ciujung, Dalam hanya kata</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="krakatau"><span class="play">▶</span><span>Mulai Virtual Tour Krakatau<small>Virtual saja jangan mendarat: cagar alam tanpa tiket wisata, Level II radius 2 km, pandang dari Sebesi &amp; Anyer-Carita</small></span></button>'
      :id==="malang"
      ?'<button type="button" class="vt-cta" data-virtual-tour="jatim2"><span class="play">▶</span><span>Mulai Virtual Tour Jatim Park 2<small>Parkir 150 bus tarif konfirmasi, mulut harimau, loket Rp150.000 weekday bundle Eco/Drive Rp175-200rb 08.30-16.30, aquarium-reptil-nocturnal bawah tanah, savana koridor kaca, feeding pelikan Rp10.000, Giant Pendulum 13.00-16.00, Tiger Land, Drive Thru, Museum Satwa, Eco Active</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="angkut"><span class="play">▶</span><span>Mulai Virtual Tour Museum Angkut<small>Parkir bus tarif belum terpublikasi, Pasar Apung depan, loket Rp110.000 flat 12.00-20.00, Main Hall, Runway 27, Pecinan, Batavia, Gangster Town, Eropa, Buckingham, Vegas, Hollywood, Rollover, Barbieland, Sinema 9D, parade 16.30</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="jatim1"><span class="play">▶</span><span>Mulai Virtual Tour Jatim Park 1<small>Parkir bus luas tarif konfirmasi, fasad ungu rusa emas-gong, loket Rp110.000 satu harga +Museum Tubuh Rp120rb +Mega Science Rp150rb 08.30-16.30, kepala Bagong, Kampung Nusantara, Science Center Tesla Coil, Ulat-Crazy Donut, Superman-Himalaya-Sky Swinger, Waterboom, pasar oleh-oleh</small></span></button>'+'<button type="button" class="vt-cta" data-virtual-tour="santerra"><span class="play">▶</span><span>Mulai Virtual Tour Santerra de Laponte<small>Bus parkir di dalam Rp30/40rb, kubah pintu masuk, loket reguler Rp30/35rb terusan 21 wahana Rp70/85rb 08.00-17.00, Rabbit Town, Little Korea-Amsterdam, taman bunga, Rainbow Slide, Bianglala 45 m, Dino World, go-kart</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="bns"><span class="play">▶</span><span>Mulai Virtual Tour Batu Night Spectacular<small>Parkir motor Rp5rb mobil Rp10rb bus konfirmasi, loket reguler Rp45/65rb terusan Rp115/125rb buka 15.00-23.00, topeng karnaval, wahana satuan Rp15rb, Lampion Garden, Stunt Show, Gokart Rp60rb, Night Market</small></span></button>'+'<button type="button" class="vt-cta" data-virtual-tour="selecta"><span class="play">▶</span><span>Mulai Virtual Tour Taman Rekreasi Selecta<small>Parkir motor Rp5rb mobil Rp10rb bus Rp20-50rb belum terverifikasi, loket reguler Rp50rb Paket Wahana Rp80rb terusan X Mikutopia Rp145rb buka 08.00-17.00 operator, akuarium koi, DinoRanch, kolam Belanda, taman bunga, Sky Bike, Bianglala merak</small></span></button>'+'<button type="button" class="vt-cta" data-virtual-tour="cobanrondo"><span class="play">▶</span><span>Mulai Virtual Tour Coban Rondo<small>Patung Sapi Pujon, loket teal reguler Rp25rb terusan Rp35/40rb labirin-archery-shooting parkir bus Rp20rb jam buka konflik, Fun Park flying fox-ATV-berkuda, Kafe Kentir, camping pinus, air terjun 84 m</small></span></button>'+'<button type="button" class="vt-cta" data-virtual-tour="jatim3"><span class="play">▶</span><span>Mulai Virtual Tour Jatim Park 3<small>Parkir bus tarif tanya booth belum terverifikasi, jam per zona resmi Dino 10-19 Legend 10-19 Musik 11-19 Glow 11.30-19.30 Fun Tech 12-21, harga indeks bundel Dino+Legend Rp140/170rb cek jtp.id, gerbang sauropoda, Museum Dino, Dino Fosil RC, Jelajah 5 Zaman, Sky Ride 350 m baru 2025, Hutan Dino, Ice Age, Istana Boneka, Legend Stars, Glow Garden, Museum Musik</small></span></button>'+'<button type="button" class="vt-cta" data-virtual-tour="cobanrais"><span class="play">▶</span><span>Mulai Virtual Tour Coban Rais<small>Bus parkir bawah pinus Hogieland tarif Rp50rb belum terverifikasi, loket hijau-putih Rp10-15rb tutup 15.00, Kenz Cafe bawah, tanjakan satu mobil, Kenz Hill sunrise bekas BFG, huruf BATU FLOWER GARDEN, Hobbit, wahana legacy status 2026 cek lokasi, glamping, trek sungai 2-2,5 km 4 jembatan, air terjun pita sempit tinggi 20 vs 70-75 m</small></span></button>'+'<button type="button" class="vt-cta" data-virtual-tour="jodipan"><span class="play">▶</span><span>Mulai Virtual Tour Kampung Warna-Warni Jodipan<small>Tiga pintu Juanda tiket Rp5rb lokal Rp10rb WNA cek papan jam 07.00-17.00 konflik, parkir bus belum terverifikasi, lorong payung, plaza Jiwa Arema, PLN Peduli Des 2026, jembatan kaca kuning 20-25 m, Tridi tiket terpisah Rp5rb, Biru Arema backdrop</small></span></button>'+'<button type="button" class="vt-cta" data-virtual-tour="balekambang"><span class="play">▶</span><span>Mulai Virtual Tour Pantai Balekambang<small>Gerbang merah tiket ±Rp20rb cek loket, parkir timur Regen satu tiket DAMRI KSPN, warung-camping-patung jerapah, muara tenang, dua jembatan rel cyan tiang marun, Pura Amerta Jati terkunci, Jembatan Panjang Rp10rb</small></span></button>'+'<button type="button" class="vt-cta" data-virtual-tour="prigen"><span class="play">▶</span><span>Mulai Virtual Tour Taman Safari Prigen<small>Gerbang gading gajah buka 08.30 masuk terakhir 16.00, Explorer dewasa Rp145/165rb Adventure Plus Rp190/200rb cek booking resmi, Safari Bus jadwal tanya petugas, safari satu arah llama-beruang-harimau-singa-rusa-macan-unta-badak-feeding gajah-kuda nil-jerapah, Baby Zoo, Elephant Plaza, Temple dilarang merekam, Dolphin, Australiana carnival, wahana Boom Boom Boat, Aquatic-Water World-ILM-Enchanting zona resmi, Night Safari Jingle Jungle 24-30 Des Rp150rb</small></span></button>'+'<button type="button" class="vt-cta" data-virtual-tour="madaka"><span class="play">▶</span><span>Mulai Virtual Tour Air Terjun Madakaripura<small>Bailey sementara beban belum terverifikasi, parkir pertama lanjut ojek ±3-4 km, loket tiket konflik cek loket, helm biru ponco warna-warni, patung Gajah Mada, 4 penyeberangan sungai, Coban Kembar, warung-jembatan kecil, tirai hujan satu orang, amfiteater ±200 m, Sapih belum dibuka</small></span></button>'+'<button type="button" class="vt-cta" data-virtual-tour="petik"><span class="play">▶</span><span>Mulai Virtual Tour Petik Apel Batu<small>Dua operator: Kusuma TERLARIS di Kusuma shuttle jatah 4 makan di tenda harga konflik cek loket, Kleine Holland, Kebun 8 Rp25rb makan sepuasnya rujakan timbang Rp35rb/kg Jul 2026, tarif parkir bus belum terverifikasi</small></span></button>'
      :id==="bromo"
      ?'<button type="button" class="vt-cta" data-virtual-tour="bromo"><span class="play">▶</span><span>Mulai Virtual Tour Bromo Tengger Semeru<small>Gateway Cemoro Lawang, tiket online Rp54/79rb + retribusi Rp25rb, sunrise Penanjakan 2.770 mdpl, jeep ke lautan pasir, Pura Poten, kawah dari 1 km, Pasir Berbisik, savana Watangan, jembatan kaca Seruni</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="tumpak"><span class="play">▶</span><span>Mulai Virtual Tour Tumpak Sewu<small>Bus Parikesit Malang Rp40rb, loket WNI Rp20rb WNA Rp100rb dilaporkan, jam 06.00-17.00 konflik turun sebelum 14.00, panorama tirai 120 m, tangga terpisah baru 16 Des 2026, dasar amfiteater, Telaga Biru tidak biru Jul 2026, Goa Tetes, Kapas Biru, Semeru Level III</small></span></button>'
      :id==="dieng"
      ?'<button type="button" class="vt-cta" data-virtual-tour="dieng"><span class="play">▶</span><span>Mulai Virtual Tour Dieng Plateau<small>Bus besar parkir Wonosobo, minibus ke Sembungan, subuh Sikunir 2.263 mdpl, Ratapan Angin, Telaga Warna-Pengilon, Arjuna, boardwalk Sikidang</small></span></button>'+
      '<button type="button" class="vt-cta" data-virtual-tour="nepal"><span class="play">▶</span><span>Mulai Virtual Tour Nepal van Java<small>Bus besar parkir bawah, ojek naik Dusun Butuh, huruf peach, Taman Depok, masjid, menara viral, gerbang Sejati, Sitegong-Sukomakmur</small></span></button>'+
      '<button type="button" class="vt-cta" data-virtual-tour="menjer"><span class="play">▶</span><span>Mulai Virtual Tour Telaga Menjer<small>Bus besar transit Kalianget, micro-bus gerbang PLTA, pintu utama Rp5rb, perahu Rp20rb, Pandangan Pertama, Bukit Cinta, Kahyangan Skyline</small></span></button>'+
      '<button type="button" class="vt-cta" data-virtual-tour="silancur"><span class="play">▶</span><span>Mulai Virtual Tour Silancur Highland<small>Minibus naik Kaliangkrik, loket mosaik Rp10/15rb, tangga turf, taman bunga, jembatan kaca, kafe berlevel, glamping silinder, sunrise Sumbing</small></span></button>'
      :id==="jogja"
      ?'<button type="button" class="vt-cta" data-virtual-tour="borobudur"><span class="play">▶</span><span>Mulai Virtual Tour Borobudur<small>Turun dari bus, jalan bebas seperti game 3D</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="prambanan"><span class="play">▶</span><span>Mulai Virtual Tour Prambanan<small>Turun dari bus, jalan bebas seperti game 3D</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="keraton"><span class="play">▶</span><span>Mulai Virtual Tour Keraton Jogja<small>Turun dari bus di Alun-alun Utara, jalan bebas seperti game 3D</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="tamansari"><span class="play">▶</span><span>Mulai Virtual Tour Taman Sari<small>Turun dari bus di Plaza Ngasem, jalan bebas seperti game 3D</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="malioboro"><span class="play">▶</span><span>Mulai Virtual Tour Malioboro<small>Turun dari bus di Kotabaru, jalan Tugu sampai Titik Nol seperti game 3D</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="merapi"><span class="play">▶</span><span>Mulai Virtual Tour Lava Tour Merapi<small>Turun dari bus di basecamp, naik jeep terbuka ke Museum, Batu Alien, Bunker & Kali Kuning</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="breksi"><span class="play">▶</span><span>Mulai Virtual Tour Tebing Breksi<small>Turun dari bus di loket, naik tangga naga ke puncak sunset & jeep Candi Ijo</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="heha"><span class="play">▶</span><span>Mulai Virtual Tour HeHa Sky View<small>Turun dari bus di kantong parkir Patuk, teras balon, Sky Glass & Zona Aksi</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="obelix"><span class="play">▶</span><span>Mulai Virtual Tour Obelix Hills<small>Bus parkir di bawah, shuttle naik, gapura pelangi, Casa Mexicana & sunset bukit batu</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="seaview"><span class="play">▶</span><span>Mulai Virtual Tour Obelix Sea View<small>Bus parkir di bawah, shuttle naik Jl. Paralayang, amphitheatre mosaik, infinity pool & sunset laut</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="pengger"><span class="play">▶</span><span>Mulai Virtual Tour Pinus Pengger<small>Parkir seberang jalan, tangga pinus, tangan raksasa Panca Wara & lampu kota Jogja</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="mangunan"><span class="play">▶</span><span>Mulai Virtual Tour Hutan Pinus Mangunan<small>Bus study tour, loket Rp7rb, boardwalk menurun, kabut pagi & amphitheatre bangku lengkung</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="parangtritis"><span class="play">▶</span><span>Mulai Virtual Tour Pantai Parangtritis<small>Bus di bekas TPR lama, tiket terusan Rp15rb, pasir hitam, gumuk, seafood Depok & senja Bukit Paralayang</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="timang"><span class="play">▶</span><span>Mulai Virtual Tour Pantai Timang<small>Bus di basecamp, jeep Rp400rb jalur berbatu, gondola kuning & jembatan tali ke Pulau Panjang, lobster Pak Sis</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="jomblang"><span class="play">▶</span><span>Mulai Virtual Tour Goa Jomblang<small>Bus jalan berbatu, pendopo Rp500rb maks 100/hari, turun tali 60 m, hutan purba & cahaya surga</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="pindul"><span class="play">▶</span><span>Mulai Virtual Tour Goa Pindul & Sungai Oyo<small>Bus di basecamp, cave tubing ban hitam 350 m, shuttle, river tubing Oyo & Air Terjun Pengantin</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="bintang"><span class="play">▶</span><span>Mulai Virtual Tour Bukit Bintang<small>Gratis tanpa loket: bangku beton tepi tebing, jagung bakar, teras warung & karpet lampu kota</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="alkid"><span class="play">▶</span><span>Mulai Virtual Tour Alun-alun Kidul<small>Gratis tanpa loket: masangin beringin kembar, odong-odong campervan neon & angkringan lesehan</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="beringharjo"><span class="play">▶</span><span>Mulai Virtual Tour Pasar Beringharjo<small>Turun Trans Jogja di Halte Malioboro 3, sarapan pecel-gudeg, los batik, jamu-rempah, bakpia & es dawet</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="ullen"><span class="play">▶</span><span>Mulai Virtual Tour Museum Ullen Sentalu<small>Drop-off Kaliurang, pilih tur Adiluhung/Skriptorium/Vorstenlanden, gua andesit, kampung di atas air & Beukenhof</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="bhumi"><span class="play">▶</span><span>Mulai Virtual Tour Bhumi Merapi<small>Bus parkir di bawah, tiket Rp35rb, mini zoo, Hobbit, Langlang Buana & Santorini mini</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="ibarbo"><span class="play">▶</span><span>Mulai Virtual Tour Ibarbo Park<small>Apron bus raksasa, tiket 3 tingkat, aviary, Funtown donat pink, Carnival bebek & Splash</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="suraloka"><span class="play">▶</span><span>Mulai Virtual Tour Suraloka Interactive Zoo<small>Parkir seberang jalan, Nocturnal-Aquatic-Reptile, feeding alpaca, kandang 3 lantai & otter show</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="ledok"><span class="play">▶</span><span>Mulai Virtual Tour Ledok Sambi<small>Donasi sukarela, tangga curam ke lembah, piknik tikar Kali Kuning, flying fox & camping</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="ratuboko"><span class="play">▶</span><span>Mulai Virtual Tour Ratu Boko<small>Parkir bawah bukit, tangga, gerbang 5 pintu, kaputren & sunset Andrawina</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="candiijo"><span class="play">▶</span><span>Mulai Virtual Tour Candi Ijo<small>Bus di bawah, jeep Breksi naik, 11 teras, perwara, lingga-yoni & golden panorama</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="indrayanti"><span class="play">▶</span><span>Mulai Virtual Tour Pantai Indrayanti<small>TPR Rp15rb 23 pantai, bus di parkir utara, resto kanopi putih, pasir putih, Bukit Karang & senja</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="drini"><span class="play">▶</span><span>Mulai Virtual Tour Pantai Drini<small>TPR Rp15rb cashless, jembatan pulau Rp3rb, kano timur Rp50rb, rip barat, Drini Park & On The Rock</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="wediombo"><span class="play">▶</span><span>Mulai Virtual Tour Pantai Wediombo<small>TPR Rp8rb juga Jungwok, parkir atas, tangga turun, surfing, laguna zamrud 600 m & senja barat</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="sadranan"><span class="play">▶</span><span>Mulai Virtual Tour Pantai Sadranan<small>TPR Rp15rb 23 pantai QRIS, parkir bus barat, jeep merah, kano Rp100rb, snorkeling & batu karang berhutan</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="nglambor"><span class="play">▶</span><span>Mulai Virtual Tour Pantai Nglambor<small>TPR Rp5rb tercatat (klaim Rp6-10rb), parkir atas, ojek Rp5rb turun, snorkeling-kano Rp50rb, batu Kalong-Kuntul</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="siung"><span class="play">▶</span><span>Mulai Virtual Tour Pantai Siung<small>TPR Rp5rb tunai di darat, teluk karang raksasa, panjat tebing, camping, trek Pengilon-Banyu Tibo</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="ngobaran"><span class="play">▶</span><span>Mulai Virtual Tour Pantai Ngobaran<small>TPR Rp8-10rb, bus dikawal, Pura Segara Wukir, Prasasti naga, karang alga hijau</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="srigethuk"><span class="play">▶</span><span>Mulai Virtual Tour Air Terjun Sri Gethuk<small>Tiket Rp15rb + gethek Rp10rb = Rp25rb, Goa Rancang Kencono, Sungai Oyo, 3 tingkat</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="puncaksegoro"><span class="play">▶</span><span>Mulai Virtual Tour Puncak Segoro<small>Bus tidak bisa masuk, shuttle Elf, Cliff Bar Rp55rb, Segoro Hinggil Rp80rb inclinator, senja tebing</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="kalibiru"><span class="play">▶</span><span>Mulai Virtual Tour Kalibiru<small>Sepi sebagian tutup, tiket Rp10rb, bus tidak bisa naik, spot terkunci, Gardu Pandang 1 & Sermo surut</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="pulepayung"><span class="play">▶</span><span>Mulai Virtual Tour Pule Payung<small>Tiket Rp20rb, bus tanpa parkir, Keranjang Sultan, Café Angkasa, Wolu & Sermo surut</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="waduksermo"><span class="play">▶</span><span>Mulai Virtual Tour Waduk Sermo<small>Tiket Rp10rb, perahu Rp10rb pelampung wajib, camping Rp15rb, bendungan ditutup, makam surut</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="kiskendo"><span class="play">▶</span><span>Mulai Virtual Tour Goa Kiskendo<small>Tiket Rp10rb, bus belum terverifikasi, wajah baru kepala bertaring, goa licin guano, Sumitro Rp350rb terpisah</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="sonobudoyo"><span class="play">▶</span><span>Mulai Virtual Tour Museum Sonobudoyo<small>Tiket Rp10rb s.d. 21.00, bus di Ngabean/Menara Kopi, pendopo gamelan, Hasta Brata 6 lantai</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="vredeburg"><span class="play">▶</span><span>Mulai Virtual Tour Benteng Vredeburg<small>Tiket resmi Rp15-25rb buka malam, bus di Ngabean/Menara Kopi, 55 minirama, fountain Tirta Abirawa</small></span></button>'+
        '<button type="button" class="vt-cta" data-virtual-tour="tamanpintar"><span class="play">▶</span><span>Mulai Virtual Tour Taman Pintar<small>Oval-Kotak Rp14-24rb 08.30-16.00, bus drop Sriwedani, Koridor Air, Planetarium, Dino Adventure</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="jogjabay"><span class="play">▶</span><span>Mulai Virtual Tour Jogja Bay<small>09.00-16.00, high season Rp85rb, 14 wahana rotasi, South Beach, Brando, Ziggy, Museum Air</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="sambisari"><span class="play">▶</span><span>Mulai Virtual Tour Candi Sambisari<small>Tiket resmi Rp9.750, turun 6,5 m ke lubang candi, perwara barat, lingga-yoni</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="kalasan"><span class="play">▶</span><span>Mulai Virtual Tour Candi Kalasan<small>Tiket resmi Rp5rb, candi Tara 778 M ber-perancah, cella tertutup, 52 stupa</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="sari"><span class="play">▶</span><span>Mulai Virtual Tour Candi Sari<small>Tiket resmi Rp9.750, vihara 3 ruang masih dimasuki, perancah belakang, 9 stupa, kelelawar</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="hehaocean"><span class="play">▶</span><span>Mulai Virtual Tour HeHa Ocean View<small>Tebing Samudra Hindia Panggang, HTM Rp30/35rb + retribusi Rp8rb, 11 spot foto gratis, bus medium Rp25rb</small></span></button>'
      :id==="bandung"
      ?'<button type="button" class="vt-cta" data-virtual-tour="kawahputih"><span class="play">▶</span><span>Mulai Virtual Tour Kawah Putih Ciwidey<small>Bus parkir bawah Rp48rb tidak naik, loket paket Rp63rb WNI/Rp122rb WNA jam konflik cek loket, ontang-anting oranye 5 km, plaza atas tanpa warung, Skywalk Cantigi, sunrise Sunan Ibu, danau toska surut akhir 2026, Jembatan Apung baru 2025, Gua Belanda</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="farmhouse"><span class="play">▶</span><span>Mulai Virtual Tour Farmhouse Susu Lembang<small>Parkir depan seberang Great Asia Afrika tarif/kapasitas bus konfirmasi, loket scan belok kiri tiket Rp35/40rb vs Rp40rb flat cek loket 09.00-18.00/08.00-19.00, Gembok Cinta, koi-merpati, Hobbit lumut, plaza Eropa kincir merah kostum Rp85rb/jam, gelato, Pabrik Kue, arkade atas, Paris Train Rp25rb, balkon balon Rp20rb, playground gratis, slide tutup perbaikan, petting zoo, tukar susu</small></span></button>'+
       '<button type="button" class="vt-cta" data-virtual-tour="greatasia"><span class="play">▶</span><span>Mulai Virtual Tour Great Asia Afrika Lembang<small>Seberang Farmhouse, parkir punggungan tarif bus konfirmasi, loket Rp50rb flat+voucher 09.00-18.00/08.00-19.00 weekend cek loket, Museum LOTUS 2025, Korea kimchi, Thailand, Turki kubah, gondola Rp10rb, Jaipur-Taj, Indonesia taman bunga, Jepang torii, Skyride Rp30rb 250 m, Afrika lereng atas, River Train Rp25rb, food court tukar voucher</small></span></button>'+'<button type="button" class="vt-cta" data-virtual-tour="floating"><span class="play">▶</span><span>Mulai Virtual Tour Floating Market Lembang<small>Jl. Grand Hotel 33E danau Situ Umar, parkir atas-bawah motor Rp5rb mobil Rp10rb tarif bus belum terverifikasi, loket Rp40.000 tukar minuman jam weekday 09-18 vs 08-19 Nataru cek loket Sabtu s.d. 21.00, Kota Mini Eropa tiket terpisah, Kolam Hijab, Rainbow Garden, Rainbow Slide puncak dewasa Rp30rb anak Rp15rb, adventure Rp65rb, sawah Tajug, Rabbit House, dermaga Royal Cruise Rp35rb, Kereta Danau Rp35rb ke Pasar Apung koin kuning Rp5rb biru Rp10rb, Kyotoku terapung bergoyang, kasih makan ikan, gokart Rp60rb</small></span></button>'+'<button type="button" class="vt-cta" data-virtual-tour="tangkuban"><span class="play">▶</span><span>Mulai Virtual Tour Tangkuban Perahu<small>Lembang Cikole loket WNI Rp30/40rb bus Rp120/135rb jam buka konflik tutup 17.00, bus parkir bawah shuttle naik, rim Kawah Ratu Tugu Macan Bukit Sangkuriang, masjid kubah emas, Upas Hill ditutup, Domas berpemandu kolam mint rebus telur</small></span></button>'+
        '<button type="button" class="vt-cta" data-virtual-tour="orchid"><span class="play">▶</span><span>Mulai Virtual Tour Orchid Forest Cikole<small>Parkir A/B bus Rp50rb, gerbang Rp40rb jam Sen/Jum konflik, Golden Pine biru, Orchid House segitiga, Rabbit Forest, Castle Rp40rb, Wood Bridge maks 5 di atas Garden of Light, shuttle gratis</small></span></button>'+'<button type="button" class="vt-cta" data-virtual-tour="dusun"><span class="play">▶</span><span>Mulai Virtual Tour Dusun Bambu Lembang<small>Parkir bawah bus bisa masuk tarif konfirmasi, gelang Rp25/30/40rb jam musiman cek resmi, shuttle gratis naik, Pasar Khatulistiwa, Path of Water dinding oval, Arimbi, Water Coaster, Lembur Urang, Purbasari, malam Mystical Forest</small></span></button>'+'<button type="button" class="vt-cta" data-virtual-tour="angklung"><span class="play">▶</span><span>Mulai Virtual Tour Saung Angklung Udjo<small>Jl. Padasuka 118, loket Rp85rb kalung angklung, snack sambutan, workshop, Bale Karesmen 9 segmen interaktif 15.30</small></span></button>'
      :'<button type="button" class="vt-soon" disabled>Virtual Tour segera hadir</button>')+
    '<button type="button" class="subrow main" data-sub="'+id+':-1"><span class="n">★</span>'+
    '<span><b>'+esc(r.main.name)+(r.main.soon?' <span class="avail ziarah">segera hadir</span>':'')+'</b><small>'+esc(r.main.desc)+'</small></span><span class="go">›</span></button>'+
    r.subs.map(function(s,i){
      return '<button type="button" class="subrow" data-sub="'+id+':'+i+'"><span class="n">'+(i+2)+'</span>'+
        '<span><b>'+esc(s.name)+(s.soon?' <span class="avail ziarah">segera hadir</span>':'')+'</b><small>'+esc(s.desc)+'</small></span><span class="go">›</span></button>';
    }).join("")+
    (pkgs.length?'<h3>Paket ke '+esc(r.name)+'</h3>'+pkgs.map(function(x){return pkgCard(x.p,x.i);}).join(""):"")+
    '<p class="note">Harga paket adalah rentang referensi biro wisata yang sudah berjalan. Harga final Simba dikonfirmasi setelah negosiasi mitra.</p>';
  panel.scrollTop=0;
}
function renderSub(id,idx){
  var r=REGIONS[id];
  var item=idx<0?r.main:r.subs[idx];
  var pkgs=PACKAGES.map(function(p,i){return{p:p,i:i};})
    .filter(function(x){return x.p.region===id&&(state.mode==="all"||x.p.mode===state.mode);});
  panel.innerHTML=
    '<button type="button" class="back" data-region="'+id+'">← '+esc(r.name)+'</button>'+
    '<div class="kicker">'+esc(r.name)+' · '+esc(r.area)+(idx<0?" · landmark utama":"")+'</div>'+
    '<h2 style="font-size:30px">'+esc(item.name)+'</h2>'+
    '<p>'+esc(item.desc)+'</p>'+
    ((id==="dieng"&&idx<0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="dieng"><span class="play">▶</span><span>Mulai Virtual Tour Dieng Plateau<small>Bukit Sikunir Sembungan 2.263 mdpl, bus besar berhenti di Wonosobo lanjut minibus 12-18 kursi, tiket desa ±Rp15rb rentang Rp10-20rb jam 02.00-18.00 vs 24 jam konflik, naik tangga batu 20-45 menit gelap headlamp, Pos 2, sunrise Sindoro-Sumbing di atas lautan awan bisa berkabut total seperti 9 Okt 2026, turun sarapan pelataran, lanjut sirkuit Ratapan Angin-Telaga-Arjuna-Sikidang, Geopark Nasional 2025</small></span></button>'
      :(id==="dieng"&&idx===0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="dieng"><span class="play">▶</span><span>Mulai Virtual Tour Dieng Plateau<small>Telaga Warna Dieng Wetan ±2.000 mdpl ±40 ha berubah toska-hijau-kuning kemerahan karena belerang dan matahari, tiket domestik ±Rp22rb akhir pekan ±Rp27rb asing ±Rp150rb angka lama Rp12,5-15rb kemungkinan basi jam konflik, dek bundar cokelat kemerahan Des 2026, jalur tepi 1,5 km, Pengilon cermin gelap, Gua Semar-Jaran, mulai subuh dari Sikunir</small></span></button>'
      :(id==="dieng"&&idx===1)
      ?'<button type="button" class="vt-cta" data-virtual-tour="dieng"><span class="play">▶</span><span>Mulai Virtual Tour Dieng Plateau<small>Batu Pandang Ratapan Angin ±2.100 mdpl dua boulder andesit di atas Dieng Plateau Theatre, naik ±300 m 10-15 menit, tiket ±Rp15rb rentang Rp10-30rb combo Telaga/Theatre belum jelas parkir motor Rp2rb mobil Rp5rb tabel 2025, telaga kembar Warna-Pengilon dan Prau satu bingkai, tanpa segmen video terverifikasi khusus spot ini</small></span></button>'
      :(id==="dieng"&&idx===2)
      ?'<button type="button" class="vt-cta" data-virtual-tour="dieng"><span class="play">▶</span><span>Mulai Virtual Tour Dieng Plateau<small>Candi Arjuna Dieng Kulon Batur Banjarnegara ±1 ha 5 candi abad ke-7 s.d. ke-9 tertua di Jawa, deret utara-selatan hadap barat Semar di depan Arjuna, Dwarawati-Bima-Gatotkaca di luar pagar, kain jarik dipinjamkan, terusan Sikidang Rp30rb/Rp35rb asing Rp50/60rb jam resmi Disparbud 07.00-16.00 vs panduan 17.00 konflik, parkir ±200 mobil 400 motor, ruwatan DCF XVI 28-30 Agu 2026</small></span></button>'
      :(id==="dieng"&&idx===3)
      ?'<button type="button" class="vt-cta" data-virtual-tour="dieng"><span class="play">▶</span><span>Mulai Virtual Tour Dieng Plateau<small>Kawah Sikidang Dieng Kulon lapangan lumpur-uap datar, boardwalk Jembatan Kahyangan >1 km, kawah utama berpindah seperti kidang, kolam lumpur belerang kuning, masker dianjurkan kabut tebal bisa ditutup, satu tiket terusan Arjuna Rp30/35rb, parkir motor Rp3rb mobil Rp7rb sekunder, keluar lewat suvenir, tiket 6 objek Rp60/70rb belum pasti dijual harian</small></span></button>'
      :(id==="dieng"&&idx===4)
      ?'<button type="button" class="vt-cta" data-virtual-tour="nepal"><span class="play">▶</span><span>Mulai Virtual Tour Nepal van Java<small>Dusun Butuh Desa Temanggung Kaliangkrik Magelang lereng Sumbing ±1.600-1.750 mdpl sumber beda, bus besar parkir bawah nama Bendongan/Sekar Pajang dilaporkan belum terverifikasi lanjut shuttle-ojek, jalan diaspal 1 Des 2024 tetap curam Simangu 35 derajat jalur Adipuro rusak, tiket konsensus Rp10rb parkir motor Rp3rb mobil Rp10rb jam 07.00-17.00 Jumat konflik cek @nepal_van_java, ojek keliling Rp35rb Taman Depok-Masjid Baituttaqwa-gardu atas-Top Sky View, huruf peach, menara viral pagi terkunci, gerbang Jalur Sejati, sirkuit Sitegong-Sukomakmur tiket Rp10rb masing-masing, jeep operator Rp400rb-1jt, terbaik sebelum 09.00 lalu kabut</small></span></button>'
      :(id==="dieng"&&idx===5)
      ?'<button type="button" class="vt-cta" data-virtual-tour="menjer"><span class="play">▶</span><span>Mulai Virtual Tour Telaga Menjer<small>Maron Garung Wonosobo ±12 km, bus besar transit Kalianget/Wonosobo tarif parkir Menjer belum terverifikasi lanjut micro-bus, gerbang PLTA Garung, pintu utama Rp5.000, Pandangan Pertama Rp10.000+parkir motor Rp5.000 mobil tidak masuk, Kahyangan Skyline Rp15.000 jam konflik, perahu bersama Rp20.000 semua dermaga, perahu pribadi Rp70-250rb belum pasti, camping paket tenda Rp100.000, dermaga utama ada papan berlubang</small></span></button>'
      :(id==="dieng"&&idx===6)
      ?'<button type="button" class="vt-cta" data-virtual-tour="silancur"><span class="play">▶</span><span>Mulai Virtual Tour Silancur Highland<small>Dadapan Mangli Kaliangkrik Magelang ±1.300 mdpl lereng Sumbing, jalan sempit tanjakan-tikungan minibus andal bus besar sulit parkir bus Rp20rb belum terverifikasi, tiket Rp10.000/Rp15.000 anak <6 Rp5.000 Sabtu ambigu, parkir mobil Rp10.000 motor Rp3-5.000 beda sumber, buka 05.00 tutup 21.00-22.00 konflik camping 24 jam, loket mosaik tangga turf, taman bunga berteras, ayunan, gardu, jembatan kaca biaya terpisah belum pasti, kafe berlevel harga menu belum terverifikasi, cottage marun, glamping silinder Rp650-975rb beda sumber, jeep operator Rp450-950rb, sunrise terbaik 05.00-07.00</small></span></button>'
      :(id==="bromo"&&idx<0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="bromo"><span class="play">▶</span><span>Mulai Virtual Tour Bromo Tengger Semeru<small>Gateway Cemoro Lawang bus besar di luar kaldera lanjut jeep lokal wajib pasir-savana, tiket online WNI Rp54.000/libur Rp79.000 WNA Rp255.000 kuota 2.752, retribusi Probolinggo Rp25/35rb, layanan 00.00-17.00 WIB SOP indeks klaim 24 jam konflik, jeep tanpa tarif resmi Sukapura all-in Rp1,0-1,3jt Malang Rp1,7-1,75jt lokal ±Rp650-900rb, parkir bus dan DAMRI 2026 belum terverifikasi, Penanjakan 2.770 mdpl, Pura Poten batas legal, kawah Level II dari minimal 1 km, savana Watangan, jembatan kaca Seruni Rp55/110rb</small></span></button>'
      :(id==="bromo"&&idx===0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="bromo"><span class="play">▶</span><span>Mulai Virtual Tour Bromo Tengger Semeru<small>Penanjakan 1 rim barat laut ±2.770 mdpl 5-10°C datang 03.30-04.00 saat ramai, teras railing warung parkir jeep, Bromo-Batok depan Semeru latar lautan awan, Kedaluh ex-Kingkong Lemah Pasar ex-Cinta ±2.680 mdpl, Pusung Duwur dan Hillside Cafe via Tumpang, macet jeep 3 km pernah menggagalkan sunrise Des 2026</small></span></button>'
      :(id==="bromo"&&idx===1)
      ?'<button type="button" class="vt-cta" data-virtual-tour="bromo"><span class="play">▶</span><span>Mulai Virtual Tour Bromo Tengger Semeru<small>Pasir Berbisik sektor timur-tenggara sirkuit standar, dataran abu pucat matahari keras gelap saat basah, desis angin dan lokasi film, nama Pusung Gedhe masih usulan, sektor persis timur vs selatan sumber berbeda, bab video operator Des 2026 gabungan kawah-pasir-savana tidak bisa dipecah</small></span></button>'
      :(id==="bromo"&&idx===2)
      ?'<button type="button" class="vt-cta" data-virtual-tour="bromo"><span class="play">▶</span><span>Mulai Virtual Tour Bromo Tengger Semeru<small>Savana Lembah Watangan ex-Bukit Teletubbies selatan kaldera ±382 ha, hijau menyala musim hujan cokelat emas kemarau, bekas bakar Agu-Sep 2026 menghijau 2-3 minggu Penanjakan buka lagi 23 Okt 2026, keluar Jemplang-Malang sharing ±Rp275-370rb/orang</small></span></button>'
      :(id==="bromo"&&idx===3)
      ?'<button type="button" class="vt-cta" data-virtual-tour="tumpak"><span class="play">▶</span><span>Mulai Virtual Tour Tumpak Sewu<small>Sidomulyo Pronojiwo Lumajang, bus Parikesit Pasar Gadang Rp40.000 angkot Rp5.000, loket WNI Rp20.000 WNA Rp100.000 dilaporkan angka lain beredar, jam Nov 2026 06.00-17.00 konflik daftar lama turun sebelum 14.00 atau pemandu Rp200rb/grup, parkir atas tarif resmi belum terverifikasi, sewa sepatu Rp20rb, panorama tirai ±120 m, tangga naik-turun terpisah selesai 16 Des 2026, persimpangan Goa Tetes, dasar papan Coban Sewu dugaan pungutan Des 2026, Telaga Biru tidak biru, Goa Tetes termasuk tiket belum pasti, Kapas Biru terpisah, Semeru Level III lahar Nov 2026</small></span></button>'
      :(id==="malang"&&idx<0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="angkut"><span class="play">▶</span><span>Mulai Virtual Tour Museum Angkut<small>Jl. Terusan Sultan Agung No.2 Batu, parkir bus tarif/kapasitas belum terpublikasi resmi, Pasar Apung sebelum gerbang perahu Rp10-20rb bertentangan, tiket Rp110.000 flat pricelist Des 2026 JP1+Angkut Rp160rb buka 12.00-20.00, Vehicle 14.00 akhir pekan Man On Fire 15.15 Parade 16.30, Main Hall Mobil RI Bell 47J, L2 panel sepia, Runway 27 RI-1, Pecinan-Batavia-Stasiun Kota, Gangster-Broadway foam party, Eropa Italia-Paris-Jerman-Turki-London Belanda belum pasti kebakaran London 8 Mei 2025, Buckingham, Vegas, Hollywood, Rollover Rp20rb min 8th, Barbieland termasuk tiket, Sinema 9D</small></span></button>'
      :(id==="malang"&&idx===0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="jatim2"><span class="play">▶</span><span>Mulai Virtual Tour Jatim Park 2<small>Jl. Oro-Oro Ombo No.9 Batu, parkir resmi 150 bus/500 mobil/670 motor tarif terkini belum terverifikasi, mulut harimau BATU SECRET ZOO, loket pricelist Des 2026 Rp150.000 hari biasa saja tercantum bundle +Eco Active/Drive Thru Rp175.000/Rp200.000 buka 08.30-16.30, VIP Aquarium 3D mulai Rp15.000, Monkey Island, Lemur Kingdom 6 spesies, Fantastic Aquarium-Reptile-Nocturnal bawah tanah, savana koridor kaca, badak putih, gajah, feeding pelikan Rp10.000, e-bike harga belum pasti, Giant Pendulum 270° 13.00-16.00, Tiger Land, Drive Thru anak Rp70rb dewasa Rp100rb, Museum Satwa termasuk tiket, Eco Active penguin-capybara</small></span></button>'
      :(id==="malang"&&idx===1)
      ?'<button type="button" class="vt-cta" data-virtual-tour="santerra"><span class="play">▶</span><span>Mulai Virtual Tour Santerra de Laponte<small>Florawisata Santerra de Laponte, Jurangrejo Pandesari Pujon Kab. Malang bukan Kota Batu, bus besar parkir di dalam Rp40.000 bus sedang Rp30.000 mobil Rp10.000 Elf Rp25.000 vlog Des 2025 tarif motor terpotong, kubah krem FLORA WISATA, loket resmi reguler Rp30.000/Rp35.000 terusan 21 wahana Rp70.000/Rp85.000 buka 08.00-17.00 anak <90cm dilaporkan gratis, Rabbit Town-hidroponik-rumah jamur, wahana shooting baru belum berfungsi Des 2026, Kids Zone-kolam, Little Korea-Amsterdam, taman bunga menara pelangi, Tower Drop-Colombus, Rainbow Slide 100 m, Glow-Mirror Maze, kastil Bianglala 45 m Mega Disco, jembatan kaca, Dino World air terjun Keranjang Sultan Rp25rb, go-kart Rp25rb jalan lagi 2026, keluar toko bunga</small></span></button>'
      :(id==="malang"&&idx===2)
      ?'<button type="button" class="vt-cta" data-virtual-tour="petik"><span class="play">▶</span><span>Mulai Virtual Tour Petik Apel Batu<small>Dua operator karena paling laris se-Batu belum terbukti: Kusuma Agrowisata Ngaglik parkir bus luas tarif belum terverifikasi, loket harga apel konflik Rp35-60rb jam konflik cek loket, air mancur ayam Waterpark, Kleine Holland ex-De Tjangkul, kursi hijau shuttle putih kebun 14 ha, buah naga-jambu kristal, blok rotasi Manalagi-Anna panen 2x/tahun, jatah 4 buah diputar jangan ditarik, dilarang makan di kebun makan di tenda lalat buah, camping-glamping; Kebun 8 Tulungrejo Bumiaji loket Rp25.000 makan sepuasnya Jul 2026 panduan lama Rp15.000, diantar 5-10 menit dekat Mikutopia, pos keranjang toska olahan keripik-jus-cuka, Manalagi-Rome Beauty-Anna jumbo, jeruk siam madu belum tentu panen Granny Smith, rujakan bawah pohon, timbang bawa pulang Rp35.000/kg, musim terbaik Des-Feb</small></span></button>'
      :(id==="malang"&&idx===3)
      ?'<button type="button" class="vt-cta" data-virtual-tour="bromo"><span class="play">▶</span><span>Mulai Virtual Tour Bromo Tengger Semeru<small>Bromo dari Malang via Tumpang-Jemplang, jeep kota Malang all-in Rp1.700.000-1.750.000 sharing open trip ±Rp275.000-370.000/orang, Pusung Duwur dan Hillside Cafe 360°, sunrise Penanjakan, kawah kini tutup radius 1 km Level II sejak erupsi 5 Nov 2026</small></span></button>'
      :(id==="malang"&&idx===4)
      ?'<button type="button" class="vt-cta" data-virtual-tour="jatim1"><span class="play">▶</span><span>Mulai Virtual Tour Jatim Park 1<small>Jl. Kartika No.2 Sisir Batu, parkir bus sangat luas tarif belum terverifikasi resmi, fasad ungu Jawa Timur Park I rusa emas dan gong besar, loket pricelist Des 2026 Rp110.000 satu harga terusan Museum Tubuh Rp120.000 terusan Mega Science Rp150.000 buka 08.30-16.30 tukar tiket terakhir 15.00/15.30 konflik, kepala Bagong mulut pintu 14 zona organ, Mega Science trial Sep 2026 1.640 peraga-artefak, Galeri Etnik Kampung Nusantara, Heritage, Science Center Tesla Coil, Taman Sejarah Numismatik, Ulat Crazy Donut Happy Sky, Keraton Hantu Dark Ride Metaverse, Enterprise Gyroscope, Himalaya Superman Gatot Kaca Sky Swinger, Waterboom Funtastic, Sky Ride, Indigokart, pasar oleh-oleh</small></span></button>'
      :(id==="malang"&&idx===5)
      ?'<button type="button" class="vt-cta" data-virtual-tour="bns"><span class="play">▶</span><span>Mulai Virtual Tour Batu Night Spectacular<small>Jl. Hayam Wuruk No.1 Oro-Oro Ombo Batu dekat Jatim Park 2, parkir motor Rp5.000 mobil Rp10.000 bus tarif/petak belum terverifikasi, buka tiap hari 15.00-23.00 WIB masuk terakhir dilaporkan 22.00, reguler Rp45.000/Rp65.000 termasuk Maze of Horror, Lampion Garden, Stunt Show, terusan Rp115.000/Rp125.000 kecuali Gokart Rp60.000/2 putaran, Nerd Wars, Rotation Bike, satuan mulai Rp15.000 konflik klaim Rp20.000, topeng karnaval, tangga turun, Rodeo, Bumper, Kursi Terbang, Little Chicken Run dan Air Bus baru 2025, Mega Disco, eskalator food court, klaster horor, Drop & Twist, loop lampion kastil-LOVE-Eiffel-angsa, Hightech VR, Night Market, Food Garden tanpa tiket</small></span></button>'
      :(id==="malang"&&idx===6)
      ?'<button type="button" class="vt-cta" data-virtual-tour="jatim3"><span class="play">▶</span><span>Mulai Virtual Tour Jatim Park 3<small>Jl. Ir. Soekarno No.144 Beji Junrejo Batu (No.112 = Royal Ole2 seberang jalan), parkir-drop-off bus luas tarif/kapasitas belum terverifikasi tanya booth, jam resmi per zona jtp.id Dino Park 10.00-19.00 Legend Stars 10.00-19.00 Museum Musik 11.00-19.00 Glow Garden 11.30-19.30 Fun Tech 12.00-21.00, harga konsensus indeks Des 2026 Legend Rp70/90rb FunTech Rp40rb Musik Rp50rb Glow Rp90/110rb bundel Dino+Legend Rp140/170rb Dino+Glow Rp160/180rb bundel besar Rp160/190rb belum terverifikasi live cek jtp.id/tiket, gerbang sauropoda, Museum Dino, Dino Fosil ekskavator RC baru 2026, Jelajah 5 Zaman kereta 48 orang, Raptor Spinner, Jurassic Sky Ride 350 m diresmikan 1 Nov 2025, Hutan Dino Jembatan Akar, Dinotopia, Ice Age mammoth, Jurassic Action, Bom Bom, Istana Boneka, Food Court, Legend Stars, Glow Garden, Fun Tech Jumping Grids, Museum Musik Dunia</small></span></button>'
      :(id==="malang"&&idx===7)
      ?'<button type="button" class="vt-cta" data-virtual-tour="selecta"><span class="play">▶</span><span>Mulai Virtual Tour Taman Rekreasi Selecta<small>Jl. Raya Selecta No.1 Tulungrejo Bumiaji Batu, lereng 1.100-1.150 m, parkir menurun motor Rp5.000 mobil Rp10.000 bus Rp20-50rb belum terverifikasi anggarkan Rp50rb, loket resmi reguler Rp50.000 termasuk kolam Belanda-waterpark-akuarium koi-taman bunga-DinoRanch, Paket Wahana Rp80.000, terusan Selecta X Mikutopia Rp145.000, buka 08.00-17.00 operator konflik 06/07.00, Sky Bike Rp20rb, Garden Tram, Family Coaster Rp30rb di luar terusan, Bianglala topiary merak, Goa Singa, paddle boat, Pasar Selecta</small></span></button>'
      :(id==="malang"&&idx===8)
      ?'<button type="button" class="vt-cta" data-virtual-tour="cobanrondo"><span class="play">▶</span><span>Mulai Virtual Tour Coban Rondo<small>Jl. Coban Rondo Pandesari Pujon Kab. Malang, pertigaan Patung Sapi, gerbang loket teal Econique reguler Rp25.000 terusan Rp35.000 weekday/Rp40.000 weekend termasuk labirin-archery-shooting anak <5 gratis satu sumber, parkir motor Rp5rb mobil Rp10rb bus Rp20rb, jam buka konflik 07/08.00-16/17.00 belum resmi, Fun Park ATV off-road Rp150rb berkuda Rp20rb flying fox harga belum terverifikasi, labirin tanaman menara pandang, kolam koi, rainbow, track ATV Rp30rb, petik stroberi, Kafe Kentir viewpoint D, villa-Bobocabin-Kanana, camping ±200 tenda listrik Rp75rb, parkir air terjun monyet, jalur paving ±200 m, gapura hydrangea, foto cetak Rp15rb, air terjun 84 m dilarang di bawah jatuhan, gazebo atas</small></span></button>'
      :(id==="malang"&&idx===9)
      ?'<button type="button" class="vt-cta" data-virtual-tour="cobanrais"><span class="play">▶</span><span>Mulai Virtual Tour Coban Rais<small>Jalur Lingkar Barat No.8 Dresel Oro-Oro Ombo Batu, bus besar parkir bawah hutan pinus Hogieland tarif bus Rp50.000 satu review belum terverifikasi resmi, loket hijau-putih Perhutani tiket kawasan konflik Rp10.000-15.000 paling didukung Rp12.500 jam mayoritas 07.00-15.00, Kenz Cafe &amp; Resto bawah, tanjakan sempit satu mobil ojek Rp10rb status dipersengketakan, parkir atas 20 mobil 50+ motor penuh sebelum 05.18 Minggu, huruf multicolor BATU FLOWER GARDEN, Kenz Hill open-deck sunrise-city light bekas BFG min. pembelian Rp40rb berita Mei 2026 jam tutup belum pasti, rumah Hobbit gowes air ayunan hammock Batu Love torii reguler Rp25rb paket s.d. Rp100rb papan Mei 2025 status 2026 belum terverifikasi, Batu Campsite glamping harga indeks, trek sungai 2-2,5 km pipa tua bambu hitam gazebo 4 jembatan ruas gelap batu licin, air terjun pita sempit lereng Panderman tinggi dipersengketakan 20 vs 70-75 m</small></span></button>'
      :(id==="malang"&&idx===10)
      ?'<button type="button" class="vt-cta" data-virtual-tour="jodipan"><span class="play">▶</span><span>Mulai Virtual Tour Kampung Warna-Warni Jodipan<small>Jl. Ir. H. Juanda Jodipan Blimbing nomor rumah konflik, tiga pintu dijaga mobil parkir pinggir jalan, tiket Rp5.000 lokal Rp10.000 WNA QRIS/tunai jam 07.00-17.00 konflik laporan Rp20rb cek papan, parkir motor ±Rp2rb mobil ±Rp5rb indeks bus Rp15-25rb hanya panduan lama belum terverifikasi konfirmasi pengelola, tangga curam gang payung pojok baca mural Majapahit, plaza cat Jiwa Arema bekas banjir, PLN Peduli Des 2026 lampu-toilet-papan menyala, lokal market Jul 2026 permanensi belum pasti, rel KWJ, Jembatan Kaca kuning dimensi 20 vs 25 m, Tridi Kesatrian tiket terpisah Rp5rb total Rp10rb, lampion Eiffel topeng bantengan balon mini, panorama Embong Brantas, Biru Arema backdrop belum diverifikasi masuknya</small></span></button>' 
      :(id==="malang"&&idx===11)
      ?'<button type="button" class="vt-cta" data-virtual-tour="balekambang"><span class="play">▶</span><span>Mulai Virtual Tour Pantai Balekambang<small>Bantur Kab. Malang pantai ±2 km dipadatkan, pertigaan JLS jalan hutan jati rabat sempit Sep 2026 bus medium disarankan bus besar konfirmasi, gerbang merah tiket ±Rp20.000 laporan 2026 termasuk Regen situs pengelola masih Rp15rb cek loket kawasan 24 jam jam loket belum pasti, parkir timur motor Rp5rb mobil Rp10rb bus Rp15rb hanya panduan belum terverifikasi, DAMRI KSPN via Sendang Biru tiba ±10.30 tiket pulang 15.00 bisa berangkat 14.13 tarif konflik, homestay ±Rp250rb indeks, masjid bata merah warung pastel banyak tutup hari kerja, camping sewa tenda tarif thumbnail belum pasti, patung jerapah sebagian rusak, papan I am in Balekambang, muara tenang anak laut lepas dilarang berenang, dua jembatan rel cyan tiang marun panjang 70-100 m belum pasti, Pulau Ismoyo Pura Amerta Jati 1983-86 terkunci berpagar sampai tangga, flying fox Rp20rb kabel berkarat status belum pasti, Jembatan Panjang Rp10rb terpisah, Anoman-Wisanggeni-Sumur Pitu urutan konflik</small></span></button>'
      :(id==="malang"&&idx===12)
      ?'<button type="button" class="vt-cta" data-virtual-tour="prigen"><span class="play">▶</span><span>Mulai Virtual Tour Taman Safari Prigen<small>The Grand Taman Safari Prigen Pasuruan lereng Arjuno ±350 ha, gerbang gading gajah Jalan Raya Prigen buka 08.30 masuk terakhir 16.00 tutup 17.00 resmi 18 Des 2026 halaman lama konflik, loket Explorer anak Rp95/105rb dewasa Rp145/165rb Explorer Plus Rp115-185rb Adventure Rp105-185rb Adventure Plus anak Rp125/145rb dewasa Rp190/200rb Plus tambah Enchanting Forest checkout live belum terverifikasi cek booking, Safari Bus titik naik jadwal kapasitas gratis/berbayar belum terverifikasi, checkpoint safari ±50 menit ±40 spesies, Eropa-Amerika llama kacang panjang kalkun, beruang berpagar, harimau singa di batu jendela wajib tutup, Asia orangutan rusa banteng tanjakan tercuram, macan hitam jendela tutup, Afrika unta menghadang zebra badak jalan meninggi kambing gunung, feeding gajah kuda nil jerapah harga pakan belum terverifikasi, Baby Zoo Tiger Cave, Elephant Plaza jam 11.30 belum terverifikasi tunggang kuda, Various 14.00/13.15 Bird 15.00/14.45 Temple 15.45/14.00 dilarang merekam hanya Adventure, Tiger Tales 14.30/15.00 Dolphin 13.15/15.30 hanya Adventure klaim 60 km/jam, Australiana weekend 16.10 koala hidup/maskot belum terverifikasi, coaster kereta mini bom-bom rumah hantu Boom Boom Boat, Aquatic Land Safari Water World ILM 17.00 Enchanting Forest zona resmi tanpa segmen vlog terverifikasi, Night Safari Jingle Jungle 24-30 Des 2026 18.00-21.00 Rp150rb Fire Dance rincian belum terverifikasi</small></span></button>'
      :(id==="jogja"&&idx<0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="borobudur"><span class="play">▶</span><span>Mulai Virtual Tour Borobudur<small>Turun dari bus di Kampung Seni, jalan bebas seperti game 3D</small></span></button>'
            :(id==="malang"&&idx===13)
      ?'<button type="button" class="vt-cta" data-virtual-tour="madaka"><span class="play">▶</span><span>Mulai Virtual Tour Air Terjun Madakaripura<small>Probolinggo ngarai basah linear 2026: jembatan Negororejo ambruk 28 Mar 2026 Bailey sementara awal Mei 2026 permanen belum dibangun beban klaim 8 ton belum terverifikasi bus besar konfirmasi, parkir pertama bus berhenti tarif bus belum terverifikasi mobil Rp10rb motor Rp5rb, ojek ±3-4 km Rp10rb sekali jalan vlog Mar 2026 panduan Rp10-20rb, loket tiket konflik ±Rp30rb vs Rp33rb/Rp53.500 WNA jam konflik masuk terakhir ±14.00 belum terverifikasi, helm biru dominan ponco cyan-hijau-ungu wajib pemandu dipersengketakan pemandu Rp100rb/grup, patung Gajah Mada, Sungai Logung 4 penyeberangan ke-3 setinggi lutut, jalur beton pipa, Coban Kembar air minum warga, warung-toilet-jembatan kecil, tirai hujan satu orang, amfiteater tirai ±200 m klaim berulang ceruk belakang tirai pelangi, pulang helm kembali gorengan pohon gerbang, Sapih/Tersono dek atas belum dibuka Apr 2026 tangga besi baru rencana</small></span></button>'
:(id==="jogja"&&idx===0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="prambanan"><span class="play">▶</span><span>Mulai Virtual Tour Prambanan<small>Turun dari bus di parkir Prambanan, jalan bebas seperti game 3D</small></span></button>'
      :(id==="jogja"&&idx===1)
      ?'<button type="button" class="vt-cta" data-virtual-tour="keraton"><span class="play">▶</span><span>Mulai Virtual Tour Keraton Jogja<small>Turun dari bus di Alun-alun Utara, jalan bebas seperti game 3D</small></span></button>'
      :(id==="jogja"&&idx===2)
      ?'<button type="button" class="vt-cta" data-virtual-tour="tamansari"><span class="play">▶</span><span>Mulai Virtual Tour Taman Sari<small>Turun dari bus di Plaza Ngasem, jalan bebas seperti game 3D</small></span></button>'
      :(id==="jogja"&&idx===3)
      ?'<button type="button" class="vt-cta" data-virtual-tour="malioboro"><span class="play">▶</span><span>Mulai Virtual Tour Malioboro<small>Turun dari bus di Kotabaru, jalan Tugu sampai Titik Nol seperti game 3D</small></span></button>'
      :(id==="jogja"&&idx===4)
      ?'<button type="button" class="vt-cta" data-virtual-tour="merapi"><span class="play">▶</span><span>Mulai Virtual Tour Lava Tour Merapi<small>Turun dari bus di basecamp, naik jeep terbuka menyusuri jalur lava seperti game 3D</small></span></button>'
      :(id==="jogja"&&idx===5)
      ?'<button type="button" class="vt-cta" data-virtual-tour="breksi"><span class="play">▶</span><span>Mulai Virtual Tour Tebing Breksi<small>Turun dari bus di loket, jalan plaza, naik tangga naga ke puncak sunset seperti game 3D</small></span></button>'
      :(id==="jogja"&&idx===6)
      ?'<button type="button" class="vt-cta" data-virtual-tour="heha"><span class="play">▶</span><span>Mulai Virtual Tour HeHa Sky View<small>Turun dari bus di kantong parkir, loket oranye, balon, Sky Glass, Zona Aksi & lampu kota</small></span></button>'
      :(id==="jogja"&&idx===7)
      ?'<button type="button" class="vt-cta" data-virtual-tour="obelix"><span class="play">▶</span><span>Mulai Virtual Tour Obelix Hills<small>Bus di bawah, shuttle naik jalan curam, loket, gapura pelangi, Rock Bar, Casa & sunset</small></span></button>'
      :(id==="jogja"&&idx===8)
      ?'<button type="button" class="vt-cta" data-virtual-tour="seaview"><span class="play">▶</span><span>Mulai Virtual Tour Obelix Sea View<small>Bus di bawah, shuttle Elf naik tebing, loket QR, huruf perak bougenville, sendratari & sunset Samudra Hindia</small></span></button>'
      :(id==="jogja"&&idx===9)
      ?'<button type="button" class="vt-cta" data-virtual-tour="pengger"><span class="play">▶</span><span>Mulai Virtual Tour Pinus Pengger<small>Turun bus seberang jalan, loket Rp7rb, tangga pinus, tangan raksasa & lampu kota</small></span></button>'
      :(id==="jogja"&&idx===10)
      ?'<button type="button" class="vt-cta" data-virtual-tour="mangunan"><span class="play">▶</span><span>Mulai Virtual Tour Hutan Pinus Mangunan<small>Turun bus study tour, warung, loket Rp7rb, boardwalk, gejog lesung & amphitheatre</small></span></button>'
      :(id==="jogja"&&idx===11)
      ?'<button type="button" class="vt-cta" data-virtual-tour="parangtritis"><span class="play">▶</span><span>Mulai Virtual Tour Pantai Parangtritis<small>Turun bus di bekas TPR lama, pos gang Rp15rb terusan Depok, pasir hitam, andong, gumuk & senja</small></span></button>'
      :(id==="jogja"&&idx===12)
      ?'<button type="button" class="vt-cta" data-virtual-tour="timang"><span class="play">▶</span><span>Mulai Virtual Tour Pantai Timang<small>Turun bus di basecamp, jeep jalur berbatu, Bukit foto, loket terpisah, gondola 1997, jembatan tali & lobster</small></span></button>'
      :(id==="jogja"&&idx===13)
      ?'<button type="button" class="vt-cta" data-virtual-tour="jomblang"><span class="play">▶</span><span>Mulai Virtual Tour Goa Jomblang<small>Turun bus jalan berbatu, registrasi pendopo, boots & helm, turun berpasangan 60 m, lorong lumpur & cahaya surga Grubug</small></span></button>'
      :(id==="jogja"&&idx===14)
      ?'<button type="button" class="vt-cta" data-virtual-tour="pindul"><span class="play">▶</span><span>Mulai Virtual Tour Goa Pindul & Sungai Oyo<small>Turun bus di basecamp, briefing life jacket & ban, cave tubing tiga zona, shuttle ke Oyo, Pengantin & sego abang</small></span></button>'
      :(id==="jogja"&&idx===15)
      ?'<button type="button" class="vt-cta" data-virtual-tour="bintang"><span class="play">▶</span><span>Mulai Virtual Tour Bukit Bintang<small>Turun di halaman warung tepi tanjakan, bangku beton balok hitam-putih, jagung bakar, teras railing hijau & lampu kota</small></span></button>'
      :(id==="jogja"&&idx===16)
      ?'<button type="button" class="vt-cta" data-virtual-tour="alkid"><span class="play">▶</span><span>Mulai Virtual Tour Alun-alun Kidul<small>Tiba naik bentor (bus di Ngabean), lapangan pasir gratis, masangin, odong-odong neon & sate seafood Rp5rb</small></span></button>'
      :(id==="jogja"&&idx===17)
      ?'<button type="button" class="vt-cta" data-virtual-tour="beringharjo"><span class="play">▶</span><span>Mulai Virtual Tour Pasar Beringharjo<small>Halte Malioboro 3, pecel-gudeg depan pasar, fasad menara kembar, batik Los 1–20, jamu, grosir, hijab, antik & es dawet</small></span></button>'
      :(id==="jogja"&&idx===18)
      ?'<button type="button" class="vt-cta" data-virtual-tour="ullen"><span class="play">▶</span><span>Mulai Virtual Tour Museum Ullen Sentalu<small>Parkir Kaliurang, papan nama bertumpuk, lobi kaca, Guwa Sela Giri, Kampung Kambang, Djagad, Esther Huis & Beukenhof</small></span></button>'
      :(id==="jogja"&&idx===19)
      ?'<button type="button" class="vt-cta" data-virtual-tour="bhumi"><span class="play">▶</span><span>Mulai Virtual Tour Bhumi Merapi<small>Parkir bawah Jl. Kaliurang KM 20, love locks, feeding hewan, papan penunjuk, gang London–Santorini & bom-bom</small></span></button>'
      :(id==="jogja"&&idx===20)
      ?'<button type="button" class="vt-cta" data-virtual-tour="ibarbo"><span class="play">▶</span><span>Mulai Virtual Tour Ibarbo Park<small>Jl. Magelang KM 14, mini zoo & poni, aviary unta-macaw-sulcata, London Bus, wahana bebek, Splash & parade salju</small></span></button>'
      :(id==="jogja"&&idx===21)
      ?'<button type="button" class="vt-cta" data-virtual-tour="suraloka"><span class="play">▶</span><span>Mulai Virtual Tour Suraloka Interactive Zoo<small>Jl. Boyong 97 Kaliurang, terusan Rp45rb, touchpool, Snake Cave, Thomas, aviary, parrot lantai 3 & otter</small></span></button>'
      :(id==="jogja"&&idx===22)
      ?'<button type="button" class="vt-cta" data-virtual-tour="ledok"><span class="play">▶</span><span>Mulai Virtual Tour Ledok Sambi<small>Jl. Kaliurang KM 19,2 Pakem, donasi sukarela, Warung Kopi Ledok, skuter, panahan, outbound & camping H-2</small></span></button>'
      :(id==="jogja"&&idx===23)
      ?'<button type="button" class="vt-cta" data-virtual-tour="ratuboko"><span class="play">▶</span><span>Mulai Virtual Tour Ratu Boko<small>Jl. Ratu Boko No.2 Prambanan, 07.00-17.00, weekday Rp40rb, terusan Prambanan, gerbang sunset & 35 kolam kaputren</small></span></button>'
      :(id==="jogja"&&idx===24)
      ?'<button type="button" class="vt-cta" data-virtual-tour="candiijo"><span class="play">▶</span><span>Mulai Virtual Tour Candi Ijo<small>Sambirejo Prambanan, 08.00-17.00, tiket Rp15rb, bus parkir di bawah + jeep Breksi, 11 teras & panorama Adisutjipto</small></span></button>'
      :(id==="jogja"&&idx===25)
      ?'<button type="button" class="vt-cta" data-virtual-tour="indrayanti"><span class="play">▶</span><span>Mulai Virtual Tour Pantai Indrayanti<small>Ngasem Tepus Gunungkidul, TPR Rp15rb terusan 23 pantai QRIS, resto gazebo, tikar Rp25rb, seafood & rip current</small></span></button>'
      :(id==="jogja"&&idx===27)
      ?'<button type="button" class="vt-cta" data-virtual-tour="wediombo"><span class="play">▶</span><span>Mulai Virtual Tour Pantai Wediombo<small>Jepitu Girisubo, TPR Rp8rb zona Jungwok bukan Rp15rb Baron, bus parkir atas, payung teal-merah, surfing pemandu Rp100rb, laguna zamrud bersyarat & senja barat</small></span></button>'
      :(id==="jogja"&&idx===26)
      ?'<button type="button" class="vt-cta" data-virtual-tour="drini"><span class="play">▶</span><span>Mulai Virtual Tour Pantai Drini<small>Banjarejo Tanjungsari, TPR Rp15rb 23 pantai cashless, pulau & jembatan putih, laguna kano timur, nelayan-rip barat, Drini Park, On The Rock, Tomorrow Beach baru</small></span></button>'
      :(id==="jogja"&&idx===29)
      ?'<button type="button" class="vt-cta" data-virtual-tour="nglambor"><span class="play">▶</span><span>Mulai Virtual Tour Pantai Nglambor<small>Purwodadi Tepus antara Jogan-Siung, TPR kawasan Rp5rb tercatat vs klaim Rp6-10rb, parkir atas sempit, ojek Rp5rb, BNS snorkeling Rp50rb, kano Rp50rb, jembatan-gondola status belum pasti</small></span></button>'
      :(id==="jogja"&&idx===28)
      ?'<button type="button" class="vt-cta" data-virtual-tour="sadranan"><span class="play">▶</span><span>Mulai Virtual Tour Pantai Sadranan<small>Pulegundes Sidoharjo Tepus, teluk 200 m Slili-Ngandong, TPR Rp15rb 23 pantai QRIS, parkir bus Rp30rb, kano Rp100rb, snorkeling Rp35-50rb, gazebo Rp30rb & Bukit Sadranan</small></span></button>'
      :(id==="jogja"&&idx===31)
      ?'<button type="button" class="vt-cta" data-virtual-tour="ngobaran"><span class="play">▶</span><span>Mulai Virtual Tour Pantai Ngobaran<small>Gebang Kanigoro Saptosari, TPR kawasan Rp8-10rb cek loket, bus besar dikawal jalan sempit ke terminal atas, warung-kostum Rp20-30rb, pelataran, Pura Segara Wukir timur, Prasasti-Wisnu barat, Masjid Aolia, karang alga bukan pantai renang</small></span></button>'
      :(id==="jogja"&&idx===32)
      ?'<button type="button" class="vt-cta" data-virtual-tour="srigethuk"><span class="play">▶</span><span>Mulai Virtual Tour Air Terjun Sri Gethuk<small>Menggoran Bleberan Playen, tiket Rp15rb termasuk Goa Rancang Kencono, gethek drum Rp10rb pp maks 12, total Rp25rb, bus parkir gratis rombongan Des 2025 (tarif kini belum pasti), warung plaza, turunan railing hijau, Sungai Oyo 450 m, air terjun 3 tingkat, kolam travertine, renang wajib pelampung + pemandu</small></span></button>'
      :(id==="jogja"&&idx===33)
      ?'<button type="button" class="vt-cta" data-virtual-tour="puncaksegoro"><span class="play">▶</span><span>Mulai Virtual Tour Puncak Segoro<small>Wiloso Girikarto Panggang, bus besar tidak bisa masuk jalan berbatu, shuttle Elf Rp350rb komersial belum resmi, parkir motor Rp3rb mobil Rp5rb, Cliff Bar Rp55rb tangga curam, Segoro Hinggil Rp80rb inclinator, all-in Rp105rb konflik, voucher Rp25rb, villa, tanpa toilet puncak, bibir tebing tanpa pagar</small></span></button>'
      :(id==="jogja"&&idx===34)
      ?'<button type="button" class="vt-cta" data-virtual-tour="kalibiru"><span class="play">▶</span><span>Mulai Virtual Tour Kalibiru<small>Kulon Progo Menoreh ±450 m, jalan curam bus besar tidak bisa naik, parkir sepi warung tutup, tiket Rp10rb + parkir Rp2rb Des 2026, jam buka konflik, spot viral terkunci/berantai, Gardu Pandang 1, Waduk Sermo surut, dek sofa, fotografer Rp5rb, cabang terbengkalai tertutup</small></span></button>'
      :(id==="jogja"&&idx===35)
      ?'<button type="button" class="vt-cta" data-virtual-tour="pulepayung"><span class="play">▶</span><span>Mulai Virtual Tour Pule Payung<small>Soropati Hargotirto Kokap, ±3 km Waduk Sermo ±1 km Kalibiru, tiket Rp20rb Sep+Des 2026, Wolu-Lollipop-Jembatan Surga termasuk vs ekstra konflik, bus besar kemungkinan tanpa parkir/shuttle, Keranjang Sultan ekstra sekali jalan, Café Angkasa robusta, Giant Swing-Sky Bike-Flying Fox harness, jalur tebing sempit, Sermo surut, kini sepi</small></span></button>'
      :(id==="jogja"&&idx===36)
      ?'<button type="button" class="vt-cta" data-virtual-tour="waduksermo"><span class="play">▶</span><span>Mulai Virtual Tour Waduk Sermo<small>Hargowilis Kokap Kulon Progo Menoreh, masuk jalan utama/TPR jangan puncak bendungan ditutup, tiket Rp10rb 2025-Jul 2026, parkir bus Rp10rb daftar 2025 belum terverifikasi 2026, Prasasti Bedol Desa 102 KK, perahu Rp10rb min 5 carter Rp75rb pelampung wajib, air 127,35 mdpl 24 Nov 2026 turun 4,85 m sejak Sep makam Nggudang terbuka, camping Bukit Semar Rp15rb, mi ayam-bakso Pak Giyanto Rp10-20rb</small></span></button>'
      :(id==="jogja"&&idx===37)
      ?'<button type="button" class="vt-cta" data-virtual-tour="kiskendo"><span class="play">▶</span><span>Mulai Virtual Tour Goa Kiskendo<small>Jatimulyo Girimulyo Kulon Progo Menoreh 700 mdpl, jalan curam berkelok bergelombang, bus besar parkir/drop-off belum terverifikasi kendaraan kecil saja, tiket Rp10rb/orang + parkir motor Rp2rb (mobil Rp5rb indeks, Rp6rb tarif lama), pemandu seikhlasnya s.d. Rp30-75rb konflik dan jam umum 09.00-17.00 konfirmasi, wajah baru dua kepala bertaring + prajurit kera, monyet liar, amphitheatre-mushola, papan 9 pertapaan urutan belum pasti, legenda Subali-Sugriwa, mulut licin gerbang lampu penjaga, tangga guano, ruang kelelawar sungai bawah tanah, tanjakan 45°, alkove titik balik, Sumitro terpisah Rp350rb turun tali 15 m, panggung Mrahaswara-pendopo, dawet sambal geblek ±Rp8rb di luar</small></span></button>'
      :(id==="jogja"&&idx===38)
      ?'<button type="button" class="vt-cta" data-virtual-tour="sonobudoyo"><span class="play">▶</span><span>Mulai Virtual Tour Museum Sonobudoyo<small>Jl. Pangurakan No.6 sisi utara Alun-Alun Utara, tiket resmi dewasa Rp10rb anak Rp5rb asing Rp20rb Selasa-Minggu 08.00-21.00 tiket terakhir 20.00 Senin tutup, bus besar uji coba larangan Senopati/Titik Nol sejak 14 Mar 2026 parkir Ngabean/eks Menara Kopi, pemandu gratis, pendopo gamelan, Thomas Karsten tata pamer 2024, Hasta Brata 6 lantai L1 transportasi L2 wayang L3 keris L4 wastra L5-L6 interaktif Jemparingan VR 15+, lift, membatik, Saraswati temporer, jadwal pentas konfirmasi</small></span></button>'
      :(id==="jogja"&&idx===39)
      ?'<button type="button" class="vt-cta" data-virtual-tour="vredeburg"><span class="play">▶</span><span>Mulai Virtual Tour Benteng Vredeburg<small>Jl. Margo Mulyo No.6 Titik Nol, tiket resmi dewasa WNI Rp15rb Sel-Kam, Rp20rb Jum-Min siang, Rp25rb Jum-Min malam, pelajar Rp10-20rb, anak 0-3 gratis, KITAS Rp25rb, asing Rp100rb, Sel-Kam 08.00-20.00 Jum-Min 08.00-21.00 Senin tutup, bus pariwisata uji coba larangan Senopati/Titik Nol sejak 14 Mar 2026 parkir Ngabean/eks-Menara Kopi, parkir mobil-motor selatan via Senopati tarif konflik, tidak ada re-entry, gerbang barat berpedimen di atas jagang, Cafe Rustenburg, Diorama I 11 minirama 1825-1942, II 19 minirama 1945-1947, III 18 minirama 1948-1949, IV 7 minirama 1950-1974 total 55 pintu sensor, ruang digital, Vredemart, perpustakaan, Taman Patriot-edupark, bastion Jayawisesa-Jayapurusa-Jayaprakosaningprang-Jayaprayitna, fountain Tirta Abirawa + video mapping Jum-Min malam jam konfirmasi, Holiday Fest musiman</small></span></button>'
      :(id==="jogja"&&idx===40)
      ?'<button type="button" class="vt-cta" data-virtual-tour="tamanpintar"><span class="play">▶</span><span>Mulai Virtual Tour Taman Pintar<small>Jl. Panembahan Senopati 1-3, 1,2 ha >1.500 alat peraga 50 zona, jam 08.30-16.00 WIB Senin konflik cek Instagram, loket Oval-Kotak anak Rp14rb dewasa Rp24rb tanpa tiket terusan Playground gratis wahana terpisah, Planetarium Rp25rb, Dino Adventure Rp20-25rb Teater 4D Rp15-20rb Fun Lab Rp12rb wajib Oval-Kotak dulu, PAUD Rp5rb Bahari Rp8rb Lalu Lintas Rp15rb Kampung Kerajinan batik Rp20rb gerabah Rp15rb lukis kaos Rp48rb, bus besar Senopati tutup 14 Mar 2026 drop Sriwedani 2-3 bus parkir Ngabean/eks Menara Kopi shuttle rombongan terdaftar, Koridor Air-Gong-Gedung Oval kuning toska, Akuarium-Paleozoic-Fosil Brachiosaurus bergerak-Cuaca BMKG, L2 Tata Surya-Biologi-Fisika-Listrik, Jembatan Sains pelangi, Gedung Kotak Geothermal-Jelajah Laut-Lorong Ilusi-robot-Eiffel-Kebaikan Air, L3 Dunia Terbalik-Dino-4D, QRIS TAP 16 Des 2026, Zona Swara ruang belum pasti</small></span></button>'
      :(id==="jogja"&&idx===41)
      ?'<button type="button" class="vt-cta" data-virtual-tour="jogjabay"><span class="play">▶</span><span>Mulai Virtual Tour Jogja Bay<small>Jl. Jenengan Raya Maguwoharjo Depok Sleman utara Stadion Maguwoharjo, wajah akhir 2026 Colorful Adventure bukan taman bajak laut 2015, jam 09.00-16.00 WIB loket s.d. 15.00 weekend s.d. 17.00 konflik, high season 21 Des 2026-17 Jan 2027 Rp85rb termasuk wahana + Museum Air, promo Des offline 55/65/75rb online 50/60/70rb Jumat Berkah 35rb syarat kanal, direktori resmi 14 wahana jam rotasi melawan klaim marketing 19, Brando 09-11 Joli-Timo 11-13 Memo 13-14 Bekti-Volcano 14-15 South Beach 11-15.30, sewa ban 15/30rb gazebo 150rb loker 20-40rb belum pasti, parkir ±30 bus 400 mobil 1.000 motor shuttle gratis tarif bus kini belum terverifikasi, kapal bajak laut-mercusuar warisan, Museum Air imersif baru rencana Mar-Mei 2027 belum dibangun</small></span></button>'
      :(id==="jogja"&&idx===42)
      ?'<button type="button" class="vt-cta" data-virtual-tour="sambisari"><span class="play">▶</span><span>Mulai Virtual Tour Candi Sambisari<small>Purwomartani Kalasan Sleman, candi Siwa ±abad ke-9 tertimbun Merapi ditemukan cangkul petani 1966, 6,5 m di bawah tanah, tiket resmi Rp9.750 pelajar Rp3.750 asing Rp19.750 dibulatkan Rp10rb di gerbang, terusan 3 candi Rp19.750, jam Sen-Jum 08-16 Sab-Min 07-17 konflik konfirmasi, tarif parkir bus belum terverifikasi, drone wajib izin, tulisan rumput CANDI SAMBISARI, tiga halaman berundak, dinding putih 50x48 m pintu utara tertutup, 8 lingga semu, 3 perwara reruntuhan barat, utama 13,65 m andesit gelap hadap barat makara-gana, relung penjaga kosong, selasar 12 umpak, Durga-Ganesha-Agastya, lingga-yoni bercerat naga, tangga licin musim hujan</small></span></button>'
      :(id==="jogja"&&idx===43)
      ?'<button type="button" class="vt-cta" data-virtual-tour="kalasan"><span class="play">▶</span><span>Mulai Virtual Tour Candi Kalasan<small>Kalibening Tirtomartani Kalasan Sleman sisi selatan Jl. Raya Yogya-Solo ±13 km timur Jogja, Trans Jogja 1A halte RS Bhayangkara/Pasar Kalasan tarif konflik, tiket resmi Indonesia.travel domestik Rp5rb asing Rp10rb, parkir motor Rp2rb vs Rp5rb mobil Rp10-20rb konflik, tarif-kapasitas bus belum terverifikasi area parkir tidak besar, jam konsensus 08.00-17.00 resmi hanya pagi-sore, Tarabhavana 778 M Rakai Panangkaran atas desakan guru Sailendra untuk dewi Tara arca perunggu ±4-6 m hilang singgasana kosong, denah salib hadap timur moonstone tangga timur, konservasi 2025-2026 perancah besi pita kuning tangga belum terpasang papan dilarang naik ke cella, 4 ruang beralas lotus kala selatan paling difoto, atap 3 tingkat Dhyani Buddha mahkota stupa hilang, 52 stupa, bajralepa putih-emas 3 lapis tinggal jejak, barisan artefak tenda pekerja, tengah permukiman, klaim AR belum terkoroborasi</small></span></button>'
      :(id==="jogja"&&idx===44)
      ?'<button type="button" class="vt-cta" data-virtual-tour="sari"><span class="play">▶</span><span>Mulai Virtual Tour Candi Sari<small>Bendan Tirtomartani Kalasan Sleman utara Jl. Raya Yogya-Solo di tengah permukiman, masjid di barat, kendaraan kecil saja bus besar kapasitas-tarif belum terverifikasi klaim minibus Rp10rb bus Rp20rb basi, tiket resmi Perbup Sleman 119/2025 umum Rp9.750 pelajar Rp3.750 asing Rp19.750 terusan 3 candi Rp19.750 8 candi Rp39.750 lawan klaim vlogger Mei 2026 Rp12.000 tanpa penjaga, jam buka ±08.00 tutup 15.00 vs 17.00 konflik, vihara abad ke-8 prasasti Kalasan 778 M Rakai Panangkaran Syailendra identifikasi diperdebatkan, denah 17,30x10 m tinggi ±17 m hadap timur tangga kala-gajah prasasti hitam Dwarapala hilang, tiga ruang utara-tengah-selatan masih dimasuki Mei 2026 lantai kayu atas hilang jadi enam ruang, bambu penyangga, jendela dua baris, relung kosong, relief 36 vs 38 sosok, vajralepa putih-kuning tinggal jejak, 3 sungkup 9 stupa, perancah belakang dan kedua ujung 2026, rumah kelelawar risiko tinggi, restorasi 1929-30 Kempers tak lengkap, tur 3D realistis lain belum ada</small></span></button>'
      :(id==="jogja"&&idx===45)
      ?'<button type="button" class="vt-cta" data-virtual-tour="hehaocean"><span class="play">▶</span><span>Mulai Virtual Tour HeHa Ocean View<small>Bolang Girikarto Panggang Gunungkidul tebing karst Samudra Hindia, BUKAN HeHa Sky View Patuk, bus medium disarankan parkir Rp25rb bus besar parkir luar + shuttle tarif belum terverifikasi, HTM sejak 1 Apr 2026 all-in Sen-Jum Rp30rb Sab-Min Rp35rb semua spot foto gratis plus retribusi Pemda Rp8rb/orang, jam infografik Des 2026 10.00-18.00 / 09.00-19.00 konflik sumber lain cek IG @hehaoceanview, 11 spot Santorini Trinity Glass Middle East Air Balloon Terra Curve Waterfall Ocean van Java Casa de Pietra Pink Horizon Rainbow Soul of the Sea, spot lama Ringstone-Hexagon-Polkadot status belum pasti, amphitheater Ocean Culture ±17.00 jadwal cek IG, Cliff Lounge Ocean Bar food corner, glamping-kabin 43 kamar, musala tepi tebing, Escape, wahana anak Rp20rb terpisah</small></span></button>'
      :(id==="jogja"&&idx===30)
      ?'<button type="button" class="vt-cta" data-virtual-tour="siung"><span class="play">▶</span><span>Mulai Virtual Tour Pantai Siung<small>Purwodadi Tepus, TPR kawasan Rp5rb tunai bukan QRIS Baron, bus besar belum pasti, teluk karang timur-barat, panjat 250 jalur historis, camping, Pengilon Rp2rb, Banyu Tibo Rp3rb, Watu Togok terlarang</small></span></button>'
      :(id==="bandung"&&idx===-1)
      ?'<button type="button" class="vt-cta" data-virtual-tour="kawahputih"><span class="play">▶</span><span>Mulai Virtual Tour Kawah Putih Ciwidey<small>Ciwidey Bandung dari Bandung +-2 jam, bus parkir bawah Rp48.000 tidak naik motor Rp10rb mobil Rp18rb atau LHKP Rp179rb/mobil ke atas, loket paket Rp63.000 WNI/Rp122.000 WNA jam belum terverifikasi sunrise 04.00-06.30 reguler pagi-16.00 cek loket, warung-musholla-helm di bawah, ontang-anting oranye berangkat penuh +-5 km 15 menit, Plaza atas info-toilet-musholla 3 shelter baru tanpa warung, Café 2356 posisi/jam konflik, Skywalk Cantigi bambu +-500 m Rp17rb, dek Sunan Ibu permanen sunrise paket +-Rp84rb tier lain konflik, shelter lansia, tangga turun, sabun belerang, panahan Rp20/22rb, fotografer Rp10rb, danau Patuha pH 0,5-1,3 maksimal 15 menit surut +-30% akhir 2026 vs air tinggi Apr 2026, Gua Belanda, Jembatan Apung Rp17.500 diganti 2025, tepi jauh hutan mati</small></span></button>'
      :(id==="bandung"&&idx===0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="tangkuban"><span class="play">▶</span><span>Mulai Virtual Tour Tangkuban Perahu<small>Jl. Tangkuban Parahu No.282 Cikole Lembang, Lembang bolu susu pinus Cikole/Jayagiri, gerbang masker belerang loket operator WNI Rp30.000 hari kerja/Rp40.000 libur WNA Rp200/300rb pelajar Rp25/30rb motor Rp15/20rb mobil Rp30/35rb bus 6 roda Rp120/135rb sepeda Rp8rb ontang-anting Jayagiri Rp10rb PP, jam buka konflik 07.00 vs 08.00 cek gerbang tutup 17.00 terverifikasi, parkir tambahan motor +Rp3rb gerbang mobil +Rp5rb bus +Rp10rb satu vlog belum terverifikasi, jalan monyet bau belerang, bus berhenti parkir bawah toilet-food court-toko penumpang shuttle naik bukan rim, parkir pedagang motor teduh, parkir rim langsung Kawah Ratu pagar hijau danau toska Ecoma erupsi 2019 Level I Des 2026 dilarang turun, Tugu Macan, Bukit Sangkuriang legenda, kuda +-Rp50rb belerang Rp20-35rb kata penjual, masjid toska kubah emas info suvenir sore tutup, pasar kios nuansa Jepang, ujung kabut 16.00, Upas Hill ditutup +-3,8 km panorama saja, Domas cabang wajib pemandu 1,2 km biaya Rp100-150rb/rombongan belum terverifikasi mata air hutan jamuju kolam mint rebus telur lumpur rendam kaki, pengumuman 17.00 tugu batas Bandung Barat-Subang</small></span></button>'
      :(id==="bandung"&&idx===1)
      ?'<button type="button" class="vt-cta" data-virtual-tour="farmhouse"><span class="play">▶</span><span>Mulai Virtual Tour Farmhouse Susu Lembang<small>Jl. Raya Lembang No.108 Gudangkahuripan seberang Great Asia Afrika, parkir diperluas tarif/kapasitas bus belum terverifikasi, loket scan belok kiri Sen-Jum 09.00-18.00 Sab-Min 08.00-19.00 tiket konflik Rp35/40rb vs Rp40rb flat+Sipahh cek loket, kolam air terjun, Jembatan Gembok Cinta sumur buntu, koi Rp10rb, merpati-kakatua, Hobbit dinding lumut pintu merah, plaza half-timbered kincir bata oranye baling merah, kostum Rp85rb/jam, gelato oranye/pink, Pabrik Kue tembus arkade atas, Paris Train merah Rp25rb 2 putaran, balkon balon Rp20rb, playground sintetis gratis Istana Balon Rp25rb, rainbow slide tutup perbaikan, teras kopi, petting Merino-anak sapi-kelinci, tukar susu sebelum keluar</small></span></button>'
      :(id==="bandung"&&idx===2)
      ?'<button type="button" class="vt-cta" data-virtual-tour="greatasia"><span class="play">▶</span><span>Mulai Virtual Tour Great Asia Afrika Lembang<small>Jl. Raya Lembang-Bandung No.71 Gudangkahuripan seberang Farmhouse jembatan biru, lembah berteras +-5 ha parkir punggungan atas mobil Rp10rb di muka tarif-kapasitas bus belum terverifikasi Rp40rb vs Rp25rb/2 jam+Rp5rb/jam konfirmasi pengelola, loket Rp50.000 flat weekday-weekend usia 2+ termasuk voucher Sen-Jum 09.00-18.00 Sab-Min 08.00-19.00 klaim weekend Rp65-85rb dan Nataru 21.00 cek loket, Whoosh Value+ gratis H+3 laporan Des 2026, papan 8 label, Museum LOTUS AI KAA 1955 dibuka 7 Sep 2025 posisi-harga cek lokasi, Korea hanok kimchi hanbok +-Rp50rb, Thailand emas-biru, Timur Tengah/Turki kubah warna satu zona dua label, gondola incline Rp10rb melewati 3 zona, India Jaipur pink kostum Rp50/100rb mini Taj, Indonesia hanya taman bunga musholla-toilet, kolam pakan Rp5rb Vespa Rp15rb bumper boat Rp25rb kuda Rp30rb, Jepang torii jembatan merah bambu pagoda kimono +-Rp100rb, Skyride Rp30rb 250 m tinggi 3-6 m, Afrika lereng atas pondok jerami, River Train Rp25rb dua putaran viral 2025, food court bawah makan Rp15-25rb tukar voucher, pulang gondola+lift, China/Big Dino belum terverifikasi</small></span></button>'
      :(id==="bandung"&&idx===3)
      ?'<button type="button" class="vt-cta" data-virtual-tour="orchid"><span class="play">▶</span><span>Mulai Virtual Tour Orchid Forest Cikole<small>Genteng Cikole Lembang +-12 ha hutan pinus menurun, parkir atas A/B bus/enam roda Rp50.000 mobil Rp10.000 motor Rp5.000 kapasitas +-750 dan jarak akses belum terverifikasi, jalur penjual bunga, gerbang scan WNI Rp40.000 WNA Rp100.000 usia 3+ plus LHI Perhutani Rp9.000 weekday/Rp11.000 weekend, All Access tiket.com Rp101.000 +Castle Rp121.200 dicek 24 Des 2026, jam buka Sen/Jum konflik 09.00 vs 10.00 weekend 08.00-19.00 cek loket, Aspasia Coffee kabin kayu, mushola makanan luar dilarang, Terrace Paphio amfiteater, Pine Kitchen-food court, Golden Pine rumah kaca biru hydrangea, Orchid House segitiga klaim >157 jenis, catur raksasa bazar tanaman Rp80-250rb kata vlog, bola pingpong efek salju, Rabbit Forest pakan belum terverifikasi kuda Rp50rb, Orchid Castle Rp40rb termasuk pendamping, Putt-Putt Golf Rp10rb, Wood Bridge satu arah maks 5 orang dimensi belum terverifikasi di atas Garden of Light LED bunga terbaik 17.30, flying fox gabungan Rp20rb sampai 17.00, exit bawah shuttle gratis ke parkir A/B</small></span></button>'
      :(id==="bandung"&&idx===4)
      ?'<button type="button" class="vt-cta" data-virtual-tour="floating"><span class="play">▶</span><span>Mulai Virtual Tour Floating Market Lembang<small>Jl. Grand Hotel No.33E Lembang danau Situ Umar, parkir atas+bawah dua pintu motor Rp5.000 mobil Rp10.000 Jul 2026 tarif-kapasitas-titik turun bus 2025-2026 belum terverifikasi konfirmasi pengelola, loket Rp40.000/orang usia 2+ tukar 1 minuman tanpa kenaikan Nataru PR 22 Des 2026, jam reguler Sen-Jum 09.00-18.00 Sab 08.00-21.00 Min 08.00-19.00 vs weekday 08.00-19.00 konteks Nataru permanensi cek IG/loket, Kota Mini Eropa role-play pemadam-Academy-Sweet Factory-Barbie polisi putih-biru permainan Rp15-45rb tiket+paket gabungan belum terverifikasi, Kolam Hijab kanopi kursi sarang, Rainbow Garden teras bunga, Rainbow Slide titik tertinggi dua seluncuran dewasa Rp30.000 anak Rp15.000 dibuka 2022 bukan baru, adventure all-in Rp65.000 flying fox mancing Rp30.000, sawah Tajug saung lumbung, Rabbit House poni, dermaga Royal Cruise Rp35.000 donat Rp25.000 kayuh 30 menit, Kereta Danau terbaru Rp35.000 ke Pasar Apung pulang +Rp15.000 Sabtu ramai berhenti-berhenti, miniatur kereta, Pasar Apung perahu kuliner koin kuning Rp5.000 biru Rp10.000 bakso-cuanki Rp25.000, food court VR Korea, Kyotoku platform terapung bergoyang kostum Jepang-Korea harga sewa cek lokasi, kasih makan ikan pakan Rp5rb vs Rp10rb konflik, angsa-bebek-merpati-kakatua kolam berlumut Sep 2026, gokart Rp60.000, luas 7 vs 12 ha konflik</small></span></button>'
      :(id==="bandung"&&idx===5)
      ?'<button type="button" class="vt-cta" data-virtual-tour="dusun"><span class="play">▶</span><span>Mulai Virtual Tour Dusun Bambu Lembang<small>Jl. Kolonel Masturi KM 11 Kertawangi Cisarua +-15 ha kaki Burangrang menanjak, jalan bambu kuning parkir bawah bus/elf panjang bisa masuk luas bayar awal non-tunai tarif bus belum terverifikasi historis Rp25rb konfirmasi pengelola, lobi gelang barcode Sen-Kam Rp25.000 Jum-Min Rp30.000 peak Rp40.000 anak <80 cm gratis bundel Mystical Rp55rb konflik Rp20/40rb, jam musiman konflik 09.00-21.00 vs Faktora Sen-Kam 09-20 Jum-Sab 08-22 Min 08-21 Mystical 18-20 cek resmi, shuttle terbuka gratis naik 2-3 menit atau jalan sawah berpatung lampion kuning, pendopo maskot badut Burangrang, jembatan estetik motor mini, Pasar Khatulistiwa kayu dua lantai, terowongan warna hydrangea, Path of Water kabut piano-shouting fountain jembatan kaca +-Rp40-45rb malam Mystical Rp50rb proyeksi, dinding air terjun melengkung rumput oval, Taman Arimbi patung anyaman bunga merah-kuning, terowongan bambu, Water Coaster Rp60-70rb mountain coaster tidak berjalan Sep 2026, bumper boat +-Rp35rb, go-kart atas Rp75-80rb/5 menit min 140 cm playground bawah Rainbow Rp85-90rb seharian, e-bike Vespa +-Rp100rb/20 menit shooting panahan, Lembur Urang saung sawah Cepot amfiteater, Purbasari dermaga Sampan koi Rp25-50rb konflik, Lutung sarang burung Little Zoo posisi skematik, Kampung Layung Cabin Family tarif konfirmasi, keluar sawah jembatan bambu</small></span></button>'
      :(id==="bandung"&&idx===6)
      ?'<button type="button" class="vt-cta" data-virtual-tour="angklung"><span class="play">▶</span><span>Mulai Virtual Tour Saung Angklung Udjo<small>Jl. Padasuka 118 Pasirlayung Bandung kawasan bambu +-1,2 ha sejak 1966 Mang Udjo UNESCO 2010, parkir depan bus-mobil-motor terpisah tarif konfirmasi, penyambut berpangsi, loket resmi WNI Rp85.000 pelajar Rp60.000 WNA Rp120/85rb kalung angklung mini snack sambutan laporan pengunjung, toko cinderamata, papan Mang Udjo, rumpun bambu hitam-apus-gombong, workshop potong-raut-stem-ikat, Dapoer Angklung, Buruan Sari Asih sumur tua, Saung Walini skematik, guest house-studio-perpustakaan, Bale Karesmen bangku U 6 tingkat kapasitas 500 show harian 15.30-17.00 Sab +13.00 Min +10.00, 9 segmen Wayang-Helaran-Topeng-Mini-Arumba-Masal-Interaktif satu nada-Trio Toel-Menari Bersama, jam gerbang konflik cek resmi</small></span></button>'
      :(id==="banten"&&idx===6)
      ?'<button type="button" class="vt-cta" data-virtual-tour="bantenlama"><span class="play">\u25b6</span><span>Mulai Virtual Tour Banten Lama &amp; Serang<small>Dua babak ±10 km terpisah bukan satu gerbang: Karangantu, Vihara Avalokitesvara gratis, Speelwijk VOC gratis jangan reruntuhan gelap, Pecinan Tinggi, Masjid Agung tumpang lima menara 24 m makam sultan gratis adab ziarah, Museum Kepurbakalaan tarif-jam berselisih, Museum Negeri Islamic Center gratis hari kerja, Surosowan-Kaibon cagar budaya nasional 11 Des 2026 tetapi revitalisasi dan Kaibon dilaporkan ditutup sementara cek BPK, Pengindelan, Kasunyatan, Tasikardi ±Rp10rb, koridor Serang, Ats-Tsauroh payung Madinah, Gedung Juang Sen-Jum, rabeg</small></span></button>'
    :(id==="banten"&&idx===0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="carita"><span class="play">▶</span><span>Mulai Virtual Tour Pantai Carita<small>Bukan satu gerbang: tiba Jl. Raya Carita Km 10 pilih operator, Pasir Putih Rp10rb incl Jasa Raharja Balawista, watersport paket keramba jet ski Rp380rb/15mnt, Lagundi tenang, Pandan Rp20/40rb voucher 10.00-22.00 tutup Kamis kafe-kolam Bali camping Rp50rb les surf, seafood-villa, Bengkung alami, Kodok cek air dugaan pencemaran, sunset Anak Krakatau Level III jangan mendarat, Tahura 1.595,9 ha, loket 3 curug Rp35rb 07.00-17.00 Gendang-Tebing-Putri sungai zamrud, jalur evakuasi tsunami</small></span></button>'
      :(id==="banten"&&idx===1)
      ?'<button type="button" class="vt-cta" data-virtual-tour="tanjunglesung"><span class="play">▶</span><span>Mulai Virtual Tour Tanjung Lesung<small>KEK pariwisata 1.500 ha Panimbang: tiba halte DAMRI bandara Rp175rb sejak 3 Okt 2026, tiket terbelah Lalassa regular Rp100rb incl voucher makan-minum-sea kayak Bodur Rp50rb bundling Rp100rb toko resmi terverifikasi 24 Des 2026 panduan Rp25/40-45rb gerbang lain/lama tiket kawasan umum tidak diterbitkan, Lalassa beach club banana Rp110rb jet ski Rp300rb kayak kaca Rp150rb konservasi penyu-karang dive kapal Belanda, Container Inn, Bodur sunset kuliner, pantai hotel/Kalicaa privat khusus tamu menginap, resort-SPA-Pangrango-Kalicaa Villa, Ladda sunrise food court IKM Ladda Bay, Mongolian ger-kuda-panahan, Kampoeng Joglo 100-300 tahun, golf green fee tanya, Cikadu batik-badak, skydiving Salakanagara target Des 2026 belum terverifikasi buka, prototipe 360 13 scene ketajaman 2/5, evakuasi tsunami 2018</small></span></button>'
      :(id==="banten"&&idx===2)
      ?'<button type="button" class="vt-cta" data-virtual-tour="sawarna"><span class="play">▶</span><span>Mulai Virtual Tour Pantai Sawarna<small>Desa pesisir Bayah Lebak pita barat-timur bukan satu pantai: tiba loket desa Rp10.000 Perdes 11/2020 panduan Rp5rb weekday/Rp10rb weekend berselisih parkir motor Rp5rb mobil Rp25rb/24 jam bus Rp100rb camping Rp35rb gerbang terpisah tunai Karang Bokor Rp15-20rb Pulo Manuk Rp10rb Goa Lalay +-Rp5rb pemandu terpisah, Pulo Manuk barat, Bokor karang jembatan gantung dilaporkan, Goa Langir stalaktit kapur, Ciantir Pasir Putih surfing berenang tidak dianjurkan, Tanjung Layar dua karang layar sunset jangan panjat jauhi tepi, Legon Pari teluk tenang satu-satunya berenang sunrise +-2 km jalan utama, Karang Beureum merah, Karang Taraje tangga air terjun laut +-15 mnt jalan foto jarak aman, Goa Lalay kelelawar sungai bawah tanah, Puncak Cariang Bukit Senyum Muara Tiga Curug Cisujen, homestay Rp150-600rb, Jakarta 6-7 jam 2D1N DAMRI Rangkasbitung harga jam berselisih, tur 360 resmi belum ditemukan, garis pantai +-10 vs +-20 km berselisih</small></span></button>'
            :(id==="banten"&&idx===3)
      ?'<button type="button" class="vt-cta" data-virtual-tour="ujungkulon"><span class="play">▶</span><span>Mulai Virtual Tour Ujung Kulon<small>TNUK +-122.950 ha UNESCO 1991 Geopark Nasional 2023: tiba gerbang Labuan-Tamanjaya-Sumur-Carita perahu 2-3 jam ke Peucang basis maks +-120/hari tanpa camping/mancing dermaga homestay-vila harga Jun 2026, tiket PNBP kelas 3 WNI Rp10rb kerja/Rp15rb libur WNA Rp150rb pelajar rombongan Rp5/7,5rb di luar perahu-pemandu-penginapan tarif lama tergantikan, QRIS sejak Jan 2025 tetapi booking.tnujungkulon.org rusak cek live 24 Des 2026 konfirmasi Balai, Kiara cerita 1883, Karang Copong sunset pasang, snorkel Cikembang-Cikuya-Citerjun cek arus, Cidaon banteng status verifikasi, Handeuleum-Cigenter ditutup sementara Jun 2026 translokasi badak, Panaitan surfing Agu-Okt berpengalaman relik Raksa, Honje owa, Tanjung Layar mercusuar paling barat Jawa terbatas, Sanghyang Sirah sakral adat kuncen, Anak Krakatau Level II sejak 26 Nov 2026 zona 2 km titik pandang saja, badak Jawa tanpa pin tanpa janji lihat semenanjung tertutup sejak 1 Nov 2023, tur 360 resmi belum ditemukan</small></span></button>'
:(id==="banten"&&idx===4)
      ?'<button type="button" class="vt-cta" data-virtual-tour="baduy"><span class="play">▶</span><span>Mulai Virtual Tour Saba Budaya Baduy<small>Saba Budaya bukan wisata tontonan, hanya Baduy Luar berhenti di ambang: tiba Ciboleger KRL Rangkasbitung+Elf 1,5-2 jam registrasi buku tamu pemandu lokal Baduy wajib tidak ada tarif universal kontribusi dilaporkan Rp5rb/SD Rp3rb/WNA Rp25rb vs registrasi Rp5-10rb berselisih, jalur huma Kaduketug +-2 km rumah panggung bilik atap kiray tanpa paku leuit cakram anti-tikus, tenun gedogan Adu Mancung-Suat Songket Jadesta tenun Rp50rb angklung buhun Rp250rb cek ulang, koja-madu-gula aren beli langsung, homestay Imah Baduy Rp250rb open trip 2D1N mulai +-Rp200rb operator, jembatan bambu Ciujung pandang sisi Luar rumah adat Gajeboh jangan difoto WNA dilarang Dalam+Gajeboh sejak Okt 2025, ambang ponsel mati tanpa foto/video/sabun, Cibeo-Cikertawana-Cikeusik hanya kata tanpa citra, jembatan akar Cijahe verifikasi musim, Kawalu 2026 Dalam tutup +-3 bulan Seba 24-26 Apr 2026 publik, drone dilarang seluruh ulayat</small></span></button>'
      :item.name.indexOf("Krakatau")===0
      ?'<button type="button" class="vt-cta" data-virtual-tour="krakatau"><span class="play">▶</span><span>Mulai Virtual Tour Krakatau<small>Virtual saja, jangan mendarat: Gugus Pulau Anak Krakatau cagar alam +-11.630 ha BKSDA bukan destinasi wisata, tidak ada tiket masuk wisata, SIMAKSI hanya riset-edukasi, surat teguran 7 Okt 2026 ke 34 operator stop jual trekking-camping-foto di cagar. Anak Krakatau Level II Waspada sejak 26 Nov 2026 setelah erupsi 4-6 Sep +-25 jam dan naik-turun level 4x dalam 5 bulan, radius larangan 2 km pusat erupsi + 1 km pulau baru NW-SE, asap kawah 200 m 18 Des 2026, cek MAGMA hari kunjungan. Kaldera 1883: Rakata selatan +-813 m, Sertung barat laut, Panjang timur laut, Anak muncul 1927 runtuh 22 Des 2018 tumbuh lagi. Pandang legal Sebesi +-18 km utara perahu Canti +-2 jam, Sebuku-Umang-Umang, pantai Anyer-Carita +-50 km, perahu di luar cagar; snorkel Geligi-Cemara konfirmasi batas cagar. Harga operator open trip Rp380rb Lampung-Rp700rb Jakarta premium s.d. Rp2,875jt bertentangan regulator jangan dijual sebagai tiket legal. Klip viral Sep 2026 banyak AI/footage 2018, verifikasi sebelum percaya</small></span></button>'
      :(id==="banten"&&idx<0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="anyer"><span class="play">▶</span><span>Mulai Virtual Tour Pantai Anyer<small>Pita pesisir bukan satu gerbang: tiba Cilegon-Masjid At-Taubah-Pasar 04.00-17.00, mercusuar Cikoneng 75,5 m 1885 halaman boleh naik tidak + titik nol Anyer-Panarukan, Anyer Wonderland Rp30/45rb wahana bayar lagi jam konflik, Sambolo banana-ATV-jetski, gerbang Marbella apartemen/hotel-lobi Santorini 1 unit-laguna-pantai publik pedagang sunset, Aston infinity-foam party tamu, Sirih/Florida pucat, loket Karang Bolong Rp15rb tebing berlubang gazebo puncak jangan renang di batu, The Nice mini zoo, camping Cibeureum/Pantai Adem, Dermaga Paku-Sangiang harga konflik, Bukit Sawah lesehan; pantai umum Rp10-20rb+kendaraan bawa tunai</small></span></button>'
      :(id==="jakarta"&&item.name==="Bundaran HI")
      ?'<button type="button" class="vt-cta" data-virtual-tour="bundaranhi"><span class="play">▶</span><span>Mulai Virtual Tour Bundaran HI Jakarta<small>Tiba MRT terminus utara konkors diperluas Muara 1-2 target Jun 2027 belum buka tarif Rp1 Nataru, skydeck selatan-utara Halte Astra 2022 tap-in dilaporkan Rp3.500 jam 05.00-21.00 lawan 21.30 sesi 20 orang cek ulang, pelican crossing pulau monumen lihat saja, Monumen Selamat Datang 1962 tinggi total berselisih, Plaza Indonesia Christmas Carol 22 Des, Grand Indonesia-Kempinski asli 1962, Mandarin Oriental, Pullman-Wisma Nusantara, Imam Bonjol Menteng, Sarinah, CFD Minggu 05.30-10.00 Pasal 9 tanpa panggung, Light Festival 22-31 Des Purple 23-30 Des, Sudirman-Tosari-Dukuh Atas JPM, ganjil-genap drone wajib izin, NYE jam penutupan belum diterbitkan</small></span></button>'
       :(id==="jakarta"&&item.name==="GBK Senayan")
       ?'<button type="button" class="vt-cta" data-virtual-tour="gbk"><span class="play">▶</span><span>Mulai Virtual Tour GBK Senayan Jakarta<small>Tiba MRT Istora Mandiri Pintu 6 Plaza Tenggara, kompleks 279,1 ha, Stadion Utama oval 1962 atap temu gelang kapasitas 77.193 lawan 78.000, ring road gratis panjang-jam berselisih, track biru reservasi Rp100.000/jam Pintu Kuning, Hutan Kota trembesi koi skyline SCBD sesi pagi-sore tutup Senin?, Indonesia Arena 16.500 Wi-Fi 7, Istora Indonesia Open, Basket Hall tukar gelang, Madya 9.170, Akuatik 7.800, Plaza Utara-Barat-Timur, mode konser Des 2026 pintu 16.30 show 19.00 barang terlarang ketat, tur 360 resmi tidak ditemukan cek gbk.id</small></span></button>'
       :(id==="jakarta"&&item.name==="Glodok Vihara Dharma Bhakti")
       ?'<button type="button" class="vt-cta" data-virtual-tour="glodok"><span class="play">▶</span><span>Mulai Virtual Tour Glodok Jakarta<small>Segitiga Gloria-Pancoran-Petak Sembilan gratis tanpa tiket loop 3 jam: Gapura naga, Pantjoran Tea House 1928 teh Patekoan gratis jam berselisih, Soto Afung Rp50rb, Kopi Es Tak Kie 1927 Rp20-22rb habis sebelum 13.00, Kari Lam 1973, Ban Seng 1933 sinshe, Petak Enam 30+ tenant halal ditandai s.d. 21.00, pasar 06.00-15.30 satu baris, Dharma Bhakti 1650 donasi etika ibadah, Toasebio, Fatima Misa Mandarin, Fat Cu biru pagi saja, Djauw-LIT, Candra Naya jam-kamera cek, MRT Fase 2A dibangun s.d. 2027 belum buka</small></span></button>'
       :(id==="jakarta"&&item.name==="Museum Gajah")
       ?'<button type="button" class="vt-cta" data-virtual-tour="museumgajah"><span class="play">▶</span><span>Mulai Virtual Tour Museum Nasional Jakarta<small>Gajah perunggu 1871 Medan Merdeka Barat 12, masuk Hall Majapahit B1 zona tanpa tiket, tiket dewasa Rp50rb pelajar Rp30rb asing Rp150rb KITAS Rp50rb ImersifA +Rp35rb, Sel-Kam 08.00-18.00 Jum-Min 08.00-20.00 Senin tutup, ARAMSA Rabu kedua 16.00-20.00 gratis tanpa ImersifA-Paras, Taman Arca Bhairawa berselisih ukuran Prajnaparamita, Sejarah Awal Java Man Des 2025, Pendar-Numismatik lantai 2 maks 30 orang 30 menit, Misykat-Melawan Tanpa Gentar, Paras Nusantara AI 78 lukisan Pirngadie 1935, Dua Wajah topeng Gedung C s.d. 31 Jan 2027, Gedung B skema lama belum tentu 2026, kebakaran 2023 enam ruang menunggu renovasi, Purple stamp rally 22 Des-3 Jan fasad ungu, foto ponsel tanpa flash kamera pro dilarang, 360 resmi masih pra-revitalisasi 2024</small></span></button>'
       :(id==="jakarta"&&item.name==="Blok M & MRT")
       ?'<button type="button" class="vt-cta" data-virtual-tour="blokm"><span class="play">▶</span><span>Mulai Virtual Tour Blok M Jakarta<small>Kawasan tanpa tiket gerbang: tiba MRT Blok M BCA Rp8rb ke Bundaran HI tarif minimum berselisih, Taman Literasi gratis jam berselisih, Plaza Bulungan 76, terminal TransJakarta Rp3.500 sepanjang 2026, Blok M Hub kuliner UMKM Mei 2025 tanggal berselisih 25.000 pengunjung per hari, Ultimate TOD target 2029, Square buku-rekaman, Pasaraya, Gang Viral tenant cepat berganti, Little Tokyo, gultik malam, M Bloc bekas Peruri gratis umum acara bertiket jam berselisih, parkir hanya area resmi</small></span></button>'
       :(id==="jakarta"&&item.name==="Pantjoran PIK")
       ?'<button type="button" class="vt-cta" data-virtual-tour="pantjoran"><span class="play">▶</span><span>Mulai Virtual Tour Pantjoran PIK Jakarta<small>Golf Island PIK 1 bukan PIK 2, masuk gratis Gerbang Kemakmuran, taman zodiak, 8 diorama, Wong Fu Kie 1925, GBTI 2026 Rp50rb Kam-Min, jalur lampion senja, altar Guan Yin, pagoda merah 5 lantai, jam 07 lawan 10 cek dulu</small></span></button>'
       :(id==="jakarta"&&item.name==="Sunda Kelapa")
       ?'<button type="button" class="vt-cta" data-virtual-tour="sundakelapa"><span class="play">▶</span><span>Mulai Virtual Tour Sunda Kelapa Jakarta<small>Rute tur jalan gratis 2026 Gerbang Amsterdam-Gudang VOC-Kota Intan, Museum Bahari + Syahbandar 1839 Rp10/15rb Senin tutup jam berselisih, Pasar Ikan, Luar Batang 1739, gerbang pelabuhan tarif berselisih uang kecil, deret pinisi >1 km tanpa railing, sampan tawar, finis senja Batavia Marina, heritage port Jakarta 500</small></span></button>'
       :(id==="jakarta"&&item.name==="Jakarta International Stadium")
       ?'<button type="button" class="vt-cta" data-virtual-tour="jis"><span class="play">\u25b6</span><span>Mulai Virtual Tour JIS Jakarta<small>82.000 kursi tiga tingkat atap ETFE buka-tutup, tur Gelora 11 spot 120 menit weekday Rp145/80rb weekend Rp320/160rb sesi berselisih konfirmasi admin, VVIP Lobby-Royal Lounge-lorong-ruang ganti Persija-loker-pers-corporate box-concourse-Sky View lift maks 15, fasad garis harimau, Stasiun KRL + JPO 466 m Ancol 2026, BIGBANG-ENHYPEN Jan 2027, 360 resmi mutakhir belum ada</small></span></button>'
       :(id==="jakarta"&&item.name==="Tebet Eco Park")
       ?'<button type="button" class="vt-cta" data-virtual-tour="tebet"><span class="play">▶</span><span>Mulai Virtual Tour Tebet Eco Park Jakarta<small>7,3 ha masuk gratis jam berselisih dua sesi lawan 06-22 lawan 24 jam JAKI belum pasti cek resmi, TEP Plaza-UMKM, Thematic Garden leda, Community Lawn bauhinia, Infinity Link Bridge oranye +-6 m, sungai 714 m, Wetland Boardwalk, playground buaya, Community Garden, Forest Buffer, Pet Park berpagar, aturan tanpa rokok sepeda dituntun, Transjakarta 9/9A/9C/7D</small></span></button>'
       :(id==="jakarta"&&item.name==="Velodrome Rawamangun")
       ?'<button type="button" class="vt-cta" data-virtual-tour="velodrome"><span class="play">▶</span><span>Mulai Virtual Tour Velodrome Rawamangun Jakarta<small>Kawasan luar gratis jam berselisih 06-22 lawan 06-21 cek resmi, plaza-berm, loop jogging +-1 km, basket dilaporkan gratis, fasad lampion senja, lintasan kayu 250 m lisensi wajib bukan jogging, infield 2.800 m2, Gerbang A-D tribune E infield, kapasitas berselisih, Rawamangun Fest 26-27 Des 2026 dilaporkan Rp150-650rb Loket live 0 acara verifikasi dulu, LRT + TransJakarta Koridor 4, 360 resmi belum ada</small></span></button>'
       :(id==="jakarta"&&item.name==="Halim Perdanakusuma")
       ?'<button type="button" class="vt-cta" data-virtual-tour="halim"><span class="play">\u25b6</span><span>Mulai Virtual Tour Halim Perdanakusuma Jakarta<small>Bandara domestik kompak masuk terminal gratis gate perlu tiket, +-24 penerbangan pindah ke Soetta cek HLP lawan CGK, 20 counter, gate 8-10 diperluas 2026, runway 06/24 3.000 m, VIP/VVIP, T-Shuttle Whoosh Rp40.000, 360 resmi belum ada</small></span></button>'
       :(id==="jakarta"&&item.name==="Pelabuhan Tanjung Priok")
        ?'<button type="button" class="vt-cta" data-virtual-tour="tanjungpriok"><span class="play">\u25b6</span><span>Mulai Virtual Tour Tanjung Priok Jakarta<small>Museum Maritim di dalam pelabuhan Jl. Raya Pelabuhan No.9 re-opening Rp0 reservasi wajib s.d. 19 Des 2026 sesudahnya belum diketahui, Galeri Barat-Timur label berselisih, Gudang Rempah VOC, Nakhoda, Tugi Lt.2, KARGO, Walk Indies Rp245/275rb batterij-dermaga berizin, 360 resmi belum terbit</small></span></button>'
       :(id==="jakarta"&&item.name==="Setu Babakan")
       ?'<button type="button" class="vt-cta" data-virtual-tour="setubabakan"><span class="play">▶</span><span>Mulai Virtual Tour Setu Babakan Jakarta<small>Kampung Betawi 289 ha masuk + Museum Betawi gratis QR Sel-Jum 09-15 Sab-Min 09-20 Senin tutup, Zona A Golok Si Rajut-ondel-ondel, amfiteater 6 rumah pertunjukan Sabtu 14.00 cek @pbbsetubabakan, danau 32 ha perahu-keramba, penataan Okt 2026 lokbin Zona B 57-63 lapak kuliner, Zona C izin terbatas, 360 resmi belum ada</small></span></button>'
       :(id==="jakarta"&&item.name==="Ragunan")
      ?'<button type="button" class="vt-cta" data-virtual-tour="ragunan"><span class="play">▶</span><span>Mulai Virtual Tour Ragunan Jakarta<small>127 ha Jl. Harsono RM Pasar Minggu +-2.270 satwa, Sel-Min 07.00-16.00 Senin tutup libur satwa, dewasa Rp4.000 anak Rp3.000 JakCard/e-ticket/mesin tiket per 24 Des 2026 usulan naik dewasa Rp10.000 belum diputuskan cek situs resmi, gratis masuk 24/25/31 Des 2026 & 1 Jan 2027 parkir-wahana tetap bayar, Pintu Utara TransJakarta 6/6A/6B WILDZOO 22 Des 2026 pintu Barat-Timur-Selatan, Children Zoo Rp2.500 sitatunga-arapaima-penguin, danau pelikan feeding 10.30, akuarium, kuda nil kasuari emu, zebra anoa kapibara favorit 2026, buaya 11.00 unta banteng, singa Afrika harimau Benggala-Sumatera beruang madu timur Danau Jogging Track perahu angsa harga berselisih, Schmutzer Rp6.000 hari kerja Rp7.500 weekend usia 3+ gorila feeding 10.30 simpanse owa siamang, orangutan Kalimantan-Sumatera 10.00, bundaran masjid, reptil unggas sulcata 11.00, Komodo barat, gajah Sumatera 10.00, jerapah 11.00, kereta keliling Rp20.000 sepeda Rp15/20rb e-bike-buggy sekunder, Night at Ragunanzoo Sel-Jum 17.00-22.00 olahraga Sab 18.00-21.00 buggy nokturnal Pintu Utara malam tutup Nataru, 360 resmi tidak ditemukan</small></span></button>'
      :(id==="jakarta"&&item.name==="Pulau Bidadari")
      ?'<button type="button" class="vt-cta" data-virtual-tour="bidadari"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pulau Bidadari Jakarta<small>Marina Ancol 08.00 promo Rp500rb s.d. 31 Des 2026 pulang 15.00 vs agen Rp550-600rb pulang 16.00, dermaga Sunda Kelapa/Baywalk berselisih konfirmasi H-1: jetty barat, Gateway to Batavia, restoran Wi-Fi, kolam sunset berenang utama snorkeling air keruh jangan, 43 cottage terapung-lumba-lumba belum terverifikasi, Pohon Jodoh mitos, Tiga Warna sunrise, watersport satuan sepakati, hopping Kelor-Cipir-Onrust, hutan biawak, Martello tahun berselisih bukan pasti VOC, Pulau Sakit 1679, 2D1N Rp1,10-1,45jt, tanpa denah resmi, 360 resmi Ancol tidak ditemukan klaim Smart City cek</small></span></button>'
      :(id==="jakarta"&&item.name==="Pulau Pramuka")
      ?'<button type="button" class="vt-cta" data-virtual-tour="pramuka"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pulau Pramuka Jakarta<small>Ibu kota kabupaten padat berpenghuni: Dishub Kali Adem Rp54rb, Sunda Kelapa Rp205-250rb, Marina belum pasti konfirmasi H-1, dermaga barat Masjid Al Makmuriyah Plaza Tugu Adipura, gang homestay warung, Pantai Sunrise mangrove, penyu sisik retribusi berselisih, RPTRA belum persis, TPI nelayan sunset barat, Nusa Keramba perahu saja tidak jalan kaki, snorkeling Pulau Air harga belum pasti, diving Soft Coral, tanpa zona renang resmi, tanpa 360 resmi khusus</small></span></button>'
      :(id==="jakarta"&&(idx===4||idx===5||idx===6))
      ?'<button type="button" class="vt-cta" data-virtual-tour="seribu"><span class="play">▶</span><span>Mulai Virtual Tour Kepulauan Seribu Jakarta<small>+-110 pulau 11 berpenghuni, 360 resmi gratis Smart City Tidung Kecil +-49 node dan Bidadari 53 node Tidung Besar belum, feri Kali Adem Dishub Rp44-74rb kayu Rp50-80rb speedboat Rp175-300rb dermaga 2026 geser Sunda Kelapa/Baywalk konfirmasi tertulis, open trip 2D1N feri Rp370-380rb speedboat Rp750-950rb, Bidadari Benteng Martello, Onrust-Cipir-Kelor, Untung Jawa, Tidung Besar Lampu Delapan-Saung Cemara Kasih-Jembatan Cinta 800 m-Tidung Kecil paus-penyu-nemo, Pari Pasir Perawan, Pramuka kunjungan tertinggi hatchery sisik-Nusa Keramba-Semak Daun-bakau, Harapan-Kelapa Dua-Dolphin-Bira, Sebira terjauh, Des-Feb musim barat cek ombak</small></span></button>'
      :(id==="jakarta"&&(idx===3||item.name==="Katedral Jakarta"))
      ?'<button type="button" class="vt-cta" data-virtual-tour="istiqlal"><span class="play">▶</span><span>Mulai Virtual Tour Istiqlal &amp; Katedral Jakarta<small>Tiba KRL Juanda +-5 menit, keduanya gratis donasi sukarela, 360 resmi gabungan tidak ditemukan 24 Des 2026: Istiqlal 9,5 ha kapasitas 200.000 kubah 45 m=1945 12 kolom 5 lantai, Al-Fattah Gate 5 daftar tur gratis jubah-kerudung-sepatu gratis jam tur berselisih hindari salat Jumat, Manasik VR musiman Rp50/40/30rb, galeri pengunjung, 7 gerbang, menara 96,66 m bedug 2,3 ton, Teras Raksasa 29.800 m2, Terowongan Silaturahmi Paus Fransiskus 2024 belum terbuka luas akses surat, Natal 2026 jam khusus parkir +-450; menyeberang zebra cross ke Katedral 1901 menara kembar 60 m Angelus Dei 45 m Rozeta 12 rasul, nave 60 m vault 17 m di luar Misa, Pieta, Gua Maria 1979 batu Lourdes, museum bekas pastoran sejak 2017 jam verifikasi, Misa Natal registrasi bertahap pohon 8 m</small></span></button>'
      :(id==="jakarta"&&idx===2)
      ?'<button type="button" class="vt-cta" data-virtual-tour="dufan"><span class="play">▶</span><span>Mulai Virtual Tour Ancol & Dufan Jakarta<small>Dufan +-21 ha di dalam Ancol sejak 1985: gerbang Ancol Rp35rb/orang kendaraan terpisah lalu Dufan normal 275/300/400rb cek tanggal, puncak 19 Des-3 Jan 10.00-20.00 31 Des s.d. 24.00 HoliDeals H-1 Rp320rb lawan hari-H Rp400rb min 2, anak <100 cm gratis >=100 cm penuh, 9 zona 31 wahana resmi Turangga 40 kuda Halilintar 1987 >125 cm Hysteria-Tornado >145 cm Bianglala senja Arung Jeram-Niagara basah Ice Age indoor Happy Family simulator 1 Des 2025, Conjuring +Rp35rb terpisah, Fast Trax kuota terbatas; status wahana harian dan harga dinamis cek ancol.com, 360 resmi lama tidak ditemukan</small></span></button>'
      :(id==="jakarta"&&idx===1)
      ?'<button type="button" class="vt-cta" data-virtual-tour="tmii"><span class="play">▶</span><span>Mulai Virtual Tour TMII Jakarta<small>Taman budaya +-147 ha Cipayung revitalisasi Indonesia Opera 70 persen hijau: tiba LRT Stasiun TMII shuttle gratis atau feeder 7D, Gate 3 tiap hari 05.00-20.00 tiket masuk Rp25rb hari kerja Rp35rb weekend-libur kendaraan terpisah, angling listrik gratis koridor utara-selatan zona rendah emisi, Danau Archipelago kepulauan mini LED malam, Anjungan Daerah 6 zona gratis 08.00-16.00 jumlah 33 vs 38 berselisih jangan kunci, Museum Indonesia Rp10rb satu-satunya 360 resmi + Jelajah Swara Nitra 3 rute, Kereta Gantung A Keong Emas B Papua C parkir Rp50/60rb, Teater Keong Emas 50/75/100rb jam tayang berubah, Jagat Satwa Burung 60/70 Komodo 50/60 Air Tawar 60/70 Serangga 25/30rb media lain lebih tinggi diduga bundel, Skyworld Rp90rb tutup Jumat PP-IPTEK Rp27.500, museum gratis Pusaka-Hakka-Chengho-Batik Bayt Al-Quran Rp5rb, Pasar Nusantara Sarinah 2025, Tirta Menari 13.00 dan Tirta Cerita 18.30 gratis drone Sab-Min-libur; Istana Anak TUTUP eksterior saja, Nataru khusus cek tamanmini.com</small></span></button>'
      :(id==="jakarta"&&idx===0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="monas"><span class="play">▶</span><span>Mulai Virtual Tour Monas Jakarta<small>Taman Medan Merdeka +-80 ha gratis: Patung Diponegoro utara, kolam utara 25x25, terowongan +-3 m di bawah jalan ke loket (tiket hanya di loket, JakCard/Bank Jakarta, laporan Des 2026 menambah QRIS/tunai berselisih), relief sejarah searah jarum jam dari timur laut, Museum Sejarah Nasional 80x80 m di -3 m dengan 51 diorama, Ruang Kemerdekaan teks proklamasi asli di balik Gerbang Kemerdekaan perunggu 4 ton, Pelataran Cawan 45x45 m di ketinggian 17 m, lift tunggal +-11 orang ke Pelataran Puncak 11x11 m di +-115 m kapasitas +-50, Lidah Api perunggu 14 m 77 bagian lapis emas. Tiket museum+cawan Rp8rb dewasa/Rp5rb mahasiswa/Rp3rb anak, ke puncak Rp24rb/Rp13rb/Rp6rb, Senin tutup, jam tiga versi berselisih cek operator. Interior tugu dilaporkan tutup sejak 9 Sep 2026 pembersihan intensif target buka Des 2026 belum terkonfirmasi 24 Des, kawasan taman tetap buka; gratis Nataru 24/25/31 Des & 1 Jan cakupan puncak belum jelas. Tur 360 resmi ada di Google Arts &amp; Culture 5 virtual visits</small></span></button>'
      :(id==="bogor"&&item.name==="Istana Cipanas")
      ?'<button type="button" class="vt-cta" data-virtual-tour="cipanas"><span class="play">\u25b6</span><span>Mulai Virtual Tour Istana Cipanas Cianjur<small>Istura gratis rombongan pra-daftar Sel-Kam 09.00-12.00 acuan Setneg 2022 terkini belum terverifikasi: gerbang Jl Raya Cipanas 105, Gedung Induk serambi saja tidak masuk 1740 vs 1742, interior virtual sanering 1965, paviliun Pandawa interior?, air panas belerang berselisih, Bentol 1954?, Herbalia museum masjid internal, hutan kandang kuda, TBN terpisah</small></span></button>'
      :(id==="bogor"&&item.name==="Cimory Dairyland")
      ?'<button type="button" class="vt-cta" data-virtual-tour="dairyland"><span class="play">\u25b6</span><span>Mulai Virtual Tour Cimory Dairyland Puncak<small>Megamendung bukan Cisarua: 3 zona Dairyland, Magic Village Hobbit, De Windmills kincir, combo online resmi Rp75.000, jam hari kerja 08.00-17.30 akhir pekan 07.00-18.00, harga per zona berselisih, waterpark belum terverifikasi, 360 resmi tidak ditemukan</small></span></button>'
      :(id==="bogor"&&item.name==="Sukabumi & Kebun Teh Goalpara")
      ?'<button type="button" class="vt-cta" data-virtual-tour="goalpara"><span class="play">\u25b6</span><span>Mulai Virtual Tour Sukabumi &amp; Kebun Teh Goalpara<small>Kebun teh 1908 dan Tea Park 2023: tiket dewasa 40rb anak 30rb Okt 2026 jam 09.00-17.00 dilaporkan konfirmasi, plaza air mancur, Rainbow Slide, wahana atas posisi perkiraan, water play anak bukan kolam dewasa, vila tarif tanya pengelola; kota Alun-alun gratis, Lapang Merdeka, Masjid Agung, museum, mochi, 360 resmi tidak ditemukan</small></span></button>'
      :(id==="bogor"&&item.name==="Gunung Gede\u2013Pangrango")
      ?'<button type="button" class="vt-cta" data-virtual-tour="gedepangrango"><span class="play">\u25b6</span><span>Mulai Virtual Tour Gunung Gede-Pangrango (Virtual Saja)<small>Pendakian puncak DITUTUP sejak Agu 2026 SE.21/2026 tanpa tanggal buka, pelanggar bisa blacklist: jalur Cibodas bercabang di Kandang Badak ke Gede-Suryakencana atau Pangrango-Mandalawangi, tarif terakhir terbit WNI 72/92rb belum bisa dibeli, kuota 300 lawan 900 berselisih, zero waste, edelweiss jangan dipetik, Kawah Wadon 600 m, 360 resmi tidak ditemukan</small></span></button>'
      :(id==="bogor"&&item.name==="Cianjur & Sawah Pandanwangi")
      ?'<button type="button" class="vt-cta" data-virtual-tour="pandanwangi"><span class="play">\u25b6</span><span>Mulai Virtual Tour Cianjur &amp; Sawah Pandanwangi<small>Dua klaster terpisah bukan satu tiket: Kampung Budaya Padi Pandanwangi Warungkondang Rp7.000 Nov 2026 jam 08.00-16.00 lawan 07.00-17.00 berselisih, 12 ha sawah kaki Gede, 7 rumah adat 5 tipe atap, leuit, museum terkunci di video Okt 2026, gedung edukasi-calon restoran masih dibangun, kereta gantung-menara baru rencana belum ada, alamat desa berselisih; kota gratis Alun-alun-Masjid Agung-Pendopo eksterior saja, 360 resmi tidak ditemukan</small></span></button>'
      :(id==="bogor"&&idx===0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="kebunraya"><span class="play">\u25b6</span><span>Mulai Virtual Tour Kebun Raya Bogor<small>87 ha sejak 1817 samping Istana Bogor, Pintu 1/3/4 Sen-Jum 08.00-16.00 weekend 07.00-16.00, tiket Rp15.500/25.500 anak &lt;=90cm gratis sepeda tambah Rp15/20rb parkir mobil Rp50rb cek tiketkebunraya.id, tiga rute resmi Historical-Interesting Collection-Eco Tree 1 jam harga berselisih Rp35rb lawan Rp50rb, Lady Raffles-Kolam Gunting-Museum Zoologi Immerzoa 20 menit-Makam Belanda-Kenari-Akuatik Victoria-Taman Meksiko-Kayu Raja-Jembatan Gantung-Griya Anggrek-Orchidarium-Pohon Jodoh-Astrid Avenue, 360 resmi mandiri tidak ditemukan</small></span></button>'
      :(id==="bogor"&&idx===1)
      ?'<button type="button" class="vt-cta" data-virtual-tour="istanabogor"><span class="play">\u25b6</span><span>Mulai Virtual Tour Istana Bogor<small>28,86 ha Jl. Juanda 1, istana gratis khusus rombongan maks 100 Sen-Jum mulai 08.00-13.00 surat resmi &gt;=7 hari individu-keluarga belum dilayani laporan Nov 2026 agenda istana menentukan, Gedung Induk 8 ruang Garuda 16 pilar kubah oval-Teratai lukisan 1952-Kaca Seribu-Film, Sayap Kiri Panca Negara 511 m2 1954 Sayap Kanan 651 m2, enam paviliun, rusa tutul sejak 1808-1811, Museum Balai Kirti gratis Sel-Min 09.00-15.00 surat &gt;=7 hari Virtual Museum resmi 35 panorama, 360 interior istana resmi tidak ditemukan, view belakang dari Kolam Gunting Kebun Raya tiket terpisah Rp15.500/25.500</small></span></button>'
      :(id==="bogor"&&idx===2)
      ?'<button type="button" class="vt-cta" data-virtual-tour="tugukujang"><span class="play">\u25b6</span><span>Mulai Virtual Tour Tugu Kujang Bogor<small>Monumen kota sekitar 25 m tapak 26x23 m simpang Pajajaran-Otista-Baranangsiang Mei 1982 tanggal 4 lawan 14 berselisih, ornamen kujang 7 m 800 kg, gratis 24 jam tanpa gerbang-loket foto trotoar aman, Lawang Salapan 2016 10 pilar 9 pintu 2 rotunda, Botani Square-IPB-Terminal-Kebun Raya terpisah, angkot 03 verifikasi rute-tarif, cagar budaya belum umur 43 lawan syarat 50 evaluasi Jan 2026, bedakan Pancakarsa Sentul emas 14 m, hujan-malam floodlight, 360 resmi tidak ada</small></span></button>'
      :(id==="bogor"&&idx===3)
      ?'<button type="button" class="vt-cta" data-virtual-tour="curugnangka"><span class="play">\u25b6</span><span>Mulai Virtual Tour Curug Nangka Bogor<small>Sukajadi Tamansari TNGHS lereng Salak 750 mdpl hutan pinus, tiga curug bercabang bukan rantai: koridor sungai 50-100 m sebetis-selutut ke Nangka 17-25 m kolam selutut, tangga Daun 2-6 m, trek 1 km pos pantau Kawung (Kaung) 17-25 m, tiket total dilaporkan Rp30-37rb PNBP WNI 10/15rb sejak 3 Nov 2025 plus operator MONALISA/loket harga lama basi, jam 07.00-17.00 varian portal datang sebelum 10.00, parkir 200 m jalur pinus 700 m camping warung gardu pandang, monyet jangan beri makan, canyoning operator 350-900rb terpisah, hujan deras keluar sungai TNGHS 18 Des 2026, 360 resmi tidak ada</small></span></button>'
      :(id==="bogor"&&idx===4)
      ?'<button type="button" class="vt-cta" data-virtual-tour="cilember"><span class="play">\u25b6</span><span>Mulai Virtual Tour Curug Cilember Puncak<small>Megamendung hutan pinus Perhutani/Econique 800-900 mdpl, tujuh curug nomor terbalik 7 paling bawah 300 m 5-15 menit gerbang kolam utama, 1 Kembar sekitar 50 m paling atas akses pemandu saja belum terverifikasi, tiket operator Jun 2026 Rp28.000 rentang Des 2026 Rp25-30rb asing-jam berselisih konfirmasi loket, Butterfly Dome 500 m2 Hobbit Rabbit sepeda layang flying fox panahan terapi ikan, Curug 6, Curug 5 bertingkat 30-45 menit Camp 5, Curug 4-3 licin, Curug 2 ujung aman, camping Camp 7-5 Lembah Pakis, longsor 2023 hujan berhenti, tier Santai 7 Sedang 5 Penuh 2/1, 360 resmi tidak ada</small></span></button>'
      :(id==="bogor"&&idx===5)
      ?'<button type="button" class="vt-cta" data-virtual-tour="gunungmas"><span class="play">\u25b6</span><span>Mulai Virtual Tour Kebun Teh Gunung Mas Puncak<small>PTPN I Regional 2 KM 87 Cisarua 800-1.200 mdpl, tiga klaster jangan dicampur: inti berbayar, Indjanie Hill di Tea Corner, Rest Area terpisah 7 ha 516 UMKM sekitar 1,8 km dari Tea Bridge petunjuk lama, tiket Rp15.500/20.000 usia 3+ tukar sachet teh varian 15rb, parkir-jam berselisih cek hari ini dan satu arah/ganjil-genap, Tea Bridge 260 m kayu 10rb kaca 25rb belum jelas tambahan, Kereta Wisata Papa elevated sejak Mei 2026 tarif belum terverifikasi, Tea Walk 20-35rb rute berselisih, Rainbow Slide 100-120 m mulai 25rb, kolam anak 10rb, paintball 95rb, harga Indjanie-petualangan daftar lama konfirmasi, paralayang area 13rb bukan tandem, cottage 1,2 jt glamping 600-700rb laporan, penyegelan KLH 2025 dilaporkan tetapi operasi normal Des 2026 status bisa berubah, denah skematik bukan GIS</small></span></button>'
      :(id==="bogor"&&idx===6)
      ?'<button type="button" class="vt-cta" data-virtual-tour="attaawun"><span class="play">\u25b6</span><span>Mulai Virtual Tour Masjid Atta\'awun Puncak<small>Jl. Raya Puncak KM 90 Tugu Selatan Cisarua, masuk gratis buka 24 jam cukup bayar parkir tarif 2026 belum terverifikasi angka lama motor 5rb mobil 10rb, parkir bawah warung suvenir sering penuh akhir pekan, tangga panjang awasi anak lansia, halaman foto kubah jamur putih menara, kolam melingkar, titip sandal kolam cuci kaki setinggi mata kaki, lantai 1 pria mihrab kaligrafi kaca patri lantai jati naik 50 cm kapasitas sekitar 700 lantai 2 wanita, kolam koi air terjun mini, mata air belakang tidak pernah kering kata sumber, wudu batu sangat dingin, sejarah Al-Muttaqien 1987 pekerja teh rereongan sarumpi tanggal 1997-1999 ketinggian berselisih, Nov 2026 pengelolaan Pemkab Bogor transisi, Telaga Warna tetangga bukan di dalam, 360 resmi tidak ada</small></span></button>'
      :(id==="bogor"&&idx===7)
      ?'<button type="button" class="vt-cta" data-virtual-tour="cimoryriverside"><span class="play">\u25b6</span><span>Mulai Virtual Tour Cimory Riverside \u00b7 Dairyland Riverside Puncak<small>Jl. Raya Puncak-Gadog KM.77 No.435 Leuwimalang Cisarua, berganti nama dari Cimory Riverside 1 Jan 2023, jam per zona berselisih cek hari kunjungan, tiket resmi online 24 Des 2026 Combo 3 Siang Rp45.000 Forest Walk-Aquarium-Rabbit 08.00-17.00 dan Combo 2 Malam Rp39.000 Hutan Menyala-Aquarium 17.00-20.00 anak bawah 80 cm gratis deposit kartu Rp10.000 refund combo 2 siang-4 zona dilaporkan belum di daftar resmi, parkir-shop-restoran 3 lantai-Monster Aquarium arapaima hiu piranha, Dairyland Bridge merah, deret satwa timur, Rabbit Garden, kafe, Duck Pond, halaman tengah berkuda, archery, domba Garut-Merino kambing Jawa, ATV bayar terpisah, Digital Forest-Playland laporan 2026 belum resmi, Museum Lulu-Chocomory-Go Kart lama belum terverifikasi, keluar River Walk, 360 resmi tidak ada</small></span></button>' 
      :(id==="bogor"&&idx===8)
      ?'<button type="button" class="vt-cta" data-virtual-tour="cibodas"><span class="play">\u25b6</span><span>Mulai Virtual Tour Kebun Raya Cibodas<small>Cimacan Cipanas 84,99 ha sejak 1852, jam 08.00-16.00 libur 07.00-16.00, tiket 15,5/25,5rb plus retribusi kawasan 7rb sejak Mei 2026, kendaraan berselisih, Sakura mekar Jan-Feb Jul-Agu, Cibogo dekat, Kolam 1901, Araucaria 1866, Lumut baru 2026, Nepenthes 80 spesies, Konservatori, trek Ciismun 1,1 km, Cibeureum bukan di sini, 360 resmi tidak ada</small></span></button>'
      :(id==="bogor"&&idx===9)
      ?'<button type="button" class="vt-cta" data-virtual-tour="cibeureum"><span class="play">\u25b6</span><span>Mulai Virtual Tour Curug Cibeureum Cibodas<small>TNGGP Cibodas Cipanas Cianjur bukan Cibeureum Sukabumi/Bogor, jalur linear 2,8 km 1-1,5 jam sekali jalan, Pos 1 jalur batu, Telaga Biru 1,4 km 0,25 ha, boardwalk Gayonggong baru 300 m 2026 licin basah, persimpangan Panyangcangan kiri puncak berizin kanan curug, tiga curug Cibeureum lumut merah Cidendeng Cikundul 40-50 m, tiket PP 36/2024 22/32rb plus retribusi kawasan 7rb cek gerbang jam berselisih, wisata air buka Okt 2026 puncak beda aturan, 360 resmi tidak ada</small></span></button>'
      :(id==="bogor"&&idx===11)
      ?'<button type="button" class="vt-cta" data-virtual-tour="tamanbunga"><span class="play">\u25b6</span><span>Mulai Virtual Tour Taman Bunga Nusantara<small>Sukaresmi Cianjur dipasarkan Bogor 35 ha sejak 1995, gerbang Rp50.000 Garden Tram 60rb Exotic 70rb lawan tiket.com live Rp68.175 jam 08/09-17.00 berselisih domain lama judi jangan tautkan, joglo cascade merak karpet 60.000 ganti 2-3 bulan kucing pita pink, Jam Romawi dinosaurus, Air Victoria Mawar, Perancis, Labirin 1 ha, Menara konflik, Bali Candi Bentar, Palem 100+, Mediterania, Jepang pagoda, Amerika, Danau Angsa, Rumah Kaca 5rb, Alam Imajinasi 7 ha, Keranjang Sultan OTA 50.500, 360 resmi tidak ada</small></span></button>'
      :(id==="bogor"&&idx===14)
      ?'<button type="button" class="vt-cta" data-virtual-tour="situgunung"><span class="play">\u25b6</span><span>Mulai Virtual Tour Situ Gunung Sukabumi<small>Kadudampit TNGGP dua lapis tiket gerbang 16/18,5rb lawan 22/32rb berselisih, Merah 50rb 3,7 km Anggrek status jembatan dipertentangkan, Kuning 75rb 2,5 km, Hijau mulai 100rb 1,5 km shuttle, Ekspedisi 300rb 6 km, jam 07.00-16.00/17.00 weekend indeks operator bukan live, cabang danau floating lodge glamping, flying fox 733 m 150rb, Keranjang Langit 523 m +-160 m jangan sentuh kontrol, jembatan 243 m tinggi 121 lawan 161 m, amphitheater, Curug Sawer 35 m, Keranjang Sultan rendah, Jembatan Merah 196 m, Lembah Purba klaim 535 lawan 414 m, Curug Kembar, 360 resmi tidak ada</small></span></button>'
      :(id==="bogor"&&idx===16)
      ?'<button type="button" class="vt-cta" data-virtual-tour="pelabuhanratu"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pelabuhanratu Sukabumi<small>Palabuhanratu ibu kota Kab. Sukabumi bukan satu gerbang: Gadobangkong-TPI Hari Nelayan, Citepus-IP Citepus Parkir Someah resmi Perda 2rb motor 3rb mobil lawan lapangan 5rb/10rb tanpa karcis minta karcis, Samudra Beach legenda kamar 308, Cimaja surf karang 1-2 m tiket sekitar 5rb, Karang Hawu batu tungku tiket 0-5rb jangan berenang jauh arus balik, Sumur Tujuh legenda, Cibangban, Sukawayana camping 35rb, Geyser Cisolok 12/7rb rentang 5-12rb, Goa Lalay kelelawar senja bukan Bogor, Geopark Ciletuh timur Palangpang 37,7 km sehari penuh green card 2026-2029, banjir berulang, 360 resmi tidak ada</small></span></button>'
      :(id==="bogor"&&idx===17)
      ?'<button type="button" class="vt-cta" data-virtual-tour="cimaja"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pantai Cimaja Sukabumi<small>Cikakak sekitar 8-10 km barat Palabuhanratu pin 4,6/132, pantai kerikil batu besar bukan pasir putih renang, jalan raya Cisolok deret desa surf camp Beach Club tutup permanen, jalur sawah 300 m, muara timur Pantai Cikakak, The Point kanan menengah ke atas Apr-Okt pagi 06.00-10.00, pin tengah, barat sunset, tiket gratis-7rb menurut pintu parkir tunai 3-10rb motor 10-20rb mobil verifikasi, fasilitas di desa bukan janji di pin, Indicators ahli, Karang Papak pemula Sunset berselisih lawan Karang Hawu, Boardriders Agu 2025, 360 resmi tidak ada</small></span></button>'
      :(id==="bogor"&&idx===18)
      ?'<button type="button" class="vt-cta" data-virtual-tour="ciletuh"><span class="play">\u25b6</span><span>Mulai Virtual Tour Geopark Ciletuh Sukabumi<small>Ciletuh-Palabuhanratu UNESCO Global Geopark sejak 2018, green card revalidasi 2025 periode 2026-2029, bukan satu gerbang: amfiteater tapal kuda sekitar 15x9 lawan 12x7 km berselisih, Puncak Darma dan Panenjoan dua rim, Palangpang basecamp, Cimarinjung Sodong Cikanteh Awang, Pulau Kunti perahu 400-600rb pendaratan verifikasi, tanpa tiket pusat tiap titik 3-15rb parkir 3rb motor 5rb mobil tunai kecil, rute Loji lawan Waluran Jakarta 5-8 jam berselisih berangkat pagi, 360 resmi utuh tidak ditemukan</small></span></button>'
      :(id==="bogor"&&idx===19)
      ?'<button type="button" class="vt-cta" data-virtual-tour="gunungpadang"><span class="play">\u25b6</span><span>Mulai Virtual Tour Situs Gunung Padang Cianjur<small>Karyamukti Campaka, cagar budaya nasional 2014, lima teras T1 terendah ke T5 tertinggi, tangga batu curam umumnya 370 anak tangga angka 378/468 berselisih plus tangga semen landai dan ojek, tiket resmi Hayuka Rp5-15rb 08.00-17.00 lawan laporan lokal tutup 16.30 Jumat 13.00 pemandu sekitar 100rb cek dulu, usia teras sekitar 2.000 tahun terbit, piramida 27.000 tahun ditarik 2024, 6.000 SM diumumkan belum peer-review, rekonstruksi 2025-2026 T5 ke T1, sumur kaki T1, batu kecapi jangan dipukul, panorama teh Gede-Pangrango, licin jangan duduk-panjat batu, 360 resmi tidak ada</small></span></button>'
      :(id==="garut"&&idx<0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="pangandaran"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pantai Pangandaran<small>Semenanjung Barat sunset Timur sunrise tiket Rp20.000 termasuk Batu Hiu parkir terpisah, Skywalk zona renang lifeguard, watersport pelampung wajib, Plaza Air Mancur, TPI Cikidang Aquarium eks Piamari Jembatan Merah, TWA Pananjung tiket terpisah berselisih 10-22rb Gua Jepang Lanang Pasir Putih Viking jangan panjat, Kampung Turis Taman Suarsih 2025 Sunset Park Cikembulan Karangtirta belum pasti, Batukaras zona lain, 360 resmi tidak ditemukan</small></span></button>'
      :(id==="garut"&&idx===0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="papandayan"><span class="play">\u25b6</span><span>Mulai Virtual Tour Gunung Papandayan Garut<small>TWA Cisurupan 2.665 mdpl jalur pemula Grade II Camp David 1.900-2.000 mdpl, kawah Pos 5-6 lewat saja sejak blue fire Sep 2026, Ghober Hoet, Pondok Saladah 2.288 mdpl camp berselisih, Hutan Mati ujung pembatasan, Tegal Alun edelweiss cek izin, tiket domestik 20-30rb berselisih asing 200/300rb, jam berselisih cek pengelola, Tepas terpisah, 360 resmi tidak ditemukan</small></span></button>'
      :(id==="garut"&&idx===1)
      ?'<button type="button" class="vt-cta" data-virtual-tour="cipanasgarut"><span class="play">\u25b6</span><span>Mulai Virtual Tour Cipanas Garut<small>Koridor Tarogong Kaler kaki Guntur, satu kawasan banyak gerbang: Sabda Alam resmi 45/60rb tutup 16.00, Nagara screen pool malam harga berselisih, Sumber Alam bungalow kolam ikan 40/50rb, Danau Dariza rumah Nusantara 35/40rb, Cipanas Indah hemat, bilik Ciengang belum pasti, Cahaya Villa 91 titik 360, mobil 10rb simpan karcis, sumber 49 derajat</small></span></button>'
      :(id==="garut"&&item.name==="Tasikmalaya & Galunggung")
      ?'<button type="button" class="vt-cta" data-virtual-tour="galunggung"><span class="play">\u25b6</span><span>Mulai Virtual Tour Tasikmalaya &amp; Galunggung<small>Bibir kawah saja jangan turun atau berenang danau: tangga kuning 620 biru 510, danau zamrud, Level I Normal cek MAGMA, tarif kawah 15-17rb Cipanas 11-20rb berselisih, rendaman 37-50 derajat, kota Alun-alun Masjid Agung Cihideung, 360 resmi tidak ditemukan</small></span></button>'
      :(id==="garut"&&idx===3)
      ?'<button type="button" class="vt-cta" data-virtual-tour="greencanyon"><span class="play">\u25b6</span><span>Mulai Virtual Tour Green Canyon Cukang Taneuh<small>Kertayasa Cijulang sungai linear: Dermaga Ciseureuh ketinting 3 km, Mulut Gua Palatar hujan abadi, Batu Tengah terminus, berenang bertali Batu Payung lompat tak dijanjikan, Kolam Putri licin, rafting Guha Bau 5/10 km jeram nama belum pasti, masuk 10rb resmi perahu 150-235rb berselisih rafting 160-250rb tutup Jumat, jam Jumat 13.00 berselisih, level air perahu 100 cm rafting 60 cm cek pagi ini, 360 khusus tidak ditemukan</small></span></button>'
      :(id==="garut"&&idx===4)
      ?'<button type="button" class="vt-cta" data-virtual-tour="batukaras"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pantai Batu Karas Pangandaran<small>Desa Batukaras Cijulang teluk U 600 m: gerbang Legok Pari tiket Rp15.000 termasuk Madasari parkir terpisah konfirmasi lot tabel kendaraan lama basi, deret desa Jl Pantai, Legok Pari pemula, The Point longboard, Karang reef pasang tinggi Bulak Benda perahu, selatan renang tenang bukit tangga panorama, perahu nelayan, laguna Cijulang bakau operator berselisih, kafe senja Le Pari, papan-les rentang berselisih, Green Canyon terpisah, 360 khusus tidak ditemukan</small></span></button>'
      :(id==="garut"&&idx===5)
      ?'<button type="button" class="vt-cta" data-virtual-tour="darajat"><span class="play">\u25b6</span><span>Mulai Virtual Tour Darajat Pass Garut<small>Km 14 Pasirwangi 25 km dari Garut buka 24 jam dilaporkan, kolam bertingkat ember tumpah, kolam atas lebih panas, Rainbow Slide 120 m, outbound bayar terpisah, Resto Cileuleuy, penginapan dan camping, tiket 30-35rb berselisih Lebaran 40rb situs resmi mati, Puncak Km 15 area kedua, 360 resmi tidak ada</small></span></button>'
      :(id==="garut"&&idx===6)
      ?'<button type="button" class="vt-cta" data-virtual-tour="citumang"><span class="play">\u25b6</span><span>Mulai Virtual Tour Citumang Pangandaran<small>Bojong Parigi 15 km dari Pangandaran body rafting 1,5 km: Parkir 1 titik kumpul, tiket masuk 20-25rb beda paket online 69-150rb berselisih, kolam terapi ikan, jungle trek, Green Valley opsional, Goa start, loncat sekitar 8 m opsional, Tarzan, Kalinumpang Rere Dori titik keluar, DAM irigasi, kolam finis nasi liwet, jam mulai berselisih, banjir hulu Okt 2025, 360 resmi tidak ada</small></span></button>'
      :(id==="garut"&&idx===7)
      ?'<button type="button" class="vt-cta" data-virtual-tour="kampungnaga"><span class="play">\u25b6</span><span>Mulai Virtual Tour Kampung Naga Tasikmalaya<small>Neglasari Salawu lembah Ciwulan tanpa listrik jaringan: tanpa tiket masuk parkir-pemandu tarif Mei 2024 basi, turun 400+ tangga, gerbang bambu tiga zona suci bersih kotor, setapak rumah ijuk pintu utara-selatan, Bale Patemon masjid leuit anyaman, tepi sungai, Bumi Ageung hutan keramat tertutup tanpa foto, tutup Jun-Agu 2026 konfirmasi buka, 360 resmi tidak ada</small></span></button>'
    :(id==="garut"&&idx===8)
      ?'<button type="button" class="vt-cta" data-virtual-tour="masjidtasik"><span class="play">\u25b6</span><span>Mulai Virtual Tour Masjid Agung Tasikmalaya<small>Barat Alun-Alun Jl. Mesjid Agung No.01 masuk gratis buka 24 jam parkir berselisih: gerbang taman plaza palem serambi, ruang ibadah karpet hijau mimbar, wudu terpisah DKM, pendopo bedug MURI kondisi belum terverifikasi, lima atap emas empat menara 33 m, sejarah 1886-1888 renovasi 2000, foto di luar salat, 360 resmi tidak ada</small></span></button>'
    :(id==="cirebonvac"&&idx<0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="kasepuhan"><span class="play">\u25b6</span><span>Mulai Virtual Tour Keraton Kasepuhan Cirebon<small>Jl. Kasepuhan No.43 sumbu utara-selatan bergerbang tiket-jam berselisih mulai Rp20rb 08.00-17.00 lawan terusan Rp25rb tutup 18.00 konfirmasi loket: alun-alun Masjid Sang Cipta Rasa, Panca Ratna-Niti Kreteg Pangrawit, Siti Inggil bata merah lima mande piring keramik, Museum Pusaka Singa Barong, Dewandaru LOTUS AI 2024, bangsal Panembahan Kaputren privat eksterior, Pakungwati sumur-sumur, Lawang Sanga, 360 resmi belum terbit</small></span></button>'
    :(id==="cirebonvac"&&idx===1)
      ?'<button type="button" class="vt-cta" data-virtual-tour="sangcipta"><span class="play">\u25b6</span><span>Mulai Virtual Tour Masjid Agung Sang Cipta Rasa Cirebon<small>Jl. Kasepuhan No.43 masjid aktif gratis 24 jam infak sukarela: dinding bata merah piring porselen, pintu Narpati berselisih, pawestren berselisih, bedug Sang Guru Mangir, Banyu Cis, sembilan pintu rendah, 30 tiang saka tatal, mihrab Surya Majapahit tiga ubin, mimbar dua maksurah, Adzan Pitu Jumat, atap tumpang tiga tanpa kubah tanpa memolo, tahun 1480 lawan 1498-1500, 360 resmi tidak ada</small></span></button>'
    :(id==="cirebonvac"&&idx===2)
      ?'<button type="button" class="vt-cta" data-virtual-tour="sunyaragi"><span class="play">\u25b6</span><span>Mulai Virtual Tour Gua Sunyaragi Cirebon<small>Jl. Sunyaragi No.5 gua buatan Kasepuhan tiket Rp15rb pelajar Rp10rb 08.00-17.00 Traveloka Rp17rb kanal: gerbang barat-selatan, Pandekemasan Simanyang, Pengawal senjata, Jinem Mande Beling, Langse tirai air, Peteng Perawan Sunti mitos, Puncit Gajah, Kaputren, Candi Bentar, Kelanggengan Padang Ati, Monumen China bukan makam, Bale Kambang, Arga Jumut bukan terowongan Mekkah, Pesanggrahan 1848, tahun-luas berselisih, 360 resmi tidak ada</small></span></button>'
    :(id==="cirebonvac"&&idx===3)
      ?'<button type="button" class="vt-cta" data-virtual-tour="gunungjati"><span class="play">\u25b6</span><span>Mulai Virtual Tour Makam Sunan Gunung Jati Cirebon<small>Jl. Alun-Alun Ciledug No.53 Astana dua bukit tepi Pantura buka 24 jam tanpa tiket resmi infak parkir konfirmasi: alun-alun beringin, Gapura Wetan Kulon tertutup, Sumur Jati, Gedung Jimat sepuluh guci Ming, Balemangu Pajajaran, Pendopo Soka, Weregu Pekemitan, halaman tahlil porselen, Sulaeman Ong Tien Mergu, berhenti Pesujudan batas pintu berselisih, diagram Lawang Sanga terbatas, Datuk Kahfi Puser Bumi, 360 resmi tidak ada</small></span></button>'
    :(id==="cirebonvac"&&idx===4)
      ?'<button type="button" class="vt-cta" data-virtual-tour="trusmi"><span class="play">\u25b6</span><span>Mulai Virtual Tour Batik Trusmi Cirebon<small>Weru-Plered tiga hal jangan dicampur: Kampung gratis 08.00-21.00, BT Jl. Trusmi 148 sejak 2011, Pasar tematik 2015: koridor Syekh Datul Kahfi, Mega Mendung, Trupark harga 2023 belum terkonfirmasi 2026, membatik canting, Batik Kitchen, oleh-oleh, Ki Buyut, inspeksi Wamenpar 15 Des 2026, 360 BT tautan 404</small></span></button>'
    :(id==="cirebon"&&idx<0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="gunungjati"><span class="play">\u25b6</span><span>Mulai Virtual Tour Makam Sunan Gunung Jati Cirebon<small>Rute Wali 9 Astana Gunung Sembung buka 24 jam tanpa tiket resmi infak sukarela: Gapura Wetan, Sumur Jati, Gedung Jimat guci Ming, halaman tahlil porselen, berhenti Lawang Pesujudan batas pintu 3-4-5 berselisih, diagram gerbang terbatas, cabang Datuk Kahfi seberang Pantura</small></span></button>'
        :(id==="lombok"&&idx===6)
      ?'<button type="button" class="vt-cta" data-virtual-tour="lumbung"><span class="play">\u25b6</span><span>Mulai Virtual Tour Lumbung Sasak · Desa Sade<small>Dibuka lagi 15 Des 2026 · donasi bukan tiket tetap · VR museum pra-kebakaran</small></span></button>'
        :(id==="lombok"&&idx===5)
      ?'<button type="button" class="vt-cta" data-virtual-tour="merese"><span class="play">\u25b6</span><span>Mulai Virtual Tour Bukit Merese & Tanjung Aan<small>Sunset 18.28 · parking+10rb possible · cliff 5m torch</small></span></button>'
    :(id==="lombok"&&idx===4)
      ?'<button type="button" class="vt-cta" data-virtual-tour="mandalika"><span class="play">\u25b6</span><span>Mulai Virtual Tour Kuta–Mandalika<small>Lampaq Nataru 100rb · MotoGP Oct · Seger gate cash</small></span></button>'
    :(id==="lombok"&&idx===3)
      ?'<button type="button" class="vt-cta" data-virtual-tour="senggigi"><span class="play">\u25b6</span><span>Mulai Virtual Tour Senggigi & Batu Bolong<small>Pura selatan · donasi budget · sunset 18.34 · Pasar Seni revamp</small></span></button>'
:(id==="lombok"&&idx===2)
      ?'<button type="button" class="vt-cta" data-virtual-tour="giliair"><span class="play">\u25b6</span><span>Mulai Virtual Tour Gili Air<small>Harbour SE east sunrise west sunset public fare konflik buffer</small></span></button>'
    :(id==="lombok"&&idx===1)
      ?'<button type="button" class="vt-cta" data-virtual-tour="meno"><span class="play">\u25b6</span><span>Mulai Virtual Tour Gili Meno<small>Nest west pagi lake sebelum 10 bird closed fare pisah</small></span></button>'
    :(id==="lombok"&&idx===0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="trawangan"><span class="play">\u25b6</span><span>Mulai Virtual Tour Gili Trawangan<small>East harbour turtle sunset e-bike ban pedal boat date check</small></span></button>'
    :(id==="surabayavac"&&idx===0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="sampoerna"><span class="play">\u25b6</span><span>Mulai Virtual Tour House of Sampoerna (Virtual Saja)<small>UNDANGAN SAJA resmi Sep 2026, jangan walk-in</small></span></button>'
    :(id==="surabayavac"&&idx<0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="tugupahlawan"><span class="play">\u25b6</span><span>Mulai Virtual Tour Tugu Pahlawan<small>Museum 8rb grounds 5rb, Senin/libur tutup, SIMVONI 360</small></span></button>'
    :(id==="rajaampat"&&idx===6)
      ?'<button type="button" class="vt-cta" data-virtual-tour="pasirtimbul"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pasir Timbul<small>Sandbar surut 1–2 jam, model tide beda, asing 1,7–2jt</small></span></button>'
    :(id==="rajaampat"&&idx===5)
      ?'<button type="button" class="vt-cta" data-virtual-tour="kabui"><span class="play">\u25b6</span><span>Mulai Virtual Tour Teluk Kabui<small>Kabui buka Wayag tutup, asing anggarkan Rp2jt fee</small></span></button>'
    :(id==="rajaampat"&&idx===4)
      ?'<button type="button" class="vt-cta" data-virtual-tour="arborek"><span class="play">\u25b6</span><span>Mulai Virtual Tour Arborek<small>Desa tanpa gerbang, asing 1,7–2jt fee, Minggu tanpa dive</small></span></button>'
    :(id==="rajaampat"&&idx===0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="wayag"><span class="play">\u25b6</span><span>Mulai Virtual Tour Wayag (Virtual Saja)<small>TUTUP adat Des 2026, tanpa tanggal buka, jangan bayar mendarat</small></span></button>'
    :(id==="rajaampat"&&idx<0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="piaynemo"><span class="play">\u25b6</span><span>Mulai Virtual Tour Piaynemo<small>Asing anggarkan Rp2jt dua fee, Piaynemo buka Wayag tutup</small></span></button>'
    :(id==="bajo"&&idx===17)
      ?'<button type="button" class="vt-cta" data-virtual-tour="parapuar"><span class="play">\u25b6</span><span>Mulai Virtual Tour Parapuar<small>Online asing 50/75rb Nusantara 20/30rb, 08.30–18.00, zipline 2028</small></span></button>'
    :(id==="bajo"&&idx===4)
      ?'<button type="button" class="vt-cta" data-virtual-tour="waringin"><span class="play">\u25b6</span><span>Mulai Virtual Tour Puncak Waringin<small>10/20/50rb QRIS/tunai, registry 08–19 konflik, sunset 18.18</small></span></button>'
    :(id==="bajo"&&idx===16)
      ?'<button type="button" class="vt-cta" data-virtual-tour="amelia"><span class="play">\u25b6</span><span>Mulai Virtual Tour Bukit Amelia<small>Tak berstaf, tunai Rp10–30rb mungkin, sunset 18.18, jalur licin Des</small></span></button>'
    :(id==="bajo"&&idx===15)
      ?'<button type="button" class="vt-cta" data-virtual-tour="sylvia"><span class="play">\u25b6</span><span>Mulai Virtual Tour Bukit Sylvia<small>Gratis konsensus + uang kecil, tiba 17.15, drone risiko bandara</small></span></button>'
    :(id==="bajo"&&idx===14)
      ?'<button type="button" class="vt-cta" data-virtual-tour="rangko"><span class="play">\u25b6</span><span>Mulai Virtual Tour Gua Rangko<small>50/20/10rb + perahu 200–500rb, 08–17 WITA, cahaya 12.30, tanpa SiOra</small></span></button>'
    :(id==="bajo"&&idx===13)
      ?'<button type="button" class="vt-cta" data-virtual-tour="batucermin"><span class="play">\u25b6</span><span>Mulai Virtual Tour Gua Batu Cermin<small>10/20/50rb + guide 20–50rb, 09–17 WITA, helm wajib, tanpa SiOra</small></span></button>'
    :(id==="bajo"&&idx===12)
      ?'<button type="button" class="vt-cta" data-virtual-tour="waecicu"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pantai Waecicu<small>Publik gratis + uang kecil, resor minimum spend, tanpa SiOra, tiba 17.30</small></span></button>'
    :(id==="bajo"&&idx===3)
      ?'<button type="button" class="vt-cta" data-virtual-tour="labuanbajo"><span class="play">\u25b6</span><span>Mulai Virtual Tour Kota Labuan Bajo<small>Buggy Rp735rb 09.00/14.00, 360 resmi 2020 gratis historis, taman SiOra+SPB</small></span></button>'
    :(id==="bajo"&&idx===11)
      ?'<button type="button" class="vt-cta" data-virtual-tour="gililawa"><span class="play">\u25b6</span><span>Mulai Virtual Tour Gili Lawa<small>Darat hike 20–45 mnt, kapasitas 25/hari, jam sore 17 vs 18 konflik, guide Rp200rb</small></span></button>'
    :(id==="bajo"&&idx===8)
      ?'<button type="button" class="vt-cta" data-virtual-tour="kalong"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pulau Kalong<small>Dua Kalong — pastikan Rinca/Koaba, tanpa mendarat, labuh <18.00, kuota 27–31 Des habis</small></span></button>'
    :(id==="bajo"&&idx===5)
      ?'<button type="button" class="vt-cta" data-virtual-tour="kelor"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pulau Kelor<small>Luar TN 50/20rb · hike curam 10-20mnt · vest + guide</small></span></button>'
    :(id==="bajo"&&idx===6)
      ?'<button type="button" class="vt-cta" data-virtual-tour="kanawa"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pulau Kanawa<small>Luar TN retribusi 50/20rb · jetty bongkar 2024 · day stop</small></span></button>'
    :(id==="bajo"&&idx===9)
      ?'<button type="button" class="vt-cta" data-virtual-tour="taka"><span class="play">\u25b6</span><span>Mulai Virtual Tour Taka Makassar<small>Gosong pasang surut · asing 250rb SiOra · jam pisah tak ada</small></span></button>'
    :(id==="bajo"&&idx===7)
      ?'<button type="button" class="vt-cta" data-virtual-tour="mantapoint"><span class="play">\u25b6</span><span>Mulai Virtual Tour Manta Point<small>Karang Makassar · asing 250rb SiOra · kuota 27-31 Dec 0</small></span></button>'
    :(id==="bajo"&&idx===2)
      ?'<button type="button" class="vt-cta" data-virtual-tour="rinca"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pulau Rinca<small>Loh Buaya 07-11/13-17 WITA · asing 250rb · Rinca saja 21-24 Dec</small></span></button>'
    :(id==="bajo"&&idx===1)
      ?'<button type="button" class="vt-cta" data-virtual-tour="pinkbeach"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pink Beach<small>Pantai Merah Komodo bukan Long Padar · asing 250rb · buka 25 Dec</small></span></button>'
    :(id==="bajo"&&idx<0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="padar"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pulau Padar<small>Sesi 05-08/08-11/15-18 WITA · asing 250rb · layar buka 25 Dec</small></span></button>'
    :(id==="bajo"&&idx===0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="komodo"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pulau Komodo<small>Asing 250rb WNI 50/75rb · SiOra wajib · layar buka 25 Dec malam larang</small></span></button>'
    :(id==="palembang"&&idx===5)
      ?'<button type="button" class="vt-cta" data-virtual-tour="dempo"><span class="play">\u25b6</span><span>Mulai Virtual Tour Gunung Dempo<small>Level II eksklusi kawah 1km · gerbang 5/2rb Perda · kawasan ramai</small></span></button>'
    :(id==="palembang"&&idx===4)
      ?'<button type="button" class="vt-cta" data-virtual-tour="jakabaring"><span class="play">\u25b6</span><span>Mulai Virtual Tour Jakabaring Sport City<small>Buka ramai Nataru · jam 06/05–21.00 · gerbang 2rb kendaraan pisah</small></span></button>'
    :(id==="palembang"&&idx===3)
      ?'<button type="button" class="vt-cta" data-virtual-tour="museumsmb"><span class="play">\u25b6</span><span>Mulai Virtual Tour Museum SMB II<small>Selasa–Kamis 09.00–14.30 aman · Senin tutup · tiket 5/2/20rb</small></span></button>'
    :(id==="palembang"&&idx===2)
      ?'<button type="button" class="vt-cta" data-virtual-tour="masjidagungpalembang"><span class="play">\u25b6</span><span>Mulai Virtual Tour Masjid Agung Palembang<small>Masjid aktif gratis · 24 jam ibadah · Jumat hindari wisata</small></span></button>'
    :(id==="palembang"&&idx===1)
      ?'<button type="button" class="vt-cta" data-virtual-tour="kemaro"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pulau Kemaro<small>Masuk gratis perahu bayar · aman 09.00–15.30 · 360 Aerial kerja</small></span></button>'
    :(id==="palembang"&&idx===0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="kutobesak"><span class="play">\u25b6</span><span>Mulai Virtual Tour Benteng Kuto Besak<small>Plaza mungkin gratis parsial · interior militer · 360 resmi dibajak judi</small></span></button>'
    :(id==="palembang"&&idx<0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="ampera"><span class="play">\u25b6</span><span>Mulai Virtual Tour Jembatan Ampera<small>Gratis Rp0 24 jam · NYE kendaraan tutup 22.30 · 360 resmi dibajak judi</small></span></button>'
    :(id==="padang"&&idx===6)
      ?'<button type="button" class="vt-cta" data-virtual-tour="sitinurbaya"><span class="play">\u25b6</span><span>Mulai Virtual Tour Jembatan Siti Nurbaya<small>Gratis Rp0 24 jam · terbaik 16.30–21.00 · 360 privat bukan resmi</small></span></button>'
    :(id==="padang"&&idx===7)
      ?'<button type="button" class="vt-cta" data-virtual-tour="airmanis"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pantai Air Manis<small>Batu Malin Kundang · 08.00–17.00 · budget 10–15rb · cuaca Waspada–Siaga</small></span></button>'
    :(id==="padang"&&idx===10)
      ?'<button type="button" class="vt-cta" data-virtual-tour="pagaruyung"><span class="play">\u25b6</span><span>Mulai Virtual Tour Istano Basa Pagaruyung<small>11 gonjong · aman 08.00–16.00 · budget 21/11/31rb · 360 resmi belum terbit</small></span></button>'
    :(id==="padang"&&idx===8)
      ?'<button type="button" class="vt-cta" data-virtual-tour="singgalang"><span class="play">\u25b6</span><span>Mulai Virtual Tour Gunung Singgalang (Virtual Saja)<small>TWA tutup tak tentu · tanpa tiket sah Dec 2026 · video cap Telaga Dewi 26:13</small></span></button>'
    :(id==="padang"&&idx===9)
      ?'<button type="button" class="vt-cta" data-virtual-tour="marapi"><span class="play">\u25b6</span><span>Mulai Virtual Tour Gunung Marapi (Virtual Saja)<small>Level II tutup 3 km Verbeek · jangan beli tiket daki · 360 drone Apr 2025 tak resmi</small></span></button>'
    :(id==="padang"&&idx===5)
      ?'<button type="button" class="vt-cta" data-virtual-tour="mentawai"><span class="play">\u25b6</span><span>Mulai Virtual Tour Kepulauan Mentawai<small>Feri Nataru jalan jadwal konflik · Fast WhatsApp konfirmasi · selancar asing 2jt/15 hari</small></span></button>'
    :(id==="padang"&&idx===4)
      ?'<button type="button" class="vt-cta" data-virtual-tour="singkarak"><span class="play">\u25b6</span><span>Mulai Virtual Tour Danau Singkarak<small>Dermaga libur 10/5rb tepi gratis parkir · buka Dec pos Nataru · siaga bencana cek jalan</small></span></button>'
    :(id==="padang"&&idx===3)
      ?'<button type="button" class="vt-cta" data-virtual-tour="maninjau"><span class="play">\u25b6</span><span>Mulai Virtual Tour Danau Maninjau & Kelok 44<small>Tepi gratis · Puncak Lawang 20/25rb anggaran 25–35 · Kelok separuh jalan longsor cek</small></span></button>'
    :(id==="padang"&&idx===2)
      ?'<button type="button" class="vt-cta" data-virtual-tour="harau"><span class="play">\u25b6</span><span>Mulai Virtual Tour Lembah Harau<small>Kawasan ±5–10rb Sarasah 10rb · objek 08–17 · banjir Dec aman belum resmi</small></span></button>'
    :(id==="padang"&&idx===1)
      ?'<button type="button" class="vt-cta" data-virtual-tour="sianok"><span class="play">\u25b6</span><span>Mulai Virtual Tour Ngarai Sianok & Lobang Jepang<small>Dewasa 20rb anak 15rb asing 25rb · jam konflik rencana 08–17 · Barasok gratis situs beda</small></span></button>'
    :(id==="padang"&&idx===0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="masjidrayasumbar"><span class="play">\u25b6</span><span>Mulai Virtual Tour Masjid Raya Sumatera Barat<small>Gratis 04–21 · wanita penutup kepala lengan panjang · menara operasi belum verifikasi</small></span></button>'
    :(id==="padang"&&idx<0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="jamgadang"><span class="play">\u25b6</span><span>Mulai Virtual Tour Jam Gadang Bukittinggi<small>Plaza gratis 24 jam · interior izin tertulis 2016 · NYE kendaraan rencana tutup 18.00</small></span></button>'
    :(id==="medan"&&idx===12)
      ?'<button type="button" class="vt-cta" data-virtual-tour="samosir"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pulau Samosir<small>Tanpa tiket pulau · feri 21 Dec–3 Jan diperpanjang · museum tanggal merah ragu</small></span></button>'
    :(id==="medan"&&idx===11)
      ?'<button type="button" class="vt-cta" data-virtual-tour="sipisopiso"><span class="play">\u25b6</span><span>Mulai Virtual Tour Air Terjun Sipiso-piso<small>08–17 rencana · dewasa ±10rb · tangga licin pagar rusak Nov 2026</small></span></button>'
    :(id==="medan"&&idx===10)
      ?'<button type="button" class="vt-cta" data-virtual-tour="lingga"><span class="play">\u25b6</span><span>Mulai Virtual Tour Desa Lingga Karo<small>Desa 07–18 museum Sen–Jum · tunai 10–20rb · izin rumah warga</small></span></button>'
    :(id==="medan"&&idx===9)
      ?'<button type="button" class="vt-cta" data-virtual-tour="lumbini"><span class="play">\u25b6</span><span>Mulai Virtual Tour Taman Alam Lumbini Berastagi<small>09–17 gratis donasi · pagoda emas Shwedagon · konfirmasi hari agama</small></span></button>'
    :(id==="medan"&&idx===8)
      ?'<button type="button" class="vt-cta" data-virtual-tour="sinabung"><span class="play">\u25b6</span><span>Mulai Virtual Tour Gunung Sinabung (Virtual Saja)<small>Level II kini · summit Lau Kawar tutup · eksklusi 3–6 km</small></span></button>'
    :(id==="medan"&&idx===7)
      ?'<button type="button" class="vt-cta" data-virtual-tour="sibayak"><span class="play">\u25b6</span><span>Mulai Virtual Tour Gunung Sibayak Berastagi<small>Buka lagi 23 Nov · tiket ±15rb konflik · cek gerbang hari H</small></span></button>'
    :(id==="medan"&&idx===6)
      ?'<button type="button" class="vt-cta" data-virtual-tour="berastagi"><span class="play">\u25b6</span><span>Mulai Virtual Tour Berastagi Pasar Buah<small>08–21 gratis masuk · pagi siang lapak penuh · buah delman bayar</small></span></button>'
    :(id==="medan"&&idx===5)
      ?'<button type="button" class="vt-cta" data-virtual-tour="bukitlawang"><span class="play">\u25b6</span><span>Mulai Virtual Tour Bukit Lawang Leuser<small>Trek 26–31 Dec dijual · HPI €120/2 hari · Kedah tutup pisah</small></span></button>'
    :(id==="medan"&&idx===4)
      ?'<button type="button" class="vt-cta" data-virtual-tour="belawan"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pelabuhan Belawan (Terbatas)<small>Area terbatas ISPS · kargo 24/7 · masuk tiket Pelni/institusi</small></span></button>'
    :(id==="medan"&&idx===3)
      ?'<button type="button" class="vt-cta" data-virtual-tour="mariamman"><span class="play">\u25b6</span><span>Mulai Virtual Tour Sri Mariamman Medan<small>Gratis donasi · 06–12 & 16–20 tutup siang · tanpa foto shrine</small></span></button>'
    :(id==="medan"&&idx===2)
      ?'<button type="button" class="vt-cta" data-virtual-tour="tjongafie"><span class="play">\u25b6</span><span>Mulai Virtual Tour Tjong A Fie Mansion Kesawan<small>09–17 terakhir 16.30 · Rp35rb pemandu termasuk · tutup Imlek saja</small></span></button>'
    :(id==="medan"&&idx===1)
      ?'<button type="button" class="vt-cta" data-virtual-tour="almashun"><span class="play">\u25b6</span><span>Mulai Virtual Tour Masjid Raya Al-Mashun Medan<small>Aktif gratis infak · wisata 09–11 luar sholat · Istana tutup pisah</small></span></button>'
    :(id==="medan"&&idx===0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="maimun"><span class="play">\u25b6</span><span>Mulai Virtual Tour Istana Maimun Medan (Tutup)<small>Tutup revitalisasi · virtual saja · buka lagi belum pasti</small></span></button>'
    :(id==="medan"&&idx<0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="toba"><span class="play">\u25b6</span><span>Mulai Virtual Tour Danau Toba<small>Feri Dec diperpanjang · diskon ASDP · museum tanggal merah risiko</small></span></button>'
    :(id==="manado"&&idx===15)
      ?'<button type="button" class="vt-cta" data-virtual-tour="bukitkasih"><span class="play">\u25b6</span><span>Mulai Virtual Tour Bukit Kasih Kanonang<small>Rp5rb + parkir · rencana 08–17 · tangga hati-hati</small></span></button>'
    :(id==="manado"&&idx===14)
      ?'<button type="button" class="vt-cta" data-virtual-tour="tondano"><span class="play">\u25b6</span><span>Mulai Virtual Tour Danau Tondano<small>Titik gratis 24 jam · venue bayar terpisah · siang hari</small></span></button>'
    :(id==="manado"&&idx===11)
      ?'<button type="button" class="vt-cta" data-virtual-tour="ekayana"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pagoda Ekayana Tomohon<small>Ibadah aktif · siang hari · donasi/Rp10rb</small></span></button>'
    :(id==="manado"&&idx===12)
      ?'<button type="button" class="vt-cta" data-virtual-tour="woloan"><span class="play">\u25b6</span><span>Mulai Virtual Tour Desa Woloan Tomohon<small>Desa kerja rumah panggung · jalan tanpa tiket · siang hari kerja</small></span></button>'
    :(id==="manado"&&idx===13)
      ?'<button type="button" class="vt-cta" data-virtual-tour="linow"><span class="play">\u25b6</span><span>Mulai Virtual Tour Danau Linow<small>Rp40rb + parkir · buka 11.00 · jangan berenang</small></span></button>'
    :(id==="manado"&&idx===10)
      ?'<button type="button" class="vt-cta" data-virtual-tour="tomohon"><span class="play">\u25b6</span><span>Mulai Virtual Tour Kota Tomohon<small>Kota bunga · pasar 24 Dec buka · gunung tutup jauh saja</small></span></button>'
    :(id==="manado"&&idx===9)
      ?'<button type="button" class="vt-cta" data-virtual-tour="mahawu"><span class="play">\u25b6</span><span>Mulai Virtual Tour Gunung Mahawu<small>Level I tapi hiking tutup · virtual saja</small></span></button>'
    :(id==="manado"&&idx===8)
      ?'<button type="button" class="vt-cta" data-virtual-tour="lokon"><span class="play">\u25b6</span><span>Mulai Virtual Tour Gunung Lokon<small>Tutup hiking Level II · virtual saja</small></span></button>'
    :(id==="manado"&&idx===7)
      ?'<button type="button" class="vt-cta" data-virtual-tour="klabat"><span class="play">\u25b6</span><span>Mulai Virtual Tour Gunung Klabat<small>Konfirmasi pasca api · Dec licin pemandu</small></span></button>'
    :(id==="manado"&&idx===6)
      ?'<button type="button" class="vt-cta" data-virtual-tour="banhinkiong"><span class="play">\u25b6</span><span>Mulai Virtual Tour Klenteng Ban Hin Kiong<small>06.00-18.00 gratis · sopan tanya foto</small></span></button>'
    :(id==="manado"&&idx===5)
      ?'<button type="button" class="vt-cta" data-virtual-tour="yesusmemberkati"><span class="play">\u25b6</span><span>Mulai Virtual Tour Patung Yesus Memberkati<small>Listing 24 jam gratis · gerbang estate bisa batasi</small></span></button>'
    :(id==="manado"&&idx===4)
      ?'<button type="button" class="vt-cta" data-virtual-tour="manadocity"><span class="play">\u25b6</span><span>Mulai Virtual Tour Kota Manado & Boulevard<small>Publik gratis · market selesai 22 Dec · parkir resmi</small></span></button>'
    :(id==="manado"&&idx===3)
      ?'<button type="button" class="vt-cta" data-virtual-tour="nain"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pulau Nain Manado<small>Pasir timbul ikut surut · open trip · Des konfirmasi</small></span></button>'
    :(id==="manado"&&idx===2)
      ?'<button type="button" class="vt-cta" data-virtual-tour="mantehage"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pulau Mantehage Manado<small>Perahu 90 menit charter pagi · mangrove · cuaca cek</small></span></button>'
    :(id==="manado"&&idx===1)
      ?'<button type="button" class="vt-cta" data-virtual-tour="siladen"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pulau Siladen Manado<small>Feri Calaca 14.00 siang saja · gelombang Natal cek</small></span></button>'
    :(id==="manado"&&idx===0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="manadotua"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pulau Manado Tua (Summit Tutup)<small>Summit tutup preventif · pulau tidak terbakar · tunggu BTN</small></span></button>'
    :(id==="manado"&&idx<0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="bunaken"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pulau Bunaken Manado<small>Loket TN 07.30-17.00 · gelombang Natal cek BMKG</small></span></button>'
    :(id==="makassar"&&idx===6)
      ?'<button type="button" class="vt-cta" data-virtual-tour="transstudio"><span class="play">\u25b6</span><span>Mulai Virtual Tour Trans Studio Mall + Snow World<small>Theme park tutup 2019 · Snow masuk terakhir 17.00 WITA</small></span></button>'
    :(id==="makassar"&&idx===5)
      ?'<button type="button" class="vt-cta" data-virtual-tour="samalona"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pulau Samalona Makassar<small>Charter Rp300-500rb · gelombang BMKG cek dulu · jaket selalu</small></span></button>'
    :(id==="makassar"&&idx===4)
      ?'<button type="button" class="vt-cta" data-virtual-tour="masjid99"><span class="play">\u25b6</span><span>Mulai Virtual Tour Masjid 99 Kubah Makassar<small>Aktif CPI · masuk gratis dominan · sunset 16.30-18.30</small></span></button>'
    :(id==="makassar"&&idx===3)
      ?'<button type="button" class="vt-cta" data-virtual-tour="tongkonan"><span class="play">\u25b6</span><span>Mulai Virtual Tour Tana Toraja Ke\'te Kesu<small>Tiket konflik tunai · siang sebelum 16.00 · jangan sentuh makam</small></span></button>'
    :(id==="makassar"&&idx===2)
      ?'<button type="button" class="vt-cta" data-virtual-tour="bantimurung"><span class="play">\u25b6</span><span>Mulai Virtual Tour Bantimurung Maros<small>Terbatas sejak 23 Des 2026 · tiket Rp35-40rb · cek debit hari sama</small></span></button>'
    :(id==="makassar"&&idx===1)
      ?'<button type="button" class="vt-cta" data-virtual-tour="rammang"><span class="play">\u25b6</span><span>Mulai Virtual Tour Rammang-Rammang Maros<small>Perahu Rp200-300rb · tiba 07.30-09.00 · waspada hujan Desember</small></span></button>'
    :(id==="makassar"&&idx===0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="fortrotterdam"><span class="play">\u25b6</span><span>Mulai Virtual Tour Benteng Rotterdam<small>TUTUP revitalisasi sejak 5 Nov 2026 · virtual saja · tanpa tanggal buka</small></span></button>'
    :(id==="makassar"&&idx<0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="losari"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pantai Losari Makassar<small>Gratis 24 jam · sunset 16.30-18.30 · pisang epe · bukan berenang</small></span></button>'
    :(id==="lombok"&&idx<0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="rinjani"><span class="play">\u25b6</span><span>Mulai Virtual Tour Gunung Rinjani<small>Torean tutup closure Jan-Mar 2027 ticket quota eRinjani no swim</small></span></button>'
    :(id==="karimunjawa"&&idx===7)
      ?'<button type="button" class="vt-cta" data-virtual-tour="dewadaru"><span class="play">\u25b6</span><span>Mulai Virtual Tour Bandara Dewadaru<small>Susi Air Mon/Fri/Sun JOG bukan YIA fare live runway konflik</small></span></button>'
    :(id==="karimunjawa"&&idx===6)
      ?'<button type="button" class="vt-cta" data-virtual-tour="kemujan"><span class="play">\u25b6</span><span>Mulai Virtual Tour Kemujan & Hutan Mangrove<small>TUTUP sejak 19 Dec 2025 virtual only tanya Balai reopening</small></span></button>'
    :(id==="karimunjawa"&&idx===5)
      ?'<button type="button" class="vt-cta" data-virtual-tour="cemarakecil"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pulau Cemara Kecil & Gosong Cemara<small>Sand ring shade only gosong tide TN boat guide buffer</small></span></button>'
    :(id==="karimunjawa"&&idx===4)
      ?'<button type="button" class="vt-cta" data-virtual-tour="cemarabesar"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pulau Cemara Besar<small>BBQ lunch gosong wade TN entry boat pisah monsoon buffer</small></span></button>'
    :(id==="karimunjawa"&&idx===3)
      ?'<button type="button" class="vt-cta" data-virtual-tour="menjangankecil"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pulau Menjangan Kecil<small>Snorkel coral 1-5m entry 30rb TN pisah pen tanya monsoon buffer</small></span></button>'
    :(id==="karimunjawa"&&idx===2)
      ?'<button type="button" class="vt-cta" data-virtual-tour="tanjunggelam"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pantai Tanjung Gelam<small>Sunset barat gate 20rb TN 30rb kelapa miring tak guarantee watersport konflik torch pulang</small></span></button>'
    :(id==="karimunjawa"&&idx===1)
      ?'<button type="button" class="vt-cta" data-virtual-tour="bukitlove"><span class="play">\u25b6</span><span>Mulai Virtual Tour Bukit Love & Joko Tuo<small>Love open 06-22 tiket 20rb listing 15rb sunset Joko bar entry 20rb props uncertain</small></span></button>'
    :(id==="karimunjawa"&&idx===0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="karimunkota"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pulau Karimunjawa & Kota Pelabuhan<small>Dermaga Baru alun seafood tiga harbour mangrove tutup monsoon buffer TN 20-30rb</small></span></button>'
    :(id==="karimunjawa"&&idx<0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="hiu"><span class="play">\u25b6</span><span>Mulai Virtual Tour Penangkaran Hiu Menjangan Besar<small>Boardwalk 10 hiu tiket 40rb TN 30rb tiga spot konfirmasi etika permit belum verifikasi</small></span></button>'
    :(id==="bali"&&item.name==="Nusa Penida")
      ?'<button type="button" class="vt-cta" data-virtual-tour="penida"><span class="play">\u25b6</span><span>Mulai Virtual Tour Nusa Penida<small>Barat timur pisah boat retribusi OGOD no swim lift tak pernah jalan Diamond 60rb levy 150rb</small></span></button>'
    :(id==="bali"&&item.name==="Menjangan & Gilimanuk")
      ?'<button type="button" class="vt-cta" data-virtual-tour="menjangan"><span class="play">\u25b6</span><span>Mulai Virtual Tour Menjangan & Gilimanuk<small>Labuan charter WNA 200rb resmi snorkel tanpa levy boat guide konflik Pos 1 Wall Gilimanuk feri pisah levy 150rb</small></span></button>'
    :(id==="bali"&&item.name==="Sekumpul")
      ?'<button type="button" class="vt-cta" data-virtual-tour="sekumpul"><span class="play">\u25b6</span><span>Mulai Virtual Tour Sekumpul<small>Ticket Center saja View 20rb Medium 150rb Long 250rb guide wajib scam abaikan hujan coklat balik levy 150rb</small></span></button>'
    :(id==="bali"&&item.name==="Jatiluwih")
      ?'<button type="button" class="vt-cta" data-virtual-tour="jatiluwih"><span class="play">\u25b6</span><span>Mulai Virtual Tour Jatiluwih<small>Centre Point tiket 75rb lima jalur UNESCO subak pura guide Desember panen levy 150rb galeri 404</small></span></button>'
    :(id==="bali"&&item.name==="Lovina")
      ?'<button type="button" class="vt-cta" data-virtual-tour="lovina"><span class="play">\u25b6</span><span>Mulai Virtual Tour Lovina<small>Kalibukbuk patung jukung fajar etika 50 m jangan kejar Banjar 45rb Brahmavihara donasi levy 150rb</small></span></button>'
    :(id==="bali"&&item.name==="Amed")
      ?'<button type="button" class="vt-cta" data-virtual-tour="amed"><span class="play">\u25b6</span><span>Mulai Virtual Tour Amed<small>Strip Jemeluk Lipah Japanese Banyuning bukan Lipah alat 100rb boat jukung Tulamben terpisah snorkel pasang levy 150rb</small></span></button>'
    :(id==="bali"&&item.name==="Lempuyang")
      ?'<button type="button" class="vt-cta" data-virtual-tour="lempuyang"><span class="play">\u25b6</span><span>Mulai Virtual Tour Lempuyang<small>Terminal asing 100rb shuttle 50rb antre nomor cermin bukan danau gerbang Agung tujuh pura summit pujawali Agung Level I levy 150rb</small></span></button>'
    :(id==="bali"&&item.name==="Kintamani & Batur")
      ?'<button type="button" class="vt-cta" data-virtual-tour="kintamani"><span class="play">\u25b6</span><span>Mulai Virtual Tour Kintamani & Batur<small>Penelokan turun Toya Bungkah guide wajib BKSDA 100rb retribusi 50rb trek rim jeep bukan summit Level I recheck hot spring 200rb</small></span></button>'
    :(id==="bali"&&item.name==="Besakih")
      ?'<button type="button" class="vt-cta" data-virtual-tour="besakih"><span class="play">\u25b6</span><span>Mulai Virtual Tour Besakih<small>Manik Mas asing 150rb domestik 80rb guide sarong shuttle sekali 07-18 eksterior Penataran 26 pura Agung Level I levy terpisah</small></span></button>'
    :(id==="bali"&&item.name==="Tirta Empul")
      ?'<button type="button" class="vt-cta" data-virtual-tour="tirtaempul"><span class="play">\u25b6</span><span>Mulai Virtual Tour Tirta Empul<small>Asing 75rb tiba 07.30-08.00 sarong doa canang kolam kiri-kanan lewati funerary attendant cuntaka jeroan izin levy 150rb Gangga bukan Empul</small></span></button>'
    :(id==="bali"&&item.name==="Tegalalang")
      ?'<button type="button" class="vt-cta" data-virtual-tour="tegalalang"><span class="play">\u25b6</span><span>Mulai Virtual Tour Tegalalang<small>Rim barat satu pintu 15-50rb konflik donasi 10-20rb bawa 100rb turun sungai pematang BUKAN UNESCO swing longsor cek levy 150rb</small></span></button>'
    :(id==="bali"&&item.name==="Ubud Monkey Forest")
      ?'<button type="button" class="vt-cta" data-virtual-tour="monkeyforest"><span class="play">\u25b6</span><span>Mulai Virtual Tour Ubud Monkey Forest<small>Lobby 09-18 asing 130rb KTP konfirmasi 28 Des tutup awal Central Dragon Beji Prajapati Dalem eksterior saja jangan sentuh beri makan levy 150rb</small></span></button>'
    :(id==="bali"&&item.name==="Denpasar & Bajra Sandhi")
      ?'<button type="button" class="vt-cta" data-virtual-tour="bajrasandhi"><span class="play">\u25b6</span><span>Mulai Virtual Tour Denpasar & Bajra Sandhi<small>Dua klaster kendaraan: Pasar Badung Kumbasari Puputan Museum tutup belum pasti, Renon Bajra 100rb/30rb 33 diorama Tapak Dara gratis pasar levy 150rb</small></span></button>'
    :(id==="bali"&&item.name==="Sanur")
      ?'<button type="button" class="vt-cta" data-virtual-tour="sanur"><span class="play">\u25b6</span><span>Mulai Virtual Tour Sanur<small>Matahari Terbit boat Penida 200rb+25rb Le Mayeur pagi Segara Sindhu ICON 10-22 Karang Mertasari gratis renang pasang sunrise rob cek 360 rusak</small></span></button>'
    :(id==="bali"&&item.name==="Nusa Dua")
      ?'<button type="button" class="vt-cta" data-virtual-tour="nusadua"><span class="play">\u25b6</span><span>Mulai Virtual Tour Nusa Dua<small>Gerbang ITDC gratis Collection Museum Mengiat promenade Peninsula Water Blow no swim status cek tiba 16.00, Geger kaki terpisah Sawangan pasang, shuttle 09.00-21.00 rob 26-27 Des levy 150rb</small></span></button>'
    :(id==="bali"&&item.name==="Kuta")
      ?'<button type="button" class="vt-cta" data-virtual-tour="kuta"><span class="play">\u25b6</span><span>Mulai Virtual Tour Kuta<small>Tuban-Baruna-Beachwalk-Poppies-Legian Ground Zero, gratis 24 jam parkir 2/4rb lot beda, Beachwalk 10-22/23 resmi, surf pemula harga bervariasi, renang bendera rip sampah erosi cek, levy 150rb, 360 Kuta tak terverifikasi</small></span></button>'
    :(id==="bali"&&item.name==="Jimbaran")
      ?'<button type="button" class="vt-cta" data-virtual-tour="jimbaran"><span class="play">\u25b6</span><span>Mulai Virtual Tour Jimbaran<small>Teluk 4 km Kelan-pasar Kedonganan-kafe desa-tengah-Muaya-Sundara, gratis parkir kecil, seafood pasar-bakar 115-220rb berdua indikatif sepakati total, sunset 18.38 duduk 17.30, renang bendera rob sampah cek, levy 150rb</small></span></button>'
    :(id==="bali"&&item.name==="Pantai Pandawa")
      ?'<button type="button" class="vt-cta" data-virtual-tour="pandawa"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pantai Pandawa<small>Kutuh tarif asing 25rb WNI 15rb, jalan tebing Kunti sampai Sahadeva, barat bendera penjaga Kecak akhir pekan mercusuar Roosterfish timur Oka Timbis Tanah Barak shuttle, jam 07.00-18.00 konflik, levy terpisah</small></span></button>'
    :(id==="bali"&&item.name==="Pantai Melasti")
      ?'<button type="button" class="vt-cta" data-virtual-tour="melasti"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pantai Melasti<small>Ungasan gerbang domestik 10rb asing 15rb rentang, Twin Hills-Kori Agung-pantai publik bendera-titik terselatan, club barat Minoo-TT-White Rock, Kecak 18.00, sunset balik tanjung, teleport Surga/Karma/Sundays/Klive akses sendiri, jam tak resmi, levy 150rb</small></span></button>'
    :(id==="bali"&&item.name==="GWK")
      ?'<button type="button" class="vt-cta" data-virtual-tour="gwk"><span class="play">\u25b6</span><span>Mulai Virtual Tour GWK<small>Patung 120,9/121 m tiket satu harga Reguler 150rb Ultimate 400rb, Bhagawan-Kura-Kura-70 tangga-Wisnu-Garuda-Lotus-Iconic-Festival-dasar-museum lt9/23-Titian, Kecak lawan BarAong 18.00 pilih satu, jam 09.00-21.00 cek resmi, levy terpisah, 360 resmi tidak ada</small></span></button>'
    :(id==="bali"&&item.name==="Uluwatu")
      ?'<button type="button" class="vt-cta" data-virtual-tour="uluwatu"><span class="play">\u25b6</span><span>Mulai Virtual Tour Uluwatu<small>Tebing 70 m tiket asing 60rb domestik 40rb FAQ 50rb jebakan, sarong gratis Alas Kekeran, jalur utara-selatan eksterior pura dalam tertutup, monyet jangan beri makan/kejar, Kecak 18.00 amfiteater 1.200 terpisah 150rb, jam 07.00-19.00, levy 150rb, 360 resmi tidak ada</small></span></button>'
    :(id==="bali"&&item.name==="Tanah Lot")
      ?'<button type="button" class="vt-cta" data-virtual-tour="tanahlot"><span class="play">\u25b6</span><span>Mulai Virtual Tour Tanah Lot<small>Tiket resmi Des 2026 domestik 30rb asing 75rb kenaikan ditunda, gerbang-Pasar Seni-Penataran, cabang surut dasar batu-mata air-ular suci tanpa interior, Penyawang-Jero Kandang-Enjung Galuh-Batu Bolong-Batu Mejan, sunset lawan Kecak De Jukung, jam buka berselisih, levy 150rb terpisah, 360 provinsi bukan DTW</small></span></button>'
    :(id==="bali"&&item.name==="Ulun Danu Beratan")
      ?'<button type="button" class="vt-cta" data-virtual-tour="ulundanu"><span class="play">\u25b6</span><span>Mulai Virtual Tour Ulun Danu Beratan<small>Bedugul 1.200 mdpl tiket Jul 2026 domestik 50rb asing 100rb, Prajapati-stupa-taman koi, candi bentar garis berhenti, Penataran-Dalem Purwa-Taman Beji eksterior, meru 11+3 pulau dilihat saja dedikasi berselisih, dermaga dalam speedboat 200rb, jam berselisih, levy 150rb terpisah, 360 resmi tidak ada</small></span></button>'
      :(id==="cirebonvac"&&item.name==="Gunung Ciremai")
      ?'<button type="button" class="vt-cta" data-virtual-tour="ciremai"><span class="play">\u25b6</span><span>Mulai Virtual Tour Gunung Ciremai<small>Dibuka lagi 1 Des 2026 lima jalur, booking ketat min 4 tenggat berselisih, all-in Apuy 110/120rb, jalur Apuy 6 pos ke Puncak Sunan Cirebon 3.078 mdpl bibir saja jangan turun kawah, air terbatas, kuota Palutungan 450/hari, 360 resmi tidak ditemukan</small></span></button>'
      :(id==="cirebonvac"&&idx===5)
      ?'<button type="button" class="vt-cta" data-virtual-tour="kejawanan"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pantai Kejawanan Cirebon<small>Wisata Bahari Kejawanan di PPN Pegambiran tiket Rp5.500 plus portal parkir terpisah simpan karcis jam tiap hari 06.00-18.00 weekend 05.30-18.30: huruf WBK, kuliner halal verifikasi, playground mushola, gazebo tanggul sunset Ciremai, jembatan kayu, ayunan laut pasang surut, terapi lumpur bukan obat, perahu nelayan, mangrove barat Dermaga Rindu, pemecah ombak terbatas, Nataru 10 ribu per hari, 360 resmi tidak ada</small></span></button>'
        :(id==="cirebonvac"&&idx===7)
      ?'<button type="button" class="vt-cta" data-virtual-tour="cicerem"><span class="play">\u25b6</span><span>Mulai Virtual Tour Telaga Biru Cicerem Kuningan<small>Kaduela Pasawahan kaki Ciremai BUMDes Arya Kamuning tiket Rp15rb 07.00-17.00 rombongan diskon parkir Rp3-25rb: dermaga koi jangan berenang, ayunan sarang Rp10rb, love jembatan gazebo air Rp5rb, meja batu patilasan, perahu Rp10rb, kayak bening Rp100rb, gazebo Rp50rb, Pendopo Kidama, food court mushola, jeep pinus Rp450-550rb, 360 resmi tidak ada</small></span></button>'
    :(id==="cirebonvac"&&idx===8)
      ?'<button type="button" class="vt-cta" data-virtual-tour="talagaremis"><span class="play">\u25b6</span><span>Mulai Virtual Tour Talaga Remis Kuningan<small>Kaduela Pasawahan kaki Ciremai Perumda Aneka Usaha tiket sering Rp20rb jam Maps 09.00-16.00 lawan artikel berselisih parkir Rp3-5rb jalan hotmix 2026: jembatan ikon, gazebo piknik warung, ayunan-sepeda bebek-flying fox verifikasi operasi, sepi eceng kurang terawat jujur, jalur hutan licin, legenda Selingsingan, Cicerem-Nilem tiket terpisah, 360 resmi tidak ada</small></span></button>'
    :(id==="cirebonvac"&&idx===9)
      ?'<button type="button" class="vt-cta" data-virtual-tour="linggarjati"><span class="play">\u25b6</span><span>Mulai Virtual Tour Gedung Perundingan Linggarjati Kuningan<small>Cilimus kaki Ciremai tiket Rp10rb dewasa Rp5rb anak jam berselisih Senin konfirmasi: relief Sjahrir-Killearn-van Mook, fasad putih Hotel Rustoord, ruang masuk 17 pasal, meja hijau papan nama jangan duduk, 7 kamar delegasi, sekretaris, Soekarno-Killearn, taman monumen lima pilar, kolam rusa verifikasi, revitalisasi 2026 rencana, 360 resmi belum terbit</small></span></button>'
    :(id==="cirebonvac"&&idx===10)
      ?'<button type="button" class="vt-cta" data-virtual-tour="cibulan"><span class="play">\u25b6</span><span>Mulai Virtual Tour Cibulan Kuningan<small>Maniskidul Jalaksana kaki Ciremai mata air dingin sejak 1939 bukan air panas tiket bertingkat Rp18-25rb jam 08.00-17.00 konfirmasi loket parkir Rp3-25rb: kolam ikan dewa kancra bodas jangan ditangkap, kolam dangkal keluarga, lima kolam kapasitas 6.000, waterpark terapi sepeda bebek, flying fox panahan verifikasi, Tujuh Sumur petilasan Siliwangi hormat, Cirancana legenda kepiting emas, Taman Narayana Situ Situs Batu Gajah baru, 360 resmi tidak ada</small></span></button>'
    :(id==="cirebonvac"&&idx===11)
      ?'<button type="button" class="vt-cta" data-virtual-tour="curugputri"><span class="play">\u25b6</span><span>Mulai Virtual Tour Curug Putri Palutungan Kuningan<small>Buper Palutungan Cisantana Cigugur kaki Ciremai tiket terbaru Rp20-25rb daftar lama Rp15-17,5rb jam berselisih konfirmasi loket parkir Rp6-50rb: jalan pinus 200 m licin, camping Rp25rb glamping tanya harga, saung warung hammock, jembatan aliran, kolam bertingkat awasi anak, tirai putih sekitar 20 m lava Gegerhalang tinggi berselisih, legenda bidadari mitos, spot foto tebing ATV verifikasi, hujan lebat air bah, 360 resmi tidak ada</small></span></button>' 
    :(id==="cirebonvac"&&idx===12)
      ?'<button type="button" class="vt-cta" data-virtual-tour="tamkot"><span class="play">\u25b6</span><span>Mulai Virtual Tour Taman Kota Kuningan (Tamkot)<small>Jl. Veteran 36 seberang Masjid Syiarul Islam gratis nominal 24 jam parkir Rp2-5rb: KM-0 merah bukan titik asli, JPO warna-warni, air mancur relief, patung kuda Si Windu hitungan berselisih, CFD Ciremai, colosseum, jembatan merah, food court Puspa PKL dipersoalkan, gowes neon, delman Rp10-20rb panduan, revitalisasi 2022 biaya berselisih, 360 resmi tidak ada</small></span></button>'
    :(id==="cirebonvac"&&idx===13)
      ?'<button type="button" class="vt-cta" data-virtual-tour="wadukdarma"><span class="play">\u25b6</span><span>Mulai Virtual Tour Waduk Darma Kuningan<small>Desa Jagara Darma 12 km Kuningan latar Ciremai tiket Des 2026 dewasa Rp17.500-20rb anak Rp12.500-15rb situs resmi error konfirmasi: plaza boardwalk, pedestrian danau, gazebo, dermaga perahu Rp20rb, banana gladiator, playground foodcourt masjid, camping campervan luxury camp, sunset 16.30-18.00, keramba Nusa Munjul Goong, bendungan akses belum terkonfirmasi, Jagara Eco Park tiket terpisah Rp5rb, 360 resmi tidak ada</small></span></button>'
    :(id==="cirebonvac"&&idx===14)
      ?'<button type="button" class="vt-cta" data-virtual-tour="kertajati"><span class="play">\u25b6</span><span>Mulai Virtual Tour Bandara Kertajati Majalengka<small>BIJB KJT satu terminal T1 atap merak landasan 3.000 m: aula lantai 1 suvenir Trusmi, check-in lantai 2 lounge Roti O, gerbang apron haji wide-body, domestik stop 2025 Scoot Singapura jadwal tarif berselisih cek maskapai, sepi Des 2026 rumor alih kelola belum resmi, tur edukasi Rp32.500 formulir resmi, DAMRI Rp60.000 konfirmasi, 360 resmi tidak ada</small></span></button>'
    :(id==="cirebonvac"&&idx===15)
      ?'<button type="button" class="vt-cta" data-virtual-tour="jatiwangi"><span class="play">\u25b6</span><span>Mulai Virtual Tour Jatiwangi Genteng Majalengka<small>Kota Terakota: Square ex Pabrik Gula gerbang terakota Rampak terakhir 2024 berikut cek JaF, Jebor Hall Jl Makmur 71, Museum Tanah gratis sumber lama cek jam, galeri radio Apamart Forum 27-an, jebor kerja izin pemilik Palentong Morando rak jemur tungku hawu SNI 9360:2025, Gentengisasi 2,4 juta genteng 600 truk Nov 2026, 360 resmi tidak ada</small></span></button>'
    :(id==="cirebonvac"&&idx===16)
      ?'<button type="button" class="vt-cta" data-virtual-tour="alimam"><span class="play">\u25b6</span><span>Mulai Virtual Tour Masjid Al-Imam &amp; Alun-Alun Majalengka<small>Masjid barat kubah 4 menara renovasi 2018-2020, rumput sintetis lepas alas kaki, air mancur tengah tidak selalu menyala, sudut teduh bata pilar oranye, amfiteater rooftop terakota timur, perpustakaan toko tribune, huruf raksasa, foodcourt selatan, alun-alun gratis 24 jam parkir terpisah masjid jam cek DKM, asal wakaf tahun berselisih, 360 resmi tidak ada</small></span></button>'
    :(id==="cirebonvac"&&idx===17)
      ?'<button type="button" class="vt-cta" data-virtual-tour="panyaweuyan"><span class="play">\u25b6</span><span>Mulai Virtual Tour Terasering Panyaweuyan Majalengka<small>Argapura lereng Ciremai ladang bawang aktif tiket Rp5-12rb jam Maps Sen-Jum 07-17 akhir pekan 06-18: jalan sempit, warung musala, tangga warna-warni 300 m, dek Ciremai, puncak, Lawang Saketeng saung segitiga, musim hijau berselisih, 360 resmi tidak ada</small></span></button>'
    :(id==="cirebonvac"&&idx===18)
      ?'<button type="button" class="vt-cta" data-virtual-tour="curugibun"><span class="play">\u25b6</span><span>Mulai Virtual Tour Curug Ibun Pelangi Majalengka<small>Argapura lereng Ciremai Green Canyon Majalengka tiket dilaporkan Rp12rb rentang Rp10-15rb jam Maps 08-16 cek pengelola: parkir halaman warga, loket warung musala, 150 tangga warna-warni, Leuwi Kancah, jembatan gantung Cilongkrang, ngarai lava 20 m pelangi pagi kemarau tidak dijamin, 360 resmi tidak ada</small></span></button>'
    :(id==="cirebonvac"&&idx===19)
      ?'<button type="button" class="vt-cta" data-virtual-tour="situcipanten"><span class="play">\u25b6</span><span>Mulai Virtual Tour Situ Cipanten Majalengka<small>Gunung Kuning Sindang danau koi jernih 1,2 ha tiket dewasa Rp10rb anak Rp5rb jam resmi 07.30-17 cek loket QRIS ramah difabel: parkir bus, dek koi Jan 2026, berenang anak waterboom, ayunan, Jembatan Cinta, Titanic verifikasi, sepeda gantung, kayak transparan Rp250rb, dermaga bebek, camping cottage</small></span></button>'
    :(id==="cirebonvac"&&idx===20)
      ?'<button type="button" class="vt-cta" data-virtual-tour="talagamanggung"><span class="play">\u25b6</span><span>Mulai Virtual Tour Museum Talaga Manggung Majalengka<small>Talagawetan Kec. Talaga pusaka Kerajaan 1371-1819 renovasi terakota diresmikan lagi 3 Agu 2026 tiket donasi lawan Rp5rb cek yayasan: gerbang, batu Palungguhan, silsilah, Goong Renteng, keris zirah, kereta kencana, Bale Sawala, Nyiramkeun WBTb, Leuit Kemendeti, bukan GGM GOR kota</small></span></button>'
    :(id==="semarang"&&idx<0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="lawangsewu"><span class="play">\u25b6</span><span>Mulai Virtual Tour Lawang Sewu Semarang<small>Jl. Pemuda 160 bundaran Tugu Muda 18.232 m2 tiket reguler Rp20rb anak Rp10rb asing Rp30rb Immersive Rp15rb bundel Rp30rb jam berselisih Senin berisiko konfirmasi WA 0812-1516-8808: fasad Gedung A menara kembar, tangga agung kaca patri Schouten, koridor 429 lawan 928 lawan 342 pintu, museum Edmonson, halaman tengah, Gedung B ballroom lawan loteng, basement wajib pemandu APD kamera loker, Gedung C Alkmaar, perpustakaan, lokomotif fasad malam, 360 resmi belum ada</small></span></button>'
    :(id==="semarang"&&idx===0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="kotalama"><span class="play">\u25b6</span><span>Mulai Virtual Tour Kota Lama Semarang &amp; Gereja Blenduk<small>Little Netherland sekitar 31 ha gratis 24 jam: Stasiun Tawang 1868, Polder Tawang, Museum Kota Lama 3D imersif Lunpia tiket berselisih, Marba bata merah, Srigunting 1.020 m2, Blenduk 1753 kubah tembaga oktagon mimbar jati orgel Barok renovasi 2025 interior Sen Jum 09-16 Sab 09-12 donasi cek GPIB, Spiegel 1895, Klitikan, galeri 3D, Berok, Semawis akhir pekan, 360 resmi belum ada</small></span></button>'
    :(id==="semarang"&&idx===1)
      ?'<button type="button" class="vt-cta" data-virtual-tour="sampookong"><span class="play">\u25b6</span><span>Mulai Virtual Tour Sam Poo Kong Semarang<small>Jl. Simongan 129 kompleks 3,2 ha tiket umum mulai Rp15rb terusan Rp35rb harga-jam berselisih cek loket: gerbang utara, patung Cheng Ho 10,7 m, kostum Rp80rb Jum-Min, panggung barongsai, musala harmoni, Tho Tee Kong, Kyai Juru Mudi, Sam Poo Tay Djien, Gua Batu, relief, Kyai Jangkar, Pohon Rantai, Kyai Cundrik Bumi, torii Fushimi, suvenir, senja, gerbang selatan BRT, tur resmi Pemkot ada</small></span></button>'
    :(id==="semarang"&&idx===4)
      ?'<button type="button" class="vt-cta" data-virtual-tour="gedongsongo"><span class="play">\u25b6</span><span>Mulai Virtual Tour Candi Gedong Songo Bandungan<small>Lereng Ungaran 1.200-1.270 m sembilan candi lima kelompok Gedong I-V tiket Rp10rb hari biasa Rp15rb akhir pekan asing Rp75rb jam berselisih konfirmasi: loket dan kuda, Ayanaz tiket terpisah, Gedong I tertua, II serambi, III Siwa-Parwati-Nandi terawat terbaik, kawah belerang jangan mendekat, rendam air panas, IV reruntuhan, V puncak panorama gunung saat cerah, legenda candi kesepuluh, 360 resmi tidak ditemukan</small></span></button>'
    :(id==="semarang"&&idx===2)
      ?'<button type="button" class="vt-cta" data-virtual-tour="dusunsemilir"><span class="play">\u25b6</span><span>Mulai Virtual Tour Dusun Semilir Bawen<small>Bawen 14 ha tujuh kubah stupa tiket reguler Rp30/40rb combo Rp65/75rb terusan Rp120rb jam berselisih cek @dusunsemilir: Warisan Indonesia, Gunungan Resto, Jembatan Senggol, Alas Tirta Osil, Prosotan Pelangi min 120 cm, Sepoi-Sepoi, Jalan Kenangan, Alun Eropa gondola Wonderlight, Banyu Biru, Alas Angon, Kidz Paradise, Salju, Dino, Omah Suwung, Go Kart, Bale Agung, Villas, keluar bus barat</small></span></button>'
    :(id==="semarang"&&idx===3)
      ?'<button type="button" class="vt-cta" data-virtual-tour="saloka"><span class="play">\u25b6</span><span>Mulai Virtual Tour Saloka Theme Park Tuntang<small>12 ha 25 wahana 5 zona tiket terusan Rp120rb Sen-Jum Rp150rb Sab-Min/libur <90 cm gratis: Pesisir Cakrawala 33 m Kapal Jenju Jejogedan Baru Klinthing 18.00 Galileo, Balalantara Resi Waringin Angon Ingon Kumbang Layang Adu Nyali Ijo Royo-Royo, Kamayayi anak, Ararya Paku Bumi Lika-Liku Bengak-Bengok Senggal Senggol, Arung Jeram Gonjang Ganjing 360 m Daimami</small></span></button>'
    :(id==="semarang"&&idx===5)
      ?'<button type="button" class="vt-cta" data-virtual-tour="elingbening"><span class="play">\u25b6</span><span>Mulai Virtual Tour Eling Bening Ambarawa<small>Bukit 700 mdpl Bawen tiket Rp30rb hari biasa Rp35rb akhir pekan anak 5+ bayar pool +Rp20rb jam berselisih cek @eling_bening: gedung putih berpilar, garden restaurant, dek tulisan, bahtera naga putih, ayunan bunga, taman bougenville sayap malaikat, jembatan cinta Caping, infinity pool, playground, outbound, camping, dek senja Rawa Pening</small></span></button>'
    :(id==="semarang"&&idx===6)
      ?'<button type="button" class="vt-cta" data-virtual-tour="rawapening"><span class="play">\u25b6</span><span>Mulai Virtual Tour Danau Rawa Pening Ambarawa<small>2.670 ha multi-gerbang bukan satu tiket: Eling Bening Rp30/35rb, Sumurup Jembatan Biru, Tuntang perahu Korea Rp15rb, Radesa Eiffel bambu sabana musiman, New Bukit Cinta Rp15/20rb bundling Rp65/75rb 09.00-21.00 dek naga wahana darat-air, enceng gondok keramba, Kampoeng Rawa Rp2/3rb saung apung terusan Rp90/100rb, Bejalen Kampung Pelangi, Warung Apung dan kano, Gembok Cinta, heritage Ambarawa</small></span></button>'
    :(id==="semarang"&&idx===7)
      ?'<button type="button" class="vt-cta" data-virtual-tour="ambarawa"><span class="play">\u25b6</span><span>Mulai Virtual Tour Museum Kereta Api Ambarawa<small>Ex-Stasiun Willem I 1873 Jl. Stasiun No.1 buka 08.00-17.00 masuk Rp20rb anak Rp10rb asing Rp30rb: kanopi pulau 21,75 m, 26 uap katalog, B25 rel gigi status berselisih, B5112 Baru Klinthing, CC50 artikulasi, CC200 diesel, gerbong Sultan Madura, artefak Edmondson Morse, halte Cicayur, turntable menara air, kereta Tuntang Des 2026 CR Rp80/125rb VIP Rp150/250rb tiket terpisah, Bedono charter</small></span></button>'
    :(id==="semarang"&&idx===8)
      ?'<button type="button" class="vt-cta" data-virtual-tour="majt"><span class="play">\u25b6</span><span>Mulai Virtual Tour Masjid Agung Jawa Tengah Semarang<small>Jl. Gajah Raya masuk gratis masjid 24 jam: Al-Qanathir 25 pilar, plaza 6 payung terlipat hari biasa dibuka Jumat &amp; Id, ruang utama limas kubah 20 m batik, Mushaf Al-Akbar lokasi cek, Bedug Ijo, perpustakaan auditorium 2.000, Menara Al-Husna 99 m infaq resmi Rp10rb 08.15–20.45 jeda dua kali museum lt.2–3 restoran lt.18 tutup dek rukyatul hilal lt.19, pujasera Graha Agung miniatur Ka’bah, etika sopan sepatu dilepas jangan foto jamaah</small></span></button>'
    :(id==="solo"&&idx<0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="keratonsolo"><span class="play">\u25b6</span><span>Mulai Virtual Tour Keraton Solo<small>Sumbu Gladag-Alun-Alun Kidul tiket Rp35rb pelajar Rp25rb asing Rp60rb pemandu termasuk Jumat tutup: beringin Dewadaru-Jayadaru, Masjid Agung, Pasar Klewer, Pagelaran meriam Kyai Pancawura, Siti Hinggil, Kori Kamandungan Baluwarti, Sri Manganti, museum 13 ruang gamelan kereta Kyai Garuda Rojomolo, Kedhaton pasir hitam Sasana Sewaka, Sangga Buwana 30 m, masangin</small></span></button>'
    :(id==="solo"&&idx===0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="mangkunegaran"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pura Mangkunegaran Solo<small>Istana 1757 Jl Ronggowarsito 83 sesi terpandu 09.00-16.00 tiap 30 menit mulai Rp35rb* cek reservasi resmi: Pamedan Legiun, Pendhapa Ageng pareanom gamelan pusaka Hastabrata, Pringgitan wayang, Dalem Ageng museum petanen, Keputren privat luar saja, Pracima Tuin, Rekso Pustoko 1867</small></span></button>'
    :(id==="solo"&&idx===1)
      ?'<button type="button" class="vt-cta" data-virtual-tour="tjolomadoe"><span class="play">\u25b6</span><span>Mulai Virtual Tour De Tjolomadoe Karanganyar<small>Bekas Pabrik Gula Colomadu 1861 Jl Adi Sucipto No.1 tiket Rp40-50rb* Senin berselisih cek WA resmi: fasad ANNO 1928 cerobong 46 m, Stasiun Gilingan mesin Jerman, Karbonatasi museum instalasi, Penguapan deret ketel, Besali Cafe, Sarkara dan Tjolomadoe Hall konser, amphitheatre</small></span></button>'
    :(id==="solo"&&idx===2)
      ?'<button type="button" class="vt-cta" data-virtual-tour="zayed"><span class="play">\u25b6</span><span>Mulai Virtual Tour Masjid Raya Sheikh Zayed Solo<small>Jl A Yani 121 Gilingan masuk gratis 03.00-22.00 WIB ruang utama jendela salat: parkir halaman gratis, gerbang kawung, kolam refleksi, pelataran pohon Sala, serambi kawung, 4 menara 75 m tertutup kubah 65 m, ruang salat 32 kolom karpet batik, Mushaf Akbar, wudhu basement, iluminasi biru malam</small></span></button>'
    :(id==="solo"&&idx===9)
      ?'<button type="button" class="vt-cta" data-virtual-tour="pasargede"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pasar Gede Hardjonagoro Solo<small>Jl. Urip Sumoharjo masuk gratis Rp0 kuliner terbaik 07.00-10.00: Tugu Jam, gedung timur dawet Bu Dermi lenjongan tahok timlo Sastro los daging, seberang jalan gedung barat buah + lantai 2 dimsum-kopi, Kopi Podjok taman baru, Klenteng Tien Kok Sie, Kali Pepe lampion, arsitek Karsten 1930</small></span></button>'
    :(id==="solo"&&idx===10)
      ?'<button type="button" class="vt-cta" data-virtual-tour="laweyan"><span class="play">\u25b6</span><span>Mulai Virtual Tour Kampung Batik Laweyan Solo<small>Kampung hidup \u00b124 ha selatan Jl. Dr. Rajiman masuk gratis tanpa gerbang galeri 08.00-20.00 produksi s.d. 16.00: Titik Nol, TIC Sidoluhur 75 Peta Wisata 124 titik, gang tembok regol, workshop canting Rp30-100rb panduan tarif resmi tanya WA, 56 showroom, Gang Mural, Tiga Negeri, ndalem, Bunker Setono, Makam Dowo, Masjid 1546, Bandar Kabanaran, ledre</small></span></button>'
    :(id==="solo"&&idx===11)
      ?'<button type="button" class="vt-cta" data-virtual-tour="balekambangsolo"><span class="play">\u25b6</span><span>Mulai Virtual Tour Taman Balekambang Solo<small>Manahan taman warisan 1921 revitalisasi 2024 12,8 ha tiket Rp5.000 QRIS (2027 Rp10.000*) jam berubah cek resmi: masuk selatan, Bale Piniji, amphitheatre Ramayana, gedung 324 kursi, Partinah Bosch, skywalk 228 m, Kolam Partini dancing fountain, Bale Apung, parametrik, Bojana JIC, mina padi, rusa, salju musiman s.d. 3 Jan 2027</small></span></button>'
    :(id==="solo"&&idx===3)
      ?'<button type="button" class="vt-cta" data-virtual-tour="sukuh"><span class="play">\u25b6</span><span>Mulai Virtual Tour Candi Sukuh Karanganyar<small>Lereng Lawu ±36 km dari Solo, 3 teras punden berundak barat-timur, tiket-jam berselisih Rp15rb lokal/Rp50rb asing datang sebelum 15.00 cek loket: gapura paduraksa 1437, lingga-yoni ambang, gapura bentar 1456, Sudamala ruwatan, Garudeya kura-kura, piramida terpancung, puncak sesaji</small></span></button>'
    :(id==="solo"&&idx===4)
      ?'<button type="button" class="vt-cta" data-virtual-tour="cetho"><span class="play">\u25b6</span><span>Mulai Virtual Tour Candi Cetho Karanganyar<small>Lereng Lawu 1,5-2 jam dari Solo, punden berundak 190x30 m kain poleng wajib, tiket-jam laporan Des 2026 \u00b1Rp15rb/Rp30rb asing cek loket: candi bentar rekonstruksi, prasasti 1475, kura-kura Garuda Surya, Sudamala, pendapa berpasangan, Sabdapalon, puncak patirtan, Saraswati 2004, Kethek</small></span></button>'
    :(id==="solo"&&idx===5)
      ?'<button type="button" class="vt-cta" data-virtual-tour="grojogansewu"><span class="play">\u25b6</span><span>Mulai Virtual Tour Grojogan Sewu Tawangmangu<small>Lereng Lawu air terjun 81 m tiket Rp27rb/Rp29,5rb asing Rp125rb buka 08.00-16.00 cek loket: Loket 1 parkir besar, 550 tangga turun pinus, hutan monyet, warung banyak tutup 2026, jembatan Kretek Pegat, dasar sungai, kolam, flying fox status cek, Loket 2 landat sempit, 700 tangga naik keluar</small></span></button>'
    :(id==="solo"&&idx===12)
      ?'<button type="button" class="vt-cta" data-virtual-tour="kemuning"><span class="play">\u25b6</span><span>Mulai Virtual Tour Kemuning Sky Hills Karanganyar<small>Kebun teh lereng Lawu tiket kawasan Rp10rb jembatan kaca +Rp30rb Sky View +Rp30rb jam berselisih cek loket: gerbang, rumah kaca kafe, rak sepatu tanpa alas kaki, jembatan kaca angka berselisih, Bukit Teletubbies, perosotan pelangi kereta kebun, jembatan gantung maks 3, menara pandang, ayunan langit, sepeda gantung, spot foto, senja city light</small></span></button>'
    :(id==="solo"&&idx===13)
      ?'<button type="button" class="vt-cta" data-virtual-tour="jumog"><span class="play">\u25b6</span><span>Mulai Virtual Tour Air Terjun Jumog Karanganyar<small>Berjo Ngargoyoso bukan Jumog Putri tiket Rp20rb/Rp50rb jam berselisih cek loket: parkir terpisah, turun 116 tangga 400 m, kolam anak, sungai dangkal, makan tikar tepi sungai sate kelinci, jembatan lengkung spot utama, dasar Pengantin 30 m Klueng-Kusumajati-Jubleg, gazebo panggung aula, tubing swasta Rp25rb, combo Sukuh Madirda</small></span></button>'
    :(id==="solo"&&idx===6)
      ?'<button type="button" class="vt-cta" data-virtual-tour="ponggok"><span class="play">\u25b6</span><span>Mulai Virtual Tour Umbul Ponggok Klaten<small>Polanharjo 40-60 menit dari Solo tiket Rp10rb/Rp15rb jam berselisih cek loket: kolam mata air 1,5-2,6 m ikan bebas, sewa snorkel, properti C70 onthel TV tenda ayunan berputar, walker Rp150rb, diving Rp250rb durasi berselisih, pagi paling jernih</small></span></button>'
    :(id==="solo"&&idx===7)
      ?'<button type="button" class="vt-cta" data-virtual-tour="plaosan"><span class="play">\u25b6</span><span>Mulai Virtual Tour Candi Plaosan Klaten<small>Bugisan Prambanan candi Buddha kembar abad ke-9 tiket Rp5rb resmi lawan Rp10/2/50rb laporan jam berselisih cek loket: gerbang tap 2026, Kidul mandapa sepi, menyeberang jalan kampung, Lor candi kembar dwarapala, Bodhisattwa alas kosong, perwara dipugar 2025-26, siluet sawah</small></span></button>'
    :(id==="solo"&&idx===8)
      ?'<button type="button" class="vt-cta" data-virtual-tour="sewu"><span class="play">\u25b6</span><span>Mulai Virtual Tour Candi Sewu Klaten<small>Manjusrigrha abad ke-8 800 m utara Prambanan satu tiket Rp50/65rb domestik terverifikasi asing Rp400rb indeks jam berselisih Senin Sewu buka: Lumbung Bubrah, Dwarapala, mandala 249 perwara 28/44/80/88, apit berselisih, alas Manjusri kosong, restorasi 2026</small></span></button>'
      :(id==="tegal"&&idx<0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="guci"><span class="play">\u25b6</span><span>Mulai Virtual Tour Guci Tegal Pancuran 13<small>Lereng utara Slamet 1.050-1.300 mdpl retribusi QRIS anak Rp13-18rb dewasa Rp15-20rb: Pancuran 5 baru gratis diresmikan 16 Des 2026, Jembatan Pancuran 13 berlampu Sungai Gung, TWA Pancuran 13 dibuka 23 Des 2026 tiket AKTN terpisah cek harga, Pancuran 7 cek status, Jedor Serwiti Sibeong, Guciku Rindu Alam, Baron Hill kaca 43 m, Golden Park, Guci Forest, Bukit Bintang, bogana wedang, aman sungai</small></span></button>'
      :(id==="tegal"&&idx===0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="cantel"><span class="play">\u25b6</span><span>Mulai Virtual Tour Curug Cantel Bumijawa Tegal<small>Sigedong dekat Guci bukan di dalamnya, tiket \u00b1Rp10rb cek loket jam \u00b107.30/08.00-17.00: parkir gerbang, tangga loket, punggungan, papan peringatan, persimpangan gardu pandang foto utuh \u00b160 m atau turun Kali Pedes jembatan bebatuan kolam dasar dilarang renang di bawah jatuhan, warung musala camping izin, canyoning booking cek operator</small></span></button>'
      :(id==="tegal"&&idx===1)
      ?'<button type="button" class="vt-cta" data-virtual-tour="baronhill"><span class="play">\u25b6</span><span>Mulai Virtual Tour Bukit Bintang & Baron Hill Guci Tegal<small>DUA gerbang dua tiket terpisah retribusi Guci Rp9-15rb QRIS: Baron Hill jembatan merah kastel Herbie Dino jembatan kaca Tangan Emas 43 m tiket Rp15-25rb jam cek, Bukit Bintang gang sempit gerbang kastel bulan sabit patung gazebo Slamet city lights LOVE desa Asia Timur glamping tiket Rp15-25rb, status pascabanjir cek dulu</small></span></button>'
      :(id==="tegal"&&idx===5)
      ?'<button type="button" class="vt-cta" data-virtual-tour="pai"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pantai Alam Indah (PAI) Tegal<small>Masuk barat Sangir e-parking, tiket Perda 4/2025 dewasa Rp5-10rb anak Rp3-5rb jam cek pengelola: Monumen Bahari PT-76 Nomad, signage pasir gelap, cemara gazebo warung, jogging track, anjungan senja, dermaga apung pemecah ombak, watersport perahu, mangrove boardwalk, keluar timur Halmahera</small></span></button>'
    :(id==="tegal"&&idx===2)
      ?'<button type="button" class="vt-cta" data-virtual-tour="cacaban"><span class="play">\u25b6</span><span>Mulai Virtual Tour Waduk Cacaban Tegal<small>Penujah Kedungbanteng tiket dewasa Rp9-10rb anak Rp8rb jam cek loket harga 2022 basi: playground, Mushola Al-Ikhlas, pujasera 47 kios, gardu pandang, tangga sign 3D panggung, dermaga apung, perahu Rp15rb Pulau Gendu, jogging track, mancing hutan, lampion Ekraf, camping direncanakan cek buka</small></span></button>' 
    :(id==="tegal"&&idx===3)
      ?'<button type="button" class="vt-cta" data-virtual-tour="alunaluntegal"><span class="play">\u25b6</span><span>Mulai Virtual Tour Alun-Alun Tegal & Masjid Agung<small>Masuk gratis parkir terpusat 2026 tarif cek rambu: Taman Pancasila Garuda-D301, koridor Jl. Pancasila, foto emas 16.30-18.00, air mancur menari, flying deck, lintasan lari 466 m dua sesi, aturan 00.00-02.00, Masjid Agung 4 menara sejarah berselisih interior izin takmir</small></span></button>'
    :(id==="tegal"&&idx===4)
      ?'<button type="button" class="vt-cta" data-virtual-tour="monumenbahari"><span class="play">\u25b6</span><span>Mulai Virtual Tour Monumen Bahari Tegal<small>Di dalam PAI Jl. Sangir 7 tiket Perda dewasa Rp5-10rb anak Rp3-5rb jam cek gerbang: bangunan kapal perang 2008 bukan kapal asli, Nomad N-22, tank PT-76, BRDM, meriam 85 mm Seacat, torpedo MK 44, ranjau jangkar, museum interior belum pasti, plaza foto, anjungan dermaga apung mangrove senja</small></span></button>'
    :(id==="tegal"&&idx===7)
      ?'<button type="button" class="vt-cta" data-virtual-tour="purwahamba"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pantai Purwahamba Indah (Purin) Tegal<small>Suradadi Pantura No. 40 tiket \u00b1Rp5-10rb excl. kolam jam tutup \u00b121.00 cek gerbang: plaza PURIN COMING SOON revitalisasi 92% Rp2,4 miliar, RTH, Grebeg Degan, kuliner gazebo lesehan, playground sepeda air, ikon dinosaurus-Boeing 737 dan waterboom lama status cek, pantai pasir gelap, dermaga, senja abrasi</small></span></button>'
    :(id==="tegal"&&idx===9)
      ?'<button type="button" class="vt-cta" data-virtual-tour="museumbatik"><span class="play">\u25b6</span><span>Mulai Virtual Tour Museum Batik Pekalongan<small>Gedung kolonial Jetayu No.1/No.3 cek, buka harian 08.00-15.00 tiket \u00b1Rp7/3/20rb non-resmi konfirmasi loket: lobi HKI, Ruang I pesisir canting-cap-malam, taman arca Durga-Ganesha, Ruang II kain sumbangan Tiga Negeri, Ruang III Nusantara Jlamprang-Encim, Green Batik s.d. Des 2026 mini IPAL, workshop, aula kajian, cap tembaga, kedai; tur 360 resmi kota 503</small></span></button>'
    :(id==="tegal"&&idx===12)
      ?'<button type="button" class="vt-cta" data-virtual-tour="pasirkencana"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pantai Pasir Kencana<small>TWL \u00b11,5 ha dibuka kembali 2022, tiket resmi 2026 Rp10/7,5rb event Rp25rb jam 07.30-21.00 cek loket: gate Wr. Supratman waspada genangan, plaza air mancur, Panggung Keong, Tower Batik 10 m, skywalk breakwater jangan berenang di laut, kolam waterboom, panggung akustik, perahu bebek, skuter, kuliner, mushola sunset</small></span></button>'
    :(id==="tegal"&&idx===19)
      ?'<button type="button" class="vt-cta" data-virtual-tour="jetayu"><span class="play">\u25b6</span><span>Mulai Virtual Tour Kota Lama Jetayu Pekalongan<small>Lapangan heritage gratis 24 jam Panjang Wetan, 19 cagar budaya Okt 2025: landmark BATIK, ring kuliner becak hias, Km 0 Mylpaal, Eks Karesidenan \u00b11850, Kantor Pos 1920 bekas rel, gereja GKJ/GKI cek, Pertani bank pertama, GOR Societeit, Dekranasda launching awal 2027, Museum Batik tiket cek loket, Al-Ikhlas, Limun Oriental, Benteng \u00b11754, Brug Loji, Pecinan Belimbing</small></span></button>'
    :(id==="tegal"&&idx===20)
      ?'<button type="button" class="vt-cta" data-virtual-tour="slamaran"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pantai Slamaran Pekalongan<small>Krapyak Lor \u00b15 km pusat kota tiket praktik Rp5rb resmi cek loket jam umumnya 06.00-17.00: tanggul cemara senja, jetty Bagan Watu, warung Degayu, Cemoro Sewu \u2014 dilarang berenang</small></span></button>'
    :(id==="tegal"&&idx===21)
      ?'<button type="button" class="vt-cta" data-virtual-tour="pesindon"><span class="play">\u25b6</span><span>Mulai Virtual Tour Kampung Batik Pesindon Pekalongan<small>Kampung warna alam Kergon tiket masuk tidak ditemukan konfirmasi pengelola, toko buka 8/9 pagi Sen-Kam terbaik: gapura denah, lorong mural, Gg.1 Kenong Dannis Ganglimo, Gg.2 Larissa Feno, dapur canting-cap-celup, Techa tepi sungai, Lapangan Elang Hitam kirab 116 m</small></span></button>'
    :(id==="tegal"&&idx===10)
      ?'<button type="button" class="vt-cta" data-virtual-tour="kaumanbatik"><span class="play">\u25b6</span><span>Mulai Virtual Tour Kampung Batik Kauman Pekalongan<small>Kampung batik hidup di belakang Masjid Agung Al-Jami’ 1852 masuk gratis dilaporkan, jam toko per toko konfirmasi @kampbatikkauman: gapura, lorong mural gang 1, Omah Lawang Songo, Gang 5 Omah Kreatif 2018, pranggok canting-cap, motif Jlamprang Encim Buketan Pakem Kaumanan, pewarna alam IPAL, KBAF tiap Oktober, kuliner megono-tauto</small></span></button>'
    :(id==="tegal"&&idx===17)
      ?'<button type="button" class="vt-cta" data-virtual-tour="sigandu"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pantai Sigandu Batang<small>Koridor tiga tiket jangan dicampur: pantai publik Rp5rb jam cek gerbang tulisan SIGANDU terabrasi mangrove gazebo cemara, Beach Safari terpisah weekday Rp40/55rb weekend Rp55/75rb tarif akhir tahun cek resmi Kampung Afrika Palka Dolphin Show gokart Rp80rb, strip kafe Depok SEA Cafe La Vanya Merah Putih senja Cemoro Sewu lanjut Ujungnegoro</small></span></button>'
    :(id==="tegal"&&idx===6)
      ?'<button type="button" class="vt-cta" data-virtual-tour="tehpoci"><span class="play">\u25b6</span><span>Mulai Virtual Tour Teh Poci & Warteg Tegal<small>Tiga klaster nyata: Kota jalan kaki stasiun-Pancasila-alun-alun gerobak malam 16.00-24.00 paket poci Rp8-15rb, Warma Pi\u2019an 06.30-16.00 lengko Rp15-24rb, moci wasgitel gula batu jangan diaduk WBTB 2026, warteg klasik-modern touchscreen Rp7-25rb, empat pabrik teh, Slawi Tugu Poci Festival Moci 2026 Hanggawana TRASA, Bang Awi Adiwerna, Kampung Warteg eksterior saja</small></span></button>'
        :(id==="tegal"&&idx===8)
      ?'<button type="button" class="vt-cta" data-virtual-tour="widuri"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pantai Widuri Pemalang<small>Tiket resmi Rp5rb 06.00-18.00 tarif gerbang berselisih konfirmasi loket: tulisan WIDURI, promenade cemara, 12 saung, Dermaga Cinta senja, berenang dilarang, kuliner mendoan-teh poci-simping, Taman Creative Space, Sirkuit Dandim Cup 255 starter, Waterpark TUTUP sejak Covid jangan datang untuk itu, Mercusuar Tanjungsari</small></span></button>'
        :(id==="tegal"&&idx===11)
      ?'<button type="button" class="vt-cta" data-virtual-tour="aljami"><span class="play">\u25b6</span><span>Mulai Virtual Tour Masjid Agung Al-Jami’ Kauman Pekalongan<small>Masjid 1852 sisi barat alun-alun tanpa tiket listing 24 jam gerbang bisa terkunci malam tanya takmir: gapura, serambi bergaris, 8 pilar kayu asli, mihrab-mimbar-ruang bupati 1907, menara 27 m 99 tangga 1933, tarawih dua jemaah, takjil pemudik, Kauman di selatan</small></span></button>'
        :(id==="tegal"&&idx===13)
      ?'<button type="button" class="vt-cta" data-virtual-tour="mangrovepark"><span class="play">\u25b6</span><span>Mulai Virtual Tour Mangrove Park Pekalongan<small>Kandang Panjang tiket terbaru Rp4rb kerja Rp5rb akhir pekan buka 24 jam per Pemkot Nov 2026 rob bisa tutup gerbang: gedung PIM galeri, boardwalk lampu obor, Lorong Cinta, menara pandang, gazebo apung senja, Resto Apung segera buka konfirmasi, silvofishery bandeng-kepiting, Rumah Bibit KAPA Asri, guludan 7.547 tanam 1.332 hidup, breakwater, kano konfirmasi, Ecotrip 6 titik</small></span></button>'
        :(id==="tegal"&&idx===14)
      ?'<button type="button" class="vt-cta" data-virtual-tour="blackcanyon"><span class="play">\u25b6</span><span>Mulai Virtual Tour Black Canyon Petungkriyono<small>\u26a0\ufe0f Sungai DITUTUP musim hujan darat saja konfirmasi pengelola \u2014 Kedung Sipingit Welo tiket Rp5rb pelampung Rp10rb jam Maps 08.30/08.00\u201316.00: loket papan nama, camping, kafe saung sawah, tangga licin, bantaran evakuasi 13 Des 2026, kedung bawah & atas air terjun mini dari balik palang, foto atas tebing, tubing hanya musim kemarau</small></span></button>'
        :(id==="tegal"&&idx===15)
      ?'<button type="button" class="vt-cta" data-virtual-tour="bajing"><span class="play">\u25b6</span><span>Mulai Virtual Tour Curug Bajing Petungkriyono<small>\u26a0\ufe0f Imbauan tutup sementara Nataru sekecamatan 22 Des 2026 konfirmasi pengelola \u2014 curug bertingkat \u00b175 m Tlogopakis tiket berselisih Rp5\u201310rb jam 07/08\u201316/17 cek pengelola: gerbang oranye, setapak hutan \u00b1300 m owa Jawa, warung musholla toilet, jembatan bambu, platform hati balon cek masih ada, batu hilir, pandang tengah, warung hijau akses atas bersyarat, kolam utama DILARANG BERENANG, camp area konfirmasi</small></span></button>'
        :(id==="tegal"&&idx===16)
      ?'<button type="button" class="vt-cta" data-virtual-tour="linggoasri"><span class="play">\u25b6</span><span>Mulai Virtual Tour Linggoasri Kajen<small>Kawasan pinus \u00b1700 mdpl Kajen jam Maps 08.00\u201316.00 tiket Jun 2026 Rp7,5/10rb anak Rp5rb konfirmasi 0858-0100-0603: gerbang-parkir festival 1 Jan 2027, Mini World torii, kolam cek petugas, playground piknik, panggung-aula-mushola, taman kelinci-domba TANPA gajah, Mini Zoo, Celosia, Banyumili terpisah, Buper, outbound cek operasi, Museum Candi tiket sendiri, Masjid\u2013Pura eksterior</small></span></button>'
        :(id==="tegal"&&idx===18)
      ?'<button type="button" class="vt-cta" data-virtual-tour="pandansari"><span class="play">\u25b6</span><span>Mulai Virtual Tour Mangrove Pandansari Brebes<small>Dewi Mangrove Sari Kaliwlingi jam perkiraan 07.00\u201317.00 tiket Rp20/25rb + perahu PP anak Rp10rb konfirmasi pengelola: Learning Center SOLUSI, batik-garam-homestay, dermaga pelampung, perahu muara, gerbang selfie, warung angklung, Jembatan Pink, Asmara Brug, Lorong Cinta, ikan glodog, gazebo musala, menara cek kondisi, kepiting soka, Pulau Pasir surut</small></span></button>'
        :(id==="tegal"&&idx===22)
      ?'<button type="button" class="vt-cta" data-virtual-tour="ujungnegoro"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pantai Ujungnegoro Batang<small>Tiket resmi Rp5rb parkir motor Rp2rb jam Maps 06.30–16.30 berselisih — sunset cek pengelola: pantai barat pasir cokelat-hitam warung terasi, ayunan, anjungan lumba-lumba, speedboat akhir pekan Rp25rb, jalur & puncak tebing, makam/petilasan, goa Aswatama, karang timur latar PLTU, reruntuhan Ujung Senja jangan masuk</small></span></button>'
:(id==="purwokerto"&&idx===0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="slamet"><span class="play">\u25b6</span><span>Mulai Virtual Tour Gunung Slamet Purwokerto<small>3.428 mdpl Level II Waspada dilarang &lt;2 km kawah: Menara Teratai, Lokawisata Baturraden promo Des 2026 Rp14/17,5rb, Taman Botani, Pancuran Pitu, Jenggala, Kebun Raya, Telaga Sunyi, BC Baturraden Lestari Rp50rb min 3, Pos1-8, Plawangan, Batas Aman 3.115 m berhenti, puncak virtual saja</small></span></button>'
:(id==="purwokerto"&&idx<0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="baturraden"><span class="play">\u25b6</span><span>Mulai Virtual Tour Baturraden Pancuran Pitu<small>Lereng Slamet 14 km dari Purwokerto, tiket bertumpuk gerbang Rp20/25rb Pitu Rp15rb cek loket 08.00-16.00: turun 200+ tangga pinus, teras warung, tujuh pancuran belerang 35-55C, petilasan, Tsuyura Onsen 2024, Tebing Selirang, Sarabadak ditutup</small></span></button>'
    :(id==="purwokerto"&&idx===2)
      ?'<button type="button" class="vt-cta" data-virtual-tour="telagasunyi"><span class="play">\u25b6</span><span>Mulai Virtual Tour Telaga Sunyi Baturraden<small>Limpakuwus \u00b116 km Purwokerto tiket Rp15rb 08.00-16.00 cek status hari-H pascabanjir 2026: setapak pinus-damar, jembatan pagar kuning-hitam, kolam toska dangkal 0,5-1 m dalam +-5-6 m, air terjun musiman, gua lumut, selam berpemandu, warung mendoan, hilir berbatu</small></span></button>'
    :(id==="purwokerto"&&idx===3)
      ?'<button type="button" class="vt-cta" data-virtual-tour="cipendok"><span class="play">\u25b6</span><span>Mulai Virtual Tour Curug Cipendok Cilongok<small>Air terjun \u00b192 m lereng Slamet \u00b125 km Purwokerto tiket mulai \u00b1Rp10rb libur Rp12,5-15rb jam aman 08.00-16.00 berselisih cek pengelola pascabanjir Jan 2026: jalan Losari tanjakan berkelok, gerbang Wana Wisata, parkir warung toilet musala, area bermain, menara verifikasi, setapak pinus tangga batu licin 500 m, lutung, Pos 2, turunan licin, panggok platform kayu semprotan, kolam dasar tepi saja, legenda pendok, hilir Kali Pangkon</small></span></button>'
    :(id==="purwokerto"&&idx===5)
      ?'<button type="button" class="vt-cta" data-virtual-tour="alunalunpurwo"><span class="play">\u25b6</span><span>Mulai Virtual Tour Alun-alun Purwokerto &amp; Pendopo Si Panji<small>Gratis 24 jam Jl. Sudirman: tulisan PURWOKERTO, air mancur menari LED jadwal show verifikasi, rumput kini boleh diinjak tutup berkala, loop pejalan, videotron beringin baru 18 Des 2026 \u00b16 m Sokaraja, Masjid Baitussalam barat, kuliner timur mulai \u00b1Rp5rb, panggung kirab wayang, Jl. Kabupaten, Pendopo joglo tajug 36 pilar cagar budaya 430/128/2019 tahun berdiri berselisih interior berizin</small></span></button>'
    :(id==="purwokerto"&&idx===6)
      ?'<button type="button" class="vt-cta" data-virtual-tour="museumbri"><span class="play">\u25b6</span><span>Mulai Virtual Tour Museum BRI Purwokerto<small>\u26a0\ufe0f Belum dibuka kembali per 20 Des 2026 tunggu pengumuman BRI \u2014 Jl. Sudirman No. 57: gerbang tertutup, dulu gratis jam lama Min\u2013Kam jangan dipakai, gedung baru 4 lantai + basement peta ruang belum terbit, rencana VR 4D + kafe belum beroperasi, gedung lama 1990, diorama Babad Banjoemas, mata uang Gobog\u2013ORI, mesin Burroughs\u2013Olivetti, replika Bank Priyayi 1895 dipertahankan, monumen Raden Aria, keluarga mempertanyakan koleksi, tur resmi belum jalan</small></span></button>'
    :(id==="purwokerto"&&idx===7)
      ?'<button type="button" class="vt-cta" data-virtual-tour="banyumaslama"><span class="play">\u25b6</span><span>Mulai Virtual Tour Banyumas Lama &amp; Museum Wayang<small>\u26a0\ufe0f Status museum konflik: tutup revitalisasi 30 Sep\u201331 Des 2026 direncanakan lawan kunjungan 22 Nov 2026 \u2014 konfirmasi pengelola, tiket pra-tutup Rp2.000 Sen\u2013Sab 09.00\u201315.00 Min 09.00\u201314.30 listing lain basi, Jl. Budi Utomo No. 1 diresmikan 1983 bekas paseban, patung Bawor cablaka ngapak, gagrag berputar, kelir barcode animasi 3D + kuis, gamelan calung, koleksi 1925/1971, gedung pelatihan Rp750jt berancak, Sumur Mas banyu+mas, Bale Adipati duplikat Si Panji, koridor Mruyung lampu Ayam Puger anggaran berselisih, Boen Tek Bio 1826 vs 1846, batik 1957, tur 360 resmi belum terbit</small></span></button>'
    :(id==="purwokerto"&&idx===8)
      ?'<button type="button" class="vt-cta" data-virtual-tour="sakatunggal"><span class="play">\u25b6</span><span>Mulai Virtual Tour Masjid Saka Tunggal Cikakak<small>Buka 07.00\u201317.00 WIB tiap hari Maps live 25 Des 2026, tarif resmi belum ditemukan gratis\u2013Rp10rb konfirmasi gerbang \u2014 gerbang 4 pilar, parkir kantong kera 300+ ban bekas, serambi, badan \u00b112\u00d718 m limasan seng, saka guru tunggal bersayap empat berkaca, mimbar surya mandala, bedug di dalam, 4 muazin Aboge, sengketa 1288 M vs 1288 H=1871\u201372 jangan klaim tertua, aliran air, makam Kyai Mustolih wajib juru kunci, jaro \u00b1300 m, taman kera pinus, Rewanda Bojana 26 Okt 2025, Pasar Antap Sab\u2013Min, Curug Antap, tur 360 resmi tidak ada</small></span></button>'
    :(id==="purwokerto"&&idx===10)
      ?'<button type="button" class="vt-cta" data-virtual-tour="sempor"><span class="play">\u25b6</span><span>Mulai Virtual Tour Waduk Sempor Kebumen<small>Tiga pintu Kulon-Monas-Dermaga, tiket dewasa dilaporkan 2026 Rp5rb Sen\u2013Jum / Rp10rb akhir pekan-libur tarif resmi belum ditemukan, jam berselisih 24 jam lawan layanan \u00b107.00\u201317.00 WIB konfirmasi loket \u2014 jalan tepian kabut pagi senja, puncak bendungan urugan batu 220\u00d710 m diresmikan 1978, 43 km\u00b2 daerah tangkapan bukan luas waduk, monumen 1967 korban &gt;100 berselisih, dermaga perahu \u00b130 menit harga tidak tetap rompi pelampung, saung mendoan amba, keramba, padang rumput viral survei titik, tidak berenang, Bukit Kedoya opsional, tur 360 resmi tidak ada</small></span></button>'
    :(id==="purwokerto"&&idx===11)
      ?'<button type="button" class="vt-cta" data-virtual-tour="watukelir"><span class="play">▶</span><span>Mulai Virtual Tour Watu Kelir Seboro Kebumen<small>Geosite Seboro Sadang (Karangsambung kawasan geotrail) UNESCO Global Geopark Apr 2025, tiket Rp5rb/Rp10rb dan jam 07.00-17.00 lawan 24 jam berselisih konfirmasi pos desa — parkir tenggara, warung desa, jalur pematang 500 m-1,5 km tidak bebas tangga, dinding kelir merah +-100 m terdokumentasi klaim 600 m belum terverifikasi, rijang radiolaria laut dalam, lava bantal kenong 81+-4 Ma, eklogit 119-117 Ma, Kali Muncar jangan diarungi, cerita gamelan berlabel budaya, Selo Asri-tenun Jojogan opsional, tur 360 resmi tidak ada</small></span></button>'
    :(id==="purwokerto"&&idx===14)
      ?'<button type="button" class="vt-cta" data-virtual-tour="karangbolong"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pantai Karangbolong Kebumen<small>Dua produk satu gerbang Buayan: pantai gua walet + Sagara View eks Bukit Hud \u00b1140-150 m, tiket Rp5rb+Rp20rb=Rp25rb dilaporkan lawan klaim Rp15/20rb belum resmi konfirmasi loket/082220974747, Sagara 07.00-22.00 pantai 07.00-18.00, DILARANG BERENANG arus balik, longsor Goa Contoh Feb-Mar 2026 gua dari luar cek status, walet 4x/tahun, Formasi Gabon, shuttle \u00b1200 m, Puncak Sagara-Jengger-Samudera, jembatan kaca, Mega Slide 10x\u00b1100 m, 7D food court glamping, tur 360 resmi tidak ada</small></span></button>'
    :(id==="purwokerto"&&idx===16)
      ?'<button type="button" class="vt-cta" data-virtual-tour="pendem"><span class="play">\u25b6</span><span>Mulai Virtual Tour Benteng Pendem Cilacap<small>Pentagon Belanda 1861-1879 di Teluk Penyu, tiket Rp7.500 terpisah dari pantai jam acuan 08.00-18.00 konfirmasi tutup 2026: gerbang timur, parit 500 m, Barak 14 1877, klinik 1879, penjara 1861, terowongan 1868 banjir pasang masuk surut pemandu senter, pertahanan 330 m, 11 meriam, amunisi, rusa bebas, tur 360 resmi tidak ada</small></span></button>'
    :(id==="purwokerto"&&idx===21)
      ?'<button type="button" class="vt-cta" data-virtual-tour="widarapayung"><span class="play">\u25b6</span><span>Mulai Virtual Tour Muara Serayu &amp; Widarapayung Cilacap<small>Dua tempat \u00b116 km terpisah bukan satu gerbang: Widarapayung tiket Rp7.500 cek loket pantai 24 jam loket-lifeguard siang, Tugu Payung memorial tsunami 2006, cemara-kelapa, warung yutuk-mendoan, gazebo camping, surf Balawista jangan renang jauh, kuda/delman/ATV, kolam anak Rp10rb, BMKG 1,25-2,5 m situs 0,9 m belum terverifikasi, tur 360 84 spot domain mati, koridor JJLS, Jembatan Penggalang, Winong pasiran, bedahan dua PLTU, mancing Jul-Okt tanpa renang</small></span></button>'
     :(id==="purwokerto"&&idx===20)
      ?'<button type="button" class="vt-cta" data-virtual-tour="pertamina"><span class="play">\u25b6</span><span>Mulai Virtual Tour Kilang Pertamina Cilacap<small>Objek vital nasional TANPA tiket/jam publik, undangan institusi saja paket Rp30rb lama basi: briefing Patra Graha, HSSE APD bus terkawal, 348.000 bpd NCI 7,4, FOC I/II LOC paraxylene LPG/SRU RFCC, SAF jelantah, tank farm flare, utilitas, jetty, Fluor 1976, control room generik</small></span></button>'
    :(id==="purwokerto"&&idx===19)
      ?'<button type="button" class="vt-cta" data-virtual-tour="segaraanakan"><span class="play">\u25b6</span><span>Mulai Virtual Tour Segara Anakan & Kampung Laut Cilacap<small>Kecamatan berpenghuni \u00b114rb jiwa 4 desa tanah timbul, tanpa tiket tunggal/jam kawasan: Dermaga Sleko compreng 2,5-3 jam compreng mulai Rp12rb 2025 carter terpisah sepakati jemput, Hutan Payau, kanal bakau penjara lihat-saja, sedimentasi BRIN 4.150\u2192\u00b1400 ha, Kolak Sekancil, batik, Goa Masigit Sela, jembatan apung Klaces-Ujung Alang 47/71 m, Klaces, Panikel, Rancababakan tanpa penjual, Majingklak verifikasi, pelampung + rob BMKG</small></span></button>'
    :(id==="purwokerto"&&idx===1)
      ?'<button type="button" class="vt-cta" data-virtual-tour="jenggala"><span class="play">\u25b6</span><span>Mulai Virtual Tour Curug Jenggala Baturraden<small>Kalipagu Ketenger lereng Slamet 14-15 km Purwokerto, HTM Rp15rb 1 tiket 5 curug jam 07.30-16.30 lawan 16.00 cek @curug_jenggala: trek batu sawah pipa PLTA, hutan licin, Gapura, Sendang Candrakirana, Love Deck 3 aliran, Jembatan Cinta dilarang renang, Pengantin kembar, Mertelu Bengang Rambat</small></span></button>'
    :(id==="purwokerto"&&idx===12)
      ?'<button type="button" class="vt-cta" data-virtual-tour="jatijajar"><span class="play">\u25b6</span><span>Mulai Virtual Tour Goa Jatijajar Kebumen<small>Desa Jatijajar Ayah Kebumen, Purwokerto 55-65 km, tiket resmi Rp15.500-20.500 08.00-17.00 cek 0819-1774-0690: wahana luar, shuttle, dinosaurus air sendang, koridor 250 m, kanopi fosil, 8 diorama 32 patung Kamandaka, lubang cahaya 1802, Sendang Mawar Kantil, area terbatas izin, keluar lorong kios</small></span></button>'
    :(id==="purwokerto"&&idx===15)
      ?'<button type="button" class="vt-cta" data-virtual-tour="suwuk"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pantai Suwuk Kebumen<small>Puring Kebumen, Purwokerto \u00b159 km \u00b11,5-1,75 jam, tiket Rp5-10rb berselisih cek papan tarif jam berselisih datang pagi dilarang berenang pantai curam 35\u00b0: Pintu Barat, parkir masjid Al-Mutaqien, warung seafood peyek undur-undur, sabuk cemara kelapa, pasir hitam lebar, ATV nego, kuda berpawang, Boeing 737-200 bekas 1986 kabin cek operator, kolam anak, muara Telomoyo perahu, bukit Karangbolong, bentangan timur</small></span></button>'
    :(id==="purwokerto"&&idx===22)
      ?'<button type="button" class="vt-cta" data-virtual-tour="logending"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pantai Logending Kebumen<small>Pantai Ayah muara Sungai Bodo, Purwokerto \u00b159 km \u00b11 jam 24 menit lewat Gombong-Jatijajar, tiket 2026 Rp5rb hari biasa Rp10rb akhir pekan-libur cek loket jam layanan berselisih: gerbang parkir mushola, jembatan warna-warni, boardwalk mangrove gardu pandang, dermaga perahu \u00b1Rp15rb nego pelampung, TPI perahu warna-warni, pantai pasir cokelat gelap dilarang berenang jauh, batu beruang mitos, warung grobi suvenir pandan, panggung, hutan jati-pinus camping izin, gardu bukit sejarah Belanda-Jepang, edu-mangrove KTH Pansela</small></span></button>'
    :(id==="purwokerto"&&idx===23)
      ?'<button type="button" class="vt-cta" data-virtual-tour="petanahan"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pantai Petanahan (Pandan Kuning) Kebumen<small>Karanggadung Petanahan, Purwokerto 74,3 km mobil \u00b12 jam 7 menit live 25 Des 2026, tiket Rp5\u20135,5rb cek papan jam belum pasti dilarang berenang: gerbang besar, garpu pantai-wahana, parkir cemara sepi, piknik cemara, warung sebagian tutup, panggung sepi, ayunan lengang, bentangan terbengkalai, pasir abu lebar, pemancing layang naga, istana Pandan Kuning Park plaza patung buaya putih wahana cek operasi, Cemara Sewu tiket per kendaraan, tambak BUBK konteks</small></span></button>'
    :(id==="purwokerto"&&idx===17)
      ?'<button type="button" class="vt-cta" data-virtual-tour="telukpenyu"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pantai Teluk Penyu Cilacap<small>±2 km pusat Cilacap, Purwokerto ±1,5-2 jam, dua tiket pantai Rp7.500 + Benteng Pendem Rp7.500 terpisah cek loket 07.00-18.00 dilarang berenang: gerbang THR air mancur, suvenir Jl Dayung, promenade teduh pasir cokelat gelap, plang, trekdam, perahu nelayan tanker Nusakambangan, warung seafood cek papan harga, pasar ikan, Benteng 1861-1879 mitos terowongan, perahu Pasir Putih Rp25-35rb nego pulang ±17.00, sunrise-sunset, Sedekah Laut</small></span></button>'
    :(id==="purwokerto"&&idx===18)
      ?'<button type="button" class="vt-cta" data-virtual-tour="nusakambangan"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pulau Nusakambangan Cilacap<small>Purwokerto 75-85 km 1-2 jam shuttle Rp55rb, Teluk Penyu Rp7.500 lawan Rp8.000 cek loket, perahu compreng Rp25-40rb nego sepakati jemput pulang 16.00-17.00: menyeberang Segara Anakan, Karang Pandan Pasir Putih Timur Majeti monyet, trek hutan 30 menit, Benteng Karangbolong abad 19 tahun berselisih, Kalipat 2,5 km bawa bekal, zona penjara barat konteks berpagar, goa izin pemandu</small></span></button>'
    :(id==="purwokerto"&&idx===13)
      ?'<button type="button" class="vt-cta" data-virtual-tour="menganti"><span class="play">\u25b6</span><span>Mulai Virtual Tour Pantai Menganti Kebumen<small>Karangduwur Ayah Kebumen, Purwokerto \u00b159 km, tiket Rp20-25rb berselisih cek papan tarif kawasan 24 jam loket siang: parkir atas shuttle, turunan panorama, pantai barat Tebing Bidadari, perahu TPI warung, watersport \u00b1Rp75rb 08.00-17.00, Jembatan Merah, tangga Geopark, Bukit Gazebo Menguneng sunrise, balon sepeda gantung camping cek operator, Tanjung Karangbata sunset, mercusuar Gunung Gadung tahun berselisih</small></span></button>'
    :(id==="purwokerto"&&idx===9)
      ?'<button type="button" class="vt-cta" data-virtual-tour="vanderwijck"><span class="play">\u25b6</span><span>Mulai Virtual Tour Benteng Van der Wijck Gombong<small>Jl Secata Sidayu Gombong Kebumen, oktagon bata merah 2 lantai, tiket resmi Rp25rb 08.00-16.00 isi tiket cek loket: parkir kereta antar, hotel bekas barak, kolam kuliner, meriam tank patung, gerbang 1818 berselisih, halaman tengah The Raid 2, ruang berantai pameran foto, tangga lengkung, atap bukit bata kereta mini</small></span></button>'
    :(id==="purwokerto"&&idx===4)
      ?'<button type="button" class="vt-cta" data-virtual-tour="menarateratai"><span class="play">\u25b6</span><span>Mulai Virtual Tour Menara Pandang Teratai Purwokerto<small>Jl Bung Karno Kedungwuluh, 114-117 m dibuka 2022, tiket Rp20/25rb resmi basi Rp15rb diskon 30% bersyarat cek Dolan 09.00-22.00: halaman acara, patung Soekarno komik Babad Banyumas, lobi pojok baca, lift petugas L2 Soekarno Circle, jembatan kaca 70-80 m, dek kawat Slamet, rooftop Teratai Cafe mahkota LED</small></span></button>'
    :(id==="solo"&&idx===15)
      ?'<button type="button" class="vt-cta" data-virtual-tour="rawajombor"><span class="play">\u25b6</span><span>Mulai Virtual Tour Rawa Jombor Klaten<small>Waduk Krakitan Bayat masuk gratis 07.00-21.00 resmi jam berselisih cek lokasi: Taman Nyi Ageng Rakit, plaza joglo kuliner, dermaga perahu Rp10rb paket makan Rp40-50rb, keramba, speedboat bila air cukup, Sidoguro-Patrum, senja bendungan</small></span></button>'
    :(id==="cirebonvac"&&idx===21)
      ?'<button type="button" class="vt-cta" data-virtual-tour="cipasung"><span class="play">\u25b6</span><span>Mulai Virtual Tour Kebun Teh Cipasung Majalengka<small>Lemahsugih kaki Cakrabuana 58 ha Koperasi Buana Mukti keadaan 2026 sepi sebagian gundul tiket panduan Rp5-10rb laporan Agu 2026 Rp25rb jam berselisih bawa tunai bekal: jalan barat, baris teh kontur, tea walk, petani musiman, lingkar tanah puncak, gardu pandang, gazebo warung mungkin kosong, pabrik eksterior, kampung KNPI, pos MPI, Farm Culamega, kabut, 360 resmi tidak ada</small></span></button>'
    :(id==="cirebonvac"&&idx===6)
      ?'<button type="button" class="vt-cta" data-virtual-tour="setupatok"><span class="play">\u25b6</span><span>Mulai Virtual Tour Setu Patok (Situ Patok) Cirebon<small>Desa Setupatok Mundu waduk Belanda 1921-1925 masuk gratis 24 jam parkir Rp2-5rb getek bukit Rp20rb pelampung: tanggul sunset Ciremai jangan berenang, warung tiba 16.00, mancing alat sendiri, cobek desa, bukit tengah curam, makam Glotak ziarah hormat, legenda patok, Goa Jepang tidak terkelola, kafe Sinarancang, Siwalk verifikasi, musim surut savana, 360 resmi tidak ada</small></span></button>'
    :(id==="bogor"&&idx<0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="tamansafari"><span class="play">\u25b6</span><span>Mulai Virtual Tour Taman Safari Bogor<small>Cisarua Jl. Kapten Harun Kabir 724, gerbang tutup 16.00 jam resmi berselisih 08.00/08.30-17.00, harga berselisih grafik Safari Siang Reguler Rp195/210rb Premium Rp230/255rb lawan blog 5 Okt 2026 Regular Rp230/255rb Premium Bundling Rp255/280rb Internasional Rp400 lawan 450rb kendaraan mobil Rp25rb motor Rp10rb bus Rp40rb, Safari Journey +-45 menit herbivora-karnivora jendela tutup, Baby Zoo 7 exhibit 8 presentasi gajah 11.30/16.00, +-24 wahana Waterpark Curug Jaksa, shuttle Istana Panda 1.800 mdpl Rio 10.30-15.00, Safari Trek Poo Paper, Safari Malam Sabtu Rp180/160rb extend Rp75rb Fire Dance 20.00 s.d. 31 Jan 2027, 360 resmi terkini tidak ada</small></span></button>'
      :(id==="jakarta"&&idx<0)
      ?'<button type="button" class="vt-cta" data-virtual-tour="kotatua"><span class="play">▶</span><span>Mulai Virtual Tour Kota Tua Jakarta<small>Hub-and-spine: tiba KRL Stasiun Jakarta Kota art-deco 1929 jalan +-300 m (TransJakarta Koridor 1 Rp3.500 Nov 2026, MRT target 2029 belum ada), deret bank Museum Mandiri kaca patri berburu stempel Rp5.000 Indonesia.travel vs panduan Rp2.000 jam 16.00 vs 15.00 berselisih, Museum Bank Indonesia Rp5.000 pelajar/anak &lt;12 gratis tutup Senin jeda tiket siang, Taman Fatahillah gratis hub 4 sisi Sejarah Stadhuis 1707-1710 Si Jagur selatan, Wayang 6.000+ galeri dwibahasa Jan 2025 barat, Seni Rupa-Keramik bekas Raad van Justitie 1866-1870 timur, Cafe Batavia utara, tiket museum DKI Rp10rb Sel-Jum Rp15rb Sab-Min pelajar Rp5rb asing Rp50rb tutup Senin, jam malam weekend resmi Mei 2025 s.d. 20.00 vs panduan Okt 2026 tutup 15.00 verifikasi operator, QRIS/JakCard dilaporkan belum terkonfirmasi resmi bawa uang kecil, sepeda ontel Rp20-30rb/30 menit tawar, inti 2,5 jam +museum 4-5 jam, promenade Kali Besar gratis-Toko Merah bata merah +-1730-Jembatan Kota Intan, cabang utara Museum Bahari gudang VOC 1652-Menara Syahbandar-Sunda Kelapa pinisi bekerja datang pagi tepi tanpa railing, cabang selatan Glodok Petak Sembilan-Vihara Dharma Bhakti etika ibadah, revitalisasi PSN pilot 2026 Jakarta 500 tahun 2027 kawasan berubah</small></span></button>'
      :(id==="bandung"&&idx===7)
      ?'<button type="button" class="vt-cta" data-virtual-tour="trans"><span class="play">▶</span><span>Mulai Virtual Tour Trans Studio Bandung<small>Trans Studio Mall lantai 2 Jl. Gatot Subroto 289A indoor 4,2 ha resmi 20 wahana 3 zona, setiap hari 10.00-17.00 tukar tiket maks 15.30 Sen-Jum Rp200rb Sab-Min/peak Rp300rb usia 1+ scan QR loker berbayar, Trans Square-Eiffel pink-Studio Central Racing Coaster 120 km/jam-Pemburu Badai-Vertigo-Giant Swing-Theater Cadabra/Repertoire-CNN-Dunia Anak, Lost City Kong Climb-Jelajah terjunan 13 m basah-Sky Pirates-Amphitheatre, Magic Corner Black Heart-Dragon Riders-Special Effect-Dunia Lain horor legenda Bandung-Negeri Raksasa, kuliner tenant & Pulau Liliput verifikasi lokasi</small></span></button>'
      :'<button type="button" class="vt-soon" disabled>Virtual Tour '+esc(item.name)+' segera hadir</button>')+
    '<p>Destinasi ini termasuk dalam paket '+esc(r.name)+' berikut:</p>'+
    (pkgs.length?pkgs.map(function(x){return pkgCard(x.p,x.i);}).join("")
      :'<p class="note">Paket untuk mode ini sedang disiapkan — hubungi agen Simba di kotamu.</p>')+
    '<h3>Destinasi lain di '+esc(r.name)+'</h3><div class="chips">'+
    ['<button type="button" class="chip" data-sub="'+id+':-1">'+esc(r.main.name)+'</button>']
      .concat(r.subs.map(function(s,i){
        return '<button type="button" class="chip" data-sub="'+id+':'+i+'">'+esc(s.name)+'</button>';
      })).join("")+'</div>';
  panel.scrollTop=0;
}
function renderDestinations(){
  panel.innerHTML=
    '<div class="kicker">Semua Destinasi</div>'+
    '<h2>Pilih wilayahnya. Kita berjalan ke sana.</h2>'+
    '<p>Semua wilayah dari Open Trip, Private Trip, dan Ziarah. Angka pada kartu adalah jumlah destinasi di dalam wilayah itu — ketuk untuk membukanya di peta 3D.</p>'+
    regionCards("all")+
    '<p class="note">Harga adalah rentang referensi paket biro wisata yang sudah berjalan, bukan harga final Simba.</p>';
  panel.scrollTop=0;
}
function renderAgents(){
  panel.innerHTML=
    '<div class="kicker">Agen Tiket · Mitra Lokal</div>'+
    '<h2>Satu agen terlatih per radius.</h2>'+
    '<p>Mitra lokal independen, dipilih dan dilatih Simba. Setiap agen mendapat kuota kursi, target, dan komisi — '+
    'dan bonus untuk penjualan terbaik. Pesan lewat agen terdekat dari rumahmu.</p>'+
    AGENTS.map(function(a){
      return '<div class="agent"><span class="ava" style="background:'+a.color+'">'+esc(a.name[0])+'</span>'+
        '<span><b>'+esc(a.name)+' — '+esc(a.city)+'</b><div class="sub">Kuota '+esc(a.quota)+' · mitra terlatih</div></span>'+
        '<span class="km">'+esc(a.km)+'</span></div>';
    }).join("")+
    '<div class="btnrow"><button type="button" class="cta" data-menu-go="open">Lihat Open Trip</button>'+
    '<button type="button" class="ghost" data-menu-go="ziarah">Lihat Ziarah</button></div>'+
    '<p class="note">Pelanggan dari radius agen lain? Komisi dibagi dua dengan agen wilayah itu — tanpa rebutan. Kuota bisa dialihkan saat satu agen hampir penuh dan agen lain masih sepi.</p>';
  panel.scrollTop=0;
}

/* ---------- pemesanan ---------- */
function openBooking(pkgIdx){
  var p=PACKAGES[pkgIdx];
  state.booking={pkg:p};state.people=2;
  renderBooking();
}
function renderBooking(){
  var p=state.booking.pkg,r=REGIONS[p.region];
  var total=p.price*state.people,dp=Math.round(total*0.3);
  panel.innerHTML=
    '<button type="button" class="back" data-menu-go="'+p.mode+'">← Kembali ke '+MODE_LABEL[p.mode]+'</button>'+
    '<div class="kicker">Pemesanan · '+esc(r.name)+' · '+MODE_LABEL[p.mode]+'</div>'+
    '<h2>'+esc(p.title)+'</h2>'+
    '<p>'+p.days+' · '+esc(p.itin)+'<br>All-in: hotel, makanan, bus/kendaraan, dan pemandu diatur Simba.</p>'+
    '<label class="f" for="bkDate">Tanggal berangkat</label>'+
    '<input class="f" type="date" id="bkDate" value="2027-01-16">'+
    '<label class="f">Jumlah orang</label>'+
    '<div class="stepper"><button type="button" id="bkMinus" aria-label="Kurangi orang">−</button>'+
    '<b>'+state.people+'</b><button type="button" id="bkPlus" aria-label="Tambah orang">+</button></div>'+
    '<div class="estimate"><div class="kicker" style="color:#ffd76a">Perkiraan total · '+state.people+' orang</div>'+
    '<div class="big">'+rp(total)+'</div>'+
    '<small>Berdasarkan harga referensi '+esc(p.priceLabel)+'/orang. Bayar DP 30% sekarang: <b>'+rp(dp)+'</b> · sisanya nanti, pembayaran fleksibel.<br>'+
    'DP tidak dapat dikembalikan. Harga final dikonfirmasi setelah negosiasi mitra.</small></div>'+
    '<div class="btnrow"><button type="button" class="cta" id="bkConfirm">Konfirmasi pemesanan</button></div>';
  panel.scrollTop=0;
  document.getElementById("bkMinus").addEventListener("click",function(){
    state.people=Math.max(1,state.people-1);renderBooking();});
  document.getElementById("bkPlus").addEventListener("click",function(){
    state.people=Math.min(50,state.people+1);renderBooking();});
  document.getElementById("bkConfirm").addEventListener("click",function(){
    var date=document.getElementById("bkDate").value||"2027-01-16";
    var code="SIMBA-"+Math.random().toString(36).slice(2,7).toUpperCase();
    panel.innerHTML=
      '<div class="success"><div class="seal">✓</div>'+
      '<h2>Kamu berangkat ke '+esc(r.name)+'!</h2>'+
      '<p>'+esc(p.title)+' · '+state.people+' orang · '+esc(date)+'<br>'+
      'DP yang dibayar: <b>'+rp(dp)+'</b> dari perkiraan total '+rp(total)+'</p>'+
      '<span class="code">'+code+'</span>'+
      '<p class="note">Konfirmasi prototipe — tidak ada pembayaran, tidak ada yang terkirim. '+
      'Di alur aslinya: tautan pembayaran, harga final dikonfirmasi, dan agen di radiusmu diberi tahu.</p>'+
      '<div class="btnrow" style="justify-content:center">'+
      '<button type="button" class="cta" data-menu-go="open">Lihat trip lainnya</button>'+
      '<button type="button" class="ghost" data-region="'+p.region+'">Kembali ke '+esc(r.name)+'</button></div></div>';
    panel.scrollTop=0;
    toast("Pemesanan terkonfirmasi · "+code);
  });
}

/* ---------- navigasi ---------- */
function goMenu(menuId){
  state.regionFitPending=null;document.body.classList.remove("region-open");
  state.menu=menuId;setNav();
  if(state.expanded)collapseRegion(state.expanded);
  if(menuId==="open"||menuId==="private"||menuId==="ziarah"){
    var changed=state.mode!==menuId;
    applyMode(menuId);
    renderMode(menuId);
    flyOverview(function(){renderMode(menuId);});
    if(changed)toast(menuId==="ziarah"
      ?"Destinasi ziarah muncul dari tanah!"
      :"Destinasi "+MODE_LABEL[menuId]+" muncul dari tanah!");
    return;
  }
  applyMode("all");
  if(menuId==="destinations"){renderDestinations();flyOverview(function(){renderDestinations();});}
  if(menuId==="agents"){renderAgents();flyOverview(function(){renderAgents();});}
}
function goRegion(id){
  var r=REGIONS[id];
  if(state.mode!=="all"&&r.modes.indexOf(state.mode)<0){
    state.mode=r.modes[0];state.menu=r.modes[0];setNav();applyMode(state.mode);
  }
  if(typeof sfLoadAll==="function")sfLoadAll();
  expandRegion(id);
  state.at=id;
  state.regionFitPending=id;
  /* deterministic: cancel any walk, bring the map into view now, fit camera */
  travel=null;document.body.classList.remove("traveling");clearStones();
  userYaw=0;userPitch=0;userZoom=1;
  avatar.position.set(r.x+1.5,0.95,r.z+5.6);
  avatar.rotation.y=Math.PI;
  var cam=regionCam(id);camPos.copy(cam.pos);camLook.copy(cam.look);
  document.body.classList.add("region-open");
  renderRegion(id);
  panel.scrollTop=0;
  if(regionCount(id)>1)toast(r.name+" terbuka — "+regionCount(id)+" destinasi di dalamnya");
}
function goSub(id,idx){
  state.regionFitPending=null;document.body.classList.remove("region-open");
  var r=REGIONS[id],o=regionObjs[id];
  if(state.expanded!==id)expandRegion(id);
  state.at=id;
  renderSub(id,idx);
  var tx,tz,label;
  if(idx<0){tx=r.x;tz=r.z;label=r.main.name;}
  else{var so=o.subObjs[idx];tx=r.x+so.dx;tz=r.z+so.dz;label=r.subs[idx].name;}
  var to=new THREE.Vector3(tx+1.1,0.95,tz+3.1);
  startTravel(to,new THREE.Vector3(tx,1.4,tz),pointCam(tx,tz),label,function(){renderSub(id,idx);});
}
panel.addEventListener("click",function(e){
  var t=e.target.closest("[data-virtual-tour],[data-menu-go],[data-region],[data-sub],[data-book-pkg]");
  if(!t)return;
  if(t.dataset.virtualTour)return startVirtualTour(t.dataset.virtualTour);
  if(t.dataset.menuGo)return goMenu(t.dataset.menuGo);
  if(t.dataset.region)return goRegion(t.dataset.region);
  if(t.dataset.sub){
    var parts=t.dataset.sub.split(":");
    return goSub(parts[0],parseInt(parts[1],10));
  }
  if(t.dataset.bookPkg!==undefined&&t.dataset.bookPkg!==""){
    var idx=parseInt(t.dataset.bookPkg,10),p=PACKAGES[idx];
    if(state.at!==p.region){
      expandRegion(p.region);state.at=p.region;
      var r=REGIONS[p.region];
      renderRegion(p.region);
      startTravel(new THREE.Vector3(r.x+1.5,0.95,r.z+5.6),
        new THREE.Vector3(r.x,1.5,r.z),regionCam(p.region),r.name,
        function(){openBooking(idx);});
    }else openBooking(idx);
  }
});
document.getElementById("headBook").addEventListener("click",function(){goMenu("open");});

/* ===== lazy-load virtual tours: front page opens first, tour scenes
   load only when a visitor taps a Virtual Tour button. Fix for the
   artifact failing to open on phones (was 2.9MB JS up front). ===== */
var tour={active:false,built:false,scene:null,camera:null,place:null,loading:false};
function updateTour(dt,t){}
function updateTourMarkers(){}
var TOUR_CHUNKS={"borobudur": [0, 0], "prambanan": [1, 1], "keraton": [1, 1], "tamansari": [1, 1], "malioboro": [1, 1], "merapi": [1, 1], "breksi": [1, 1], "heha": [1, 1], "obelix": [1, 1], "seaview": [1, 1], "pengger": [1, 1], "mangunan": [1, 1], "parangtritis": [1, 1], "timang": [1, 1], "jomblang": [1, 1], "pindul": [1, 1], "bintang": [1, 1], "alkid": [1, 1], "beringharjo": [1, 1], "ullen": [1, 2], "bhumi": [2, 2], "ibarbo": [2, 2], "suraloka": [2, 2], "ledok": [2, 2], "ratuboko": [2, 2], "candiijo": [2, 2], "indrayanti": [1, 1], "drini": [1, 1], "wediombo": [1, 1], "sadranan": [1, 1], "nglambor": [2, 2], "siung": [2, 2], "ngobaran": [2, 2], "srigethuk": [2, 2], "puncaksegoro": [2, 2], "kalibiru": [2, 2], "pulepayung": [2, 2], "waduksermo": [3, 3], "kiskendo": [3, 3], "sonobudoyo": [3, 3], "vredeburg": [3, 3], "tamanpintar": [3, 3], "jogjabay": [3, 3], "sambisari": [3, 3], "kalasan": [3, 3], "sari": [3, 3], "hehaocean": [3, 3], "dieng": [3, 3], "nepal": [3, 3], "menjer": [3, 3], "silancur": [3, 3], "bromo": [3, 3], "tumpak": [3, 3], "angkut": [3, 3], "jatim2": [3, 3], "santerra": [3, 3], "jatim1": [3, 3], "bns": [3, 3], "selecta": [4, 4], "cobanrondo": [4, 4], "jatim3": [4, 4], "cobanrais": [4, 4], "jodipan": [4, 4], "balekambang": [4, 4], "prigen": [4, 4], "petik": [4, 4], "farmhouse": [4, 4], "kawahputih": [4, 4], "greatasia": [4, 4], "floating": [4, 4], "tangkuban": [4, 4], "orchid": [4, 4], "dusun": [4, 4], "anyer": [4, 4], "carita": [4, 4], "tanjunglesung": [4, 4], "sawarna": [4, 4], "ujungkulon": [4, 5], "baduy": [5, 5], "krakatau": [5, 5], "kotatua": [5, 5], "monas": [5, 5], "tmii": [5, 5], "dufan": [5, 5], "istiqlal": [5, 5], "seribu": [5, 5], "ragunan": [5, 5], "bundaranhi": [5, 5], "gbk": [5, 5], "glodok": [5, 5], "museumgajah": [5, 5], "blokm": [5, 5], "pantjoran": [5, 5], "sundakelapa": [5, 5], "jis": [5, 5], "tebet": [5, 5], "velodrome": [5, 5], "setubabakan": [5, 5], "halim": [5, 5], "tanjungpriok": [5, 5], "tamansafari": [5, 5], "kebunraya": [5, 5], "istanabogor": [5, 5], "tugukujang": [5, 5], "curugnangka": [5, 5], "gunungmas": [5, 6], "cilember": [6, 6], "tamanbunga": [6, 6], "cibodas": [6, 6], "cibeureum": [6, 6], "gunungpadang": [6, 6], "pelabuhanratu": [6, 6], "cimaja": [6, 6], "ciletuh": [6, 6], "papandayan": [6, 6], "pangandaran": [6, 6], "greencanyon": [6, 6], "batukaras": [6, 6], "cipanasgarut": [6, 6], "darajat": [6, 6], "citumang": [6, 6], "kampungnaga": [6, 6], "masjidtasik": [6, 6], "kasepuhan": [6, 6], "sunyaragi": [6, 6], "sangcipta": [6, 6], "gunungjati": [6, 6], "trusmi": [6, 6], "kejawanan": [6, 6], "setupatok": [6, 6], "cicerem": [6, 6], "talagaremis": [6, 6], "linggarjati": [6, 6], "cibulan": [6, 7], "curugputri": [7, 7], "tamkot": [7, 7], "wadukdarma": [7, 7], "kertajati": [7, 7], "jatiwangi": [7, 7], "alimam": [7, 7], "panyaweuyan": [7, 7], "curugibun": [7, 7], "situcipanten": [7, 7], "talagamanggung": [7, 7], "cipasung": [7, 7], "lawangsewu": [7, 7], "kotalama": [7, 7], "sampookong": [7, 7], "gedongsongo": [7, 7], "saloka": [7, 7], "rawapening": [7, 7], "slamet": [7, 7], "telagasunyi": [7, 7], "cipendok": [7, 7], "alunalunpurwo": [7, 7], "museumbri": [9, 9], "banyumaslama": [9, 9], "sakatunggal": [9, 9], "sempor": [9, 9], "watukelir": [9, 9], "karangbolong": [9, 9], "pendem": [9, 9], "segaraanakan": [9, 9], "pertamina": [10, 10], "widarapayung": [10, 10], "bantenlama": [10, 10], "bidadari": [10, 10], "pramuka": [10, 10], "cipanas": [10, 10], "pandanwangi": [10, 10], "gedepangrango": [10, 10], "goalpara": [10, 10], "dairyland": [10, 10], "galunggung": [10, 10], "ciremai": [10, 10], "ulundanu": [10, 10], "tanahlot": [10, 10], "uluwatu": [10, 10], "gwk": [10, 10], "melasti": [10, 10], "pandawa": [10, 10], "jimbaran": [10, 10], "kuta": [10, 10], "nusadua": [10, 10], "sanur": [10, 10], "bajrasandhi": [10, 10], "monkeyforest": [10, 10], "tegalalang": [10, 10], "tirtaempul": [10, 10], "besakih": [10, 10], "kintamani": [10, 10], "lempuyang": [10, 10], "amed": [11, 11], "lovina": [11, 11], "jatiluwih": [11, 11], "sekumpul": [11, 11], "menjangan": [11, 11], "penida": [11, 11], "hiu": [11, 11], "karimunkota": [11, 11], "bukitlove": [11, 11], "tanjunggelam": [11, 11], "menjangankecil": [11, 11], "cemarabesar": [11, 11], "cemarakecil": [11, 11], "kemujan": [11, 11], "dewadaru": [11, 11], "rinjani": [11, 11], "trawangan": [11, 11], "meno": [11, 11], "giliair": [11, 11], "senggigi": [11, 11], "mandalika": [11, 11], "merese": [11, 11], "lumbung": [11, 11], "losari": [11, 11], "fortrotterdam": [11, 11], "rammang": [11, 11], "bantimurung": [11, 11], "tongkonan": [11, 11], "masjid99": [11, 11], "samalona": [11, 11], "transstudio": [11, 11], "bunaken": [11, 11], "manadotua": [11, 11], "siladen": [11, 11], "mantehage": [11, 11], "nain": [11, 11], "manadocity": [11, 11], "yesusmemberkati": [11, 11], "banhinkiong": [11, 11], "klabat": [11, 11], "lokon": [11, 11], "mahawu": [11, 11], "tomohon": [12, 12], "linow": [12, 12], "tondano": [12, 12], "bukitkasih": [12, 12], "ekayana": [12, 12], "woloan": [12, 12], "toba": [12, 12], "maimun": [12, 12], "almashun": [12, 12], "tjongafie": [12, 12], "mariamman": [12, 12], "belawan": [12, 12], "bukitlawang": [12, 12], "berastagi": [12, 12], "sibayak": [12, 12], "sinabung": [12, 12], "lumbini": [12, 12], "lingga": [12, 12], "sipisopiso": [12, 12], "samosir": [12, 12], "jamgadang": [12, 12], "masjidrayasumbar": [12, 12], "sianok": [12, 12], "harau": [12, 12], "maninjau": [12, 12], "singkarak": [12, 12], "mentawai": [12, 12], "marapi": [12, 12], "singgalang": [12, 12], "pagaruyung": [12, 12], "airmanis": [12, 12], "sitinurbaya": [12, 12], "ampera": [12, 12], "kutobesak": [12, 12], "kemaro": [12, 12], "masjidagungpalembang": [12, 12], "museumsmb": [12, 12], "jakabaring": [12, 12], "dempo": [12, 12], "komodo": [12, 12], "padar": [12, 12], "pinkbeach": [12, 12], "rinca": [12, 12], "mantapoint": [12, 12], "taka": [12, 12], "kanawa": [12, 12], "kelor": [12, 12], "kalong": [12, 12], "gililawa": [13, 13], "labuanbajo": [13, 13], "waecicu": [13, 13], "batucermin": [13, 13], "rangko": [13, 13], "sylvia": [13, 13], "amelia": [13, 13], "waringin": [13, 13], "parapuar": [13, 13], "piaynemo": [13, 13], "wayag": [13, 13], "arborek": [13, 13], "kabui": [13, 13], "pasirtimbul": [13, 13], "tugupahlawan": [13, 13], "sampoerna": [13, 13], "ambarawa": [7, 7], "keratonsolo": [7, 7], "mangkunegaran": [7, 7], "tjolomadoe": [7, 7], "zayed": [7, 7], "pasargede": [7, 7], "laweyan": [7, 8], "balekambangsolo": [8, 8], "sukuh": [8, 8], "cetho": [8, 8], "grojogansewu": [8, 8], "kemuning": [8, 8], "jumog": [8, 8], "ponggok": [8, 8], "plaosan": [8, 8], "sewu": [8, 8], "rawajombor": [8, 8], "baturraden": [8, 8], "jenggala": [8, 8], "menganti": [8, 8], "jatijajar": [8, 8], "telukpenyu": [8, 8], "nusakambangan": [8, 8], "suwuk": [8, 8], "logending": [8, 8], "petanahan": [8, 8], "guci": [8, 8], "pai": [8, 8], "cacaban": [8, 8], "cantel": [8, 8], "alunaluntegal": [8, 8], "monumenbahari": [8, 8], "purwahamba": [8, 8], "baronhill": [8, 8], "museumbatik": [8, 9], "pasirkencana": [9, 9], "jetayu": [9, 9], "slamaran": [9, 9], "pesindon": [9, 9], "kaumanbatik": [9, 9], "sigandu": [9, 9], "tehpoci": [9, 9], "widuri": [9, 9], "aljami": [9, 9], "mangrovepark": [9, 9], "blackcanyon": [9, 9], "bajing": [9, 9], "linggoasri": [9, 9], "pandansari": [9, 9], "ujungnegoro": [9, 9], "majt": [9, 9], "vanderwijck": [8, 8], "menarateratai": [8, 8], "elingbening": [7, 7], "dusunsemilir": [7, 7], "situgunung": [6, 6], "cimoryriverside": [6, 6], "attaawun": [6, 6], "trans": [4, 4], "angklung": [4, 4], "madaka": [4, 4]};
var _tourScripts={};
function tourScript(file,retry){
  /* Deploy (GitHub Pages) safety: load chunks SEQUENTIALLY after
     tours.js, verify each chunk actually executed (marker global),
     and retry once cache-busted. A stale/missing chunk must never
     surface as "buildXScene is not defined" / "X_SPOTS is not defined". */
  var key=file+(retry?"#retry":"");
  if(_tourScripts[key])return _tourScripts[key];
  _tourScripts[key]=new Promise(function(res,rej){
    var el=document.createElement("script");
    el.src="assets/"+file+"?v="+SF.version+(retry?"&r="+Date.now():"");
    el.onload=function(){
      var ok=file==="tours.js"?!!window.__toursReady
        :!!(window.__chunkLoaded&&window.__chunkLoaded[file]);
      if(ok){
        /* A stale cached chunk may have thrown (and shown #err) before the
           cache-busted retry succeeded — clear that stale overlay. */
        var errEl=document.getElementById("err");
        if(errEl&&/is not defined/.test(errEl.textContent||"")){
          errEl.style.display="none";errEl.textContent="";
        }
        res();
      }
      else if(!retry){delete _tourScripts[key];tourScript(file,true).then(res,rej);}
      else{delete _tourScripts[key];rej(new Error(file+" tidak termuat (deploy/cache)"));}
    };
    el.onerror=function(){
      if(!retry){delete _tourScripts[key];tourScript(file,true).then(res,rej);}
      else{delete _tourScripts[key];rej(new Error(file));}
    };
    document.body.appendChild(el);});
  return _tourScripts[key];
}
function tourChunkFiles(placeId){
  var r=TOUR_CHUNKS[placeId];if(!r)return null;
  var files=[];for(var c=r[0];c<=r[1];c++)if(c>0)files.push("tour-c"+(c<10?"0":"")+c+".js");
  return files;
}
function loadTourFiles(files){
  return tourScript("tours.js").then(function(){
    return files.reduce(function(p,f){
      return p.then(function(){return tourScript(f);});
    },Promise.resolve());
  });
}
function preloadTour(placeId){
  var files=tourChunkFiles(placeId);if(!files)return;
  loadTourFiles(files).catch(function(){});
}
function startVirtualTour(placeId){
  var files=tourChunkFiles(placeId);
  if(!files){placeId="borobudur";files=[];}
  document.getElementById("tourLoadingTitle").textContent="Memuat Virtual Tour\u2026";
  document.getElementById("tourLoadingText").textContent="Mengunduh dunia 3D-nya. Sebentar ya.";
  document.getElementById("tourLoading").classList.add("show");
  loadTourFiles(files).then(function(){
    document.getElementById("tourLoading").classList.remove("show");
    if(window.__startVirtualTourReal)window.__startVirtualTourReal(placeId);
    else toast("Virtual tour belum siap \u2014 ketuk lagi ya.");
  }).catch(function(){
    document.getElementById("tourLoading").classList.remove("show");
    toast("Virtual tour gagal dimuat \u2014 koneksi tersendat, ketuk lagi ya.");
  });
}

var clock=new THREE.Clock();
var tmpV=new THREE.Vector3(),tmpV2=new THREE.Vector3();
function animate(){
  requestAnimationFrame(animate);
  var now0=performance.now();
  if(!tour.active&&now0-(animate._frontAt||0)<33)return;
  animate._frontAt=now0;
  var dt=Math.min(clock.getDelta(),0.05),t=clock.elapsedTime,now=performance.now();
  if(tour.active){
    updateTour(dt,t);
    renderer.shadowMap.needsUpdate=true;
    renderer.render(tour.scene,tour.camera);
    updateTourMarkers();
    return;
  }
  clouds.forEach(function(c,i){c.position.x+=dt*(0.35+i*0.05);if(c.position.x>76)c.position.x=-76;});
  boats.forEach(function(b){
    b.g.position.y=b.baseY+Math.sin(t*1.4+b.phase)*0.09;
    b.g.rotation.z=Math.sin(t*1.1+b.phase)*0.05;
    b.g.position.x+=Math.sin(b.g.rotation.y)*dt*0.55;
    b.g.position.z+=Math.cos(b.g.rotation.y)*dt*0.55;
    if(Math.abs(b.g.position.x)>66||Math.abs(b.g.position.z)>44)b.g.rotation.y+=Math.PI;
  });
  ORDER.forEach(function(id){
    var o=regionObjs[id];
    if(REDUCED)o.pop=o.target;
    else if(o.pop!==o.target){
      var k=Math.max(0,Math.min(1,(now-(o.start||0))/(o.dur||750)));
      o.pop=(o.from||0)+(o.target-(o.from||0))*k;
    }
    var sc=easeOutBack(Math.max(0,Math.min(1,o.pop)));
    o.root.visible=o.pop>0.015;
    o.root.position.y=0.5-(1-o.pop)*3.4;
    o.root.scale.set(0.72+0.28*sc,Math.max(0.001,sc),0.72+0.28*sc);
    o.disc.visible=o.pop>0.015;
    o.disc.position.y=0.28-(1-o.pop)*1.5;
    var ds=0.55+0.45*o.pop;o.disc.scale.set(ds,1,ds);
    /* expand wilayah */
    if(REDUCED)o.expand=o.expandTarget;
    else if(o.expand!==o.expandTarget){
      var ek=Math.max(0,Math.min(1,(now-o.expandStart)/700));
      o.expand=o.expandFrom+(o.expandTarget-o.expandFrom)*ek;
    }
    var ex=o.expand;
    o.platWrap.visible=ex>0.02&&o.pop>0.4;
    o.subGroup.visible=ex>0.02&&o.pop>0.4;
    if(o.platWrap.visible){
      var ps=0.35+0.65*easeOutBack(Math.max(0,Math.min(1,ex)));
      o.platWrap.scale.set(ps,1,ps);
      o.platWrap.position.y=-(1-ex)*0.9;
    }
    if(o.subGroup.visible){
      o.subObjs.forEach(function(so){
        var sk=REDUCED?ex:Math.max(0,Math.min(1,(now-o.expandStart-so.delay)/620));
        if(o.expandTarget===0)sk=ex;
        var ssc=easeOutBack(sk);
        so.holder.visible=sk>0.02;
        so.holder.position.y=-(1-sk)*2.6;
        so.holder.scale.set(0.6+0.4*ssc,Math.max(0.001,ssc),0.6+0.4*ssc);
      });
    }
  });

  if(travel){
    travel.t+=dt/travel.dur;
    var k=Math.min(1,travel.t),e=ease(k);
    document.getElementById("travelFill").style.width=Math.round(k*100)+"%";
    if(travel.overview){
      camPos.lerpVectors(travel.fromCam,travel.toCam,e);
      camLook.lerpVectors(travel.fromLook,travel.toLook,e);
    }else{
      var p=travel.curve.getPoint(e);
      var ahead=travel.curve.getPoint(Math.min(1,e+0.03));
      var bob=REDUCED?0:Math.abs(Math.sin(t*9))*0.14;
      avatar.position.set(p.x,p.y+bob,p.z);
      tmpV.subVectors(ahead,p);
      if(tmpV.lengthSq()>0.0001)avatar.rotation.y=Math.atan2(tmpV.x,tmpV.z);
      var swing=REDUCED?0:Math.sin(t*9)*0.75;
      avLegL.rotation.x=swing;avLegR.rotation.x=-swing;
      avArmL.rotation.x=-swing*0.8;avArmR.rotation.x=swing*0.8;
      avBody.rotation.z=REDUCED?0:Math.sin(t*9)*0.05;
      tmpV2.copy(tmpV).normalize();
      var follow=new THREE.Vector3(
        avatar.position.x-tmpV2.x*10.5,avatar.position.y+5.6,avatar.position.z-tmpV2.z*10.5);
      var blend=ease(Math.min(1,Math.max(0,(k-0.78)/0.22)));
      follow.lerp(travel.cam.pos,blend);
      camPos.lerp(follow,1-Math.pow(0.0018,dt));
      var lookTarget=new THREE.Vector3(
        avatar.position.x+tmpV2.x*7,avatar.position.y+1.6,avatar.position.z+tmpV2.z*7);
      lookTarget.lerp(travel.cam.look,blend);
      camLook.lerp(lookTarget,1-Math.pow(0.0018,dt));
    }
    if(k>=1)finishTravel();
  }else{
    avLegL.rotation.x*=0.85;avLegR.rotation.x*=0.85;
    avArmL.rotation.x=Math.sin(t*1.7)*0.09;
    avArmR.rotation.x=-0.5+Math.sin(t*2.6)*0.38;
    avBody.position.y=0.72+(REDUCED?0:Math.sin(t*2.2)*0.035);
  }
  tmpV.copy(camPos).sub(camLook);
  var len=tmpV.length()*userZoom;
  var theta=Math.atan2(tmpV.x,tmpV.z)+userYaw;
  var phi=Math.acos(Math.max(-1,Math.min(1,tmpV.y/tmpV.length())))-userPitch;
  phi=Math.max(0.18,Math.min(1.45,phi));
  camera.position.set(
    camLook.x+len*Math.sin(phi)*Math.sin(theta),
    camLook.y+len*Math.cos(phi),
    camLook.z+len*Math.sin(phi)*Math.cos(theta));
  camera.lookAt(camLook);
  if(travel||state.expanded&&regionObjs[state.expanded]&&regionObjs[state.expanded].expand!==regionObjs[state.expanded].expandTarget||now-(animate._shadowAt||0)>700){
    renderer.shadowMap.needsUpdate=true;animate._shadowAt=now;}
  renderer.render(scene,camera);
  if(travel||now-(animate._pinAt||0)>90){updatePins();animate._pinAt=now;}
}
var _lastResizeWH=[innerWidth,innerHeight];
window.addEventListener("resize",function(){fitFov();renderer.setPixelRatio(1);renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.needsUpdate=true;
  if(Math.abs(innerWidth-_lastResizeWH[0])>40||Math.abs(innerHeight-_lastResizeWH[1])>120){
    _lastResizeWH=[innerWidth,innerHeight];
    if(!state.expanded&&!travel&&!tour.active){
      var ovR=overviewCam();camPos.copy(ovR.pos);camLook.copy(ovR.look);
      userZoom=1;userYaw=0;userPitch=0;
    }
  }
  if(tour.camera){tour.camera.aspect=innerWidth/innerHeight;tour.camera.updateProjectionMatrix();}
  if(tour.active&&document.getElementById("tourBigMap").classList.contains("show"))drawBigMap();});

/* boot: Open Trip tampil pertama */
setNav();
applyMode("open");
renderMode("open");
var _ovBoot=overviewCam();camPos.copy(_ovBoot.pos);camLook.copy(_ovBoot.look);
animate();
setTimeout(function(){toast("Destinasi Open Trip muncul! Ketuk pin ber-badge untuk membuka wilayahnya.");},700);
