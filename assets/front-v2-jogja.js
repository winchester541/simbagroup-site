/* Simba Trip front v2: Jogja region module (detailed landmarks, real outline, 47-place layout).
   Loaded after first paint, or when Jogja first opens, by the front block in app.js. Needs window.THREE. */
window.SimbaFrontJogja=function(ctx){
  "use strict";
  var THREE=ctx.THREE,REGIONS=ctx.REGIONS,regionObjs=ctx.regionObjs,sfBake=ctx.sfBake,LOWFX=ctx.LOWFX,renderer=ctx.renderer,state=ctx.state,
      camLook=ctx.camLook,avatar=ctx.avatar,subPinEls=ctx.subPinEls,placePin=ctx.placePin,buildLandmark=ctx.buildLandmark,ORDER=ctx.ORDER,SF=ctx.SF;
  var PATHS={"Magelang":"M430,47 408,15 400,-9 399,-30 387,-41 379,-40 375,-48 377,-58 336,-70 331,-69 331,-64 325,-61 325,-55 330,-52 322,-42 293,-30 279,-17 263,-27 252,-24 248,-16 243,-15 240,-18 242,-12 234,-4 233,2 234,-11 224,-11 213,-18 210,-14 196,-17 185,-12 173,-14 166,-10 150,-9 113,-15 99,7 96,30 91,31 95,47 101,52 90,73 91,81 82,112 83,121 94,138 93,150 97,154 104,150 115,156 123,149 132,149 130,154 135,156 138,170 150,183 151,197 171,220 177,217 190,219 213,215 225,221 232,217 255,224 265,213 276,216 278,220 275,229 279,232 273,252 284,270 311,224 385,174 410,142 436,125 400,103 378,98 392,87 408,85 419,75 425,68 430,47Z","Sleman":"M501,379 510,373 521,372 524,350 522,346 518,350 515,346 511,350 509,344 504,337 495,333 492,326 476,323 476,301 456,210 456,191 449,167 448,149 436,125 410,142 385,174 311,224 284,270 271,268 249,276 248,284 242,284 234,301 237,306 236,315 239,317 238,331 252,350 245,357 249,365 255,357 264,355 267,348 270,352 276,347 284,346 290,338 296,338 299,342 299,350 292,357 298,381 306,380 306,376 311,374 313,377 318,368 322,373 322,356 335,358 335,352 346,345 351,326 355,326 354,322 360,326 368,326 369,330 374,329 379,334 387,334 391,342 395,339 397,345 397,341 401,338 405,343 407,337 414,340 414,370 420,371 422,385 426,384 428,377 435,377 434,373 442,373 443,370 449,369 455,376 458,372 465,374 467,367 477,372 492,371 493,377 501,379Z","Kota Yogyakarta":"M393,341 387,334 379,334 374,329 369,330 368,326 360,326 354,322 348,363 353,364 353,374 369,374 374,373 374,379 377,380 382,377 385,387 388,383 392,384 390,375 395,376 394,381 399,381 398,354 394,354 393,341Z","Bantul":"M393,341 400,379 394,381 395,376 390,375 392,384 388,383 387,387 385,382 381,382 384,382 382,377 374,379 374,373 353,374 353,365 348,363 347,358 352,347 353,324 346,345 335,352 335,358 322,356 322,373 318,368 313,377 311,374 306,376 306,380 298,381 292,357 299,350 299,342 296,338 290,338 284,346 276,347 270,352 267,348 262,357 255,357 249,365 247,378 238,384 270,410 284,432 285,448 281,464 270,460 262,464 248,492 233,509 223,513 284,535 343,552 334,535 337,525 353,524 356,520 356,517 352,518 356,511 352,506 364,513 367,504 379,512 393,511 393,501 415,504 425,496 434,498 434,485 439,481 444,485 440,493 444,499 446,490 454,487 453,492 458,495 451,500 464,502 460,499 462,496 459,487 464,484 463,477 473,479 474,474 477,473 481,433 463,431 458,419 460,418 455,410 469,388 474,385 498,385 502,381 493,377 492,371 477,372 467,367 465,374 458,372 455,376 449,369 443,370 442,373 434,373 435,377 428,377 426,384 422,385 420,371 414,370 414,340 407,337 405,343 401,338 397,341 397,345 395,339 393,341Z","Gunung Kidul":"M343,552 347,554 356,573 368,581 374,590 403,597 412,604 422,606 428,615 440,616 455,624 456,622 471,626 494,637 496,634 507,643 514,642 524,646 526,640 527,646 553,649 568,659 574,655 636,687 652,692 666,689 668,695 665,703 679,701 681,703 685,698 692,697 702,701 731,700 746,694 747,702 773,707 773,699 778,694 777,682 763,667 764,654 758,657 756,664 747,670 736,662 738,628 729,602 728,587 707,550 714,531 713,520 717,519 720,509 722,441 728,433 727,422 733,415 733,402 737,400 732,393 735,366 726,364 723,359 716,360 715,373 709,376 705,369 699,368 697,358 680,347 670,345 672,351 668,356 652,359 634,355 639,344 634,340 622,356 613,348 593,355 578,349 570,352 572,358 559,359 559,354 551,358 551,353 557,350 558,344 538,336 533,338 532,347 526,344 522,346 524,360 521,372 510,373 498,385 474,385 469,388 455,410 460,418 458,419 463,431 479,432 482,440 476,463 477,473 474,474 473,479 463,477 464,484 459,487 462,496 460,499 464,502 451,500 458,495 453,492 454,487 446,490 444,499 440,493 444,485 439,481 434,485 434,498 425,496 415,504 393,501 393,511 379,512 367,504 364,513 352,506 356,511 352,518 356,517 356,520 353,524 337,525 334,531 343,552Z","Kulon Progo":"M249,365 245,357 252,350 238,331 239,317 236,315 234,297 242,284 248,284 249,276 271,268 282,269 273,252 279,232 275,229 278,220 276,216 265,213 255,224 232,217 225,221 213,215 190,219 177,217 173,220 169,215 164,224 159,224 151,235 148,236 151,242 165,258 159,265 162,269 162,282 158,305 144,321 143,331 128,337 115,358 99,364 96,388 89,391 81,407 84,413 81,426 75,427 71,437 68,432 48,426 47,429 168,480 223,513 228,512 248,492 262,464 270,460 281,464 285,448 284,432 270,410 238,384 247,378 249,365Z"},COORD={"Borobudur":[-7.6079,110.2038],"Prambanan":[-7.752,110.4915],"Keraton Jogja":[-7.8053,110.3642],"Taman Sari":[-7.81,110.3594],"Malioboro":[-7.7926,110.3658],"Lava Tour Merapi":[-7.587,110.447],"Tebing Breksi":[-7.782,110.5042],"HeHa Sky View":[-7.8494,110.4773],"Obelix Hills":[-7.786,110.508],"Obelix Sea View":[-8.038,110.36],"Pinus Pengger":[-7.874,110.456],"Hutan Pinus Mangunan":[-7.9265,110.432],"Pantai Parangtritis":[-8.0247,110.329],"Pantai Timang":[-8.176,110.662],"Goa Jomblang":[-8.028,110.638],"Goa Pindul":[-7.93,110.65],"Bukit Bintang":[-7.843,110.476],"Alun-alun Kidul":[-7.8118,110.3633],"Pasar Beringharjo":[-7.7986,110.3652],"Museum Ullen Sentalu":[-7.598,110.423],"Bhumi Merapi":[-7.62,110.42],"Ibarbo Park":[-7.699,110.342],"Suraloka Interactive Zoo":[-7.625,110.41],"Ledok Sambi":[-7.648,110.425],"Ratu Boko":[-7.7705,110.4894],"Candi Ijo":[-7.7838,110.5118],"Pantai Indrayanti":[-8.1503,110.6125],"Pantai Drini":[-8.1385,110.5775],"Pantai Wediombo":[-8.189,110.709],"Pantai Sadranan":[-8.147,110.605],"Pantai Nglambor":[-8.146,110.6],"Pantai Siung":[-8.181,110.682],"Pantai Ngobaran":[-8.115,110.495],"Air Terjun Sri Gethuk":[-7.942,110.518],"Puncak Segoro":[-8.135,110.56],"Kalibiru":[-7.805,110.129],"Pule Payung":[-7.824,110.135],"Waduk Sermo":[-7.825,110.12],"Goa Kiskendo":[-7.724,110.112],"Museum Sonobudoyo":[-7.802,110.364],"Benteng Vredeburg":[-7.8003,110.3663],"Taman Pintar":[-7.8007,110.368],"Jogja Bay":[-7.748,110.418],"Candi Sambisari":[-7.7623,110.4472],"Candi Kalasan":[-7.7672,110.4725],"Candi Sari":[-7.7612,110.474],"HeHa Ocean View":[-8.07,110.42]};
  var R=REGIONS.jogja,K=0.036,CX=400,CY=369,TOP=1.05,BASE=-0.62;
  var CITY=["Keraton Jogja","Taman Sari","Malioboro","Pasar Beringharjo","Alun-alun Kidul","Museum Sonobudoyo","Benteng Vredeburg","Taman Pintar"];
  var HERO={"Borobudur":"borobudur","Prambanan":"prambanan","Lava Tour Merapi":"merapi","Keraton Jogja":"keraton","Tebing Breksi":"breksi","Ratu Boko":"ratuboko"};
  /* match place names from the live data to the research names, so renamed or newly added places still find their spot and model */
  (function(){function nz(x){return String(x).toLowerCase().replace(/\(.*?\)/g,"").replace(/[^a-z0-9]/g,"");}
    var keys=Object.keys(COORD),dn=[R.main.name].concat(R.subs.map(function(s){return s.name;}));
    dn.forEach(function(nm){if(COORD[nm])return;var n=nz(nm),hit=null;
      keys.forEach(function(k){var kn=nz(k);if(!hit&&(kn===n||(Math.min(kn.length,n.length)>=6&&(kn.indexOf(n)>=0||n.indexOf(kn)>=0))))hit=k;});
      if(!hit)return;COORD[nm]=COORD[hit];if(HERO[hit]&&!HERO[nm])HERO[nm]=HERO[hit];var ci=CITY.indexOf(hit);if(ci>=0&&dn.indexOf(hit)<0)CITY[ci]=nm;});
    CITY=CITY.filter(function(nm){return dn.indexOf(nm)>=0;});})();
  var HSCALE={borobudur:0.92,prambanan:0.78,merapi:1,keraton:0.55,breksi:0.68,ratuboko:0.62};
  var REG_COL={"Magelang":0x74c75a,"Sleman":0x5fb85a,"Kota Yogyakarta":0xf2e3b4,"Bantul":0x8fd66a,"Gunung Kidul":0xc9bfa3,"Kulon Progo":0x3e7d46};
  function pj(ll){return[(ll[1]-109.95)/0.91*800,(-7.40-ll[0])*879.1];}
  function loc(px){return[(px[0]-CX)*K,(px[1]-CY)*K];}
  function parse(d){return d.split("M").map(function(s){return s.replace(/Z/g,"").trim();}).filter(Boolean)
    .map(function(s){return s.split(/\s+/).map(function(p){return p.split(",").map(Number);}).filter(function(p){return p.length===2&&!isNaN(p[0]);});})
    .filter(function(p){return p.length>3;});}
  function pip(pt,poly){var c=false;for(var i=0,j=poly.length-1;i<poly.length;j=i++){var a=poly[i],b=poly[j];
    if((a[1]>pt[1])!==(b[1]>pt[1])&&pt[0]<(b[0]-a[0])*(pt[1]-a[1])/(b[1]-a[1])+a[0])c=!c;}return c;}
  var polys={};Object.keys(PATHS).forEach(function(k){polys[k]=parse(PATHS[k]).map(function(p){return p.map(loc);});});
  function inJogja(x,z){return Object.keys(polys).some(function(k){return polys[k].some(function(p){return pip([x,z],p);});});}
  var seed=7;function rnd(){seed=(seed*16807)%2147483647;return(seed-1)/2147483646;}

  /* ---- small helpers for the detailed builders ---- */
  var MC={};function cm(c){return MC[c]||(MC[c]=new THREE.MeshStandardMaterial({color:c,roughness:0.85,metalness:0}));}
  function G(){return new THREE.Group();}
  function P(par,geo,c,x,y,z,ry,rx,rz){var m=new THREE.Mesh(geo,cm(c));m.position.set(x||0,y||0,z||0);m.rotation.set(rx||0,ry||0,rz||0);m.castShadow=true;m.receiveShadow=true;par.add(m);return m;}
  function bx(w,h,d){return new THREE.BoxGeometry(w,h,d);}
  function cy(rt,rb,h,s){return new THREE.CylinderGeometry(rt,rb,h,s||16);}
  function mtx(x,y,z,ry,s,rx,rz){var o=new THREE.Object3D();o.position.set(x,y,z);o.rotation.set(rx||0,ry||0,rz||0);if(s!=null)o.scale.setScalar(s);o.updateMatrix();return o.matrix.clone();}
  function comp(fn){var g=G();fn(g);var b=sfBake(g);var geo=b.children[0].geometry;return geo;}
  function inst(geo,ms){var m=new THREE.InstancedMesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:0.85}),ms.length);
    ms.forEach(function(M,i){m.setMatrixAt(i,M);});m.castShadow=!LOWFX;m.receiveShadow=true;m.userData.sfKeep=true;return m;}
  function stepPts(w,n,j){var h=w/2,q=[[h-n*j,h]];for(var k=1;k<=n;k++){q.push([h-(n-k+1)*j,h-k*j]);q.push([h-(n-k)*j,h-k*j]);}
    var pts=[];for(var r=0;r<4;r++)q.forEach(function(p){var x=p[0],y=p[1];for(var t=0;t<r;t++){var nx=y,ny=-x;x=nx;y=ny;}pts.push([x,y]);});return pts;}
  function shapeOf(pts){var s=new THREE.Shape();pts.forEach(function(p,i){i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]);});s.closePath();return s;}
  function slab(shape,h,bev){var g=new THREE.ExtrudeGeometry(shape,{depth:h,bevelEnabled:bev>0,bevelThickness:bev||0,bevelSize:bev||0,bevelSegments:1,curveSegments:6});
    g.rotateX(-Math.PI/2);g.translate(0,bev||0,0);return g;}
  function ringWall(w,n,j,t,h){var s=shapeOf(stepPts(w,n,j)),inner=stepPts(w-2*t,n,j).reverse();var hp=new THREE.Path();
    inner.forEach(function(p,i){i?hp.lineTo(p[0],p[1]):hp.moveTo(p[0],p[1]);});hp.closePath();s.holes.push(hp);return slab(s,h,0);}

  /* ================= detailed landmarks: lod 0 close, 1 region open, 2 overview ================= */
  var B={};
  B.borobudur=function(lod){
    var g=G(),N=[5,3,1][lod],J=0.07,ST=0x9d968b,STL=0xc9c1b3,STD=0x7d766c,STR=0x8f887d;
    P(g,bx(5.2,0.08,5.2),0x8fd46a,0,0.04,0);
    P(g,slab(shapeOf(stepPts(4.0,3,0.12)),0.22,lod<2?0.015:0),0xa8a196,0,0.08,0);
    var y=0.3,W=[3.6,3.18,2.76,2.34,1.92],nicheMs=[],panelMs=[];
    W.forEach(function(w,i){
      P(g,slab(shapeOf(stepPts(w,N,J)),0.2,lod<2?0.012:0),i%2?ST:0xa8a196,0,y,0);
      if(lod<2)P(g,ringWall(w,N,J,0.045,0.11),STL,0,y+0.2,0);
      if(lod===0){
        var straight=w-2*N*J-0.06,cnt=Math.floor(straight/0.085);
        for(var sd=0;sd<4;sd++)for(var k=0;k<cnt;k++){var u=-straight/2+(k+0.5)*straight/cnt;
          var x=sd===0?u:sd===2?-u:(sd===1?w/2:-w/2),z=sd===0?w/2:sd===2?-w/2:(sd===1?-u:u);
          nicheMs.push(mtx(x,y+0.24,z,sd*Math.PI/2));
          if(i<4){panelMs.push(mtx(x*0.995,y+0.07,z*0.995,sd*Math.PI/2));panelMs.push(mtx(x*0.995,y+0.14,z*0.995,sd*Math.PI/2));}}
      }
      y+=0.2;
    });
    if(lod===0){
      g.add(inst(comp(function(n){P(n,bx(0.06,0.07,0.035),STR,0,0,0.012);P(n,bx(0.035,0.045,0.02),0x5f584f,0,-0.004,0.022);
        P(n,new THREE.ConeGeometry(0.03,0.05,4),STL,0,0.06,0.012,Math.PI/4);P(n,new THREE.SphereGeometry(0.011,8,6),0xb8ae9e,0,0.004,0.028);}),nicheMs));
      g.add(inst(comp(function(n){P(n,bx(0.075,0.055,0.012),0xb3aa9b,0,0,0.006);P(n,bx(0.06,0.04,0.006),0x938a7d,0,0,0.013);}),panelMs));
    }
    var yt=y,rOut=2.12,rIn=W[4]/2-0.02,S=[44,16,1][lod];
    for(var sd=0;sd<4;sd++){var side=G();side.rotation.y=sd*Math.PI/2;g.add(side);
      if(lod===2){var ramp=P(side,bx(0.22,0.05,rOut-rIn+0.1),STD,0,yt/2,(rOut+rIn)/2);ramp.rotation.x=-Math.atan2(yt,rOut-rIn);continue;}
      for(var s=0;s<S;s++){var hh=0.05+(yt-0.05)*(s+1)/S,zz=rOut-s*(rOut-rIn)/S;P(side,bx(0.24,hh,(rOut-rIn)/S+0.004),s%2?0x8f877c:STD,0,hh/2,zz);}
      if(lod===0)W.forEach(function(w,i){var gy=0.3+i*0.2+0.2,gz=w/2;
        P(side,bx(0.04,0.2,0.05),STL,-0.15,gy+0.1,gz);P(side,bx(0.04,0.2,0.05),STL,0.15,gy+0.1,gz);P(side,bx(0.36,0.05,0.06),STL,0,gy+0.22,gz);
        P(side,new THREE.ConeGeometry(0.06,0.1,4),STR,0,gy+0.3,gz,Math.PI/4);});
    }
    var segs=[64,40,20][lod],RAD=[0.92,0.74,0.56],RS=[0.84,0.66,0.48],CNT=lod===2?[16,12,8]:[32,24,16];
    var stupa=lod===0?comp(function(n){P(n,bx(0.1,0.03,0.1),STL,0,0.015,0);P(n,cy(0.055,0.06,0.025,8),ST,0,0.04,0);
        P(n,new THREE.SphereGeometry(0.046,12,8,0,Math.PI*2,0,Math.PI/2),0x4f4943,0,0.05,0);
        for(var row=0;row<4;row++){var el=0.15+row*0.33,rr=0.056*Math.cos(el),yy=0.052+0.056*Math.sin(el),cnt2=16-row*2;
          for(var k=0;k<cnt2;k++){var a=(k+(row%2)*0.5)/cnt2*Math.PI*2;var d=P(n,bx(0.018,0.018,0.008),STL,Math.sin(a)*rr,yy,Math.cos(a)*rr,a);d.rotation.z=Math.PI/4;d.rotation.order="YXZ";d.rotation.x=-el;}}
        P(n,bx(0.03,0.02,0.03),STL,0,0.115,0);P(n,new THREE.ConeGeometry(0.012,0.06,8),ST,0,0.15,0);})
      :lod===1?comp(function(n){P(n,bx(0.1,0.03,0.1),STL,0,0.015,0);P(n,new THREE.SphereGeometry(0.056,12,6,0,Math.PI*2,0,Math.PI/2),STL,0,0.03,0);P(n,new THREE.ConeGeometry(0.012,0.07,6),ST,0,0.12,0);})
      :comp(function(n){P(n,new THREE.ConeGeometry(0.06,0.11,6),STL,0,0.055,0);});
    var ms=[];
    RAD.forEach(function(rr,i){P(g,cy(rr,rr+0.02,0.07,segs),i%2?STL:ST,0,yt+0.035,0);yt+=0.07;
      for(var k=0;k<CNT[i];k++){var a=k/CNT[i]*Math.PI*2+(i%2)*0.1;ms.push(mtx(Math.cos(a)*RS[i],yt,Math.sin(a)*RS[i],-a));}});
    g.add(inst(stupa,ms));
    var cs=[48,24,12][lod];
    P(g,cy(0.34,0.36,0.06,cs),STL,0,yt+0.03,0);P(g,new THREE.SphereGeometry(0.3,cs,Math.round(cs/2),0,Math.PI*2,0,Math.PI/2),STL,0,yt+0.06,0);
    P(g,bx(0.12,0.08,0.12),ST,0,yt+0.4,0);P(g,cy(0.05,0.07,0.12,cs/2),ST,0,yt+0.5,0);
    if(lod<2)[0.62,0.7,0.78].forEach(function(yy,i){P(g,cy(0.08-i*0.018,0.08-i*0.018,0.018,cs/2),ST,0,yt+yy,0);});
    P(g,new THREE.ConeGeometry(0.035,0.25,cs/2),STD,0,yt+0.92,0);
    return {g:g,h:yt+1.05};
  };
  function candiTower(g,x,z,h,w,lod,ry){
    var t=G();t.position.set(x,0,z);t.rotation.y=ry||0;g.add(t);var C1=0x8c8378,C2=0xa39b90,C3=0x7a7168;
    P(t,bx(w*1.7,h*0.08,w*1.7),C2,0,h*0.04,0);P(t,bx(w*1.45,h*0.06,w*1.45),C1,0,h*0.11,0);
    var st=P(t,bx(w*0.32,h*0.06,w*0.45),C3,0,h*0.07,w*0.95);
    var y=h*0.14;P(t,bx(w,h*0.26,w),C2,0,y+h*0.13,0);
    if(lod<2)for(var s=0;s<4;s++){var dr=G();dr.rotation.y=s*Math.PI/2;t.add(dr);P(dr,bx(w*0.3,h*0.16,0.02),0x4a443e,0,y+h*0.09,w/2+0.005);
      P(dr,bx(w*0.42,h*0.04,0.03),C1,0,y+h*0.2,w/2+0.01);if(lod===0){P(dr,bx(w*0.08,h*0.2,0.025),C1,-w*0.25,y+h*0.12,w/2+0.01);P(dr,bx(w*0.08,h*0.2,0.025),C1,w*0.25,y+h*0.12,w/2+0.01);}}
    y+=h*0.26;var T=[6,5,3][lod],ww=w*1.02,ratna=lod===0?comp(function(n){P(n,cy(0.5,0.6,0.4,8),C1,0,0.2,0);P(n,new THREE.SphereGeometry(0.42,10,8),C2,0,0.62,0);P(n,new THREE.ConeGeometry(0.22,0.6,8),C3,0,1.05,0);})
      :comp(function(n){P(n,new THREE.ConeGeometry(0.5,1.3,6),C1,0,0.65,0);});
    var ms=[];
    for(var i=0;i<T;i++){var th=h*0.075;P(t,bx(ww,th,ww),i%2?C1:C2,0,y+th/2,0);
      var rs=w*0.07*Math.pow(0.86,i),pts=lod===0?[[1,1],[1,-1],[-1,1],[-1,-1],[0,1],[0,-1],[1,0],[-1,0],[0.5,1],[-0.5,1],[0.5,-1],[-0.5,-1]]:lod===1?[[1,1],[1,-1],[-1,1],[-1,-1],[0,1],[0,-1],[1,0],[-1,0]]:[[1,1],[1,-1],[-1,1],[-1,-1]];
      pts.forEach(function(p){ms.push(mtx(p[0]*ww*0.45,y+th,p[1]*ww*0.45,0,rs));});
      y+=th;ww*=0.8;}
    t.add(inst(ratna,ms));
    P(t,cy(ww*0.25,ww*0.4,h*0.06,lod===0?12:6),C1,0,y+h*0.03,0);P(t,new THREE.ConeGeometry(ww*0.2,h*0.16,lod===0?12:6),C3,0,y+h*0.14,0);
    return y+h*0.22;
  }
  B.prambanan=function(lod){
    var g=G();P(g,bx(4.6,0.06,4.6),0x8fd46a,0,0.03,0);P(g,bx(3.5,0.1,3.5),0xd9cdb8,0,0.11,0);P(g,bx(2.0,0.16,2.0),0xcfc2aa,0,0.24,0);
    if(lod<2){for(var s=0;s<4;s++){var wl=G();wl.rotation.y=s*Math.PI/2;g.add(wl);P(wl,bx(0.8,0.12,0.04),0x9a9185,-0.55,0.38,1.0);P(wl,bx(0.8,0.12,0.04),0x9a9185,0.55,0.38,1.0);
      P(wl,bx(0.22,0.26,0.08),0x8c8378,0,0.43,1.0);P(wl,new THREE.ConeGeometry(0.12,0.16,4),0x7a7168,0,0.64,1.0,Math.PI/4);}}
    if(lod<2){var per=lod===0?comp(function(n){P(n,bx(0.11,0.03,0.11),0x9a9185,0,0.015,0);P(n,bx(0.075,0.07,0.075),0xa39b90,0,0.065,0);
        P(n,bx(0.07,0.02,0.07),0x8c8378,0,0.11,0);P(n,bx(0.055,0.02,0.055),0xa39b90,0,0.13,0);P(n,bx(0.04,0.02,0.04),0x8c8378,0,0.15,0);
        [[1,1],[1,-1],[-1,1],[-1,-1]].forEach(function(q){P(n,new THREE.ConeGeometry(0.009,0.03,6),0x7a7168,q[0]*0.03,0.135,q[1]*0.03);});
        P(n,new THREE.ConeGeometry(0.018,0.06,8),0x7a7168,0,0.19,0);P(n,bx(0.03,0.045,0.005),0x4a443e,0,0.06,0.038);})
      :comp(function(n){P(n,bx(0.08,0.08,0.08),0xa39b90,0,0.04,0);P(n,new THREE.ConeGeometry(0.06,0.1,4),0x7a7168,0,0.13,0,Math.PI/4);});
      var ms=[],ROWS=[[1.12,44],[1.27,52],[1.42,60],[1.57,68]];
      ROWS.forEach(function(rw){var hs=rw[0],per4=rw[1]/4;for(var s=0;s<4;s++)for(var k=0;k<per4;k++){var u=-hs+(k+0.5)*2*hs/per4;
        if(Math.abs(u)<0.16)continue;var x=s===0?u:s===2?-u:(s===1?hs:-hs),z=s===0?hs:s===2?-hs:(s===1?-u:u);ms.push(mtx(x,0.16,z,s*Math.PI/2));}});
      g.add(inst(per,ms));}
    var top=0.32,H=0;
    H=Math.max(H,candiTower(g,0,-0.3,1.9,0.36,lod));candiTower(g,-0.6,-0.3,1.3,0.26,lod);candiTower(g,0.6,-0.3,1.3,0.26,lod);
    candiTower(g,0,0.48,0.95,0.22,lod,Math.PI);candiTower(g,-0.6,0.48,0.85,0.2,lod,Math.PI);candiTower(g,0.6,0.48,0.85,0.2,lod,Math.PI);
    if(lod<2){candiTower(g,-0.86,0.09,0.6,0.15,lod,Math.PI/2);candiTower(g,0.86,0.09,0.6,0.15,lod,-Math.PI/2);}
    g.children.forEach(function(c){if(c.isGroup)c.position.y+=top;});
    return {g:g,h:top+H};
  };
  B.merapi=function(lod){
    var g=G(),Rn=[144,64,24][lod],Qn=[36,16,6][lod],H=3.1,rb=4.2,rc=0.42,pos=[],col=[],idx=[];
    var cG=new THREE.Color(0x6aa84f),cM=new THREE.Color(0x8b7a5e),cT=new THREE.Color(0x6b6460),cL=new THREE.Color(0x4f3a2e),tmp=new THREE.Color();
    for(var q=0;q<=Qn;q++){var t=q/Qn;for(var r=0;r<Rn;r++){var a=r/Rn*Math.PI*2;
      var rad=rc+(rb-rc)*Math.pow(t,0.85)+(lod<2?0.12*Math.sin(a*11+t*5)*t+0.06*Math.sin(a*23)*t:0);
      var y=H*Math.pow(1-t,1.55)+(lod<2?0.09*(1-t)*t*4*Math.sin(a*9+1.3):0);
      pos.push(Math.cos(a)*rad,y,Math.sin(a)*rad);
      var hy=y/H;tmp.copy(cG).lerp(cM,Math.min(1,Math.max(0,(hy-0.18)*2.2)));if(hy>0.62)tmp.lerp(cT,(hy-0.62)/0.38);
      var lava=Math.exp(-Math.pow(((a-2.3+Math.PI*2)%(Math.PI*2))-0,2)*30)+Math.exp(-Math.pow(a-2.75,2)*40);if(hy>0.15&&lod<2)tmp.lerp(cL,Math.min(0.85,lava*0.9));
      col.push(tmp.r,tmp.g,tmp.b);}}
    for(q=0;q<Qn;q++)for(r=0;r<Rn;r++){var a0=q*Rn+r,a1=q*Rn+(r+1)%Rn,b0=a0+Rn,b1=a1+Rn;idx.push(a0,a1,b0,a1,b1,b0);}
    var geo=new THREE.BufferGeometry();geo.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));geo.setAttribute("color",new THREE.Float32BufferAttribute(col,3));
    geo.setIndex(idx);geo.computeVertexNormals();
    var m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:0.9,flatShading:lod>0}));m.castShadow=!LOWFX;m.receiveShadow=true;m.userData.sfKeep=true;g.add(m);
    var cr=P(g,new THREE.CylinderGeometry(rc*0.9,rc*0.3,0.3,[32,16,8][lod]),0x3f3a36,0,H-0.1,0);
    var smoke=new THREE.MeshStandardMaterial({color:0xffffff,roughness:1,transparent:true,opacity:0.85});
    for(var i=0;i<[6,4,3][lod];i++){var s=new THREE.Mesh(new THREE.IcosahedronGeometry(0.28+i*0.07,lod===0?2:1),smoke);s.position.set(0.25*i,H+0.25+i*0.22,-0.08*i);s.userData.sfKeep=true;g.add(s);}
    return {g:g,h:H+1.2};
  };
  function joglo(par,x,z,w,d,lod,roof,ry){
    var j=G();j.position.set(x,0,z);j.rotation.y=ry||0;par.add(j);var RF=roof||0x3f4a3c;
    P(j,bx(w,0.06,d),0xf3ede0,0,0.03,0);
    var cols=lod===0?[[0.2,0.2],[-0.2,0.2],[0.2,-0.2],[-0.2,-0.2],[0.45,0.45],[-0.45,0.45],[0.45,-0.45],[-0.45,-0.45],[0,0.45],[0,-0.45],[0.45,0],[-0.45,0]]:[[0.4,0.4],[-0.4,0.4],[0.4,-0.4],[-0.4,-0.4]];
    cols.forEach(function(c){P(j,cy(0.012*w,0.012*w,0.28,lod===0?8:5),0x6b4a2e,c[0]*w,0.2,c[1]*d);});
    var r1=P(j,new THREE.CylinderGeometry(0.5,0.78,0.13,4),RF,0,0.4,0,Math.PI/4);r1.scale.set(w*1.0,1,d*1.0);
    var r2=P(j,new THREE.CylinderGeometry(0.16,0.5,0.22,4),RF,0,0.57,0,Math.PI/4);r2.scale.set(w,1,d);
    P(j,bx(w*0.24,0.04,0.03),0xd4a017,0,0.7,0);
    if(lod===0){var ms=[];for(var k=0;k<10;k++){var u=-0.5+(k+0.5)/10;ms.push(mtx(u*w*1.0,0.41,d*0.5,0,null,0.55));ms.push(mtx(u*w*1.0,0.41,-d*0.5,0,null,-0.55));}
      j.add(inst(comp(function(n){P(n,bx(0.03*w,0.012,0.2*d),0x334033,0,0,0);}),ms));}
    return j;
  }
  B.keraton=function(lod){
    var g=G();P(g,bx(3.2,0.06,4.2),0xe9dfc4,0,0.03,0);
    P(g,bx(2.2,0.04,1.2),0xead9a8,0,0.07,-1.4);
    [-0.45,0.45].forEach(function(x){var tr=G();tr.position.set(x,0.09,-1.4);g.add(tr);P(tr,cy(0.05,0.07,0.35,8),0x7a4e2c,0,0.18,0);
      [[0,0.55,0,0.36],[0.2,0.48,0.1,0.25],[-0.2,0.5,-0.08,0.26],[0.05,0.66,-0.1,0.22]].forEach(function(b){P(tr,new THREE.IcosahedronGeometry(b[3],lod===0?1:0),0x2f8a45,b[0],b[1],b[2]);});
      if(lod===0)for(var k=0;k<16;k++){var a=k/16*Math.PI*2;P(tr,bx(0.015,0.12,0.015),0xffffff,Math.cos(a)*0.3,0.06,Math.sin(a)*0.3);}});
    var wall=function(w,d,zc){var t=0.05;P(g,bx(w,0.16,t),0xfbf8f0,0,0.14,zc-d/2);P(g,bx(w,0.16,t),0xfbf8f0,0,0.14,zc+d/2);P(g,bx(t,0.16,d),0xfbf8f0,-w/2,0.14,zc);P(g,bx(t,0.16,d),0xfbf8f0,w/2,0.14,zc);
      P(g,bx(0.3,0.26,0.08),0xfbf8f0,0,0.19,zc-d/2);P(g,new THREE.CylinderGeometry(0.06,0.2,0.12,4),0x3f4a3c,0,0.37,zc-d/2,Math.PI/4);};
    wall(2.6,1.0,-0.3);wall(2.6,1.2,0.85);
    joglo(g,0,-0.55,1.1,0.55,lod);joglo(g,0,-0.1,0.6,0.45,lod);joglo(g,0,0.75,0.95,0.7,lod);joglo(g,-0.8,0.95,0.5,0.4,lod);joglo(g,0.8,0.95,0.5,0.4,lod);
    if(lod<2){joglo(g,-0.8,0.45,0.45,0.35,lod,0x4a3a2c);joglo(g,0.8,0.45,0.45,0.35,lod,0x4a3a2c);}
    return {g:g,h:1.1};
  };
  B.breksi=function(lod){
    var g=G(),L=[5,4,3][lod];
    for(var i=0;i<L;i++){var s=new THREE.Shape(),n=[40,20,10][lod],rr=1.4-i*0.22;
      for(var k=0;k<=n;k++){var a=k/n*Math.PI*2,r2=rr*(1+0.08*Math.sin(a*5+i)+(lod===0?0.03*Math.sin(a*17):0));var x=Math.cos(a)*r2*1.25,y=Math.sin(a)*r2*0.9;k?s.lineTo(x,y):s.moveTo(x,y);}
      P(g,slab(s,0.26,lod<2?0.02:0),i%2?0xefe1c2:0xe2cfa6,0,i*0.26,-i*0.06);}
    if(lod<2){var pts=[];for(var k=0;k<=24;k++){var t=k/24;pts.push(new THREE.Vector3(-1.2+t*2.4,0.25+Math.sin(t*Math.PI*3)*0.12+t*0.25,1.2-0.06+Math.sin(t*Math.PI*2)*0.05));}
      var cur=new THREE.CatmullRomCurve3(pts);P(g,new THREE.TubeGeometry(cur,lod===0?180:50,0.05,lod===0?10:5,false),0xc9a86b,0,0,0);
      P(g,new THREE.SphereGeometry(0.1,lod===0?14:8,lod===0?10:6),0xc9a86b,1.22,0.52,1.16);P(g,new THREE.ConeGeometry(0.05,0.16,6),0xc9a86b,1.33,0.56,1.16,0,0,-Math.PI/2);
      for(var st=0;st<(lod===0?16:6);st++)P(g,bx(0.22,0.04,0.08),0xd9c9a3,-0.9,0.04+st*(1.3/(lod===0?16:6)),0.9-st*(0.9/(lod===0?16:6)));}
    if(lod===0)for(var row=0;row<5;row++)P(g,new THREE.CylinderGeometry(0.55+row*0.14,0.55+row*0.14,0.06,40,1,false,-0.6,1.2),0xd9c9a3,0.3,L*0.26+0.03+row*0.0,-0.3+row*0.0).scale.set(1,1+row*0.0,1);
    if(lod===0){var ms=[];for(var k=0;k<120;k++){var a=rnd()*Math.PI*2,lv=Math.floor(rnd()*L),rr=(1.4-lv*0.22)*1.2;ms.push(mtx(Math.cos(a)*rr*1.04,lv*0.26+0.13,Math.sin(a)*rr*0.75,-a+Math.PI/2));}
      g.add(inst(comp(function(n){P(n,bx(0.02,0.2,0.04),0xcbb68d,0,0,0);}),ms));}
    return {g:g,h:L*0.26+0.4};
  };
  function paduraksa(par,x,z,w,lod){var gg=G();gg.position.set(x,0,z);par.add(gg);var C=0x8c8378;
    P(gg,bx(0.07,0.34,0.12),C,-w/2,0.17,0);P(gg,bx(0.07,0.34,0.12),C,w/2,0.17,0);P(gg,bx(w+0.12,0.08,0.14),0xa39b90,0,0.38,0);
    var y=0.42;for(var i=0;i<(lod===0?3:lod===1?2:1);i++){P(gg,bx(w+0.04-i*0.08,0.05,0.12-i*0.02),i%2?C:0xa39b90,0,y+0.025,0);y+=0.05;}
    if(lod===0)[-1,1].forEach(function(s){P(gg,new THREE.ConeGeometry(0.02,0.07,8),0x7a7168,s*(w/2),y+0.03,0);});return gg;}
  B.ratuboko=function(lod){
    var g=G();P(g,bx(3.6,0.1,3.0),0x9ccc6a,0,0.05,0);P(g,bx(3.2,0.18,1.0),0xa8a196,0,0.19,-0.6);P(g,bx(3.4,0.12,1.4),0xb3ac9f,0,0.16,0.7);
    var lower=G();lower.position.set(0,0.22,0.15);g.add(lower);[-0.32,0,0.32].forEach(function(x,i){paduraksa(lower,x,0,i===1?0.18:0.14,lod);});
    var upper=G();upper.position.set(0,0.28,-0.25);g.add(upper);[-0.6,-0.3,0,0.3,0.6].forEach(function(x,i){paduraksa(upper,x,0,i===2?0.18:0.14,lod);});
    if(lod<2){[[-1.4,-0.2,1.2,0.06],[1.4,-0.2,1.2,0.06]].forEach(function(f){P(g,bx(0.06,0.14,f[2]),0x8c8378,f[0],0.28,f[1]);});
      P(g,bx(0.7,0.14,0.5),0xa39b90,-1.0,0.35,-0.75);P(g,bx(0.5,0.18,0.5),0x9a9185,1.0,0.37,-0.7);
      for(var s=0;s<(lod===0?10:4);s++)P(g,bx(0.3,0.03,0.06),0x9a9185,0,0.03+s*0.025,1.25-s*0.06);}
    if(lod===0){var ms=[];for(var k=0;k<60;k++){ms.push(mtx(-1.6+k*0.054,0.22,1.35,0));}g.add(inst(comp(function(n){P(n,bx(0.05,0.08,0.05),0x8c8378,0,0,0);}),ms));}
    return {g:g,h:0.95};
  };
  function tugu(par,x,z,s){var t=G();t.position.set(x,0,z);t.scale.setScalar(s);par.add(t);
    P(t,bx(0.5,0.2,0.5),0xffffff,0,0.1,0);P(t,cy(0.11,0.17,0.9,12),0xfbfaf5,0,0.65,0);P(t,new THREE.SphereGeometry(0.15,14,10),0xfff6dc,0,1.15,0);
    var sp=P(t,new THREE.ConeGeometry(0.08,0.5,12),0xffc531,0,1.5,0);sp.material=new THREE.MeshStandardMaterial({color:0xffc531,roughness:0.35,metalness:0.4,emissive:0x8a5c00,emissiveIntensity:0.3});
    return t;}
  function build(kind,lod){var r=B[kind](lod);var baked=sfBake(r.g,{cast:!LOWFX});baked.userData.h=r.h;
    var tris=0;baked.traverse(function(o){if(o.isMesh){var n=(o.geometry.index?o.geometry.index.count:o.geometry.attributes.position.count)/3;tris+=o.isInstancedMesh?n*o.count:n;}});
    baked.userData.tris=tris;return baked;}

  /* ================= layout of all 47 places ================= */
  var names=[R.main.name].concat(R.subs.map(function(s){return s.name;}));
  var tuguL=loc(pj([-7.783,110.367])),RR=2.05,cityIdx=0,place={};
  /* city places sit on a ring around Tugu, in the order of their real bearing from Tugu, spread evenly from south-west round to south-east */
  var CITYA={};(function(){var tp=pj([-7.783,110.367]);var L=CITY.map(function(nm){var c=pj(COORD[nm]);return{nm:nm,a:Math.atan2(c[1]-tp[1],c[0]-tp[0])};});
    L.sort(function(x,y){return y.a-x.a;});L.forEach(function(q,i){CITYA[q.nm]=Math.PI*0.5+(i-(L.length-1)/2)*(Math.PI*2/L.length);});})();
  names.forEach(function(nm){var c=COORD[nm],p;
    if(CITY.indexOf(nm)>=0){var a=CITYA[nm];p=[tuguL[0]+Math.cos(a)*RR,tuguL[1]+Math.sin(a)*RR];}
    else if(c)p=loc(pj(c));else{p=[tuguL[0]+(rnd()-0.5)*6,tuguL[1]+(rnd()-0.5)*6];}
    place[nm]=p;});
  /* spread crowded spots (the Prambanan cluster) a little, staying close to the real spot and inside the region */
  (function relax(){var FR={borobudur:2.1,prambanan:2.3,merapi:4.2,keraton:2.1,breksi:1.8,ratuboko:1.8};
    var items=names.filter(function(nm){return CITY.indexOf(nm)<0;}).map(function(nm){var k=HERO[nm],soon=nm!==R.main.name&&(R.subs.filter(function(x){return x.name===nm;})[0]||{}).soon;
      return {nm:nm,p:place[nm],o:place[nm].slice(),r:k?FR[k]*HSCALE[k]*0.92:soon?0.38:0.8,fixed:false};});
    items.push({nm:"_kota",p:tuguL,o:tuguL,r:RR+0.75,fixed:true});
    for(var it=0;it<90;it++){for(var i=0;i<items.length;i++)for(var j=i+1;j<items.length;j++){var a=items[i],b=items[j],dx=b.p[0]-a.p[0],dz=b.p[1]-a.p[1],d=Math.hypot(dx,dz)||0.001,m=a.r+b.r;
      if(d<m){var push=(m-d)/2,ux=dx/d,uz=dz/d,wa=a.fixed?0:b.fixed?1:0.5,wb=1-wa;if(a.fixed)wb=1;
        var na=[a.p[0]-ux*push*2*wa,a.p[1]-uz*push*2*wa],nb=[b.p[0]+ux*push*2*wb,b.p[1]+uz*push*2*wb];
        if(!a.fixed&&inJogja(na[0],na[1]))a.p=na;if(!b.fixed&&inJogja(nb[0],nb[1]))b.p=nb;}}
      items.forEach(function(q){if(!q.fixed){q.p=[q.p[0]+(q.o[0]-q.p[0])*0.02,q.p[1]+(q.o[1]-q.p[1])*0.02];}});}
    items.forEach(function(q){if(!q.fixed)place[q.nm]=q.p;});})();
  var api={TOP:TOP,place:place,heroes:[],built:false,sel:null,stats:{}};
  var o=regionObjs.jogja;o.subGroup.position.y=TOP;
  o.subObjs.forEach(function(so,i){var p=place[R.subs[i].name];so.dx=p[0];so.dz=p[1];so.holder.position.set(p[0],0,p[1]);
    so.delay=Math.min(1400,Math.hypot(p[0]-tuguL[0],p[1]-tuguL[1])*70);so.scale=0.3;});
  var mp=place[R.main.name],mainHolder=new THREE.Group();mainHolder.position.set(mp[0],0,mp[1]);o.subGroup.add(mainHolder);
  o.subObjs.push({holder:mainHolder,dx:mp[0],dz:mp[1],delay:500,type:"borobudur",scale:1,built:true,sfMain:true});
  api.mainLocal=mp;

  function addHero(nm,kind,holder){
    var h={name:nm,kind:kind,holder:holder,lods:{},cur:-1,s:HSCALE[kind]};
    var mid=build(kind,1);mid.scale.setScalar(h.s);holder.add(mid);h.lods[1]=mid;h.cur=1;h.h=mid.userData.h*h.s;
    var blob=new THREE.Mesh(new THREE.CircleGeometry(1.6*h.s*(kind==="merapi"?2.6:1),24),new THREE.MeshBasicMaterial({color:0x0a3a30,transparent:true,opacity:0.18,depthWrite:false}));
    blob.rotation.x=-Math.PI/2;blob.position.y=0.015;holder.add(blob);api.heroes.push(h);return h;}
  function setLod(h,l){if(h.cur===l)return;
    if(!h.lods[l]){var t0=performance.now();var m=build(h.kind,l);m.scale.setScalar(h.s);h.holder.add(m);h.lods[l]=m;api.stats["build_"+h.kind+"_lod"+l+"_ms"]=Math.round(performance.now()-t0);}
    Object.keys(h.lods).forEach(function(k){h.lods[k].visible=(+k===l);});h.cur=l;renderer.shadowMap.needsUpdate=true;
    if(LOWFX&&l===1&&h.lods[0]){h.holder.remove(h.lods[0]);h.lods[0].traverse(function(x){if(x.geometry)x.geometry.dispose();});delete h.lods[0];}}
  function soonMarker(){var g=G();var m=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.09,0.5,8),cm(0xffffff));m.position.y=0.25;g.add(m);
    var f=new THREE.Mesh(new THREE.BoxGeometry(0.34,0.22,0.03),cm(0x12b5a5));f.position.set(0.17,0.45,0);g.add(f);return sfBake(g,{cast:false});}

  function buildPlateau(){
    var w=o.platWrap;
    Object.keys(polys).forEach(function(k){var shapes=polys[k].map(function(p){var s=new THREE.Shape();p.forEach(function(v,i){i?s.lineTo(v[0],-v[1]):s.moveTo(v[0],-v[1]);});s.closePath();return s;});
      var geo=new THREE.ExtrudeGeometry(shapes,{depth:TOP-BASE,bevelEnabled:true,bevelThickness:0.04,bevelSize:0.04,bevelSegments:1,curveSegments:1});geo.rotateX(-Math.PI/2);
      var m=new THREE.Mesh(geo,[new THREE.MeshStandardMaterial({color:REG_COL[k],roughness:0.9}),new THREE.MeshStandardMaterial({color:0xe3bf86,roughness:0.9})]);
      m.position.y=BASE-0.04;m.receiveShadow=true;m.castShadow=false;w.add(m);});
    var bg=G();Object.keys(polys).forEach(function(k){polys[k].forEach(function(p){for(var i=0;i<p.length;i++){var a=p[i],b=p[(i+1)%p.length],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);if(L<0.01)continue;
      var s=new THREE.Mesh(new THREE.BoxGeometry(L+0.06,0.035,0.085),cm(0xfff6dd));s.position.set((a[0]+b[0])/2,TOP+0.03,(a[1]+b[1])/2);s.rotation.y=-Math.atan2(dz,dx);bg.add(s);}});});
    w.add(sfBake(bg,{cast:false}));
    var ring=G();var d=new THREE.Mesh(new THREE.CylinderGeometry(RR+0.62,RR+0.7,0.12,48),cm(0xfff3d2));d.position.set(tuguL[0],TOP+0.06,tuguL[1]);ring.add(d);
    var tr=new THREE.Mesh(new THREE.TorusGeometry(RR+0.66,0.07,6,64),cm(0xffc531));tr.rotation.x=Math.PI/2;tr.position.set(tuguL[0],TOP+0.13,tuguL[1]);ring.add(tr);
    tugu(ring,tuguL[0],tuguL[1],0.62);ring.children[ring.children.length-1].position.y=TOP+0.12;
    w.add(sfBake(ring,{cast:!LOWFX}));
    var keep=[[tuguL[0],tuguL[1],RR+1.2]];names.forEach(function(nm){var p=place[nm];keep.push([p[0],p[1],HERO[nm]?api.footR(nm)*1.05:0.6]);});

    /* Jogja terrain per research 2026-12-24: Merapi north, Sleman rice apron,
       terracotta city basin, Menoreh hills west, Bantul lowland + Dlingo pines,
       pale Gunungkidul karst SE, black-sand west / white-cove east south coast. */
    (function jogjaTerrain(){
      var bg2=G();
      function bx2(c,w2,h2,d2,x,y,z,ry){var m=new THREE.Mesh(new THREE.BoxGeometry(w2,h2,d2),cm(c));
        m.position.set(x,y,z);m.rotation.y=ry||0;m.receiveShadow=true;bg2.add(m);return m;}
      function seg2(c,w2,a,b,y){var dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
        return bx2(c,L,0.05,w2,(a[0]+b[0])/2,y,(a[1]+b[1])/2,-Math.atan2(dz,dx));}
      function blob2(c,rx,ry,rz,x,y,z){var m=new THREE.Mesh(
        new THREE.SphereGeometry(1,LOWFX?10:18,LOWFX?7:11,0,Math.PI*2,0,Math.PI/2),cm(c));
        m.scale.set(rx,ry,rz);m.position.set(x,y,z);m.receiveShadow=true;bg2.add(m);return m;}
      function clearOf(x,z,r){return !keep.some(function(q){
        return (x-q[0])*(x-q[0])+(z-q[1])*(z-q[1])<Math.pow(q[2]+(r||0),2);});}
      var P0=function(nm){return place[nm]||tuguL;};
      /* south ocean + coast: black sand Glagah-Parangtritis, white coves east */
      bx2(0x0e7c86,36,0.06,9,0,TOP-0.55,14.6);
      bx2(0x083b5c,36,0.06,5,0,TOP-0.58,18.4);
      var coast=[[-12,5.9],[-8,6.2],[-4.5,6.6],[-2.4,7.0],[0.4,8.3],[2.85,9.8],[4.9,10.4],
        [6.5,10.9],[8.1,11.7],[9.6,12.1],[12,12.4]];
      for(var ci=0;ci<coast.length-1;ci++){
        seg2(coast[ci][0]<1?0x2b2b2e:0xf2e3c2,0.85,coast[ci],coast[ci+1],TOP-0.1);
        seg2(0xffffff,0.34,[coast[ci][0],coast[ci][1]+0.62],[coast[ci+1][0],coast[ci+1][1]+0.62],TOP-0.32);
        seg2(0xbfeef2,0.2,[coast[ci][0],coast[ci][1]+1.25],[coast[ci+1][0],coast[ci+1][1]+1.25],TOP-0.4);}
      /* Merapi lahar fans + grey gullies on south slope */
      var mer=P0("Lava Tour Merapi");
      [[-1.2,2.6],[0.4,3.1],[1.7,2.4]].forEach(function(q){
        seg2(0x8d8378,0.5,[mer[0]+q[0]*0.3,mer[1]+1.2],[mer[0]+q[0],mer[1]+q[1]],TOP+0.04);});
      /* Sleman + Bantul rice patchwork */
      var riceC=[0x4caf50,0x8bc34a,0x66bb4a,0xa8d86a,0x7fbf5a];
      for(var ri=0;ri<(LOWFX?46:90);ri++){
        var rx=-6.5+rnd()*11,rz=ri%2?-6.4+rnd()*3.6:2.6+rnd()*3.4;
        if(!inJogja(rx,rz)||!clearOf(rx,rz,0.2))continue;
        if(Math.hypot(rx-tuguL[0],rz-tuguL[1])<3.9)continue;
        bx2(riceC[ri%5],0.95,0.05,0.7,rx,TOP+0.03,rz,Math.round(rnd()*2)*Math.PI/4);}
      /* Menoreh rolling deep-green ridges west */
      for(var mi=0;mi<(LOWFX?10:18);mi++){
        var mx=-11+rnd()*4.6,mz=-5.5+rnd()*9.5;
        if(!inJogja(mx,mz)||!clearOf(mx,mz,0.5))continue;
        blob2(mi%2?0x1e5b3a:0x2c6e44,1.1+rnd()*1.1,0.55+rnd()*0.6,0.95+rnd()*0.8,mx,TOP-0.15,mz);}
      /* Gunungkidul karst: pale limestone cone hills + olive scrub */
      for(var ki=0;ki<(LOWFX?34:64);ki++){
        var kx=3.4+rnd()*7.6,kz=-0.6+rnd()*10.4;
        if(!inJogja(kx,kz)||!clearOf(kx,kz,0.25))continue;
        if(kz>6.2+kx*0.5)continue;
        var cone=new THREE.Mesh(new THREE.ConeGeometry(0.42+rnd()*0.5,0.5+rnd()*0.65,LOWFX?7:10),
          cm(ki%3?0xb9ac8d:0x7a8450));
        cone.position.set(kx,TOP+0.2,kz);cone.receiveShadow=true;bg2.add(cone);}
      /* Dlingo pine hills SE of city */
      for(var pi=0;pi<(LOWFX?12:24);pi++){
        var px=0.2+rnd()*3.2,pz=1.2+rnd()*3.6;
        if(!inJogja(px,pz)||!clearOf(px,pz,0.3))continue;
        var pine=new THREE.Mesh(new THREE.ConeGeometry(0.2,0.72,7),cm(0x1e5b3a));
        pine.position.set(px,TOP+0.36,pz);bg2.add(pine);}
      /* dense terracotta city basin around Tugu ring */
      var roofC=[0xb65c3d,0xc96a42,0x9c4a30,0x8a8f96];
      for(var bi=0;bi<(LOWFX?60:120);bi++){
        var ba=rnd()*Math.PI*2,bd=3.0+rnd()*1.5;
        var bx3=tuguL[0]+Math.cos(ba)*bd*1.25,bz3=tuguL[1]+Math.sin(ba)*bd;
        if(!inJogja(bx3,bz3)||!clearOf(bx3,bz3,0.1))continue;
        var bh=0.22+rnd()*rnd()*0.75;
        bx2(bi%3?0xf7f3e8:0xffe0b2,0.34,bh,0.3,bx3,TOP+bh/2,bz3,Math.round(rnd()*2)*Math.PI/2);
        var rf=new THREE.Mesh(new THREE.ConeGeometry(0.27,0.15,4),cm(roofC[bi%4]));
        rf.rotation.y=Math.PI/4;rf.position.set(bx3,TOP+bh+0.07,bz3);bg2.add(rf);}
      /* rivers: Progo west, Opak east, Code through city, Oyo SE */
      var river=function(pts,w2){for(var i=0;i<pts.length-1;i++)seg2(0x2aa8c9,w2,pts[i],pts[i+1],TOP+0.045);};
      river([[-6.9,-5.5],[-6.6,-2],[-6.9,1.5],[-6.4,4.5],[-6.1,6.5]],0.34);
      river([[2.6,-4.5],[2.1,-1.5],[1.7,1.5],[1.2,4.5],[0.6,7.6]],0.3);
      river([[tuguL[0]+0.5,tuguL[1]-3.4],[tuguL[0]+0.35,tuguL[1]],[tuguL[0]+0.15,tuguL[1]+3.2]],0.14);
      river([[4.6,1.8],[3.9,3.6],[4.8,5.2],[3.6,7.2],[2.9,9.5]],0.22);
      /* roads: Magelang NW, Kaliurang N, Solo E, Wates W, Parangtritis S, Wonosari SE + coast */
      var road=function(pts,w2){for(var i=0;i<pts.length-1;i++)seg2(0xf3ead2,w2,pts[i],pts[i+1],TOP+0.06);};
      road([tuguL,[-3.6,-3.6],P0("Borobudur")],0.3);
      road([tuguL,[0,-3.6],[mer[0]-0.4,mer[1]+2.2]],0.3);
      road([tuguL,[0.8,-1.7],P0("Prambanan")],0.32);
      road([tuguL,[-4.6,-0.6],[-7.6,-0.2],P0("Waduk Sermo")],0.3);
      road([tuguL,[-1.9,2.8],P0("Pantai Parangtritis")],0.3);
      road([tuguL,P0("HeHa Sky View"),[4.6,2.4],P0("Goa Pindul"),[6.4,6.8],P0("Pantai Indrayanti")],0.28);
      road([P0("Pantai Ngobaran"),P0("Pantai Indrayanti"),P0("Pantai Timang"),P0("Pantai Wediombo")],0.24);
      /* cosmological gold axis Merapi-Tugu-Keraton-south sea */
      seg2(0xffc531,0.09,[mer[0]-0.6,mer[1]+2.6],tuguL,TOP+0.09);
      seg2(0xffc531,0.09,tuguL,P0("Pantai Parangtritis"),TOP+0.09);
      w.add(sfBake(bg2,{cast:false}));
    })();
    var trees=[],N=LOWFX?260:620;for(var i=0;i<N*6&&trees.length<N;i++){var x=-15+rnd()*30,z=-14+rnd()*28;if(!inJogja(x,z))continue;
      if(!inJogja(x+0.5,z)||!inJogja(x-0.5,z)||!inJogja(x,z+0.5)||!inJogja(x,z-0.5))continue;
      if(keep.some(function(q){return(x-q[0])*(x-q[0])+(z-q[1])*(z-q[1])<q[2]*q[2];}))continue;
      if(Math.hypot(x-tuguL[0],z-tuguL[1])<3.9)continue; /* city basin, not forest */
      if(x>3.6&&z>-0.5&&rnd()<0.82)continue; /* dry karst scrub */
      if(z>6.2+Math.max(0,x)*0.5)continue; /* coast + ocean */
      if(z<-2.5&&z>-6.8&&x>-5.5&&x<3&&rnd()<0.55)continue; /* Sleman rice */
      trees.push([x,z,0.38+rnd()*0.3,rnd()]);}
    var trunk=new THREE.CylinderGeometry(0.05,0.07,0.3,5);trunk.translate(0,0.15,0);var cone=new THREE.ConeGeometry(0.26,0.66,6);cone.translate(0,0.6,0);var ball=new THREE.IcosahedronGeometry(0.28,0);ball.translate(0,0.52,0);
    var greens=[0x4fb552,0x5cc45a,0x3f9e4a,0x71cf5f,0x48a956].map(function(c){return new THREE.Color(c);});
    var tk=new THREE.InstancedMesh(trunk,cm(0x8a5a35),trees.length),cA=trees.filter(function(t){return t[3]<0.5;}),cB=trees.filter(function(t){return t[3]>=0.5;});
    var ob=new THREE.Object3D();trees.forEach(function(t,i){ob.position.set(t[0],TOP,t[1]);ob.scale.setScalar(t[2]);ob.rotation.y=t[3]*6;ob.updateMatrix();tk.setMatrixAt(i,ob.matrix);});w.add(tk);
    [[cA,cone],[cB,ball]].forEach(function(p){var L=p[0];if(!L.length)return;var im=new THREE.InstancedMesh(p[1],new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.85}),L.length);
      L.forEach(function(t,i){ob.position.set(t[0],TOP,t[1]);ob.scale.set(t[2],t[2]*(0.85+t[3]*0.3),t[2]);ob.rotation.y=t[3]*9;ob.updateMatrix();im.setMatrixAt(i,ob.matrix);im.setColorAt(i,greens[Math.floor(t[3]*4.99)]);});
      im.castShadow=!LOWFX;im.receiveShadow=true;w.add(im);});
    tk.castShadow=!LOWFX;api.stats.trees=trees.length;
  }

  api.ensure=function(){
    if(api.built)return;api.built=true;var t0=performance.now();o.subsBuilt=true;o.platBuilt=true;
    buildPlateau();
    addHero(R.main.name,"borobudur",mainHolder);
    var batch=new THREE.Group();
    o.subObjs.forEach(function(so,i){if(so.sfMain||so.built)return;so.built=true;var s=R.subs[i],kind=HERO[s.name];
      if(kind){addHero(s.name,kind,so.holder);return;}
      if(s.soon){so.holder.add(soonMarker());so.h=0.7;return;}
      var lm=ctx.KIT&&ctx.KIT.has(s.type)?ctx.KIT.build(s.type,1,i*7+3):buildLandmark(s.type);var bb0=new THREE.Box3().setFromObject(lm),sz=bb0.getSize(new THREE.Vector3());var fit=CITY.indexOf(s.name)>=0?1.35:1.55;var sc=Math.min(fit/Math.max(sz.x,sz.z,0.01),fit/Math.max(sz.y,0.01));
      lm.scale.setScalar(sc);lm.position.y=0.2;lm.traverse(function(x){if(x.isMesh)x.castShadow=false;});var wrap=new THREE.Group();wrap.position.set(so.dx,0,so.dz);wrap.add(lm);batch.add(wrap);
      var bb=new THREE.Box3().setFromObject(lm);so.h=Math.max(0.8,bb.max.y-bb.min.y+0.2);so.batched=true;
      var moundC=/beach|seaview|indrayanti|drini|wediombo|sadranan|nglambor|siung|ngobaran/.test(s.type)?0xf2e3c2:/cave/.test(s.type)?0xc9bfa3:/pengger|mangunan/.test(s.type)?0x2c6e44:/temple|candi/.test(s.type)?0xa8a196:0xfff3d2;
      var sd=new THREE.Mesh(new THREE.CylinderGeometry(0.8,0.98,0.2,20),cm(moundC));sd.position.y=0.1;sd.receiveShadow=true;wrap.add(sd);
      var rim=new THREE.Mesh(new THREE.TorusGeometry(0.8,0.045,6,28),cm(0xffc531));rim.rotation.x=Math.PI/2;rim.position.y=0.2;wrap.add(rim);});
    /* the smaller places are drawn as one batch: far fewer draw calls */
    var bk=sfBake(ctx.sfFlatten?ctx.sfFlatten(batch):batch,{cast:false});o.subGroup.add(bk);api.batch=bk;
    api.stats.build_ms=Math.round(performance.now()-t0);renderer.shadowMap.needsUpdate=true;
  };
  api.overviewMain=function(){var m=build("borobudur",2);var g=new THREE.Group();m.scale.setScalar(0.95);g.add(m);return g;};
  var FOOT={borobudur:2.1,prambanan:2.3,merapi:4.2,keraton:2.1,breksi:1.8,ratuboko:1.8};
  api.footR=function(nm){var k=HERO[nm];return k?FOOT[k]*HSCALE[k]:0.7;};
  api.inside=function(x,z){return Math.abs(x-R.x)<15&&Math.abs(z-R.z)<14&&inJogja(x-R.x,z-R.z);};
  api.box={hx:15,hz:14};
  api.heroH=function(nm){for(var i=0;i<api.heroes.length;i++)if(api.heroes[i].name===nm)return api.heroes[i].h;return null;};
  api.tick=function(){
    var ex=o.expand;if(o.main)o.main.visible=ex<0.3;if(SF.staticJogja)SF.staticJogja.visible=ex<0.2;
    if(SF.cells)SF.cells.forEach(function(c){if(Math.abs(c.x-R.x)<16+c.r&&Math.abs(c.z-R.z)<15+c.r){var hide=state.expanded==="jogja"&&ex>0.2;if(hide)c.hidBy="jogja";else if(c.hidBy==="jogja")c.hidBy=null;}});
    var on=o.expandTarget===1,now=performance.now();
    if(on!==api.hidOn){api.hidOn=on;ORDER.forEach(function(id){if(id==="jogja")return;var q=regionObjs[id],rr=REGIONS[id],lx=rr.x-R.x,lz=rr.z-R.z;
      if(on){if(Math.abs(lx)<16&&Math.abs(lz)<14.5){if(q.target===1){q.sfHid=true;q.sfHidBy="jogja";q.from=q.pop;q.target=0;q.start=now;q.dur=420;}}}
      else if(q.sfHid&&q.sfHidBy==="jogja"){q.sfHid=false;q.sfHidBy=null;var show=state.mode==="all"||rr.modes.indexOf(state.mode)>=0;if(show){q.from=q.pop;q.target=1;q.start=now+250;q.dur=700;}}});}
    if(state.expanded==="jogja"){var ts=ex>0.4?0.34:1.22,cs=avatar.scale.x;if(Math.abs(cs-ts)>0.005)avatar.scale.setScalar(cs+(ts-cs)*0.35);}
    if(!api.built)return;
    var focus=null;if(state.expanded==="jogja"&&ex>0.5&&!ctx.travel()){api.heroes.forEach(function(h){if(h.name===api.sel)focus=h;});}
    if(!focus&&state.expanded==="jogja"&&ex>0.5&&!ctx.travel()){var best=2.5;api.heroes.forEach(function(h){var w=h.holder.getWorldPosition(new THREE.Vector3());
      var d=Math.hypot(w.x-camLook.x,w.z-camLook.z);if(d<best){best=d;focus=h;}});}
    api.heroes.forEach(function(h){setLod(h,h===focus?0:1);});

  };
  var CSS=document.createElement("style");CSS.textContent=
    ".pin.sub.sfsoon .head{background:#fff;border-color:#0e7c8c}.pin.sub.sfhero .tag{background:#ff5a3c}.pin.sub.sfhero .head{background:#ff5a3c}"+
    ".pin.sub.sfsel .head{background:#ffc531;transform:scale(1.35)}.pin.sub.sfsel .tag{background:#ffc531;color:#063b4d}.pin.sub.sfmain .tag{background:#ffc531;color:#063b4d}";
  document.head.appendChild(CSS);
  api.pins=function(){
    if(state.expanded!=="jogja"||o.expand<0.55)return;
    var els=subPinEls.jogja,items=[];
    els.forEach(function(el,idx){var nm=idx===0?R.main.name:R.subs[idx-1].name,so=idx===0?null:o.subObjs[idx-1],p=place[nm];
      var hh=HERO[nm]?(api.heroH(nm)||1)+0.25:((so&&so.h)||0.7)+0.15;
      placePin(el,R.x+p[0],TOP+hh,R.z+p[1]);
      var soon=idx>0&&R.subs[idx-1].soon;el.classList.toggle("sfsoon",!!soon);el.classList.toggle("sfhero",!!HERO[nm]&&idx>0);el.classList.toggle("sfmain",idx===0);
      el.classList.toggle("sfsel",nm===api.sel);
      if(el.style.display!=="none")items.push({el:el,nm:nm,pr:nm===api.sel?0:idx===0?1:HERO[nm]?2:soon?4:3});});
    items.sort(function(a,b){return a.pr-b.pr;});var placed=[];
    items.forEach(function(it){var px=parseFloat(it.el.style.left),py=parseFloat(it.el.style.top),w=40+it.nm.length*6.2,h=26,clash=false;
      for(var i=0;i<placed.length;i++){var q=placed[i];if(Math.abs(px-q.x)<(w+q.w)/2&&Math.abs(py-q.y)<(h+q.h)/2){clash=true;break;}}
      it.el.classList.toggle("min",clash);if(!clash)placed.push({x:px,y:py,w:w,h:h});});
  };
  api.lodTris=function(){var out={};Object.keys(B).forEach(function(k){out[k]=[0,1,2].map(function(l){var m=build(k,l),t=m.userData.tris,c=0;m.traverse(function(x){if(x.isMesh){c++;if(x.geometry)x.geometry.dispose();}});return {tris:Math.round(t),calls:c};});});return out;};
  api.counts=function(){var shown=subPinEls.jogja.filter(function(el){return el.style.display!=="none";}).length,labelled=subPinEls.jogja.filter(function(el){return el.style.display!=="none"&&!el.classList.contains("min");}).length;
    return{listRows:1+R.subs.length,places:names.length,pins:subPinEls.jogja.length,pinsShown:shown,pinsLabelled:labelled,models:o.subObjs.filter(function(q){return q.holder.children.length>0||q.batched;}).length};};
  api.missing=names.filter(function(nm){return !COORD[nm];});
  if(api.missing.length&&window.console)console.warn("SimbaFront Jogja: no coordinates yet for",api.missing.join(", "),"- placed near Tugu");
  return api;
};
