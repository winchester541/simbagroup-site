/* Simba Trip front v3: every other region opens into its real regency outline, with all its places at their real spots,
   each place drawn with the detailed kit (3 detail levels). Loaded after first paint. Data: real ADM2 outlines (geoBoundaries,
   simplified) and place coordinates (research list + OpenStreetMap lookups), in a 0..800 frame per region. */
window.SimbaFrontRegions=function(ctx){
  "use strict";
  var THREE=ctx.THREE,REGIONS=ctx.REGIONS,regionObjs=ctx.regionObjs,sfBake=ctx.sfBake,LOWFX=ctx.LOWFX,renderer=ctx.renderer,state=ctx.state,
      camLook=ctx.camLook,avatar=ctx.avatar,subPinEls=ctx.subPinEls,placePin=ctx.placePin,buildLandmark=ctx.buildLandmark,ORDER=ctx.ORDER,SF=ctx.SF,KIT=ctx.KIT;
  var DATA={"dieng":{"f":[800,468],"km":120,"u":[["Banjarnegara",1,["gh1q3d736d576h19l14bch1339l10di191n1i1ea8e743g1f33a668m1l160i193b631143376187304d0540ek1eo2b85m1885c4e5ab68i14i2l129e6k112dl2fg1b6h1m1j1ar1m134d"]],["Magelang",1,["ih2qbbh15p19319n175g1n1e95b63a05b3h26n139q16c5a3s18i1k11aq1cem11o1465621k16ag1p1o2r1eh1g19h2do1d6f"]],["Wonosobo",1,["gcub4i16af6182ecei16696209m1j1138487i122463a21g16881288119a51b824p1695bap1j2j21p1j2j27i1l149s1l1k15i1fcm2g11ej12d51a"]],["Temanggung",0,["qh1u3k4q5m48m3t10l1p1l19t1l3p1q1r1p26l5m3"]]],"p":[[414,119],[408,103],[402,95],[400,104],[539,270],[443,154],[523,262],[406,101]],"n":["Bukit Sikunir","Telaga Warna","Candi Arjuna","Kawah Sikidang","Nepal van Java","Telaga Menjer","Silancur Highland","Batu Pandang Ratapan Angin"]},"bandung":{"f":[800,675],"km":83,"u":[["Bandung",1,["kp1q5f15g19477n12p1o16i141462384a71681ee6d402a8584h1i22af6t45f7bl191321c849a06bc911g1746c3o1j15f6542a9a0e98l11b7n102i2r2u108k31eo1o12g2em10436283e4o13a483g1i1c46i1a06584cbek1a5m146d53cfj1b1dg1b59cl1k1229c483ad1p1g174h1s19i226915d41v1b787a129d058t14b316h2bh104p2bf1d6t1"]],["Bandung Barat",1,["kfma9f6f4115a3154b800aa61c86i1v14g18746452660g1h1o1188c72h1b7d4bft1079b02h153b07a8m151b2f99bj15p1p1h10b796f53ah110e966650ce60f3a67104447346332432556015b46531582953463a48724016k1c2a34422k18447645o1d07cb4bcp2a06j1e3c46328i19q1u1207k10o1q16443444co10c8m12a70da91963g15k164n15b832fa2m1r1732b"]],["Kota Bandung",1,["uj1o795783f5e981a26d0ae3ed0cg1g18u46g1519i1h2737619305edd722598731435325h145"]],["Kota Cimahi",0,["kg1qac65v1e0l1p2n1g3q1k1"]]],"p":[[235,513],[465,79],[465,133],[463,149],[496,96],[465,133],[424,109],[505,226],[485,254],[414,528],[456,246]],"n":["Kawah Putih Ciwidey","Tangkuban Parahu","Farmhouse Lembang","Great Asia Africa","Orchid Forest Cikole","Floating Market Lembang","Dusun Bambu","Saung Angklung Udjo","Trans Studio Bandung","Pangalengan","Jalan Braga"]},"karimunjawa":{"f":[800,600],"km":30,"u":[["Pulau Karimunjawa",1,["qaucg2n2g3j1m33s28q2k1q1m2h1q2v1s2t1m2l1k1fp1p1l2n2l2n2p1"]],["Pulau Kemujan",1,["mm1q8dn1m15fr1o155t1o1n1k20o1g23s2j1g2v1e"]],["Pulau Menjangan Besar",1,["oj1sm11i15g19ab4b3997f1h12h18da9c3c4aa6e"]],["Pulau Menjangan Kecil",1,["megn11g15e789493975d1f2d6da7a3a4886e"]],["Pulau Cemara Besar",1,["q7o53e9ch1ah12j11f9bb3d4fcbg17k13i14i18ac"]],["Pulau Cemara Kecil",1,["s7ka1c9ad8f2f1d7993b4ba9e7g11g12e8aa"]],["Pulau Sintok",0,["kh2o61a78b6b0d0b577192987c5e1c2c688"]],["Pulau Cilik",0,["qh2od185874b2919357172767a3a1c28468"]]],"p":[[422,547],[484,445],[420,368],[291,304],[306,553],[107,131],[123,246],[537,175],[625,103]],"n":["Penangkaran Hiu Menjangan Besar","Pulau Karimunjawa & Kota Pelabuhan","Bukit Love & Joko Tuo","Pantai Tanjung Gelam","Pulau Menjangan Kecil","Pulau Cemara Besar","Pulau Cemara Kecil & Gosong Cemara","Kemujan & Hutan Mangrove","Bandara Dewadaru"]},"malang":{"f":[800,539],"km":149,"u":[["Kota Batu",1,["g7s4f3be928s17q2e7q1163bb0p1ah15b"]],["Kota Malang",1,["o8i9945128b0a448524470a42a41148aa0ep1d74517b5"]],["Malang",1,["s1gk16a6124a0a8s20k18466188m1di126d88818b46230c6346a3076883ad9947917f44495j28j1075137eh117655523l25b5bn1d71b94j17r1f9i10q1cc54p12d88p27r176d598h1976f18c0e404e7m1o1cu1h1eo19i21i2d89094884e540q17i1"]],["Pasuruan",1,["m7o5g3o1a32ce8co1c6m26851dm2h24t1i1h150l1l1j149d7k1f635235009c3bf9159v18917930b61cda0k1j1s16c"]],["Probolinggo",1,["ug2ma556b7r129554305bfa9r27j1g1h1433ded176951b34310q13138559227736l19635d11752bg13u1l2i22e9aa8g1960k1i149e044c5o1j10bg14634cm12co10ea525m1ac129i1acbi1346c773"]],["Kota Pasuruan",0,["mg1u1v120ek16cl1"]],["Lumajang",0,["mq1gcbl2p1dv4s2j1h1p18h1g2ai19u3g1s1m3j1q584t1q1r17j3"]]],"p":[[137,199],[142,204],[97,179],[142,170],[392,237],[143,204],[155,209],[141,163],[112,202],[129,220],[206,261],[149,512],[224,89],[435,182]],"n":["Museum Angkut","Jatim Park 2","Santera de Laponte","Petik Apel","Bromo (dari Malang)","Jatim Park 1","Jatim Park 3","Selecta","Coban Rondo","Coban Rais","Kampung Jodipan","Pantai Balekambang","Taman Safari Prigen","Madakaripura"]},"bromo":{"f":[800,611],"km":118,"u":[["Lumajang",1,["qo1kf1h1ft1p115h176j130et1s1519855f05ebdd7519af03a3048h1m14a842cbm18g35c33ak1a20ea8adg3j1o12g33q2c8j13j1a9a18917851b572f9f8b"]],["Pasuruan",1,["6g78268g3k1c32ea406804i1cce8i38871h1i3r24j2m1l171dh1d9h16719fbo1h185525700d21e1735ff33bp2cb19d50f83c24h1c4i138n1i26g1"]],["Probolinggo",1,["sg2id556fbj26b976317dj1cdl37n1i1p1433h1i1927398b93d36532i2515857149029952b6319585155f33752fk13k2h3s22i1bccac1a962e8ce6dg1066a762u1r10dk14856i1q12g1u12i1c7278881a8i130bo1cg1fk11668781333415"]]],"p":[[283,300],[299,272],[274,312],[281,329],[257,519],[281,329]],"n":["Gunung Bromo","Penanjakan","Pasir Berbisik","Savana Teletubbies","Tumpak Sewu","Savana Lembah Watangan"]},"bali":{"f":[800,586],"km":153,"u":[["Bali",1,["ao2m1fg2cg66q54g55m56g4o1m2g2au1l1o2j2g2l3u1l3g2fg16m19g2l1g2v18v176n1g1faf5l1fn1p2fp4n1r4l2p2n3l1l3"]],["Nusa Penida",1,["mp1gj1g2dq26g1o1l1s1v24p1j1","mo1ih1k136g1l14"]]],"p":[[456,152],[408,393],[408,539],[456,522],[464,545],[480,545],[448,510],[456,463],[488,516],[512,434],[488,428],[512,322],[520,264],[544,252],[624,223],[560,141],[728,234],[744,193],[376,76],[432,223],[464,88],[48,64],[640,469]],"n":["Ulun Danu Beratan","Tanah Lot","Uluwatu","GWK","Pantai Melasti","Pantai Pandawa","Jimbaran","Kuta","Nusa Dua","Sanur","Denpasar & Bajra Sandhi","Ubud Monkey Forest","Tegalalang","Tirta Empul","Besakih","Kintamani & Batur","Lempuyang","Amed","Lovina","Jatiluwih","Sekumpul","Menjangan & Gilimanuk","Nusa Penida"]},"bajo":{"f":[800,520],"km":113,"u":[["Pulau Komodo",1,["2k4u1bg2eck29g2g1k2h1g2ao2p1o2h29p1t2eh3h1l38l2"]],["Pulau Padar",1,["o8keq17k1g1u1b8o1h1o1cq1r1ar1dn187h2i1h1"]],["Pulau Rinca",1,["seufo2du26o2ceu1n1u1t2ar25t1r1"]],["Flores Barat",1,["iu11o700ul1n60j1r3er3k2h35n2l1t1fn29h2"]],["Gili Lawa",1,["o6m25cd4b4f0b72b2989g11c6a6"]],["Pulau Kelor",1,["ss1ka7a9698d15b190b89e0a4c6"]],["Pulau Kanawa",1,["gr1k47a78d6d577590be5e0e0e6"]],["Pulau Kalong",1,["io1mc3a5ad2b5759949e5c1e0a8"]],["Pulau Siaba",1,["ij1q30a7af0b3d55989c3c5g106a"]],["Pulau Sebayur",1,["um1o10ab6d0d1d3198985e5e468"]]],"p":[[264,387],[54,216],[159,321],[444,411],[762,171],[822,291],[648,246],[603,102],[309,162],[543,297],[423,87],[510,36],[108,57]],"n":["Pulau Padar","Pulau Komodo","Pink Beach","Pulau Rinca","Pelabuhan Labuan Bajo","Puncak Waringin","Pulau Kelor","Pulau Kanawa","Taka Makassar & Manta Point","Pulau Kalong","Pulau Siaba","Pulau Sebayur","Gili Lawa"]},"rajaampat":{"f":[700,800],"km":240,"u":[["Waigeo",1,["kem6m1l2k2n1g37k36s2m1k1i27s2p1i2l2g1l25j14bp2bp25l1do18u2ag2v15l1n1fp1"]],["Misool",1,["m1gv1o1p1u27m34k36s2i1eu1fq1v2cp31r37r2j1","qg1mv1c5a64a38d4b507","mh1gh2c81c58d2973bc7","qg1qj20ab8d35509a7e4","mdil2d2d07b8ba1e08c","o8ql2935ba7c3c62a3a","g4mk22965e1a81a56d2","s1oi285c2462ab6b335"]],["Wayag",1,["o253ad8f5355bcbe2e2","i41h12d37d8dc3e1g1c3e","u4a755bc9c1c44a0cb6","cs14da3e3g1c1c58f8b7","q3o1a5e6482ad8b1735b","k62c8181ab493976965","u440edef3b37d8dg13g10"]],["Pianemo",1,["o5if555bc9c1c44a0cd6","q6ud4da3e3g1c1c58f8b7","g9gea5c64828bab17559","i7gg1e60a3ab6d3794987","iaug10a98b171596bc0c1","g9mg1f4f2bd4b87g15g1a4c"]],["Batanta",0,["sg1mj1u1l1g33o2cco1j2i1j31v17"]],["Salawati",0,["uk1mq1s1r1g33m2i18u1h2g1h31t17"]]],"p":[[192,375],[84,21],[534,156],[553,270],[210,762]],"n":["Pianemo (Piaynemo)","Wayag","Waigeo & Teluk Mayalibit","Waisai","Misool"]},"banten":{"f":[620,800],"km":204,"u":[["Kota Cilegon",1,["uegg1c28015e23a62cd295319752fde2g1l1k1"]],["Lampung Selatan",1,["o4m6i1u1i18ee478018aa1m1a8q142g141k1t11l1an2507c795875743d710fd30bb2564j2359b56d209c009f543d05859765db1h18384e939ek16caa746811461ai13aai132","u5ih1413306"]],["Lebak",1,["go1ol175l12b952335435f218523q15275b8bk10cdi12o17a531g1566c16601581g20m1k1m2e28g1624o110p1c92dq1dh159j10p17l10h1a0477l1"]],["Pandeglang",1,["mj1mk129b29730dc9059905cbh136d04i17i3bcf6b729729m10i15a7206h1e289k1903fb7459l1b608h1k1f38e0ca26ba0m184663c8g12o29u14u11255b652f64890b37g1l10bi1p1k124p16169","s2ms1262331","g3qo1d21673n1o14144ad406c7c46ad826h2"]],["Kota Serang",0,["kk1mfj12n1u2u241j3"]],["Serang",0,["uegg1r1o3u3ai1bk2m1k36h1t4k1b5bp237g3a6fk1l2do1n2l1r25o3l27"]]],"p":[[339,389],[317,494],[244,573],[526,792],[70,686],[491,616],[140,407]],"n":["Pantai Anyer","Pantai Carita","Tanjung Lesung","Pantai Sawarna","Ujung Kulon","Baduy","Krakatau"]},"jakarta":{"f":[657,800],"km":95,"u":[["Kota Jakarta Barat",1,["oegj1f288520k2m1c3k1m222b80ab7fi103f337206f2p1ddh1"]],["Kota Jakarta Pusat",1,["qh1mn14ec945k123383814h1b7b203d54g1h108g1bc"]],["Kota Jakarta Timur",1,["qo1ml1h1415b62er1b1g1f64a402e7e28548k1d62c812aa06am132l2513n1a5e02fcb4v1"]],["Kota Jakarta Utara",1,["oo1ui1t18531615700615160718091c155c49j1cd5363h15a29313cb7j103594ei1q1eg11058124808604c1m1i1g141dc526i131n2"]],["Kota Bekasi",0,["qo1gm1h1i3n16ci2dk3s1h1cp2i1o2u1j2fj1g1j15t1l2f"]],["Kota Depok",0,["om1su1b0ah1j12h1j1j2g18t1h125o1v16cu2m3eg1fk1cm1l2"]],["Kota Jakarta Selatan",0,["oj1qs1et4t44o1q3k109u1u1d"]],["Kota Tangerang",0,["odij1v14j3s3o5i18g1q13h1f4j1l1b1t2"]],["Kota Tangerang Selatan",0,["uemt1g25dv3l4b8k5s21"]],["Tangerang",0,["icot17h5l3r1k3j3m37dp2h2dj2i1v1dn1m1j3bt2o1i2o3h1m2s1i5k2p16u1q124h1q2o1k20"]]],"p":[[443,494],[456,531],[520,651],[460,483],[459,526],[258,234],[155,177],[223,40]],"n":["Kota Tua","Monas","TMII","Ancol & Dufan","Masjid Istiqlal","Pulau Pari","Pulau Tidung","Pulau Harapan"]},"bogor":{"f":[736,800],"km":134,"u":[["Bogor",1,["ih1s15059402b557u1b81c963cb017ba07d415l107h2n3059r156a743314914b77h1k14i18a34627af04e3eci20o2g1u1q16m1j16ck14a127e6k1bi1g1u3ec9c26f441d6759q13k26g1d42g136ff95b5h12bh3j1194533b8dj1"]],["Cianjur",1,["up1mm11793dft146f592bedq15k1f81271714515n1d5179i14l1a150155605a07119e2fb632j1ff5g1f431fej25p146a582a309i1ce6k1cc18880e8a71566e3g1d1d9dq11m1ca388a348c18786c3cb218751c737a135403d4dg15206600ao23i6cu3eg42e61j16h1i174j1bt18fl12h299dv1205s1h11j1"]],["Sukabumi",1,["k4scbcr1e1i1fi14a584g1k1bu16c82g2l2g23a8a36n10185624544c584814aa4m147c0k16g1eg14m6a09500561efe304632489842b8627c14b5b87277b4379479519ah267o1c830b5d6582790d7727df3ffh1925892j3fh1fj1cd51892j135bl1k1"]],["Kota Bogor",0,["kbs5j1o1o1s17cg2a1t2p1r1"]],["Kota Sukabumi",0,["gfmg1h1k2k271l1f5"]]],"p":[[384,278],[283,196],[334,234],[365,352],[53,630],[453,460]],"n":["Taman Safari Bogor","Kebun Raya Bogor","Cimory Dairyland","Situ Gunung","Geopark Ciletuh","Situs Gunung Padang"]},"garut":{"f":[800,526],"km":171,"u":[["Garut",1,["u4q97cao13ed81u1g1446q2co1k16eo26864ak12ah13v18337652r11l1fbg1b7di15edg116l13ba7841d67bb3df6r2h10876640e8016p12de3k1j145a469428a65g1f259h1617dbr12"]],["Pangandaran",1,["mp1gf33321590dc1ca40s14638d46674401m1aci20i174b3dg19i216418642357a7u14048305l1j18h1dv13415h124a3en1a9356398133f4h1b"]],["Tasikmalaya",1,["um1ob70344296645g1b198310h1bj1453980650j2af0b9592bb1q173984c5m1f2deh168efcg1c2m11s15648744g27g1k9s1792l1308355e347350r1932beba026c1710l1736b15l1095"]],["Bandung",0,["sa0r2i1o2c7m1t20h1fh1i3h10bm1r13j1i2iak26h3k13ev1g27dj1a9n301h3"]],["Ciamis",0,["mo1q5p43i1abs3s4i24s2q2i13cg258t1k146fh1r1h2u1h2j1q1dcp2j4j3"]],["Kota Banjar",0,["mu1sbl29t1i1k2m1g2t1"]],["Kota Tasikmalaya",0,["kk1gad6g1o3m15i1v1p2n1"]]],"p":[[723,462],[248,263],[255,212],[636,482],[664,436],[383,286]],"n":["Pantai Pangandaran","Gunung Papandayan","Darajat Pass","Green Canyon","Citumang","Kampung Naga"]},"cirebonvac":{"f":[800,678],"km":89,"u":[["Cirebon",1,["st1oh159ab33804da4k1v12j1413j1en1f226d82a7ct1g1d5b2h155n1f95a74h135bf29a0c58972f9da7801j144873j149bj21h3d4h1g13850ba511r195t2o15efe3g1g123i2c46c5a8c784ae4cg1a3m102aa0056645i125k1643g1c418a016c2g2e83g1ac58a9a2284ab06m186c3m1c86da50r1"]],["Kota Cirebon",1,["um1q9dn112237b78332k17098ae1g1a8ap1m15"]],["Kuningan",1,["qt1oj1725eb74l15bl17059c7311a979b6f974v1db1259027b34f536j1h113655069039j10542a7i14q23s19g11g26a3i2k1c1280cg1o10a8a04a3a604832eae00bc587s17g1ac2e3k1n1s11aj25f2580077dd5"]],["Majalengka",1,["kekn14h2592v1af4j23h28p113710575h178d7b675db34h2f1375ab912420470574br2bfo171b4771n19045799el1a0q1f638622aa206e4i1o1e0g1c9k144604g19c444i103a20c600a643a84631c413868v1s13k1j1s1i1m18335g104645e1c8k37ca4981c46a"]]],"p":[[527,210],[498,221],[463,185],[477,397],[295,385],[371,479]],"n":["Keraton Kasepuhan","Goa Sunyaragi","Batik Trusmi","Telaga Biru Cicerem","Terasering Panyaweuyan","Waduk Darma"]},"tegal":{"f":[800,438],"km":150,"u":[["Batang",1,["gu1uao1r21j1g15ed0f736353h14p21v3j17o174cc286026814s17c26a06k1k1a43c443c6"]],["Kota Pekalongan",1,["gp1s2h151a520g18026838n1"]],["Kota Tegal",1,["m9k3m1403606fn11781a"]],["Tegal",1,["ocic43533j2a1al1e78n1g1d3beh137t14v13b55g15004l130q237d62658287056706g118924aa5q168d4ebeacc0ecc13ae7"]],["Brebes",0,["qbqc49v2j18t17en27u1n3i12ar3bh2n3s1j2p1v1g4ak4v1s1k8q4k3h2"]],["Pekalongan",0,["ir1kan1p14p2p2v1ap1r13r2q4k1m5q2r1i2as1b"]],["Pemalang",0,["gdicm5h2i2s1h1v4u2n4t1t1j4k25m2p3m4es2"]],["Purbalingga",0,["sk1icl2h2dg1n4g1s2q45m1q4d1di139v1o1bh1h1"]]],"p":[[274,263],[264,56],[175,27],[577,76],[669,93]],"n":["Guci","Pantai Alam Indah","Mangrove Pandansari","Museum Batik Pekalongan","Pantai Ujungnegoro"]},"purwokerto":{"f":[800,570],"km":105,"u":[["Banyumas",1,["og1ob7338952942655f99h2p4fj1f2h1c91f444b464h169i190585d54r109q1762c3c78d26ea5q143c8ei161am18a14am32410bg12o2k11g1m3cce6b84m1h1h1r1ab07f4l1d1h1"]],["Kebumen",1,["gj1kd089ci1s1h1g1d03a6478a63g2c826438223g13i12k4ag7s1636r15h2f1156f5da90h17870f59f1l1k197b0f35980470j1e959277bcd8f378p170398n1634"]],["Purbalingga",0,["sm1g3v1dl1h2h1m1n6m1s3s65u1o6j11j1q15br2k16cn1p1p1"]]],"p":[[287,128],[456,432],[441,518],[529,373]],"n":["Baturraden","Goa Jatijajar","Pantai Menganti","Benteng Van Der Wijck"]},"semarang":{"f":[576,800],"km":63,"u":[["Kota Semarang",1,["mc0h1618333424bb4c51465b96b3041156059682d0f0l2fb25a681871148cb46a521466b43g2o166a4i2c6e7468709ak1c26d2ei146304g178bm1129m16m1h1df163161576d808d3771a92v1159225h1599"]],["Semarang",1,["gm1gh1d30f53j18db14b506703f67408p1b159n1215d545716515t1fb01al127cf80354h131d5e5372544a1i2k190461k1g1h283448d35g105p20b5269204l136k1800e621g1c2o2o226d6g1416g3e1a4880ccag3o1i2m1p2k1506c2a10484346g1o13a83644611h1a51e404717628k1a216f916604e93k1i1326008u104483a6407b89l1175i1fn1637c54939412b3d75et10b6555p18bh12l1i1133601f42a5br14d"]],["Hutan",0,["q5gdh10een1cm1k1k1n1i27v2d"]],["Kota Salatiga",0,["udkl1h148q4u1c6n1g13bt3t10"]]],"p":[[222,74],[246,52],[206,91],[254,436],[289,494],[127,394],[246,454],[273,74],[214,472],[264,508]],"n":["Lawang Sewu","Kota Lama Semarang","Sam Poo Kong","Dusun Semilir","Saloka Theme Park","Candi Gedong Songo","Eling Bening","Masjid Agung Jawa Tengah","Museum Kereta Api Ambarawa","Rawa Pening"]},"solo":{"f":[800,317],"km":108,"u":[["Karanganyar",1,["mk1k2u1e3cs183g1m140s188563o1a3440i165c485828c2dg1582a706edo156j10h2bb9f1j1977ab0710d7138704e30r17r1dj2337l19b26i2","gh1g3s242993h11l1646"]],["Klaten",1,["qg1s473p10l191ad1da0e5024db63h1b7ff56ei1s6a4cec145c43am2766894236k12cn160g1n10h161196013400343j1325b309l11"]],["Kota Surakarta",1,["uj1q21ad1028816c18cc1eh12575l1776"]],["Kota Yogyakarta",0,["i6mbn1b0i2s143p1"]],["Sleman",0,["mauceh1t1h1n1p7t7s6aq2s1h12s1i2l2m2c4s1i33"]],["Sukoharjo",0,["qg1s4k3q1v2k5o1i1s1j1o1eel2g2i1ej37j2l134fr17n1eh3t1bu1"]]],"p":[[500,101],[496,91],[436,64],[748,141],[769,115],[746,171],[342,129],[236,235],[226,238]],"n":["Keraton Solo","Pura Mangkunegaran","De Tjolomadoe","Candi Sukuh","Candi Cetho","Grojogan Sewu","Umbul Ponggok","Candi Plaosan","Candi Sewu"]},"lamonganvac":{"f":[800,518],"km":109,"u":[["Lamongan",1,["mh1ol1e0o3h1m18q2b44cbs1b2h193ch181cbq170dh134h1a049i1515cj1529714b967f025h1807b0j19d44h1s150l1cb37b5fad79455h185598r11p1c6ac46g35aa41i104f4530cb606617o131bi11ch1a2o2563aae3e"]],["Tuban",1,["s1g8g164m1k1816cao21g141261i1g12823o18c10ecfc84a6p1a83b6353810b668316m192ck10162645c23460c50b64g13032h193699j37059n14n29l1r1h1h295n2i1p14n2fp11d77c157a2i1d8933c2k1784414d2160ei188c"]]],"p":[[644,93],[643,94],[396,119],[195,251]],"n":["Wisata Bahari Lamongan","Maharani Zoo","Goa Akbar","Air Terjun Nglirip"]},"surabayavac":{"f":[508,800],"km":229,"u":[["Bangkalan",1,["scgj1n13j38dm1dc911a863g186k23u2c6317a105631h1634bb019612b"]],["Gresik",1,["k5un143379761508h1dn1076039343951766476h173i1d21am120483843464803cf8088208l1a584a9662m171k168o2b0b5329b905i11","g6453h1abe2ac20447e6a72h11551"]],["Kota Surabaya",1,["k5oq1c5u126fj1l1d2165053453603h124c841a642a"]],["Pamekasan",1,["gl1ui1n22v1m30e611g12528s1228c54h1ef7925518507af17"]],["Mojokerto",0,["q2mr13r1l2i10m1i129m1o1s3u1bo1t2l3r1a9"]],["Sampang",0,["mbio1q527t1g2l3r501q3j1o1"]],["Sidoarjo",0,["q2mr19am3s1o36h1p16l2n5k1"]]],"p":[[156,593],[155,587],[156,612],[154,575],[169,529],[662,575],[126,29],[161,600],[172,564],[462,550]],"n":["Tugu Pahlawan","House of Sampoerna","Kebun Binatang Surabaya","Surabaya North Quay","Bukit Jaddih","Gili Labak","Pulau Bawean","Monumen Kapal Selam","Jembatan Suramadu","Api Tak Kunjung Padam"]},"blitar":{"f":[710,800],"km":85,"u":[["Blitar",1,["mo1ih28p1830r2897d29b505g19e04405a0g192b1h38h12t18bn1p2j3g2j1bn1554h5q1t2213900e30p10n16r111cd9eg2ea3e6ao3i1a5k1a3o190fk1j2d3q26o13e6a3g1q12i13a243e8858a8123k240ao1264g1bk168768802863"]],["Kediri",1,["im1ueen2570f700r1dj1u14e9c4aca0i1bh16h4h2v10r1r127l1l1dl1t137b7m2fo10g1bel123q1935j1713r1j13h1u1fal3k372bk14g1k18m1m1es1g2aa5au1cc2bs12o15q10400da024u21i5p163"]],["Kota Blitar",0,["ug1mk1j2k1g1k2u1t19p1"]],["Kota Kediri",0,["u8u7v1i12i1u4m28n1n3h3"]]],"p":[[395,518],[390,595],[429,447],[532,356],[278,238]],"n":["Makam Bung Karno","Kampung Coklat","Candi Penataran","Gunung Kelud","Simpang Lima Gumul"]},"pacitan":{"f":[800,597],"km":126,"u":[["Pacitan",1,["qg1sbb6db9859d2342g1b26m13m153940f71342ef8j10j17j1s13q14eu1e418a8364m130b608656k1814a6a5a2a744g198428633161c865a44348a0477ba939a107j130bf9635j1ad752j1d53dj10"]],["Ponorogo",1,["sl1i7p46es194bk2k104ee81i1869e6k150g1e0c6166e3e6414t1i102b8533i158bi17c80h143b3256562c54h1k11680563493369dfp169h173r14bet11h1b92"]],["Sukoharjo",0,["0q1u2o1p2m4k1g1o1fk1aev1q1g1ct2l1t2n17j1cr2p19q1"]],["Trenggalek",0,["mk1ql1m116q1q402ek2ec5h1fal1i1q1g17h2l4ah1m3fr2j21h4h3u16g2t10v1o2h103u1h2a0m2"]],["Wonogiri",0,["s3oj1k240n2k1r1o28i1p18i1g10ch4m38o1p2dj3v3bh3g2j253h1bm1h2b5s1r17fs6k2i5"]]],"p":[[169,484],[180,432],[189,494],[207,453],[641,178]],"n":["Pantai Klayar","Goa Gong","Pantai Watu Karung","Sungai Maron","Telaga Ngebel"]},"banyuwangi":{"f":[800,708],"km":148,"u":[["Banyuwangi",1,["us1k852p2l132r1o2ao1ba1abad7r1a51j2q1582cb83k128786g1a6dg17bd85q16a7eg10ca87808a047246e5240581cm147a245i3c4fc1q1ai1i12ebeo24m2ci176dbp1l13dd9a53bn10n17p13g254518j1535j1ap3af3d8j10bcn11j3"]],["Jember",1,["mj1kddn1r2l1b8754ah1034b79a7ff35h1f45635h14bcj190a72j1355h1m18e1c6g19i1fa2g15g1m1i1ck1i17g104es18636863g182g1g112669421g183248127e3641m1426d2c8d596p1e78cef955f87174j1e939i2t1","g1il1d818c8q23895057h21"]],["Situbondo",1,["us1k805g1b3f459fp1h1h14d3l1j1b853j12f3p1n2p1i17c313ap17d4fg1b4h1bj1cp199aci1063268188u15c66m2h28j2k1666c167k1465628bg1667m10646q28e6i2i19k18aj1k1l1s2m161"]],["Bondowoso",0,["un1q9l22p1t5l6o1p1b7k2l2i2i3q2s3j1o3u2k4dej19n1"]]],"p":[[584,273],[664,145],[551,475],[454,598],[677,608],[173,499],[355,516]],"n":["Kawah Ijen","Baluran","De Djawatan","Pulau Merah","Alas Purwo","Pantai Papuma","Meru Betiri"]},"lombok":{"f":[800,760],"km":85,"u":[["Lombok",1,["g9u5s4n1s53i5i1o3q2q1q45m5j2u4p3k2n3fh3k1n3dr2g1t2m2r2q19j2u1h3ev36r46t4"]],["Gili Trawangan",1,["q2s43cb8f4f3b73b4bc9g11g12ca"]],["Gili Meno",1,["g7u33a78d2d177394987e1e288"]],["Gili Air",1,["ubk43a98d4d397394ba7e1e2a8"]]],"p":[[482,191],[14,113],[129,93],[244,101],[166,323],[338,597],[478,602],[396,491]],"n":["Gunung Rinjani","Gili Trawangan","Gili Meno","Gili Air","Senggigi & Batu Bolong","Kuta–Mandalika","Bukit Merese & Tanjung Aan","Lumbung Sasak"]},"makassar":{"f":[620,800],"km":330,"u":[["Sulawesi Selatan",1,["oco2o59s3o1q1u29i4cq4fq4eo4r1q4t2u2h4g1v39n2v1dl38h45p48n4aj4o1r3"]],["Pulau Samalona",1,["o5gp13cb8f0b73b4bc7g10c8"]]],"p":[[200,625],[225,565],[330,455],[440,490],[400,150],[210,695],[96,600],[320,705]],"n":["Pantai Losari","Benteng Rotterdam","Rammang-Rammang","Bantimurung","Tana Toraja — Ke'te Kesu","Masjid 99 Kubah","Pulau Samalona","Trans Studio Makassar"]},"manado":{"f":[560,800],"km":80,"u":[["Sulawesi Utara",1,["q1sv1ep4o1p4k2l3s2n2k2l1u2r1m3l1o2bs130qk1"]],["Pulau Bunaken",1,["u8s97i1l1cn10l1b7h18h1m1bo10m1c"]],["Pulau Manado Tua",1,["k4i95m1h1cl10fb7l18j1g1bm10i1c"]],["Pulau Siladen",1,["ocu85edaj10d95d6de9k10ea"]],["Pulau Mantehage",1,["iaq59i1l1cp10l1b7h18j1m1bq10m1c"]],["Pulau Nain",1,["m9i25i1faj10h195h16h1i19k10g1a"]]],"p":[[150,234],[50,220],[255,213],[176,134],[176,51],[273,382],[201,447],[338,339],[518,429],[183,526],[294,526],[219,620],[320,602],[114,627],[230,713],[392,702],[150,748]],"n":["Pulau Bunaken","Pulau Manado Tua","Pulau Siladen","Pulau Mantehage","Pulau Nain","Kota Manado & Boulevard","Patung Yesus Memberkati","Klenteng Ban Hin Kiong","Gunung Klabat","Gunung Lokon","Gunung Mahawu","Kota Tomohon","Pagoda Ekayana","Desa Woloan","Danau Linow","Danau Tondano","Bukit Kasih"]},"medan":{"f":[560,800],"km":170,"u":[["Sumatera Utara",1,["as8i3r3g5h2m5fu4k1s3i3aq40om1ln100pj1"]]],"p":[[328,640],[328,139],[431,129],[239,101],[146,146],[349,22],[40,208],[153,376],[170,276],[36,355],[263,383],[94,465],[167,527],[249,568],[373,579],[445,637],[428,702],[538,651],[143,706],[235,768]],"n":["Danau Toba","Istana Maimun","Masjid Raya Al-Mashun","Tjong A Fie & Kesawan","Sri Mariamman","Pelabuhan Belawan","Bukit Lawang","Berastagi & Pasar Buah","Gunung Sibayak","Gunung Sinabung","Taman Alam Lumbini","Desa Lingga","Air Terjun Sipiso-piso","Simanindo","Ambarita Huta Siallagan","Tuktuk Samosir","Tomok & Rumah Bolon","Parapat","Pusuk Buhit & Pangururan","Sibea-bea & Bukit Holbung"]},"padang":{"f":[560,800],"km":210,"u":[["Sumatera Barat",1,["m4t3om108gp2pb0h2v6p1n5p1l6r1h7t1h7n1t4"]],["Pulau Siberut",1,["m2ui17q1h1k1j10dbbb7l14r1i1j1i19i1bk108k11q1"]],["Pulau Sipora",1,["k3ip15i1dad3b3b75f6h1cbc9e7e46g10g1"]],["Pulau Pagai Utara",1,["k5qt19ed492d0971h16d8bade3a86c4c"]],["Pulau Pagai Selatan",1,["m7ii2dcb8d6f07f2f2f4h1ebg12a8a88e"]]],"p":[[341,114],[303,598],[246,175],[524,53],[188,99],[448,358],[5,434],[36,587],[82,694],[127,801],[410,225],[547,301]],"n":["Jam Gadang Bukittinggi","Masjid Raya Sumatera Barat","Ngarai Sianok","Lembah Harau","Danau Maninjau & Kelok 44","Danau Singkarak","Pulau Siberut","Pulau Sipora","Pagai Utara","Pagai Selatan","Gunung Marapi & Singgalang","Istana Pagaruyung"]},"cirebon":{"f":[800,754],"km":58,"u":[["Cirebon",1,["ur1uq17d89178155a10ba017e6q1t2632t16137475fan1abl144an1a4i1bg1n1i1n16j19h16r197f0l1f39b9i1b69776957h1n14fg10i19e37b56p151bj1i1515e22j1520d46g197h26dh1n32t15t2j1606909e943eb038d6713p2f9p1g1d03c715ab07k1n1o12a7em142e7k2k18ag1069ack1bc6g1m14ea1a4024g15c6m132g1e02b8c89e4c10m17a863o146c00ec11ck12o1a26e066e704q1ci19ag1be26c40522ed08o16a60aaa3s134i1c850bg13252f3215651h1"]],["Kota Cirebon",0,["kh1sev1n3j144g2t1as1u3g1p2i29"]]],"p":[[328,264],[368,338]],"n":["Sunan Gunung Jati","Masjid Agung Sang Cipta Rasa"]},"demak":{"f":[688,800],"km":48,"u":[["Demak",1,["qm1q6l16p19j165j15327b114773693455567396h179h11l2b26j1g1n14babj15a5554cg2547b3855168g1816c8327400aa2b6bu142r1u1h186828927s1t2g4facco163ae1264m15k1bea46a523g1903i1306a520441256cc8r1m1q1e487882320884a206868564c38cc2s2j119f57bd7058h185c146852fs1p251cf0f5b43a405a38485o1238c64c9ei18489g1da1ea3el1420b820553s2i1o2d53806957e113b2431781555207e353259085821f4353820762134193674j18349e52h1m1f17e52973d67ff2j1l2h15bb"]]],"p":[[338,352],[319,348]],"n":["Sunan Kalijaga","Masjid Agung Demak"]},"kudus":{"f":[475,800],"km":41,"u":[["Kudus",1,["m1su1c1u1g22c612f3h15027842h183a448k1337g193fen137e047q105l2s30i5v21r2510d9n11j149t107n1j1143532n1416c8j1552b959r1979f3j19752a951a515p13085f5032627004b8530i2h186i1b4dg28k1j12568i11m1i149o1l17p1e77j2o1bg2g1ec286m1m228i13cm1g17a41ah1a28p1k11k1h183c765o178e652447118716634"]]],"p":[[159,414],[266,89]],"n":["Sunan Kudus","Sunan Muria"]},"tuban":{"f":[800,508],"km":72,"u":[["Tuban",1,["s2gco1a6i2a028g1418i1eq31a6e00483q1o14c23a66380c8k130m183ah1i1a2e42an248845h1a575c33d438ac518i2d2i1g22564a69a88336626147a0477149a8a7c0051j163f5ah1bj32j135d07dl24f5r101514b3h2r21bh1j13h1f9t3q1j28r17h2h1n21j1b5e74199g14c582858d2d55k14e564aba6638j12384e5426eac2g1g1"]]],"p":[[588,176],[548,212]],"n":["Sunan Bonang","Masjid Agung Tuban"]},"lamongan":{"f":[728,800],"km":58,"u":[["Lamongan",1,["akh2o10i19u17g17q29o14i1cm17g12o2d6250068113a1eh1s1567g174v1f9ah1620767g13i1j1i3f2p1h276h2k126l1g12i1b39g1l16f7136h1d38n1j123c305j157409j1636720fl12b9h10779493360f8h1u12k190p2g196d7dd75203baj16f33751h18b9v1eb3819023h1e332613j1257n1416v18b88g1i12681m1ek4bk1k18764o118d0da5125513c8258b23a720ac3dq270dq1743q1bc943558485408443648629k16g1d82c58g1q10a5g1"]]],"p":[[486,55],[522,88]],"n":["Sunan Drajat","Museum Sunan Drajat"]},"gresik":{"f":[438,800],"km":63,"u":[["Gresik",1,["mh1ok149a1553d5025ddd19f27m1213l128b194f69a14d998bv1p1j1r20r1caabbj2b868b1bh12j13156559106h147ck1618j1k192v1705v1h14a3efa2k2j1ar107g10g16582a168i10a8m111ec7i130881i14069414m1i147g1e45845efk168h1cd15k1h115g2u180o1t2eh1k1d4560a519g1g183g2j1ch168104e647m1713601465c46bcag158g27c0s18g1602as15i12o170744a96bs372h1550j1h13390l1610bd319b02db9254625504357k16u2f"]]],"p":[[412,447],[368,478]],"n":["Maulana Malik Ibrahim","Sunan Giri"]},"surabaya":{"f":[800,526],"km":28,"u":[["Kota Surabaya",1,["o8ul1c9u11m2fk1do1804o1cc085a029m144bo142663e448a0a1a4o20u15el2i1h18d2v29n15323dr1l13d9ba155407505j1975h1991dfl1703bj1d90f8d545h3824e1146616767b2cbn1328o157b26ed826363259j2ch1b18b1fp1s1t1a407775644t1u133ah1195136j38r2k1r2d0aca76e47a7d3g1c22aea18689ca4g1008821ag281s1b46s15m1622m1q2638663u1ee1u140"]]],"p":[[475,122]],"n":["Sunan Ampel"]},"bangkalan":{"f":[800,566],"km":52,"u":[["Bangkalan",1,["sv1e71049015l10r17b4h1594n11363534t4674p237835d2b60c78503b50388a18fs1p1m126j1m1l2o1j1m1d2p1b527g11g2cc2ci1144fg4eem1c65q10s1do20m28m13s1i1i128661k3i1u1466i11u18cj1c005d58b2be18bm165p1e94j1aa3b479l1e20f771d621j1m140bab39872ff7dah124d7h165d98dg142j2a01d"]]],"p":[[106,269]],"n":["Syaikhona Kholil"]},"jombang":{"f":[716,800],"km":48,"u":[["Jombang",1,["8i42a9em1q25a4g1i13696203a665842dcck1006436k1600c6038h1a0g276d0p1m24g13k1cem38k1o12eo2o21g1o1g116q1o1g1015q26k1cm2eeg1i12q1g1u1ba6858cg149h10r1bb9n2l1v11h27b0fj1j13d707d6029554991255309853h180176p13bc9624fe12593n33b6972740476225704h1613d2bbn11b29893563b02692076051v2i1h11p18v1fv22p2i1j28j1cl227g1"]]],"p":[[318,486]],"n":["Gus Dur Tebuireng"]},"bantenz":{"f":[800,631],"km":65,"u":[["Kota Serang",1,["km1g892d32694t150q15a485058l1ado1h18386i17e0a86a7e088852766i1346fe0ak1604a006q111du151d69a0aj1d9255415d0cf5367750h1314l1619n1"]],["Serang",1,["o5s914h2i11i2l1u11m1dm1bg3s10e5468h1ee16g164i188631t1c34as134ceg1k20s1fan18483ai1a1a8c5q103k2m20883a42a1258227c25a60g176ca128c28ci10i15o221d51697j1417325556f33275b5455834957g1b2b374003dl170ff2fbh1098003g1h141288do104597bh2h15380b73deb6h1dh2335j180o1n1m1ao1523m1420i1865864bg1e026631640ae9g1905a1g1b1d62ep12059003j1509g1d35h1455187677d09897al13l1k1ben1m196760376l10dr19h1n1c093a23161710b617741116329l2p2h10951k16cbk1s1k13g14g1ea803g2f81a743eb4d11bal1h1056h191868d01358b15956d3"]]],"p":[[448,218],[447,217],[760,186]],"n":["Sultan Hasanuddin","Sultan Ageng Tirtayasa","Syekh Nawawi al-Bantani"]},"pamijahan":{"f":[616,800],"km":209,"u":[["Garut",1,["u6mn15a8i11eb61m1k3k1i1g16cg24aeg128f3p183358r11fbbc77bg15cbc16f39876409479919d4j2d0654442c4106l12bc1g1h123a24548c3cd237f405b9n12"]],["Karawang",1,["o1q92k1aaa3g1n1o1439g11k1fa2cr10fi1b57n11h17l2j3f1v18j1d3e2ac826u18a80621366a742efe2a584a546ad6"]],["Tasikmalaya",1,["ql1uo1502694623eb196br280450t18b09f3991m153784a5g1b2bcf68cb8cc2g17s146744q15eq7o1591h16135a1473p17329c98024a1501h1532dp15"]],["Bandung",0,["sbofj2eg2a5i1j3bfo2n1i1l13fs1k8u14p2o3j23n1t201n2"]],["Bandung Barat",0,["s7mh14n1aeq2l1j2l1ber1l1v104g1h16eu1p2o11q1q3i1o1h1en2"]],["Indramayu",0,["ul1ick1p1g1co1fp2t27r1j39aen1i1p3n1bq3ci1h1i1g3s1q1n2cm1ebg2e"]],["Kota Bandung",0,["q9kg1j1a0i1s226h1t1b"]],["Kota Cimahi",0,["i8oh10p19i1a8"]],["Kota Tasikmalaya",0,["oj1qn1b6eu2g2v1h2j1"]],["Majalengka",0,["gn1ik16v4h1v2l2ddcbl1l1s1i2o1g1q3n1i2o48"]],["Purwakarta",0,["g9ge7j4h1n1v1s1r10j1o1o1m2u19u2q16d"]],["Subang",0,["sbofo197r1g2t2bh1en29l2r4cr1q3m1g6q2e"]],["Sumedang",0,["qegi1i38ci1m1r2dv2l5n2ds18s1p1e2k2u20"]],["Waduk Cirata",0,["g5odv141q189ce5l1a8aj1"]]],"p":[[423,694],[163,116],[366,520]],"n":["Syekh Abdul Muhyi Pamijahan","Syekh Quro Karawang","Godog Garut"]},"jatengz":{"f":[800,743],"km":216,"u":[["Grobogan",1,["ut1s8beh2273383598929f3k194935a695bd20afk1a8943g1i1026k164537ed088412625eo1b245216k1ai2784e5i14g134j19p12ddbf12f"]],["Klaten",1,["um1mk1r1716b438fl171cs3aae104m102504c2o1t2915990"]],["Kota Pekalongan",1,["g6u7d33i1c26f"]],["Pati",1,["mg2q71341791t1r1bh1h23p1j131g1f80s13cag11aa64k1fa9006723c721c44a1a7464784i21af8203g118d6441"]],["Banjarnegara",0,["m9odr45p1k1cch1e8g1h3g2u7h1j1fs2l3"]],["Bantul",0,["qh1qn11g19j1dg13bb68s1h1k1k2c4di201t1e7h2d"]],["Batang",0,["m9odk2r4p5dbi1m1i11u1u2o1"]],["Boyolali",0,["gp1me89p1a7r1j2o2g1o3v2p1r1g2q2g2i1h1s182h1q12bp4i15"]],["Demak",0,["sn1q6p1l1t126et1s2ck3o1097i1t1c10m1q19k1v2l1d"]],["Gunung Kidul",0,["qg1sr1k6g3k21l1t24r3p35n1m12u1h203e"]],["Hutan",0,["sg1sc1eg19d3"]],["Karanganyar",0,["so1ij1k2q16q2q3fdn3n18r3l11i1"]],["Kebumen",0,["k1mj12m1h1i1aq1i7cl1j6l5m1"]],["Kendal",0,["q9mdm4t19i1k3e2t1j19ah2j2n1n2k16i1l1g1bq2"]],["Kota Semarang",0,["si1g9r222s2k399j2"]],["Kota Surakarta",0,["oo1kj14i1e9h17"]],["Kota Yogyakarta",0,["qh1qn1b50i1e21d"]],["Kudus",0,["go1k9a8k1t1q19j1p3j2q2i1k1h1s1"]],["Kulon Progo",0,["ueio18t2h201s1j2m2q3q1g1j19p1"]],["Magelang",0,["mi1uh1t1j2v1m1l237q2s1u1g202g1g3r2h19g1f"]],["Pekalongan",0,["o7idh1j14r1t1l16h1h13t1k3es3s1j1s20"]],["Purworejo",0,["s7mo1q3i1s1p27v2j197g17ft10fg24i3"]],["Semarang",0,["ol1udp2l2v18cg1fan11k3m4i1bo2o11r2b56p1"]],["Sleman",0,["sj1mo1j1t4v3m3k1q1i1j1m1k1o11"]],["Sragen",0,["qo1gi1s5i10n4l528ef37u1ac"]],["Sukoharjo",0,["um1mk1q1cn1q2m266h1g185l3h3b5g1"]],["Temanggung",0,["s9qdm2i3m24u1fj1p2t1defl4i2"]],["Wadung Kedungombo",0,["mo1ueci14j1f2"]],["Wonogiri",0,["gp1su1m12cn2m16cfea6l2g24en17t1l27t1k1l1d7ch153g1h137u3k1g3"]],["Wonosobo",0,["q6ii14m2k2l1s1i1k1n3p2l3t2o3k1g1j14"]]],"p":[[533,562],[661,271],[670,204],[126,198],[126,198]],"n":["Sunan Bayat","Ki Ageng Selo","Syekh Jangkung","Habib Luthfi Pekalongan","Kanzus Sholawat Pekalongan"]},"jogjaz":{"f":[800,666],"km":35,"u":[["Bantul",1,["kk1m22m1821s14234600c169029914i1711819706137f40bb6d5d20h19317al12r2do2501ab41an111o1400899561c3594083336701j137300h1856f077143f05cb6719a05519g1b2be3o1h1ek1e8ci2o1q1q22g27u1b077f8r1m3r1g2h18k7s2g7g2bh13n169u136505728d79o1e4fo1eq11453bq26i1fi140p1a7a87g18a410dg1338a6b866i1077635h1851bk1409811l1ap23fv119l163bdq1r2c584k23a5b9521bt12b125713ed3383972159216d008b13g1702b712b9123314j23f5015305c5774083934"]],["Kota Yogyakarta",1,["kk1m25339f0997239147554973g39m128a40i1e1e6c50c4245a22652800845823h1a21aa01j3711l1"]]],"p":[[482,399],[492,141],[372,51],[372,51]],"n":["Makam Raja Imogiri","Kotagede Panembahan Senopati","Makam Diponegoro","Museum Sasana Wiratama (Tegalrejo)"]},"pasuruan":{"f":[800,416],"km":152,"u":[["Jombang",1,["m8k2388m1g1303c46c541ade4g1g14k2s2i10k2k1g1384h1n21j1bb3f4p1c9r13655p149j2895f2t1cb014"]],["Kediri",1,["iemf6l11d300f79g1285i18a594j2j1h10j2r2f335ds258d20e715d1db19g1r2k25c28o1g18g1g16834i18605s2127g20i3f"]],["Kota Pasuruan",1,["st1s754n110e401466a3cl1"]],["Mojokerto",1,["qi1q25b0r1n1298b19g16k15cs14ba3q14g1cc2k1i1o2g15edg12i1p10j1e71567l2v1r2bed"]],["Kota Batu",0,["qk1oal2e1k4u2d994p3"]],["Kota Kediri",0,["q6obfk1s2k14bv1r1"]],["Nganjuk",0,["s1u3k1i1v2o6q1o1u3r3s1g2o3p6h1ff8dt1v5q1"]],["Pasuruan",0,["uk1mbo3k1s1q2k3cg4j6p3v1l1q19j1c3p1r1v18l19r1q1ds3"]],["Sidoarjo",0,["qi1q2des2ck2g2k58p1l2a00r3l8g2"]]],"p":[[687,200],[300,152],[381,160],[167,302]],"n":["KH Abdul Hamid Pasuruan","Sirkuit Jombang–Kediri","Troloyo Trowulan","Makam Setono Gedong"]},"madura":{"f":[800,410],"km":85,"u":[["Pamekasan",1,["kcg1r665a2ab81ad89g11k1j1g12q17618b6681i17ag112k15e482da81co46ea04b36ak1da16d35656n1k1l18h1601dh1f8bd13529m133p1c56j1cd912j1"]],["Sumenep",1,["qaqbm1384s1du4ac6m301j1d54bm1l1a1ea4305h1947c6348214a0i1l1m21k2h1m11dp177v3t1n2bt13p4g1t43t141k1a2be5k1b64q1l141a46e27ca4ag10a507i1"]]],"p":[[510,143],[76,279]],"n":["Asta Tinggi Sumenep","Batu Ampar Pamekasan"]},"pesantren":{"f":[800,670],"km":225,"u":[["Jombang",1,["sfqa2k1c5cafk14aa2o1u1c0q1ee0n1r34f87j11430n1n14h11t1c"]],["Kediri",1,["qj1mj14f9p1c243e66554p1db0n1t1d57u156700a991951p2q2o1s1g128g103u1105m12i2b"]],["Lamongan",1,["ufmai29c4m11i1b273347m19077127g174b705523519423l1327c14l1n20t18864m29206540ch1k11o2"]],["Pasuruan",1,["ko1qg1g2g161i1s1i284109q1n12h1abh1fd4595e745d81h1j1l16f7h1k10cbi148"]],["Ponorogo",1,["q5ug1p248g1525k1a0cc1a44584a32a608m124fa14ba147a3644b55c547a1448j197b2bbd476v15"]],["Bangkalan",0,["gh2k2t44l2i22g2s5ei1n14r3"]],["Blitar",0,["ok1kq12t2o1b3p3v7o1ao1i2abg1d50o2o58"]],["Blora",0,["o2q1n2s1u1i11q3g4i25r1o2l18l3r1n1h49"]],["Bojonegoro",0,["s5gau13k3g2u4h1o1p4l2d7q1d0p3l1n1n17k3n2m16o1"]],["Kota Batu",0,["go1ig1p1a0u2u193t2"]],["Kota Kediri",0,["qesg1beu1eh1r1"]],["Kota Madiun",0,["q6uecfd22e"]],["Kota Malang",0,["uo1ij1f6m1u1ah1fh1"]],["Kota Surabaya",0,["kp1u9u214h1j1l1t22g1o2"]],["Madiun",0,["k9san3o36ck1h1p1i3s443h1u1r3t2p1"]],["Magetan",0,["k1sfs181es23g1j4h5q13o1"]],["Malang",0,["ok1kq1s4q1u2j1s140h7p5h30m2t1a0t2h306q2k258g15u2l181u2"]],["Mojokerto",0,["qm1sa3p1j2g11m1k12bo1o1s3g2bo1t2n3t1a9"]],["Nganjuk",0,["mbqbccv1m4i1i1q2p2i1m1m2n4n137l1v3i1"]],["Ngawi",0,["s1i8f47o2i1m3m4r1q18s1v1l7t2"]],["Sidoarjo",0,["qm1sa9am3u1q36h1p16n2p5k1"]],["Trenggalek",0,["u4gp1u4u12n1i18h1l2k2j1n1j11j2p5u40m1"]],["Tuban",0,["o8u3g5u2e08p1k2cg1b3n2l25n1h2v1ar29p1q2ei1"]],["Tulungagung",0,["udok1t2p25i3o1k1j2k1cs1o461l2e6cfh299n1"]]],"p":[[348,419],[687,334],[443,338],[438,119],[154,464],[331,429]],"n":["Pesantren Lirboyo","Pesantren Sidogiri","Pesantren Tebuireng","Pesantren Langitan","Pondok Modern Gontor","Pesantren Ploso"]},"palembang":{"f":[800,600],"km":320,"u":[["Sumatera Selatan",1,["gfo1g57g58s3o1g3k2g1o3p1s3g1s3v2k3j4k2j5i1h55p4h1v3t1h3r2fv3g1h4s2j3i4j2"]]],"p":[[534,208],[425,149],[760,149],[383,57],[291,107],[710,371],[81,463]],"n":["Jembatan Ampera","Benteng Kuto Besak","Pulau Kemaro","Masjid Agung Palembang","Museum Sultan Mahmud Badaruddin II","Jakabaring Sport City","Gunung Dempo & Pagar Alam"]}};
  var T16="0123456789abcdef",C16="ghijklmnopqrstuv";
  function dec(s){var vals=[],z=0,sh=0;for(var i=0;i<s.length;i++){var ch=s[i],k=C16.indexOf(ch);if(k>=0){z|=k<<sh;sh+=4;}else{z|=T16.indexOf(ch)<<sh;vals.push(z&1?-((z+1)>>1):z>>1);z=0;sh=0;}}
    var pts=[],x=0,y=0;for(var j=0;j<vals.length;j+=2){if(j===0){x=vals[0];y=vals[1];}else{x+=vals[j];y+=vals[j+1];}pts.push([x*3,y*3]);}return pts;}
  function nz(x){return String(x).toLowerCase().replace(/\(.*?\)/g,"").replace(/[^a-z0-9]/g,"");}
  function pip(pt,poly){var c=false;for(var i=0,j=poly.length-1;i<poly.length;j=i++){var a=poly[i],b=poly[j];if((a[1]>pt[1])!==(b[1]>pt[1])&&pt[0]<(b[0]-a[0])*(pt[1]-a[1])/(b[1]-a[1])+a[0])c=!c;}return c;}
  var MC={};function cm(c){return MC[c]||(MC[c]=new THREE.MeshStandardMaterial({color:c,roughness:0.88,metalness:0}));}
  var CORE=[0x7fcd5e,0x74c75a,0x8fd66a,0x6cbf58,0x86d061,0x9ad56b],CTX=[0xcfe6b8,0xc6e0ad,0xd6ebc2],CITYC=0xf2e3b4;
  var CSSDONE=false;function css(){if(CSSDONE)return;CSSDONE=true;var C=document.createElement("style");C.textContent=
    ".pin.sub.sfsoon .head{background:#fff;border-color:#0e7c8c}.pin.sub.sfhero .tag{background:#ff5a3c}.pin.sub.sfhero .head{background:#ff5a3c}"+
    ".pin.sub.sfsel .head{background:#ffc531;transform:scale(1.35)}.pin.sub.sfsel .tag{background:#ffc531;color:#063b4d}.pin.sub.sfmain .tag{background:#ffc531;color:#063b4d}";document.head.appendChild(C);}

  function makeRegion(id){
    var R=REGIONS[id],D=DATA[id],o=regionObjs[id];if(!R||!D||!o)return null;css();
    var names=[R.main.name].concat(R.subs.map(function(s){return s.name;}));
    var NAME_TYPE={"Lawang Sewu":"lawangsewu","Kota Lama Semarang":"kotalama","Sam Poo Kong":"sampookong",
      "Dusun Semilir":"semilir","Saloka Theme Park":"saloka","Candi Gedong Songo":"gedongsongo",
      "Eling Bening":"elingbening","Masjid Agung Jawa Tengah":"masjidagung",
      "Museum Kereta Api Ambarawa":"trainmuseum","Rawa Pening":"rawapening",
      "Wisata Bahari Lamongan":"wbl","Maharani Zoo":"maharani","Goa Akbar":"goaakbar",
      "Air Terjun Nglirip":"nglirip","Sunan Drajat & Sendang Duwur":"drajat",
      "Tugu Bandeng Lele":"bandenglele","Masjid Agung Tuban":"tubanmosque",
      "Sunan Bonang":"sunanbonang","Klenteng Kwan Sing Bio":"kwansingbio",
      "Tugu Pahlawan":"tugupahlawan","House of Sampoerna":"sampoerna",
      "Kebun Binatang Surabaya":"kbs","Surabaya North Quay":"northquay",
      "Bukit Jaddih":"bukitjaddih","Gili Labak":"gililabak","Pulau Bawean":"bawean",
      "Monumen Kapal Selam":"monkasel","Jembatan Suramadu":"suramadu",
      "Api Tak Kunjung Padam":"apitakpadam","Sunan Ampel":"ampelmasjid",
      "Kenjeran Kwan Im":"kenjeran","Patung Sura-Baya":"sbyicon",
      "Jembatan Merah":"jembatanmerah","Masjid Al-Akbar":"alakbar",
      "Karapan Sapi":"karapansapi","Mercusuar Sembilangan":"sembilangan",
      "Masjid Agung Sumenep":"sumenepmosque","Pantai Lombang":"lombang",
      "Pantai Camplong":"camplong","Sunan Giri":"sunangiri","Maulana Malik Ibrahim":"malikibrahim","Sunan Kalijaga":"kalijaga","Sunan Kudus":"kudustower","Sunan Muria":"muria","Sunan Gunung Jati":"gunungjati","Masjid Agung Sang Cipta Rasa":"sangciptarasa","Masjid Agung Demak":"demakmosque","Sunan Drajat":"drajat","Museum Sunan Drajat":"museum",
      "Kawah Putih Ciwidey":"kawahputih","Tangkuban Parahu":"tangkuban",
      "Farmhouse Lembang":"farmhouse","Great Asia Africa":"greatasia",
      "Orchid Forest Cikole":"orchidforest","Floating Market Lembang":"floatingmarket",
      "Dusun Bambu":"dusunbambu","Saung Angklung Udjo":"saungangklung",
      "Trans Studio Bandung":"transstudio","Pangalengan":"pangalengan","Jalan Braga":"braga",
      "Museum Angkut":"angkut","Jatim Park 1":"jatim1","Jatim Park 2":"jatim2","Jatim Park 3":"jatim3",
      "Santerra de Laponte":"santerra","Petik Apel":"petikapel","Bromo (dari Malang)":"bromomalang",
      "Batu Night Spectacular":"bns","Taman Rekreasi Selecta":"selecta","Coban Rondo":"cobanrondo",
      "Coban Rais":"cobanrais","Kampung Jodipan":"jodipan","Pantai Balekambang":"balekambang",
      "Taman Safari Prigen":"prigen","Madakaripura":"madakaripura",
      "Bukit Sikunir":"sikunir","Telaga Warna":"telagawarna",
      "Batu Pandang Ratapan Angin":"ratapan","Candi Arjuna":"candiarjuna",
      "Kawah Sikidang":"sikidang","Nepal van Java":"nepal",
      "Telaga Menjer":"menjer","Silancur Highland":"silancur",
      "Gunung Bromo":"bromo","Penanjakan":"penanjakan",
      "Pasir Berbisik":"pasirberbisik","Savana Lembah Watangan":"savanabromo",
      "Tumpak Sewu":"tumpaksewu",
      "Keraton Solo":"keratonsolo","Pura Mangkunegaran":"mangkunegaran",
      "De Tjolomadoe":"tjolomadoe","Candi Sukuh":"sukuh","Candi Cetho":"cetho",
      "Grojogan Sewu":"grojogansewu","Umbul Ponggok":"ponggok",
      "Candi Plaosan":"plaosan","Candi Sewu":"sewu",
      "Masjid Raya Sheikh Zayed":"zayed","Pasar Gede":"pasargede",
      "Kampung Batik Laweyan":"laweyan","Taman Balekambang":"tamanbalekambang",
      "Kota Tua":"kotatua","Monas":"monas","TMII":"tmii",
      "Ancol & Dufan":"dufan","Masjid Istiqlal":"istiqlal",
      "Katedral Jakarta":"katedral","Museum Gajah":"museumgajah",
      "Bundaran HI":"bundaranhi","GBK Senayan":"gbk",
      "Glodok Vihara Dharma Bhakti":"glodok","Sunda Kelapa":"sundakelapa",
      "Jakarta International Stadium":"jis",
      "Pelabuhan Tanjung Priok":"tanjungpriok","Ragunan":"ragunan",
      "Setu Babakan":"setubabakan","Tebet Eco Park":"tebet",
      "Blok M & MRT":"blokm","Velodrome Rawamangun":"velodrome",
      "Halim Perdanakusuma":"halim","Pulau Bidadari":"pulaubidadari",
      "Pulau Pramuka":"pulaupramuka","Pulau Pari":"pulaupari",
      "Pulau Tidung":"pulautidung","Pulau Harapan":"pulaulharapan",
      "Pantjoran PIK":"pantjoran",
      "Kebun Teh Kemuning":"kemuning","Air Terjun Jumog":"jumog",
      "Candi Prambanan":"prambanan","Rawa Jombor":"rawajombor",
      "Pantai Anyer":"anyer","Pantai Carita":"carita","Tanjung Lesung":"tanjunglesung",
      "Pantai Sawarna":"sawarna","Ujung Kulon":"ujungkulon","Baduy":"baduy",
      "Krakatau":"krakatau","Banten Lama & Serang":"bantenlama",
      "Taman Safari Bogor":"tamansafari","Kebun Raya Bogor":"kebunrayabogor",
      "Istana Bogor":"istanabogor","Tugu Kujang":"tugukujang",
      "Gunung Salak & Curug Nangka":"salak","Curug Cilember":"cilember",
      "Kebun Teh Gunung Mas":"gunungmas",
      "Masjid Atta'awun & Telaga Warna":"attaawun",
      "Kebun Raya Cibodas":"cibodas","Curug Cibeureum":"cibeureum",
      "Istana Cipanas":"cipanas","Taman Bunga Nusantara":"tamanbunga",
      "Cianjur & Sawah Pandanwangi":"cianjur",
      "Gunung Gede\u2013Pangrango":"gedepangrango","Situ Gunung":"situgunung",
      "Sukabumi & Kebun Teh Goalpara":"sukabumi","Pelabuhanratu":"pelabuhanratu",
      "Cimaja":"cimaja","Geopark Ciletuh":"ciletuh",
      "Situs Gunung Padang":"gunungpadang","Cimory Dairyland":"cimory",
      "Pantai Pangandaran":"pangandaran","Gunung Papandayan":"papandayan",
      "Cipanas Garut":"cipanasgarut","Tasikmalaya & Galunggung":"tasikmalaya",
      "Green Canyon":"greencanyon","Batu Karas":"batukaras",
      "Darajat Pass":"darajat","Citumang":"citumang","Kampung Naga":"kampungnaga",
      "Keraton Kasepuhan":"keratonkasepuhan","Gunung Ciremai":"ciremai",
      "Masjid Agung Sang Cipta Rasa":"sangciptarasa","Gua Sunyaragi":"sunyaragi",
      "Astana Sunan Gunung Jati":"gunungjati","Kampung Batik Trusmi":"trusmi",
      "Pantai Kejawanan":"kejawanan","Setu Patok":"setupatok",
      "Telaga Biru Cicerem":"cicerem","Talaga Remis":"talagaremis",
      "Gedung Linggarjati":"linggarjati","Cibulan":"cibulan",
      "Curug Putri Palutungan":"curugputri","Taman Kota Kuningan":"tamkotkuda",
      "Waduk Darma":"wadukdarma","Bandara Kertajati":"kertajati",
      "Jatiwangi Genteng":"jatiwangi","Alun-alun Majalengka":"alimam",
      "Terasering Panyaweuyan":"panyaweuyan","Curug Ibun Pelangi":"curugibun",
      "Situ Cipanten":"situcipanten","Museum Talaga Manggung":"talagamanggung",
      "Kebun Teh Cipasung":"cipasung",
      "Baturraden Pancuran Pitu":"baturraden","Gunung Slamet":"slamet",
      "Curug Jenggala":"jenggala","Telaga Sunyi":"telagasunyi",
      "Curug Cipendok":"cipendok","Menara Pandang Teratai":"menarateratai",
      "Alun-alun Purwokerto & Pendopo Si Panji":"alunalunpurwo",
      "Museum BRI Purwokerto":"museumbri",
      "Banyumas Lama & Museum Wayang":"banyumaslama",
      "Masjid Saka Tunggal Cikakak":"sakatunggal",
      "Benteng Van der Wijck":"vanderwijck","Waduk Sempor":"sempor",
      "Watu Kelir Karangsambung":"watukelir","Goa Jatijajar":"jatijajar",
      "Pantai Menganti":"menganti","Pantai Karangbolong":"karangbolong",
      "Pantai Suwuk\u2013Logending":"suwuk","Benteng Pendem Cilacap":"pendem",
      "Pantai Teluk Penyu":"telukpenyu","Pulau Nusakambangan":"nusakambangan",
      "Segara Anakan & Kampung Laut":"segaraanakan",
      "Kilang Pertamina Cilacap":"pertamina",
      "Muara Serayu & Widarapayung":"widarapayung",
      "Guci Pancuran 13":"guci","Curug Cantel":"cantel",
      "Bukit Bintang & Baron Hill Guci":"baronhill","Waduk Cacaban":"cacaban",
      "Alun-alun Tegal & Masjid Agung":"alunaluntegal",
      "Monumen Bahari":"monumenbahari","Pantai Alam Indah":"pai",
      "Teh Poci & Warteg Tegal":"tehpoci","Pantai Purwahamba Indah":"purwahamba",
      "Pantai Widuri Pemalang":"widuri","Museum Batik Pekalongan":"museumbatik",
      "Kampung Batik Kauman":"kaumanbatik",
      "Masjid Agung Al-Jami' Kauman":"aljami",
      "Pantai Pasir Kencana":"pasirkencana",
      "Mangrove Park Pekalongan":"mangrovepark",
      "Black Canyon Petungkriyono":"blackcanyon","Curug Bajing":"bajing",
      "Linggoasri Kajen":"linggoasri","Pantai Sigandu & Alas Roban":"sigandu",
      "Mangrove Pandansari":"pandansari","Pantai Ujungnegoro":"ujungnegoro"};
    var types=[R.main.type].concat(R.subs.map(function(s){return s.type;}))
      .map(function(t,i){return NAME_TYPE[names[i]]||t;});
    var soonOf=[false].concat(R.subs.map(function(s){return !!s.soon;}));
    /* research coordinates, matched to the live names loosely so renamed or added places still find a spot */
    var RC={};D.n.forEach(function(nm,i){if(D.p[i])RC[nm]=D.p[i];});if(id==="malang"){RC["Batu Night Spectacular"]=[148,208];RC["Santerra de Laponte"]=[97,179];}var keys=Object.keys(RC);
    function coordOf(nm){if(RC[nm])return RC[nm];var n=nz(nm),hit=null;keys.forEach(function(k){var kn=nz(k);if(!hit&&(kn===n||(Math.min(kn.length,n.length)>=6&&(kn.indexOf(n)>=0||n.indexOf(kn)>=0))))hit=k;});return hit?RC[hit]:null;}
    var n=names.length,Dm=Math.min(28,13+Math.sqrt(n)*2.3),FW=D.f[0],FH=D.f[1],K=Dm/Math.max(FW,FH),CX=FW/2,CY=FH/2,TOP=1.25,BASE=-0.62;
    function loc(p){return[(p[0]-CX)*K,(p[1]-CY)*K];}
    var units=D.u.map(function(u,i){return{name:u[0],core:!!u[1],rings:u[2].map(function(s){return dec(s).map(loc);}).filter(function(r){return r.length>3;})};});
    function onLand(x,z){for(var i=0;i<units.length;i++)for(var j=0;j<units[i].rings.length;j++)if(pip([x,z],units[i].rings[j]))return true;return false;}
    /* centroid of the core land, used for places with no coordinates */
    var cx=0,cz=0,cn=0;units.forEach(function(u){if(!u.core)return;u.rings.forEach(function(r){r.forEach(function(p){cx+=p[0];cz+=p[1];cn++;});});});cx/=cn||1;cz/=cn||1;
    var seed=(id.length*977+n*31)%2147483647||7;function rnd(){seed=(seed*16807)%2147483647;return(seed-1)/2147483646;}
    /* footprint: larger when the region holds few places */
    var landA=Dm*Dm*0.5,FR=Math.max(0.85,Math.min(2.3,Math.sqrt(landA/n/Math.PI)*0.88)),FRM=Math.min(3.0,FR*1.35);
    if(id==="solo"){FR=1.7;FRM=2.25;}
    if(id==="surabayavac"){FR=1.6;FRM=2.05;} /* panorama: many heroes, still popped */
    if(id==="lamonganvac"){FR=1.85;FRM=2.3;}
    if(id==="jakarta"){FR=1.5;FRM=2.0;}
    if(id==="bali"){FR=1.42;FRM=1.85;}
    if(id==="banten"){FR=1.95;FRM=2.45;}
    if(id==="bogor"){FR=1.42;FRM=1.85;}
    if(id==="garut"){FR=1.85;FRM=2.3;}
    if(id==="cirebonvac"){FR=1.42;FRM=1.85;}
    if(id==="purwokerto"){FR=1.42;FRM=1.85;} /* 23 heroes, Slamet tallest */
    if(id==="tegal"){FR=1.42;FRM=1.85;}
    if(id==="blitar"){FR=1.42;FRM=1.85;} /* 17 heroes, Kelud tallest */
    if(id==="pacitan"){FR=1.55;FRM=2.0;}
    if(id==="banyuwangi"){FR=1.55;FRM=2.0;} /* 9 heroes, Papuma far SW in Jember */
    if(id==="makassar"){FR=1.7;FRM=2.25;} /* 8 heroes, Toraja/Rammang tallest, portrait plate */
    if(id==="manado"){FR=1.5;FRM=1.95;}
    if(id==="medan"){FR=1.42;FRM=1.9;}
    if(id==="padang"){FR=1.5;FRM=1.95;}
    if(id==="palembang"){FR=1.85;FRM=2.3;} /* 7 heroes landscape: Ampera main, Dempo tallest SW, Kemaro in river ENE */ /* 12 heroes portrait NW-SE: Jam Gadang main, Marapi tallest */ /* 20 heroes portrait NW-SE diagonal: Toba main, Sinabung tallest */ /* 16 heroes portrait: islands NW, Klabat tallest E */
    if(id==="lombok"){FR=1.7;FRM=2.3;}
    if(id==="rajaampat"){FR=2.0;FRM=2.45;} /* 5 heroes portrait compressed-sea: Pianemo main, Wayag NW, Misool far S */
    if(id==="karimunjawa"){FR=1.8;FRM=2.25;} /* 9 heroes landscape compressed-sea: shark pool main, Cemara NW */
    if(id==="bajo"){FR=1.5;FRM=2.0;} /* 13 heroes landscape sea-slab: Padar main, Komodo W, harbour E */ /* 8 heroes on one island, Rinjani tallest, Gilis small NW */ /* 9 heroes + ghost belt E */ /* 21 heroes panorama, Guci main */ /* 23 heroes, Ciremai tallest */ /* 9 heroes, Papandayan tallest */ /* 21 heroes, twin volcano terrain tallest */ /* 8 heroes, lighthouse tallest */ /* 23 heroes on one island, Agung terrain tallest */ /* dense centre cluster, Monas tallest */ /* shallow board: still popped, fits depth */
    function footR(i){return i===0?FRM:FR;} /* every destination full-size recognizable model, soon or not */
    var place=[],islets=[],missing=[];names.forEach(function(nm,i){var c=coordOf(nm),p;if(c)p=loc(c);else{missing.push(nm);p=[cx+(rnd()-0.5)*4,cz+(rnd()-0.5)*4];}place.push(p);});
    if(id==="malang"){/* Batu cluster sits within ~4 km true scale: popped models are
        spread radially but keep researched relative order (Selecta/Petik north shelf,
        Santerra/Rondo west, Jatim 3 east on Malang road, Rais southwest, Jodipan in
        Malang city, Prigen NNE, Bromo ENE, Madakaripura far NE, Balekambang SSW) */
      var ML={"Museum Angkut":[-7.4,-2.6],"Jatim Park 2":[-7.2,-0.2],
        "Santerra de Laponte":[-9.8,-2.9],"Petik Apel":[-4.4,-4.4],
        "Bromo (dari Malang)":[3.2,-1.6],"Jatim Park 1":[-5.0,-2.7],
        "Batu Night Spectacular":[-4.8,-0.3],"Jatim Park 3":[-2.6,-2.2],
        "Taman Rekreasi Selecta":[-6.8,-4.2],"Coban Rondo":[-9.4,-0.9],
        "Coban Rais":[-7.0,2.2],"Kampung Jodipan":[-1.8,0.6],
        "Pantai Balekambang":[-5.6,6.4],"Taman Safari Prigen":[-0.6,-4.6],
        "Madakaripura":[6.2,-3.4]};
      names.forEach(function(nm,i){if(ML[nm])place[i]=ML[nm].slice();});}
    if(id==="bandung"){/* research 2026-12-24: portrait basin, city upper-third,
        Lembang cluster spread along north spine (Farmhouse/Great Asia opposite,
        Floating east in town, Orchid Cikole NE, Dusun Bambu NW west branch),
        Kawah Putih far SW, Pangalengan due S separate fork */
      var BL={"Kawah Putih Ciwidey":[-6.6,5.0],"Tangkuban Parahu":[0.6,-7.1],
        "Farmhouse Lembang":[-0.9,-4.3],"Great Asia Africa":[2.1,-4.3],
        "Orchid Forest Cikole":[3.5,-6.0],"Floating Market Lembang":[3.6,-3.4],
        "Dusun Bambu":[-3.6,-5.7],"Saung Angklung Udjo":[4.8,-0.7],
        "Trans Studio Bandung":[3.5,1.5],"Pangalengan":[-0.5,5.7],
        "Jalan Braga":[0.1,-0.1]};
      names.forEach(function(nm,i){if(BL[nm])place[i]=BL[nm].slice();});}
    if(id==="dieng"){/* research 2026-12-24: two lobes. Dieng caldera core NW
        (Arjuna W-centre, Warna E of it, Ratapan hill E above, Sikidang S,
        Sikunir SE rim), Menjer stepped down SSE (foothill, 700 m lower),
        Nepal/Silancur far SE on Sumbing slope across a +-30 km cloud gap,
        Silancur east + lower than Nepal. Prau ridge = NE back wall. */
      var DL={"Bukit Sikunir":[-2.6,1.2],"Telaga Warna":[-3.5,-2.6],
        "Batu Pandang Ratapan Angin":[0.4,-3.7],"Candi Arjuna":[-7.0,-2.9],
        "Kawah Sikidang":[-6.8,0.9],"Nepal van Java":[5.0,3.0],
        "Telaga Menjer":[-5.0,3.8],"Silancur Highland":[7.7,1.8]};
      names.forEach(function(nm,i){if(DL[nm])place[i]=DL[nm].slice();});}
    if(id==="bromo"){/* research 2026-12-24: north up. Penanjakan NW rim,
        Bromo north-centre caldera (Batok north of it inside the model),
        Pasir Berbisik E/SE sand sector, Savana SW caldera floor by
        Jemplang, Semeru giant SSW backdrop, Tumpak Sewu popped inset at
        Semeru's southern foot. True caldera cluster is ~5 km wide, so
        popped models spread but keep researched relative order. */
      var BR={"Gunung Bromo":[0.2,-3.0],"Penanjakan":[-5.2,-4.6],
        "Pasir Berbisik":[4.8,-2.0],"Savana Lembah Watangan":[-3.8,-0.6],
        "Tumpak Sewu":[0.0,5.2]};
      names.forEach(function(nm,i){if(BR[nm])place[i]=BR[nm].slice();});}
    if(id==="solo"){/* research 2026-12-24: Merapi NW, Klaten temples SW,
        springs N Klaten, Rawa S, Solo centre (Zayed N, Mangkunegaran
        N-central, Pasar Gede NE, Keraton S-central, Laweyan SW,
        Balekambang NW), river E of city, Kemuning/Sukuh/Cetho N Lawu
        slope (Cetho NE+higher), Jumog/Grojogan S slope. Popped spread,
        researched relative order kept. */
      var SL={"Keraton Solo":[0.7,1.3],"Pura Mangkunegaran":[0.2,-0.9],
        "De Tjolomadoe":[-1.6,-2.4],"Candi Sukuh":[6.4,-0.4],
        "Candi Cetho":[8.6,-2.2],"Grojogan Sewu":[7.9,1.9],
        "Umbul Ponggok":[-4.4,-2.2],"Candi Plaosan":[-6.0,-0.5],
        "Candi Sewu":[-8.6,-0.1],"Masjid Raya Sheikh Zayed":[1.2,-2.7],
        "Pasar Gede":[2.6,-0.9],"Kampung Batik Laweyan":[-1.9,1.7],
        "Taman Balekambang":[-2.4,-0.5],"Kebun Teh Kemuning":[5.0,-2.6],
        "Air Terjun Jumog":[5.3,1.2],"Candi Prambanan":[-8.8,2.4],
        "Rawa Jombor":[-5.2,2.5]};
      names.forEach(function(nm,i){if(SL[nm])place[i]=SL[nm].slice();});}
    if(id==="surabayavac"){/* research 2026-12-24 panorama cartogram:
        Bawean NW sea, Gresik NW, Surabaya cluster SW (port N, Sampoerna W
        of Kali Mas, Tugu centre, Ampel NE old town, Kenjeran E coast,
        Al-Akbar S anchor), Suramadu diagonal to Bangkalan, Madura east
        Sampang-Pamekasan-Sumenep, Lombang NE, Gili Labak SE. */
      var SB={"Tugu Pahlawan":[-3.4,5.0],"House of Sampoerna":[-5.7,5.7],
        "Kebun Binatang Surabaya":[-5.5,7.9],"Surabaya North Quay":[-5.4,3.3],
        "Bukit Jaddih":[-0.7,1.8],"Gili Labak":[10.5,5.4],
        "Pulau Bawean":[-8.6,-2.6],"Monumen Kapal Selam":[-3.1,7.2],
        "Jembatan Suramadu":[1.9,3.6],"Api Tak Kunjung Padam":[5.4,4.7],
        "Sunan Ampel":[-1.1,4.1],"Kenjeran Kwan Im":[0.7,5.6],
        "Patung Sura-Baya":[-0.9,6.9],"Jembatan Merah":[-3.0,3.4],
        "Masjid Al-Akbar":[-2.2,8.8],"Karapan Sapi":[5.3,2.5],
        "Mercusuar Sembilangan":[-3.6,2.2],"Masjid Agung Sumenep":[8.7,2.6],
        "Pantai Lombang":[10.8,0.9],"Pantai Camplong":[2.7,5.0],
        "Sunan Giri":[-7.8,4.7]};
      names.forEach(function(nm,i){if(SB[nm])place[i]=SB[nm].slice();});}
    if(id==="lamonganvac"){/* research 2026-12-24: Tuban west coast
        (mosque+Bonang cluster, Kwan Sing Bio Pantura), Goa Akbar coast,
        Nglirip inland south, WBL+Maharani Paciran coast east, Drajat hill
        inland, Lamongan town inland south. */
      var LM={"Wisata Bahari Lamongan":[5.6,-3.3],"Maharani Zoo":[8.0,-1.1],
        "Goa Akbar":[-2.7,-3.0],"Air Terjun Nglirip":[-4.7,2.7],
        "Sunan Drajat & Sendang Duwur":[4.1,-0.5],
        "Tugu Bandeng Lele":[5.9,2.9],"Masjid Agung Tuban":[-7.9,-2.7],
        "Sunan Bonang":[-7.7,0.3],"Klenteng Kwan Sing Bio":[-5.1,-3.5]};
      names.forEach(function(nm,i){if(LM[nm])place[i]=LM[nm].slice();});}
    if(id==="jakarta"){/* research 2026-12-24 cartogram: bay + Seribu
        chain compressed north, coast W->E PIK/Sunda Kelapa/Ancol/JIS/
        Priok, Kota Tua NW, Monas centre-north, Katedral+Istiqlal pair
        NE of Monas, HI/GBK/Blok M spine south, Velodrome mid-east,
        Halim SE-mid, Ragunan/Setu deep south, TMII far SE. */
      var JK={"Kota Tua":[3.0,3.1],"Monas":[3.6,5.2],"TMII":[7.0,10.8],
        "Ancol & Dufan":[4.6,1.7],"Masjid Istiqlal":[6.2,4.5],
        "Pulau Pari":[-2.6,-4.6],"Pulau Tidung":[-6.2,-6.4],
        "Pulau Harapan":[-3.4,-9.6],"Katedral Jakarta":[5.0,4.7],
        "Museum Gajah":[1.7,5.3],"Bundaran HI":[3.6,7.0],
        "GBK Senayan":[1.6,7.9],"Glodok Vihara Dharma Bhakti":[1.9,4.3],
        "Sunda Kelapa":[2.2,1.5],"Jakarta International Stadium":[6.3,2.3],
        "Pelabuhan Tanjung Priok":[7.6,1.6],"Ragunan":[3.2,11.0],
        "Setu Babakan":[4.3,12.3],"Tebet Eco Park":[5.6,7.6],
        "Blok M & MRT":[2.4,9.2],"Velodrome Rawamangun":[7.3,5.6],
        "Halim Perdanakusuma":[7.4,8.3],"Pulau Bidadari":[-0.6,-2.6],
        "Pulau Pramuka":[-4.6,-7.8],"Pantjoran PIK":[-1.6,1.2]};
      names.forEach(function(nm,i){if(JK[nm])place[i]=JK[nm].slice();});}
    if(id==="bali"){/* research 2026-12-24 cartogram: true island order,
        south cluster + Bukit spread south so every hero pops (Uluwatu W
        tip, GWK centre, Melasti/Pandawa S coves, Nusa Dua E), Penida SE
        offshore, west arm kept long and empty. */
      var BA={"Ulun Danu Beratan":[1.7,-4.3],"Tanah Lot":[-0.7,3.3],
        "Uluwatu":[-1.7,8.7],"GWK":[1.9,8.35],"Pantai Melasti":[3.5,9.35],
        "Pantai Pandawa":[5.3,9.25],"Jimbaran":[0.1,7.0],"Kuta":[0.8,5.0],
        "Nusa Dua":[6.5,7.6],"Sanur":[4.7,4.7],"Denpasar & Bajra Sandhi":[3.0,3.85],
        "Ubud Monkey Forest":[3.4,1.25],"Tegalalang":[3.15,-1.15],
        "Tirta Empul":[5.45,-1.45],"Besakih":[6.9,-2.15],
        "Kintamani & Batur":[5.1,-4.65],"Lempuyang":[10.25,-1.55],
        "Amed":[10.65,-3.55],"Lovina":[-1.3,-6.65],"Jatiluwih":[0.55,-2.35],
        "Sekumpul":[1.95,-6.25],"Menjangan & Gilimanuk":[-10.55,-6.75],
        "Nusa Penida":[8.65,6.45]};
      names.forEach(function(nm,i){if(BA[nm])place[i]=BA[nm].slice();});}
    if(id==="banten"){/* research 2026-12-24 cartogram: C around the land,
        north up. Old Banten NE north coast, Anyer NW point, Krakatau
        offshore W in the strait, Carita>Lesung stepping SW (longitude
        decreases), Ujung Kulon SW tip, Baduy inland centre-S, Sawarna
        far SE on the Indian-Ocean bottom edge. */
      var BN={"Pantai Anyer":[1.5,-1.15],"Pantai Carita":[-0.2,1.65],
        "Tanjung Lesung":[-2.45,3.85],"Pantai Sawarna":[5.45,8.75],
        "Ujung Kulon":[-5.55,6.85],"Baduy":[3.55,4.55],
        "Krakatau":[-4.35,-0.65],"Krakatau (tutup sementara)":[-4.35,-0.65],
        "Banten Lama & Serang":[4.45,-1.55]};
      names.forEach(function(nm,i){if(BN[nm])place[i]=BN[nm].slice();});}
    if(id==="bogor"){/* research 2026-12-24 cartogram: north up, Bogor
        cluster N-centre spread (Kebun Raya W, Istana N, Tugu E), Salak W,
        Puncak saddle E (Safari>Cilember S side>Gunung Mas>Atta'awun crest),
        Cibodas/Cibeureum NE foot of Gede, Cipanas/Taman Bunga SE of pass,
        Cianjur far E, Gede-Pangrango centre, Situ Gunung S foot, Sukabumi
        below it, Pelabuhanratu/Cimaja SW coast, Ciletuh bottom-left,
        Gunung Padang isolated S-centre. */
      var BG={"Taman Safari Bogor":[2.2,-4.6],"Kebun Raya Bogor":[-3.4,-7.6],
        "Istana Bogor":[-0.9,-8.3],"Tugu Kujang":[1.3,-7.2],
        "Gunung Salak & Curug Nangka":[-6.2,-4.9],"Curug Cilember":[0.6,-3.6],
        "Kebun Teh Gunung Mas":[4.6,-5.2],
        "Masjid Atta'awun & Telaga Warna":[6.1,-6.0],
        "Kebun Raya Cibodas":[7.0,-3.9],"Curug Cibeureum":[5.2,-2.9],
        "Istana Cipanas":[8.4,-5.0],"Taman Bunga Nusantara":[8.7,-2.9],
        "Cianjur & Sawah Pandanwangi":[9.2,-0.6],
        "Gunung Gede\u2013Pangrango":[4.4,-0.9],"Situ Gunung":[2.5,1.5],
        "Sukabumi & Kebun Teh Goalpara":[1.1,3.8],"Pelabuhanratu":[-6.7,3.1],
        "Cimaja":[-9.0,2.0],"Geopark Ciletuh":[-8.0,7.8],
        "Situs Gunung Padang":[6.5,3.5],"Cimory Dairyland":[3.4,-7.1]};
      names.forEach(function(nm,i){if(BG[nm])place[i]=BG[nm].slice();});}
    if(id==="garut"){/* research 2026-12-24 cartogram: north up, NW
        highlands (Cipanas/Guntur NW, Papandayan SW of Garut), Tasik
        centre-east, Kampung Naga valley W of Tasik, Darajat SE of Garut,
        Green Canyon inland NW of Batu Karas, Batu Karas southernmost,
        Citumang W of Pangandaran, Pangandaran NE on bay isthmus. */
      var GT={"Pantai Pangandaran":[8.6,3.9],"Gunung Papandayan":[-8.6,-2.0],
        "Cipanas Garut":[-6.0,-5.2],"Tasikmalaya & Galunggung":[0.4,-2.2],
        "Green Canyon":[3.8,4.3],"Batu Karas":[6.0,5.9],
        "Darajat Pass":[-3.4,-0.4],"Citumang":[7.0,1.7],
        "Kampung Naga":[-2.0,1.2]};
      names.forEach(function(nm,i){if(GT[nm])place[i]=GT[nm].slice();});}
    if(id==="cirebonvac"){/* research 2026-12-24 cartogram: north up,
        Java Sea NE, Cirebon cluster NE coast spread (Trusmi W,
        Gunung Jati N, Kejawanan E shore, Setu Patok far E),
        Ciremai dead centre, Kuningan east slope + SE town,
        Majalengka W (Kertajati NW, Al-Imam W, tea SW). */
      var CR={"Keraton Kasepuhan":[4.3,-3.9],"Gunung Ciremai":[0.2,0.8],
        "Masjid Agung Sang Cipta Rasa":[2.5,-4.6],"Gua Sunyaragi":[3.1,-2.2],
        "Astana Sunan Gunung Jati":[4.9,-6.6],"Kampung Batik Trusmi":[0.8,-5.9],
        "Pantai Kejawanan":[6.2,-5.2],"Setu Patok":[7.6,-1.6],
        "Telaga Biru Cicerem":[3.6,0.4],"Talaga Remis":[2.2,-1.2],
        "Gedung Linggarjati":[5.0,1.6],"Cibulan":[4.2,3.4],
        "Curug Putri Palutungan":[2.4,3.2],"Taman Kota Kuningan":[5.6,5.4],
        "Waduk Darma":[1.2,6.0],"Bandara Kertajati":[-7.2,-6.8],
        "Jatiwangi Genteng":[-4.6,-5.6],"Alun-alun Majalengka":[-6.4,-1.6],
        "Terasering Panyaweuyan":[-3.2,0.6],"Curug Ibun Pelangi":[-4.9,2.2],
        "Situ Cipanten":[-6.9,1.2],"Museum Talaga Manggung":[-3.4,4.6],
        "Kebun Teh Cipasung":[-7.6,5.2]};
      names.forEach(function(nm,i){if(CR[nm])place[i]=CR[nm].slice();});}
    if(id==="purwokerto"){/* research 2026-12-24 cartogram: north up,
        Slamet top-centre, Baturraden S slope, Purwokerto centre cluster,
        Cilacap SW lobe, Kebumen karst coast SE, sea bottom. */
      var PW={"Baturraden Pancuran Pitu":[-1.6,-3.9],"Gunung Slamet":[-1.2,-6.6],
        "Curug Jenggala":[0.9,-3.4],"Telaga Sunyi":[2.6,-5.4],
        "Curug Cipendok":[-7.6,-5.6],"Menara Pandang Teratai":[-2.9,-1.2],
        "Alun-alun Purwokerto & Pendopo Si Panji":[-0.2,-0.8],
        "Museum BRI Purwokerto":[2.2,-1.7],
        "Banyumas Lama & Museum Wayang":[3.6,0.4],
        "Masjid Saka Tunggal Cikakak":[-6.9,-1.1],
        "Benteng Van der Wijck":[6.7,0.4],"Waduk Sempor":[5.6,-2.7],
        "Watu Kelir Karangsambung":[8.1,-4.7],"Goa Jatijajar":[4.4,3.8],
        "Pantai Menganti":[2.5,6.5],"Pantai Karangbolong":[8.7,5.1],
        "Pantai Suwuk\u2013Logending":[6.0,6.3],
        "Benteng Pendem Cilacap":[-7.5,4.5],"Pantai Teluk Penyu":[-4.8,5.2],
        "Pulau Nusakambangan":[-8.9,7.1],
        "Segara Anakan & Kampung Laut":[-10.7,3.2],
        "Kilang Pertamina Cilacap":[-8.3,1.4],
        "Muara Serayu & Widarapayung":[-1.7,6.2]};
      names.forEach(function(nm,i){if(PW[nm])place[i]=PW[nm].slice();});}
    if(id==="tegal"){/* research 2026-12-24 cartogram: north up, calm
        Java Sea top, coast W->E Brebes/Tegal/Pemalang/Pekalongan/Batang,
        Guci bottom-left on Slamet N face, Petungkriyono bottom-right. */
      var TG={"Guci Pancuran 13":[-5.6,4.5],"Curug Cantel":[-3.1,5.4],
        "Bukit Bintang & Baron Hill Guci":[-8.1,3.3],"Waduk Cacaban":[-3.5,0.7],
        "Alun-alun Tegal & Masjid Agung":[-6.5,-2.5],"Monumen Bahari":[-4.9,-4.6],
        "Pantai Alam Indah":[-7.3,-5.5],"Teh Poci & Warteg Tegal":[-4.1,-1.8],
        "Pantai Purwahamba Indah":[-2.5,-5.4],"Pantai Widuri Pemalang":[0.9,-5.5],
        "Museum Batik Pekalongan":[4.5,-2.6],"Kampung Batik Kauman":[7.0,-1.7],
        "Masjid Agung Al-Jami' Kauman":[5.6,0.0],
        "Pantai Pasir Kencana":[5.1,-5.6],"Mangrove Park Pekalongan":[7.7,-4.8],
        "Black Canyon Petungkriyono":[8.5,5.1],"Curug Bajing":[10.7,3.3],
        "Linggoasri Kajen":[6.3,2.7],"Pantai Sigandu & Alas Roban":[11.5,-4.9],
        "Mangrove Pandansari":[-10.5,-5.1],"Pantai Ujungnegoro":[9.8,-3.1]};
      names.forEach(function(nm,i){if(TG[nm])place[i]=TG[nm].slice();});}
    if(id==="blitar"){/* research 2026-12-24 cartogram: north up, Kelud NE
        hero, Penataran SW slope, Blitar centre-east, Kediri centre-north
        split by Brantas, Wilis NW massif, Tulungagung SW, Indian Ocean
        bottom with limestone coast. */
      var BL={"Makam Bung Karno":[7.4,0.6],"Candi Penataran":[6.6,-2.4],
        "Istana Gebang":[5.0,1.6],"Pantai Tambakrejo":[7.8,5.6],
        "Gunung Kelud":[9.6,-4.8],"Simpang Lima Gumul":[2.4,-4.9],
        "Gereja Puhsarang & Gua Maria":[-2.8,-3.6],
        "Candi Tegowangi":[0.0,-6.2],"Candi Surowono":[5.0,-6.0],
        "Goa Selomangleng & Gunung Klotok":[-1.4,-1.4],
        "Air Terjun Dolo":[-5.2,-0.4],
        "Pantai Kedung Tumpang":[1.8,5.9],"Pantai Popoh":[-8.0,5.4],
        "Pantai Gemah":[-3.4,5.9],"Waduk Wonorejo":[-6.0,2.0],
        "Marmer Campurdarat":[-2.8,3.2],"Candi Dadi":[0.8,4.0],
        "Kampung Coklat":[4.4,3.4]};
      names.forEach(function(nm,i){if(BL[nm])place[i]=BL[nm].slice();});}
    if(id==="pacitan"){/* research 2026-12-24 cartogram: north up, karst
        cave interior NW, coast W->E Banyu Tibo/Klayar/Buyutan/Srau/
        Watu Karung/Teleng Ria, Maron inland-to-coast, muted ghost belt
        Trenggalek-Ponorogo E (Pacitan does not touch Tulungagung). */
      var PC={"Pantai Klayar":[-8.2,5.0],"Goa Gong":[-6.8,-0.8],
        "Goa Tabuhan":[-4.2,-2.0],"Pantai Banyu Tibo":[-10.6,3.2],
        "Pantai Buyutan":[-5.7,5.5],"Pantai Watu Karung & Kasap":[-0.4,5.3],
        "Pantai Srau":[-3.0,5.8],"Sungai Maron":[0.9,1.7],
        "Pantai Teleng Ria & Kota Pacitan":[3.4,4.6]};
      names.forEach(function(nm,i){if(PC[nm])place[i]=PC[nm].slice();});}
    if(id==="banyuwangi"){/* research 2026-12-24 cartogram: north up, Java east
        tip. Baluran gold NE, Ijen inland NW of Banyuwangi town, Raung bigger
        + duller W, Ketapang pinch on Bali Strait E, Djawatan S inland,
        Alas Purwo SE peninsula, south coast W: Pulau Merah, Meru Betiri,
        Papuma far SW in Jember (not near Banyuwangi). */
      var BW={"Kawah Ijen":[3.8,-2.7],"Baluran":[6.5,-6.1],
        "Gunung Raung":[0.1,-2.0],
        "Kota Banyuwangi & Feri Ketapang":[6.9,-0.9],
        "De Djawatan":[3.6,2.7],"Alas Purwo & G-Land":[8.2,7.2],
        "Pulau Merah":[0.6,5.6],"Meru Betiri & Sukamade":[-4.2,4.4],
        "Pantai Papuma \u00b7 Jember":[-9.0,4.2]};
      names.forEach(function(nm,i){if(BW[nm])place[i]=BW[nm].slice();});}
    if(id==="lombok"){/* research 2026-12-24 cartogram: north up, round
        island + Sekotong tail SW. Rinjani north (caldera W of summit),
        Gilis NW offshore west->east Trawangan-Meno-Air (Air closest),
        Senggigi linear strip W coast, Kuta-Mandalika south coast
        slightly W of centre, Merese/Tanjung Aan E of it, lumbung inland. */
      var LB={"Gunung Rinjani":[2.0,-4.6],"Gili Trawangan":[-9.4,-6.5],
        "Gili Meno":[-6.6,-7.0],"Gili Air":[-3.8,-6.8],
        "Senggigi & Batu Bolong":[-5.7,-1.4],"Kuta\u2013Mandalika":[-1.5,5.3],
        "Bukit Merese & Tanjung Aan":[1.9,5.4],"Lumbung Sasak":[-0.1,2.7]};
      names.forEach(function(nm,i){if(LB[nm])place[i]=LB[nm].slice();});}
    if(id==="makassar"){/* research 2026-12-24 cartogram: north up, sea WEST,
        Makassar cluster bottom-left (fort N of Losari, 99 domes S end,
        Samalona offshore W), Rammang NE inland, Bantimurung E/SE slightly
        lower, Toraja elevated top inland. Distances compressed, not to scale. */
      var MK={"Pantai Losari":[-4.6,4.6],"Benteng Rotterdam":[-3.3,2.1],
        "Rammang-Rammang":[-0.7,-0.7],"Bantimurung":[2.9,0.1],
        "Tana Toraja \u2014 Ke'te Kesu":[1.7,-7.7],"Masjid 99 Kubah":[-4.4,7.5],
        "Pulau Samalona":[-8.3,3.3],"Trans Studio Makassar":[0.3,7.7]};
      names.forEach(function(nm,i){if(MK[nm])place[i]=MK[nm].slice();});}
    if(id==="manado"){/* research 2026-12-24 cartogram: north up, portrait,
        sea NW half, mainland SE half. Offshore W->E Manado Tua cone,
        Bunaken crescent, Siladen cay; Mantehage+Nain further north.
        Manado centre on bay, Klabat far east edge (not behind Tomohon),
        Lokon west / Mahawu east same latitude, Tomohon south between,
        Linow south of Tomohon, Tondano long N-S lower-right. */
      var MD={"Pulau Bunaken":[-3.6,-4.6],"Pulau Manado Tua":[-6.4,-5.0],
        "Pulau Siladen":[-0.7,-5.2],"Pulau Mantehage":[-2.9,-7.4],
        "Pulau Nain":[-2.9,-9.7],"Kota Manado & Boulevard":[-0.2,-0.5],
        "Patung Yesus Memberkati":[-2.2,1.3],"Klenteng Ban Hin Kiong":[1.6,-1.7],
        "Gunung Klabat":[6.6,0.8],"Gunung Lokon":[-2.7,3.5],
        "Gunung Mahawu":[0.4,3.5],"Kota Tomohon":[-1.7,6.1],
        "Pagoda Ekayana":[1.1,5.6],"Desa Woloan":[-4.6,6.3],
        "Danau Linow":[-1.4,8.7],"Danau Tondano":[3.1,8.4],"Bukit Kasih":[-3.6,10.0]};
      names.forEach(function(nm,i){if(MD[nm])place[i]=MD[nm].slice();});}
    if(id==="medan"){/* research 2026-12-24 cartogram: north up, portrait,
        NW-SE diagonal. Strait of Malacca top/right, Belawan on coast,
        Medan cluster inland below it (not on beach), Bukit Lawang NW
        jungle, Sibayak N of Berastagi, Sinabung W taller/greyer,
        Lumbini E, Lingga SW, Sipiso-piso at Toba north tip, lake
        diagonal NW->SE with Samosir inside, Parapat east shore. */
      var MDN={"Danau Toba": [1.4, 7.0], "Istana Maimun": [1.4, -7.6], "Masjid Raya Al-Mashun": [4.4, -7.9], "Tjong A Fie & Kesawan": [-1.2, -8.7], "Sri Mariamman": [-3.9, -7.4], "Pelabuhan Belawan": [2.0, -11.0], "Bukit Lawang": [-7.0, -5.6], "Berastagi & Pasar Buah": [-3.7, -0.7], "Gunung Sibayak": [-3.2, -3.6], "Gunung Sinabung": [-7.1, -1.3], "Taman Alam Lumbini": [-0.5, -0.5], "Desa Lingga": [-5.4, 1.9], "Air Terjun Sipiso-piso": [-3.3, 3.7], "Simanindo": [-0.9, 4.9], "Ambarita Huta Siallagan": [2.7, 5.2], "Tuktuk Samosir": [4.8, 6.9], "Tomok & Rumah Bolon": [4.3, 8.8], "Parapat": [7.5, 7.3], "Pusuk Buhit & Pangururan": [-4.0, 8.9], "Sibea-bea & Bukit Holbung": [-1.3, 10.7]};
      names.forEach(function(nm,i){if(MDN[nm])place[i]=MDN[nm].slice();});}
    if(id==="padang"){/* research 2026-12-24 cartogram: north up, portrait,
        Indian Ocean west, coastline + Barisan spine NW-SE diagonal,
        Mentawai compressed offshore chain parallel to coast stepping SE
        (Siberut biggest), Padang on SW coast, Bukittinggi highland
        centre-north, Maninjau west of it, Harau NE, Singkarak SE. */
      var PD={"Jam Gadang Bukittinggi":[1.6,-7.5],
        "Masjid Raya Sumatera Barat":[0.6,5.2],"Ngarai Sianok":[-0.9,-5.9],
        "Lembah Harau":[6.4,-9.1],"Danau Maninjau & Kelok 44":[-2.4,-7.9],
        "Danau Singkarak":[4.4,-1.1],"Pulau Siberut":[-7.2,0.9],
        "Pulau Sipora":[-6.4,4.9],"Pagai Utara":[-5.2,7.7],
        "Pagai Selatan":[-4.0,10.5],"Gunung Marapi & Singgalang":[3.4,-4.6],
        "Istana Pagaruyung":[7.0,-2.6]};
      names.forEach(function(nm,i){if(PD[nm])place[i]=PD[nm].slice();});}
    if(id==="bajo"){/* research 2026-12-24 cartogram: north up,
        landscape, most of the board is sea. Komodo fills the west,
        Gili Lawa off its north tip, Padar south-central between
        Komodo and Rinca, Pink Beach on Komodo's east coast south
        of Loh Liang, Rinca south close to Flores, Kalong mangrove
        off Rinca's north coast, Kelor/Kanawa/Siaba/Sebayur gateway
        islets, Taka Makassar mid-sea, harbour east on West Flores
        with Puncak Waringin behind it. Crossing compressed. */
      var BJ={"Pulau Padar":[-3.6,3.4],"Pulau Komodo":[-9.2,-1.2],
        "Pink Beach":[-6.4,1.6],"Pulau Rinca":[1.2,4.0],
        "Pelabuhan Labuan Bajo":[9.6,-2.4],"Puncak Waringin":[11.2,0.8],
        "Pulau Kelor":[6.6,-0.4],"Pulau Kanawa":[5.4,-4.2],
        "Taka Makassar & Manta Point":[-2.4,-2.6],
        "Pulau Kalong":[3.8,1.0],"Pulau Siaba":[0.6,-4.6],
        "Pulau Sebayur":[2.9,-6.0],"Gili Lawa":[-7.8,-5.4]};
      names.forEach(function(nm,i){if(BJ[nm])place[i]=BJ[nm].slice();});}
    if(id==="palembang"){/* research 2026-12-24 cartogram: north up,
        landscape, broken scale. Dempo SW + Pagar Alam east foot, brown
        Musi SW->NE, Palembang inset NE magnified: Ampera centre deck
        N-S, fort/mosque/museum on Ilir north bank west, Kemaro in the
        river ENE, Jakabaring SE on Ulu south bank. */
      var PL={"Jembatan Ampera":[3.2,-2.2],"Benteng Kuto Besak":[0.6,-3.6],
        "Pulau Kemaro":[8.6,-3.6],"Masjid Agung Palembang":[-0.4,-5.8],
        "Museum Sultan Mahmud Badaruddin II":[-2.6,-4.6],
        "Jakabaring Sport City":[7.4,1.7],
        "Gunung Dempo & Pagar Alam":[-7.6,3.9]};
      names.forEach(function(nm,i){if(PL[nm])place[i]=PL[nm].slice();});}
    if(id==="rajaampat"){/* research 2026-12-24 cartogram: north up,
        portrait compressed-sea. Wayag far NW, Waigeo big NE with
        Mayalibit slit, Waisai on Waigeo south coast (not an island),
        Pianemo mid-west in the Fam Islands, Misool second big island
        far south-west across an empty sea gap. Bearings/order exact,
        Waigeo->Misool sea shortened, marked in terrain. */
      var RA={"Pianemo (Piaynemo)":[-3.6,-0.6],"Wayag":[-6.0,-8.6],
        "Waigeo & Teluk Mayalibit":[4.2,-5.5],"Waisai":[4.6,-2.95],
        "Misool":[-3.2,8.2]};
      names.forEach(function(nm,i){if(RA[nm])place[i]=RA[nm].slice();});}
    if(id==="karimunjawa"){/* research 2026-12-24 cartogram: north up,
        landscape, destination-compressed (Cemara pulled in, small
        islands enlarged, bearings/order true). Karimunjawa +
        Kemujan rabbit twins centre-east joined by mangrove
        channel/bridge, town+harbour SW coast, Menjangan Besar
        immediately south of town, Menjangan Kecil SW of it,
        Cemara Besar/Kecil far NW (Besar north), Gosong between,
        Sintok/Cilik low east, Jepara off-board SE inset. */
      var KJ={"Penangkaran Hiu Menjangan Besar":[0.55,6.15],
        "Pulau Karimunjawa & Kota Pelabuhan":[2.1,3.6],
        "Bukit Love & Joko Tuo":[0.5,1.7],
        "Pantai Tanjung Gelam":[-2.7,0.1],
        "Pulau Menjangan Kecil":[-2.35,6.3],
        "Pulau Cemara Besar":[-7.3,-4.2],
        "Pulau Cemara Kecil & Gosong Cemara":[-6.9,-1.35],
        "Kemujan & Hutan Mangrove":[3.4,-3.1],
        "Bandara Dewadaru":[5.6,-4.9]};
      names.forEach(function(nm,i){if(KJ[nm])place[i]=KJ[nm].slice();});}
    /* places at sea or on islands too small for the outline get an islet of their own */
    place.forEach(function(p,i){if(!onLand(p[0],p[1]))islets.push({x:p[0],z:p[1],r:footR(i)*1.25+0.25,i:i});});
    function inside(x,z){if(onLand(x,z))return true;for(var i=0;i<islets.length;i++){var q=islets[i];if((x-q.x)*(x-q.x)+(z-q.z)*(z-q.z)<q.r*q.r)return true;}return false;}
    (function relax(){var it2=place.map(function(p,i){return{i:i,p:p.slice(),o:p.slice(),r:footR(i)*0.58};});
      for(var it=0;it<110;it++){for(var a=0;a<it2.length;a++)for(var b=a+1;b<it2.length;b++){var A=it2[a],Bb=it2[b],dx=Bb.p[0]-A.p[0],dz=Bb.p[1]-A.p[1],d=Math.hypot(dx,dz)||0.001,m=A.r+Bb.r;
          if(d<m){var push=(m-d)/2,ux=dx/d,uz=dz/d;if(d<0.01){ux=Math.cos(a+b);uz=Math.sin(a+b);}
            var na=[A.p[0]-ux*push,A.p[1]-uz*push],nb=[Bb.p[0]+ux*push,Bb.p[1]+uz*push];if(inside(na[0],na[1])||!inside(A.p[0],A.p[1]))A.p=na;if(inside(nb[0],nb[1])||!inside(Bb.p[0],Bb.p[1]))Bb.p=nb;}}
        it2.forEach(function(q){q.p=[q.p[0]+(q.o[0]-q.p[0])*0.015,q.p[1]+(q.o[1]-q.p[1])*0.015];});}
      it2.forEach(function(q){place[q.i]=q.p;});})();
    islets.forEach(function(q){q.x=place[q.i][0];q.z=place[q.i][1];});
    var api={id:id,TOP:TOP,place:place,heroes:[],built:false,sel:null,stats:{},missing:missing,mainLocal:place[0]};
    o.subGroup.position.y=TOP;var mainHolder=new THREE.Group();
    o.subObjs.forEach(function(so,i){var p=place[i+1];so.dx=p[0];so.dz=p[1];so.holder.position.set(p[0],0,p[1]);so.delay=Math.min(1300,Math.hypot(p[0]-place[0][0],p[1]-place[0][1])*80);so.scale=0.3;});
    mainHolder.position.set(place[0][0],0,place[0][1]);o.subGroup.add(mainHolder);
    o.subObjs.push({holder:mainHolder,dx:place[0][0],dz:place[0][1],delay:300,type:R.main.type,scale:1,built:true,sfMain:true});
    var HX=FW*K/2+1.4,HZ=FH*K/2+1.4;
    if(id==="surabayavac"){HX=12.8;HZ=10.2;}
    if(id==="bali"){HX=13.4;HZ=11.2;}
    if(id==="banten"){HX=10.2;HZ=11.8;}
    if(id==="bogor"){HX=11.6;HZ=12.6;}
    if(id==="garut"){HX=12.4;HZ=9.2;}
    if(id==="cirebonvac"){HX=11.4;HZ=10.6;}
    if(id==="purwokerto"){HX=13.6;HZ=10.8;} /* Cilacap W lobe, ocean S */
    if(id==="tegal"){HX=13.9;HZ=10.4;}
    if(id==="blitar"){HX=13.9;HZ=10.2;} /* Kelud NE, ocean S */
    if(id==="pacitan"){HX=13.6;HZ=10.0;}
    if(id==="banyuwangi"){HX=13.9;HZ=10.6;} /* Bali sliver E, Papuma W, ocean S */
    if(id==="makassar"){HX=11.0;HZ=11.6;} /* Samalona offshore W, Toraja top, sea W */
    if(id==="manado"){HX=9.6;HZ=12.4;}
    if(id==="medan"){HX=10.4;HZ=12.9;}
    if(id==="padang"){HX=10.2;HZ=12.9;}
    if(id==="palembang"){HX=12.6;HZ=8.9;} /* Dempo SW, Kemaro ENE in river, strait NE */ /* Harau top-right, Pagai Selatan bottom-left, ocean W */ /* Belawan top, Sibea-bea bottom, strait NE */ /* Nain top, Tondano bottom, sea NW */
    if(id==="lombok"){HX=12.2;HZ=10.8;}
    if(id==="rajaampat"){HX=9.9;HZ=12.3;} /* portrait sea board: Wayag top-left, Misool bottom */
    if(id==="karimunjawa"){HX=11.6;HZ=9.0;} /* landscape sea board: Cemara NW, Jepara inset SE */
    if(id==="bajo"){HX=13.6;HZ=8.8;} /* sea-slab landscape: Komodo W edge, Flores slice E, ocean S */ /* Gilis NW offshore, Sekotong tail SW, ocean all round */ /* ghost belt E, ocean S */ /* Pantura panorama, sea N */ /* NE sea diagonal, Cipasung SW */ /* wide 3:2 board, ocean S */ /* square board, Ciletuh S, Cianjur E */ /* strait+Sumatra ghost W, Sawarna S */ /* whole island + Penida + Bukit lobe */ /* panorama cartogram wider than outline frame */

    function model(type,lod,i){var m=KIT&&KIT.has(type)?KIT.build(type,lod,i*7+3):null;
      if(!m){m=buildLandmark(type);var bb=new THREE.Box3().setFromObject(m),sz=bb.getSize(new THREE.Vector3());m.userData.r=Math.max(sz.x,sz.z)/2||1;m.userData.h=sz.y;m.userData.tris=0;m.userData.old=true;}
      return m;}
    function addPlace(i,holder){var h={i:i,name:names[i],type:types[i],holder:holder,lods:{},cur:-1,fr:footR(i)};
      var m=model(h.type,1,i);h.s=h.fr/m.userData.r;m.scale.setScalar(h.s);holder.add(m);h.lods[1]=m;h.cur=1;h.h=(m.userData.h||1)*h.s;h.old=!!m.userData.old;
      var blob=new THREE.Mesh(new THREE.CircleGeometry(h.fr*1.05,24),new THREE.MeshBasicMaterial({color:0x0a3a30,transparent:true,opacity:0.16,depthWrite:false}));
      blob.rotation.x=-Math.PI/2;blob.position.y=0.012;holder.add(blob);api.heroes.push(h);return h;}
    function setLod(h,l){if(h.old||h.cur===l)return;
      if(!h.lods[l]){var t0=performance.now(),m=model(h.type,l,h.i);m.scale.setScalar(h.s);h.holder.add(m);h.lods[l]=m;api.stats["build_"+h.type+"_lod"+l+"_ms"]=Math.round(performance.now()-t0);}
      Object.keys(h.lods).forEach(function(k){h.lods[k].visible=(+k===l);});h.cur=l;renderer.shadowMap.needsUpdate=true;
      if(LOWFX&&l===1&&h.lods[0]){h.holder.remove(h.lods[0]);h.lods[0].traverse(function(x){if(x.geometry)x.geometry.dispose();});delete h.lods[0];}}
    function soonMarker(){var g=new THREE.Group();var m=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.09,0.5,8),cm(0xffffff));m.position.y=0.25;g.add(m);
      var f=new THREE.Mesh(new THREE.BoxGeometry(0.34,0.22,0.03),cm(0x12b5a5));f.position.set(0.17,0.45,0);g.add(f);return sfBake(g,{cast:false});}


    /* terrain profile: match the real place, not all forest.
       coast N/S/E/W = sea+sand on that side, hills = green cones in that third,
       lake = big blue water at that named place, farm = field patches, city = urban. */
    var TERRAIN={semarang:{coast:"N",hills:"S",lake:"Rawa Pening",farm:1,city:1},
      jakarta:{coast:"N",city:1},bogor:{farm:1},bandung:{farm:1,city:1},
      banten:{farm:1},solo:{farm:1},surabayavac:{coast:"N",city:1,farm:1},
      malang:{coast:"S",farm:1},bromo:{},dieng:{farm:1},
      bali:{farm:1},lombok:{farm:1},makassar:{farm:1} /* sea/city custom: strait W, no sand */,
      manado:{farm:1} /* sea/city custom: Celebes NW, bay centre */,medan:{farm:1} /* sea/city/lake custom: Malacca NE, Toba diagonal S */,
      padang:{farm:1} /* sea/city custom: Indian Ocean W diagonal, plateau E */,palembang:{farm:1},bajo:{farm:1} /* sea custom: gold savanna islands W, Flores green E, no paddies on park */,rajaampat:{} /* sea custom: deep-blue board, jungle karst, no fields */,karimunjawa:{} /* sea custom: Java Sea board, reef halos, no fields */ /* river/city custom: brown Musi SW-NE, Ilir/Ulu banks, Dempo SW */,lamonganvac:{coast:"N",farm:1},
      tegal:{coast:"N",farm:1},cirebonvac:{farm:1},purwokerto:{coast:"S",hills:"N",farm:1},cirebon:{coast:"N",farm:1},demak:{coast:"N",farm:1},kudus:{farm:1,hills:"N"},tuban:{coast:"N",farm:1},lamongan:{coast:"N",farm:1},gresik:{coast:"N",farm:1},surabaya:{coast:"N",city:1},
      garut:{coast:"S",hills:"N",farm:1},pacitan:{coast:"S"},
      blitar:{coast:"S",farm:1},banyuwangi:{farm:1}}; /* seas custom: Java Sea N, Bali Strait E, Indian Ocean S */
    var TP=TERRAIN[id]||{farm:1};
    function buildTerrain(w){
      var minX=1e9,maxX=-1e9,minZ=1e9,maxZ=-1e9;
      units.forEach(function(u){u.rings.forEach(function(rg){rg.forEach(function(p){
        if(p[0]<minX)minX=p[0];if(p[0]>maxX)maxX=p[0];
        if(p[1]<minZ)minZ=p[1];if(p[1]>maxZ)maxZ=p[1];});});});
      var Wd=maxX-minX,Ht=maxZ-minZ,bg=new THREE.Group();
      function flatBox(w2,d2,c,x,y,z){var m=new THREE.Mesh(new THREE.BoxGeometry(w2,0.06,d2),cm(c));
        m.position.set(x,y,z);m.receiveShadow=true;bg.add(m);return m;}
      if(TP.coast){var seaC=0x17b6c9,sandC=0xf6dc9f;
        if(TP.coast==="N"){flatBox(Wd*1.5,7,seaC,(minX+maxX)/2,TOP-0.55,minZ-3.2);
          flatBox(Wd*1.15,1.1,sandC,(minX+maxX)/2,TOP-0.18,minZ+0.1);}
        if(TP.coast==="S"){flatBox(Wd*1.5,7,seaC,(minX+maxX)/2,TOP-0.55,maxZ+3.2);
          flatBox(Wd*1.15,1.1,sandC,(minX+maxX)/2,TOP-0.18,maxZ-0.1);}
        if(TP.coast==="W"){flatBox(7,Ht*1.5,seaC,minX-3.2,TOP-0.55,(minZ+maxZ)/2);
          flatBox(1.1,Ht*1.15,sandC,minX+0.1,TOP-0.18,(minZ+maxZ)/2);}
        if(TP.coast==="E"){flatBox(7,Ht*1.5,seaC,maxX+3.2,TOP-0.55,(minZ+maxZ)/2);
          flatBox(1.1,Ht*1.15,sandC,maxX-0.1,TOP-0.18,(minZ+maxZ)/2);}
      }
      if(TP.lake){var li=names.indexOf(TP.lake);
        if(li>=0){var lp=place[li],lr=footR(li)*1.5;
          var lake=new THREE.Mesh(new THREE.CylinderGeometry(lr,lr*1.05,0.1,36),cm(0x1d9fd1));
          lake.position.set(lp[0],TOP+0.015,lp[1]);lake.scale.z=0.78;lake.receiveShadow=true;bg.add(lake);
          var rim=new THREE.Mesh(new THREE.TorusGeometry(lr,0.09,6,40),cm(0xf6dc9f));
          rim.rotation.x=Math.PI/2;rim.position.set(lp[0],TOP+0.03,lp[1]);rim.scale.set(1,0.78,1);bg.add(rim);}}
      if(id==="semarang"){/* city 1 system sample, research 2026-12-24: port coast,
          canals, airport, hill step, Ungaran massif, toll viaduct, hyacinth lake */
        var P0=function(nm){var i=names.indexOf(nm);return i>=0?place[i]:[(minX+maxX)/2,(minZ+maxZ)/2];};
        var law=P0("Lawang Sewu"),kot=P0("Kota Lama Semarang"),maj=P0("Masjid Agung Jawa Tengah"),
            ged=P0("Candi Gedong Songo"),sem=P0("Dusun Semilir"),eli=P0("Eling Bening"),
            sal=P0("Saloka Theme Park"),mus=P0("Museum Kereta Api Ambarawa"),raw=P0("Rawa Pening");
        function bx2(c,w2,h2,d2,x,y,z,ry){var m=new THREE.Mesh(new THREE.BoxGeometry(w2,h2,d2),cm(c));
          m.position.set(x,y,z);m.rotation.y=ry||0;m.receiveShadow=true;bg.add(m);return m;}
        function seg2(c,w2,a,b,y){var dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
          return bx2(c,L,0.05,w2,(a[0]+b[0])/2,y,(a[1]+b[1])/2,-Math.atan2(dz,dx));}
        function blob2(c,rx,ry,rz,x,y,z){var m=new THREE.Mesh(
          new THREE.SphereGeometry(1,LOWFX?12:20,LOWFX?8:12,0,Math.PI*2,0,Math.PI/2),cm(c));
          m.scale.set(rx,ry,rz);m.position.set(x,y,z);m.receiveShadow=true;bg.add(m);return m;}
        /* grey quay + Tanjung Emas port: containers, cranes, breakwaters */
        flatBox(Wd*1.08,0.85,0x9aa0a3,(minX+maxX)/2,TOP-0.04,minZ+0.35);
        var contC=[0xd9534f,0x2f7fe0,0x2fbf71,0xff8a3c,0x7c5cd6];
        for(var ci2=0;ci2<(LOWFX?10:18);ci2++)
          bx2(contC[ci2%5],0.55,0.22,0.24,kot[0]-1.6+(ci2%6)*0.62,
            TOP+0.08+Math.floor(ci2/6)*0.23,minZ+0.3+(ci2%2)*0.3);
        [kot[0]-1.2,kot[0]+0.6].forEach(function(cx2){
          bx2(0xe8e8e8,0.09,1.15,0.09,cx2,TOP+0.55,minZ+0.15);
          bx2(0xe8e8e8,0.09,1.15,0.09,cx2+0.7,TOP+0.55,minZ+0.15);
          bx2(0xff8a3c,1.7,0.09,0.09,cx2+0.2,TOP+1.12,minZ-0.25);});
        seg2(0x8d9499,0.16,[kot[0]-2.6,minZ-1.5],[kot[0]+2.2,minZ-1.7],TOP-0.42);
        seg2(0x8d9499,0.14,[kot[0]-2.2,minZ-2.4],[kot[0]+1.8,minZ-2.5],TOP-0.42);
        /* Ahmad Yani runway west, parallel to coast */
        var rw=bx2(0x4a4f55,3.4,0.05,0.42,minX+Wd*0.2,TOP+0.03,minZ+Ht*0.055,0.1);
        for(var rd2=0;rd2<6;rd2++)bx2(0xffffff,0.3,0.055,0.06,
          minX+Wd*0.2-1.4+rd2*0.56,TOP+0.045,minZ+Ht*0.055-(rd2-2.5)*0.056,0.1);
        /* flood canals straight north to sea + Pantura E-W */
        [law[0]-1.35,maj[0]+1.15].forEach(function(cx3){
          flatBox(0.3,Ht*0.17,0x9fc6cf,cx3,TOP+0.02,minZ+Ht*0.085);});
        flatBox(Wd*1.02,0.34,0x5a5f66,(minX+maxX)/2,TOP+0.025,minZ+Ht*0.1);
        /* Semarang Dhuwur hill step across upper-middle, west higher */
        for(var hs=0;hs<7;hs++){var hx2=minX+Wd*(0.08+hs*0.14);
          blob2(hs%2?0x66b552:0x5aa64d,Wd*0.11,0.42+(6-hs)*0.05,1.15,
            hx2,TOP-0.12,minZ+Ht*0.3+Math.sin(hs*1.4)*0.35);}
        /* Mount Ungaran broad massif west of Gedong Songo, tea contours, pines */
        blob2(0x4f8f46,3.1,1.05,2.7,ged[0]-1.9,TOP-0.18,ged[1]-1.7);
        blob2(0x5aa64d,2.4,0.8,2.1,ged[0]+0.7,TOP-0.15,ged[1]-2.6);
        blob2(0x66b552,2.0,0.62,1.8,ged[0]-2.6,TOP-0.12,ged[1]+0.9);
        [1.9,1.45,1.0].forEach(function(rr,ri){
          var ring=new THREE.Mesh(new THREE.TorusGeometry(rr,0.05,5,36),cm(0xa8c686));
          ring.rotation.x=Math.PI/2;ring.scale.set(1.25,1,1);
          ring.position.set(ged[0]-1.9,TOP+0.32+ri*0.24,ged[1]-1.7);bg.add(ring);});
        for(var pn=0;pn<(LOWFX?14:26);pn++){var pa=rnd()*Math.PI*2,pd=1.1+rnd()*1.9;
          var px2=ged[0]-1.9+Math.cos(pa)*pd*1.25,pz2=ged[1]-1.7+Math.sin(pa)*pd;
          if(Math.hypot(px2-ged[0],pz2-ged[1])<2.3)continue;
          var pine=new THREE.Mesh(new THREE.ConeGeometry(0.17,0.55,7),cm(0x2f7d3e));
          pine.position.set(px2,TOP+0.55,pz2);bg.add(pine);}
        /* Bandungan terraces + flower flecks east of Gedong Songo */
        for(var tr=0;tr<5;tr++)bx2([0x8ccf52,0xa8d86a,0x7fbf5a,0xb9e36a,0x69a84f][tr],
          2.2-tr*0.28,0.09,0.34,ged[0]+2.5,TOP+0.05+tr*0.09,ged[1]+0.5+tr*0.36);
        for(var fl=0;fl<(LOWFX?8:16);fl++)
          bx2([0xff4d6d,0xffc531,0xff8fab,0xa78bfa][fl%4],0.13,0.1,0.13,
            ged[0]+1.7+rnd()*1.7,TOP+0.32,ged[1]+0.4+rnd()*1.7);
        /* Semarang-Solo toll: pale twin carriageway, viaduct piers Ungaran-Bawen */
        var toll=[[minX-0.5,law[1]+2.6],[law[0]+1.7,law[1]+2.3],
          [sem[0]-0.9,sem[1]-2.7],[sem[0]+0.9,sem[1]-0.7],
          [sal[0]+1.5,sal[1]-0.4],[maxX+0.6,maxZ-0.4]];
        for(var ts=0;ts<toll.length-1;ts++){
          seg2(0xc9ccd1,0.4,toll[ts],toll[ts+1],TOP+0.07);
          seg2(0xffffff,0.06,toll[ts],toll[ts+1],TOP+0.1);
          if(ts===2)for(var vp=0;vp<5;vp++){var vt=vp/4;
            var pier=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.09,0.55,7),cm(0xb9bdc2));
            pier.position.set(toll[ts][0]+(toll[ts+1][0]-toll[ts][0])*vt,TOP-0.18,
              toll[ts][1]+(toll[ts+1][1]-toll[ts][1])*vt);bg.add(pier);}}
        /* old Semarang-Yogyakarta road via Ambarawa, warm grey narrower */
        var old=[[law[0],law[1]+0.6],[law[0]-0.4,(law[1]+mus[1])/2],
          [mus[0]+0.7,mus[1]-1.2],[mus[0]-0.3,mus[1]+1.3],[mus[0]-0.6,maxZ+0.4]];
        for(var os=0;os<old.length-1;os++)seg2(0x8a7f72,0.24,old[os],old[os+1],TOP+0.05);
        /* Rawa Pening hyacinth mats + lift nets over the lake disc */
        var lr2=footR(names.indexOf("Rawa Pening"))*1.5;
        for(var hy=0;hy<(LOWFX?16:30);hy++){var ha=rnd()*Math.PI*2,hd=0.3+Math.sqrt(rnd())*0.66;
          var mat=new THREE.Mesh(new THREE.CylinderGeometry(0.3+rnd()*0.4,0.36+rnd()*0.4,0.06,10),
            cm([0x69a84f,0x7fbf5a,0x558f42][hy%3]));
          mat.position.set(raw[0]+Math.cos(ha)*lr2*hd,TOP+0.1,raw[1]+Math.sin(ha)*lr2*0.78*hd);
          bg.add(mat);}
        [[-0.45,-0.3],[0.35,0.4],[0.75,-0.45]].forEach(function(q){
          bx2(0x8a5a34,0.5,0.05,0.5,raw[0]+q[0]*lr2,TOP+0.22,raw[1]+q[1]*lr2*0.78);
          bx2(0xbfe9ff,0.46,0.03,0.46,raw[0]+q[0]*lr2,TOP+0.5,raw[1]+q[1]*lr2*0.78);});
        /* paddy checkerboard around lake south/east */
        for(var gx=0;gx<7;gx++)for(var gz=0;gz<3;gz++){
          var px3=raw[0]-lr2-0.4+gx*1.05,pz3=raw[1]+lr2*0.72+gz*0.8;
          if(Math.hypot(px3-sal[0],pz3-sal[1])<2.2)continue;
          bx2((gx+gz)%2?0x8fc15a:0xc9d66b,0.95,0.05,0.7,px3,TOP+0.03,pz3);}
        /* hazy Telomoyo/Merbabu backdrop south edge, low contrast */
        [[raw[0]-3.4,0.85,1.7],[raw[0]+3.2,1.05,2.0]].forEach(function(q){
          var cone=new THREE.Mesh(new THREE.ConeGeometry(q[2],q[1],14),cm(0x9db8ad));
          cone.position.set(q[0],TOP-0.5+q[1]/2,maxZ+2.4);bg.add(cone);});
      }
      if(id==="malang"){/* city 3 system, research 2026-12-24: Batu highland NW stepping
          down to Malang plateau, Arjuno-Welirang north wall, Kawi-Butak-Panderman west,
          Tengger Sand Sea ENE (not SE) + Semeru behind, Brantas ribbon, south ocean */
        var P0=function(nm){var i=names.indexOf(nm);return i>=0?place[i]:[(minX+maxX)/2,(minZ+maxZ)/2];};
        var ang=P0("Museum Angkut"),j3=P0("Jatim Park 3"),san=P0("Santerra de Laponte"),
            pet=P0("Petik Apel"),bro=P0("Bromo (dari Malang)"),sel=P0("Taman Rekreasi Selecta"),
            ron=P0("Coban Rondo"),rai=P0("Coban Rais"),jod=P0("Kampung Jodipan"),
            bal=P0("Pantai Balekambang"),pri=P0("Taman Safari Prigen"),mad=P0("Madakaripura");
        function bx2(c,w2,h2,d2,x,y,z,ry){var m=new THREE.Mesh(new THREE.BoxGeometry(w2,h2,d2),cm(c));
          m.position.set(x,y,z);m.rotation.y=ry||0;m.receiveShadow=true;bg.add(m);return m;}
        function seg2(c,w2,a,b,y){var dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
          return bx2(c,L,0.05,w2,(a[0]+b[0])/2,y,(a[1]+b[1])/2,-Math.atan2(dz,dx));}
        function blob2(c,rx,ry,rz,x,y,z){var m=new THREE.Mesh(
          new THREE.SphereGeometry(1,LOWFX?12:20,LOWFX?8:12,0,Math.PI*2,0,Math.PI/2),cm(c));
          m.scale.set(rx,ry,rz);m.position.set(x,y,z);m.receiveShadow=true;bg.add(m);return m;}
        function peak(c,r,h,x,z){var m=new THREE.Mesh(new THREE.ConeGeometry(r,h,LOWFX?10:16),cm(c));
          m.position.set(x,TOP-0.15+h/2,z);m.receiveShadow=true;bg.add(m);return m;}
        var batuC=[(ang[0]+j3[0]+sel[0])/3,(ang[1]+j3[1]+sel[1])/3];
        /* Batu highland shelf (deep green, raised) stepping down to Malang plateau (pale) */
        blob2(0x4f9e4a,4.6,0.85,3.6,batuC[0],TOP-0.55,batuC[1]);
        blob2(0x5aa64d,3.4,0.62,2.7,batuC[0]+1.6,TOP-0.5,batuC[1]+1.5);
        blob2(0xa8c686,3.8,0.42,3.0,(batuC[0]+jod[0])/2+0.6,TOP-0.42,(batuC[1]+jod[1])/2);
        blob2(0xd8d2b8,3.2,0.3,2.6,jod[0],TOP-0.38,jod[1]);
        /* Arjuno-Welirang twin stratovolcanoes, north wall west of Prigen */
        var arjX=(sel[0]+pri[0])/2-0.6,arjZ=minZ+Ht*0.07;
        blob2(0x5a8f52,4.4,0.9,2.2,arjX,TOP-0.5,arjZ+0.7);
        peak(0x6f9d55,2.5,2.6,arjX+0.9,arjZ);
        peak(0x7fa860,2.2,2.25,arjX-1.5,arjZ+0.25);
        peak(0x8da36a,1.5,1.5,arjX-3.4,arjZ+0.8);
        /* Kawi-Butak-Panderman wall wrapping Batu west/southwest */
        peak(0x5aa64d,2.1,1.95,minX+Wd*0.045,ron[1]-1.2);
        peak(0x4f9e4a,2.3,2.15,minX+Wd*0.035,(ron[1]+rai[1])/2+0.6);
        peak(0x66b552,1.9,1.7,rai[0]-1.7,rai[1]+1.5);
        blob2(0x5aa64d,2.6,0.7,3.4,minX+Wd*0.07,(ron[1]+rai[1])/2,TOP-0.5);
        /* Tengger caldera: flat ash-grey Sand Sea disc, green rim, Semeru backdrop SE */
        var sand=new THREE.Mesh(new THREE.CylinderGeometry(3.55,3.7,0.14,LOWFX?28:44),cm(0xb8ab94));
        sand.position.set(bro[0],TOP+0.02,bro[1]);sand.scale.z=0.86;sand.receiveShadow=true;bg.add(sand);
        var srim=new THREE.Mesh(new THREE.TorusGeometry(3.55,0.3,6,LOWFX?28:44),cm(0x7d9a5c));
        srim.rotation.x=Math.PI/2;srim.position.set(bro[0],TOP+0.1,bro[1]);srim.scale.set(1,0.86,1);bg.add(srim);
        blob2(0x9ccf5a,1.7,0.4,1.1,bro[0]-0.7,TOP-0.12,bro[1]+2.7);
        peak(0x6f9d55,2.7,3.0,bro[0]+3.3,bro[1]+3.1);
        peak(0x7fa860,1.8,1.9,bro[0]+5.6,bro[1]+4.4);
        /* Madakaripura gorge hills NE, Prigen rainforest slope */
        blob2(0x4f8f46,2.2,0.75,1.9,mad[0]+0.8,TOP-0.45,mad[1]-0.8);
        blob2(0x5aa64d,2.6,0.7,2.1,pri[0],TOP-0.5,pri[1]-1.1);
        /* south descent hills + coast headlands, foam lines on the ocean band */
        for(var sh=0;sh<6;sh++)blob2(sh%2?0x66b552:0x5aa64d,2.4,0.55,1.6,
          minX+Wd*(0.1+sh*0.13),TOP-0.45,maxZ-Ht*0.16+Math.sin(sh*1.7)*0.5);
        seg2(0xffffff,0.16,[minX+1,maxZ+0.75],[maxX-1,maxZ+0.55],TOP-0.44);
        seg2(0xffffff,0.12,[minX+2.5,maxZ+1.7],[maxX-2,maxZ+1.5],TOP-0.44);
        /* Brantas ribbon: Arjuno -> east side of Batu -> Malang/Jodipan -> southwest exit */
        var river=[[arjX+0.4,arjZ+1.6],[sel[0]+1.5,sel[1]+0.4],[j3[0]+0.9,j3[1]-0.4],
          [jod[0]+0.55,jod[1]-0.7],[jod[0]+0.35,jod[1]+0.8],
          [(jod[0]+bal[0])/2+0.8,(jod[1]+bal[1])/2],[bal[0]+2.2,bal[1]-2.2],[minX+1.2,maxZ-0.6]];
        for(var rv=0;rv<river.length-1;rv++)seg2(0x2f9fd1,0.3,river[rv],river[rv+1],TOP+0.045);
        /* roads: grey ribbons with pale centre line, following the real corridors */
        function road(pts){for(var i=0;i<pts.length-1;i++){
          seg2(0x6b7280,0.34,pts[i],pts[i+1],TOP+0.035);
          seg2(0xffffff,0.06,pts[i],pts[i+1],TOP+0.065);}}
        road([jod,j3,ang]);                                   /* Malang-Batu spine */
        road([ang,san,ron,[minX-0.6,ron[1]+0.4]]);           /* Batu-Pujon west */
        road([ang,sel,pet,[pet[0]+0.4,minZ-0.4]]);           /* Batu-Selecta north */
        road([jod,[pri[0]-0.5,(jod[1]+pri[1])/2],pri,[pri[0]+0.8,minZ-0.4]]); /* to Prigen/Surabaya */
        road([jod,[(jod[0]+bro[0])/2,jod[1]+0.9],[bro[0]-2.6,bro[1]+2.2],[bro[0]-0.7,bro[1]+0.9]]); /* Tumpang-Jemplang */
        road([[bro[0]+1.8,bro[1]-1.6],mad,[mad[0]+1.6,mad[1]-1.8]]); /* Sukapura-Madakaripura */
        road([jod,[(jod[0]+bal[0])/2-0.7,(jod[1]+bal[1])/2],bal]);   /* south to Balekambang */
        /* orchard shelf north of Batu: contour rows of trees with red fruit dots */
        for(var or2=0;or2<(LOWFX?22:44);or2++){
          var ox=pet[0]-1.9+(or2%11)*0.38,oz=pet[1]-1.15+Math.floor(or2/11)*0.42;
          if(Math.hypot(ox-pet[0],oz-pet[1])<1.55||Math.hypot(ox-sel[0],oz-sel[1])<1.55)continue;
          var ot=new THREE.Mesh(new THREE.ConeGeometry(0.17,0.42,7),cm(0x3f9e4a));
          ot.position.set(ox,TOP+0.24,oz);bg.add(ot);
          bx2(0xd62828,0.09,0.09,0.09,ox+0.1,TOP+0.32,oz+0.06);}
        /* Santerra flower terraces + pine forest around Coban Rondo/Rais */
        for(var ft2=0;ft2<4;ft2++)bx2([0xff4d6d,0xffc531,0xa78bfa,0xff8fab][ft2],
          2.3-ft2*0.3,0.07,0.34,san[0]-0.4,TOP+0.06+ft2*0.07,san[1]+1.55+ft2*0.36);
        for(var pn=0;pn<(LOWFX?16:32);pn++){var pa=rnd()*Math.PI*2,pd=1.7+rnd()*1.6;
          var cx3=pn%2?ron[0]:rai[0],cz3=pn%2?ron[1]:rai[1];
          var px2=cx3+Math.cos(pa)*pd,pz2=cz3+Math.sin(pa)*pd*0.8;
          if(!onLand(px2,pz2))continue;
          var pine=new THREE.Mesh(new THREE.ConeGeometry(0.19,0.62,7),cm(0x2f7d3e));
          pine.position.set(px2,TOP+0.32,pz2);bg.add(pine);}
      }
      if(id==="bandung"){/* city 4 system, research 2026-12-24: flat city basin
          upper-third, steep Lembang north wall + Cikole pine + Tangkuban boat
          ridge, flat rice south basin, SW Ciwidey/Patuha tea fork, S Pangalengan
          reservoir fork, Burangrang NW, Manglayang E, three road spines */
        var P0=function(nm){var i=names.indexOf(nm);return i>=0?place[i]:[(minX+maxX)/2,(minZ+maxZ)/2];};
        var kaw=P0("Kawah Putih Ciwidey"),tan=P0("Tangkuban Parahu"),far=P0("Farmhouse Lembang"),
            gre=P0("Great Asia Africa"),orc=P0("Orchid Forest Cikole"),flo=P0("Floating Market Lembang"),
            dus=P0("Dusun Bambu"),sau=P0("Saung Angklung Udjo"),tra=P0("Trans Studio Bandung"),
            pan=P0("Pangalengan"),bra=P0("Jalan Braga");
        function bx2(c,w2,h2,d2,x,y,z,ry){var m=new THREE.Mesh(new THREE.BoxGeometry(w2,h2,d2),cm(c));
          m.position.set(x,y,z);m.rotation.y=ry||0;m.receiveShadow=true;bg.add(m);return m;}
        function seg2(c,w2,a,b,y){var dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
          return bx2(c,L,0.05,w2,(a[0]+b[0])/2,y,(a[1]+b[1])/2,-Math.atan2(dz,dx));}
        function blob2(c,rx,ry,rz,x,y,z){var m=new THREE.Mesh(
          new THREE.SphereGeometry(1,LOWFX?12:20,LOWFX?8:12,0,Math.PI*2,0,Math.PI/2),cm(c));
          m.scale.set(rx,ry,rz);m.position.set(x,y,z);m.receiveShadow=true;bg.add(m);return m;}
        function peak(c,r,h,x,z){var m=new THREE.Mesh(new THREE.ConeGeometry(r,h,LOWFX?10:16),cm(c));
          m.position.set(x,TOP-0.15+h/2,z);m.receiveShadow=true;bg.add(m);return m;}
        var cityC=[(bra[0]+sau[0]+tra[0])/3,(bra[1]+sau[1]+tra[1])/3];
        /* flat basin ellipse floor (warm pale), city fabric fades north/south */
        blob2(0xe6d9b8,5.6,0.34,3.6,cityC[0]-0.4,TOP-0.4,cityC[1]);
        blob2(0xd8d2b8,3.6,0.28,2.5,bra[0]+0.7,TOP-0.36,bra[1]+0.3);
        /* north wall: Dago slope -> Lembang plateau -> Cikole pine shelf */
        blob2(0x8ccf6a,5.4,0.62,2.3,0.5,TOP-0.5,-3.1);
        blob2(0x69b84f,5.8,0.85,2.6,0.3,TOP-0.55,-4.9);
        blob2(0x3f8f46,5.2,1.0,2.2,0.8,TOP-0.6,-6.5);
        /* Tangkuban broad boat ridge behind destination, Burangrang NW, Manglayang E */
        var ridge=blob2(0x5a8f52,4.6,1.35,2.0,tan[0],TOP-0.65,tan[1]-1.5);ridge.scale.x=5.4;
        peak(0x5aa64d,2.5,2.3,dus[0]-2.2,dus[1]-1.6);
        peak(0x66b552,2.1,1.8,maxX-Wd*0.06,sau[1]-2.0);
        blob2(0x69b84f,2.4,0.7,3.2,maxX-Wd*0.07,TOP-0.5,cityC[1]-0.5);
        /* Lembang veg/strawberry patchwork on plateau */
        for(var vp=0;vp<(LOWFX?18:36);vp++){
          var vx=-3.6+(vp%9)*0.92,vz=-5.55+Math.floor(vp/9)*0.62;
          if(Math.hypot(vx-far[0],vz-far[1])<2.0||Math.hypot(vx-gre[0],vz-gre[1])<2.0||
             Math.hypot(vx-flo[0],vz-flo[1])<2.0||Math.hypot(vx-dus[0],vz-dus[1])<2.0)continue;
          bx2([0x8ccf52,0xa8d86a,0x7fbf5a,0xb9e36a][vp%4],0.82,0.06,0.52,vx,TOP+0.16,vz);
          if(vp%3===0)bx2(0xd62828,0.11,0.09,0.11,vx+0.2,TOP+0.22,vz);}
        /* Cikole darkest pine belt */
        for(var pn=0;pn<(LOWFX?20:42);pn++){
          var px2=-3.9+rnd()*8.6,pz2=-7.6+rnd()*1.9;
          if(Math.hypot(px2-tan[0],pz2-tan[1])<2.3||Math.hypot(px2-orc[0],pz2-orc[1])<2.1)continue;
          var pine=new THREE.Mesh(new THREE.ConeGeometry(0.2,0.85,7),cm(0x1f6b3a));
          pine.position.set(px2,TOP+0.55,pz2);bg.add(pine);}
        /* Bosscha white dome SW of Floating Market */
        var bos=[flo[0]-1.15,flo[1]+1.0];
        bx2(0xfff7ea,0.85,0.42,0.7,bos[0],TOP+0.32,bos[1]);
        var dome=new THREE.Mesh(new THREE.SphereGeometry(0.34,LOWFX?12:20,10,0,Math.PI*2,0,Math.PI/2),cm(0xffffff));
        dome.position.set(bos[0],TOP+0.53,bos[1]);bg.add(dome);
        bx2(0x374151,0.09,0.3,0.36,bos[0],TOP+0.78,bos[1]);
        /* Gedung Sate: white block + satay-skewer spire, north-centre city */
        var sat=[bra[0]+1.55,bra[1]-1.55];
        bx2(0x8ccf52,1.9,0.07,1.15,sat[0],TOP+0.05,sat[1]);
        bx2(0xffffff,1.65,0.42,0.55,sat[0],TOP+0.3,sat[1]);
        bx2(0x374151,1.75,0.12,0.65,sat[0],TOP+0.56,sat[1]);
        bx2(0xffffff,0.34,0.85,0.4,sat[0],TOP+0.72,sat[1]);
        bx2(0x374151,0.1,0.55,0.1,sat[0],TOP+1.35,sat[1]);
        [0.16,0.12,0.085].forEach(function(rr,i){
          var ball=new THREE.Mesh(new THREE.SphereGeometry(rr,10,8),cm(0xd9a441));
          ball.position.set(sat[0],TOP+1.18+i*0.24,sat[1]);bg.add(ball);});
        /* south basin: flat rice grid + Citarum ribbon (gap before highlands) */
        for(var gx=0;gx<8;gx++)for(var gz=0;gz<3;gz++){
          var rx2=-3.4+gx*1.05,rz2=2.55+gz*0.78;
          if(Math.hypot(rx2-tra[0],rz2-tra[1])<2.1||Math.hypot(rx2-pan[0],rz2-pan[1])<2.3)continue;
          bx2((gx+gz)%2?0x9fd65a:0xd8e86f,0.95,0.05,0.68,rx2,TOP+0.03,rz2);}
        var cit=[[-4.6,3.15],[-1.6,2.95],[1.4,3.3],[4.4,3.05],[7.2,3.45]];
        for(var cv=0;cv<cit.length-1;cv++)seg2(0x2f9fd1,0.42,cit[cv],cit[cv+1],TOP+0.045);
        /* Cikapundung river N-S through city centre */
        var cik=[[0.7,-4.6],[bra[0]+0.55,bra[1]-1.2],[bra[0]+0.4,bra[1]+1.0],[0.9,3.1]];
        for(var ck=0;ck<cik.length-1;ck++)seg2(0x4db8d6,0.26,cik[ck],cik[ck+1],TOP+0.045);
        /* SW fork: Ciwidey strawberry town -> Rancabali tea contours -> Patuha */
        blob2(0x4f9e4a,4.4,0.95,3.2,kaw[0]+0.7,TOP-0.55,kaw[1]-0.5);
        peak(0x4f8f46,2.7,2.5,kaw[0]-1.7,kaw[1]-1.9);
        [2.6,2.05,1.5].forEach(function(rr,i){
          var ring=new THREE.Mesh(new THREE.TorusGeometry(rr,0.05,5,LOWFX?28:44),cm(0x8ccf52));
          ring.rotation.x=Math.PI/2;ring.position.set(kaw[0]+1.9,TOP+0.22+i*0.2,kaw[1]-1.7);
          ring.scale.set(1.2,0.9,1);bg.add(ring);});
        for(var sf=0;sf<(LOWFX?12:24);sf++){
          var sx2=kaw[0]+2.9+(sf%6)*0.55,sz2=kaw[1]-3.3+Math.floor(sf/6)*0.5;
          bx2(0x7fbf5a,0.48,0.06,0.42,sx2,TOP+0.1,sz2);
          bx2(0xd62828,0.1,0.09,0.1,sx2+0.12,TOP+0.16,sz2);}
        /* S fork: Pangalengan reservoir basin, Malabar/Wayang tea ring */
        blob2(0x5aa64d,4.2,0.9,3.0,pan[0],TOP-0.55,pan[1]+0.7);
        peak(0x5a8f52,2.4,2.1,pan[0]+3.1,pan[1]+1.5);
        peak(0x66b552,2.0,1.7,pan[0]-3.3,pan[1]+1.3);
        [2.5,1.95,1.4].forEach(function(rr,i){
          var ring=new THREE.Mesh(new THREE.TorusGeometry(rr,0.05,5,LOWFX?28:44),cm(0xa8d86a));
          ring.rotation.x=Math.PI/2;ring.position.set(pan[0]+1.8,TOP+0.2+i*0.2,pan[1]+1.9);
          ring.scale.set(1.15,0.9,1);bg.add(ring);});
        /* roads: cream ribbons, three spines */
        function road(pts){for(var i=0;i<pts.length-1;i++){
          seg2(0x8a7f72,0.4,pts[i],pts[i+1],TOP+0.035);
          seg2(0xf7ead2,0.3,pts[i],pts[i+1],TOP+0.06);}}
        var spineMid=[(far[0]+gre[0])/2,(far[1]+gre[1])/2];
        road([bra,[0.55,-2.2],spineMid,[flo[0]-1.5,flo[1]-0.4],[orc[0]-0.9,orc[1]+0.5],tan]); /* north spine */
        road([[0.55,-2.2],[-1.9,-3.6],dus]);                                     /* west branch Dusun */
        road([bra,[bra[0]+2.2,bra[1]-0.5],sau]);                                 /* east to Saung */
        road([bra,tra]);                                                         /* SE Trans Studio */
        road([bra,[-1.8,2.3],[-3.6,3.4],[kaw[0]+2.9,kaw[1]-2.4],kaw]);           /* SW Ciwidey fork */
        road([bra,[0.7,2.9],[pan[0]+0.5,pan[1]-2.2],pan]);                       /* S Pangalengan fork */
        road([[-3.6,3.4],[0.7,3.15]]);                                           /* Soreang-Banjaran link */
      }
      if(id==="dieng"){/* city 5 system, research 2026-12-24: caldera plateau
          NW (Prau grass ridge NE back wall, potato-terrace patchwork, pine
          rim), Menjer foothill step S, cloud/road gap, Sumbing-slope lobe SE
          with Sindoro+Sumbing muted cones and Kledung pass notch */
        var P0=function(nm){var i=names.indexOf(nm);return i>=0?place[i]:[(minX+maxX)/2,(minZ+maxZ)/2];};
        var sik=P0("Bukit Sikunir"),war=P0("Telaga Warna"),rat=P0("Batu Pandang Ratapan Angin"),
            arj=P0("Candi Arjuna"),kaw=P0("Kawah Sikidang"),nep=P0("Nepal van Java"),
            men=P0("Telaga Menjer"),sil=P0("Silancur Highland");
        function bx2(c,w2,h2,d2,x,y,z,ry){var m=new THREE.Mesh(new THREE.BoxGeometry(w2,h2,d2),cm(c));
          m.position.set(x,y,z);m.rotation.y=ry||0;m.receiveShadow=true;bg.add(m);return m;}
        function seg2(c,w2,a,b,y){var dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
          return bx2(c,L,0.05,w2,(a[0]+b[0])/2,y,(a[1]+b[1])/2,-Math.atan2(dz,dx));}
        function blob2(c,rx,ry,rz,x,y,z){var m=new THREE.Mesh(
          new THREE.SphereGeometry(1,LOWFX?12:20,LOWFX?8:12,0,Math.PI*2,0,Math.PI/2),cm(c));
          m.scale.set(rx,ry,rz);m.position.set(x,y,z);m.receiveShadow=true;bg.add(m);return m;}
        function peak(c,r,h,x,z){var m=new THREE.Mesh(new THREE.ConeGeometry(r,h,LOWFX?10:16),cm(c));
          m.position.set(x,TOP-0.15+h/2,z);m.receiveShadow=true;bg.add(m);return m;}
        /* plateau plinth (high, pale potato green) + caldera rim hills N/W */
        blob2(0x9dbe7a,5.6,0.5,3.9,-3.6,TOP-0.42,-1.2);
        blob2(0x8ccf6a,4.2,0.42,3.0,-4.6,TOP-0.4,1.6);
        for(var rm=0;rm<6;rm++)blob2(rm%2?0x5aa64d:0x4f8f46,2.1,0.85,1.5,
          minX+Wd*(0.06+rm*0.11),TOP-0.5,minZ+Ht*0.06+Math.sin(rm*1.5)*0.4);
        blob2(0x4f8f46,1.7,0.95,3.4,minX+Wd*0.045,TOP-0.5,-0.8);
        blob2(0x5aa64d,1.5,0.75,2.6,minX+Wd*0.06,TOP-0.48,2.6);
        /* Gunung Prau: long rounded grass ridge NE, 3 soft humps, NO cone;
           summit camp tents + Patak Banteng trail switchbacks on SE foot */
        blob2(0x86a860,3.4,1.15,1.7,1.1,TOP-0.55,-5.0);
        blob2(0x93b06a,2.5,1.35,1.5,2.6,TOP-0.55,-4.7);
        blob2(0xb7b06a,1.9,1.05,1.35,3.9,TOP-0.55,-4.35);
        blob2(0x7fa653,2.2,0.8,1.4,-0.5,TOP-0.5,-5.15);
        for(var tn=0;tn<(LOWFX?7:14);tn++){var tx2=1.5+rnd()*2.6,tz2=-4.95+rnd()*0.7;
          var tent=new THREE.Mesh(new THREE.ConeGeometry(0.17,0.22,4),
            cm([0xff8a3c,0x2f7fe0,0xffc531][tn%3]));
          tent.position.set(tx2,TOP+0.62+rnd()*0.18,tz2);tent.rotation.y=rnd()*3;bg.add(tent);}
        for(var sw=0;sw<5;sw++)seg2(0xc9b18c,0.14,
          [0.4+sw*0.55,-3.1-sw*0.32],[1.15+sw*0.55,-3.35-sw*0.32],TOP+0.1+sw*0.09);
        /* potato/cabbage terrace patchwork across the plateau floor */
        var PC=[0x5e8c3f,0x7fa653,0x9dbe7a,0x6b4a33,0xb9e36a];
        for(var vp=0;vp<(LOWFX?26:52);vp++){
          var vx=-8.3+(vp%10)*0.98,vz=-4.15+Math.floor(vp/10)*0.78;
          if(Math.hypot(vx-arj[0],vz-arj[1])<2.5||Math.hypot(vx-war[0],vz-war[1])<2.5||
             Math.hypot(vx-kaw[0],vz-kaw[1])<2.5||Math.hypot(vx-sik[0],vz-sik[1])<2.9||
             Math.hypot(vx-rat[0],vz-rat[1])<2.4)continue;
          bx2(PC[vp%5],0.88,0.06,0.66,vx,TOP+0.05,vz,(vp%3-1)*0.12);}
        /* frost-white field patches (embun upas mornings) */
        for(var fr=0;fr<(LOWFX?4:8);fr++)
          bx2(0xf4fafb,0.8,0.045,0.55,-7.6+rnd()*6.4,TOP+0.09,-3.6+rnd()*4.6,rnd()*0.5);
        /* pine/cemara clusters on rim + around Warna bowl */
        for(var pn=0;pn<(LOWFX?20:42);pn++){
          var px2=pn%2?war[0]+(rnd()-0.5)*5.6:minX+rnd()*Wd*0.52;
          var pz2=pn%2?war[1]-1.6-rnd()*1.3:minZ+rnd()*1.7;
          if(Math.hypot(px2-war[0],pz2-war[1])<2.4||Math.hypot(px2-rat[0],pz2-rat[1])<2.3)continue;
          var pine=new THREE.Mesh(new THREE.ConeGeometry(0.19,0.72,7),cm(0x2f5233));
          pine.position.set(px2,TOP+0.38,pz2);bg.add(pine);}
        /* Dieng Wetan/Kulon muted rooftops along the plateau road */
        for(var dh=0;dh<(LOWFX?8:16);dh++){
          var hx2=-5.1+dh*0.34,hz2=-1.55+Math.sin(dh*1.7)*0.3;
          bx2([0xffffff,0xffe0b2,0xe3f2fd][dh%3],0.3,0.2,0.26,hx2,TOP+0.14,hz2,rnd()*0.4);
          bx2([0xc2410c,0x7a4a3a,0x0e7c8c][dh%3],0.34,0.07,0.3,hx2,TOP+0.27,hz2,rnd()*0.4);}
        /* Sembungan village rooftops below Sikunir */
        for(var sh2=0;sh2<(LOWFX?6:12);sh2++){
          var sx3=sik[0]-1.5+(sh2%6)*0.55,sz3=sik[1]+2.35+Math.floor(sh2/6)*0.5;
          bx2(0xfff3e0,0.34,0.2,0.28,sx3,TOP+0.13,sz3,rnd()*0.5);
          bx2([0xc2410c,0xb91c1c,0x374151][sh2%3],0.38,0.07,0.32,sx3,TOP+0.26,sz3,rnd()*0.5);}
        /* Menjer foothill step: lower terrace shelf + Pakuwaja backdrop */
        blob2(0xa8c686,3.3,0.34,2.2,men[0],TOP-0.5,men[1]+0.5);
        peak(0x5a8f52,2.0,1.9,men[0]+2.9,men[1]-1.7);
        /* cloud sea filling the +-30 km gap + below the Sumbing lobe */
        for(var cl=0;cl<(LOWFX?14:28);cl++){
          var cx3=0.7+rnd()*4.3,cz3=-0.7+rnd()*4.9;
          blob2(0xffffff,0.85+rnd()*0.8,0.3+rnd()*0.22,0.6+rnd()*0.5,cx3,TOP-0.28,cz3);}
        for(var c2=0;c2<(LOWFX?6:12);c2++)
          blob2(0xffffff,0.9+rnd()*0.7,0.28,0.6,4.6+rnd()*5.2,TOP-0.3,4.7+rnd()*0.9);
        /* Sindoro + Sumbing muted backdrop cones, Kledung notch between */
        peak(0x7d9a8a,1.7,1.9,2.0,-3.1);
        peak(0x86a48f,1.95,2.15,4.5,-2.7);
        blob2(0x8fae7c,3.0,0.5,1.7,3.3,TOP-0.55,-2.8);
        /* Sumbing slope lobe SE: terraced shelf under Nepal/Silancur */
        blob2(0x7fa653,4.3,0.55,2.9,6.9,TOP-0.48,2.9);
        for(var tb=0;tb<4;tb++)bx2([0x9dbe7a,0x7fa653,0xb9e36a,0x5e8c3f][tb],
          4.6-tb*0.5,0.07,0.4,6.9,TOP+0.04+tb*0.08,4.55-tb*0.1);
        /* roads: spine Wonosobo gateway S -> Menjer -> climb -> Dieng;
           plateau spurs; dashed connector east through Kledung to Kaliangkrik */
        function road(pts){for(var i=0;i<pts.length-1;i++){
          seg2(0x4e4e52,0.36,pts[i],pts[i+1],TOP+0.04);
          seg2(0xf2e9c9,0.07,pts[i],pts[i+1],TOP+0.07);}}
        road([[men[0]-0.6,maxZ+0.7],[men[0]-1.9,men[1]+0.6],[men[0]-2.2,men[1]-1.6],
          [-5.6,0.2],[arj[0]+0.9,arj[1]+1.5],arj]);
        road([arj,[-4.6,-1.7],war]);                       /* Dieng Wetan -> Warna */
        road([[-4.6,-1.7],[-1.2,-2.6],rat]);               /* -> Ratapan Angin */
        road([arj,kaw]);                                   /* -> Sikidang */
        road([[-4.6,-1.7],[-3.4,0.1],sik]);                /* -> Sembungan/Sikunir */
        road([[0.9,-3.2],[1.6,-2.2]]);                     /* Patak Banteng stub */
        /* dashed compressed connector across the cloud gap */
        var conn=[[men[0]+1.4,men[1]+1.5],[0.2,4.9],[2.6,3.4],[3.35,0.6],
          [4.3,1.9],[nep[0]-1.2,nep[1]+0.9],nep];
        for(var cn=0;cn<conn.length-1;cn++){
          var a=conn[cn],b=conn[cn+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),nd=Math.max(2,Math.round(L/0.55));
          for(var dd=0;dd<nd;dd+=2){var t0=dd/nd,t1=Math.min(1,(dd+1)/nd);
            seg2(0x4e4e52,0.3,[a[0]+(b[0]-a[0])*t0,a[1]+(b[1]-a[1])*t0],
              [a[0]+(b[0]-a[0])*t1,a[1]+(b[1]-a[1])*t1],TOP+0.06);}}
        road([[4.3,1.9],[6.4,1.2],sil]);                   /* fork east to Silancur */
        /* Wonosobo gateway marker at the south edge */
        bx2(0xfff3e0,0.85,0.42,0.6,men[0]-0.6,TOP+0.24,maxZ+0.55);
        bx2(0xc2410c,0.95,0.1,0.68,men[0]-0.6,TOP+0.5,maxZ+0.55);
      }
      if(id==="bromo"){/* city 6 system, research 2026-12-24: Tengger
          caldera bowl + flat grey Sea of Sand north, Penanjakan NW rim,
          Cemoro Lawang NE rim, Savana hard green edge SW, Semeru giant
          SSW backdrop, Tumpak Sewu gorge inset at its southern foot.
          Roads loop AROUND Semeru (west Malang-Dampit, east Lumajang
          stub); no road crosses Semeru. */
        var P0=function(nm){var i=names.indexOf(nm);return i>=0?place[i]:[(minX+maxX)/2,(minZ+maxZ)/2];};
        var bro=P0("Gunung Bromo"),pen=P0("Penanjakan"),pas=P0("Pasir Berbisik"),
            sav=P0("Savana Lembah Watangan"),tum=P0("Tumpak Sewu");
        function bx2(c,w2,h2,d2,x,y,z,ry){var m=new THREE.Mesh(new THREE.BoxGeometry(w2,h2,d2),cm(c));
          m.position.set(x,y,z);m.rotation.y=ry||0;m.receiveShadow=true;bg.add(m);return m;}
        function seg2(c,w2,a,b,y){var dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
          return bx2(c,L,0.05,w2,(a[0]+b[0])/2,y,(a[1]+b[1])/2,-Math.atan2(dz,dx));}
        function blob2(c,rx,ry,rz,x,y,z){var m=new THREE.Mesh(
          new THREE.SphereGeometry(1,LOWFX?12:20,LOWFX?8:12,0,Math.PI*2,0,Math.PI/2),cm(c));
          m.scale.set(rx,ry,rz);m.position.set(x,y,z);m.receiveShadow=true;bg.add(m);return m;}
        function peak(c,r,h,x,z){var m=new THREE.Mesh(new THREE.ConeGeometry(r,h,LOWFX?12:24),cm(c));
          m.position.set(x,TOP-0.15+h/2,z);m.receiveShadow=true;bg.add(m);return m;}
        var calC=[0.1,-2.3],sem=[-1.5,1.75];
        /* outer Tengger slopes: farmed green apron around the bowl */
        blob2(0x7fa653,7.6,0.55,4.6,calC[0],TOP-0.62,calC[1]-0.4);
        blob2(0x8ccf6a,6.2,0.42,3.6,calC[0]-0.6,TOP-0.55,calC[1]+0.7);
        for(var tf=0;tf<(LOWFX?14:28);tf++){var ta=tf/(LOWFX?14:28)*Math.PI*2;
          bx2([0x9dbe7a,0xb9e36a,0x7fa653,0xd8e86f][tf%4],0.85,0.06,0.6,
            calC[0]+Math.cos(ta)*6.1,TOP+0.02,calC[1]+Math.sin(ta)*3.9,ta);}
        /* caldera bowl: dead-flat ash-grey Sea of Sand + steep inner wall */
        var sand=new THREE.Mesh(new THREE.CylinderGeometry(5.35,5.55,0.16,LOWFX?36:60),cm(0x8a857c));
        sand.position.set(calC[0],TOP+0.03,calC[1]);sand.scale.z=0.8;
        sand.receiveShadow=true;bg.add(sand);
        var sand2=new THREE.Mesh(new THREE.CylinderGeometry(4.7,4.85,0.1,LOWFX?36:60),cm(0x9a948a));
        sand2.position.set(calC[0],TOP+0.1,calC[1]);sand2.scale.z=0.8;bg.add(sand2);
        var wall=new THREE.Mesh(new THREE.TorusGeometry(5.35,0.52,7,LOWFX?36:60),cm(0x6b7a52));
        wall.rotation.x=Math.PI/2;wall.position.set(calC[0],TOP+0.22,calC[1]);
        wall.scale.set(1,0.8,1);wall.receiveShadow=true;bg.add(wall);
        for(var wb=0;wb<(LOWFX?12:22);wb++){var wa=wb/(LOWFX?12:22)*Math.PI*2;
          if(Math.sin(wa)>0.55)continue; /* south wall lower, savana/Jemplang side */
          blob2(wb%2?0x5a7d4a:0x6b8a52,1.15,0.75+((wb*29)%4)*0.14,0.85,
            calC[0]+Math.cos(wa)*5.5,TOP-0.35,calC[1]+Math.sin(wa)*4.4);}
        /* muted background cones Kursi/Watangan/Widodaren, S/E caldera floor */
        peak(0x8a9a7a,1.05,1.15,2.9,-0.55);
        peak(0x7d8f6e,0.9,0.95,-1.9,-0.35);
        peak(0x93a583,0.8,0.85,3.9,-3.6);
        /* Savana hard green/ash boundary SW + Jemplang climb-out */
        blob2(0x69b84f,2.5,0.4,1.7,sav[0]+0.5,TOP-0.28,sav[1]+0.9);
        for(var hm=0;hm<(LOWFX?8:15);hm++)
          blob2(hm%2?0x7cc95a:0x5aa64d,0.62,0.34,0.5,
            sav[0]-1.6+rnd()*3.6,TOP-0.16,sav[1]+0.2+rnd()*1.7);
        /* Penanjakan rim shoulder + Cemoro Lawang NE rim village */
        blob2(0x5a7d4a,2.9,0.95,2.3,pen[0],TOP-0.6,pen[1]);
        var cem=[4.35,-4.75];
        blob2(0x6b8a52,2.2,0.8,1.8,cem[0],TOP-0.55,cem[1]);
        for(var ch=0;ch<(LOWFX?9:18);ch++){
          var hx2=cem[0]-1.15+(ch%6)*0.46,hz2=cem[1]-0.55+Math.floor(ch/6)*0.52;
          bx2([0xffffff,0xffe0b2,0xe3f2fd][ch%3],0.36,0.24,0.32,hx2,TOP+0.2,hz2,rnd()*0.4);
          bx2([0xc2410c,0x374151,0x7a2e1d][ch%3],0.42,0.09,0.38,hx2,TOP+0.36,hz2,rnd()*0.4);}
        /* Semeru: tallest mass on the board, green skirt, bare grey top,
           SE scar, ash plume. Offset west so Bromo stays visible. */
        blob2(0x4f8f46,3.9,0.85,3.3,sem[0],TOP-0.6,sem[1]);
        peak(0x5a8f52,3.05,3.1,sem[0],sem[1]);
        peak(0x8a7d6c,1.72,2.05,sem[0],sem[1]-0.12);
        var scar=bx2(0x5c5348,0.55,1.7,0.16,sem[0]+0.85,TOP+2.45,sem[1]+0.55);
        scar.rotation.z=0.3;
        for(var pl=0;pl<(LOWFX?4:8);pl++){
          var puff=new THREE.Mesh(new THREE.IcosahedronGeometry(0.3+pl*0.09,1),cm(0xf5f2ec));
          puff.position.set(sem[0]+pl*0.17,TOP+4.15+pl*0.3,sem[1]-0.12);
          puff.scale.y=0.8;bg.add(puff);}
        /* cemara pine belts on outer slopes + around Tumpak gorge jungle */
        for(var pn=0;pn<(LOWFX?22:46);pn++){
          var px2,pz2;
          if(pn%2){var pa2=rnd()*Math.PI*2;
            px2=calC[0]+Math.cos(pa2)*(5.9+rnd()*1.2);
            pz2=calC[1]+Math.sin(pa2)*(4.6+rnd()*0.9);}
          else{px2=tum[0]+(rnd()-0.5)*6.4;pz2=tum[1]-1.5+rnd()*2.6;}
          if(Math.hypot(px2-bro[0],pz2-bro[1])<2.9||
             Math.hypot(px2-pen[0],pz2-pen[1])<2.7||
             Math.hypot(px2-pas[0],pz2-pas[1])<2.7||
             Math.hypot(px2-sav[0],pz2-sav[1])<2.7||
             Math.hypot(px2-tum[0],pz2-tum[1])<2.9||
             Math.hypot(px2-sem[0],pz2-sem[1])<3.0)continue;
          var pine=new THREE.Mesh(new THREE.ConeGeometry(0.2,0.8,7),cm(0x2f5233));
          pine.position.set(px2,TOP+0.42,pz2);bg.add(pine);}
        /* Glidik river: Semeru south flank -> Tumpak gorge -> past Goa SE */
        var glidik=[[sem[0]+0.7,sem[1]+2.2],[tum[0]-0.5,tum[1]-1.9],
          [tum[0],tum[1]-0.9],[tum[0]+0.8,tum[1]+1.1],[tum[0]+2.1,tum[1]+2.2]];
        for(var gv=0;gv<glidik.length-1;gv++)
          seg2(0x2f9fd1,0.34,glidik[gv],glidik[gv+1],TOP+0.06);
        /* roads/tracks: pale ribbons. Jeep tracks on sand, paved rim roads,
           west regional loop around Semeru with scale-break dashes. */
        function road(pts,c,w2){for(var i=0;i<pts.length-1;i++){
          seg2(c||0x8a7f72,w2||0.36,pts[i],pts[i+1],TOP+0.07);
          seg2(0xf7ead2,0.07,pts[i],pts[i+1],TOP+0.1);}}
        function track(pts){for(var i=0;i<pts.length-1;i++)
          seg2(0x6f6a61,0.2,pts[i],pts[i+1],TOP+0.16);}
        road([[minX-0.6,pen[1]+1.3],[-7.3,-4.9],pen]);            /* Tosari-Wonokitri */
        road([pen,[-2.2,-5.9],[1.2,-6.0],cem]);                   /* rim track */
        road([cem,[6.6,-4.2],[maxX+0.6,-3.4]]);                   /* Probolinggo entry */
        track([cem,[3.2,-3.7],[1.5,-3.2],bro]);                   /* descent to Poten */
        track([bro,[2.6,-2.5],pas]);                              /* east sand sector */
        track([pas,[1.6,-0.9],[-0.8,-0.2],sav]);                  /* Pasir Berbisik-Savana */
        track([sav,[-5.7,0.5]]);                                  /* Jemplang climb-out */
        road([[-5.7,0.5],[-6.4,2.4],[-4.9,4.3],[-2.6,5.6],
          [tum[0]-1.3,tum[1]+0.9]]);                              /* west loop Malang-Dampit */
        road([[tum[0]-2.6,tum[1]+1.35],[tum[0]+3.4,tum[1]+1.15]]);/* Pronojiwo E-W */
        road([[maxX+0.6,2.6],[5.6,3.6],[tum[0]+3.4,tum[1]+1.15]]);/* east stub Lumajang */
        /* scale-break ticks across the west loop south of Semeru */
        for(var sb=0;sb<3;sb++)bx2(0xffffff,0.1,0.09,0.62,
          -4.35+sb*0.42,TOP+0.14,4.85-sb*0.24,0.6);
        /* gateway markers: Malang west, Probolinggo NE, Lumajang east */
        [[-6.4,2.4],[6.6,-4.2],[5.6,3.6]].forEach(function(q){
          bx2(0xfff3e0,0.85,0.42,0.6,q[0],TOP+0.26,q[1]);
          bx2(0xc2410c,0.95,0.1,0.68,q[0],TOP+0.52,q[1]);});
      }
      if(id==="solo"){/* city 7 system, research 2026-12-24: Merapi steep
          bare cone NW backdrop, Solo city centre on flat plinth, Bengawan
          Solo ribbon immediately EAST of the city bending NE out, Lawu
          broad green massif filling the east edge, Klaten temples SW,
          springs north Klaten, Rawa Jombor south, Sukuh/Cetho north
          Lawu slope, Grojogan Sewu south. Cartogram, order preserved. */
        var P0=function(nm){var i=names.indexOf(nm);return i>=0?place[i]:[(minX+maxX)/2,(minZ+maxZ)/2];};
        var ker=P0("Keraton Solo"),man=P0("Pura Mangkunegaran"),tjo=P0("De Tjolomadoe"),
            suk=P0("Candi Sukuh"),cet=P0("Candi Cetho"),gro=P0("Grojogan Sewu"),
            pon=P0("Umbul Ponggok"),pla=P0("Candi Plaosan"),sew=P0("Candi Sewu"),
            zay=P0("Masjid Raya Sheikh Zayed"),pas=P0("Pasar Gede"),
            law=P0("Kampung Batik Laweyan"),kem=P0("Kebun Teh Kemuning"),
            jum=P0("Air Terjun Jumog"),pra=P0("Candi Prambanan"),raw=P0("Rawa Jombor");
        function bx2(c,w2,h2,d2,x,y,z,ry){var m=new THREE.Mesh(new THREE.BoxGeometry(w2,h2,d2),cm(c));
          m.position.set(x,y,z);m.rotation.y=ry||0;m.receiveShadow=true;bg.add(m);return m;}
        function seg2(c,w2,a,b,y){var dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
          return bx2(c,L,0.05,w2,(a[0]+b[0])/2,y,(a[1]+b[1])/2,-Math.atan2(dz,dx));}
        function blob2(c,rx,ry,rz,x,y,z){var m=new THREE.Mesh(
          new THREE.SphereGeometry(1,LOWFX?12:20,LOWFX?8:12,0,Math.PI*2,0,Math.PI/2),cm(c));
          m.scale.set(rx,ry,rz);m.position.set(x,y,z);m.receiveShadow=true;bg.add(m);return m;}
        function peak(c,r,h,x,z){var m=new THREE.Mesh(new THREE.ConeGeometry(r,h,LOWFX?12:24),cm(c));
          m.position.set(x,TOP-0.15+h/2,z);m.receiveShadow=true;bg.add(m);return m;}
        /* rice plain base tint west/centre + Solo urban plinth */
        blob2(0xa8d86a,6.8,0.34,3.4,-4.6,TOP-0.48,0.1);
        blob2(0xe6d9b8,3.6,0.36,3.0,0.75,TOP-0.44,-0.55);
        blob2(0xd8d2b8,2.5,0.3,2.1,ker[0],TOP-0.4,ker[1]-0.4);
        /* Merapi: steep cone, green skirt, bare grey-brown upper cone,
           summit dome, thin smoke wisp. Back-left, never mid-left. */
        var mer=[-9.7,-3.05];
        blob2(0x5aa64d,3.0,0.8,2.4,mer[0]+0.5,TOP-0.55,mer[1]+0.6);
        peak(0x6f9d55,2.35,2.75,mer[0],mer[1]);
        peak(0x8a7d6c,1.3,1.85,mer[0],mer[1]-0.08);
        var dome=new THREE.Mesh(new THREE.SphereGeometry(0.34,LOWFX?10:16,8),cm(0x6b5f4e));
        dome.position.set(mer[0],TOP+2.62,mer[1]-0.08);dome.scale.y=0.72;bg.add(dome);
        for(var pl=0;pl<(LOWFX?3:6);pl++){
          var puff=new THREE.Mesh(new THREE.IcosahedronGeometry(0.2+pl*0.06,1),cm(0xf5f2ec));
          puff.position.set(mer[0]+0.25+pl*0.22,TOP+2.95+pl*0.24,mer[1]-0.08);
          puff.scale.y=0.75;bg.add(puff);}
        /* spring lines from Merapi foot to the umbul pools */
        seg2(0x7fd4e8,0.14,[mer[0]+1.7,mer[1]+1.1],[-7.9,-3.15],TOP+0.04);
        seg2(0x7fd4e8,0.14,[-7.9,-3.15],[-6.9,-2.7],TOP+0.04);
        seg2(0x7fd4e8,0.16,[-6.9,-2.7],[pon[0]-0.8,pon[1]-0.3],TOP+0.04);
        /* Umbul Manten + Cokro: small clear pools, tube channel */
        [[-6.9,-2.7,0.62],[-7.9,-3.2,0.5]].forEach(function(q){
          var pool=new THREE.Mesh(new THREE.CylinderGeometry(q[2],q[2]*1.05,0.1,24),cm(0x1fc8d8));
          pool.position.set(q[0],TOP+0.05,q[1]);pool.receiveShadow=true;bg.add(pool);
          var rim=new THREE.Mesh(new THREE.TorusGeometry(q[2],0.06,5,24),cm(0xf6dc9f));
          rim.rotation.x=Math.PI/2;rim.position.set(q[0],TOP+0.08,q[1]);bg.add(rim);});
        for(var tb=0;tb<(LOWFX?3:6);tb++){
          var tube=new THREE.Mesh(new THREE.TorusGeometry(0.13,0.05,5,12),
            cm([0xff5a3c,0xffc531,0x12b5a5][tb%3]));
          tube.rotation.x=Math.PI/2;
          tube.position.set(-7.9+(tb%3)*0.34,TOP+0.13,-3.2+Math.floor(tb/3)*0.3);
          bg.add(tube);}
        /* Lawu: broad, round, green compound massif filling the east
           edge — deliberately NOT a twin of Merapi. Forested ridges,
           summit plateau, darker green eastward. */
        blob2(0x4f8f46,3.6,1.0,3.2,10.1,TOP-0.6,-1.7);
        blob2(0x458541,3.8,1.1,3.4,10.5,TOP-0.62,1.3);
        blob2(0x5aa64d,2.9,0.85,2.6,9.3,TOP-0.55,3.0);
        blob2(0x69b84f,2.6,0.75,2.3,8.9,TOP-0.5,-3.3);
        peak(0x558f4c,3.05,2.95,11.05,-0.15);
        blob2(0x6fae5e,1.15,0.4,1.0,11.05,TOP+2.35,-0.15);
        peak(0x5a9a50,1.9,1.9,9.85,2.55);
        peak(0x66b552,1.65,1.6,9.7,-3.15);
        /* pine/broadleaf forest flecks on the Lawu western slope */
        for(var pn=0;pn<(LOWFX?22:46);pn++){
          var px2=6.9+rnd()*4.3,pz2=-3.9+rnd()*7.8;
          if(Math.hypot(px2-suk[0],pz2-suk[1])<1.95||
             Math.hypot(px2-cet[0],pz2-cet[1])<1.95||
             Math.hypot(px2-gro[0],pz2-gro[1])<1.95||
             Math.hypot(px2-kem[0],pz2-kem[1])<1.95||
             Math.hypot(px2-jum[0],pz2-jum[1])<1.8)continue;
          var pine=new THREE.Mesh(new THREE.ConeGeometry(0.2,0.72,7),
            cm(pn%3?0x2f7d3e:0x1f6b3a));
          pine.position.set(px2,TOP+0.55,pz2);bg.add(pine);}
        /* Bengawan Solo: wide teal ribbon EAST of the city, south entry,
           north past Pasar Gede, bending NE around Lawu's north flank */
        var river=[[4.35,4.7],[4.15,2.3],[4.3,0.3],[4.6,-1.7],[5.7,-3.25],
          [8.0,-4.05],[11.3,-4.45]];
        for(var rv=0;rv<river.length-1;rv++){
          seg2(0xf0dfae,0.92,river[rv],river[rv+1],TOP+0.03);
          seg2(0x1d9fd1,0.64,river[rv],river[rv+1],TOP+0.055);}
        /* bridges east of Solo + small boats */
        [[4.22,1.25],[4.42,-0.85]].forEach(function(q){
          bx2(0xd9d2c3,1.5,0.09,0.34,q[0],TOP+0.16,q[1]);
          bx2(0x8a8f96,1.5,0.05,0.06,q[0],TOP+0.26,q[1]-0.15);
          bx2(0x8a8f96,1.5,0.05,0.06,q[0],TOP+0.26,q[1]+0.15);});
        [[4.28,2.9,0xff5a3c],[4.5,-2.5,0xffc531]].forEach(function(q){
          bx2(q[2],0.22,0.1,0.62,q[0],TOP+0.12,q[1]);
          bx2(0xffffff,0.16,0.09,0.3,q[0],TOP+0.2,q[1]);});
        /* Solo Safari (Jurug): gate + elephant silhouette, east bank */
        var saf=[4.62,-1.5];
        bx2(0x8a5a34,0.09,0.62,0.09,saf[0]-0.42,TOP+0.31,saf[1]);
        bx2(0x8a5a34,0.09,0.62,0.09,saf[0]+0.42,TOP+0.31,saf[1]);
        bx2(0x2e7d4f,1.05,0.16,0.12,saf[0],TOP+0.68,saf[1]);
        var ele=new THREE.Group();ele.position.set(saf[0]+0.15,TOP+0.05,saf[1]+0.55);
        var eb=new THREE.Mesh(new THREE.SphereGeometry(0.3,12,9),cm(0x9aa3ab));
        eb.position.y=0.36;eb.scale.set(1.25,0.9,0.8);ele.add(eb);
        var eh=new THREE.Mesh(new THREE.SphereGeometry(0.19,10,8),cm(0xa8b0b8));
        eh.position.set(0.38,0.44,0);ele.add(eh);
        var et=new THREE.Mesh(new THREE.CylinderGeometry(0.045,0.07,0.42,7),cm(0x9aa3ab));
        et.position.set(0.56,0.24,0);et.rotation.z=0.35;ele.add(et);
        [[-0.2,-0.14],[0.2,-0.14],[-0.2,0.14],[0.2,0.14]].forEach(function(q){
          var leg=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.07,0.34,7),cm(0x8a939c));
          leg.position.set(q[0],0.17,q[1]);ele.add(leg);});
        bg.add(ele);
        /* Klaten + Karanganyar + Tawangmangu town roof clusters */
        function town(cx2,cz2,n2,spread){
          for(var hi=0;hi<n2;hi++){
            var hx2=cx2+(rnd()-0.5)*spread,hz2=cz2+(rnd()-0.5)*spread*0.7;
            bx2([0xffffff,0xffe0b2,0xe3f2fd,0xf1e4d3][hi%4],0.36,0.26,0.32,
              hx2,TOP+0.16,hz2,rnd()*0.4);
            bx2([0xc2410c,0x7c2d12,0x374151][hi%3],0.44,0.09,0.38,
              hx2,TOP+0.33,hz2,rnd()*0.4);}}
        town(-6.75,-1.55,LOWFX?7:13,1.5);          /* Klaten town */
        town(5.05,-0.1,LOWFX?5:9,1.1);             /* Karanganyar town */
        town(6.35,3.25,LOWFX?7:13,1.7);            /* Tawangmangu */
        /* Tawangmangu vegetable terraces */
        for(var vt=0;vt<4;vt++)bx2([0x8ccf52,0xa8d86a,0x7fbf5a,0xb9e36a][vt],
          1.9-vt*0.24,0.08,0.3,5.35,TOP+0.05+vt*0.08,3.55+vt*0.0+ (vt%2)*0.32);
        /* Astana Giribangun: walled tiered roofs, SW of Tawangmangu */
        var gir=[4.3,2.8];
        bx2(0xe8e1d3,1.15,0.3,1.0,gir[0],TOP+0.18,gir[1]);
        [0.95,0.7,0.45].forEach(function(gw,gi){
          var gr2=bx2(0x3d2b20,gw,0.16,gw*0.85,gir[0],TOP+0.42+gi*0.2,gir[1]);
          gr2.rotation.y=0;});
        bx2(0xffffff,1.3,0.22,0.09,gir[0],TOP+0.14,gir[1]+0.62);
        /* south low Sewu/Gunung Kidul hill hint behind Rawa + Prambanan */
        blob2(0x7fa653,2.6,0.55,1.1,-8.6,TOP-0.42,3.85);
        blob2(0x8ccf6a,3.0,0.6,1.2,-4.9,TOP-0.44,3.95);
        blob2(0x7fa653,2.4,0.5,1.0,-1.2,TOP-0.42,3.9);
        /* paddy checkerboard on the Klaten-Solo plain, clear of places */
        var anchors=[ker,man,tjo,pon,pla,sew,zay,pas,law,raw,pra];
        for(var gx=0;gx<11;gx++)for(var gz=0;gz<5;gz++){
          var fx2=-8.3+gx*1.08,fz2=-3.35+gz*1.55;
          if(anchors.some(function(q){
            return Math.hypot(fx2-q[0],fz2-q[1])<1.95;}))continue;
          if(Math.hypot(fx2-mer[0],fz2-mer[1])<2.7)continue;
          bx2((gx+gz)%2?0x8fc15a:0xc9d66b,0.98,0.05,1.35,fx2,TOP+0.03,fz2);}
        /* roads: Jogja-Klaten-Solo SW->NE, Solo->Tawangmangu climbing
           east, north branch Karanganyar->Kemuning->Sukuh->Cetho */
        function road(pts){for(var i=0;i<pts.length-1;i++){
          seg2(0x8a7f72,0.38,pts[i],pts[i+1],TOP+0.045);
          seg2(0xf7ead2,0.26,pts[i],pts[i+1],TOP+0.07);}}
        road([[-11.2,3.3],[-9.4,1.9],[-7.2,-0.8],[-5.2,-1.15],
          [-2.9,-1.75],[-0.9,-1.0],[0.35,0.15]]);
        road([[1.9,0.65],[3.55,0.95],[5.05,0.55],[6.15,1.55],
          [7.15,2.75],[7.75,2.05]]);
        road([[5.05,0.35],[5.25,-1.35],[6.05,-1.95],[7.45,-2.35],[8.45,-2.25]]);
        /* rail roughly parallel to the Jogja-Solo road, dashed */
        var rail=[[-10.9,2.75],[-8.9,1.35],[-6.9,-1.25],[-4.9,-1.6],
          [-2.7,-2.15],[-0.8,-1.45],[0.9,-0.5]];
        for(var rl=0;rl<rail.length-1;rl++){
          var ra2=rail[rl],rb2=rail[rl+1],rdx=rb2[0]-ra2[0],rdz=rb2[1]-ra2[1],
            rL=Math.hypot(rdx,rdz),rn=Math.floor(rL/0.42);
          for(var rk=0;rk<rn;rk++){var rt2=(rk+0.5)/rn;
            bx2(0x5a5f66,0.24,0.045,0.09,ra2[0]+rdx*rt2,TOP+0.06,
              ra2[1]+rdz*rt2,-Math.atan2(rdz,rdx));}}
        /* gateway markers: Yogyakarta SW, Magetan/East Java east */
        [[-10.75,3.55],[10.85,3.5]].forEach(function(q){
          bx2(0xfff3e0,0.9,0.44,0.62,q[0],TOP+0.27,q[1]);
          bx2(0xc2410c,1.0,0.1,0.7,q[0],TOP+0.54,q[1]);});
      }
      if(id==="surabayavac"){/* city 8 system, research 2026-12-24: wide
          panorama. Java Sea fills the north, Madura long dry island east
          (limestone, salt pans, south-coast road), Surabaya flat dense
          cluster south-west split by Kali Mas, Gresik NW node, Suramadu
          diagonal over the strait, Bawean compressed into NW sea.
          Cartogram, researched relative order kept. */
        var P0=function(nm){var i=names.indexOf(nm);return i>=0?place[i]:[(minX+maxX)/2,(minZ+maxZ)/2];};
        var tug=P0("Tugu Pahlawan"),sam=P0("House of Sampoerna"),
            kbs=P0("Kebun Binatang Surabaya"),nq=P0("Surabaya North Quay"),
            jad=P0("Bukit Jaddih"),mon=P0("Monumen Kapal Selam"),
            sur=P0("Jembatan Suramadu"),api2=P0("Api Tak Kunjung Padam"),
            amp=P0("Sunan Ampel"),ken=P0("Kenjeran Kwan Im"),
            sby=P0("Patung Sura-Baya"),jm=P0("Jembatan Merah"),
            alk=P0("Masjid Al-Akbar"),kar=P0("Karapan Sapi"),
            sem=P0("Mercusuar Sembilangan"),sum=P0("Masjid Agung Sumenep"),
            lom=P0("Pantai Lombang"),cam=P0("Pantai Camplong"),
            gir=P0("Sunan Giri"),baw=P0("Pulau Bawean"),gil=P0("Gili Labak");
        function bx2(c,w2,h2,d2,x,y,z,ry){var m=new THREE.Mesh(new THREE.BoxGeometry(w2,h2,d2),cm(c));
          m.position.set(x,y,z);m.rotation.y=ry||0;m.receiveShadow=true;bg.add(m);return m;}
        function seg2(c,w2,a,b,y){var dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
          return bx2(c,L,0.05,w2,(a[0]+b[0])/2,y,(a[1]+b[1])/2,-Math.atan2(dz,dx));}
        function blob2(c,rx,ry,rz,x,y,z){var m=new THREE.Mesh(
          new THREE.SphereGeometry(1,LOWFX?12:20,LOWFX?8:12,0,Math.PI*2,0,Math.PI/2),cm(c));
          m.scale.set(rx,ry,rz);m.position.set(x,y,z);m.receiveShadow=true;bg.add(m);return m;}
        /* Java Sea north + Madura Strait south-east, greener than open sea */
        flatBox(34,8,0x17b6c9,1,TOP-0.58,-4.6);
        seg2(0x1aa8bc,4.6,[0.2,8.6],[12.6,6.0],TOP-0.52);
        flatBox(7,7,0x17b6c9,12.6,TOP-0.58,4.2);
        seg2(0xffffff,0.15,[-10.5,-0.75],[11.5,-0.95],TOP-0.44);
        /* Madura: dry tan/olive limestone island, long west-east */
        blob2(0xcdbb7e,4.6,0.42,2.3,-0.9,TOP-0.5,2.7);
        blob2(0xd6c48c,4.2,0.4,2.1,3.4,TOP-0.5,3.3);
        blob2(0xcdbb7e,4.4,0.42,2.15,7.6,TOP-0.5,2.9);
        blob2(0xdccb96,2.5,0.38,1.7,10.4,TOP-0.5,2.3);
        blob2(0xb9c47e,3.2,0.34,1.6,1.8,TOP-0.46,2.1);
        blob2(0xb9c47e,3.4,0.34,1.6,6.2,TOP-0.46,2.0);
        /* white limestone patches */
        [[-1.9,1.5],[0.9,3.9],[4.4,1.9],[8.9,3.9]].forEach(function(q){
          blob2(0xf5f0e2,1.15,0.3,0.8,q[0],TOP-0.4,q[1]);});
        /* Java side: flat green lowland, Surabaya urban plinth, Gresik */
        blob2(0xa8d86a,4.8,0.36,3.6,-5.2,TOP-0.5,5.6);
        blob2(0xe6d9b8,3.9,0.38,3.3,-3.1,TOP-0.46,5.9);
        blob2(0xd8d2b8,2.8,0.34,2.4,-2.4,TOP-0.44,8.2);
        blob2(0xb9d98a,2.6,0.36,2.2,gir[0],TOP-0.48,gir[1]);
        blob2(0x9fd65a,2.2,0.32,1.8,-7.6,TOP-0.48,7.3);
        /* Kali Mas ribbon north through old Surabaya to Tanjung Perak */
        var kalimas=[[-4.7,2.4],[-3.6,3.5],[-2.95,4.7],[-2.7,6.1],[-3.0,7.5],[-2.5,9.4]];
        for(var kv=0;kv<kalimas.length-1;kv++){
          seg2(0xf0dfae,0.72,kalimas[kv],kalimas[kv+1],TOP+0.03);
          seg2(0x1d9fd1,0.46,kalimas[kv],kalimas[kv+1],TOP+0.055);}
        bx2(0xd62828,1.35,0.09,0.34,jm[0],TOP+0.17,jm[1]);
        /* Pantura road Tuban-Gresik-Surabaya + Madura coast roads */
        function road(pts){for(var i=0;i<pts.length-1;i++){
          seg2(0x6b7280,0.34,pts[i],pts[i+1],TOP+0.04);
          seg2(0xffffff,0.06,pts[i],pts[i+1],TOP+0.07);}}
        road([[-11.4,3.9],[gir[0]-0.4,gir[1]-0.5],[-5.9,4.5],[-4.2,4.9]]);
        road([[0.4,4.5],cam,[4.1,4.35],api2,[7.1,4.0],[sum[0]-0.5,sum[1]+0.9]]);
        road([[jad[0]+0.6,jad[1]-0.5],[2.4,1.7],kar,[7.3,1.8],lom]);
        road([[tug[0],tug[1]+0.8],[mon[0]+0.5,mon[1]+0.4],alk]);
        /* salt-pan grids: Sampang south coast + Kalianget SE Sumenep */
        var saltC=[0xffffff,0xfde8e8,0xe8f4f8,0xfdf3d8];
        [[3.85,3.95],[9.75,4.35]].forEach(function(c0){
          for(var gx=0;gx<4;gx++)for(var gz=0;gz<3;gz++)
            bx2(saltC[(gx+gz)%4],0.72,0.06,0.52,
              c0[0]+(gx-1.5)*0.82,TOP+0.05,c0[1]+(gz-1)*0.62);});
        /* tambak fish-pond grids Gresik coast + east Surabaya */
        [[-7.1,2.9],[0.15,7.9]].forEach(function(c0){
          for(var gx=0;gx<4;gx++)for(var gz=0;gz<3;gz++)
            bx2((gx+gz)%2?0x3fb8c9:0x7fd4a8,0.68,0.06,0.5,
              c0[0]+(gx-1.5)*0.78,TOP+0.05,c0[1]+(gz-1)*0.6);});
        /* Surabaya dense city fabric around the cluster */
        var anchors=[tug,sam,kbs,nq,mon,amp,ken,sby,jm,alk,gir];
        var blockC=[0xfff7ea,0xffe0b2,0xe3f2fd,0xf1e4d3,0xd9e6ec];
        for(var bi=0;bi<(LOWFX?46:92);bi++){
          var bx3=-7.6+rnd()*8.6,bz3=2.9+rnd()*6.4;
          if(anchors.some(function(q){
            return Math.hypot(bx3-q[0],bz3-q[1])<1.85;}))continue;
          if(Math.abs(bx3+2.9)<0.55&&bz3>3.2)continue; /* Kali Mas */
          var bh=0.28+rnd()*rnd()*1.05;
          bx2(blockC[bi%5],0.42,bh,0.38,bx3,TOP+bh/2,bz3,
            Math.round(rnd()*2)*Math.PI/2);
          bx2([0xc2410c,0x374151,0x0e7c8c][bi%3],0.48,0.08,0.44,
            bx3,TOP+bh+0.04,bz3);}
        /* Madura village roof clusters Bangkalan/Sampang/Pamekasan/Sumenep */
        [[0.6,3.1],[3.1,3.6],[6.6,3.2],[9.4,3.1]].forEach(function(c0){
          for(var hi=0;hi<(LOWFX?6:11);hi++){
            var hx2=c0[0]+(rnd()-0.5)*1.7,hz2=c0[1]+(rnd()-0.5)*1.1;
            if(Math.hypot(hx2-kar[0],hz2-kar[1])<1.7||
               Math.hypot(hx2-sum[0],hz2-sum[1])<1.7)continue;
            bx2(0xfff3e0,0.34,0.26,0.3,hx2,TOP+0.16,hz2,rnd()*0.5);
            bx2(0xc2410c,0.42,0.09,0.37,hx2,TOP+0.33,hz2,rnd()*0.5);}});
        /* Gresik port cranes + Kamal ferry + strait ships */
        [-8.9,-8.1].forEach(function(cx2){
          bx2(0xe8e8e8,0.09,1.05,0.09,cx2,TOP+0.55,3.35);
          bx2(0xff8a3c,0.09,0.09,1.35,cx2,TOP+1.08,2.95);});
        function shipAt(x,z,ry,c){var sh=new THREE.Group();
          sh.position.set(x,TOP-0.42,z);sh.rotation.y=ry;
          var hull=new THREE.Mesh(new THREE.BoxGeometry(1.9,0.34,0.55),cm(0x374151));
          hull.position.y=0.17;sh.add(hull);
          var cab=new THREE.Mesh(new THREE.BoxGeometry(0.45,0.55,0.45),cm(0xffffff));
          cab.position.set(-0.6,0.6,0);sh.add(cab);
          var box1=new THREE.Mesh(new THREE.BoxGeometry(0.8,0.3,0.48),cm(c));
          box1.position.set(0.4,0.5,0);sh.add(box1);bg.add(sh);}
        shipAt(3.4,6.9,0.25,0xd9534f);shipAt(7.4,6.15,-0.15,0x2f7fe0);
        shipAt(0.15,5.15,0.9,0x2fbf71); /* Kamal ferry */
        shipAt(-6.3,1.55,0.4,0xff8a3c);
        /* Kenjeran mangrove row + foam at beaches */
        for(var mg=0;mg<(LOWFX?6:11);mg++){
          var mang=new THREE.Mesh(new THREE.ConeGeometry(0.24,0.65,7),cm(0x2f7d3e));
          mang.position.set(1.15+mg*0.42,TOP+0.18,6.35+Math.sin(mg*1.3)*0.22);
          bg.add(mang);}
        seg2(0xffffff,0.14,[lom[0]-1.5,lom[1]-0.9],[lom[0]+1.4,lom[1]-1.15],TOP-0.4);
        seg2(0xffffff,0.14,[cam[0]-1.4,cam[1]+1.15],[cam[0]+1.5,cam[1]+0.95],TOP-0.4);
        seg2(0xffffff,0.12,[ken[0]-0.4,ken[1]+1.5],[ken[0]+1.7,ken[1]+1.25],TOP-0.4);
        /* cemara rows Madura north coast */
        for(var ce=0;ce<(LOWFX?10:20);ce++){
          var cx4=-2.6+ce*0.68,cz4=1.05+Math.sin(ce*0.9)*0.3;
          if(Math.hypot(cx4-jad[0],cz4-jad[1])<1.6||
             Math.hypot(cx4-lom[0],cz4-lom[1])<1.7)continue;
          var cem=new THREE.Mesh(new THREE.ConeGeometry(0.19,0.72,7),
            cm(ce%2?0x2f7d3e:0x3f9e4a));
          cem.position.set(cx4,TOP+0.36,cz4);cem.rotation.z=0.14;bg.add(cem);}
      }
      if(id==="lamonganvac"){/* city 8b system, research 2026-12-24:
          Pantura coast west-east Tuban -> Paciran (WBL/Maharani on the
          coast), Lamongan town INLAND south (Bandeng Lele), limestone
          hills inland Tuban, tambak/rice plain inland Lamongan. */
        var P0=function(nm){var i=names.indexOf(nm);return i>=0?place[i]:[(minX+maxX)/2,(minZ+maxZ)/2];};
        var wbl=P0("Wisata Bahari Lamongan"),mah=P0("Maharani Zoo"),
            goa=P0("Goa Akbar"),ngl=P0("Air Terjun Nglirip"),
            dra=P0("Sunan Drajat & Sendang Duwur"),ban=P0("Tugu Bandeng Lele"),
            tub=P0("Masjid Agung Tuban"),bon=P0("Sunan Bonang"),
            kwa=P0("Klenteng Kwan Sing Bio");
        function bx2(c,w2,h2,d2,x,y,z,ry){var m=new THREE.Mesh(new THREE.BoxGeometry(w2,h2,d2),cm(c));
          m.position.set(x,y,z);m.rotation.y=ry||0;m.receiveShadow=true;bg.add(m);return m;}
        function seg2(c,w2,a,b,y){var dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
          return bx2(c,L,0.05,w2,(a[0]+b[0])/2,y,(a[1]+b[1])/2,-Math.atan2(dz,dx));}
        function blob2(c,rx,ry,rz,x,y,z){var m=new THREE.Mesh(
          new THREE.SphereGeometry(1,LOWFX?12:20,LOWFX?8:12,0,Math.PI*2,0,Math.PI/2),cm(c));
          m.scale.set(rx,ry,rz);m.position.set(x,y,z);m.receiveShadow=true;bg.add(m);return m;}
        /* Java Sea north, sand coast strip */
        flatBox(30,5,0x17b6c9,0,TOP-0.58,-6.7);
        flatBox(26,0.95,0xf6dc9f,0,TOP-0.2,-4.35);
        seg2(0xffffff,0.15,[-11,-4.95],[11,-5.15],TOP-0.44);
        /* coastal plain + Tuban dry limestone hills inland */
        blob2(0xa8d86a,7.5,0.36,3.4,-3.5,TOP-0.5,0.4);
        blob2(0xb9d98a,5.5,0.36,3.2,4.8,TOP-0.5,0.6);
        blob2(0xcdbb7e,3.4,0.55,2.4,-5.6,TOP-0.48,2.2);
        blob2(0xb9c47e,2.8,0.48,2.0,-2.2,TOP-0.46,2.9);
        blob2(0xd6c48c,2.2,0.42,1.6,-7.9,TOP-0.46,3.4);
        blob2(0xe6d9b8,2.7,0.34,2.2,tub[0]+0.4,TOP-0.44,tub[1]+1.2);
        blob2(0xe6d9b8,2.6,0.34,2.2,ban[0],TOP-0.44,ban[1]);
        /* Pantura road hugging coast + Lamongan town spur south */
        function road(pts){for(var i=0;i<pts.length-1;i++){
          seg2(0x6b7280,0.36,pts[i],pts[i+1],TOP+0.04);
          seg2(0xffffff,0.06,pts[i],pts[i+1],TOP+0.07);}}
        road([[-11.2,-3.7],[tub[0],-3.85],[kwa[0],-4.0],[goa[0],-3.95],
          [0.6,-3.9],[3.4,-3.75],[wbl[0]-0.6,-3.9],[8.6,-3.6],[11.2,-3.4]]);
        road([[wbl[0]-0.4,wbl[1]+0.9],[dra[0]+0.7,dra[1]+0.7],
          [ban[0]-0.4,ban[1]-1.2],ban]);
        road([[tub[0]+0.3,tub[1]+0.9],bon,[-6.4,2.6],ngl]);
        /* tambak + rice checkerboard inland Lamongan */
        var anchors=[wbl,mah,dra,ban];
        for(var gx=0;gx<9;gx++)for(var gz=0;gz<5;gz++){
          var fx2=1.2+gx*1.02,fz2=-0.6+gz*1.12;
          if(anchors.some(function(q){
            return Math.hypot(fx2-q[0],fz2-q[1])<1.95;}))continue;
          bx2((gx+gz)%3===0?0x3fb8c9:(gx+gz)%2?0x8fc15a:0xc9d66b,
            0.92,0.06,1.0,fx2,TOP+0.04,fz2);}
        /* Tuban + Lamongan town roof clusters */
        [[tub[0]+1.9,tub[1]+1.5],[ban[0]-1.9,ban[1]+0.9],[ban[0]+1.8,ban[1]-0.7]]
          .forEach(function(c0){
            for(var hi=0;hi<(LOWFX?6:11);hi++){
              var hx2=c0[0]+(rnd()-0.5)*1.8,hz2=c0[1]+(rnd()-0.5)*1.2;
              bx2([0xffffff,0xffe0b2,0xe3f2fd][hi%3],0.36,0.27,0.32,
                hx2,TOP+0.17,hz2,rnd()*0.4);
              bx2([0xc2410c,0x374151,0x0e7c8c][hi%3],0.44,0.09,0.38,
                hx2,TOP+0.35,hz2,rnd()*0.4);}});
        /* fishing boats Paciran/Tuban + cemara coast row */
        [[-8.6,-5.2],[-4.4,-5.35],[2.2,-5.25],[6.9,-5.1]].forEach(function(q,qi){
          var bt=new THREE.Group();bt.position.set(q[0],TOP-0.42,q[1]);
          bt.rotation.y=qi*0.7;
          var hull=new THREE.Mesh(new THREE.CylinderGeometry(0.13,0.09,1.0,8),
            cm([0xff5a3c,0xff8a3c,0x0e7c8c,0xffc531][qi%4]));
          hull.rotation.z=Math.PI/2;hull.position.y=0.1;bt.add(hull);
          var mast=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.025,0.65,6),
            cm(0x8a5a34));mast.position.y=0.42;bt.add(mast);bg.add(bt);});
        for(var ce=0;ce<(LOWFX?12:24);ce++){
          var cx4=-10.2+ce*0.9,cz4=-4.55+Math.sin(ce*1.1)*0.18;
          if(Math.hypot(cx4-wbl[0],cz4-wbl[1])<1.9||
             Math.hypot(cx4-kwa[0],cz4-kwa[1])<1.8||
             Math.hypot(cx4-tub[0],cz4-tub[1])<1.9)continue;
          var cem=new THREE.Mesh(new THREE.ConeGeometry(0.19,0.72,7),
            cm(ce%2?0x2f7d3e:0x3f9e4a));
          cem.position.set(cx4,TOP+0.3,cz4);cem.rotation.z=0.13;bg.add(cem);}
        /* Sunan Drajat hill + sendang pool hint */
        blob2(0x69b84f,2.3,0.5,1.9,dra[0],TOP-0.46,dra[1]);
      }
      if(id==="jakarta"){/* city 9 system, research 2026-12-24: north-up.
          Top third Jakarta Bay turquoise, Kepulauan Seribu chain
          compressed into the bay; long straight reclaimed coast W->E
          (PIK fingers, Sunda Kelapa notch, Ancol, JIS/Priok); dense low
          muted city carpet; Monas green square N of centre, Istiqlal +
          Katedral pair NE of it, Kota Tua NW near coast, Sudirman-
          Thamrin tower spine due south to GBK/Blok M, Ragunan + Setu
          green/lake deep south, TMII far SE. Flat: gentle south rise. */
        var P0=function(nm){var i=names.indexOf(nm);return i>=0?place[i]:[(minX+maxX)/2,(minZ+maxZ)/2];};
        var kot=P0("Kota Tua"),mon=P0("Monas"),tmi=P0("TMII"),
            anc=P0("Ancol & Dufan"),ist=P0("Masjid Istiqlal"),
            kat=P0("Katedral Jakarta"),gaj=P0("Museum Gajah"),
            hi=P0("Bundaran HI"),gbk=P0("GBK Senayan"),
            glo=P0("Glodok Vihara Dharma Bhakti"),sun=P0("Sunda Kelapa"),
            jis=P0("Jakarta International Stadium"),pri=P0("Pelabuhan Tanjung Priok"),
            rag=P0("Ragunan"),setu=P0("Setu Babakan"),teb=P0("Tebet Eco Park"),
            blo=P0("Blok M & MRT"),vel=P0("Velodrome Rawamangun"),
            hal=P0("Halim Perdanakusuma"),pik=P0("Pantjoran PIK");
        function bx2(c,w2,h2,d2,x,y,z,ry){var m=new THREE.Mesh(new THREE.BoxGeometry(w2,h2,d2),cm(c));
          m.position.set(x,y,z);m.rotation.y=ry||0;m.receiveShadow=true;bg.add(m);return m;}
        function seg2(c,w2,a,b,y){var dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
          return bx2(c,L,0.05,w2,(a[0]+b[0])/2,y,(a[1]+b[1])/2,-Math.atan2(dz,dx));}
        function blob2(c,rx,ry,rz,x,y,z){var m=new THREE.Mesh(
          new THREE.SphereGeometry(1,LOWFX?12:20,LOWFX?8:12,0,Math.PI*2,0,Math.PI/2),cm(c));
          m.scale.set(rx,ry,rz);m.position.set(x,y,z);m.receiveShadow=true;bg.add(m);return m;}
        /* Jakarta Bay: turquoise shallows grading to open Java Sea */
        flatBox(34,13,0x17b6c9,0.5,TOP-0.58,-5.2);
        flatBox(34,4.5,0x2cc4d4,0.5,TOP-0.52,-0.6);
        seg2(0xffffff,0.15,[-9.5,1.05],[10.5,0.85],TOP-0.44);
        /* Kepulauan Seribu filler islets between the hero islands */
        [[-5.6,-8.6,0.75],[-2.2,-7.6,0.6],[-7.4,-4.9,0.65],[-4.1,-3.4,0.55],
         [-0.9,-5.9,0.7],[1.6,-3.6,0.5],[-6.8,-10.6,0.8],[-1.4,-9.9,0.62],
         [2.9,-6.4,0.55],[0.6,-8.2,0.48]].forEach(function(q,qi){
          var sd=new THREE.Mesh(new THREE.CylinderGeometry(q[2],q[2]*1.25,0.3,18),
            cm(0xf9eec9));
          sd.position.set(q[0],TOP-0.42,q[1]);sd.scale.z=0.82;bg.add(sd);
          var gr=new THREE.Mesh(new THREE.CylinderGeometry(q[2]*0.72,q[2]*0.88,0.26,16),
            cm(qi%2?0x8fd46a:0x7cc96a));
          gr.position.set(q[0],TOP-0.3,q[1]);gr.scale.z=0.8;bg.add(gr);
          for(var pm=0;pm<(LOWFX?2:4);pm++){
            var palm=new THREE.Mesh(new THREE.ConeGeometry(0.2,0.55,7),
              cm(0x1f9d63));
            palm.position.set(q[0]+(rnd()-0.5)*q[2],TOP+0.05,
              q[1]+(rnd()-0.5)*q[2]*0.7);palm.rotation.z=0.22;bg.add(palm);}});
        /* reclaimed PIK fingers NW + straight sea-wall coast */
        [[-3.3,0.7,0.5],[-2.45,0.45,0.28],[-1.65,0.75,0.62],[-0.8,0.5,0.2]]
          .forEach(function(q){
            bx2(0xe6d9b8,0.62,0.34,2.5,q[0],TOP-0.28,q[1],q[2]);
            bx2(0x9fd65a,0.44,0.1,2.25,q[0],TOP-0.08,q[1],q[2]);});
        bx2(0xd8d2c4,13.5,0.3,0.55,3.6,TOP-0.3,1.18);
        bx2(0xf6dc9f,5.2,0.16,0.8,anc[0]+0.4,TOP-0.18,1.0);
        /* city carpet plinths: muted centre, greyer industrial east,
           greener south; gentle southward rise, no hills */
        blob2(0xe6d9b8,4.6,0.36,3.4,3.4,TOP-0.48,4.6);
        blob2(0xd8d2b8,3.6,0.34,3.0,6.9,TOP-0.48,5.6);
        blob2(0xc9c4ae,3.2,0.32,2.7,7.2,TOP-0.46,8.9);
        blob2(0xb9d98a,4.2,0.4,3.2,3.6,TOP-0.44,9.3);
        blob2(0x9fd65a,3.4,0.42,2.6,4.1,TOP-0.42,12.0);
        blob2(0xa8d86a,3.0,0.38,2.8,7.0,TOP-0.44,11.0);
        blob2(0xdde3c8,2.8,0.34,2.6,0.6,TOP-0.46,6.4);
        /* Ciliwung ribbon: south edge -> Monas/Istiqlal -> Kota Tua canals
           -> Sunda Kelapa, plus two thinner canals */
        var cili=[[4.9,12.6],[4.6,10.4],[4.85,8.6],[4.35,6.9],[4.55,5.6],
          [4.9,4.6],[4.15,3.7],[3.35,3.15],[2.75,2.3],[sun[0],sun[1]-0.4]];
        for(var cv=0;cv<cili.length-1;cv++){
          seg2(0xf0dfae,0.62,cili[cv],cili[cv+1],TOP+0.03);
          seg2(0x1d9fd1,0.4,cili[cv],cili[cv+1],TOP+0.055);}
        seg2(0x3fb8c9,0.26,[0.9,6.8],[1.7,4.9],TOP+0.05);
        seg2(0x3fb8c9,0.26,[1.7,4.9],[2.5,3.4],TOP+0.05);
        seg2(0x3fb8c9,0.26,[7.9,7.6],[7.2,5.4],TOP+0.05);
        seg2(0x3fb8c9,0.26,[7.2,5.4],[7.5,3.1],TOP+0.05);
        /* Sudirman-Thamrin spine: avenue + glass tower clusters */
        function road(pts,w2){for(var i=0;i<pts.length-1;i++){
          seg2(0x6b7280,w2||0.4,pts[i],pts[i+1],TOP+0.04);
          seg2(0xffffff,0.07,pts[i],pts[i+1],TOP+0.07);}}
        road([[mon[0],mon[1]+0.9],hi,[3.45,8.3],blo,[2.7,10.6]],0.52);
        road([[kot[0]-0.6,kot[1]+0.5],[2.2,4.9],gaj,[mon[0]-0.9,mon[1]]],0.36);
        road([[anc[0],anc[1]+0.9],[4.9,3.6],[5.4,4.3],ist],0.36);
        road([[hi[0]+0.7,hi[1]],[5.9,6.6],vel,[7.5,7.2],hal],0.36);
        road([[hal[0],hal[1]+0.8],[7.1,9.7],tmi],0.36);
        road([[blo[0]+0.6,blo[1]+0.5],[3.1,10.5],rag,setu],0.36);
        road([[-1.2,1.9],[1.2,1.75],[anc[0]-1.2,1.7],[jis[0]-1.0,2.0],
          [pri[0]-0.8,1.95],[9.3,2.2]],0.4); /* Pantura / coast road */
        var spineT=[0x7dd3fc,0x38bdf8,0xa5d8e8,0x5b8db8,0xe3f2fd];
        var anchors=[kot,mon,tmi,anc,ist,kat,gaj,hi,gbk,glo,sun,jis,pri,
          rag,setu,teb,blo,vel,hal,pik];
        for(var ti=0;ti<(LOWFX?26:52);ti++){
          var tt=rnd(),tx2=3.6+(rnd()-0.5)*1.7,tz2=5.9+tt*4.6;
          if(anchors.some(function(q){
            return Math.hypot(tx2-q[0],tz2-q[1])<1.8;}))continue;
          var th=0.55+rnd()*rnd()*1.75;
          bx2(spineT[ti%5],0.4,th,0.4,tx2,TOP+th/2,tz2,
            Math.round(rnd()*2)*Math.PI/2);
          bx2(0x33565f,0.46,0.08,0.46,tx2,TOP+th+0.04,tz2);}
        /* Kuningan cluster east of spine */
        for(var ki=0;ki<(LOWFX?10:20);ki++){
          var kx=5.6+rnd()*1.5,kz=6.3+rnd()*1.9;
          if(anchors.some(function(q){
            return Math.hypot(kx-q[0],kz-q[1])<1.75;}))continue;
          var kh=0.5+rnd()*rnd()*1.4;
          bx2(spineT[ki%5],0.38,kh,0.38,kx,TOP+kh/2,kz,
            Math.round(rnd()*2)*Math.PI/2);}
        /* dense low muted kampung carpet west/east/south */
        var blockC=[0xe8dcc4,0xdcc7a8,0xd9e0e4,0xe4d4bc,0xcfd8c8];
        for(var bi=0;bi<(LOWFX?70:140);bi++){
          var bx3=-0.6+rnd()*9.6,bz3=2.1+rnd()*10.2;
          if(anchors.some(function(q){
            return Math.hypot(bx3-q[0],bz3-q[1])<1.85;}))continue;
          if(Math.abs(bx3-3.55)<0.85&&bz3>5.4&&bz3<10.8)continue; /* spine */
          if(Math.abs(bx3-4.6)<0.55&&bz3>3.4)continue; /* Ciliwung */
          var bh=0.24+rnd()*rnd()*0.72;
          bx2(blockC[bi%5],0.42,bh,0.38,bx3,TOP+bh/2,bz3,
            Math.round(rnd()*2)*Math.PI/2);
          bx2([0xa85438,0x6b7280,0x8a6a4a][bi%3],0.48,0.08,0.44,
            bx3,TOP+bh+0.04,bz3);}
        /* east industrial warehouses */
        for(var wi=0;wi<(LOWFX?8:16);wi++){
          var wx=6.3+rnd()*2.9,wz=3.4+rnd()*5.6;
          if(anchors.some(function(q){
            return Math.hypot(wx-q[0],wz-q[1])<1.9;}))continue;
          bx2([0xc9ccd1,0xb9c6cc,0xd8d2c4][wi%3],0.95,0.34,0.62,
            wx,TOP+0.17,wz,Math.round(rnd()*2)*Math.PI/2);
          bx2(0x5b8db8,1.0,0.09,0.68,wx,TOP+0.38,wz,
            Math.round(rnd()*2)*Math.PI/2);}
        /* south green canopy blobs Ragunan / Setu / Tebet */
        [[rag[0]-1.7,rag[1]-0.7],[rag[0]+1.8,rag[1]+0.6],
         [setu[0]-1.9,setu[1]-0.5],[teb[0]+1.7,teb[1]-0.8],
         [2.0,11.6],[6.0,12.3]].forEach(function(c0){
          for(var ci2=0;ci2<(LOWFX?5:9);ci2++){
            var cx2=c0[0]+(rnd()-0.5)*1.6,cz2=c0[1]+(rnd()-0.5)*1.2;
            if(anchors.some(function(q){
              return Math.hypot(cx2-q[0],cz2-q[1])<1.7;}))continue;
            blob2(ci2%2?0x3f9e4a:0x4fb552,0.42,0.34,0.42,
              cx2,TOP+0.05,cz2);}});
        /* bay ships + Ancol gondola hint + mangrove Muara Angke */
        function shipAt(x,z,ry,c){var sh=new THREE.Group();
          sh.position.set(x,TOP-0.42,z);sh.rotation.y=ry;
          var hull=new THREE.Mesh(new THREE.BoxGeometry(1.9,0.34,0.55),cm(0x374151));
          hull.position.y=0.17;sh.add(hull);
          var cab=new THREE.Mesh(new THREE.BoxGeometry(0.45,0.55,0.45),cm(0xffffff));
          cab.position.set(-0.6,0.6,0);sh.add(cab);
          var box1=new THREE.Mesh(new THREE.BoxGeometry(0.8,0.3,0.48),cm(c));
          box1.position.set(0.4,0.5,0);sh.add(box1);bg.add(sh);}
        shipAt(6.8,-1.6,0.2,0xd9534f);shipAt(3.2,-2.4,-0.15,0x2f7fe0);
        shipAt(-3.6,-1.8,0.5,0xff8a3c);
        for(var mg=0;mg<(LOWFX?6:11);mg++){
          var mang=new THREE.Mesh(new THREE.ConeGeometry(0.24,0.65,7),cm(0x2f7d3e));
          mang.position.set(-0.7+mg*0.4,TOP+0.05,1.55+Math.sin(mg*1.3)*0.2);
          bg.add(mang);}
        seg2(0xffffff,0.13,[anc[0]-1.9,0.62],[anc[0]+2.1,0.55],TOP-0.4);
      }
      if(id==="bali"){/* city 10 system, research 2026-12-24: full island,
          north up, west arm long+dry, spine displaced north (steep black-
          sand north coast, long green south ramp), Agung tallest in east
          with Besakih on SW flank, Batur caldera NW of it, Ubud inland,
          narrow Kuta-Sanur waist, lemon Bukit dangling south (Uluwatu W
          tip, GWK centre, Nusa Dua E), Penida offshore SE. */
        var P0=function(nm){var i=names.indexOf(nm);return i>=0?place[i]:[(minX+maxX)/2,(minZ+maxZ)/2];};
        var ulu=P0("Ulun Danu Beratan"),tan=P0("Tanah Lot"),ulu2=P0("Uluwatu"),
            gwk=P0("GWK"),kut=P0("Kuta"),nd=P0("Nusa Dua"),san=P0("Sanur"),
            den=P0("Denpasar & Bajra Sandhi"),ubu=P0("Ubud Monkey Forest"),
            teg=P0("Tegalalang"),tir=P0("Tirta Empul"),bes=P0("Besakih"),
            kin=P0("Kintamani & Batur"),lem=P0("Lempuyang"),ame=P0("Amed"),
            lov=P0("Lovina"),jat=P0("Jatiluwih"),sek=P0("Sekumpul"),
            men=P0("Menjangan & Gilimanuk"),pen=P0("Nusa Penida"),jim=P0("Jimbaran");
        function bx2(c,w2,h2,d2,x,y,z,ry){var m=new THREE.Mesh(new THREE.BoxGeometry(w2,h2,d2),cm(c));
          m.position.set(x,y,z);m.rotation.y=ry||0;m.receiveShadow=true;bg.add(m);return m;}
        function seg2(c,w2,a,b,y){var dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
          return bx2(c,L,0.05,w2,(a[0]+b[0])/2,y,(a[1]+b[1])/2,-Math.atan2(dz,dx));}
        function blob2(c,rx,ry,rz,x,y,z){var m=new THREE.Mesh(
          new THREE.SphereGeometry(1,LOWFX?12:20,LOWFX?8:12,0,Math.PI*2,0,Math.PI/2),cm(c));
          m.scale.set(rx,ry,rz);m.position.set(x,y,z);m.receiveShadow=true;bg.add(m);return m;}
        function cone2(c,r,h,x,z,seg){var m=new THREE.Mesh(
          new THREE.ConeGeometry(r,h,seg||(LOWFX?14:24)),cm(c));
          m.position.set(x,TOP-0.15+h/2,z);m.receiveShadow=true;bg.add(m);return m;}
        /* ocean all round: calm steel Bali Sea north, deep Indian south */
        flatBox(40,27,0x17b6c9,0,TOP-0.58,0.6);
        flatBox(40,9,0x2e9fc4,0,TOP-0.55,-8.6);
        flatBox(40,8,0x1488c4,0,TOP-0.6,10.6);
        [[3.4,10.4,5.2],[8.6,6.6,3.6],[6.8,8.2,2.6]].forEach(function(q){
          var rf=new THREE.Mesh(new THREE.CylinderGeometry(q[2],q[2]*1.06,0.07,32),cm(0x8fe0d2));
          rf.position.set(q[0],TOP-0.5,q[1]);rf.scale.z=0.62;bg.add(rf);});
        /* black sand north+east coast, gold/white south surf coast */
        var northCoast=[[-11.2,-6.9],[-8.5,-6.5],[-4,-6.3],[0,-6.5],[4,-6.6],[7.5,-5.6],[10.3,-4.6],[11.5,-3.2]];
        for(var nc=0;nc<northCoast.length-1;nc++)
          seg2(0x33302c,0.55,northCoast[nc],northCoast[nc+1],TOP+0.01);
        var southCoast=[[-8.5,1.6],[-5,3.4],[-2.2,4.3],[-0.6,4.9],[0.4,5.6]];
        for(var sc2=0;sc2<southCoast.length-1;sc2++){
          seg2(0xe8d29a,0.6,southCoast[sc2],southCoast[sc2+1],TOP+0.01);
          seg2(0xffffff,0.16,[southCoast[sc2][0],southCoast[sc2][1]+0.55],
            [southCoast[sc2+1][0],southCoast[sc2+1][1]+0.55],TOP-0.42);}
        /* volcanic spine displaced north: west dry ridges -> Batukaru ->
           Bedugul -> Batur -> Agung (tallest, cloud ring, lava streaks) */
        blob2(0xa9a15e,3.4,0.75,1.9,-8.6,TOP-0.2,-4.6);
        blob2(0x8fae5e,3.0,0.95,1.9,-5.2,TOP-0.2,-4.2);
        cone2(0x4f8f46,2.5,2.5,-1.6,-3.9);            /* Batukaru */
        blob2(0x5aa64d,2.6,0.9,1.8,1.2,TOP-0.2,-4.9); /* Bedugul rim */
        blob2(0x66b552,2.2,0.75,1.6,3.4,TOP-0.2,-4.7);
        blob2(0x3a3632,1.9,0.4,1.5,6.9,TOP-0.12,-4.1); /* Batur lava field */
        blob2(0x5aa64d,3.3,1.0,2.7,8.8,TOP-0.25,-3.3); /* Agung green skirt */
        cone2(0x6b7f5e,2.45,3.6,8.8,-3.3,LOWFX?18:32);
        cone2(0x8a7a68,1.25,2.1,8.8,-3.3,LOWFX?14:24);
        cone2(0x4a423c,0.55,0.95,8.8,-3.3,16);
        var cloud=new THREE.Mesh(new THREE.TorusGeometry(1.15,0.2,8,32),cm(0xffffff));
        cloud.rotation.x=Math.PI/2;cloud.position.set(8.8,TOP+3.15,-3.3);bg.add(cloud);
        [[8.15,-2.2],[9.45,-2.35],[8.8,-1.85]].forEach(function(q){
          seg2(0x5a4a3c,0.22,[8.8,-3.15],q,TOP+0.55);});
        /* south ramp terraces + Ayung river Ubud -> Sanur */
        for(var tr=0;tr<6;tr++)
          bx2([0x57a639,0x8fd14f,0x6fbf4a][tr%3],5.6-tr*0.5,0.07,0.42,
            1.1,TOP+0.03+tr*0.045,2.35-tr*0.48,(tr%2?0.05:-0.05));
        var ayung=[[ubu[0],ubu[1]+0.9],[4.1,2.6],[4.35,3.6],[san[0]-0.4,san[1]+0.3]];
        for(var av=0;av<ayung.length-1;av++)seg2(0x4db8d6,0.26,ayung[av],ayung[av+1],TOP+0.05);
        /* Bukit limestone plateau: dry lemon lobe, cliff rim, coves */
        blob2(0xc9bd8a,4.3,0.62,2.35,2.3,TOP-0.18,8.55);
        blob2(0xb5a86e,3.4,0.5,1.8,2.2,TOP-0.05,8.5);
        var bukitRim=[[-1.9,8.9],[-0.6,9.9],[1.6,10.25],[4.2,10.1],[6.3,9.2],[7.0,7.9]];
        for(var br2=0;br2<bukitRim.length-1;br2++){
          seg2(0xd9c7a5,0.5,bukitRim[br2],bukitRim[br2+1],TOP+0.02);
          seg2(0xffffff,0.15,[bukitRim[br2][0],bukitRim[br2][1]+0.55],
            [bukitRim[br2+1][0],bukitRim[br2+1][1]+0.55],TOP-0.42);}
        /* airport runway on the isthmus + plane over the sea */
        bx2(0x4a4f55,3.1,0.05,0.42,1.15,TOP+0.04,6.15,0.32);
        for(var rd2=0;rd2<6;rd2++)bx2(0xffffff,0.3,0.055,0.06,
          1.15-1.25+rd2*0.5,TOP+0.055,6.15+(1.25-rd2*0.5)*0.33,0.32);
        var plane=new THREE.Group();plane.position.set(-1.3,TOP+1.15,6.9);plane.rotation.y=0.5;
        var fus=new THREE.Mesh(new THREE.CylinderGeometry(0.13,0.16,1.5,10),cm(0xffffff));
        fus.rotation.z=Math.PI/2;plane.add(fus);
        var wing=new THREE.Mesh(new THREE.BoxGeometry(0.34,0.04,1.35),cm(0xd9534f));
        plane.add(wing);
        var tail=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.42,0.05),cm(0xd9534f));
        tail.position.set(-0.72,0.2,0);plane.add(tail);bg.add(plane);
        /* roads: coastal ring + 3 crossings, cream ribbons */
        function road(pts){for(var i=0;i<pts.length-1;i++){
          seg2(0xf3e5c3,0.34,pts[i],pts[i+1],TOP+0.04);
          seg2(0xffffff,0.06,pts[i],pts[i+1],TOP+0.07);}}
        road([men,[-7.5,-5.6],lov,[1.5,-5.9],[5.5,-5.2],ame]);
        road([ame,[10.6,-1.2],[9.2,0.9],[7.6,2.6],san,den,kut,tan,[-4.5,3.2],[-8,1.8],men]);
        road([den,[2.4,2.2],ubu,teg,kin]);
        road([den,[2.2,1.2],jat,ulu,lov]);
        road([kut,jim,gwk,nd]);
        /* dashed boat route Sanur -> Lembongan -> Penida, ferry west */
        for(var bt=0;bt<9;bt++){var tt=bt/8;
          bx2(0xffffff,0.34,0.04,0.12,san[0]+(pen[0]-san[0])*tt,
            TOP-0.4,san[1]+(pen[1]-san[1])*tt+Math.sin(tt*3.1)*0.35,0.6);}
        for(var ft=0;ft<5;ft++)bx2(0xffffff,0.34,0.04,0.12,
          men[0]-0.8-ft*0.75,TOP-0.4,men[1]+0.4+ft*0.28,0.4);
        /* Denpasar/Kuta low city carpet, anchors kept clear */
        var anchors=[ulu,tan,ulu2,gwk,kut,nd,san,den,ubu,teg,tir,bes,kin,lem,ame,lov,jat,sek,men,pen,jim];
        var blockC=[0xfff3e0,0xffe0b2,0xf3e5cf,0xe8dcc4];
        for(var bi=0;bi<(LOWFX?36:72);bi++){
          var bx3=0.1+rnd()*4.6,bz3=3.1+rnd()*2.6;
          if(anchors.some(function(q){return Math.hypot(bx3-q[0],bz3-q[1])<1.75;}))continue;
          if(Math.abs(bz3-6.15)<0.5&&bx3<2.8)continue; /* runway */
          var bh=0.22+rnd()*rnd()*0.6;
          bx2(blockC[bi%4],0.4,bh,0.36,bx3,TOP+bh/2,bz3,Math.round(rnd()*2)*Math.PI/2);
          bx2(0xb5532f,0.45,0.07,0.41,bx3,TOP+bh+0.035,bz3);}
        /* penjor poles along the Ubud road */
        for(var pj=0;pj<(LOWFX?5:10);pj++){
          var px2=2.6+pj*0.24,pz2=2.5-pj*0.16;
          var pole=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.035,1.15,5),cm(0xd9c98a));
          pole.position.set(px2,TOP+0.57,pz2);pole.rotation.z=0.28;bg.add(pole);
          bx2(pj%2?0xffc531:0xff5a3c,0.34,0.07,0.05,px2+0.3,TOP+1.1,pz2);}
      }
      if(id==="banten"){/* city 11 system, research 2026-12-24: C around the
          land. Java Sea flat pale N, Sunda Strait deep W with Sumatra ghost
          NW + Merak ferry wake, Indian Ocean darkest S with surf foam.
          North rice plain, Kendeng hills centre/E (Baduy inside), SW
          rainforest unbroken to Ujung Kulon, coast road Anyer>Carita>
          Lesung>Sumur, inland road Serang>Pandeglang>Baduy>Sawarna,
          dashed boat routes to Krakatau offshore. */
        var P0=function(nm){var i=names.indexOf(nm);return i>=0?place[i]:[(minX+maxX)/2,(minZ+maxZ)/2];};
        var any=P0("Pantai Anyer"),car=P0("Pantai Carita"),les=P0("Tanjung Lesung"),
            saw=P0("Pantai Sawarna"),uju=P0("Ujung Kulon"),bad=P0("Baduy"),
            kra=P0("Krakatau (tutup sementara)"),old=P0("Banten Lama & Serang");
        if(kra[0]===(minX+maxX)/2)kra=P0("Krakatau");
        function bx2(c,w2,h2,d2,x,y,z,ry){var m=new THREE.Mesh(new THREE.BoxGeometry(w2,h2,d2),cm(c));
          m.position.set(x,y,z);m.rotation.y=ry||0;m.receiveShadow=true;bg.add(m);return m;}
        function seg2(c,w2,a,b,y){var dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
          return bx2(c,L,0.05,w2,(a[0]+b[0])/2,y,(a[1]+b[1])/2,-Math.atan2(dz,dx));}
        function blob2(c,rx,ry,rz,x,y,z){var m=new THREE.Mesh(
          new THREE.SphereGeometry(1,LOWFX?12:20,LOWFX?8:12,0,Math.PI*2,0,Math.PI/2),cm(c));
          m.scale.set(rx,ry,rz);m.position.set(x,y,z);m.receiveShadow=true;bg.add(m);return m;}
        /* three visibly different seas */
        flatBox(34,26,0x17b6c9,-0.5,TOP-0.6,2.5);
        flatBox(34,7.5,0x7fd4e0,-0.5,TOP-0.54,-6.2);   /* Java Sea pale milky N */
        flatBox(9,26,0x1288b8,-9.6,TOP-0.56,2.5);      /* Sunda Strait deep W */
        flatBox(34,6.5,0x0e6ea8,-0.5,TOP-0.62,12.6);   /* Indian Ocean darkest S */
        /* Sumatra ghost hills NW across the strait (Lampung outline) */
        blob2(0x9db8ad,3.4,0.9,2.4,-4.6,TOP-0.25,-6.4);
        blob2(0x8fae9e,2.8,0.75,2.0,-1.8,TOP-0.25,-7.6);
        blob2(0xa9c4b2,2.2,0.6,1.6,-6.6,TOP-0.25,-4.2);
        /* Merak ferry + wake across strait to Sumatra */
        var ferry=new THREE.Group();ferry.position.set(-2.5,TOP-0.42,-3.1);ferry.rotation.y=0.75;
        var fh=new THREE.Mesh(new THREE.BoxGeometry(1.5,0.32,0.5),cm(0xffffff));ferry.add(fh);
        var fc=new THREE.Mesh(new THREE.BoxGeometry(0.9,0.3,0.42),cm(0x0e7c8c));
        fc.position.y=0.3;ferry.add(fc);bg.add(ferry);
        for(var fw=0;fw<6;fw++)bx2(0xe9fbff,0.42,0.04,0.13,
          -1.7-fw*0.52,TOP-0.44,-2.55-fw*0.34,0.75);
        /* north coast: calm Java Sea edge, mangrove/rice plain, no surf */
        seg2(0xd9e6c8,0.6,[0.2,-2.35],[6.8,-2.1],TOP+0.01);
        for(var rp=0;rp<8;rp++)bx2(rp%2?0xb9e36a:0x9fd65a,0.95,0.05,0.7,
          1.2+rp*0.85,TOP+0.03,-1.35+(rp%2)*0.75);
        /* west coast sand ribbon stepping SW, longitude decreasing */
        var westCoast=[[any[0]-1.9,any[1]-0.4],[car[0]-1.9,car[1]-0.2],
          [les[0]-1.7,les[1]+0.3],[-4.6,5.9],[uju[0]+0.4,uju[1]-1.9]];
        for(var wc=0;wc<westCoast.length-1;wc++)
          seg2(0xf6dc9f,0.55,westCoast[wc],westCoast[wc+1],TOP+0.01);
        /* south coast karst cliff edge + Indian-Ocean surf foam */
        var southCoast=[[uju[0]+1.2,uju[1]+2.0],[-2.2,9.9],[1.4,10.15],
          [saw[0]-0.6,saw[1]+1.9],[7.4,9.6]];
        for(var sc3=0;sc3<southCoast.length-1;sc3++){
          seg2(0xc7b79a,0.6,southCoast[sc3],southCoast[sc3+1],TOP+0.02);
          seg2(0xffffff,0.2,[southCoast[sc3][0],southCoast[sc3][1]+0.6],
            [southCoast[sc3+1][0],southCoast[sc3+1][1]+0.6],TOP-0.44);
          seg2(0xe9fbff,0.13,[southCoast[sc3][0],southCoast[sc3][1]+1.15],
            [southCoast[sc3+1][0],southCoast[sc3+1][1]+1.15],TOP-0.46);}
        /* Kendeng/Halimun hill ridges centre-east, Baduy sits in them */
        blob2(0x4f8f46,3.2,0.95,2.5,bad[0]-0.4,TOP-0.2,bad[1]-1.6);
        blob2(0x5aa64d,2.7,0.8,2.1,bad[0]+2.2,TOP-0.2,bad[1]+0.6);
        blob2(0x66b552,2.4,0.7,1.9,1.1,TOP-0.2,3.1);
        blob2(0x4f8f46,2.6,0.85,2.0,5.9,TOP-0.2,6.9);   /* Halimun SE */
        blob2(0x5aa64d,2.2,0.65,1.7,-0.6,TOP-0.2,6.3);
        /* SW unbroken dark rainforest to Ujung Kulon tip */
        blob2(0x2e7d46,3.0,0.8,2.4,uju[0]+1.5,TOP-0.18,uju[1]-0.6);
        blob2(0x357f47,2.5,0.7,2.0,-3.4,TOP-0.18,6.6);
        var anchors=[any,car,les,saw,uju,bad,kra,old];
        for(var cn=0;cn<(LOWFX?36:72);cn++){
          var cx4=-6.6+rnd()*5.6,cz4=4.6+rnd()*4.6;
          if(anchors.some(function(q){return Math.hypot(cx4-q[0],cz4-q[1])<2.3;}))continue;
          var cone=new THREE.Mesh(new THREE.ConeGeometry(0.3,0.85,LOWFX?6:8),
            cm(cn%3?0x2f8f4e:0x357f47));
          cone.position.set(cx4,TOP+0.4,cz4);bg.add(cone);}
        /* coast road ribbon + inland road, tan */
        function road(pts){for(var i=0;i<pts.length-1;i++){
          seg2(0xe8d9b0,0.34,pts[i],pts[i+1],TOP+0.04);
          seg2(0xffffff,0.06,pts[i],pts[i+1],TOP+0.07);}}
        road([old,any,[0.7,0.1],car,[-1.5,2.7],les,[-3.9,5.5],[-4.7,6.4]]);
        road([old,[3.9,0.6],[2.2,2.4],[1.0,3.6],bad,[4.9,6.6],saw]);
        road([old,[6.6,-1.2],[8.6,-0.9]]); /* east ghost cut-edge toward Jakarta */
        bx2(0xdfe8d8,2.6,0.1,3.4,8.3,TOP-0.08,0.4); /* faded cut-edge landmass */
        /* dashed boat routes Anyer/Carita -> Krakatau */
        [[any,kra],[car,kra]].forEach(function(pair){
          for(var bt2=0;bt2<8;bt2++){var tt2=bt2/7;
            bx2(0xffffff,0.36,0.04,0.13,
              pair[0][0]+(pair[1][0]-pair[0][0])*tt2,TOP-0.42,
              pair[0][1]+(pair[1][1]-pair[0][1])*tt2+Math.sin(tt2*3.1)*0.3,0.5);}});
        /* Serang/Cilegon low town carpet north, anchors clear */
        var blockC2=[0xfff3e0,0xffe0b2,0xf3e5cf,0xe8dcc4];
        for(var bi3=0;bi3<(LOWFX?24:48);bi3++){
          var bx4=0.6+rnd()*5.6,bz4=-1.9+rnd()*2.2;
          if(anchors.some(function(q){return Math.hypot(bx4-q[0],bz4-q[1])<2.1;}))continue;
          var bh2=0.2+rnd()*rnd()*0.55;
          bx2(blockC2[bi3%4],0.4,bh2,0.36,bx4,TOP+bh2/2,bz4,Math.round(rnd()*2)*Math.PI/2);
          bx2(0xb5532f,0.45,0.07,0.41,bx4,TOP+bh2+0.035,bz4);}
      }
      if(id==="bogor"){/* city 12 system, research 2026-12-24: north up.
          Bogor city N-centre in rain cloud, dark Salak mass W, Puncak tea
          saddle running E then SE, Gede-Pangrango twin centrepiece S of
          saddle (Pangrango NW taller forested, Gede SE crater), Cibodas NE
          foot, Cianjur rice plain E, Sukabumi S foot, Indian Ocean SW
          diagonal Pelabuhanratu>Cimaja>Ciletuh amphitheatre bottom-left,
          Gunung Padang isolated S-centre. Valley road Bogor>Sukabumi
          separates Salak from Gede. */
        var P0=function(nm){var i=names.indexOf(nm);return i>=0?place[i]:[(minX+maxX)/2,(minZ+maxZ)/2];};
        var saf=P0("Taman Safari Bogor"),keb=P0("Kebun Raya Bogor"),
            ist=P0("Istana Bogor"),tug=P0("Tugu Kujang"),
            sal=P0("Gunung Salak & Curug Nangka"),cil=P0("Curug Cilember"),
            mas=P0("Kebun Teh Gunung Mas"),att=P0("Masjid Atta'awun & Telaga Warna"),
            cib=P0("Kebun Raya Cibodas"),cib2=P0("Curug Cibeureum"),
            cip=P0("Istana Cipanas"),bun=P0("Taman Bunga Nusantara"),
            cia=P0("Cianjur & Sawah Pandanwangi"),ged=P0("Gunung Gede\u2013Pangrango"),
            sit=P0("Situ Gunung"),suk=P0("Sukabumi & Kebun Teh Goalpara"),
            pel=P0("Pelabuhanratu"),cim=P0("Cimaja"),cle=P0("Geopark Ciletuh"),
            pad2=P0("Situs Gunung Padang");
        function bx2(c,w2,h2,d2,x,y,z,ry){var m=new THREE.Mesh(new THREE.BoxGeometry(w2,h2,d2),cm(c));
          m.position.set(x,y,z);m.rotation.y=ry||0;m.receiveShadow=true;bg.add(m);return m;}
        function seg2(c,w2,a,b,y){var dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
          return bx2(c,L,0.05,w2,(a[0]+b[0])/2,y,(a[1]+b[1])/2,-Math.atan2(dz,dx));}
        function blob2(c,rx,ry,rz,x,y,z){var m=new THREE.Mesh(
          new THREE.SphereGeometry(1,LOWFX?12:20,LOWFX?8:12,0,Math.PI*2,0,Math.PI/2),cm(c));
          m.scale.set(rx,ry,rz);m.position.set(x,y,z);m.receiveShadow=true;bg.add(m);return m;}
        function peak(c,r,h,x,z){var m=new THREE.Mesh(new THREE.ConeGeometry(r,h,LOWFX?12:20),cm(c));
          m.position.set(x,TOP-0.15+h/2,z);m.receiveShadow=true;bg.add(m);return m;}
        /* Indian Ocean deep teal SW diagonal + surf foam at coast heroes */
        flatBox(36,30,0x17b6c9,0,TOP-0.62,1.0);
        var ocean=[[pel[0]-2.6,pel[1]-1.4],[pel[0]-1.2,pel[1]+1.9],
          [cle[0]+2.4,cle[1]+0.6],[cle[0]+4.6,cle[1]+3.4],[-13,13],[-13,-2]];
        for(var oi=0;oi<ocean.length-1;oi++)
          seg2(0x0e7ea8,7.5,ocean[oi],ocean[oi+1],TOP-0.58);
        [pel,cim,cle].forEach(function(q){
          seg2(0xffffff,0.22,[q[0]-1.9,q[1]+1.55],[q[0]+1.9,q[1]+1.75],TOP-0.44);
          seg2(0xe9fbff,0.14,[q[0]-1.7,q[1]+2.05],[q[0]+1.7,q[1]+2.2],TOP-0.46);});
        /* Salak dark wet mass W + Halimun ridge off west edge */
        blob2(0x2e6b3e,4.3,1.05,3.6,sal[0]-0.6,TOP-0.35,sal[1]+0.4);
        blob2(0x357f47,3.2,0.9,2.8,sal[0]-3.4,TOP-0.3,sal[1]+1.9);
        blob2(0x2f7d3e,2.9,0.8,2.4,-9.6,TOP-0.3,-1.2);
        /* Gede-Pangrango centrepiece: Pangrango NW taller forested cone,
           Gede SE slightly lower with grey-yellow crater + steam */
        blob2(0x2e7d46,3.9,0.95,3.3,ged[0]-0.7,TOP-0.32,ged[1]-0.4);
        blob2(0x357f47,3.5,0.85,3.0,ged[0]+1.1,TOP-0.3,ged[1]+0.7);
        blob2(0x357f47,2.5,0.7,2.1,ged[0]+0.1,TOP-0.3,ged[1]+0.05); /* saddle skirt */
        /* Puncak saddle: rolling tea hills both sides of pass road */
        blob2(0x69a84f,3.6,0.95,1.9,(mas[0]+att[0])/2,TOP-0.3,mas[1]-1.7);
        blob2(0x76b84e,3.4,0.85,1.8,(saf[0]+mas[0])/2,TOP-0.3,saf[1]+1.9);
        blob2(0x5aa64d,2.7,0.8,1.7,att[0]+0.4,TOP-0.3,att[1]-1.9);
        for(var tr2=0;tr2<(LOWFX?36:72);tr2++){
          var tx2=saf[0]-1.2+rnd()*7.6,tz2=(tr2%2?mas[1]-2.3+rnd()*1.5:saf[1]+1.2+rnd()*1.5);
          var tea=new THREE.Mesh(new THREE.IcosahedronGeometry(0.17,LOWFX?0:1),
            cm(tr2%2?0x57b84a:0x3f9e4a));
          tea.scale.y=0.6;tea.position.set(tx2,TOP+0.42,tz2);bg.add(tea);}
        /* mist band drifting across the pass */
        for(var mi2=0;mi2<(LOWFX?5:10);mi2++){
          var mist2=new THREE.Mesh(new THREE.IcosahedronGeometry(0.55,1),cm(0xffffff));
          mist2.scale.set(1.5,0.42,0.8);
          mist2.position.set(att[0]-2.4+mi2*0.55,TOP+1.05,att[1]+0.7+Math.sin(mi2*1.6)*0.3);
          bg.add(mist2);}
        /* Bogor city carpet N-centre + rain cloud parked over Bogor only */
        var anchors=[saf,keb,ist,tug,sal,cil,mas,att,cib,cib2,cip,bun,cia,ged,sit,suk,pel,cim,cle,pad2];
        var blockC3=[0xfff3e0,0xffe0b2,0xf3e5cf,0xe8dcc4];
        for(var bi4=0;bi4<(LOWFX?34:68);bi4++){
          var bx5=-5.6+rnd()*8.6,bz5=-10.2+rnd()*4.6;
          if(anchors.some(function(q){return Math.hypot(bx5-q[0],bz5-q[1])<1.85;}))continue;
          var bh3=0.2+rnd()*rnd()*0.7;
          bx2(blockC3[bi4%4],0.42,bh3,0.38,bx5,TOP+bh3/2,bz5,Math.round(rnd()*2)*Math.PI/2);
          bx2([0xb5532f,0x0e7c8c,0xc2410c][bi4%3],0.47,0.07,0.43,bx5,TOP+bh3+0.035,bz5);}
        for(var rc2=0;rc2<5;rc2++){
          var cloud2=new THREE.Mesh(new THREE.IcosahedronGeometry(0.85-rc2*0.09,1),cm(0xeef4f7));
          cloud2.scale.set(1.35,0.55,0.9);
          cloud2.position.set(keb[0]+0.7+rc2*0.85,TOP+3.1+Math.sin(rc2*2.1)*0.16,keb[1]-1.15);
          bg.add(cloud2);}
        for(var rn2=0;rn2<(LOWFX?8:16);rn2++)
          bx2(0x9fd9f2,0.035,0.55,0.035,keb[0]+0.3+rnd()*3.6,TOP+2.45,keb[1]-1.15+(rnd()-0.5)*0.8);
        /* Sentul/Jonggol low hills NE filler */
        blob2(0x7cc96a,2.9,0.75,2.0,6.9,TOP-0.28,-8.9);
        blob2(0x8fd46a,2.4,0.62,1.8,9.4,TOP-0.28,-7.6);
        /* Cianjur rice plain E: gold/green/blue checkerboard */
        var padC3=[0x9fd9f2,0x8fd14f,0xe6c84f,0x6fbf4a];
        for(var gx3=0;gx3<5;gx3++)for(var gz3=0;gz3<6;gz3++){
          var px4=cia[0]-1.9+gx3*1.0,pz4=cia[1]-2.5+gz3*1.0;
          if(anchors.some(function(q){return Math.hypot(px4-q[0],pz4-q[1])<1.9;}))continue;
          bx2(padC3[(gx3+gz3*2)%4],0.92,0.06,0.92,px4,TOP+0.04,pz4);}
        /* Sukabumi town carpet + Jampang rolling hills S */
        for(var bi5=0;bi5<(LOWFX?20:40);bi5++){
          var bx6=suk[0]-2.6+rnd()*5.2,bz6=suk[1]-1.1+rnd()*3.2;
          if(anchors.some(function(q){return Math.hypot(bx6-q[0],bz6-q[1])<1.8;}))continue;
          var bh4=0.18+rnd()*rnd()*0.55;
          bx2(blockC3[bi5%4],0.4,bh4,0.36,bx6,TOP+bh4/2,bz6,Math.round(rnd()*2)*Math.PI/2);
          bx2(0xb5532f,0.45,0.07,0.41,bx6,TOP+bh4+0.035,bz6);}
        blob2(0x7cc96a,3.4,0.85,2.5,1.4,TOP-0.3,7.6);
        blob2(0x69a84f,3.0,0.8,2.3,5.6,TOP-0.3,7.9);
        blob2(0x8fd46a,2.8,0.7,2.2,8.9,TOP-0.3,5.4);
        blob2(0x76b84e,2.6,0.72,2.0,-2.9,TOP-0.3,6.9);
        /* Ciletuh amphitheatre rim arc + rice floor (terrain itself) */
        for(var ci3=0;ci3<(LOWFX?7:12);ci3++){
          var ca2=Math.PI*(0.06+0.88*ci3/((LOWFX?7:12)-1)),
            cx5=cle[0]+Math.cos(ca2)*3.1,cz5=cle[1]-Math.sin(ca2)*2.6+0.7;
          blob2(ci3%2?0x7a8a5e:0x8a9a6a,1.05,0.95+Math.sin(ca2)*0.55,0.9,cx5,TOP-0.25,cz5);}
        /* roads: Jagorawi toll N, Raya Puncak E, valley road S, coast SW */
        function road(pts,c,w2){for(var i=0;i<pts.length-1;i++){
          seg2(c||0xe8d9b0,w2||0.34,pts[i],pts[i+1],TOP+0.05);
          seg2(0xffffff,0.06,pts[i],pts[i+1],TOP+0.08);}}
        road([[tug[0]+0.4,-12.2],[tug[0]+0.2,-9.6],tug],0xc9ccd1,0.46);
        road([tug,[0.6,-6.3],saf,mas,att,[7.6,-5.4],cip,[9.0,-3.4],cia]);
        road([keb,[-2.2,-4.6],[-1.3,-1.8],[-0.4,0.9],[0.5,2.6],suk]);
        road([suk,[-1.8,3.9],[-4.4,3.5],pel]);
        road([pel,[cim[0]+1.2,cim[1]+1.6],[-7.6,5.2],cle]);
        road([cia,[8.6,1.6],pad2]);
        road([suk,[3.4,4.4],pad2]);
        /* rivers: Ciliwung, Cisadane, Cimandiri */
        function river(pts){for(var i=0;i<pts.length-1;i++)
          seg2(0x2f9fd1,0.26,pts[i],pts[i+1],TOP+0.045);}
        river([[att[0]-0.6,att[1]+1.3],[saf[0]-0.8,saf[1]+1.5],[0.4,-6.6],keb,[-2.9,-10.6],[-3.2,-12.2]]);
        river([[sal[0]+1.6,sal[1]-0.6],[-4.9,-7.4],[-5.3,-10.4],[-5.5,-12.2]]);
        river([[ged[0]-0.8,ged[1]+2.2],[suk[0]-1.4,suk[1]+0.6],[-2.6,4.6],[pel[0]+1.7,pel[1]+0.9]]);
        /* dark rainforest cones on Salak + Gede foothills, anchors clear */
        for(var cn2=0;cn2<(LOWFX?40:80);cn2++){
          var cx6=cn2%2?sal[0]-4.6+rnd()*6.4:ged[0]-3.9+rnd()*7.4,
            cz6=cn2%2?sal[1]-2.6+rnd()*5.6:ged[1]-2.9+rnd()*5.8;
          if(anchors.some(function(q){return Math.hypot(cx6-q[0],cz6-q[1])<2.0;}))continue;
          var cone2=new THREE.Mesh(new THREE.ConeGeometry(0.3,0.9,LOWFX?6:8),
            cm(cn2%3?0x2f8f4e:0x357f47));
          cone2.position.set(cx6,TOP+0.45,cz6);bg.add(cone2);}
      }
      if(id==="cirebonvac"){/* city 14 system, research 2026-12-24:
          north up. Java Sea NE diagonal coast only, Cirebon city NE
          on it, Majalengka W lowland to hills SW, Kuningan SE,
          Gunung Ciremai lone cone dead centre. Pantura + rail hug
          coast, Cipali straighter inland, rivers run north. */
        var P0=function(nm){var i=names.indexOf(nm);return i>=0?place[i]:[(minX+maxX)/2,(minZ+maxZ)/2];};
        var ker=P0("Keraton Kasepuhan"),cir=P0("Gunung Ciremai"),
            kej=P0("Pantai Kejawanan"),tru=P0("Kampung Batik Trusmi"),
            setu=P0("Setu Patok"),lin=P0("Gedung Linggarjati"),
            tam=P0("Taman Kota Kuningan"),dar=P0("Waduk Darma"),
            ker2=P0("Bandara Kertajati"),jat=P0("Jatiwangi Genteng"),
            ali=P0("Alun-alun Majalengka"),pan=P0("Terasering Panyaweuyan"),
            cip=P0("Kebun Teh Cipasung"),tal=P0("Museum Talaga Manggung");
        function bx2(c,w2,h2,d2,x,y,z,ry){var m=new THREE.Mesh(new THREE.BoxGeometry(w2,h2,d2),cm(c));
          m.position.set(x,y,z);m.rotation.y=ry||0;m.receiveShadow=true;bg.add(m);return m;}
        function seg2(c,w2,a,b,y){var dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
          return bx2(c,L,0.05,w2,(a[0]+b[0])/2,y,(a[1]+b[1])/2,-Math.atan2(dz,dx));}
        function blob2(c,rx,ry,rz,x,y,z){var m=new THREE.Mesh(
          new THREE.SphereGeometry(1,LOWFX?12:20,LOWFX?8:12,0,Math.PI*2,0,Math.PI/2),cm(c));
          m.scale.set(rx,ry,rz);m.position.set(x,y,z);m.receiveShadow=true;bg.add(m);return m;}
        /* Java Sea: NE diagonal band only, deeper further out */
        seg2(0x17b6c9,9.5,[-6,-13.5],[14,1.5],TOP-0.62);
        seg2(0x0e6ea8,6,[-2,-15],[16,0],TOP-0.58);
        /* coast sand + foam along the diagonal shoreline */
        var coast=[[-3.5,-10.2],[0.5,-8.3],[3.8,-6.2],[6.8,-4.3],[9.8,-2.2],[12.2,-0.4]];
        for(var ci5=0;ci5<coast.length-1;ci5++){
          seg2(0xf6dc9f,0.7,coast[ci5],coast[ci5+1],TOP-0.1);
          seg2(0xffffff,0.2,[coast[ci5][0]+0.45,coast[ci5][1]-0.5],
            [coast[ci5+1][0]+0.45,coast[ci5+1][1]-0.5],TOP-0.48);}
        /* tambak / salt-pond patchwork SW of shoreline */
        var tamC=[0x9fd9f2,0xffffff,0xbfe8d8,0x7fc4c9];
        for(var ti=0;ti<(LOWFX?16:30);ti++){var tx=-2.5+ti*0.48,tz=0.72*tx-9.9+rnd()*0.7;
          bx2(tamC[ti%4],0.85,0.05,0.62,tx,TOP+0.02,tz,0.62);}
        /* Ciremai skirt + southern hills (Cakrabuana SW, Kuningan SE) */
        blob2(0x66b552,3.6,0.85,3.2,cir[0],TOP-0.34,cir[1]+0.4);
        blob2(0x57b84a,3.0,0.75,2.6,cir[0]-2.6,TOP-0.3,cir[1]+1.8);
        blob2(0x4f8f46,3.4,0.95,2.6,cip[0]+0.6,TOP-0.3,cip[1]+1.2);
        blob2(0x357f47,3.2,0.85,2.4,-4.6,TOP-0.28,7.6);
        blob2(0x2e7d46,3.4,0.9,2.5,3.2,TOP-0.28,8.6);
        blob2(0x4f8f46,3.0,0.8,2.3,7.6,TOP-0.28,6.4);
        blob2(0x7cc96a,2.9,0.65,2.1,-8.8,TOP-0.3,-3.4);
        var anchors=place.slice();
        /* north lowland rice patchwork (Majalengka N + Cirebon W) */
        var padC5=[0xa8c256,0xd9c25a,0x9fd9f2,0x8fd14f];
        for(var gx5=0;gx5<9;gx5++)for(var gz5=0;gz5<3;gz5++){
          var px6=-9.6+gx5*1.35,pz6=-8.6+gz5*1.15;
          if(pz6>0.72*px6-8.6)continue;
          if(anchors.some(function(q){return Math.hypot(px6-q[0],pz6-q[1])<2.05;}))continue;
          bx2(padC5[(gx5+gz5*2)%4],1.2,0.06,1.0,px6,TOP+0.04,pz6);}
        /* town carpets: Cirebon city, Kuningan, Majalengka */
        var blockC5=[0xfff3e0,0xffe0b2,0xf3e5cf,0xe8dcc4];
        [[ker[0]-0.6,ker[1]+0.7],[tam[0]+0.8,tam[1]+0.6],[ali[0]-0.5,ali[1]-1.1]].forEach(function(tc){
          for(var bi7=0;bi7<(LOWFX?14:28);bi7++){
            var bx8=tc[0]+(rnd()-0.5)*4.4,bz8=tc[1]+(rnd()-0.5)*3.2;
            if(anchors.some(function(q){return Math.hypot(bx8-q[0],bz8-q[1])<1.95;}))continue;
            var bh6=0.2+rnd()*rnd()*0.65;
            bx2(blockC5[bi7%4],0.42,bh6,0.38,bx8,TOP+bh6/2,bz8,Math.round(rnd()*2)*Math.PI/2);
            bx2(0xb5532f,0.47,0.07,0.43,bx8,TOP+bh6+0.035,bz8);}});
        /* roads: Pantura coast ribbon + rail, Cipali inland,
           Cirebon>Kuningan climb, Majalengka spine */
        function road(pts,c,w2){for(var i=0;i<pts.length-1;i++){
          seg2(c||0xe8d9b0,w2||0.34,pts[i],pts[i+1],TOP+0.05);
          seg2(0xffffff,0.06,pts[i],pts[i+1],TOP+0.08);}}
        road([[-10.5,-8.9],[-5,-7.6],tru,ker,[7.2,-2.7],[10.8,-0.7]]);
        road([[-10.5,-8.35],[-5,-7.05],[0.9,-5.35],[4.4,-3.35],[7.3,-2.15],[10.9,-0.15]],0x9aa0a6,0.14);
        road([[-11,-4.2],jat,[-0.5,-4.6],[3.6,-3.2],[7.8,-1.9]],0xd9d2c3,0.4);
        road([ker,lin,P0("Cibulan"),tam]);
        road([tam,dar]);
        road([ker2,jat,ali,P0("Situ Cipanten")]);
        road([ali,tal,cip]);
        road([pan,ali]);
        /* rivers run north from Ciremai to the sea */
        seg2(0x2f9fd1,0.26,[-1.6,-0.4],[-3.2,-3.4],TOP+0.045);
        seg2(0x2f9fd1,0.26,[-3.2,-3.4],[-4.6,-6.8],TOP+0.045);
        seg2(0x2f9fd1,0.26,[-4.6,-6.8],[-5.4,-9.6],TOP+0.045);
        seg2(0x2f9fd1,0.24,[6.2,4.2],[8.2,1.2],TOP+0.045);
        seg2(0x2f9fd1,0.24,[8.2,1.2],[9.9,-1.4],TOP+0.045);
        /* mangrove fringe near Kejawanan / Gunung Jati coast */
        for(var mg=0;mg<(LOWFX?18:36);mg++){var mx=2.2+rnd()*5.6,mz=0.72*mx-9.3+rnd()*0.8;
          if(anchors.some(function(q){return Math.hypot(mx-q[0],mz-q[1])<1.8;}))continue;
          var cone4=new THREE.Mesh(new THREE.ConeGeometry(0.3,0.8,LOWFX?6:8),cm(0x1f7a4d));
          cone4.position.set(mx,TOP+0.35,mz);bg.add(cone4);}
      }
      if(id==="garut"){/* city 13 system, research 2026-12-24: north up,
          volcanic highlands NW (Papandayan SW of Garut town, Cipanas/
          Guntur NW of it), Tasik centre-east with Galunggung NW of it,
          descent SE to Indian-Ocean bottom edge: coast bulges south at
          Batu Karas/Cijulang, recesses NE into Pangandaran bay, Pananjung
          peninsula juts south. Route Garut>Tasik>Ciamis/Banjar>Pangandaran
          then coast road west to Batu Karas/Green Canyon. */
        var P0=function(nm){var i=names.indexOf(nm);return i>=0?place[i]:[(minX+maxX)/2,(minZ+maxZ)/2];};
        var pan=P0("Pantai Pangandaran"),pap=P0("Gunung Papandayan"),
            cip=P0("Cipanas Garut"),tas=P0("Tasikmalaya & Galunggung"),
            gre=P0("Green Canyon"),bat=P0("Batu Karas"),
            dar=P0("Darajat Pass"),cit=P0("Citumang"),nag=P0("Kampung Naga");
        function bx2(c,w2,h2,d2,x,y,z,ry){var m=new THREE.Mesh(new THREE.BoxGeometry(w2,h2,d2),cm(c));
          m.position.set(x,y,z);m.rotation.y=ry||0;m.receiveShadow=true;bg.add(m);return m;}
        function seg2(c,w2,a,b,y){var dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
          return bx2(c,L,0.05,w2,(a[0]+b[0])/2,y,(a[1]+b[1])/2,-Math.atan2(dz,dx));}
        function blob2(c,rx,ry,rz,x,y,z){var m=new THREE.Mesh(
          new THREE.SphereGeometry(1,LOWFX?12:20,LOWFX?8:12,0,Math.PI*2,0,Math.PI/2),cm(c));
          m.scale.set(rx,ry,rz);m.position.set(x,y,z);m.receiveShadow=true;bg.add(m);return m;}
        /* Indian Ocean across bottom, darkest south band */
        flatBox(38,26,0x17b6c9,0,TOP-0.62,1.5);
        flatBox(38,7,0x0e6ea8,0,TOP-0.58,10.8);
        /* south coast: black sand ribbon, bulge at Batu Karas, bay recess
           NE to Pangandaran, surf foam lines */
        var coast=[[-12.5,5.6],[-7,6.1],[-2,6.5],[2.2,6.9],[bat[0]-0.4,bat[1]+2.1],
          [7.6,7.3],[pan[0]-1.2,pan[1]+2.6],[12.5,6.2]];
        for(var ci4=0;ci4<coast.length-1;ci4++){
          seg2(0x3a3a42,0.65,coast[ci4],coast[ci4+1],TOP+0.01);
          seg2(0xffffff,0.2,[coast[ci4][0],coast[ci4][1]+0.65],
            [coast[ci4+1][0],coast[ci4+1][1]+0.65],TOP-0.44);
          seg2(0xe9fbff,0.13,[coast[ci4][0],coast[ci4][1]+1.2],
            [coast[ci4+1][0],coast[ci4+1][1]+1.2],TOP-0.46);}
        /* NW volcanic highlands ring around Garut valley */
        blob2(0x4f8f46,3.6,1.0,2.9,pap[0]-1.2,TOP-0.32,pap[1]+0.6);
        blob2(0x57b84a,3.0,0.9,2.4,cip[0]-1.6,TOP-0.3,cip[1]-1.2);
        blob2(0x66b552,2.7,0.8,2.1,-9.8,TOP-0.3,-6.2);   /* Cikuray side */
        blob2(0x5aa64d,2.9,0.85,2.2,-4.2,TOP-0.3,-6.8);
        blob2(0x6a9a5e,3.1,0.9,2.4,tas[0]-2.8,TOP-0.3,tas[1]-1.9); /* Galunggung skirt */
        /* southern dark forested hills above coast */
        blob2(0x2e7d46,3.4,0.85,2.2,-6.5,TOP-0.28,3.6);
        blob2(0x357f47,3.2,0.8,2.1,-1.5,TOP-0.28,4.2);
        blob2(0x2e7d46,3.0,0.8,2.0,3.4,TOP-0.28,2.6);
        blob2(0x357f47,2.8,0.75,1.9,9.6,TOP-0.28,0.6);
        blob2(0x66b552,3.0,0.7,2.1,4.8,TOP-0.28,-3.4);   /* NE low hills */
        blob2(0x7cc96a,2.8,0.65,2.0,8.6,TOP-0.28,-4.6);
        var anchors=[pan,pap,cip,tas,gre,bat,dar,cit,nag];
        /* Garut town carpet in highland valley between Cipanas and Papandayan */
        var blockC4=[0xfff3e0,0xffe0b2,0xf3e5cf,0xe8dcc4];
        for(var bi6=0;bi6<(LOWFX?26:52);bi6++){
          var bx7=-7.6+rnd()*4.6,bz7=-5.2+rnd()*3.4;
          if(anchors.some(function(q){return Math.hypot(bx7-q[0],bz7-q[1])<2.15;}))continue;
          var bh5=0.2+rnd()*rnd()*0.6;
          bx2(blockC4[bi6%4],0.42,bh5,0.38,bx7,TOP+bh5/2,bz7,Math.round(rnd()*2)*Math.PI/2);
          bx2(0xb5532f,0.47,0.07,0.43,bx7,TOP+bh5+0.035,bz7);}
        /* Tasik/Galunggung paddy patchwork lowland */
        var padC4=[0x9fd9f2,0x8fd14f,0xe6c84f,0x6fbf4a];
        for(var gx4=0;gx4<6;gx4++)for(var gz4=0;gz4<4;gz4++){
          var px5=tas[0]-3.4+gx4*1.15,pz5=tas[1]+1.6+gz4*1.05;
          if(anchors.some(function(q){return Math.hypot(px5-q[0],pz5-q[1])<2.1;}))continue;
          bx2(padC4[(gx4+gz4*2)%4],1.05,0.06,0.95,px5,TOP+0.04,pz5);}
        /* route spine: Garut > south of Galunggung > Tasik > Ciamis/Banjar
           waypoint dots > south Pangandaran > coast west Batu/Green Canyon */
        function road(pts){for(var i=0;i<pts.length-1;i++){
          seg2(0xe8d9b0,0.34,pts[i],pts[i+1],TOP+0.05);
          seg2(0xffffff,0.06,pts[i],pts[i+1],TOP+0.08);}}
        road([[-5.4,-3.6],[-3.2,-2.2],[-1.2,-1.4],tas,[2.6,-1.8],[4.6,-1.2],
          [6.2,0.2],[7.6,1.8],pan]);
        road([pan,[7.2,5.6],[bat[0]+0.6,bat[1]+0.8],bat]);
        road([bat,[4.9,5.0],gre]);
        road([[-5.4,-3.6],cip]);road([[-5.4,-3.6],pap]);road([[-5.4,-3.6],dar]);
        [[4.6,-1.2],[6.2,0.2]].forEach(function(q){ /* Ciamis / Banjar dots */
          var dot=new THREE.Mesh(new THREE.CylinderGeometry(0.32,0.36,0.16,14),cm(0xfff3e0));
          dot.position.set(q[0],TOP+0.1,q[1]);bg.add(dot);
          bx2(0xc2410c,0.4,0.08,0.36,q[0],TOP+0.22,q[1]);});
        /* Cijulang river Green Canyon -> Batu Karas mouth */
        seg2(0x2fc4b2,0.3,gre,[4.9,5.0],TOP+0.045);
        seg2(0x2fc4b2,0.3,[4.9,5.0],[bat[0]-0.7,bat[1]-1.4],TOP+0.045);
        /* dark forest cones southern hills, anchors clear */
        for(var cn3=0;cn3<(LOWFX?36:72);cn3++){
          var cx7=-10+rnd()*19,cz7=1.2+rnd()*4.6;
          if(anchors.some(function(q){return Math.hypot(cx7-q[0],cz7-q[1])<2.2;}))continue;
          var cone3=new THREE.Mesh(new THREE.ConeGeometry(0.3,0.88,LOWFX?6:8),
            cm(cn3%3?0x2f8f4e:0x357f47));
          cone3.position.set(cx7,TOP+0.44,cz7);bg.add(cone3);}
      }
      if(id==="purwokerto"){/* city 15 south system, research 2026-12-24:
          north up, Slamet top-centre, Baturraden south slope, Purwokerto
          centre, Cilacap SW lobe (Pendem/Teluk Penyu/Nusakambangan/
          Segara Anakan), Kebumen karst coast SE, Indian Ocean bottom
          with surf foam. Serayu ribbon NE to its mouth, Pansela road. */
        var P0=function(nm){var i=names.indexOf(nm);return i>=0?place[i]:[(minX+maxX)/2,(minZ+maxZ)/2];};
        var sla=P0("Gunung Slamet"),bat=P0("Baturraden Pancuran Pitu"),
            men=P0("Menara Pandang Teratai"),alu=P0("Alun-alun Purwokerto & Pendopo Si Panji"),
            van=P0("Benteng Van der Wijck"),jat=P0("Goa Jatijajar"),
            meg=P0("Pantai Menganti"),kar=P0("Pantai Karangbolong"),
            pen=P0("Benteng Pendem Cilacap"),tel=P0("Pantai Teluk Penyu"),
            nus=P0("Pulau Nusakambangan"),seg=P0("Segara Anakan & Kampung Laut"),
            per=P0("Kilang Pertamina Cilacap"),wid=P0("Muara Serayu & Widarapayung"),
            cip=P0("Curug Cipendok"),wat=P0("Watu Kelir Karangsambung");
        function bx2(c,w2,h2,d2,x,y,z,ry){var m=new THREE.Mesh(new THREE.BoxGeometry(w2,h2,d2),cm(c));
          m.position.set(x,y,z);m.rotation.y=ry||0;m.receiveShadow=true;bg.add(m);return m;}
        function seg2(c,w2,a,b,y){var dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
          return bx2(c,L,0.05,w2,(a[0]+b[0])/2,y,(a[1]+b[1])/2,-Math.atan2(dz,dx));}
        function blob2(c,rx,ry,rz,x,y,z){var m=new THREE.Mesh(
          new THREE.SphereGeometry(1,LOWFX?12:20,LOWFX?8:12,0,Math.PI*2,0,Math.PI/2),cm(c));
          m.scale.set(rx,ry,rz);m.position.set(x,y,z);m.receiveShadow=true;bg.add(m);return m;}
        /* Indian Ocean across bottom, deep teal, darkest south band */
        flatBox(42,26,0x0e8aa8,0,TOP-0.62,2.0);
        flatBox(42,8,0x0a5f86,0,TOP-0.58,11.6);
        /* south coast: dark volcanic sand west (Cilacap), white Menganti,
           grey Suwuk, karst east; scalloped surf foam lines */
        var coast=[[-13.5,5.9],[-9,6.15],[-5,6.35],[-1.5,6.6],[2.2,7.0],[5.6,7.15],[8.8,6.55],[13,6.1]];
        for(var ci6=0;ci6<coast.length-1;ci6++){
          var sandC6=ci6<3?0x4a3f38:ci6===3?0xffffff:ci6===4?0xb8b0a4:0xf6dc9f;
          seg2(sandC6,0.7,coast[ci6],coast[ci6+1],TOP+0.01);
          seg2(0xffffff,0.22,[coast[ci6][0],coast[ci6][1]+0.7],
            [coast[ci6+1][0],coast[ci6+1][1]+0.7],TOP-0.44);
          seg2(0xe9fbff,0.14,[coast[ci6][0],coast[ci6][1]+1.3],
            [coast[ci6+1][0],coast[ci6+1][1]+1.3],TOP-0.46);}
        /* Nusakambangan long forested ridge offshore + Segara Anakan lagoon */
        blob2(0x2e7d46,4.6,0.85,1.5,nus[0]+0.4,TOP-0.3,nus[1]+0.9);
        blob2(0x357f47,3.2,0.7,1.2,nus[0]-2.6,TOP-0.28,nus[1]+0.7);
        flatBox(6.4,4.6,0x7fc4b2,seg[0]-0.6,TOP-0.34,seg[1]+0.5);
        blob2(0x6fbf4a,3.4,0.6,2.2,seg[0]-1.8,TOP-0.3,seg[1]-1.9);
        /* Cilacap land lobe connecting the west cluster */
        blob2(0x86d061,4.4,0.55,3.1,-7.6,TOP-0.32,2.6);
        blob2(0x7cc96a,3.6,0.5,2.6,-4.4,TOP-0.3,3.4);
        /* Slamet skirt + northern hills, Kebumen karst hills above coast */
        blob2(0x57b84a,4.2,0.95,3.0,sla[0],TOP-0.34,sla[1]+1.2);
        blob2(0x4f8f46,3.4,0.85,2.5,cip[0]-0.8,TOP-0.3,cip[1]+0.4);
        blob2(0x66b552,3.2,0.8,2.3,wat[0]+0.6,TOP-0.3,wat[1]+0.8);
        blob2(0x8a9a6a,3.6,0.9,2.2,jat[0]+1.2,TOP-0.28,jat[1]+1.5);
        blob2(0x7a8a5e,3.2,0.85,2.0,kar[0]+0.8,TOP-0.28,kar[1]-1.6);
        blob2(0x66b552,3.0,0.7,2.1,5.2,TOP-0.3,-5.6);
        var anchors=place.slice();
        /* rice patchwork plains: Banyumas + Kebumen lowlands */
        var padC6=[0xa8c256,0xd9c25a,0x9fd9f2,0x8fd14f];
        for(var gx6=0;gx6<13;gx6++)for(var gz6=0;gz6<4;gz6++){
          var px7=-8.6+gx6*1.45,pz7=-2.9+gz6*1.25;
          if(anchors.some(function(q){return Math.hypot(px7-q[0],pz7-q[1])<2.05;}))continue;
          bx2(padC6[(gx6+gz6*2)%4],1.28,0.06,1.08,px7,TOP+0.04,pz7);}
        /* town carpets: Purwokerto, Gombong, Cilacap */
        var blockC6=[0xfff3e0,0xffe0b2,0xf3e5cf,0xe8dcc4];
        [[men[0]-0.4,men[1]+1.15],[van[0]+0.9,van[1]+0.9],[pen[0]+0.7,pen[1]-1.5]].forEach(function(tc){
          for(var bi8=0;bi8<(LOWFX?14:28);bi8++){
            var bx9=tc[0]+(rnd()-0.5)*4.6,bz9=tc[1]+(rnd()-0.5)*3.1;
            if(anchors.some(function(q){return Math.hypot(bx9-q[0],bz9-q[1])<1.95;}))continue;
            var bh7=0.2+rnd()*rnd()*0.65;
            bx2(blockC6[bi8%4],0.42,bh7,0.38,bx9,TOP+bh7/2,bz9,Math.round(rnd()*2)*Math.PI/2);
            bx2(0xb5532f,0.47,0.07,0.43,bx9,TOP+bh7+0.035,bz9);}});
        /* roads: Purwokerto-Baturraden climb, east to Gombong/Kebumen,
           Pansela coast road, Cilacap link */
        function road(pts,c,w2){for(var i=0;i<pts.length-1;i++){
          seg2(c||0xe8d9b0,w2||0.34,pts[i],pts[i+1],TOP+0.05);
          seg2(0xffffff,0.06,pts[i],pts[i+1],TOP+0.08);}}
        road([alu,bat]);
        road([alu,[1.8,-0.4],[4.2,0.2],van,[7.8,1.6],[9.4,3.6]]);
        road([alu,[-4.6,0.6],[-6.4,2.4],per,pen]);
        road([[pen[0]-1.2,pen[1]+1.5],tel,wid,[0.6,6.1],meg,[5.9,5.9],kar]);
        road([van,jat]);road([jat,meg]);
        /* Sungai Serayu: NE (Dieng side) through Banyumas to the mouth */
        function river(pts){for(var i=0;i<pts.length-1;i++)
          seg2(0x2f9fd1,0.3,pts[i],pts[i+1],TOP+0.045);}
        river([[6.8,-6.4],[4.4,-4.2],[2.6,-2.2],[0.9,0.4],[-1.2,2.8],[-1.7,4.8],wid]);
        river([[van[0]+1.6,van[1]+1.2],[7.4,3.4],[8.2,5.2]]);
        /* mangrove fringe Segara Anakan + Logending */
        for(var mg2=0;mg2<(LOWFX?18:36);mg2++){
          var mx2=seg[0]-3.2+rnd()*6.2,mz2=seg[1]-1.6+rnd()*3.6;
          if(anchors.some(function(q){return Math.hypot(mx2-q[0],mz2-q[1])<1.8;}))continue;
          var cone5=new THREE.Mesh(new THREE.ConeGeometry(0.3,0.8,LOWFX?6:8),cm(0x1f7a4d));
          cone5.position.set(mx2,TOP+0.35,mz2);bg.add(cone5);}
        /* dark pine cones on Slamet south slope, anchors clear */
        for(var cn4=0;cn4<(LOWFX?30:60);cn4++){
          var cx8=sla[0]-4.4+rnd()*8.8,cz8=sla[1]-0.6+rnd()*4.6;
          if(anchors.some(function(q){return Math.hypot(cx8-q[0],cz8-q[1])<2.0;}))continue;
          var cone6=new THREE.Mesh(new THREE.ConeGeometry(0.3,0.9,LOWFX?6:8),
            cm(cn4%3?0x1f6b3a:0x2f8f4e));
          cone6.position.set(cx8,TOP+0.45,cz8);bg.add(cone6);}
      }
      if(id==="tegal"){/* city 15 north system, research 2026-12-24:
          north up, calm pale Java Sea top with NO surf foam, Pantura
          road+rail hugging coast, Tegal west, Pekalongan east (batik
          brights only as accent), Guci on Slamet north face bottom-left,
          Petungkriyono rainforest hills bottom-right. */
        var P0=function(nm){var i=names.indexOf(nm);return i>=0?place[i]:[(minX+maxX)/2,(minZ+maxZ)/2];};
        var guc=P0("Guci Pancuran 13"),pai=P0("Pantai Alam Indah"),
            bah=P0("Monumen Bahari"),alu=P0("Alun-alun Tegal & Masjid Agung"),
            wid=P0("Pantai Widuri Pemalang"),mus=P0("Museum Batik Pekalongan"),
            kau=P0("Kampung Batik Kauman"),pas=P0("Pantai Pasir Kencana"),
            man=P0("Mangrove Park Pekalongan"),bla=P0("Black Canyon Petungkriyono"),
            baj=P0("Curug Bajing"),cac=P0("Waduk Cacaban"),pan=P0("Mangrove Pandansari"),
            sig=P0("Pantai Sigandu & Alas Roban");
        function bx2(c,w2,h2,d2,x,y,z,ry){var m=new THREE.Mesh(new THREE.BoxGeometry(w2,h2,d2),cm(c));
          m.position.set(x,y,z);m.rotation.y=ry||0;m.receiveShadow=true;bg.add(m);return m;}
        function seg2(c,w2,a,b,y){var dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
          return bx2(c,L,0.05,w2,(a[0]+b[0])/2,y,(a[1]+b[1])/2,-Math.atan2(dz,dx));}
        function blob2(c,rx,ry,rz,x,y,z){var m=new THREE.Mesh(
          new THREE.SphereGeometry(1,LOWFX?12:20,LOWFX?8:12,0,Math.PI*2,0,Math.PI/2),cm(c));
          m.scale.set(rx,ry,rz);m.position.set(x,y,z);m.receiveShadow=true;bg.add(m);return m;}
        /* calm Java Sea across top: pale grey-turquoise, glassy shallows */
        flatBox(44,24,0x8fd0d8,0,TOP-0.62,-3.0);
        flatBox(44,7,0x6fb8cc,0,TOP-0.58,-10.6);
        var coast=[[-14,-4.55],[-9,-4.8],[-4,-4.95],[1,-4.85],[6,-4.95],[10,-4.75],[14,-4.5]];
        for(var ci7=0;ci7<coast.length-1;ci7++){
          seg2(0xf2e3b4,0.72,coast[ci7],coast[ci7+1],TOP+0.01);
          seg2(0xd8f2f2,0.3,[coast[ci7][0],coast[ci7][1]-0.62],
            [coast[ci7+1][0],coast[ci7+1][1]-0.62],TOP-0.46);}
        /* Slamet north face: same cone, bottom-left-of-centre behind Guci */
        var cone7=new THREE.Mesh(new THREE.CylinderGeometry(0.55,3.6,3.1,LOWFX?18:32),cm(0x3f8f46));
        cone7.position.set(guc[0]-0.4,TOP+1.2,guc[1]+3.6);cone7.receiveShadow=true;bg.add(cone7);
        var cone8=new THREE.Mesh(new THREE.CylinderGeometry(0.3,1.7,1.7,LOWFX?16:28),cm(0x8a6a58));
        cone8.position.set(guc[0]-0.4,TOP+3.15,guc[1]+3.6);bg.add(cone8);
        blob2(0x57b84a,4.0,0.85,2.6,guc[0]-0.4,TOP-0.32,guc[1]+1.7);
        /* Petungkriyono rainforest hills bottom-right, Alas Roban east */
        blob2(0x2e7d46,3.8,1.0,2.7,bla[0]+0.6,TOP-0.3,bla[1]+1.3);
        blob2(0x357f47,3.3,0.9,2.4,baj[0]-0.4,TOP-0.28,baj[1]+1.7);
        blob2(0x4f8f46,3.0,0.8,2.2,sig[0]+0.8,TOP-0.3,sig[1]+2.6);
        blob2(0x66b552,3.2,0.7,2.2,cac[0]-1.2,TOP-0.3,cac[1]+2.2);
        var anchors=place.slice();
        /* coastal rice + tambak patchwork plain */
        var padC7=[0xa8c256,0x9fd9f2,0xd9c25a,0x8fd14f];
        for(var gx7=0;gx7<15;gx7++)for(var gz7=0;gz7<3;gz7++){
          var px8=-10.6+gx7*1.5,pz8=-3.6+gz7*1.3;
          if(anchors.some(function(q){return Math.hypot(px8-q[0],pz8-q[1])<2.0;}))continue;
          bx2(padC7[(gx7+gz7*2)%4],1.32,0.06,1.12,px8,TOP+0.04,pz8);}
        /* town carpets: Tegal + Pekalongan */
        var blockC7=[0xfff3e0,0xffe0b2,0xf3e5cf,0xe8dcc4];
        [[alu[0]+0.7,alu[1]+1.0],[mus[0]-0.3,mus[1]+1.15]].forEach(function(tc){
          for(var bi9=0;bi9<(LOWFX?14:28);bi9++){
            var bx10=tc[0]+(rnd()-0.5)*4.8,bz10=tc[1]+(rnd()-0.5)*3.0;
            if(anchors.some(function(q){return Math.hypot(bx10-q[0],bz10-q[1])<1.95;}))continue;
            var bh8=0.2+rnd()*rnd()*0.65;
            bx2(blockC7[bi9%4],0.42,bh8,0.38,bx10,TOP+bh8/2,bz10,Math.round(rnd()*2)*Math.PI/2);
            bx2(0xb5532f,0.47,0.07,0.43,bx10,TOP+bh8+0.035,bz10);}});
        /* batik-bright accent dots only around Pekalongan */
        var batikC=[0xdb2777,0x2b7fe0,0xffc531];
        for(var bt=0;bt<(LOWFX?10:20);bt++){
          var btx=mus[0]-2.2+rnd()*5.2,btz=mus[1]+0.4+rnd()*2.6;
          if(anchors.some(function(q){return Math.hypot(btx-q[0],btz-q[1])<1.85;}))continue;
          bx2(batikC[bt%3],0.5,0.09,0.4,btx,TOP+0.07,btz,rnd()*0.8);}
        /* Pantura road + parallel rail along coast */
        function road(pts,c,w2){for(var i=0;i<pts.length-1;i++){
          seg2(c||0xe8d9b0,w2||0.36,pts[i],pts[i+1],TOP+0.05);
          seg2(0xffffff,0.06,pts[i],pts[i+1],TOP+0.08);}}
        road([[-13,-3.85],[-8,-4.05],alu,[ -2,-4.1],wid,[3.4,-4.05],pas,[8.6,-3.95],[13,-3.8]]);
        road([[-13,-3.35],[-8,-3.55],[-3,-3.6],[2,-3.55],[7,-3.6],[13,-3.3]],0x9aa0a6,0.15);
        road([alu,cac,guc]);
        road([mus,[6.2,0.6],P0("Linggoasri Kajen"),bla]);
        road([pan,alu]);
        /* rivers run north to the calm sea */
        seg2(0x2f9fd1,0.26,[guc[0]+1.4,guc[1]-0.6],[cac[0]+0.8,cac[1]+0.4],TOP+0.045);
        seg2(0x2f9fd1,0.26,[cac[0]+0.8,cac[1]+0.4],[-2.2,-4.6],TOP+0.045);
        seg2(0x2fd0a8,0.28,[bla[0]-0.4,bla[1]-0.8],[7.8,0.6],TOP+0.045);
        seg2(0x2fd0a8,0.28,[7.8,0.6],[8.4,-4.5],TOP+0.045);
        /* mangrove fringe along the calm coast */
        for(var mg3=0;mg3<(LOWFX?18:36);mg3++){
          var mx3=-12.5+rnd()*25,mz3=-4.35+rnd()*0.55;
          if(anchors.some(function(q){return Math.hypot(mx3-q[0],mz3-q[1])<1.8;}))continue;
          var cone9=new THREE.Mesh(new THREE.ConeGeometry(0.3,0.78,LOWFX?6:8),cm(0x1f7a4d));
          cone9.position.set(mx3,TOP+0.34,mz3);bg.add(cone9);}
        /* pine cones Guci slope + rainforest cones Petungkriyono */
        for(var cn5=0;cn5<(LOWFX?34:68);cn5++){
          var east=cn5%2===0;
          var cx9=east?bla[0]-3.6+rnd()*7.4:guc[0]-4.0+rnd()*7.6,
              cz9=east?bla[1]-1.2+rnd()*4.2:guc[1]-1.4+rnd()*4.0;
          if(anchors.some(function(q){return Math.hypot(cx9-q[0],cz9-q[1])<2.0;}))continue;
          var cone10=new THREE.Mesh(new THREE.ConeGeometry(0.3,0.9,LOWFX?6:8),
            cm(cn5%3?0x1f6b3a:0x2f8f4e));
          cone10.position.set(cx9,TOP+0.45,cz9);bg.add(cone10);}
      }
      if(id==="blitar"){/* city 16 south system, research 2026-12-24:
          Indian Ocean bottom, limestone cliff coast, Brantas arc
          E->W->N splitting Kediri, Wilis broad green NW, Kelud NE
          hero (model), rice plain centre, town speckle. */
        var P0=function(nm){var i=names.indexOf(nm);return i>=0?place[i]:[(minX+maxX)/2,(minZ+maxZ)/2];};
        var mak=P0("Makam Bung Karno"),kel=P0("Gunung Kelud"),slg=P0("Simpang Lima Gumul"),
            pop=P0("Pantai Popoh"),ked=P0("Pantai Kedung Tumpang"),tam=P0("Pantai Tambakrejo"),
            won=P0("Waduk Wonorejo"),mar=P0("Marmer Campurdarat");
        function bx2(c,w2,h2,d2,x,y,z,ry){var m=new THREE.Mesh(new THREE.BoxGeometry(w2,h2,d2),cm(c));
          m.position.set(x,y,z);m.rotation.y=ry||0;m.receiveShadow=true;bg.add(m);return m;}
        function seg2(c,w2,a,b,y){var dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
          return bx2(c,L,0.05,w2,(a[0]+b[0])/2,y,(a[1]+b[1])/2,-Math.atan2(dz,dx));}
        function blob2(c,rx,ry,rz,x,y,z){var m=new THREE.Mesh(
          new THREE.SphereGeometry(1,LOWFX?12:20,LOWFX?8:12,0,Math.PI*2,0,Math.PI/2),cm(c));
          m.scale.set(rx,ry,rz);m.position.set(x,y,z);m.receiveShadow=true;bg.add(m);return m;}
        /* Indian Ocean across bottom, deep teal south band, foam lines */
        flatBox(44,26,0x0e8aa8,0,TOP-0.62,2.0);
        flatBox(44,8,0x0a5f86,0,TOP-0.58,11.8);
        var coast=[[-13.5,6.2],[-9,6.5],[-4.5,6.7],[0,6.9],[4.5,6.8],[8,6.6],[13,6.3]];
        for(var ci6=0;ci6<coast.length-1;ci6++){
          seg2(ci6===4?0xffffff:0xf6dc9f,0.65,coast[ci6],coast[ci6+1],TOP+0.01);
          seg2(0xffffff,0.2,[coast[ci6][0],coast[ci6][1]+0.65],
            [coast[ci6+1][0],coast[ci6+1][1]+0.65],TOP-0.44);
          seg2(0xe9fbff,0.13,[coast[ci6][0],coast[ci6][1]+1.25],
            [coast[ci6+1][0],coast[ci6+1][1]+1.25],TOP-0.46);}
        /* limestone cliff teeth + teak hills above south coast */
        for(var ct=0;ct<(LOWFX?16:30);ct++){
          var ctx2=-12.4+ct*0.86,ctz=5.55+Math.sin(ct*1.7)*0.28;
          if(place.some(function(q){return Math.hypot(ctx2-q[0],ctz-q[1])<1.9;}))continue;
          var tooth=new THREE.Mesh(new THREE.ConeGeometry(0.42,0.95,LOWFX?6:8),
            cm(ct%3?0xb8b0a0:0x8a9a6a));
          tooth.position.set(ctx2,TOP+0.42,ctz);bg.add(tooth);}
        blob2(0x7a9a5e,4.6,0.8,2.0,-7.6,TOP-0.3,4.2);
        blob2(0x86a866,4.2,0.75,1.9,3.4,TOP-0.3,4.6);
        blob2(0x7a9a5e,3.8,0.7,1.8,9.6,TOP-0.3,4.3);
        /* Wilis: broad, lower, greener massif NW (Kelud stays hero) */
        blob2(0x3f8f46,4.8,1.5,3.4,-7.4,TOP-0.35,-3.6);
        blob2(0x4f9e4a,3.6,1.15,2.7,-5.2,TOP-0.32,-5.2);
        blob2(0x57a84e,3.2,1.0,2.4,-9.6,TOP-0.32,-1.4);
        blob2(0x66b552,3.4,0.8,2.2,-4.6,TOP-0.3,-1.8);
        /* Kelud skirt + lahar gullies SW (model carries crater/lake) */
        blob2(0x57b84a,4.4,0.95,3.2,kel[0]-0.6,TOP-0.34,kel[1]+1.4);
        seg2(0xd8d2c4,0.34,[kel[0]-0.8,kel[1]+0.9],[4.6,-0.6],TOP+0.045);
        seg2(0xcfc8b8,0.26,[kel[0]-1.4,kel[1]+1.2],[5.6,0.9],TOP+0.045);
        var anchors=place.slice();
        /* Brantas spine: E edge -> S of Blitar -> W past Ngunut ->
           N splitting Kediri -> exit top toward Jombang. Never south. */
        var brantas=[[13.5,-0.8],[10.5,0.9],[7.6,2.3],[4.2,2.0],[1.2,1.5],
          [-2.2,0.7],[-1.2,-1.2],[0.1,-3.4],[0.5,-5.8],[0.9,-8.2]];
        for(var bi6=0;bi6<brantas.length-1;bi6++){
          seg2(0xe8dcc0,0.62,brantas[bi6],brantas[bi6+1],TOP+0.03);
          seg2(0x1d9fb8,0.44,brantas[bi6],brantas[bi6+1],TOP+0.055);}
        /* bridges at Kediri + Ngunut */
        [[0.1,-3.2,0],[3.4,1.95,1.35]].forEach(function(br){
          bx2(0xd9d2c3,1.7,0.12,0.4,br[0],TOP+0.16,br[1],br[2]);
          bx2(0xff5a3c,1.7,0.07,0.09,br[0],TOP+0.3,br[1]-0.18,br[2]);
          bx2(0xff5a3c,1.7,0.07,0.09,br[0],TOP+0.3,br[1]+0.18,br[2]);});
        /* rice patchwork Brantas plain */
        var padC6=[0xa8c256,0xd9c25a,0x9fd9f2,0x8fd14f];
        for(var gx6=0;gx6<15;gx6++)for(var gz6=0;gz6<4;gz6++){
          var px7=-4.2+gx6*1.35,pz7=-1.6+gz6*1.3;
          if(anchors.some(function(q){return Math.hypot(px7-q[0],pz7-q[1])<2.0;}))continue;
          if(brantas.some(function(q){return Math.hypot(px7-q[0],pz7-q[1])<1.1;}))continue;
          bx2(padC6[(gx6+gz6*2)%4],1.18,0.06,1.12,px7,TOP+0.04,pz7);}
        /* town speckle: Kediri (both banks), Blitar, Tulungagung */
        var blockC6=[0xfff3e0,0xffe0b2,0xf3e5cf,0xe8dcc4];
        [[1.1,-3.3],[6.9,1.9],[-3.1,1.6]].forEach(function(tc){
          for(var bi8=0;bi8<(LOWFX?14:28);bi8++){
            var bx9=tc[0]+(rnd()-0.5)*4.4,bz9=tc[1]+(rnd()-0.5)*3.0;
            if(anchors.some(function(q){return Math.hypot(bx9-q[0],bz9-q[1])<1.9;}))continue;
            if(brantas.some(function(q){return Math.hypot(bx9-q[0],bz9-q[1])<0.75;}))continue;
            var bh7=0.2+rnd()*rnd()*0.6;
            bx2(blockC6[bi8%4],0.42,bh7,0.38,bx9,TOP+bh7/2,bz9,Math.round(rnd()*2)*Math.PI/2);
            bx2(0xb5532f,0.47,0.07,0.43,bx9,TOP+bh7+0.035,bz9);}});
        /* roads: Kediri-Blitar, south to Tulungagung, Pansela coast */
        function road(pts,c,w2){for(var i=0;i<pts.length-1;i++){
          seg2(c||0xe8d9b0,w2||0.32,pts[i],pts[i+1],TOP+0.05);
          seg2(0xffffff,0.06,pts[i],pts[i+1],TOP+0.08);}}
        road([slg,[3.6,-2.2],[5.4,-0.4],mak]);
        road([[1.1,-3.0],[-0.8,-0.6],[-2.6,1.2],mar]);
        road([mar,[0.4,4.6],ked]);
        road([[pop[0]+0.8,pop[1]-0.9],[-4.4,4.9],[0.6,5.0],[4.6,5.0],[tam[0]-0.8,tam[1]-0.9]]);
        road([won,[-4.4,0.4],[-3.1,1.4]]);
        /* pine cones on Wilis + Kelud lower flanks, anchors clear */
        for(var cn4=0;cn4<(LOWFX?34:68);cn4++){
          var onW=cn4%2===0,cx8=(onW?-7.4:kel[0]-0.8)+(rnd()-0.5)*7.6,
              cz8=(onW?-3.2:kel[1]+1.6)+(rnd()-0.5)*4.4;
          if(anchors.some(function(q){return Math.hypot(cx8-q[0],cz8-q[1])<2.0;}))continue;
          var cone6=new THREE.Mesh(new THREE.ConeGeometry(0.3,0.9,LOWFX?6:8),
            cm(cn4%3?0x1f6b3a:0x2f8f4e));
          cone6.position.set(cx8,TOP+0.45,cz8);bg.add(cone6);}
      }
      if(id==="pacitan"){/* city 16 west system, research 2026-12-24:
          Gunung Sewu karst cone interior, cave cutaways, pocket-cove
          limestone coast W->E, Indian Ocean bottom, muted ghost belt
          Trenggalek-Ponorogo E (terrain only, no landmarks). */
        var P0=function(nm){var i=names.indexOf(nm);return i>=0?place[i]:[(minX+maxX)/2,(minZ+maxZ)/2];};
        var kla=P0("Pantai Klayar"),gon=P0("Goa Gong"),mar2=P0("Sungai Maron"),
            tel=P0("Pantai Teleng Ria & Kota Pacitan");
        function bx2(c,w2,h2,d2,x,y,z,ry){var m=new THREE.Mesh(new THREE.BoxGeometry(w2,h2,d2),cm(c));
          m.position.set(x,y,z);m.rotation.y=ry||0;m.receiveShadow=true;bg.add(m);return m;}
        function seg2(c,w2,a,b,y){var dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
          return bx2(c,L,0.05,w2,(a[0]+b[0])/2,y,(a[1]+b[1])/2,-Math.atan2(dz,dx));}
        function blob2(c,rx,ry,rz,x,y,z){var m=new THREE.Mesh(
          new THREE.SphereGeometry(1,LOWFX?12:20,LOWFX?8:12,0,Math.PI*2,0,Math.PI/2),cm(c));
          m.scale.set(rx,ry,rz);m.position.set(x,y,z);m.receiveShadow=true;bg.add(m);return m;}
        flatBox(44,26,0x0e8aa8,0,TOP-0.62,2.0);
        flatBox(44,8,0x0a5f86,0,TOP-0.58,11.8);
        var coast=[[-13.5,5.6],[-9.5,6.1],[-5.5,6.4],[-1.5,6.6],[2.5,6.5],
          [6.5,6.6],[10,6.5],[13.5,6.2]];
        for(var ci6=0;ci6<coast.length-1;ci6++){
          seg2(0xf6dc9f,0.6,coast[ci6],coast[ci6+1],TOP+0.01);
          seg2(0xffffff,0.2,[coast[ci6][0],coast[ci6][1]+0.62],
            [coast[ci6+1][0],coast[ci6+1][1]+0.62],TOP-0.44);
          seg2(0xe9fbff,0.13,[coast[ci6][0],coast[ci6][1]+1.2],
            [coast[ci6+1][0],coast[ci6+1][1]+1.2],TOP-0.46);}
        var anchors=place.slice();
        /* Gunung Sewu thousand cone hills, dry scrub, anchors clear */
        for(var kh=0;kh<(LOWFX?36:72);kh++){
          var kx=-12+rnd()*17.5,kz=-6.4+rnd()*9.6;
          if(anchors.some(function(q){return Math.hypot(kx-q[0],kz-q[1])<2.05;}))continue;
          var khh=0.55+rnd()*0.85;
          var kcone=new THREE.Mesh(new THREE.ConeGeometry(0.55+rnd()*0.5,khh,LOWFX?7:10),
            cm(kh%4===0?0xb8b0a0:kh%3?0x6f9a52:0x7fae5e));
          kcone.position.set(kx,TOP+khh/2-0.06,kz);bg.add(kcone);}
        /* ghost belt E: desaturated terrain + coast run, no models */
        blob2(0xaebf9e,4.6,0.85,3.6,8.6,TOP-0.28,-2.6);
        blob2(0xb8c6a8,4.2,0.7,2.8,9.4,TOP-0.26,1.8);
        blob2(0xa4b894,3.6,0.65,2.2,7.4,TOP-0.26,4.4);
        for(var gh=0;gh<(LOWFX?12:24);gh++){
          var gx9=5.6+rnd()*7.2,gz9=-6+rnd()*10.4;
          if(gz9>5.2)continue;
          var ghh=0.5+rnd()*0.7;
          var gcone=new THREE.Mesh(new THREE.ConeGeometry(0.5+rnd()*0.45,ghh,LOWFX?7:10),
            cm(gh%3?0xaebf9e:0x9fb08e));
          gcone.position.set(gx9,TOP+ghh/2-0.06,gz9);bg.add(gcone);}
        /* Sungai Maron emerald corridor inland -> Ngiroboyo spit */
        var maron=[[1.9,-2.6],[1.2,-0.6],[mar2[0],mar2[1]],[0.2,3.6],[-0.9,5.6]];
        for(var mi6=0;mi6<maron.length-1;mi6++){
          seg2(0x2e7d46,0.85,maron[mi6],maron[mi6+1],TOP+0.03);
          seg2(0x12a594,0.42,maron[mi6],maron[mi6+1],TOP+0.055);}
        /* Pacitan town speckle in bay valley */
        var blockC6=[0xfff3e0,0xffe0b2,0xf3e5cf,0xe8dcc4];
        for(var bi8=0;bi8<(LOWFX?12:24);bi8++){
          var bx9=tel[0]+(rnd()-0.5)*4.2,bz9=tel[1]-1.5+(rnd()-0.5)*2.6;
          if(anchors.some(function(q){return Math.hypot(bx9-q[0],bz9-q[1])<1.95;}))continue;
          var bh7=0.2+rnd()*rnd()*0.55;
          bx2(blockC6[bi8%4],0.42,bh7,0.38,bx9,TOP+bh7/2,bz9,Math.round(rnd()*2)*Math.PI/2);
          bx2(0xb5532f,0.47,0.07,0.43,bx9,TOP+bh7+0.035,bz9);}
        /* coast road + cave road */
        function road(pts,c,w2){for(var i=0;i<pts.length-1;i++){
          seg2(c||0xe8d9b0,w2||0.32,pts[i],pts[i+1],TOP+0.05);
          seg2(0xffffff,0.06,pts[i],pts[i+1],TOP+0.08);}}
        road([[kla[0]+0.6,kla[1]-1.1],[-4.6,4.4],[-0.6,4.3],[2.6,3.6]]);
        road([gon,[-4.6,0.6],[-1.6,1.8],[1.4,2.8]]);
        road([[tel[0]-0.4,tel[1]-1.2],[5.8,3.4],[8.6,3.9]]); /* into ghost belt */
      }

      if(id==="banyuwangi"){/* city 17 east-tip system, research 2026-12-24:
          Java Sea N, Bali Strait funnel E (pinched at Ketapang, widening S),
          cropped Bali hills far E, Baluran gold NE, Ijen/Raung volcanic
          centre-N, rice lowlands, deep forest Alas Purwo SE + Meru Betiri
          + Papuma headland SW, Indian Ocean S. */
        var P0=function(nm){var i=names.indexOf(nm);return i>=0?place[i]:[(minX+maxX)/2,(minZ+maxZ)/2];};
        var ije=P0("Kawah Ijen"),bal=P0("Baluran"),rau=P0("Gunung Raung"),
            ket=P0("Kota Banyuwangi & Feri Ketapang"),dja=P0("De Djawatan"),
            ala=P0("Alas Purwo & G-Land"),pap=P0("Pantai Papuma \u00b7 Jember");
        function bx2(c,w2,h2,d2,x,y,z,ry){var m=new THREE.Mesh(new THREE.BoxGeometry(w2,h2,d2),cm(c));
          m.position.set(x,y,z);m.rotation.y=ry||0;m.receiveShadow=true;bg.add(m);return m;}
        function seg2(c,w2,a,b,y){var dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
          return bx2(c,L,0.05,w2,(a[0]+b[0])/2,y,(a[1]+b[1])/2,-Math.atan2(dz,dx));}
        function blob2(c,rx,ry,rz,x,y,z){var m=new THREE.Mesh(
          new THREE.SphereGeometry(1,LOWFX?12:20,LOWFX?8:12,0,Math.PI*2,0,Math.PI/2),cm(c));
          m.scale.set(rx,ry,rz);m.position.set(x,y,z);m.receiveShadow=true;bg.add(m);return m;}
        var anchors=place.slice();
        /* seas on three sides: base + deep bands N / S / E */
        flatBox(52,36,0x1493b8,0,TOP-0.64,0);
        flatBox(52,7,0x0a5f86,0,TOP-0.6,-12.6);
        flatBox(52,7,0x0a5f86,0,TOP-0.6,12.8);
        flatBox(9,36,0x0e7fa8,14.6,TOP-0.61,0);
        /* Bali Strait funnel: pinched waist at Ketapang, broad wedge S */
        var strait=[[10.4,-8.6],[10.1,-5.2],[9.9,-2.6],[9.85,-0.9],
          [10.3,1.8],[11.2,4.6],[12.6,7.6],[14.2,10.4]];
        var straitW=[2.6,2.0,1.5,1.35,2.2,3.4,4.8,6.2];
        for(var si=0;si<strait.length-1;si++)
          seg2(0x1fa8c9,(straitW[si]+straitW[si+1])/2,strait[si],strait[si+1],TOP-0.56);
        /* cropped West Bali hills far E + Gilimanuk speckle, never whole Bali */
        blob2(0x4e7d46,1.7,0.72,2.7,13.8,TOP-0.42,-2.2);
        blob2(0x5d8f52,1.4,0.55,2.0,14.0,TOP-0.4,1.6);
        blob2(0x6b9a5e,1.1,0.42,1.4,13.6,TOP-0.38,-5.4);
        for(var gi=0;gi<(LOWFX?6:12);gi++)
          bx2(gi%2?0xfff3e0:0xffe0b2,0.34,0.24,0.3,
            11.55+(rnd()-0.5)*0.7,TOP+0.02,-0.9+(rnd()-0.5)*1.7);
        /* dashed ferry route Ketapang -> Gilimanuk across the pinch */
        for(var fd=0;fd<6;fd++)
          seg2(0xffffff,0.13,[8.75+fd*0.48,-0.9],[9.05+fd*0.48,-0.9],TOP-0.42);
        /* Baluran gold savanna NE: the only gold patch on the map */
        var gold=new THREE.Mesh(new THREE.CylinderGeometry(3.3,3.5,0.1,LOWFX?24:40),cm(0xd9a94a));
        gold.position.set(bal[0]-0.3,TOP+0.02,bal[1]+1.15);gold.scale.z=0.72;
        gold.receiveShadow=true;bg.add(gold);
        var gold2=new THREE.Mesh(new THREE.CylinderGeometry(2.2,2.35,0.09,LOWFX?20:32),cm(0xc79a3e));
        gold2.position.set(bal[0]+1.1,TOP+0.035,bal[1]+1.9);gold2.scale.z=0.7;
        gold2.receiveShadow=true;bg.add(gold2);
        for(var ac=0;ac<(LOWFX?9:18);ac++){
          var ax=bal[0]-2.9+rnd()*5.8,az=bal[1]-0.6+rnd()*3.4;
          if(anchors.some(function(q){return Math.hypot(ax-q[0],az-q[1])<2.0;}))continue;
          bx2(0x6b4a30,0.09,0.55,0.09,ax,TOP+0.32,az);
          blob2(ac%2?0x8a9a44:0x7a8a3e,0.52,0.2,0.52,ax,TOP+0.52,az);}
        /* Bama white crescent + mangrove fringe on Baluran east shore */
        seg2(0xffffff,0.55,[9.15,-6.6],[9.45,-4.9],TOP-0.1);
        blob2(0x2f7d4a,0.85,0.4,1.5,8.95,TOP-0.15,-5.7);
        /* volcanic highlands centre-N: grey-brown Ijen/Raung skirts */
        blob2(0x8a7f6e,4.9,0.85,3.1,1.9,TOP-0.34,-2.5);
        blob2(0x7a7264,3.6,0.7,2.5,-1.6,TOP-0.32,-3.4);
        blob2(0x9a8f7a,3.2,0.6,2.2,4.9,TOP-0.32,-4.3);
        blob2(0xa8b89a,3.4,0.55,2.4,-4.4,TOP-0.3,-4.6); /* Bondowoso ghost NW */
        /* rice patchwork: Banyuwangi lowland + Jember plain */
        var padC7=[0xa8c256,0xd9c25a,0x9fd9f2,0x8fd14f];
        [[2.2,-0.4,4,4],[-7.4,-1.6,4,3]].forEach(function(rc,ri){
          for(var gx7=0;gx7<rc[2];gx7++)for(var gz7=0;gz7<rc[3];gz7++){
            var px8=rc[0]+gx7*1.35,pz8=rc[1]+gz7*1.25;
            if(anchors.some(function(q){return Math.hypot(px8-q[0],pz8-q[1])<2.0;}))continue;
            bx2(padC7[(gx7+gz7*2+ri)%4],1.18,0.06,1.08,px8,TOP+0.04,pz8);}});
        /* deep forest cones: Alas Purwo SE, Meru Betiri, Papuma headland */
        var forestC=[[7.9,6.6,2.6,2.0],[-4.4,4.0,2.6,1.7],[-8.9,3.4,1.7,1.5]];
        for(var fc=0;fc<(LOWFX?36:72);fc++){
          var cl=forestC[fc%3],fx9=cl[0]+(rnd()-0.5)*cl[2]*2,fz9=cl[1]+(rnd()-0.5)*cl[3]*2;
          if(anchors.some(function(q){return Math.hypot(fx9-q[0],fz9-q[1])<2.0;}))continue;
          var fh=0.7+rnd()*0.65;
          var fcone=new THREE.Mesh(new THREE.ConeGeometry(0.34+rnd()*0.22,fh,LOWFX?7:10),
            cm(fc%3?0x26532e:0x3c7a3a));
          fcone.position.set(fx9,TOP+fh/2-0.05,fz9);bg.add(fcone);}
        /* surf foam: Indian Ocean S coast + Java Sea N coast */
        var scoast=[[-11.5,5.6],[-8.6,5.9],[-5.5,6.3],[-2.5,6.6],[0.6,6.9],
          [3.4,6.5],[5.6,7.2],[7.6,8.6],[9.6,9.3]];
        for(var sci=0;sci<scoast.length-1;sci++){
          seg2(0xffffff,0.2,scoast[sci],scoast[sci+1],TOP-0.44);
          seg2(0xe9fbff,0.13,[scoast[sci][0],scoast[sci][1]+0.6],
            [scoast[sci+1][0],scoast[sci+1][1]+0.6],TOP-0.46);}
        seg2(0xffffff,0.18,[-7.5,-8.9],[3.5,-9.2],TOP-0.44);
        seg2(0xffffff,0.18,[3.5,-9.2],[9.2,-8.2],TOP-0.44);
        /* town speckle: Banyuwangi, Jember (label only), Situbondo */
        var blockC7=[0xfff3e0,0xffe0b2,0xf3e5cf,0xe8dcc4];
        [[6.1,1.1],[-6.8,-0.6],[2.4,-7.5]].forEach(function(tc,ti){
          for(var bi9=0;bi9<(LOWFX?12:24);bi9++){
            var bx10=tc[0]+(rnd()-0.5)*3.8,bz10=tc[1]+(rnd()-0.5)*2.4;
            if(anchors.some(function(q){return Math.hypot(bx10-q[0],bz10-q[1])<1.95;}))continue;
            var bh8=0.2+rnd()*rnd()*0.55;
            bx2(blockC7[bi9%4],0.42,bh8,0.38,bx10,TOP+bh8/2,bz10,
              Math.round(rnd()*2)*Math.PI/2);
            bx2(0xb5532f,0.47,0.07,0.43,bx10,TOP+bh8+0.035,bz10);}});
        /* roads: east coast, Banyuwangi-Jember, Jember-Papuma, Alas Purwo */
        function road(pts,c,w2){for(var i=0;i<pts.length-1;i++){
          seg2(c||0xe8d9b0,w2||0.32,pts[i],pts[i+1],TOP+0.05);
          seg2(0xffffff,0.06,pts[i],pts[i+1],TOP+0.08);}}
        road([[bal[0]-0.6,bal[1]+1.2],[7.6,-3.4],ket,[6.2,0.9],[5.0,2.2],dja]);
        road([dja,[2.4,4.4],[0.9,5.0]]);
        road([[6.0,0.6],[3.4,0.2],[0.6,0.1],[-3.2,-0.2],[-6.6,-0.6]]);
        road([[-6.8,-0.2],[-7.8,1.6],[pap[0]+0.7,pap[1]-0.9]]);
        road([[5.2,2.6],[6.6,4.6],[ala[0]-0.7,ala[1]-0.8]]);
        road([[2.4,-7.3],[4.6,-6.9],[bal[0]-1.2,bal[1]+0.6]]);
        /* pine cones on Ijen/Raung lower flanks, anchors clear */
        for(var cn6=0;cn6<(LOWFX?26:52);cn6++){
          var onI=cn6%2===0,cx10=(onI?ije[0]:rau[0])+(rnd()-0.5)*6.4,
              cz10=(onI?ije[1]:rau[1])+(rnd()-0.5)*4.2;
          if(anchors.some(function(q){return Math.hypot(cx10-q[0],cz10-q[1])<2.05;}))continue;
          if(cx10>3.4&&cz10<-3.8)continue; /* keep Baluran gold clear */
          var cone11=new THREE.Mesh(new THREE.ConeGeometry(0.3,0.9,LOWFX?6:8),
            cm(cn6%3?0x1f6b3a:0x2f8f4e));
          cone11.position.set(cx10,TOP+0.45,cz10);bg.add(cone11);}
      }
      if(id==="lombok"){/* city 18 island system, research 2026-12-24:
          round island + Sekotong tail SW, Rinjani dominating north,
          three flat Gilis NW, Senggigi strip W, Kuta-Mandalika bay +
          circuit S slightly W of centre, dry gold-green south hills,
          lush north, Lombok Strait W / Alas Strait E, no Bali/Sumbawa
          landmasses at full scale. */
        var P0=function(nm){var i=names.indexOf(nm);return i>=0?place[i]:[(minX+maxX)/2,(minZ+maxZ)/2];};
        var rin=P0("Gunung Rinjani"),sen=P0("Senggigi & Batu Bolong"),
            kut=P0("Kuta\u2013Mandalika"),mer=P0("Bukit Merese & Tanjung Aan");
        function bx2(c,w2,h2,d2,x,y,z,ry){var m=new THREE.Mesh(new THREE.BoxGeometry(w2,h2,d2),cm(c));
          m.position.set(x,y,z);m.rotation.y=ry||0;m.receiveShadow=true;bg.add(m);return m;}
        function seg2(c,w2,a,b,y){var dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
          return bx2(c,L,0.05,w2,(a[0]+b[0])/2,y,(a[1]+b[1])/2,-Math.atan2(dz,dx));}
        function blob2(c,rx,ry,rz,x,y,z){var m=new THREE.Mesh(
          new THREE.SphereGeometry(1,LOWFX?12:20,LOWFX?8:12,0,Math.PI*2,0,Math.PI/2),cm(c));
          m.scale.set(rx,ry,rz);m.position.set(x,y,z);m.receiveShadow=true;bg.add(m);return m;}
        var anchors=place.slice();
        /* ocean all round: deep S (Indian), straits W/E, sunset amber W */
        flatBox(120,90,0x1493b8,0,TOP-0.64,0);
        flatBox(120,14,0x0a5f86,0,TOP-0.6,17);
        flatBox(10,90,0x0e7fa8,-16,TOP-0.61,0);
        flatBox(10,90,0x0e7fa8,15.5,TOP-0.61,0);
        /* reef shallows halo under each Gili + NW coast shelf */
        [[-9.4,-6.5,2.15],[-6.6,-7.0,1.85],[-3.8,-6.8,1.95]].forEach(function(q){
          var rf=new THREE.Mesh(new THREE.CylinderGeometry(q[2],q[2]+0.25,0.07,LOWFX?24:40),cm(0x6fe3e8));
          rf.position.set(q[0],TOP-0.52,q[1]);rf.scale.z=0.82;rf.receiveShadow=true;bg.add(rf);});
        seg2(0x6fe3e8,1.5,[-4.9,-5.6],[-2.2,-6.2],TOP-0.53);
        /* Rinjani foothill apron + lush north, east hills drier */
        blob2(0x4f8f46,4.9,0.85,3.5,rin[0],TOP-0.38,rin[1]+0.3);
        blob2(0x5aa64d,3.6,0.65,2.6,rin[0]-3.4,TOP-0.34,rin[1]+1.2);
        blob2(0x6b9a5e,3.2,0.7,2.7,6.1,TOP-0.36,-3.4);
        blob2(0x7a9a58,2.9,0.6,2.9,6.7,TOP-0.34,0.4);
        blob2(0x8aa054,2.7,0.55,2.4,5.6,TOP-0.32,3.4);
        [[6.4,-1.8,1.15],[5.9,1.9,0.95],[4.7,4.1,0.8]].forEach(function(q,i){
          var eh=new THREE.Mesh(new THREE.ConeGeometry(q[2],1.15,LOWFX?9:14),
            cm(i%2?0x7a9a58:0x6b9a5e));
          eh.position.set(q[0],TOP+0.42,q[1]);bg.add(eh);}); /* east hills */
        blob2(0x5d9a52,2.6,0.5,2.0,-3.9,TOP-0.32,-3.6); /* NW hills above Senggigi */
        /* dry gold-green south headlands between horseshoe bays */
        [[-3.6,5.3],[-0.1,5.9],[3.6,5.5],[5.6,4.4]].forEach(function(q,i){
          blob2(i%2?0xa8b45e:0x97a854,1.55,0.42,1.05,q[0],TOP-0.24,q[1]);});
        /* Sekotong tail hills + tiny SW islets */
        blob2(0x6b9a5e,1.7,0.55,1.5,-5.1,TOP-0.3,6.3);
        blob2(0x7aa85e,1.35,0.48,1.25,-6.3,TOP-0.28,7.3);
        [[-8.7,8.7,0.55],[-7.3,9.5,0.42],[-9.6,7.6,0.36]].forEach(function(q){
          var isl=new THREE.Mesh(new THREE.CylinderGeometry(q[2],q[2]+0.18,0.32,20),cm(0xf6dc9f));
          isl.position.set(q[0],TOP-0.42,q[1]);bg.add(isl);
          blob2(0x5aa64d,q[2]*0.85,0.3,q[2]*0.85,q[0],TOP-0.3,q[1]);});
        /* central rice patchwork, anchors clear */
        var padC8=[0xa8c256,0xd9c25a,0x9fd9f2,0x8fd14f];
        [[-1.8,-0.6,4,3],[2.6,0.6,3,3]].forEach(function(rc,ri){
          for(var gx8=0;gx8<rc[2];gx8++)for(var gz8=0;gz8<rc[3];gz8++){
            var px9=rc[0]+gx8*1.35,pz9=rc[1]+gz8*1.25;
            if(anchors.some(function(q){return Math.hypot(px9-q[0],pz9-q[1])<2.0;}))continue;
            bx2(padC8[(gx8+gz8*2+ri)%4],1.18,0.06,1.08,px9,TOP+0.04,pz9);}});
        /* Mataram: small west-coast anchor only, south of Senggigi */
        var blockC8=[0xfff3e0,0xffe0b2,0xf3e5cf,0xe8dcc4];
        for(var bi10=0;bi10<(LOWFX?12:24);bi10++){
          var bx11=-4.5+(rnd()-0.5)*2.6,bz11=0.8+(rnd()-0.5)*2.2;
          if(anchors.some(function(q){return Math.hypot(bx11-q[0],bz11-q[1])<1.95;}))continue;
          var bh9=0.2+rnd()*rnd()*0.5;
          bx2(blockC8[bi10%4],0.4,bh9,0.36,bx11,TOP+bh9/2,bz11,
            Math.round(rnd()*2)*Math.PI/2);
          bx2(0xb5532f,0.45,0.07,0.41,bx11,TOP+bh9+0.035,bz11);}
        /* Bangsal Gili harbour jetty on NW coast */
        seg2(0xd9c9a8,0.3,[-4.7,-5.2],[-4.2,-6.1],TOP-0.3);
        bx2(0xffffff,0.5,0.22,0.34,-4.85,TOP+0.08,-5.0);
        /* surf foam: south horseshoe bays + west coast */
        var scoast8=[[-4.6,6.1],[-3.2,6.3],[-1.6,6.5],[0.2,6.7],[1.9,6.6],
          [3.8,6.3],[5.4,5.6],[6.6,4.6]];
        for(var sci8=0;sci8<scoast8.length-1;sci8++){
          seg2(0xffffff,0.2,scoast8[sci8],scoast8[sci8+1],TOP-0.44);
          seg2(0xe9fbff,0.13,[scoast8[sci8][0],scoast8[sci8][1]+0.6],
            [scoast8[sci8+1][0],scoast8[sci8+1][1]+0.6],TOP-0.46);}
        seg2(0xffffff,0.18,[-6.1,-3.6],[-6.3,-0.6],TOP-0.44);
        seg2(0xffffff,0.18,[-6.3,-0.6],[-6.0,2.6],TOP-0.44);
        seg2(0xffffff,0.18,[-3.4,-7.3],[1.5,-7.6],TOP-0.44);
        /* roads: west coast strip, Mataram-Rinjani, south coast, east */
        function road(pts,c,w2){for(var i=0;i<pts.length-1;i++){
          seg2(c||0xe8d9b0,w2||0.32,pts[i],pts[i+1],TOP+0.05);
          seg2(0xffffff,0.06,pts[i],pts[i+1],TOP+0.08);}}
        road([[-4.8,-4.9],sen,[-5.0,0.2],[-4.5,0.9],[-3.4,3.2],kut]);
        road([[-4.5,0.9],[-1.8,-0.8],[0.4,-2.6],[rin[0]-0.8,rin[1]+1.6]]);
        road([kut,mer,[4.2,4.9],[6.0,3.2]]);
        road([[-4.5,0.9],[-0.6,1.2],[3.4,1.0],[6.2,0.6]]);
        /* forest cones: Rinjani lower flanks + east hills, anchors clear */
        for(var cn7=0;cn7<(LOWFX?30:60);cn7++){
          var onR=cn7%3!==2,cx11=(onR?rin[0]:6.2)+(rnd()-0.5)*(onR?8.4:3.6),
              cz11=(onR?rin[1]+0.6:0.2)+(rnd()-0.5)*(onR?5.6:6.4);
          if(anchors.some(function(q){return Math.hypot(cx11-q[0],cz11-q[1])<2.1;}))continue;
          if(!onLand(cx11,cz11))continue;
          var fh8=0.7+rnd()*0.65;
          var cone12=new THREE.Mesh(new THREE.ConeGeometry(0.3,0.9,LOWFX?6:8),
            cm(cn7%3?0x1f6b3a:0x2f8f4e));
          cone12.position.set(cx11,TOP+fh8/2-0.05,cz11);bg.add(cone12);}
      }
      if(id==="makassar"){/* city 19 system, research 2026-12-24: SW Sulawesi
          portrait plate, north up, Makassar Strait down the whole WEST edge,
          Makassar bottom-left, Maros karst NE inland, compressed broken-scale
          road Parepare-Enrekang-Makale to Toraja highlands top inland.
          Sea never east, no full K-shaped Sulawesi. */
        var P0=function(nm){var i=names.indexOf(nm);return i>=0?place[i]:[(minX+maxX)/2,(minZ+maxZ)/2];};
        var los=P0("Pantai Losari"),ram=P0("Rammang-Rammang"),
            ban=P0("Bantimurung"),tor=P0("Tana Toraja \u2014 Ke'te Kesu");
        function bx2(c,w2,h2,d2,x,y,z,ry){var m=new THREE.Mesh(new THREE.BoxGeometry(w2,h2,d2),cm(c));
          m.position.set(x,y,z);m.rotation.y=ry||0;m.receiveShadow=true;bg.add(m);return m;}
        function seg2(c,w2,a,b,y){var dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
          return bx2(c,L,0.05,w2,(a[0]+b[0])/2,y,(a[1]+b[1])/2,-Math.atan2(dz,dx));}
        function blob2(c,rx,ry,rz,x,y,z){var m=new THREE.Mesh(
          new THREE.SphereGeometry(1,LOWFX?12:20,LOWFX?8:12,0,Math.PI*2,0,Math.PI/2),cm(c));
          m.scale.set(rx,ry,rz);m.position.set(x,y,z);m.receiveShadow=true;bg.add(m);return m;}
        var anchors=place.slice();
        /* Makassar Strait: deep teal west 30%, turquoise shallows at coast,
           Flores Sea hint curving under the southern tip */
        flatBox(16,90,0x0e7fa8,-14,TOP-0.62,0);
        flatBox(7,90,0x17b6c9,-8.2,TOP-0.58,0);
        flatBox(46,13,0x1493b8,-2,TOP-0.6,16.5);
        seg2(0xffffff,0.18,[-5.6,-9.5],[-5.9,-4.5],TOP-0.44); /* foam W coast */
        seg2(0xffffff,0.18,[-5.9,-4.5],[-6.0,1.5],TOP-0.44);
        seg2(0xffffff,0.18,[-6.0,1.5],[-5.7,6.5],TOP-0.44);
        seg2(0xffffff,0.18,[-5.7,6.5],[-4.2,9.8],TOP-0.44);
        /* tiny offshore islets + pinisi schooner off Makassar */
        [[-9.6,-1.5,0.5],[-10.3,6.8,0.42],[-8.9,-5.8,0.36]].forEach(function(q){
          var isl=new THREE.Mesh(new THREE.CylinderGeometry(q[2],q[2]+0.16,0.3,18),cm(0xf6dc9f));
          isl.position.set(q[0],TOP-0.42,q[1]);bg.add(isl);
          blob2(0x5aa64d,q[2]*0.85,0.28,q[2]*0.85,q[0],TOP-0.3,q[1]);});
        bx2(0x6b4a30,1.7,0.24,0.42,0,0,0).position.set(-8.6,TOP-0.3,0.6);
        [[-0.45,1.15],[0.35,0.9]].forEach(function(q){
          var sail=new THREE.Mesh(new THREE.ConeGeometry(0.5,q[1],4),cm(0xffffff));
          sail.scale.set(1,1,0.16);sail.position.set(-8.6+q[0]*0.8,TOP+0.25+q[1]/2,0.6-q[0]*0.45);
          sail.rotation.y=0.5;bg.add(sail);
          bx2(0x4c3a26,0.06,q[1]+0.25,0.06,-8.6+q[0]*0.8,TOP+0.2+q[1]/2,0.6-q[0]*0.45);});
        /* coastal urban plain bottom-left around the Makassar cluster */
        var blockC9=[0xfff3e0,0xffe0b2,0xf3e5cf,0xe8dcc4];
        for(var bi11=0;bi11<(LOWFX?18:36);bi11++){
          var bx12=-3.6+(rnd()-0.5)*5.4,bz12=5.4+(rnd()-0.5)*6.4;
          if(anchors.some(function(q){return Math.hypot(bx12-q[0],bz12-q[1])<2.0;}))continue;
          if(!onLand(bx12,bz12))continue;
          var bh10=0.22+rnd()*rnd()*0.75;
          bx2(blockC9[bi11%4],0.42,bh10,0.38,bx12,TOP+bh10/2,bz12,
            Math.round(rnd()*2)*Math.PI/2);
          bx2(0xb5532f,0.47,0.07,0.43,bx12,TOP+bh10+0.035,bz12);}
        /* Maros rice-paddy checkerboard around karst belt */
        var padC9=[0xa8c256,0x8fd14f,0x9fd9f2,0xd9c25a];
        for(var gx9=0;gx9<6;gx9++)for(var gz9=0;gz9<4;gz9++){
          var px10=-2.6+gx9*1.35,pz10=-2.9+gz9*1.25;
          if(anchors.some(function(q){return Math.hypot(px10-q[0],pz10-q[1])<2.05;}))continue;
          bx2(padC9[(gx9+gz9*2)%4],1.18,0.06,1.08,px10,TOP+0.04,pz10);}
        /* karst belt backdrop: grey-green humps behind Rammang/Bantimurung */
        [[-1.8,-3.1,1.5],[0.6,-3.5,1.8],[3.1,-2.9,1.6],[4.9,-1.4,1.4],
         [5.2,1.6,1.5],[-3.1,-1.9,1.2]].forEach(function(q,i){
          blob2(i%2?0x7d9a72:0x6b9a5e,q[2],0.75,q[2]*0.8,q[0],TOP-0.3,q[1]);});
        /* folded mountain spine rising north to Toraja plateau */
        [[-1.6,-5.6,2.2,0.8],[1.8,-5.9,2.5,0.95],[4.4,-5.2,2.1,0.85],
         [-0.6,-7.3,2.4,1.0],[3.9,-7.6,2.3,1.05],[0.9,-9.3,2.8,1.1],
         [4.6,-9.2,2.4,1.0]].forEach(function(q,i){
          blob2(i%2?0x4f8f46:0x3c7a3a,q[2],q[3],q[2]*0.82,q[0],TOP-0.32,q[1]);});
        /* Toraja terraced slopes under the tongkonan plateau */
        for(var tr9=0;tr9<4;tr9++)
          bx2([0x8fd14f,0xa8c256,0x9fd9f2,0x7fbf5a][tr9],
            4.6-tr9*0.55,0.09,0.5,tor[0]-0.4,TOP+0.05+tr9*0.05,tor[1]+2.15-tr9*0.12);
        /* broken-scale route: Makassar-Maros-Parepare-Enrekang-Makale-Toraja */
        function road9(pts){for(var i=0;i<pts.length-1;i++){
          seg2(0xe8d9b0,0.34,pts[i],pts[i+1],TOP+0.06);
          seg2(0xffffff,0.07,pts[i],pts[i+1],TOP+0.09);}}
        road9([[los[0]+1.3,los[1]-0.6],[-2.2,2.6],[ram[0]-0.9,ram[1]+1.15],
          [ban[0]-1.2,ban[1]+1.0]]);
        road9([[-3.4,2.2],[-4.7,-1.2],[-4.9,-4.4]]); /* west coast to Parepare */
        bx2(0xffffff,0.7,0.3,0.55,-4.9,TOP+0.15,-4.7); /* Parepare port hint */
        seg2(0xd9c9a8,0.3,[-5.1,-4.7],[-5.9,-4.9],TOP-0.3);
        road9([[-4.9,-4.4],[-3.2,-5.4],[-4.1,-6.4],[-2.3,-7.1],[-3.0,-8.1],
          [-1.1,-8.7],[tor[0]-1.6,tor[1]+0.9]]); /* Enrekang switchbacks */
        /* forest cones on spine + karst belt, anchors clear */
        for(var cn8=0;cn8<(LOWFX?26:52);cn8++){
          var cx12=-3.4+rnd()*8.6,cz12=-9.6+rnd()*7.4;
          if(anchors.some(function(q){return Math.hypot(cx12-q[0],cz12-q[1])<2.15;}))continue;
          if(!onLand(cx12,cz12))continue;
          var cone13=new THREE.Mesh(new THREE.ConeGeometry(0.3,0.9,LOWFX?6:8),
            cm(cn8%3?0x1f6b3a:0x2f8f4e));
          cone13.position.set(cx12,TOP+0.42,cz12);bg.add(cone13);}
        /* north arrow top-right of plate, clear of heroes */
        bx2(0x063b4d,0.14,0.1,1.15,6.3,TOP+0.08,-9.2);
        var nArrow=new THREE.Mesh(new THREE.ConeGeometry(0.34,0.75,4),cm(0xff5a3c));
        nArrow.rotation.x=-Math.PI/2;nArrow.rotation.y=Math.PI/4;
        nArrow.position.set(6.3,TOP+0.1,-10.05);bg.add(nArrow);
      }
      if(id==="manado"){/* city 20 system, research 2026-12-24: north-up
          portrait, Celebes Sea NW half, mainland SE half, diagonal
          Bunaken archipelago -> Manado Bay/city -> Tomohon highlands
          -> Lake Tondano. Klabat east edge backdrop. Dashed boat route
          + winding road are the connecting tissue. */
        var P0=function(nm){var i=names.indexOf(nm);return i>=0?place[i]:[(minX+maxX)/2,(minZ+maxZ)/2];};
        var bun=P0("Pulau Bunaken"),mtu=P0("Pulau Manado Tua"),sil=P0("Pulau Siladen"),
            man2=P0("Pulau Mantehage"),nai=P0("Pulau Nain"),cit=P0("Kota Manado & Boulevard"),
            kla=P0("Gunung Klabat"),lok=P0("Gunung Lokon"),mah=P0("Gunung Mahawu"),
            tom=P0("Kota Tomohon"),lin=P0("Danau Linow"),ton=P0("Danau Tondano");
        function bx2(c,w2,h2,d2,x,y,z,ry){var m=new THREE.Mesh(new THREE.BoxGeometry(w2,h2,d2),cm(c));
          m.position.set(x,y,z);m.rotation.y=ry||0;m.receiveShadow=true;bg.add(m);return m;}
        function seg2(c,w2,a,b,y){var dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
          return bx2(c,L,0.05,w2,(a[0]+b[0])/2,y,(a[1]+b[1])/2,-Math.atan2(dz,dx));}
        function blob2(c,rx,ry,rz,x,y,z){var m=new THREE.Mesh(
          new THREE.SphereGeometry(1,LOWFX?12:20,LOWFX?8:12,0,Math.PI*2,0,Math.PI/2),cm(c));
          m.scale.set(rx,ry,rz);m.position.set(x,y,z);m.receiveShadow=true;bg.add(m);return m;}
        var anchors=place.slice();
        /* Celebes Sea: deep NW, turquoise shallows hugging the bay curve */
        flatBox(110,44,0x0e7fa8,-12,TOP-0.64,-20);
        flatBox(44,110,0x0e7fa8,-20,TOP-0.64,2);
        seg2(0x17b6c9,5.5,[-8.5,6.5],[-3.4,0.6],TOP-0.58);
        seg2(0x17b6c9,5.0,[-3.4,0.6],[1.8,-3.2],TOP-0.58);
        seg2(0x17b6c9,4.6,[1.8,-3.2],[8.6,-4.6],TOP-0.58);
        seg2(0x6fe3e8,1.6,[-6.2,4.6],[-2.2,-0.4],TOP-0.52);
        seg2(0x6fe3e8,1.5,[-2.2,-0.4],[2.6,-3.9],TOP-0.52);
        seg2(0xffffff,0.18,[-5.4,3.4],[-1.6,-1.2],TOP-0.46); /* foam on bay curve */
        seg2(0xffffff,0.18,[-1.6,-1.2],[3.2,-4.5],TOP-0.46);
        seg2(0xffffff,0.16,[3.2,-4.5],[8.4,-5.4],TOP-0.46);
        /* reef halos under the five park islands only */
        [bun,mtu,sil,man2,nai].forEach(function(q,i){
          var rf=new THREE.Mesh(new THREE.CylinderGeometry(2.0-(i===2?0.45:0),
            2.25-(i===2?0.45:0),0.07,LOWFX?24:40),cm(0x6fe3e8));
          rf.position.set(q[0],TOP-0.52,q[1]);rf.scale.z=0.82;rf.receiveShadow=true;bg.add(rf);});
        /* dashed boat route: harbour -> Bunaken -> Siladen, faint branch north */
        function boatRoute(pts,c){for(var i=0;i<pts.length-1;i++){
          var a=pts[i],b=pts[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.floor(L/0.62);
          for(var d=0;d<n;d++){var t=(d+0.5)/n;
            seg2(c,0.14,[a[0]+(b[0]-a[0])*(t-0.16/n),a[1]+(b[1]-a[1])*(t-0.16/n)],
              [a[0]+(b[0]-a[0])*(t+0.16/n),a[1]+(b[1]-a[1])*(t+0.16/n)],TOP-0.44);}}}
        boatRoute([[cit[0]-0.9,cit[1]-1.1],[bun[0]+0.7,bun[1]+1.2],bun,sil],0xffffff);
        boatRoute([bun,mtu],0xbfe9ff);
        boatRoute([[bun[0]+0.4,bun[1]-0.8],man2,nai],0xbfe9ff);
        /* mainland relief: hills behind Manado, highland apron, Klabat foothills */
        blob2(0x5aa64d,2.4,0.38,1.7,-0.6,TOP-0.34,1.9);
        blob2(0x4f8f46,2.7,0.45,2.0,-1.4,TOP-0.36,4.6);
        blob2(0x5d9a52,2.3,0.4,1.8,1.6,TOP-0.34,4.4);
        blob2(0x3c7a3a,2.6,0.5,2.3,kla[0],TOP-0.38,kla[1]+0.4);
        blob2(0x4f8f46,2.1,0.42,1.9,5.6,TOP-0.34,4.6);
        blob2(0x5aa64d,2.4,0.4,2.0,6.2,TOP-0.32,7.6);
        blob2(0x66b552,2.1,0.36,1.9,-4.4,TOP-0.3,9.6);
        blob2(0x5d9a52,2.0,0.34,1.7,0.4,TOP-0.28,10.6);
        /* Lembean/Kaweng ridge east of Tondano, rice patchwork west shore */
        [[5.3,5.6],[5.6,8.2],[5.3,10.8]].forEach(function(q,i){
          blob2(i%2?0x4f8f46:0x5d9a52,1.15,0.42,1.5,q[0],TOP-0.3,q[1]);});
        var padC10=[0xa8c256,0x8fd14f,0x9fd9f2,0xd9c25a];
        for(var gx10=0;gx10<3;gx10++)for(var gz10=0;gz10<6;gz10++){
          var px11=-0.4+gx10*1.15,pz11=5.2+gz10*1.2;
          if(anchors.some(function(q){return Math.hypot(px11-q[0],pz11-q[1])<2.0;}))continue;
          bx2(padC10[(gx10+gz10*2)%4],1.02,0.06,1.05,px11,TOP+0.04,pz11);}
        /* Tomohon flower-bed bands + veg plots around the town anchor */
        for(var fb=0;fb<5;fb++)
          bx2([0xff4d6d,0xffc531,0xa78bfa,0xff8fab,0xff5a3c][fb],
            3.4-fb*0.3,0.07,0.36,tom[0]-0.3,TOP+0.05+fb*0.03,tom[1]+1.75+fb*0.4);
        /* coastal urban fabric around Manado, anchors clear, land only */
        var blockC10=[0xfff3e0,0xffe0b2,0xf3e5cf,0xe8dcc4];
        for(var bi12=0;bi12<(LOWFX?16:34);bi12++){
          var bx13=cit[0]+0.7+(rnd()-0.5)*5.2,bz13=cit[1]+0.4+(rnd()-0.5)*4.4;
          if(anchors.some(function(q){return Math.hypot(bx13-q[0],bz13-q[1])<2.0;}))continue;
          if(!onLand(bx13,bz13))continue;
          var bh11=0.22+rnd()*rnd()*0.8;
          bx2(blockC10[bi12%4],0.42,bh11,0.38,bx13,TOP+bh11/2,bz13,
            Math.round(rnd()*2)*Math.PI/2);
          bx2(0xb5532f,0.47,0.07,0.43,bx13,TOP+bh11+0.035,bz13);}
        /* Sam Ratulangi runway glyph NE of the city */
        bx2(0x4a4f55,2.6,0.05,0.4,4.3,TOP+0.03,-2.5,0.35);
        bx2(0xffffff,0.62,0.26,0.5,3.6,TOP+0.15,-1.95);
        /* winding road Manado -> Tinoor -> Tomohon -> Linow, branch to Tondano */
        function road10(pts){for(var i=0;i<pts.length-1;i++){
          seg2(0xe8d9b0,0.34,pts[i],pts[i+1],TOP+0.06);
          seg2(0xffffff,0.07,pts[i],pts[i+1],TOP+0.09);}}
        road10([[cit[0]+0.5,cit[1]+0.9],[-0.9,1.9],[-1.9,3.1],[tom[0]-0.7,tom[1]-1.3],
          [tom[0]+0.4,tom[1]+0.8],[lin[0]+0.5,lin[1]-0.9]]);
        road10([[tom[0]+0.8,tom[1]+0.2],[1.9,6.4],[ton[0]-0.6,ton[1]-1.7]]);
        road10([[cit[0]+1.2,cit[1]-0.3],[3.4,-1.6],[5.2,-0.2],[kla[0]-1.3,kla[1]+0.5]]);
        /* Tondano River: thin line from lake north end toward Manado */
        seg2(0x2fb9c9,0.2,[ton[0]-0.5,ton[1]-2.2],[1.7,3.6],TOP+0.05);
        seg2(0x2fb9c9,0.2,[1.7,3.6],[cit[0]+1.1,cit[1]+0.7],TOP+0.05);
        /* forest cones on highland apron + east hills, anchors clear */
        for(var cn9=0;cn9<(LOWFX?26:54);cn9++){
          var cx13=-5.6+rnd()*12.6,cz13=1.8+rnd()*9.4;
          if(anchors.some(function(q){return Math.hypot(cx13-q[0],cz13-q[1])<2.1;}))continue;
          if(!onLand(cx13,cz13))continue;
          var cone14=new THREE.Mesh(new THREE.ConeGeometry(0.3,0.9,LOWFX?6:8),
            cm(cn9%3?0x1f6b3a:0x2f8f4e));
          cone14.position.set(cx13,TOP+0.42,cz13);bg.add(cone14);}
        /* north arrow + off-board ghost arrows: Sangihe N, Bitung E, Soputan S */
        bx2(0x063b4d,0.14,0.1,1.15,7.9,TOP+0.08,-9.4);
        var nArrow2=new THREE.Mesh(new THREE.ConeGeometry(0.34,0.75,4),cm(0xff5a3c));
        nArrow2.rotation.x=-Math.PI/2;nArrow2.rotation.y=Math.PI/4;
        nArrow2.position.set(7.9,TOP+0.1,-10.25);bg.add(nArrow2);
        [[-2.9,-11.3,0],[8.9,0.8,-Math.PI/2],[-1.4,11.6,Math.PI]].forEach(function(q){
          var ga=new THREE.Mesh(new THREE.ConeGeometry(0.3,0.85,4),cm(0x9fc6cf));
          ga.rotation.x=-Math.PI/2;ga.rotation.z=q[2];
          ga.position.set(q[0],TOP-0.3,q[1]);bg.add(ga);});
      }
      if(id==="medan"){/* city 21 system, research 2026-12-24: NE Sumatra
          portrait, north up, NW-SE diagonal. Strait of Malacca across
          top/right with mangrove fringe + Belawan cranes, Medan on flat
          Deli plain just inland, plantation grid, land rising SW to
          Karo patchwork between grey Sinabung (W) and green steaming
          Sibayak (N), then Toba caldera diagonal with Samosir inside. */
        var P0=function(nm){var i=names.indexOf(nm);return i>=0?place[i]:[(minX+maxX)/2,(minZ+maxZ)/2];};
        var tob=P0("Danau Toba"),mai=P0("Istana Maimun"),bel=P0("Pelabuhan Belawan"),
            ber=P0("Berastagi & Pasar Buah"),sip=P0("Air Terjun Sipiso-piso"),
            par=P0("Parapat"),tuk=P0("Tuktuk Samosir"),tom=P0("Tomok & Rumah Bolon"),
            pus=P0("Pusuk Buhit & Pangururan"),sim=P0("Simanindo");
        var anchors=place.slice();
        function bx2(c,w2,h2,d2,x,y,z,ry){var m=new THREE.Mesh(new THREE.BoxGeometry(w2,h2,d2),cm(c));
          m.position.set(x,y,z);m.rotation.y=ry||0;m.receiveShadow=true;bg.add(m);return m;}
        function seg2(c,w2,a,b,y){var dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
          return bx2(c,L,0.05,w2,(a[0]+b[0])/2,y,(a[1]+b[1])/2,-Math.atan2(dz,dx));}
        function blob2(c,rx,ry,rz,x,y,z){var m=new THREE.Mesh(
          new THREE.SphereGeometry(1,LOWFX?12:20,LOWFX?8:12,0,Math.PI*2,0,Math.PI/2),cm(c));
          m.scale.set(rx,ry,rz);m.position.set(x,y,z);m.receiveShadow=true;bg.add(m);return m;}
        function disc2(c,r,x,y,z,sx,sz,ry){var m=new THREE.Mesh(
          new THREE.CylinderGeometry(r,r*1.04,0.09,LOWFX?24:40),cm(c));
          m.position.set(x,y,z);m.scale.set(sx||1,1,sz||1);m.rotation.y=ry||0;
          m.receiveShadow=true;bg.add(m);return m;}
        /* Strait of Malacca: teal sea NE corner, pale shallows, mangrove fringe */
        var sea=bx2(0x1493b8,26,0.06,9,4.5,TOP-0.58,-13.4);sea.rotation.y=0.32;
        var shal=bx2(0x6fd3e0,24,0.06,2.6,3.4,TOP-0.44,-10.6);shal.rotation.y=0.32;
        for(var mg=0;mg<(LOWFX?14:28);mg++){var mt=mg/27;
          blob2(mg%2?0x2f7d4e:0x3a9e57,0.55,0.3,0.42,-6.5+mt*15.5,
            TOP-0.18,-10.9+Math.sin(mt*9)*0.35+mt*1.6);}
        /* Deli plain plantation grid: pale yellow-green oil-palm blocks E/NE */
        for(var pl=0;pl<(LOWFX?16:34);pl++){
          var px3=2.6+rnd()*6.4,pz3=-6.4+rnd()*7.6;
          if(anchors.some(function(q){return Math.hypot(px3-q[0],pz3-q[1])<2.0;}))continue;
          bx2(pl%3?0xd8e86f:0xb9e36a,1.15,0.05,0.85,px3,TOP+0.02,pz3,(pl%2)*0.12);}
        /* Deli + Babura rivers through Medan to Belawan, muddy green */
        seg2(0x7fb069,0.34,[mai[0]-2.6,mai[1]+1.8],[mai[0]-0.4,mai[1]+0.4],TOP+0.04);
        seg2(0x7fb069,0.34,[mai[0]-0.4,mai[1]+0.4],[bel[0]-0.5,bel[1]+1.2],TOP+0.04);
        seg2(0x8fbf6f,0.26,[mai[0]+2.8,mai[1]+1.6],[mai[0]+1.2,mai[1]-0.2],TOP+0.04);
        /* Medan low dense city carpet (2-6 storeys, no skyscrapers) */
        var blockC=[0xfff3e0,0xffe0b2,0xf3e5cf,0xe8dcc4,0xf6cfa5];
        for(var bi=0;bi<(LOWFX?22:46);bi++){
          var bx3=0.6+(rnd()-0.5)*8.6,bz3=-8.1+(rnd()-0.5)*3.4;
          if(anchors.some(function(q){return Math.hypot(bx3-q[0],bz3-q[1])<1.85;}))continue;
          var bh=0.35+rnd()*0.85;
          bx2(blockC[bi%5],0.42+rnd()*0.3,bh,0.4+rnd()*0.3,bx3,TOP+bh/2,bz3,rnd()*0.6);
          bx2(0xb5532f,0.5,0.07,0.48,bx3,TOP+bh+0.03,bz3,rnd()*0.6);}
        disc2(0x8fd46a,0.85,-0.2,TOP+0.03,-6.6,1.25,0.8,0); /* Lapangan Merdeka green */
        /* Barisan foothills rising SW + Karo plateau shelf + farm patchwork */
        blob2(0x4f8f46,4.6,0.85,3.0,-5.6,TOP-0.34,-3.4);
        blob2(0x5aa64d,4.2,0.75,2.8,-4.4,TOP-0.32,0.6);
        blob2(0x66b552,3.4,0.6,2.4,-1.6,TOP-0.3,2.2);
        var patchC=[0x8ccf52,0xa8d86a,0xe6d98a,0x7fbf5a,0xf2b84b,0x69a84f];
        for(var pa=0;pa<(LOWFX?18:38);pa++){
          var qx=-7.6+rnd()*8.6,qz=-2.6+rnd()*5.4;
          if(anchors.some(function(q){return Math.hypot(qx-q[0],qz-q[1])<1.95;}))continue;
          bx2(patchC[pa%6],0.95,0.06,0.7,qx,TOP+0.05,qz,(pa%3)*0.22);}
        /* Lake Toba: deep-blue NW-SE diagonal caldera water + Samosir dome */
        var lake=disc2(0x1177b8,2.55,tob[0],TOP+0.02,tob[1],1.95,0.92,-0.62);
        var lake2=disc2(0x1d9fd1,2.3,tob[0],TOP+0.05,tob[1],1.85,0.84,-0.62);
        var sam=disc2(0x7cc96a,1.55,tob[0]-0.5,TOP+0.16,tob[1]+0.25,1.75,0.78,-0.62);
        blob2(0x5da854,2.2,0.55,1.15,tob[0]-0.7,TOP+0.1,tob[1]+0.1);
        disc2(0x2fb9c9,0.34,tob[0]-1.1,TOP+0.34,tob[1]-0.15,1.3,0.8,-0.5); /* Lake Sidihoni */
        /* caldera rim: steep pine east wall, gentler west rim */
        for(var rm=0;rm<9;rm++){var rt=rm/8;
          blob2(rm%2?0x3f8f46:0x4f9e4a,1.15,0.62+rt*0.2,0.95,
            -1.6+rt*8.6,TOP-0.22,3.1+rt*5.4);}
        for(var rw2=0;rw2<7;rw2++){var wt=rw2/6;
          blob2(rw2%2?0x5aa64d:0x66b552,1.25,0.45,1.0,
            -5.4+wt*4.6,TOP-0.26,5.2+wt*6.2);}
        /* roads: Medan-Berastagi climb, Berastagi-Tongging-Parapat rim,
           Medan-Pematangsiantar-Parapat, Samosir ring, Pangururan bridge */
        function roadM(pts){for(var i2=0;i2<pts.length-1;i2++){
          seg2(0xe8d9b0,0.34,pts[i2],pts[i2+1],TOP+0.07);
          seg2(0xffffff,0.06,pts[i2],pts[i2+1],TOP+0.1);}}
        roadM([[mai[0]-1.2,mai[1]+0.8],[-2.2,-5.2],[-3.9,-3.1],[ber[0]+0.6,ber[1]+0.5]]);
        roadM([[ber[0]+0.8,ber[1]+0.7],[-1.8,1.6],[sip[0]+0.9,sip[1]-0.4],
          [1.8,3.4],[5.6,4.6],[par[0]-0.6,par[1]-0.8]]);
        roadM([[mai[0]+2.2,mai[1]+1.0],[6.4,-4.4],[7.6,-0.6],[7.9,3.4],[par[0]+0.4,par[1]-0.7]]);
        roadM([[sim[0]+0.5,sim[1]+0.4],[2.2,4.6],[tuk[0]-0.5,tuk[1]-0.4],
          [tom[0]-0.4,tom[1]+0.3],[1.6,9.6],[pus[0]+1.7,pus[1]+0.2]]);
        seg2(0xd9d2c0,0.42,[pus[0]+0.9,pus[1]-0.2],[pus[0]+2.3,pus[1]-0.5],TOP+0.12);
        /* ferry dashes Parapat/Ajibata -> Tuktuk/Tomok */
        for(var fd=0;fd<5;fd++){var ft2=fd/4;
          bx2(0xffffff,0.42,0.05,0.13,
            par[0]-0.7+(tuk[0]-par[0]+0.9)*ft2,TOP+0.12,
            par[1]+(tuk[1]-par[1])*ft2,-0.15);}
        /* pine cones on rim + Sibayak foothills, palms on plain, anchors clear */
        for(var cn=0;cn<(LOWFX?26:54);cn++){
          var cx3=-8.4+rnd()*17.5,cz3=-6.8+rnd()*18.2;
          if(cz3<-4.4&&cx3>-2.5)continue; /* no pines on plain/city/sea */
          if(Math.pow((cx3-1.6)/4.9,2)+Math.pow((cz3-7.1)/3.6,2)<1.05)continue;
          if(anchors.some(function(q){return Math.hypot(cx3-q[0],cz3-q[1])<2.05;}))continue;
          if(!onLand(cx3,cz3))continue;
          var cone=new THREE.Mesh(new THREE.ConeGeometry(0.3,0.9,LOWFX?6:8),
            cm(cn%3?0x1f6b3a:0x2f8f4e));
          cone.position.set(cx3,TOP+0.42,cz3);bg.add(cone);}
        for(var pm=0;pm<(LOWFX?12:26);pm++){
          var px4=1.2+rnd()*7.6,pz4=-6.6+rnd()*8.4;
          if(anchors.some(function(q){return Math.hypot(px4-q[0],pz4-q[1])<1.9;}))continue;
          var trunk=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.07,0.85,6),cm(0x8a5a34));
          trunk.position.set(px4,TOP+0.42,pz4);bg.add(trunk);
          var crown=new THREE.Mesh(new THREE.ConeGeometry(0.42,0.5,7),cm(0x27ad6c));
          crown.position.set(px4,TOP+1.0,pz4);crown.scale.z=0.7;bg.add(crown);}
        /* north arrow + ghost arrows: Aceh NW, Riau SE, Indian Ocean SW */
        bx2(0x063b4d,0.14,0.1,1.15,9.3,TOP+0.08,-11.6);
        var nArrow=new THREE.Mesh(new THREE.ConeGeometry(0.34,0.75,4),cm(0xff5a3c));
        nArrow.rotation.x=-Math.PI/2;nArrow.rotation.y=Math.PI/4;
        nArrow.position.set(9.3,TOP+0.1,-12.45);bg.add(nArrow);
        [[-9.6,-8.6,0.7],[9.8,6.4,-Math.PI/2],[-8.8,11.8,2.4]].forEach(function(q){
          var ga=new THREE.Mesh(new THREE.ConeGeometry(0.3,0.85,4),cm(0x9fc6cf));
          ga.rotation.x=-Math.PI/2;ga.rotation.z=q[2];
          ga.position.set(q[0],TOP-0.3,q[1]);bg.add(ga);});
      }

      if(id==="padang"){/* city 22 system, research 2026-12-24: west
          Sumatra portrait, north up. Indian Ocean west, coastline and
          Barisan spine NW-SE diagonal, thin coastal plain with Padang,
          abrupt green wall then highland plateau (Bukittinggi, lakes,
          Harau), Mentawai chain offshore parallel to coast. */
        var P0=function(nm){var i=names.indexOf(nm);return i>=0?place[i]:[(minX+maxX)/2,(minZ+maxZ)/2];};
        var jam=P0("Jam Gadang Bukittinggi"),mos=P0("Masjid Raya Sumatera Barat"),
            har=P0("Lembah Harau"),man=P0("Danau Maninjau & Kelok 44"),
            sin=P0("Danau Singkarak"),sib=P0("Pulau Siberut"),
            sip=P0("Pulau Sipora"),pag=P0("Istana Pagaruyung");
        var anchors=place.slice();
        function bx2(c,w2,h2,d2,x,y,z,ry){var m=new THREE.Mesh(new THREE.BoxGeometry(w2,h2,d2),cm(c));
          m.position.set(x,y,z);m.rotation.y=ry||0;m.receiveShadow=true;bg.add(m);return m;}
        function seg2(c,w2,a,b,y){var dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
          return bx2(c,L,0.05,w2,(a[0]+b[0])/2,y,(a[1]+b[1])/2,-Math.atan2(dz,dx));}
        function blob2(c,rx,ry,rz,x,y,z){var m=new THREE.Mesh(
          new THREE.SphereGeometry(1,LOWFX?12:20,LOWFX?8:12,0,Math.PI*2,0,Math.PI/2),cm(c));
          m.scale.set(rx,ry,rz);m.position.set(x,y,z);m.receiveShadow=true;bg.add(m);return m;}
        function disc2(c,r,x,y,z,sx,sz,ry){var m=new THREE.Mesh(
          new THREE.CylinderGeometry(r,r*1.04,0.09,LOWFX?24:40),cm(c));
          m.position.set(x,y,z);m.scale.set(sx||1,1,sz||1);m.rotation.y=ry||0;
          m.receiveShadow=true;bg.add(m);return m;}
        /* Indian Ocean: deep teal slab west, diagonal edge, pale shallows */
        var sea=bx2(0x0f7fa8,13,0.06,30,-7.6,TOP-0.58,0);sea.rotation.y=0.27;
        var shal=bx2(0x6fd3e0,3.2,0.06,29,-2.9,TOP-0.44,0);shal.rotation.y=0.27;
        /* beach strip along diagonal coast */
        var beach=bx2(0xf6dc9f,1.0,0.07,28.5,-1.35,TOP-0.2,0);beach.rotation.y=0.27;
        /* Mentawai reef halos + surf arcs west of each island */
        anchors.slice(6,10).forEach(function(q){
          disc2(0x6fd3e0,2.05,q[0],TOP-0.42,q[1],1.05,1.25,0.35);
          disc2(0xf6dc9f,1.72,q[0],TOP-0.3,q[1],1.0,1.2,0.35);});
        /* thin pale coastal plain + Padang low city carpet, gonjong roofs */
        var plain=bx2(0xe9e0b8,3.4,0.06,26,0.7,TOP+0.01,1.5);plain.rotation.y=0.2;
        var blockC=[0xfff3e0,0xffe0b2,0xf3e5cf,0xe8dcc4,0xf6cfa5];
        for(var bi=0;bi<(LOWFX?20:42);bi++){
          var bx3=0.7+(rnd()-0.5)*4.6,bz3=5.4+(rnd()-0.5)*5.2;
          if(anchors.some(function(q){return Math.hypot(bx3-q[0],bz3-q[1])<1.9;}))continue;
          if(bx3<0.27*bz3-1.15)continue; /* keep off the sea */
          var bh=0.32+rnd()*0.75;
          bx2(blockC[bi%5],0.42+rnd()*0.3,bh,0.4+rnd()*0.3,bx3,TOP+bh/2,bz3,rnd()*0.6);
          var grf=new THREE.Mesh(new THREE.ConeGeometry(0.34,0.3,4),cm(0x7c2d12));
          grf.rotation.y=Math.PI/4;grf.scale.set(1.35,1,0.8);
          grf.position.set(bx3,TOP+bh+0.14,bz3);bg.add(grf);}
        /* Batang Arau river mouth + Teluk Bayur port cranes south */
        seg2(0x7fb069,0.32,[mos[0]+2.2,mos[1]+2.6],[mos[0]-0.7,mos[1]+1.5],TOP+0.05);
        [[1.9,9.6],[2.7,10.4]].forEach(function(q){
          bx2(0x5a5f66,0.14,1.15,0.14,q[0],TOP+0.55,q[1]);
          bx2(0xff5a3c,1.15,0.12,0.12,q[0]-0.4,TOP+1.12,q[1],0.3);});
        /* Barisan wall: abrupt green ridge blobs NW-SE, plateau shelf east */
        for(var rd=0;rd<9;rd++){var rt=rd/8;
          blob2(rd%2?0x3f8f46:0x4f9e4a,2.3,0.95,1.9,
            -1.7+rt*5.2,TOP-0.3,-10.5+rt*19.5);}
        blob2(0x66b552,5.2,0.62,4.6,4.6,TOP-0.34,-6.4);
        blob2(0x5aa64d,4.6,0.55,4.2,5.2,TOP-0.32,0.6);
        blob2(0x71bf5c,4.2,0.48,3.8,5.6,TOP-0.3,7.2);
        /* highland rice patchwork on plateau, anchors clear */
        var patchC=[0x8ccf52,0xa8d86a,0xe6d98a,0x7fbf5a,0xb9e36a];
        for(var pa=0;pa<(LOWFX?18:38);pa++){
          var qx=0.2+rnd()*8.6,qz=-11+rnd()*20;
          if(anchors.some(function(q){return Math.hypot(qx-q[0],qz-q[1])<2.0;}))continue;
          if(qz>3.2&&qx<3.4)continue;
          bx2(patchC[pa%5],0.95,0.06,0.7,qx,TOP+0.05,qz,(pa%3)*0.24);}
        /* lakes at terrain scale under heroes: Maninjau bowl, Singkarak ribbon */
        disc2(0x1177b8,2.0,man[0],TOP+0.02,man[1],1.25,0.78,-0.55);
        disc2(0x0f6fb8,2.35,sin[0],TOP+0.02,sin[1],1.3,0.55,-0.62);
        /* roads: Padang-Anai-Padang Panjang-Bukittinggi-Harau spine,
           Kelok 44 branch, Singkarak east shore, Pagaruyung */
        function roadP(pts){for(var i2=0;i2<pts.length-1;i2++){
          seg2(0xe8d9b0,0.34,pts[i2],pts[i2+1],TOP+0.07);
          seg2(0xffffff,0.06,pts[i2],pts[i2+1],TOP+0.1);}}
        roadP([[mos[0]+0.9,mos[1]-0.6],[1.9,2.2],[2.5,-0.6],[2.2,-3.4],
          [jam[0]+0.7,jam[1]+1.1],[4.1,-8.3],[har[0]-0.8,har[1]+0.7]]);
        /* Anai valley roadside waterfall notch */
        bx2(0xeaf7ff,0.3,0.85,0.12,2.15,TOP+0.42,0.75,0.4);
        roadP([[jam[0]-0.8,jam[1]+0.5],[-0.5,-6.9],[man[0]+1.15,man[1]+0.45]]);
        roadP([[2.5,-0.6],[sin[0]+1.35,sin[1]+0.9],[pag[0]-0.8,pag[1]+0.75]]);
        roadP([[mos[0]+0.7,mos[1]+0.9],[1.7,8.6],[2.5,11.4]]);
        /* dashed ferry arcs Padang -> Siberut / Sipora (compressed sea) */
        [[sib,7],[sip,6]].forEach(function(fr){
          for(var fd=0;fd<fr[1];fd++){var ft=fd/(fr[1]-1);
            var fx2=mos[0]-1.1+(fr[0][0]+1.7-mos[0]+1.1)*ft,
                fz2=mos[1]+0.7+(fr[0][1]-mos[1]-0.7)*ft+Math.sin(ft*Math.PI)*-0.55;
            bx2(0xffffff,0.44,0.05,0.13,fx2,TOP-0.28,fz2,-0.5);}});
        /* rainforest cones on Barisan + Mentawai, palms on coast */
        for(var cn=0;cn<(LOWFX?26:54);cn++){
          var cx3=-9.4+rnd()*19,cz3=-12+rnd()*24;
          if(anchors.some(function(q){return Math.hypot(cx3-q[0],cz3-q[1])<2.05;}))continue;
          if(!onLand(cx3,cz3))continue;
          if(cz3>3.2&&cx3>-0.5&&cx3<3.4)continue;
          var cone=new THREE.Mesh(new THREE.ConeGeometry(0.3,0.9,LOWFX?6:8),
            cm(cn%3?0x1f6b3a:0x2f8f4e));
          cone.position.set(cx3,TOP+0.42,cz3);bg.add(cone);}
        for(var pm=0;pm<(LOWFX?10:22);pm++){
          var pz4=-9+rnd()*20,px4=0.27*pz4-0.75+rnd()*0.8;
          if(anchors.some(function(q){return Math.hypot(px4-q[0],pz4-q[1])<1.9;}))continue;
          var trunk=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.07,0.85,6),cm(0x8a5a34));
          trunk.position.set(px4,TOP+0.42,pz4);bg.add(trunk);
          var crown=new THREE.Mesh(new THREE.ConeGeometry(0.42,0.5,7),cm(0x27ad6c));
          crown.position.set(px4,TOP+1.0,pz4);crown.scale.z=0.7;bg.add(crown);}
        /* north arrow + ghost arrows: Medan NW, Bengkulu SE, ocean SW */
        bx2(0x063b4d,0.14,0.1,1.15,9.3,TOP+0.08,-11.6);
        var nArrow=new THREE.Mesh(new THREE.ConeGeometry(0.34,0.75,4),cm(0xff5a3c));
        nArrow.rotation.x=-Math.PI/2;nArrow.rotation.y=Math.PI/4;
        nArrow.position.set(9.3,TOP+0.1,-12.45);bg.add(nArrow);
        [[-5.6,-11.8,0.5],[9.8,8.6,-Math.PI/2],[-9.4,11.6,2.4]].forEach(function(q){
          var ga=new THREE.Mesh(new THREE.ConeGeometry(0.3,0.85,4),cm(0x9fc6cf));
          ga.rotation.x=-Math.PI/2;ga.rotation.z=q[2];
          ga.position.set(q[0],TOP-0.3,q[1]);bg.add(ga);});
      }

      if(id==="bajo"){/* city 24 system, research 2026-12-24: north up,
          landscape sea-slab. Komodo fills the west, Padar + Pink
          Beach centre, Rinca south close to Flores, gateway islets
          between, Labuan Bajo harbour east on the West Flores slice.
          Dry gold savanna vs deep-blue channels + turquoise reefs;
          dashed cream boat route harbour->Kelor->Kalong->Padar->
          Pink->Komodo->Taka/Manta->Siaba/Sebayur->Kanawa->harbour. */
        var P0=function(nm){var i=names.indexOf(nm);return i>=0?place[i]:[(minX+maxX)/2,(minZ+maxZ)/2];};
        var pad2=P0("Pulau Padar"),kom=P0("Pulau Komodo"),
            pnk=P0("Pink Beach"),rin=P0("Pulau Rinca"),
            har=P0("Pelabuhan Labuan Bajo"),war=P0("Puncak Waringin"),
            kel=P0("Pulau Kelor"),kan=P0("Pulau Kanawa"),
            tak=P0("Taka Makassar & Manta Point"),kal=P0("Pulau Kalong"),
            sia=P0("Pulau Siaba"),seb=P0("Pulau Sebayur"),
            gil=P0("Gili Lawa");
        var anchors=place.slice();
        function bx2(c,w2,h2,d2,x,y,z,ry){var m=new THREE.Mesh(new THREE.BoxGeometry(w2,h2,d2),cm(c));
          m.position.set(x,y,z);m.rotation.y=ry||0;m.receiveShadow=true;bg.add(m);return m;}
        function seg2(c,w2,a,b,y){var dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
          return bx2(c,L,0.05,w2,(a[0]+b[0])/2,y,(a[1]+b[1])/2,-Math.atan2(dz,dx));}
        function blob2(c,rx,ry,rz,x,y,z){var m=new THREE.Mesh(
          new THREE.SphereGeometry(1,LOWFX?12:20,LOWFX?8:12,0,Math.PI*2,0,Math.PI/2),cm(c));
          m.scale.set(rx,ry,rz);m.position.set(x,y,z);m.receiveShadow=true;bg.add(m);return m;}
        function disc2(c,r,x,y,z,sx,sz,ry){var m=new THREE.Mesh(
          new THREE.CylinderGeometry(r,r*1.04,0.09,LOWFX?24:40),cm(c));
          m.position.set(x,y,z);m.scale.set(sx||1,1,sz||1);m.rotation.y=ry||0;
          m.receiveShadow=true;bg.add(m);return m;}
        /* sea slab: deep channel blue, mid-sea sheet, dark straits */
        bx2(0x0b5e7a,31,0.06,20,0,TOP-0.56,0);
        bx2(0x12809c,28.5,0.06,17.5,-0.4,TOP-0.5,-0.2);
        var strait1=bx2(0x0a4e6e,7.5,0.05,2.0,-5.2,TOP-0.44,3.1);
        strait1.rotation.y=0.5; /* Komodo-Padar channel */
        var strait2=bx2(0x0a4e6e,6.5,0.05,1.9,5.6,TOP-0.44,2.6);
        strait2.rotation.y=-0.65; /* Rinca-Flores channel */
        bx2(0x0a4e6e,24,0.05,2.6,-1,TOP-0.45,7.6); /* Indian Ocean south */
        /* turquoise reef halos + foam rims around the islets */
        [kan,sia,seb,kel,gil,tak,pnk].forEach(function(q){
          disc2(0xffffff,2.15,q[0],TOP-0.42,q[1],1.12,0.88);
          disc2(0x2ec4b6,1.95,q[0],TOP-0.38,q[1],1.12,0.88);});
        disc2(0x9fe8d8,2.5,kal[0],TOP-0.4,kal[1],1.1,0.85);
        /* savanna gold carpets: Komodo spine, Rinca bowls, Padar */
        disc2(0xd9b45b,3.1,kom[0],TOP+0.02,kom[1],0.78,1.45);
        disc2(0xc9a84a,2.5,kom[0]+0.3,TOP+0.05,kom[1]-2.4,0.8,1.1);
        disc2(0xe0c068,3.2,rin[0],TOP+0.02,rin[1],1.25,0.82);
        disc2(0xd9b45b,2.2,pad2[0],TOP+0.02,pad2[1],1.1,0.9);
        disc2(0xc9a84a,1.7,gil[0],TOP+0.02,gil[1],1.15,0.85);
        /* olive scrub + monsoon valley blobs, clear of the heroes */
        [[-10.3,-3.4],[-8.1,3.6],[-10.6,1.8],[2.9,5.3],[-0.6,5.4],
         [3.6,3.6],[-5.0,4.7],[-2.2,2.2]].forEach(function(q,i){
          if(anchors.some(function(a2){return Math.hypot(q[0]-a2[0],q[1]-a2[1])<2.2;}))return;
          blob2(i%2?0x6b7f3e:0x3f6b35,1.15,0.42,0.9,q[0],TOP-0.34,q[1]);});
        /* Flores slice: greener hill wall rising east, harbour hills */
        for(var fh=0;fh<7;fh++)
          blob2(fh%2?0x4e7a3a:0x5d8a44,2.3,0.95,2.0,
            11.9+(fh%2)*0.9,TOP-0.4,-6+fh*2.0);
        blob2(0x4e7a3a,2.0,0.8,1.8,war[0]+1.2,TOP-0.38,war[1]+2.2);
        blob2(0x66b552,1.8,0.62,1.6,har[0]+1.6,TOP-0.36,har[1]-2.6);
        /* harbour crescent water bite + promenade pale ribbon */
        disc2(0x2ec4b6,1.9,har[0]-1.7,TOP-0.36,har[1],0.85,1.25);
        var prom=bx2(0xe9e4d8,0.7,0.06,4.6,har[0]-0.9,TOP+0.04,har[1]);
        prom.rotation.y=0.12;
        /* dashed cream boat route, on the water, never over islands */
        var route=[[har[0]-1.6,har[1]+0.4],[kel[0]+0.6,kel[1]+1.5],
          [kal[0]+0.4,kal[1]+1.7],[rin[0]+2.2,rin[1]-0.6],
          [pad2[0]+1.8,pad2[1]+1.2],[pnk[0]+0.7,pnk[1]+1.5],
          [kom[0]+2.5,kom[1]+0.5],[tak[0]+0.4,tak[1]+1.6],
          [sia[0]+0.3,sia[1]+1.7],[seb[0]-0.4,seb[1]+1.6],
          [kan[0]-0.5,kan[1]+1.6],[har[0]-2.0,har[1]-0.9]];
        for(var rs=0;rs<route.length;rs++){
          var ra3=route[rs],rb3=route[(rs+1)%route.length],
              rdx=rb3[0]-ra3[0],rdz=rb3[1]-ra3[1],
              rL=Math.hypot(rdx,rdz),rsteps=Math.max(2,Math.floor(rL/0.85));
          for(var rd2=0;rd2<rsteps;rd2++){if(rd2%2)continue;
            var rt2=(rd2+0.5)/rsteps,
                rx2=ra3[0]+rdx*rt2,rz2=ra3[1]+rdz*rt2;
            if(anchors.some(function(a2){return Math.hypot(rx2-a2[0],rz2-a2[1])<1.95;}))continue;
            var dash=bx2(0xfff6dd,0.52,0.05,0.15,rx2,TOP-0.3,rz2);
            dash.rotation.y=-Math.atan2(rdz,rdx);}}
        /* hero phinisi under cream sails on the crossing */
        var phx=-4.9,phz=-0.9;
        var hull2=bx2(0x7a4a26,1.9,0.3,0.55,phx,TOP-0.18,phz,0.5);
        bx2(0xf3e5cf,0.7,0.3,0.45,phx-0.25,TOP+0.08,phz+0.12,0.5);
        [[0.35,1.55],[-0.55,1.2]].forEach(function(q){
          var mast=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.05,q[1],6),
            cm(0x5c3a1e));
          mast.position.set(phx+q[0]*0.88,TOP+0.1+q[1]/2,phz-q[0]*0.48);
          bg.add(mast);
          var sail=new THREE.Mesh(new THREE.ConeGeometry(0.52,q[1]*0.82,10),
            cm(0xfff6dd));
          sail.scale.z=0.1;sail.rotation.y=0.5;sail.rotation.z=0.14;
          sail.position.set(phx+q[0]*0.88-0.2,TOP+0.25+q[1]*0.45,
            phz-q[0]*0.48+0.1);bg.add(sail);});
        var wake=bx2(0xffffff,1.7,0.04,0.5,phx-1.35,TOP-0.32,phz+0.72,0.5);
        /* lontar skyline on the savanna ridges, singly scattered */
        for(var lt=0;lt<(LOWFX?14:30);lt++){
          var lx2,lz2,zone=lt%3;
          if(zone===0){lx2=kom[0]-1.4+rnd()*2.8;lz2=kom[1]-3.6+rnd()*7.2;}
          else if(zone===1){lx2=rin[0]-2.6+rnd()*5.2;lz2=rin[1]-1.2+rnd()*2.6;}
          else{lx2=pad2[0]-1.7+rnd()*3.4;lz2=pad2[1]-1.3+rnd()*2.6;}
          if(anchors.some(function(a2){return Math.hypot(lx2-a2[0],lz2-a2[1])<2.05;}))continue;
          if(!onLand(lx2,lz2))continue;
          var trunk=new THREE.Mesh(new THREE.CylinderGeometry(0.045,0.07,0.95,6),
            cm(0x7d7062));
          trunk.position.set(lx2,TOP+0.47,lz2);bg.add(trunk);
          var crown=new THREE.Mesh(new THREE.ConeGeometry(0.46,0.55,8),
            cm(lt%2?0x3f7d5a:0x4c8a5e));
          crown.scale.z=0.55;crown.position.set(lx2,TOP+1.12,lz2);
          bg.add(crown);}
        /* mangrove fringe: Kalong ring + Loh Buaya inlet */
        for(var mg2=0;mg2<(LOWFX?10:20);mg2++){
          var ma2=mg2/20*Math.PI*2,
              mx2=kal[0]+Math.cos(ma2)*1.85,mz2=kal[1]+Math.sin(ma2)*1.45;
          if(anchors.some(function(a2){return Math.hypot(mx2-a2[0],mz2-a2[1])<1.9;}))continue;
          blob2(0x1f5c3a,0.55,0.34,0.5,mx2,TOP-0.3,mz2);}
        [[3.9,2.9],[4.5,3.6],[3.3,3.3]].forEach(function(q){
          blob2(0x2a6b42,0.7,0.4,0.6,q[0],TOP-0.32,q[1]);});
        /* north arrow + ghost arrows: Sumbawa W, Flores E, ocean S */
        bx2(0x063b4d,0.14,0.1,1.15,-12.3,TOP-0.28,-6.6);
        var nArrow=new THREE.Mesh(new THREE.ConeGeometry(0.34,0.75,4),cm(0xff5a3c));
        nArrow.rotation.x=-Math.PI/2;nArrow.rotation.y=Math.PI/4;
        nArrow.position.set(-12.3,TOP-0.26,-7.45);bg.add(nArrow);
        [[-12.8,0.5,-Math.PI/2],[13.2,3.4,Math.PI/2],[0,8.6,Math.PI]]
          .forEach(function(q){
            var ga=new THREE.Mesh(new THREE.ConeGeometry(0.3,0.85,4),cm(0x9fc6cf));
            ga.rotation.x=-Math.PI/2;ga.rotation.z=q[2];
            ga.position.set(q[0],TOP-0.34,q[1]);bg.add(ga);});
      }

      if(id==="rajaampat"){/* city 25 system, research 2026-12-24: north up,
          portrait compressed-sea board. Wayag NW karst maze, Waigeo
          big NE (Mayalibit NW-SE slit + north isthmus), Waisai town
          patch on Waigeo south coast, Pianemo mid-west, Batanta +
          Salawati faint unlabelled context, empty sea gap with
          sea-break mark, Misool far south with E/S karst fringe and
          heart lagoon. Dotted boat routes out of Waisai. */
        var P0=function(nm){var i=names.indexOf(nm);return i>=0?place[i]:[(minX+maxX)/2,(minZ+maxZ)/2];};
        var pia=P0("Pianemo (Piaynemo)"),way=P0("Wayag"),
            wai=P0("Waigeo & Teluk Mayalibit"),wsa=P0("Waisai"),
            mis=P0("Misool");
        var anchors=place.slice();
        function bx2(c,w2,h2,d2,x,y,z,ry){var m=new THREE.Mesh(new THREE.BoxGeometry(w2,h2,d2),cm(c));
          m.position.set(x,y,z);m.rotation.y=ry||0;m.receiveShadow=true;bg.add(m);return m;}
        function seg2(c,w2,a,b,y){var dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
          return bx2(c,L,0.05,w2,(a[0]+b[0])/2,y,(a[1]+b[1])/2,-Math.atan2(dz,dx));}
        function blob2(c,rx,ry,rz,x,y,z){var m=new THREE.Mesh(
          new THREE.SphereGeometry(1,LOWFX?12:20,LOWFX?8:12,0,Math.PI*2,0,Math.PI/2),cm(c));
          m.scale.set(rx,ry,rz);m.position.set(x,y,z);m.receiveShadow=true;bg.add(m);return m;}
        function disc2(c,r,x,y,z,sx,sz,ry){var m=new THREE.Mesh(
          new THREE.CylinderGeometry(r,r*1.04,0.09,LOWFX?24:40),cm(c));
          m.position.set(x,y,z);m.scale.set(sx||1,1,sz||1);m.rotation.y=ry||0;
          m.receiveShadow=true;bg.add(m);return m;}
        /* sea board: deep blue base, mid sheet, Dampier Strait band */
        bx2(0x0b5e7a,21,0.06,27,0,TOP-0.56,0);
        bx2(0x0e7fa8,19,0.06,25,-0.3,TOP-0.5,0);
        var damp=bx2(0x0a4e6e,11,0.05,1.7,0.6,TOP-0.44,-1.15);
        damp.rotation.y=0.1; /* strait south of Waigeo */
        bx2(0x0a4e6e,17,0.05,2.2,-1,TOP-0.45,12.1); /* Seram Sea south */
        /* turquoise reef halos tight around land, foam rims */
        [[way,2.6,1.15,0.85],[pia,2.3,1.12,0.88],[wai,3.4,1.25,0.82],
         [mis,3.6,1.28,0.62]].forEach(function(q){
          disc2(0xffffff,q[1]+0.22,q[0][0],TOP-0.42,q[0][1],q[2],q[3]);
          disc2(0x2ec4b6,q[1],q[0][0],TOP-0.38,q[0][1],q[2],q[3]);});
        disc2(0x9fe8d8,2.2,3.4,TOP-0.42,1.5,1.25,0.55); /* Batanta reef */
        disc2(0x9fe8d8,2.5,5.5,TOP-0.42,5.3,1.2,0.6); /* Salawati reef */
        /* Mayalibit Bay: dark teal slit NW-SE into Waigeo, stacks inside,
           narrow green isthmus left across its northern head */
        seg2(0x0b6e7a,0.95,[2.72,-2.7],[1.72,-6.3],TOP+0.04);
        seg2(0x2ec4b6,0.5,[2.72,-2.75],[1.78,-6.15],TOP+0.07);
        [[2.45,-3.6],[2.15,-4.7],[1.92,-5.7]].forEach(function(q,i){
          blob2(i%2?0x2f8f4e:0x3f9e4a,0.34,0.42,0.3,q[0],TOP-0.05,q[1]);});
        blob2(0x4f9e4a,1.15,0.4,0.55,1.85,TOP-0.08,-6.85); /* isthmus */
        /* Waigeo jungle massif east, lower karst west, clear of heroes */
        [[6.3,-6.4,1.7,0.85],[5.6,-4.2,1.5,0.7],[0.7,-5.2,1.2,0.5],
         [1.1,-6.6,1.1,0.48],[6.6,-4.9,1.2,0.62]].forEach(function(q,i){
          if(anchors.some(function(a2){return Math.hypot(q[0]-a2[0],q[1]-a2[1])<2.3;}))return;
          blob2(i%2?0x3f8f46:0x2f7d3e,q[2],q[3],q[2]*0.78,q[0],TOP-0.32,q[1]);});
        /* Waisai coast: pale town patch + pier ribbon south into strait */
        disc2(0xe9e0b8,1.55,wsa[0],TOP+0.02,wsa[1]+0.25,1.25,0.72);
        bx2(0xd9c9a8,0.42,0.07,1.9,wsa[0]-0.35,TOP-0.28,wsa[1]+1.55);
        bx2(0xe9e4d8,1.7,0.06,0.4,wsa[0]+1.15,TOP-0.3,wsa[1]+1.05);
        /* faint context jungle on Batanta / Salawati, low and unlabelled */
        [[2.6,1.5],[4.2,1.6],[4.8,5.3],[6.3,5.4]].forEach(function(q,i){
          blob2(i%2?0x7fae62:0x8fbc70,1.25,0.42,0.72,q[0],TOP-0.42,q[1]);});
        /* Misool three bands + heart lagoon in the SE fringe */
        blob2(0x8fbc70,2.2,0.42,1.15,-0.9,TOP-0.3,7.6); /* NE lowland */
        blob2(0x3f8f46,2.5,0.68,1.3,-3.6,TOP-0.3,8.0); /* karst middle */
        blob2(0x2f7d3e,3.0,0.6,0.95,-3.4,TOP-0.3,9.35); /* south bund */
        var heart=disc2(0x2ee6d6,0.62,0.55,TOP-0.3,9.55,1,1.05);
        disc2(0x2ee6d6,0.42,0.28,TOP-0.28,9.25,1,1);
        disc2(0x2ee6d6,0.42,0.84,TOP-0.28,9.25,1,1);
        /* karst fringe dots dissolving SE/S of Misool */
        for(var fr=0;fr<(LOWFX?12:24);fr++){
          var fa=-0.5+fr*0.16,fx2=mis[0]+Math.cos(fa)*(4.1+((fr*37)%10)/14),
              fz2=mis[1]+1.55+Math.sin(fa)*1.15+((fr*29)%10)/22;
          if(anchors.some(function(a2){return Math.hypot(fx2-a2[0],fz2-a2[1])<2.2;}))continue;
          blob2(fr%2?0x2f8f4e:0x3f9e4a,0.34,0.5,0.3,fx2,TOP-0.34,fz2);}
        /* sea-break mark across the compressed gap: paired white zigzags,
           west/centre only, never over Batanta/Salawati or invented isles */
        for(var sb=0;sb<9;sb++){
          var sx2=-7.6+sb*0.95,sz2=3.55+(sb%2?0.28:-0.28);
          var dash=bx2(0xffffff,0.72,0.05,0.15,sx2,TOP-0.3,sz2);
          dash.rotation.y=sb%2?-0.55:0.55;
          var dash2=bx2(0xffffff,0.72,0.05,0.15,sx2,TOP-0.3,sz2+0.62);
          dash2.rotation.y=sb%2?-0.55:0.55;}
        /* dotted cream boat routes out of Waisai: Pianemo, Wayag, Misool */
        var routes=[[[wsa[0]-0.7,wsa[1]+1.2],[0.6,-0.7],[pia[0]+1.9,pia[1]+0.9]],
          [[wsa[0]-1.4,wsa[1]-0.6],[-0.8,-4.6],[-3.4,-6.9],[way[0]+1.6,way[1]+1.3]],
          [[wsa[0]-0.9,wsa[1]+1.7],[0.2,2.2],[-1.6,4.9],[mis[0]+2.3,mis[1]-1.2]]];
        routes.forEach(function(route){
          for(var rs=0;rs<route.length-1;rs++){
            var ra3=route[rs],rb3=route[rs+1],
                rdx=rb3[0]-ra3[0],rdz=rb3[1]-ra3[1],
                rL=Math.hypot(rdx,rdz),rsteps=Math.max(2,Math.floor(rL/0.85));
            for(var rd2=0;rd2<rsteps;rd2++){if(rd2%2)continue;
              var rt2=(rd2+0.5)/rsteps,
                  rx2=ra3[0]+rdx*rt2,rz2=ra3[1]+rdz*rt2;
              if(anchors.some(function(a2){return Math.hypot(rx2-a2[0],rz2-a2[1])<2.15;}))continue;
              var rdash=bx2(0xfff6dd,0.52,0.05,0.15,rx2,TOP-0.3,rz2);
              rdash.rotation.y=-Math.atan2(rdz,rdx);}}});
        /* jungle cones on Waigeo/Misool away from heroes and the slit */
        for(var cn=0;cn<(LOWFX?16:34);cn++){
          var zone=cn%2,cx3=zone?-6.6+rnd()*7.2:0.2+rnd()*6.8,
              cz3=zone?6.9+rnd()*2.7:-7.7+rnd()*4.6;
          if(anchors.some(function(a2){return Math.hypot(cx3-a2[0],cz3-a2[1])<2.25;}))continue;
          if(!onLand(cx3,cz3))continue;
          if(Math.abs(cz3+3.6*(cx3-2.72)+2.7)<0.75&&cx3>1.3&&cx3<3.1)continue;
          var cone=new THREE.Mesh(new THREE.ConeGeometry(0.3,0.9,LOWFX?6:8),
            cm(cn%3?0x1f6b3a:0x2f8f4e));
          cone.position.set(cx3,TOP+0.42,cz3);bg.add(cone);}
        /* north arrow + ghost arrows: Pacific N, Sorong SE, Seram S */
        bx2(0x063b4d,0.14,0.1,1.15,-8.7,TOP-0.28,-10.9);
        var nArrow=new THREE.Mesh(new THREE.ConeGeometry(0.34,0.75,4),cm(0xff5a3c));
        nArrow.rotation.x=-Math.PI/2;nArrow.rotation.y=Math.PI/4;
        nArrow.position.set(-8.7,TOP-0.26,-11.75);bg.add(nArrow);
        [[8.9,6.9,-0.8],[0,12.6,Math.PI]].forEach(function(q){
          var ga=new THREE.Mesh(new THREE.ConeGeometry(0.3,0.85,4),cm(0x9fc6cf));
          ga.rotation.x=-Math.PI/2;ga.rotation.z=q[2];
          ga.position.set(q[0],TOP-0.34,q[1]);bg.add(ga);});
      }

      if(id==="karimunjawa"){/* city 26 system, research 2026-12-24: north up,
          landscape compressed-sea board. Rabbit twins centre-east
          (hilly Karimunjawa S, flatter Kemujan NNE) with mangrove
          channel + bridge waist, town/harbour SW coast, Menjangan
          Besar S of town, Kecil SW, Cemara pair far NW with Gosong
          crescent, Sintok/Cilik low east, Jepara inset SE with
          dashed ferry line, dotted boat circuit. Not to scale. */
        var P0=function(nm){var i=names.indexOf(nm);return i>=0?place[i]:[(minX+maxX)/2,(minZ+maxZ)/2];};
        var shk=P0("Penangkaran Hiu Menjangan Besar"),
            twn=P0("Pulau Karimunjawa & Kota Pelabuhan"),
            gel=P0("Pantai Tanjung Gelam"),mkc=P0("Pulau Menjangan Kecil"),
            cbs=P0("Pulau Cemara Besar"),ckc=P0("Pulau Cemara Kecil & Gosong Cemara");
        var anchors=place.slice();
        function bx2(c,w2,h2,d2,x,y,z,ry){var m=new THREE.Mesh(new THREE.BoxGeometry(w2,h2,d2),cm(c));
          m.position.set(x,y,z);m.rotation.y=ry||0;m.receiveShadow=true;bg.add(m);return m;}
        function seg2(c,w2,a,b,y){var dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
          return bx2(c,L,0.05,w2,(a[0]+b[0])/2,y,(a[1]+b[1])/2,-Math.atan2(dz,dx));}
        function blob2(c,rx,ry,rz,x,y,z){var m=new THREE.Mesh(
          new THREE.SphereGeometry(1,LOWFX?12:20,LOWFX?8:12,0,Math.PI*2,0,Math.PI/2),cm(c));
          m.scale.set(rx,ry,rz);m.position.set(x,y,z);m.receiveShadow=true;bg.add(m);return m;}
        function disc2(c,r,x,y,z,sx,sz,ry){var m=new THREE.Mesh(
          new THREE.CylinderGeometry(r,r*1.04,0.09,LOWFX?24:40),cm(c));
          m.position.set(x,y,z);m.scale.set(sx||1,1,sz||1);m.rotation.y=ry||0;
          m.receiveShadow=true;bg.add(m);return m;}
        /* Java Sea board: deep edge, mid sheet, darker north water */
        bx2(0x0b5e7a,23.4,0.06,17.8,0,TOP-0.56,0);
        bx2(0x12809c,22.2,0.06,16.6,-0.2,TOP-0.5,0);
        bx2(0x0a4e6e,22.2,0.05,2.0,-0.2,TOP-0.44,-7.6); /* open sea north */
        /* turquoise reef shelf + white foam halo around every island */
        [[cbs,2.75,1.1,0.82],[ckc,2.45,1.08,0.85],[mkc,2.3,0.92,1.12],
         [shk,2.55,0.95,1.15],[1.1,1.2,4.6,0.72],[5.1,-4.5,3.1,0.95]]
        .forEach(function(q){
          var cx2=q[0].length?q[0][0]:q[0],cz2=q[0].length?q[0][1]:q[1],
              rr=q[0].length?q[1]:q[2],sx2=q[0].length?q[2]:q[3],
              sz2=q[0].length?q[3]:0.8;
          disc2(0xffffff,rr+0.24,cx2,TOP-0.42,cz2,sx2,sz2);
          disc2(0x2ec4b6,rr,cx2,TOP-0.38,cz2,sx2,sz2);});
        disc2(0x9fe8d8,2.0,8.6,TOP-0.42,-3.6,1.15,0.8); /* Sintok reef */
        disc2(0x9fe8d8,1.8,9.1,TOP-0.42,0.6,1.1,0.8); /* Cilik reef */
        /* white sand aprons over the small-island plateaus */
        disc2(0xffffff,2.05,cbs[0],TOP+0.0,cbs[1],1.05,0.8);
        disc2(0xffffff,1.75,ckc[0],TOP+0.0,ckc[1],1.05,0.82);
        disc2(0xfff3d6,1.35,shk[0],TOP+0.0,shk[1],0.9,1.3);
        disc2(0xfff3d6,1.2,mkc[0],TOP+0.0,mkc[1],0.9,1.25);
        /* Gosong Cemara: treeless white crescent NE of Cemara Kecil */
        for(var gs=0;gs<7;gs++){var ga=-0.9+gs*0.3;
          disc2(0xffffff,0.62,-4.55+Math.sin(ga)*1.15,TOP-0.3,
            -2.75+Math.cos(ga)*0.62,1.25,0.72,ga);}
        /* mangrove channel between the twins + short bridge */
        seg2(0x0b6e7a,0.72,[2.55,-2.2],[5.3,-1.8],TOP+0.03);
        seg2(0x2ec4b6,0.36,[2.55,-2.2],[5.3,-1.8],TOP+0.06);
        seg2(0xe9e4d8,0.36,[3.75,-2.5],[4.35,-1.45],TOP+0.1); /* bridge */
        disc2(0x1f5c3a,1.5,3.1,TOP+0.01,-2.85,1.15,0.75); /* mangrove waist */
        /* main-island hill spine + peak, clear of heroes */
        [[2.6,0.1,1.55,0.95],[4.6,1.5,1.35,0.72],[1.7,-1.0,1.3,0.6],
         [4.3,3.1,1.15,0.55],[-0.9,-0.9,1.2,0.5]].forEach(function(q,i){
          if(anchors.some(function(a2){return Math.hypot(q[0]-a2[0],q[1]-a2[1])<1.95;}))return;
          blob2(i%2?0x3f8f46:0x2f7d3e,q[2],q[3],q[2]*0.8,q[0],TOP-0.3,q[1]);});
        /* Kemujan paler scrub, forked west bays kept wet */
        [[5.9,-6.1,1.2,0.42],[4.3,-5.9,1.0,0.36],[6.2,-3.1,0.95,0.34]]
        .forEach(function(q,i){
          if(anchors.some(function(a2){return Math.hypot(q[0]-a2[0],q[1]-a2[1])<2.0;}))return;
          blob2(i%2?0x8fbc70:0x7fae62,q[2],q[3],q[2]*0.8,q[0],TOP-0.32,q[1]);});
        seg2(0x2ec4b6,0.5,[2.75,-3.3],[3.65,-3.35],TOP+0.04); /* west bay */
        seg2(0x2ec4b6,0.5,[2.95,-4.45],[3.95,-4.65],TOP+0.04);
        /* coast road ribbon SW coast: Tanjung Gelam -> town -> south point */
        [[-2.2,0.75],[-0.7,2.15],[0.85,3.85],[1.65,5.05]].forEach(function(q,i,arr){
          if(i<arr.length-1)seg2(0xf3e5cf,0.24,q,arr[i+1],TOP+0.045);});
        /* Sintok / Cilik low background pops, unlabelled */
        blob2(0x5da854,1.15,0.5,0.85,8.6,TOP-0.38,-3.6);
        blob2(0x6fbf58,0.92,0.44,0.7,9.1,TOP-0.38,0.6);
        /* Jepara inset SE: framed locator, Java north coast, pier,
           arrow back NW; never a landmass on the south edge */
        bx2(0xfff6dd,3.9,0.07,2.9,8.8,TOP-0.36,5.95);
        bx2(0x12809c,3.55,0.07,2.55,8.8,TOP-0.32,5.95);
        blob2(0x7cc96a,1.75,0.42,0.85,8.8,TOP-0.34,6.75); /* Java coast */
        bx2(0xe9e4d8,0.34,0.07,1.15,8.15,TOP-0.26,5.75); /* Kartini pier */
        [[8.35,6.55],[8.85,6.7],[9.35,6.5]].forEach(function(q,i){
          bx2(i%2?0xffffff:0xffe0b2,0.42,0.3,0.36,q[0],TOP-0.12,q[1]);
          var rf=new THREE.Mesh(new THREE.ConeGeometry(0.34,0.24,4),
            cm(0xb65c3d));rf.rotation.y=Math.PI/4;
          rf.position.set(q[0],TOP+0.15,q[1]);bg.add(rf);});
        var jArrow=new THREE.Mesh(new THREE.ConeGeometry(0.3,0.85,4),cm(0xff5a3c));
        jArrow.rotation.x=-Math.PI/2;jArrow.rotation.z=2.35;
        jArrow.position.set(6.55,TOP-0.3,4.55);bg.add(jArrow);
        /* dotted cream boat circuit + dashed ferry line to Jepara */
        var routes=[[[twn[0]-0.4,twn[1]+1.5],[1.35,5.1],[shk[0]+1.15,shk[1]-0.4]],
          [[shk[0]-1.5,shk[1]+0.5],[-0.95,6.9],[mkc[0]+1.2,mkc[1]+0.35]],
          [[mkc[0]-0.7,mkc[1]-1.2],[-4.6,3.4],[-5.6,0.6],[ckc[0]+1.15,ckc[1]+0.9]],
          [[ckc[0]+0.4,ckc[1]-1.35],[-6.1,-2.9],[cbs[0]+1.35,cbs[1]+0.75]],
          [[gel[0]-1.35,gel[1]+0.8],[-4.9,2.3],[-5.9,-0.2],[ckc[0]-0.5,ckc[1]+1.3]],
          [[twn[0]+1.35,twn[1]+1.15],[4.6,5.15],[6.35,5.35],[7.35,5.6]]];
        routes.forEach(function(route){
          for(var rs=0;rs<route.length-1;rs++){
            var ra3=route[rs],rb3=route[rs+1],
                rdx=rb3[0]-ra3[0],rdz=rb3[1]-ra3[1],
                rL=Math.hypot(rdx,rdz),rsteps=Math.max(2,Math.floor(rL/0.85));
            for(var rd2=0;rd2<rsteps;rd2++){if(rd2%2)continue;
              var rt2=(rd2+0.5)/rsteps,
                  rx2=ra3[0]+rdx*rt2,rz2=ra3[1]+rdz*rt2;
              if(anchors.some(function(a2){return Math.hypot(rx2-a2[0],rz2-a2[1])<2.05;}))continue;
              var rdash=bx2(0xfff6dd,0.52,0.05,0.15,rx2,TOP-0.3,rz2);
              rdash.rotation.y=-Math.atan2(rdz,rdx);}}});
        /* jungle cones on the twins away from heroes/runway/channel */
        for(var cn=0;cn<(LOWFX?18:38);cn++){
          var zone=cn%2,cx3=zone?2.9+rnd()*3.6:-2.9+rnd()*7.6,
              cz3=zone?-6.4+rnd()*3.4:-1.7+rnd()*6.4;
          if(anchors.some(function(a2){return Math.hypot(cx3-a2[0],cz3-a2[1])<2.2;}))continue;
          if(!onLand(cx3,cz3))continue;
          if(cx3>3.2&&cz3<-3.2)continue; /* runway clearing */
          if(Math.abs(cz3+2.0)<0.55&&cx3>2.3&&cx3<5.5)continue; /* channel */
          var cone=new THREE.Mesh(new THREE.ConeGeometry(0.3,0.9,LOWFX?6:8),
            cm(cn%3?0x1f6b3a:0x2f8f4e));
          cone.position.set(cx3,TOP+0.42,cz3);bg.add(cone);}
        /* north arrow NW */
        bx2(0x063b4d,0.14,0.1,1.15,-9.9,TOP-0.28,-6.7);
        var nArrow=new THREE.Mesh(new THREE.ConeGeometry(0.34,0.75,4),cm(0xff5a3c));
        nArrow.rotation.x=-Math.PI/2;nArrow.rotation.y=Math.PI/4;
        nArrow.position.set(-9.9,TOP-0.26,-7.55);bg.add(nArrow);
      }

      if(id==="palembang"){/* city 23 system, research 2026-12-24: north up,
          landscape, broken scale. SW highlands: Dempo + Pagar Alam east
          foot. Wide BROWN Musi ribbon SW->NE exiting NE toward Bangka
          Strait. NE Palembang inset magnified: Ampera deck N-S, Kemaro
          in the river ENE, Jakabaring SE on the south bank. Dashed
          inset ring marks the scale break. */
        var P0=function(nm){var i=names.indexOf(nm);return i>=0?place[i]:[(minX+maxX)/2,(minZ+maxZ)/2];};
        var amp=P0("Jembatan Ampera"),kem=P0("Pulau Kemaro"),
            jak=P0("Jakabaring Sport City"),dem=P0("Gunung Dempo & Pagar Alam");
        var anchors=place.slice();
        function bx2(c,w2,h2,d2,x,y,z,ry){var m=new THREE.Mesh(new THREE.BoxGeometry(w2,h2,d2),cm(c));
          m.position.set(x,y,z);m.rotation.y=ry||0;m.receiveShadow=true;bg.add(m);return m;}
        function seg2(c,w2,a,b,y){var dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
          return bx2(c,L,0.05,w2,(a[0]+b[0])/2,y,(a[1]+b[1])/2,-Math.atan2(dz,dx));}
        function blob2(c,rx,ry,rz,x,y,z){var m=new THREE.Mesh(
          new THREE.SphereGeometry(1,LOWFX?12:20,LOWFX?8:12,0,Math.PI*2,0,Math.PI/2),cm(c));
          m.scale.set(rx,ry,rz);m.position.set(x,y,z);m.receiveShadow=true;bg.add(m);return m;}
        function disc2(c,r,x,y,z,sx,sz,ry){var m=new THREE.Mesh(
          new THREE.CylinderGeometry(r,r*1.04,0.09,LOWFX?24:40),cm(c));
          m.position.set(x,y,z);m.scale.set(sx||1,1,sz||1);m.rotation.y=ry||0;
          m.receiveShadow=true;bg.add(m);return m;}
        /* Bangka Strait water NE corner + swampy delta east */
        var sea=bx2(0x2a9db8,9,0.06,9,10.6,TOP-0.5,-6.2);sea.rotation.y=0.5;
        blob2(0x8fd0a0,3.4,0.22,2.2,8.2,TOP-0.32,3.6);
        blob2(0x7cc98e,2.8,0.2,1.9,5.4,TOP-0.32,5.2);
        /* highland plinth SW so Dempo corner pops above the lowland */
        blob2(0x5aa64d,4.6,0.85,3.6,dem[0]-0.6,TOP-0.42,dem[1]+0.4);
        blob2(0x4f9e4a,3.4,0.7,2.7,dem[0]+2.6,TOP-0.4,dem[1]+2.2);
        blob2(0x66b552,3.0,0.55,2.4,-3.4,TOP-0.36,4.6);
        /* Barisan foothill blobs along the south-west edge */
        for(var rd=0;rd<6;rd++){var rt=rd/5;
          blob2(rd%2?0x3f8f46:0x4f9e4a,2.1,0.8,1.7,
            -9.2+rt*7.5,TOP-0.34,5.9-rt*1.6);}
        /* Musi ribbon: tan banks underlay, brown water, darker flow
           chevrons pointing NE. Narrow in highlands, widest at Kemaro. */
        var musi=[[-6.2,1.4],[-3.6,0.2],[-0.8,-1.1],[1.4,-1.85],
          [amp[0],amp[1]],[5.8,-2.95],[kem[0],kem[1]],[11.2,-4.9]];
        var mw=[0.85,1.15,1.5,1.8,1.95,2.15,2.7,2.9];
        for(var mi=0;mi<musi.length-1;mi++){
          seg2(0xc9b18c,mw[mi]+0.55,musi[mi],musi[mi+1],TOP+0.015);
          seg2(0x8a6238,mw[mi],musi[mi],musi[mi+1],TOP+0.05);}
        for(var fc=0;fc<(LOWFX?10:20);fc++){var ft2=fc/19,
            fseg=Math.min(musi.length-2,Math.floor(ft2*(musi.length-1))),
            flt=ft2*(musi.length-1)-fseg,
            fx2=musi[fseg][0]+(musi[fseg+1][0]-musi[fseg][0])*flt,
            fz2=musi[fseg][1]+(musi[fseg+1][1]-musi[fseg][1])*flt;
          if(anchors.some(function(q){return Math.hypot(fx2-q[0],fz2-q[1])<1.7;}))continue;
          var ch=bx2(0x6e4e2a,0.5,0.04,0.12,fx2,TOP+0.1,fz2+(fc%3-1)*0.4);
          ch.rotation.y=-0.42;}
        /* tributary stubs: Ogan from south, Komering from south-east */
        seg2(0xc9b18c,1.0,[0.6,5.6],[1.3,-0.9],TOP+0.015);
        seg2(0x8a6238,0.65,[0.6,5.6],[1.3,-0.9],TOP+0.05);
        seg2(0xc9b18c,0.95,[6.8,5.8],[4.6,-1.6],TOP+0.015);
        seg2(0x8a6238,0.6,[6.8,5.8],[4.6,-1.6],TOP+0.05);
        /* Palembang city carpets: Ilir north bank, Ulu south bank */
        var ilir=bx2(0xe9e0b8,9.6,0.06,3.6,1.6,TOP+0.02,-4.9);ilir.rotation.y=-0.06;
        var ulu=bx2(0xe2d6ae,8.6,0.06,2.6,3.4,TOP+0.02,0.55);ulu.rotation.y=-0.1;
        var blockC=[0xfff3e0,0xffe0b2,0xf3e5cf,0xe8dcc4,0xf6cfa5];
        for(var bi=0;bi<(LOWFX?26:56);bi++){
          var north=bi%3!==2;
          var bx3=north?-2.6+rnd()*8.6:0.2+rnd()*7.4,
              bz3=north?-6.4+rnd()*2.9:-0.5+rnd()*1.9;
          if(anchors.some(function(q){return Math.hypot(bx3-q[0],bz3-q[1])<1.95;}))continue;
          var bh=0.3+rnd()*0.85;
          bx2(blockC[bi%5],0.42+rnd()*0.3,bh,0.4+rnd()*0.3,bx3,TOP+bh/2,bz3,rnd()*0.5);
          var grf=new THREE.Mesh(new THREE.ConeGeometry(0.33,0.28,4),
            cm(bi%4?0x9a4a26:0x0e7c8c));
          grf.rotation.y=Math.PI/4;grf.scale.set(1.3,1,0.85);
          grf.position.set(bx3,TOP+bh+0.13,bz3);bg.add(grf);}
        /* stilt houses + rumah rakit along the south bank, ketek boats */
        for(var sh=0;sh<(LOWFX?8:16);sh++){
          var sx=-1.8+sh*0.62,sz=-0.62+Math.sin(sh*1.3)*0.22;
          if(anchors.some(function(q){return Math.hypot(sx-q[0],sz-q[1])<2.0;}))continue;
          bx2(0x6b4423,0.09,0.4,0.09,sx-0.16,TOP+0.2,sz);
          bx2(0x6b4423,0.09,0.4,0.09,sx+0.16,TOP+0.2,sz);
          bx2(0xf3e5cf,0.52,0.34,0.42,sx,TOP+0.57,sz);
          var srf=new THREE.Mesh(new THREE.ConeGeometry(0.44,0.32,4),cm(0x9a4a26));
          srf.rotation.y=Math.PI/4;srf.scale.z=0.82;
          srf.position.set(sx,TOP+0.9,sz);bg.add(srf);}
        [[-2.2,-0.55,0.4],[2.1,-2.5,-0.3],[6.9,-4.35,0.35],[0.2,-1.5,0.2]]
          .forEach(function(q){
            var hull=bx2(0x7a4a26,0.85,0.14,0.24,q[0],TOP+0.14,q[1],q[2]);
            bx2(0xc94f2e,0.38,0.06,0.3,q[0],TOP+0.3,q[1],q[2]);});
        /* roads: Palembang-Pagar Alam spine SW, Jakabaring avenues SE */
        function roadP(pts){for(var i2=0;i2<pts.length-1;i2++){
          seg2(0xe8d9b0,0.34,pts[i2],pts[i2+1],TOP+0.07);
          seg2(0xffffff,0.06,pts[i2],pts[i2+1],TOP+0.1);}}
        roadP([[amp[0]-0.6,amp[1]+1.6],[0.4,1.8],[-2.4,3.2],
          [dem[0]+3.1,dem[1]+1.3],[dem[0]+2.55,dem[1]+0.2]]);
        roadP([[amp[0]+0.7,amp[1]+1.7],[5.6,0.6],[jak[0]-1.6,jak[1]-0.4]]);
        roadP([[jak[0]-1.2,jak[1]+2.2],[jak[0]+2.6,jak[1]+2.0]]);
        /* dashed inset ring around the magnified Palembang cluster */
        for(var dg=0;dg<44;dg++){if(dg%2)continue;var da2=dg/44*Math.PI*2;
          var dx2=3.1+Math.cos(da2)*7.6,dz2=-2.35+Math.sin(da2)*4.55;
          var dash=bx2(0xffffff,0.62,0.05,0.14,dx2,TOP+0.09,dz2);
          dash.rotation.y=-da2-Math.PI/2;}
        /* palms on banks + rainforest cones in the SW highlands */
        for(var pm=0;pm<(LOWFX?10:22);pm++){
          var px4=-3+rnd()*12.5,pz4=pm%2?-6.6+rnd()*1.4:1.6+rnd()*2.6;
          if(anchors.some(function(q){return Math.hypot(px4-q[0],pz4-q[1])<1.9;}))continue;
          var trunk=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.07,0.85,6),cm(0x8a5a34));
          trunk.position.set(px4,TOP+0.42,pz4);bg.add(trunk);
          var crown=new THREE.Mesh(new THREE.ConeGeometry(0.42,0.5,7),cm(0x27ad6c));
          crown.position.set(px4,TOP+1.0,pz4);crown.scale.z=0.7;bg.add(crown);}
        for(var cn=0;cn<(LOWFX?14:30);cn++){
          var cx3=-9.6+rnd()*7.5,cz3=0.6+rnd()*6.2;
          if(anchors.some(function(q){return Math.hypot(cx3-q[0],cz3-q[1])<2.1;}))continue;
          if(!onLand(cx3,cz3))continue;
          var cone=new THREE.Mesh(new THREE.ConeGeometry(0.3,0.9,LOWFX?6:8),
            cm(cn%3?0x1f6b3a:0x2f8f4e));
          cone.position.set(cx3,TOP+0.42,cz3);bg.add(cone);}
        /* north arrow + ghost arrows: Jambi NW, Lampung S, Bangka NE */
        bx2(0x063b4d,0.14,0.1,1.15,-10.6,TOP+0.08,-6.4);
        var nArrow=new THREE.Mesh(new THREE.ConeGeometry(0.34,0.75,4),cm(0xff5a3c));
        nArrow.rotation.x=-Math.PI/2;nArrow.rotation.y=Math.PI/4;
        nArrow.position.set(-10.6,TOP+0.1,-7.25);bg.add(nArrow);
        [[-10.2,-4.6,0.7],[2.2,7.6,Math.PI],[11.4,-6.6,-0.8]].forEach(function(q){
          var ga=new THREE.Mesh(new THREE.ConeGeometry(0.3,0.85,4),cm(0x9fc6cf));
          ga.rotation.x=-Math.PI/2;ga.rotation.z=q[2];
          ga.position.set(q[0],TOP-0.3,q[1]);bg.add(ga);});
      }

      w.add(sfBake(bg,{cast:false}));
      /* hills + farm patches + city roads, sampled on land away from places */
      var keep=place.map(function(p,i){return[p[0],p[1],footR(i)*1.25];});
      function clearOf(x,z){return !keep.some(function(q){
        return (x-q[0])*(x-q[0])+(z-q[1])*(z-q[1])<q[2]*q[2];});}
      function unitAt(x,z){for(var i=0;i<units.length;i++)
        if(units[i].rings.some(function(rg){return pip([x,z],rg);}))return units[i];return null;}
      var ob=new THREE.Object3D();
      if(TP.hills){var hills=[],tries=0;
        while(hills.length<(LOWFX?14:26)&&tries++<900){
          var hx=minX+rnd()*Wd,hz=minZ+rnd()*Ht;
          if(TP.hills==="S"&&hz<minZ+Ht*0.55)continue;
          if(TP.hills==="N"&&hz>minZ+Ht*0.45)continue;
          if(TP.hills==="E"&&hx<minX+Wd*0.55)continue;
          if(TP.hills==="W"&&hx>minX+Wd*0.45)continue;
          if(!onLand(hx,hz)||!clearOf(hx,hz))continue;
          var hu=unitAt(hx,hz);if(hu&&/^Kota /.test(hu.name))continue;
          hills.push([hx,hz,0.65+rnd()*0.95,rnd()]);}
        if(hills.length){var hg=new THREE.ConeGeometry(1,1.6,LOWFX?8:12);hg.translate(0,0.8,0);
          var him=new THREE.InstancedMesh(hg,new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.9}),hills.length);
          var HC=[0x4f9e4a,0x5aa64d,0x3f8f46,0x66b552].map(function(c){return new THREE.Color(c);});
          hills.forEach(function(h,i){ob.position.set(h[0],TOP-0.05,h[1]);ob.rotation.y=h[3]*6;
            ob.scale.set(h[2],h[2]*(0.8+h[3]*0.5),h[2]);ob.updateMatrix();
            him.setMatrixAt(i,ob.matrix);him.setColorAt(i,HC[i%4]);});
          him.castShadow=!LOWFX;him.receiveShadow=true;w.add(him);api.stats.hills=hills.length;}}
      if(TP.farm){var fields=[],ft=0;
        while(fields.length<(LOWFX?40:90)&&ft++<1600){
          var fx=minX+rnd()*Wd,fz=minZ+rnd()*Ht;
          if(!onLand(fx,fz)||!clearOf(fx,fz))continue;
          if(id==="malang"&&Math.hypot(fx-place[4][0],fz-place[4][1])<3.7)continue;
          if(id==="dieng"&&fx>0.4&&fx<4.8&&fz>-0.9&&fz<3.9)continue;
          if(id==="solo"&&(Math.abs(fx-4.35)<0.8&&fz>-2.4||Math.hypot(fx+9.7,fz+3.05)<2.7||fx>9.0))continue;
          if(id==="surabayavac"&&(fz<0.6||fx>0.2&&fz>5.6))continue;
          if(id==="bali"&&(fz>6.0||fx<-6.0||fz<-5.2))continue;
          if(id==="banten"&&(fz<-1.6||fx<-2.6&&fz>4.2||fz>9.2))continue;
          if(id==="garut"&&(fz>3.2||fx<-4.6&&fz<-0.6))continue;
          if(id==="cirebonvac"&&(fz<0.72*fx-8.8||Math.hypot(fx-0.2,fz-0.8)<3.1))continue;
          if(id==="purwokerto"&&(fz>4.6||fz<-3.4||fx<-7.2&&fz>0.4))continue;
          if(id==="tegal"&&(fz<-3.9||fz>2.6||fx>6.4&&fz>1.2))continue;
          if(id==="blitar"&&(fz>4.2||fz<-3.2||fx<-4.6))continue;
          if(id==="banyuwangi"&&(fz>3.4||fz<-3.6&&fx>2.5||fx>7.6))continue; /* no paddies on Baluran gold/south forest/strait */
          if(id==="makassar"&&(fz<-3.4||fx<-3.6||fz>5.2))continue; /* rice only Maros plain */
          if(id==="lombok"&&(fz>3.2||fz<-3.0||fx<-4.2))continue;
          if(id==="manado"&&(fz<2.5||fx>4.6))continue;
          if(id==="medan"&&!(fz<-4.6||fz>-2.4&&fz<2.6&&fx<-0.8))continue;
          if(id==="padang"&&(fx<-2.6||fz>3.4&&fx<3.2))continue;
          if(id==="palembang"&&(fz<-0.4||fx<-3.4||Math.abs(fz+0.42*fx+0.6)<1.5))continue;
          if(id==="bajo"&&fx<9.4)continue; /* fields only on the Flores slice, never savanna islands/sea */ /* paddies only SE lowland, never Musi/city/Dempo */ /* rice only highland plateau, never Mentawai/Padang city */ /* fields only Deli plain + Karo patchwork, never lake/sea */ /* rice only Tomohon/Tondano west shore */ /* rice only central plain: no paddies on Rinjani/Gilis/dry south */ /* no paddies on coast/Kelud/Wilis/Tulungagung hills */
          if(id==="bogor"&&(fx<-4.2&&fz>0.6||fz<-5.4&&fx<3.6||Math.hypot(fx-4.4,fz+0.9)<4.1||Math.hypot(fx+6.2,fz+4.9)<3.6))continue; /* no paddies on ocean/Bogor city/volcanoes */ /* no paddies on Bukit/west/north coast */
          var fu=unitAt(fx,fz);if(!fu||/^Kota /.test(fu.name))continue;
          if(TP.hills==="S"&&fz>minZ+Ht*0.78)continue;
          fields.push([fx,fz,rnd()]);}
        if(fields.length){var fg=new THREE.BoxGeometry(1.15,0.05,0.8);
          var fim=new THREE.InstancedMesh(fg,new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.95}),fields.length);
          var FC=[0xb9e36a,0x9fd65a,0xd8e86f,0x8ccf52,0xe6d98a].map(function(c){return new THREE.Color(c);});
          fields.forEach(function(f,i){ob.position.set(f[0],TOP+0.03,f[1]);
            ob.rotation.y=Math.round(f[2]*4)*Math.PI/4;ob.scale.setScalar(0.8+f[2]*0.7);
            ob.updateMatrix();fim.setMatrixAt(i,ob.matrix);fim.setColorAt(i,FC[i%5]);});
          fim.receiveShadow=true;w.add(fim);api.stats.fields=fields.length;}}
      /* city road grid: dark streets across Kota units */
      var roads=[],rt=0;
      while(roads.length<(LOWFX?26:60)&&rt++<1400){
        var rx=minX+rnd()*Wd,rz=minZ+rnd()*Ht,ru=unitAt(rx,rz);
        if(!ru||!/^Kota /.test(ru.name)||!clearOf(rx,rz))continue;
        roads.push([rx,rz,rnd()]);}
      if(roads.length){var rg2=new THREE.BoxGeometry(1.7,0.045,0.3);
        var rim2=new THREE.InstancedMesh(rg2,cm(0x5a5f66),roads.length);
        roads.forEach(function(rd,i){ob.position.set(rd[0],TOP+0.035,rd[1]);
          ob.rotation.y=Math.round(rd[2]*2)*Math.PI/2+(rd[2]-0.5)*0.25;
          ob.scale.setScalar(0.9+rd[2]*0.8);ob.updateMatrix();rim2.setMatrixAt(i,ob.matrix);});
        rim2.receiveShadow=true;w.add(rim2);api.stats.roads=roads.length;}
    }
    function buildPlateau(){var w=o.platWrap,ci=0,xi=0;
      units.forEach(function(u){if(!u.rings.length)return;var shapes=u.rings.map(function(p){var s=new THREE.Shape();p.forEach(function(v,i){i?s.lineTo(v[0],-v[1]):s.moveTo(v[0],-v[1]);});s.closePath();return s;});
        var top=u.core?TOP:TOP-0.18,col=/^Kota /.test(u.name)&&u.core?0xd8d2c4:u.core?CORE[ci++%CORE.length]:CTX[xi++%CTX.length];
        var geo=new THREE.ExtrudeGeometry(shapes,{depth:top-BASE,bevelEnabled:true,bevelThickness:0.04,bevelSize:0.04,bevelSegments:1,curveSegments:1});geo.rotateX(-Math.PI/2);
        var m=new THREE.Mesh(geo,[cm(col),cm(u.core?0xe3bf86:0xe9d6b0)]);m.position.y=BASE-0.04;m.receiveShadow=true;w.add(m);});
      var bg=new THREE.Group();units.forEach(function(u){u.rings.forEach(function(p){for(var i=0;i<p.length;i++){var a=p[i],b=p[(i+1)%p.length],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);if(L<0.01)continue;
        var s=new THREE.Mesh(new THREE.BoxGeometry(L+0.05,0.03,u.core?0.075:0.05),cm(u.core?0xfff6dd:0xf3efe2));s.position.set((a[0]+b[0])/2,(u.core?TOP:TOP-0.18)+0.025,(a[1]+b[1])/2);s.rotation.y=-Math.atan2(dz,dx);bg.add(s);}});});
      islets.forEach(function(q){var g=new THREE.Group();var sd=new THREE.Mesh(new THREE.CylinderGeometry(q.r+0.15,q.r+0.4,TOP-BASE-0.1,28),cm(0xf6dc9f));sd.position.set(q.x,(TOP+BASE)/2-0.08,q.z);bg.add(sd);
        var gr=new THREE.Mesh(new THREE.CylinderGeometry(q.r,q.r+0.1,0.12,28),cm(0x86d061));gr.position.set(q.x,TOP-0.06,q.z);bg.add(gr);});
      w.add(sfBake(bg,{cast:false}));buildTerrain(w);
      var ob=new THREE.Object3D(),blocks=[],keep=place.map(function(p,i){return[p[0],p[1],footR(i)*1.1];}),trees=[],N=Math.round((LOWFX?0.5:1)*Math.min(700,landA*1.6));
      for(var i=0;i<N*6&&trees.length<N;i++){var x=-FW*K/2+rnd()*FW*K,z=-FH*K/2+rnd()*FH*K;if(!onLand(x,z)||!onLand(x+0.45,z)||!onLand(x-0.45,z)||!onLand(x,z+0.45)||!onLand(x,z-0.45))continue;
        if(keep.some(function(q){return(x-q[0])*(x-q[0])+(z-q[1])*(z-q[1])<q[2]*q[2];}))continue;if(id==="malang"&&Math.hypot(x-place[4][0],z-place[4][1])<3.5)continue;if(id==="dieng"&&x>0.4&&x<4.8&&z>-0.9&&z<3.9)continue;if(id==="bromo"&&(Math.pow((x-0.1)/5.6,2)+Math.pow((z+2.3)/4.5,2)<1||Math.hypot(x+1.5,z-1.75)<3.2))continue;if(id==="solo"&&(Math.abs(x-4.35)<0.75&&z>-2.4||Math.hypot(x+9.7,z+3.05)<2.6||x>9.6))continue;if(id==="surabayavac"&&(z<0.6||x>0.2&&z>5.6))continue;if(id==="lamonganvac"&&z<-3.9)continue;if(id==="jakarta"&&(z<1.9||Math.abs(x-3.55)<0.8&&z>5.4&&z<10.8))continue;if(id==="banten"&&(z<-2.0&&x>0.2))continue;if(id==="bogor"&&(x<-4.2&&z>0.6||z<-5.6&&x<3.4))continue;if(id==="garut"&&z>5.6)continue;if(id==="cirebonvac"&&(z<0.72*x-8.8||Math.hypot(x-0.2,z-0.8)<3.0))continue;if(id==="purwokerto"&&(z>5.6||z<-4.2))continue;if(id==="tegal"&&(z<-4.4||z>6.4))continue;if(id==="banyuwangi"&&x>3.4&&z<-3.8)continue;if(id==="lombok"&&z>4.4)continue;if(id==="manado"&&(x>4.0||z<-2.2))continue;if(id==="medan"&&((z<-9.3&&x>-1)||Math.pow((x-1.6)/4.9,2)+Math.pow((z-7.1)/3.6,2)<1))continue;if(id==="padang"&&(z>3.2&&x>-0.5&&x<3.4))continue;if(id==="palembang"&&(z<-0.4&&x>-4.5||Math.abs(z+0.42*x+0.6)<1.35))continue;if(id==="bajo"&&x<8.4)continue;if(id==="rajaampat"&&x>0.8&&z>-0.2&&z<7.0)continue; /* Batanta/Salawati stay faint, Waisai town clear */if(id==="karimunjawa"&&(x>3.2&&z<-3.2||Math.hypot(x-8.8,z-5.9)<2.4))continue; /* Dewadaru runway clearing + Jepara inset clear */var uu=null;for(var ui=0;ui<units.length&&!uu;ui++)if(units[ui].rings.some(function(r){return pip([x,z],r);}))uu=units[ui];
        var yT=uu&&uu.core?TOP:TOP-0.18;if(uu&&/^Kota /.test(uu.name)){blocks.push([x,z,yT,rnd()]);if(rnd()<0.75)blocks.push([x+0.34,z+0.3,yT,rnd()]);continue;}if(TP.farm&&rnd()<0.45)continue;trees.push([x,z,0.36+rnd()*0.3,rnd(),yT]);}
      /* city units get low town blocks instead of forest */
      if(blocks.length){var bgeo=new THREE.BoxGeometry(0.34,1,0.3);bgeo.translate(0,0.5,0);var roofG=new THREE.ConeGeometry(0.19,0.12,4);roofG.rotateY(Math.PI/4);roofG.translate(0,1.08,0);
        var bim=new THREE.InstancedMesh(bgeo,new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.85}),blocks.length),rim=new THREE.InstancedMesh(roofG,new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.85}),blocks.length);
        var WC=[0xfff7ea,0xffe0b2,0xe3f2fd,0xffffff,0xf1e4d3].map(function(c){return new THREE.Color(c);}),RC2=[0xc2410c,0xb84a2b,0x0e7c8c,0x7c2d12].map(function(c){return new THREE.Color(c);});
        blocks.forEach(function(b,i){var h=0.2+b[3]*b[3]*0.85;ob.position.set(b[0],b[2],b[1]);ob.rotation.y=Math.round(b[3]*4)*Math.PI/2+0.2;ob.scale.set(1,h,1);ob.updateMatrix();bim.setMatrixAt(i,ob.matrix);bim.setColorAt(i,WC[i%5]);
          ob.scale.set(1,1,1);ob.position.y=b[2]+h-1.0+0.02;ob.updateMatrix();rim.setMatrixAt(i,ob.matrix);rim.setColorAt(i,RC2[i%4]);});bim.castShadow=rim.castShadow=!LOWFX;bim.receiveShadow=true;w.add(bim);w.add(rim);api.stats.blocks=blocks.length;}
      var trunk=new THREE.CylinderGeometry(0.05,0.07,0.3,5);trunk.translate(0,0.15,0);var cone=new THREE.ConeGeometry(0.26,0.66,LOWFX?6:8);cone.translate(0,0.6,0);var ball=new THREE.IcosahedronGeometry(0.28,LOWFX?0:1);ball.translate(0,0.52,0);
      var greens=[0x4fb552,0x5cc45a,0x3f9e4a,0x71cf5f,0x48a956].map(function(c){return new THREE.Color(c);});
      var tk=new THREE.InstancedMesh(trunk,cm(0x8a5a35),Math.max(1,trees.length));trees.forEach(function(t,i){ob.position.set(t[0],t[4],t[1]);ob.scale.setScalar(t[2]);ob.rotation.y=t[3]*6;ob.updateMatrix();tk.setMatrixAt(i,ob.matrix);});tk.count=trees.length;w.add(tk);
      var cA=trees.filter(function(t){return t[3]<0.45;}),cB=trees.filter(function(t){return t[3]>=0.45;});
      [[cA,cone],[cB,ball]].forEach(function(p){var L=p[0];if(!L.length)return;var im=new THREE.InstancedMesh(p[1],new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.85}),L.length);
        L.forEach(function(t,i){ob.position.set(t[0],t[4],t[1]);ob.scale.set(t[2],t[2]*(0.85+t[3]*0.3),t[2]);ob.rotation.y=t[3]*9;ob.updateMatrix();im.setMatrixAt(i,ob.matrix);im.setColorAt(i,greens[Math.floor(t[3]*4.99)]);});
        im.castShadow=!LOWFX;im.receiveShadow=true;w.add(im);});tk.castShadow=!LOWFX;api.stats.trees=trees.length;}

    api.ensure=function(){if(api.built)return;api.built=true;var t0=performance.now();o.subsBuilt=true;o.platBuilt=true;buildPlateau();
      addPlace(0,mainHolder);
      o.subObjs.forEach(function(so,i){if(so.sfMain||so.built)return;so.built=true;var k=i+1;
        var h=addPlace(k,so.holder);so.h=h.h;});
      api.stats.build_ms=Math.round(performance.now()-t0);renderer.shadowMap.needsUpdate=true;};
    function sfDrop(par){for(var i=par.children.length-1;i>=0;i--){var c=par.children[i];par.remove(c);c.traverse(function(x){if(x.geometry)x.geometry.dispose();if(x.isInstancedMesh&&x.dispose)x.dispose();});}}
    api.release=function(){if(!api.built||state.expanded===id||o.expandTarget===1)return false;
      sfDrop(o.platWrap);sfDrop(mainHolder);o.subObjs.forEach(function(so){if(so.sfMain)return;sfDrop(so.holder);so.built=false;so.h=0;});
      api.heroes=[];api.built=false;o.subsBuilt=false;o.platBuilt=false;api.stats.released=(api.stats.released||0)+1;return true;};
    api.overviewMain=function(){var m=model(R.main.type,2,0),g=new THREE.Group();m.scale.setScalar(1.85/(m.userData.r||1));g.add(m);return g;};
    api.footR=function(nm){var i=names.indexOf(nm);return i>=0?footR(i):0.7;};
    api.inside=function(x,z){return Math.abs(x-R.x)<HX&&Math.abs(z-R.z)<HZ&&inside(x-R.x,z-R.z);};
    api.heroH=function(nm){for(var i=0;i<api.heroes.length;i++)if(api.heroes[i].name===nm)return api.heroes[i].h;return null;};
    api.box={hx:HX,hz:HZ};
    api.tick=function(){var ex=o.expand;if(o.main)o.main.visible=ex<0.3;
      var on=o.expandTarget===1,now=performance.now();
      if(on!==api.hidOn){api.hidOn=on;ORDER.forEach(function(oid){if(oid===id)return;var q=regionObjs[oid],rr=REGIONS[oid],lx=rr.x-R.x,lz=rr.z-R.z;
        if(on){if(Math.abs(lx)<HX+1.5&&Math.abs(lz)<HZ+1.5){if(q.target===1){q.sfHid=true;q.sfHidBy=id;q.from=q.pop;q.target=0;q.start=now;q.dur=420;}}}
        else if(q.sfHid&&q.sfHidBy===id){q.sfHid=false;q.sfHidBy=null;var show=state.mode==="all"||rr.modes.indexOf(state.mode)>=0;if(show){q.from=q.pop;q.target=1;q.start=now+250;q.dur=700;}}});}
      if(SF.cells)SF.cells.forEach(function(c){if(Math.abs(c.x-R.x)<HX+c.r&&Math.abs(c.z-R.z)<HZ+c.r){var hide=state.expanded===id&&ex>0.2;if(hide)c.hidBy=id;else if(c.hidBy===id)c.hidBy=null;}});
      if(state.expanded===id){var ts=ex>0.4?0.34:1.22,cs=avatar.scale.x;if(Math.abs(cs-ts)>0.005)avatar.scale.setScalar(cs+(ts-cs)*0.35);}
      if(!api.built)return;var focus=null,tr=ctx.travel();
      if(state.expanded===id&&ex>0.5&&!tr){api.heroes.forEach(function(h){if(h.name===api.sel)focus=h;});
        if(!focus){var best=Math.max(1.6,FR*1.6);api.heroes.forEach(function(h){var w=h.holder.getWorldPosition(new THREE.Vector3()),d=Math.hypot(w.x-camLook.x,w.z-camLook.z);if(d<best){best=d;focus=h;}});}}
      api.heroes.forEach(function(h){setLod(h,h===focus?0:1);});
      if(ex<0.5&&!tr&&state.at===id&&avatar.position.y>1.0&&state.expanded!==id)avatar.position.y=0.95;};
    api.pins=function(){if(state.expanded!==id||o.expand<0.55)return;var els=subPinEls[id],items=[];
      els.forEach(function(el,idx){var p=place[idx],h=api.heroes.filter(function(q){return q.i===idx;})[0],hh=(h?h.h:0.7)+0.2;
        placePin(el,R.x+p[0],TOP+hh,R.z+p[1]);el.classList.toggle("sfsoon",soonOf[idx]);el.classList.toggle("sfhero",false);el.classList.toggle("sfmain",idx===0);el.classList.toggle("sfsel",names[idx]===api.sel);
        if(el.style.display!=="none")items.push({el:el,nm:names[idx],pr:names[idx]===api.sel?0:idx===0?1:soonOf[idx]?4:3});});
      items.sort(function(a,b){return a.pr-b.pr;});var placed=[];
      items.forEach(function(it){var px=parseFloat(it.el.style.left),py=parseFloat(it.el.style.top),w=40+it.nm.length*6.2,h=26,clash=false;
        for(var i=0;i<placed.length;i++){var q=placed[i];if(Math.abs(px-q.x)<(w+q.w)/2&&Math.abs(py-q.y)<(h+q.h)/2){clash=true;break;}}it.el.classList.toggle("min",clash);if(!clash)placed.push({x:px,y:py,w:w,h:h});});};
    api.counts=function(){var els=subPinEls[id];return{listRows:names.length,places:names.length,pins:els.length,pinsShown:els.filter(function(el){return el.style.display!=="none";}).length,
      pinsLabelled:els.filter(function(el){return el.style.display!=="none"&&!el.classList.contains("min");}).length,models:o.subObjs.filter(function(q){return q.holder.children.length>0;}).length,missing:missing};};
    if(missing.length&&window.console)console.warn("SimbaFront "+id+": no coordinates yet for",missing.join(", "),"- placed near the middle");
    return api;}
  var made={};
  return{has:function(id){return !!DATA[id]&&!!REGIONS[id];},get:function(id){if(!(id in made))made[id]=makeRegion(id);return made[id];},ids:Object.keys(DATA)};
};
