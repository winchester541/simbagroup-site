/* Simba Trip front v3: landmark kit. Stylised, detailed builders for every place type, 3 detail levels:
   lod 0 close (picked), lod 1 region open, lod 2 overview. Each builder returns {g:Group, h:height, r:footprint radius} in its own units;
   callers scale to fit. Loaded after first paint. Needs THREE; uses the front's sfBake. */
window.SimbaKit=function(THREE,sfBake,LOWFX,sfFlatten){
  "use strict";
  var MC={};function cm(c,r,m){var k=c+"|"+(r==null?0.85:r)+"|"+(m||0);return MC[k]||(MC[k]=new THREE.MeshStandardMaterial({color:c,roughness:r==null?0.85:r,metalness:m||0}));}
  var GOLD=new THREE.MeshStandardMaterial({color:0xffc531,roughness:0.3,metalness:0.55,emissive:0x8a5c00,emissiveIntensity:0.25});
  var WATER=function(c){var k="w"+c;return MC[k]||(MC[k]=new THREE.MeshStandardMaterial({color:c,roughness:0.18,metalness:0.1}));};
  function G(p){var g=new THREE.Group();if(p)p.add(g);return g;}
  function P(par,geo,c,x,y,z,ry,rx,rz){var m=new THREE.Mesh(geo,typeof c==="object"?c:cm(c));m.position.set(x||0,y||0,z||0);m.rotation.set(rx||0,ry||0,rz||0);par.add(m);return m;}
  function bx(w,h,d){return new THREE.BoxGeometry(w,h,d);}
  var HD=false;
  function cy(rt,rb,h,s,o){s=s||16;if(HD)s=Math.max(s*2,24);return new THREE.CylinderGeometry(rt,rb,h,s,1,!!o);}
  function co(r,h,s){s=s||12;if(HD&&s>4)s=Math.max(s*2,20);return new THREE.ConeGeometry(r,h,s);}
  function sp(r,w,h){w=w||14;h=h||10;if(HD){w*=2;h*=2;}return new THREE.SphereGeometry(r,w,h);}
  function ic(r,d){return new THREE.IcosahedronGeometry(r,(d||0)+(HD?1:0));}
  function dd(r){return new THREE.DodecahedronGeometry(r,0);}
  function tor(R,r,a,b,arc){a=a||8;b=b||24;if(HD){a*=2;b*=2;}return new THREE.TorusGeometry(R,r,a,b,arc);}
  function mtx(x,y,z,ry,s,rx,rz,sy){var o=new THREE.Object3D();o.position.set(x,y,z);o.rotation.set(rx||0,ry||0,rz||0);
    if(s!=null){o.scale.setScalar(s);if(sy!=null)o.scale.y=sy;}o.updateMatrix();return o.matrix.clone();}
  /* bake a small group into one vertex-coloured geometry, for instancing */
  function comp(fn){var g=G();fn(g);var b=sfBake(g),geo=null;b.traverse(function(x){if(x.isMesh&&!geo)geo=x.geometry;});return geo;}
  function compAll(fn){var g=G();fn(g);var b=sfBake(g),list=[];b.traverse(function(x){if(x.isMesh)list.push(x.geometry);});
    return list.length===1?list[0]:THREE.BufferGeometryUtils?THREE.BufferGeometryUtils.mergeGeometries(list):list[0];}
  var VC=new THREE.MeshStandardMaterial({vertexColors:true,roughness:0.85});
  function inst(par,geo,ms,cols){if(!ms.length)return null;var m=new THREE.InstancedMesh(geo,VC,ms.length);ms.forEach(function(M,i){m.setMatrixAt(i,M);});
    if(cols)cols.forEach(function(c,i){m.setColorAt(i,new THREE.Color(c));});m.castShadow=!LOWFX;m.receiveShadow=true;par.add(m);return m;}
  function rng(s){var v=(s|0)*9301+49297;return function(){v=(v*16807)%2147483647;if(v<=0)v+=2147483646;return(v-1)/2147483646;};}
  function shp(pts){var s=new THREE.Shape();pts.forEach(function(p,i){i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]);});s.closePath();return s;}
  function ext(shape,h,bev,cs){var g=new THREE.ExtrudeGeometry(shape,{depth:h,bevelEnabled:!!bev,bevelThickness:bev||0,bevelSize:bev||0,bevelSegments:1,curveSegments:cs||8});
    g.rotateX(-Math.PI/2);return g;}
  function blob(n,rx,rz,rr,seed){var r=rng(seed),pts=[];for(var i=0;i<n;i++){var a=i/n*Math.PI*2,k=1+(r()-0.5)*rr;pts.push([Math.cos(a)*rx*k,Math.sin(a)*rz*k]);}return pts;}
  /* ground pad: a flat rounded island the landmark stands on */
  function pad(g,rx,rz,col,seed,h){var s=shp(blob(28,rx,rz,0.12,seed||3));var m=P(g,ext(s,h||0.12,0.05,2),col||0x8fd46a,0,0,0);return m;}
  /* lumpy hill/terrain made from a displaced sphere cap */
  function hill(g,rx,ry,rz,col,seg,seed,x,z,rough){var gg=new THREE.SphereGeometry(1,seg||16,Math.max(6,(seg||16)>>1),0,Math.PI*2,0,Math.PI/2),
    p=gg.attributes.position,r=rng(seed||5);for(var i=0;i<p.count;i++){var y=p.getY(i),k=1+(r()-0.5)*(rough==null?0.18:rough)*(y>0.02?1:0);p.setXYZ(i,p.getX(i)*rx*k,y*ry*k,p.getZ(i)*rz*k);}
    gg.computeVertexNormals();return P(g,gg,col,x||0,0,z||0);}
  /* ---------- shared parts ---------- */
  var K={};
  K.tree=function(g,x,z,s,c,kind,r){r=r||Math.random;var t=G(g);t.position.set(x,0,z);t.scale.setScalar(s);
    P(t,cy(0.06,0.09,0.55,6),0x8a5a35,0,0.27,0);
    if(kind==="pine"){P(t,co(0.34,0.6,8),c||0x2f8f4e,0,0.75,0);P(t,co(0.27,0.5,8),c||0x2f8f4e,0,1.05,0);P(t,co(0.18,0.42,8),c||0x3a9e57,0,1.32,0);}
    else{P(t,ic(0.36,1),c||0x4fb552,0,0.78,0);P(t,ic(0.24,1),c||0x5cc45a,0.2,0.66,0.1);P(t,ic(0.22,1),c||0x48a956,-0.16,0.72,-0.12);}
    return t;};
  /* instanced trees in a group: list of [x,z,s,kind] ; kind 0 round,1 pine,2 palm-ish dark */
  var TG={};function treeGeo(kind,lod){var key=kind+"_"+lod;if(TG[key])return TG[key];
    TG[key]=comp(function(n){P(n,cy(0.05,0.08,0.5,lod?5:7),0x8a5a35,0,0.25,0);
      if(kind===1){var d=lod?0:1;P(n,new THREE.ConeGeometry(0.34,0.6,lod?6:10),0x2f8f4e,0,0.72,0);P(n,new THREE.ConeGeometry(0.27,0.5,lod?6:10),0x35985a,0,1.0,0);if(!lod)P(n,new THREE.ConeGeometry(0.18,0.42,10),0x3fa463,0,1.27,0);}
      else{P(n,ic(0.36,lod?0:1),0x4fb552,0,0.74,0);if(!lod){P(n,ic(0.25,1),0x5cc45a,0.2,0.62,0.1);P(n,ic(0.22,1),0x48a956,-0.17,0.68,-0.12);}}});return TG[key];}
  K.trees=function(g,list,lod){var A=[],B=[],ca=[],cb=[],gr=[0xffffff,0xe8ffe0,0xd6f5c8,0xc8eab8];
    list.forEach(function(t,i){var M=mtx(t[0],t[4]||0,t[1],i*1.7,t[2]);(t[3]===1?B:A).push(M);(t[3]===1?cb:ca).push(gr[i%4]);});
    inst(g,treeGeo(0,lod>0?1:0),A,ca);inst(g,treeGeo(1,lod>0?1:0),B,cb);};
  K.scatterTrees=function(g,n,rx,rz,avoid,seed,lod,pineFrac,y){var r=rng(seed||9),L=[];for(var i=0;i<n*8&&L.length<n;i++){var a=r()*Math.PI*2,d=Math.sqrt(r()),x=Math.cos(a)*rx*d,z=Math.sin(a)*rz*d;
      if(avoid&&avoid(x,z))continue;L.push([x,z,0.7+r()*0.55,r()<(pineFrac||0)?1:0,y||0]);}K.trees(g,L,lod);return L.length;};
  K.palm=function(g,x,z,s,lod,lean){var p=G(g);p.position.set(x,0,z);p.scale.setScalar(s||1);var segs=lod===0?6:lod===1?3:2,L=lean==null?0.25:lean,yy=0,xx=0;
    for(var i=0;i<segs;i++){var h=1.9/segs,m=P(p,cy(0.07-i*0.006,0.085-i*0.006,h*1.04,lod?5:7),0x8a5a34,xx,yy+h/2,0);m.rotation.z=-L*(0.4+i/segs);yy+=h*Math.cos(L*(0.4+i/segs));xx+=h*Math.sin(L*(0.4+i/segs));}
    var nf=lod===2?5:8;for(var k=0;k<nf;k++){var a=k/nf*Math.PI*2,f=G(p);f.position.set(xx,yy,0);f.rotation.y=a;
      var leaf=P(f,co(0.13,1.15,lod?4:5),k%2?0x1f9d63:0x27ad6c,0.5,-0.08,0);leaf.rotation.z=1.25;leaf.scale.z=0.35;}
    if(lod<2)for(var c=0;c<3;c++)P(p,sp(0.07,6,5),0x6b4a1f,xx+Math.cos(c*2.1)*0.08,yy-0.08,Math.sin(c*2.1)*0.08);return p;};
  /* stepped roof (tajug / joglo / tumpang): tiers of pyramids */
  K.tajug=function(g,w,tiers,col,y,lod,finial){var yy=y,ww=w;for(var t=0;t<tiers;t++){var h=ww*0.42;var m=P(g,new THREE.ConeGeometry(ww*0.72,h,4,1),col,0,yy+h/2,0,Math.PI/4);
      if(lod===0){P(g,bx(ww*1.02,0.04,ww*1.02),0xf2e8d5,0,yy+0.02,0);}
      yy+=h*0.62;ww*=0.62;if(t<tiers-1){P(g,bx(ww*0.7,h*0.3,ww*0.7),0xf3efe6,0,yy+h*0.08,0);yy+=h*0.12;}}
    if(finial!==false){P(g,cy(0.04*w,0.07*w,0.18*w,8),0xd9a441,0,yy+0.09*w,0);P(g,sp(0.06*w,8,6),GOLD,0,yy+0.22*w,0);}return yy;};
  K.joglo=function(g,w,d,roofC,wallC,lod,open){var b=G(g);
    P(b,bx(w*1.05,0.12,d*1.05),0xd9c9a8,0,0.06,0);
    if(open){var n=lod===0?4:2;for(var i=0;i<n;i++)for(var j=0;j<2;j++){P(b,cy(0.035*w,0.035*w,w*0.34,6),0x6b4423,(i/(n-1)-0.5)*w*0.8,0.12+w*0.17,(j-0.5)*d*0.75);}}
    else{P(b,bx(w,w*0.34,d),wallC||0xf3e5cf,0,0.12+w*0.17,0);
      if(lod<2){var dn=lod===0?5:3;for(var k=0;k<dn;k++)P(b,bx(w*0.11,w*0.2,0.02),k===Math.floor(dn/2)?0x5b3a1e:0x7a5230,(k/(dn-1)-0.5)*w*0.7,0.12+w*0.13,d/2+0.01);}}
    var y0=0.12+w*0.34;var r1=P(b,new THREE.ConeGeometry(w*0.86,w*0.32,4,1),roofC||0x7c2d12,0,y0+w*0.16,0,Math.PI/4);r1.scale.z=d/w;
    var r2=P(b,new THREE.ConeGeometry(w*0.42,w*0.36,4,1),roofC||0x7c2d12,0,y0+w*0.42,0,Math.PI/4);r2.scale.z=d/w*0.85;
    if(lod===0){var ms=[];for(var t=0;t<14;t++){var a=t/14*Math.PI*2;ms.push(mtx(Math.cos(a)*w*0.62,y0+0.02,Math.sin(a)*d*0.62,-a,1));}
      inst(b,comp(function(n){P(n,bx(0.05,0.05,0.05),0x5b3a1e,0,0,0);}),ms);}
    return b;};
  K.gapura=function(g,w,col,lod,bentar){var b=G(g),h=w*1.1;
    if(bentar){[-1,1].forEach(function(s){var half=G(b);half.position.x=s*w*0.32;for(var i=0;i<(lod===0?6:3);i++){var k=1-i/(lod===0?6:3);P(half,bx(w*0.3*k+0.05,h/(lod===0?6:3),w*0.28*k+0.05),i%2?col:0xd96b4a,0,(i+0.5)*h/(lod===0?6:3),0);}});return b;}
    P(b,bx(w,h*0.62,w*0.3),col,0,h*0.31,0);P(b,bx(w*0.36,h*0.46,w*0.32),0x2a1a12,0,h*0.23,0);
    var y=h*0.62;for(var i=0;i<(lod===0?4:2);i++){var k=1-i*0.2;P(b,bx(w*k*0.9,h*0.08,w*0.34*k),i%2?0xd96b4a:col,0,y+h*0.04,0);y+=h*0.08;}
    P(b,new THREE.ConeGeometry(w*0.25,h*0.22,4),col,0,y+h*0.11,0,Math.PI/4);return b;};
  K.water=function(g,rx,rz,col,y,seed,lod){var s=shp(blob(lod===2?18:36,rx,rz,0.15,seed||4));var geo=new THREE.ShapeGeometry(s,lod===0?6:2);geo.rotateX(-Math.PI/2);
    var m=new THREE.Mesh(geo,WATER(col||0x2bb8d6));m.position.y=y||0.13;m.receiveShadow=true;g.add(m);
    if(lod<2){var f=new THREE.ShapeGeometry(shp(blob(36,rx*1.04,rz*1.04,0.15,seed||4)),1);f.rotateX(-Math.PI/2);var fm=P(g,f,0xe9fbff,0,(y||0.13)-0.01,0);}
    return m;};
  K.rocks=function(g,n,rx,rz,col,seed,lod,smin,smax,y){var r=rng(seed||2),ms=[];for(var i=0;i<n;i++){var a=r()*Math.PI*2,d=Math.sqrt(r());ms.push(mtx(Math.cos(a)*rx*d,y||0,Math.sin(a)*rz*d,r()*6,(smin||0.1)+r()*((smax||0.3)-(smin||0.1)),r(),r(),0.65));}
    inst(g,comp(function(n){P(n,dd(1),col||0x8d8378,0,0.3,0);}),ms);};
  K.fence=function(g,pts,h,col,step,lod){var ms=[];for(var i=0;i<pts.length-1;i++){var a=pts[i],b=pts[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/(step||0.25)));
      for(var k=0;k<n;k++){var t=k/n;ms.push(mtx(a[0]+(b[0]-a[0])*t,0,a[1]+(b[1]-a[1])*t,0,1));}
      var rl=P(g,bx(L,0.03,0.03),col||0xffffff,(a[0]+b[0])/2,h*0.8,(a[1]+b[1])/2);rl.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0]);}
    if(lod<2)inst(g,comp(function(n){P(n,bx(0.035,h,0.035),col||0xffffff,0,h/2,0);}),ms);};
  K.stairs=function(g,x,z,ry,n,w,rise,run,col){var s=G(g);s.position.set(x,0,z);s.rotation.y=ry||0;for(var i=0;i<n;i++)P(s,bx(w,rise*(i+1),run),col||0xd9d2c3,0,rise*(i+1)/2,-i*run);return s;};
  K.flag=function(g,x,z,h,col){P(g,cy(0.02,0.025,h,6),0xdddddd,x,h/2,z);var f=P(g,bx(0.26,0.14,0.01),col||0xff3b30,x+0.13,h-0.1,z);var f2=P(g,bx(0.26,0.07,0.012),0xffffff,x+0.13,h-0.135,z);};
  K.umbrella=function(g,x,z,col){P(g,cy(0.015,0.015,0.55,5),0xffffff,x,0.27,z);P(g,new THREE.ConeGeometry(0.28,0.14,8),col,x,0.58,z);};
  K.boat=function(g,x,z,ry,col,lod,s){var b=G(g);b.position.set(x,0,z);b.rotation.y=ry||0;b.scale.setScalar(s||1);
    var hull=P(b,cy(0.12,0.08,0.9,lod===0?10:6),col||0xff5a3c,0,0.08,0,0,0,Math.PI/2);hull.scale.z=0.6;
    P(b,co(0.12,0.22,lod===0?10:6),col||0xff5a3c,0.55,0.08,0,0,0,-Math.PI/2);P(b,co(0.12,0.22,lod===0?10:6),col||0xff5a3c,-0.55,0.08,0,0,0,Math.PI/2);
    if(lod<2){[-1,1].forEach(function(s2){P(b,cy(0.012,0.012,0.7,5),0xf7f1e1,0,0.12,s2*0.32,0,0,Math.PI/2);P(b,bx(0.02,0.02,0.34),0xf7f1e1,0.2,0.12,s2*0.16);P(b,bx(0.02,0.02,0.34),0xf7f1e1,-0.2,0.12,s2*0.16);});
      P(b,cy(0.01,0.012,0.5,5),0x8a5a34,0,0.35,0);var sl=P(b,new THREE.ConeGeometry(0.2,0.4,3),0xfff2c8,0.08,0.38,0);sl.scale.z=0.08;}
    return b;};
  K.lamp=function(g,x,z,h){P(g,cy(0.015,0.02,h,6),0x2b2b2b,x,h/2,z);P(g,sp(0.045,8,6),0xfff3c4,x,h+0.03,z);};
  K.house=function(g,x,z,w,d,h,wallC,roofC,ry,lod){var b=G(g);b.position.set(x,0,z);b.rotation.y=ry||0;P(b,bx(w,h,d),wallC||0xfff3e0,0,h/2,0);
    var r=P(b,new THREE.ConeGeometry(Math.max(w,d)*0.74,h*0.6,4),roofC||0xc2410c,0,h+h*0.3,0,Math.PI/4);r.scale.z=d/w;
    if(lod===0){P(b,bx(w*0.22,h*0.5,0.02),0x5b3a1e,0,h*0.25,d/2+0.01);P(b,bx(w*0.2,h*0.22,0.02),0x9fd9f2,w*0.3,h*0.6,d/2+0.01);P(b,bx(w*0.2,h*0.22,0.02),0x9fd9f2,-w*0.3,h*0.6,d/2+0.01);}
    return b;};
  var B={};
  /* ziarah: makam complex (cungkup with tajug roof, enclosure, paduraksa gate, kamboja trees, small mosque) */
  B.tomb=function(lod,seed){var g=G(),r=rng(seed||1),grn=[0x0a6b3c,0x14532d,0x1f6f50][Math.floor(r()*3)];
    pad(g,2.3,2.0,0xbfe3a8,seed);P(g,bx(2.6,0.06,2.2),0xe9e4d8,0,0.14,0);
    var wall=[[-1.3,-1.1],[1.3,-1.1],[1.3,1.1],[0.3,1.1]],wall2=[[-0.3,1.1],[-1.3,1.1],[-1.3,-1.1]];
    [wall,wall2].forEach(function(W){for(var i=0;i<W.length-1;i++){var a=W[i],b=W[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);var m=P(g,bx(L,0.32,0.1),0xf4efe3,(a[0]+b[0])/2,0.32,(a[1]+b[1])/2);m.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0]);
      if(lod<2){var c=P(g,bx(L+0.04,0.05,0.14),0xd96b4a,(a[0]+b[0])/2,0.5,(a[1]+b[1])/2);c.rotation.y=m.rotation.y;}}});
    var gp=K.gapura(g,0.6,0xb84a2b,lod,false);gp.position.set(0,0.12,1.1);
    var cg=G(g);cg.position.set(-0.25,0.14,-0.25);P(cg,bx(1.25,0.16,1.25),0xffffff,0,0.08,0);
    var n=lod===0?4:2;for(var i=0;i<n;i++)for(var j=0;j<n;j++)if(i===0||j===0||i===n-1||j===n-1)P(cg,cy(0.035,0.035,0.62,6),0xf6f1e4,(i/(n-1)-0.5)*1.0,0.47,(j/(n-1)-0.5)*1.0);
    P(cg,bx(0.7,0.5,0.7),0xfdfaf2,0,0.41,0);K.tajug(cg,1.35,lod===2?2:3,grn,0.78,lod);
    if(lod<2){var ms=[];for(var a=0;a<(lod===0?18:8);a++){ms.push(mtx(0.55+(a%3)*0.22,0.14,-0.85+Math.floor(a/3)*0.26,0,1));}
      inst(g,comp(function(n2){P(n2,bx(0.07,0.18,0.04),0xffffff,0,0.09,0);P(n2,bx(0.14,0.04,0.26),0xe5e0d3,0,0.02,0);}),ms);}
    /* kamboja (frangipani) trees */
    var kam=[[-1.0,0.75],[1.0,0.75],[-1.05,-0.85],[0.95,0.2]];if(lod===2)kam=kam.slice(0,2);
    kam.forEach(function(p,i){var t=G(g);t.position.set(p[0],0.14,p[1]);var tr=P(t,cy(0.03,0.05,0.5,6),0x8b6b4a,0,0.25,0);tr.rotation.z=0.2;
      for(var k=0;k<(lod===0?5:3);k++){var a2=k*1.3+i;P(t,ic(0.16,lod===0?1:0),0x3f9e4a,Math.cos(a2)*0.18,0.55+(k%2)*0.08,Math.sin(a2)*0.18);
        if(lod<2)P(t,sp(0.05,6,4),k%2?0xffffff:0xffd1dc,Math.cos(a2)*0.22,0.66,Math.sin(a2)*0.22);}});
    if(lod<2){var mq=G(g);mq.position.set(1.65,0,-1.55);P(mq,bx(0.8,0.4,0.8),0xffffff,0,0.2,0);K.tajug(mq,0.95,3,0x0e7c8c,0.4,lod);}
    return{g:g,h:1.8,r:2.3};};
  B.giri=function(lod,seed){var g=G(),t=B.tomb(lod,seed);var h=hill(g,2.6,1.1,2.4,0x7cc96a,lod===0?28:14,seed||7,0,0,0.12);
    t.g.scale.setScalar(0.62);t.g.position.y=1.0;g.add(t.g);K.stairs(g,0,1.6,0,lod===0?10:5,0.34,0.1,0.16,0xe8e1d3);
    if(lod<2)K.scatterTrees(g,lod===0?18:9,2.4,2.2,function(x,z){return Math.hypot(x,z)<1.4||Math.abs(x)<0.3&&z>0;},seed,lod);
    return{g:g,h:2.6,r:2.6};};
  B.muria=B.giri;
  /* mosques */
  function mosqueDome(g,s,dome,lod,mins){P(g,bx(2.0*s,1.0*s,2.0*s),0xffffff,0,0.5*s,0);
    if(lod<2){var n=lod===0?5:3;[0,1,2,3].forEach(function(side){for(var k=0;k<n;k++){var a=side*Math.PI/2,t=(k/(n-1)-0.5)*1.5*s;
      var w=P(g,bx(0.18*s,0.42*s,0.02),0x0e7c8c,Math.cos(a)*1.01*s-Math.sin(a)*t,0.5*s,Math.sin(a)*1.01*s+Math.cos(a)*t);w.rotation.y=-a+Math.PI/2;}});}
    P(g,cy(0.62*s,0.66*s,0.3*s,lod===0?24:12),0xffffff,0,1.15*s,0);
    var d=P(g,new THREE.SphereGeometry(0.75*s,lod===0?28:14,lod===0?16:8,0,Math.PI*2,0,Math.PI/2),dome,0,1.28*s,0);d.scale.y=1.05;
    P(g,cy(0.02*s,0.04*s,0.35*s,6),GOLD,0,2.2*s,0);
    (mins||[[-1.25,-1.25],[1.25,-1.25],[-1.25,1.25],[1.25,1.25]]).forEach(function(p){var m=G(g);m.position.set(p[0]*s,0,p[1]*s);
      P(m,cy(0.12*s,0.15*s,2.4*s,lod===0?12:8),0xffffff,0,1.2*s,0);if(lod<2){P(m,cy(0.2*s,0.2*s,0.08*s,lod===0?12:8),0xe5e0d3,0,1.7*s,0);P(m,cy(0.2*s,0.2*s,0.08*s,8),0xe5e0d3,0,2.2*s,0);}
      P(m,new THREE.ConeGeometry(0.17*s,0.55*s,lod===0?12:8),dome,0,2.68*s,0);});}
  B.ampel=function(lod,seed){var g=G();pad(g,2.4,2.2,0xd8e8c9,seed);P(g,bx(3.4,0.08,3.0),0xefe9dc,0,0.15,0);var m=G(g);m.position.y=0.18;mosqueDome(m,1.0,0x0a6b3c,lod);
    if(lod<2){var t=G(g);t.position.set(-1.6,0.15,1.2);K.tajug(t,0.8,2,0x0a6b3c,0.3,lod);P(t,bx(0.6,0.3,0.6),0xffffff,0,0.15,0);}
    if(lod===0)K.rocks(g,0,1,1);return{g:g,h:2.9,r:2.4};};
  /* Javanese tumpang mosque (Demak) */
  B.demakmosque=function(lod,seed){var g=G();pad(g,2.4,2.2,0xd8e8c9,seed);P(g,bx(3.0,0.1,3.0),0xe8e1d3,0,0.15,0);
    var m=G(g);m.position.y=0.2;P(m,bx(2.0,0.65,2.0),0xf3ecdf,0,0.32,0);
    if(lod<2){for(var i=0;i<(lod===0?7:4);i++){var t=(i/((lod===0?7:4)-1)-0.5)*1.6;P(m,bx(0.14,0.4,0.02),0x5b3a1e,t,0.3,1.01);P(m,bx(0.14,0.4,0.02),0x5b3a1e,t,0.3,-1.01);}}
    K.tajug(m,2.6,3,0x4a3628,0.62,lod);var sr=G(g);sr.position.set(0,0.2,1.55);P(sr,bx(2.2,0.08,0.9),0xd9c9a8,0,0.04,0);
    var n=lod===0?6:3;for(var k=0;k<n;k++)for(var j=0;j<2;j++)P(sr,cy(0.04,0.04,0.55,6),0x6b4423,(k/(n-1)-0.5)*2,0.33,(j-0.5)*0.7);
    var rf=P(sr,new THREE.ConeGeometry(1.55,0.45,4),0x4a3628,0,0.82,0,Math.PI/4);rf.scale.z=0.42;
    if(lod<2){var tw=G(g);tw.position.set(1.7,0.15,-1.5);P(tw,cy(0.15,0.2,1.4,8),0xffffff,0,0.7,0);P(tw,co(0.22,0.4,8),0x0a6b3c,0,1.6,0);}
    if(lod<2)K.scatterTrees(g,lod===0?8:4,2.3,2.1,function(x,z){return Math.abs(x)<1.7&&Math.abs(z)<2.1;},seed,lod);
    return{g:g,h:2.7,r:2.4};};
  /* Menara Kudus: red-brick candi-like minaret */
  B.kudustower=function(lod,seed){var g=G();pad(g,2.2,2.0,0xd8e8c9,seed);var t=G(g);t.position.y=0.12;var BR=0xb5532f,BL=0xd2744a;
    P(t,bx(1.6,0.25,1.6),BR,0,0.12,0);P(t,bx(1.4,0.2,1.4),BL,0,0.35,0);
    var y=0.45,w=1.1;for(var i=0;i<(lod===2?4:7);i++){var h=i===2?0.7:0.22;P(t,bx(w,h,w),i%2?BR:BL,0,y+h/2,0);
      if(lod===0&&i===2){[0,1,2,3].forEach(function(s){var a=s*Math.PI/2;var n=P(t,bx(0.28,0.42,0.03),0x6b2a16,Math.sin(a)*w/2,y+0.35,Math.cos(a)*w/2);n.rotation.y=a;});}
      y+=h;w*=i===2?0.95:0.9;}
    var rf=G(t);rf.position.y=y;P(rf,bx(w*1.4,0.08,w*1.4),0x6b4423,0,0.04,0);K.tajug(rf,w*1.2,2,0x5b3a1e,0.08,lod);
    K.stairs(t,0,0.95,0,lod===0?6:3,0.4,0.08,0.1,BL);
    if(lod<2){var m=G(g);m.position.set(1.3,0.12,-1.1);P(m,bx(0.9,0.45,0.9),0xffffff,0,0.22,0);K.tajug(m,1.0,2,0x0a6b3c,0.45,lod);}
    return{g:g,h:3.2,r:2.2};};
  /* ---------- coast ---------- */
  function seaPatch(g,rx,rz,col,lod,seed){var w=K.water(g,rx,rz,col||0x22b8d0,0.04,seed,lod);return w;}
  B.beach=function(lod,seed,opt){var g=G(),r=rng(seed||3);opt=opt||{};var sand=opt.sand||0xf6dc9f;
    seaPatch(g,2.5,2.2,0x1fb2cf,lod,seed);var s=shp(blob(30,2.1,1.2,0.12,seed));var sb=P(g,ext(s,0.1,0.04,2),sand,0,0.02,-0.55);
    if(lod<2){var foam=new THREE.Mesh(tor(1.0,0.035,4,lod===0?40:20,Math.PI),cm(0xffffff));foam.rotation.x=Math.PI/2;foam.scale.set(2.1,1.3,1);foam.position.set(0,0.1,-0.4);g.add(foam);}
    var gr=P(g,ext(shp(blob(24,2.0,0.7,0.2,seed+1)),0.16,0.04,2),0x6fc85a,0,0.02,-1.25);
    var palms=lod===0?7:lod===1?4:2;for(var i=0;i<palms;i++)K.palm(g,-1.6+i*(3.2/Math.max(1,palms-1))+(r()-0.5)*0.3,-1.2+r()*0.35,0.42+r()*0.18,lod,0.2+r()*0.3);
    if(lod<2){var uc=opt.umb||[0xff5a3c,0xffc531,0x12b5a5,0xffffff];for(var u=0;u<(lod===0?6:3);u++){K.umbrella(g,-1.3+u*0.5,-0.45+r()*0.25,uc[u%uc.length]);if(lod===0)P(g,bx(0.28,0.03,0.12),0xffffff,-1.1+u*0.5,0.14,-0.32);}
      K.boat(g,1.2,0.75,0.6,0x0e7c8c,lod,0.8);if(lod===0)K.boat(g,-0.6,1.25,-0.3,0xff5a3c,lod,0.7);}
    if(opt.cliff){var c=hill(g,1.0,1.3,0.9,0xc7b79a,lod===0?18:9,seed+4,1.6,-0.9,0.3);var c2=hill(g,0.7,0.9,0.7,0xb8a88a,lod===0?14:8,seed+5,-1.75,-0.95,0.3);
      if(lod<2){P(g,ic(0.3,1),0x5cc45a,1.6,1.35,-0.9);P(g,ic(0.22,1),0x4fb552,-1.75,0.95,-0.95);}}
    if(lod<2)K.rocks(g,lod===0?14:6,2.2,0.3,0x9a8f80,seed,lod,0.06,0.18,0.02);
    if(opt.tables&&lod<2){for(var t=0;t<(lod===0?6:3);t++){var x=-1.2+t*0.45;P(g,bx(0.3,0.03,0.18),0xffffff,x,0.24,-0.1);P(g,cy(0.015,0.015,0.12,5),0xffffff,x,0.18,-0.1);
      if(lod===0)P(g,sp(0.03,6,4),0xfff3c4,x,0.4,-0.1);}}
    return{g:g,h:1.5,r:2.4};};
  B.beach2=function(lod,seed){return B.beach(lod,seed,{cliff:true});};
  B.pinkbeach=function(lod,seed){return B.beach(lod,seed,{sand:0xfbcfe8,umb:[0xdb2777,0xffffff]});};
  B.jimbaran=function(lod,seed){return B.beach(lod,seed,{tables:true});};
  B.island=function(lod,seed){var g=G(),r=rng(seed||8);seaPatch(g,2.4,2.2,0x1fb2cf,lod,seed);
    P(g,ext(shp(blob(26,1.5,1.2,0.18,seed)),0.12,0.05,2),0xf6dc9f,0,0.02,0);hill(g,1.15,0.55,0.9,0x5cc45a,lod===0?20:10,seed,0.1,-0.1,0.15);
    for(var i=0;i<(lod===0?6:lod===1?3:2);i++){var a=i*1.1;K.palm(g,Math.cos(a)*1.0,Math.sin(a)*0.8,0.45,lod,0.3);}
    if(lod<2){var hut=K.house(g,-0.35,0.3,0.45,0.4,0.3,0xe7c697,0x8a5a34,0.4,lod);hut.position.y=0.4;
      P(g,bx(0.15,0.04,1.0),0xa07850,0.7,0.12,1.2);K.boat(g,1.1,1.6,0.3,0xffc531,lod,0.7);}
    return{g:g,h:1.4,r:2.3};};
  B.lagoon=function(lod,seed){var g=G();seaPatch(g,2.4,2.2,0x12c7d8,lod,seed);
    var ring=new THREE.Mesh(tor(1.4,0.35,lod===0?10:5,lod===0?40:16),cm(0x5cc45a));ring.rotation.x=Math.PI/2;ring.scale.z=0.5;ring.position.y=0.08;g.add(ring);
    K.water(g,1.0,1.0,0x4fe0e6,0.12,seed,lod);if(lod<2)K.scatterTrees(g,lod===0?16:7,1.7,1.7,function(x,z){var d=Math.hypot(x,z);return d<1.15||d>1.75;},seed,lod,0,0.2);
    return{g:g,h:1.0,r:2.4};};
  /* karst islets (Piaynemo, Kabui) */
  B.piaynemo=function(lod,seed){var g=G(),r=rng(seed||12);seaPatch(g,2.5,2.3,0x0fb9c9,lod,seed);var n=lod===0?11:lod===1?7:4;
    for(var i=0;i<n;i++){var a=r()*Math.PI*2,d=0.3+r()*1.6,x=Math.cos(a)*d,z=Math.sin(a)*d*0.9,s=0.3+r()*0.45;
      var h=hill(g,s,s*(1.4+r()*0.8),s*0.9,0x4fa24e,lod===0?16:8,seed+i,x,z,0.35);
      if(lod===0){P(g,cy(s*0.95,s*1.0,0.08,10),0xbdae93,x,0.06,z);}}
    if(lod<2){var vp=G(g);vp.position.set(1.4,0,1.1);P(vp,bx(0.7,0.06,0.4),0xa07850,0,0.75,0);for(var k=0;k<(lod===0?8:3);k++)P(vp,bx(0.06,0.05,0.18),0xa07850,-0.45-k*0.08,0.68-k*0.08,0);
      P(vp,cy(0.02,0.02,0.75,5),0x6b4423,0.3,0.37,0.15);P(vp,cy(0.02,0.02,0.75,5),0x6b4423,-0.3,0.37,0.15);P(vp,cy(0.02,0.02,0.75,5),0x6b4423,0.3,0.37,-0.15);
      K.boat(g,-1.2,1.4,0.9,0xffffff,lod,0.75);}
    return{g:g,h:1.8,r:2.4};};
  B.kabui=B.piaynemo;
  B.padar=function(lod,seed){var g=G();seaPatch(g,2.6,2.3,0x169fd0,lod,seed);var gg=new THREE.PlaneGeometry(4.2,3.2,lod===0?56:lod===1?28:12,lod===0?44:lod===1?22:10);
    gg.rotateX(-Math.PI/2);var p=gg.attributes.position,col=[];for(var i=0;i<p.count;i++){var x=p.getX(i),z=p.getZ(i);
      var e=1-Math.pow(Math.max(Math.abs(x)/2.1,Math.abs(z)/1.6),2.4),bays=0.35*Math.sin(x*3.2)+0.25*Math.cos(z*4.1+x),h=Math.max(-0.1,e*(0.9+0.55*Math.sin(x*1.7+0.6)*Math.cos(z*1.3))+bays*0.4*e);
      var ridge=Math.abs(Math.sin(x*6.0+z*2.0))*0.15*e;p.setY(i,Math.max(-0.08,h+ridge));var c=new THREE.Color(h<0.06?0xf3d8a8:h<0.5?0x9acb5d:0x7fb04f);col.push(c.r,c.g,c.b);}
    gg.setAttribute("color",new THREE.Float32BufferAttribute(col,3));gg.computeVertexNormals();var m=new THREE.Mesh(gg,VC);m.position.y=0.05;g.add(m);
    if(lod<2){var tr=[];for(var k=0;k<(lod===0?24:10);k++){var x=-1.4+k*0.12,z=Math.sin(k*0.7)*0.4;tr.push(mtx(x,0.45+Math.sin(k)*0.3,z,0,1));}
      inst(g,comp(function(n){P(n,bx(0.06,0.03,0.06),0xe8dcc0,0,0,0);}),tr);}
    if(lod<2)P(g,ext(shp(blob(14,0.5,0.25,0.2,seed)),0.04,0,1),0xfbcfe8,1.4,0.02,1.1);
    return{g:g,h:1.6,r:2.5};};
  B.komodo=function(lod,seed){var g=G(),r=rng(seed||6);pad(g,2.3,2.0,0xd8c48c,seed,0.12);hill(g,1.2,0.7,1.0,0x9fbf5a,lod===0?18:9,seed,-1.0,-0.9,0.2);
    var d=G(g);d.position.set(0.3,0.12,0.3);d.rotation.y=-0.5;var C=0x6b6a4a,CD=0x56553a;
    var segs=lod===0?9:lod===1?5:3;for(var i=0;i<segs;i++){var t=i/(segs-1),w=0.22*(1-t*0.75)+0.03;P(d,sp(w,lod===0?10:6,lod===0?8:5),i%2?C:CD,-t*1.4,0.18+w*0.4,Math.sin(t*3)*0.12);}
    P(d,bx(0.36,0.16,0.22),C,0.32,0.24,0);P(d,bx(0.22,0.08,0.16),CD,0.55,0.2,0);
    if(lod<2)[[0.1,0.18],[0.1,-0.18],[-0.45,0.2],[-0.45,-0.2]].forEach(function(p){var l=P(d,cy(0.04,0.05,0.22,5),CD,p[0],0.1,p[1]);l.rotation.x=p[1]>0?0.5:-0.5;});
    if(lod===0){P(d,bx(0.12,0.01,0.02),0xffc5a1,0.7,0.18,0);}
    if(lod<2)K.scatterTrees(g,lod===0?10:5,2.0,1.8,function(x,z){return Math.hypot(x-0.3,z-0.3)<1.1;},seed,lod,0.2,0.1);
    return{g:g,h:1.3,r:2.3};};
  B.snorkel=function(lod,seed){var g=G(),r=rng(seed||5);seaPatch(g,2.5,2.2,0x16c3d6,lod,seed);var cols=[0xff7a59,0xffc531,0xf472b6,0x34d399,0xa78bfa];
    var n=lod===0?40:lod===1?16:6,ms=[],cc=[];for(var i=0;i<n;i++){var a=r()*Math.PI*2,d=Math.sqrt(r())*1.8;ms.push(mtx(Math.cos(a)*d,0,Math.sin(a)*d*0.9,r()*6,0.12+r()*0.18));cc.push(cols[i%5]);}
    inst(g,comp(function(n2){P(n2,ic(1,lod===0?1:0),0xffffff,0,0.3,0);P(n2,cy(0.25,0.4,0.9,6),0xffffff,0.8,0.4,0.3);}),ms,cc);
    if(lod<2){var f=[];for(var k=0;k<(lod===0?24:8);k++){var a2=r()*Math.PI*2,d2=0.4+r()*1.5;f.push(mtx(Math.cos(a2)*d2,0.12,Math.sin(a2)*d2,a2,0.6+r()*0.4));}
      inst(g,comp(function(n3){P(n3,sp(0.06,8,6),0xffb020,0,0,0);P(n3,co(0.04,0.06,5),0xff7a00,-0.08,0,0,0,0,Math.PI/2);}),f);
      K.boat(g,1.4,-1.2,0.4,0x0e7c8c,lod,0.85);var pr=P(g,bx(0.18,0.04,1.4),0xa07850,-1.6,0.15,-0.6);}
    return{g:g,h:0.8,r:2.4};};
  B.coral=B.snorkel;
  B.shark=function(lod,seed){var g=G();seaPatch(g,2.4,2.2,0x1fb2cf,lod,seed);var pen=G(g);var n=lod===0?16:8;
    for(var i=0;i<n;i++){var a=i/n*Math.PI*2;P(pen,cy(0.03,0.03,0.5,5),0x8a5a34,Math.cos(a)*1.0,0.2,Math.sin(a)*0.8);}
    var dk=new THREE.Mesh(tor(1.0,0.06,4,lod===0?32:16),cm(0xa07850));dk.rotation.x=Math.PI/2;dk.scale.y=0.8;dk.position.y=0.38;pen.add(dk);
    [[0.2,0.1,0.6],[-0.3,-0.2,-0.8]].forEach(function(s){var f=P(g,co(0.08,0.22,lod===0?8:4),0x5b6b78,s[0],0.18,s[1]);f.rotation.y=s[2];});
    var h=K.house(g,1.6,-1.1,0.7,0.6,0.4,0xe7c697,0x8a5a34,0.3,lod);P(g,bx(0.15,0.04,0.9),0xa07850,1.1,0.2,-0.6);
    return{g:g,h:1.0,r:2.3};};
  /* ---------- mountains & highlands ---------- */
  function volcano(g,R,H,crR,col,seed,lod,x,z,inner){var seg=lod===0?64:lod===1?32:16,rows=lod===0?20:lod===1?10:5,gg=new THREE.CylinderGeometry(crR,R,H,seg,rows,true),
      p=gg.attributes.position,rr=rng(seed||3),cl=[];for(var i=0;i<p.count;i++){var y=p.getY(i),a=Math.atan2(p.getZ(i),p.getX(i)),t=(y+H/2)/H,
      ridge=1+0.08*Math.sin(a*9+rr()*0.5)*(1-t)+0.04*(rr()-0.5);p.setX(i,p.getX(i)*ridge);p.setZ(i,p.getZ(i)*ridge);var c=new THREE.Color(col).lerp(new THREE.Color(0x8a7d6c),t*0.85);cl.push(c.r,c.g,c.b);}
    gg.setAttribute("color",new THREE.Float32BufferAttribute(cl,3));gg.computeVertexNormals();var m=new THREE.Mesh(gg,VC);m.position.set(x||0,H/2,z||0);g.add(m);
    if(inner!==false){var ig=new THREE.CircleGeometry(crR*0.98,seg);ig.rotateX(-Math.PI/2);P(g,ig,inner||0x5a5048,x||0,H-0.06,z||0);}return m;}
  B.bromo=function(lod,seed){var g=G(),r=rng(seed||4);pad(g,2.5,2.3,0xcfc2a8,seed,0.08);
    var sand=new THREE.CircleGeometry(2.1,lod===0?48:24);sand.rotateX(-Math.PI/2);P(g,sand,0xbfae92,0,0.1,0);
    volcano(g,1.0,1.1,0.28,0x9b8e7f,seed,lod,0.25,0.15,0x3a3430);volcano(g,0.85,0.75,0.42,0x7fa860,seed+1,lod,-0.95,0.55,0x6c9a50);
    volcano(g,1.1,2.1,0.12,0x6f9d55,seed+2,lod,-0.4,-1.4,0x6f6a62);
    if(lod<2){var sm=[];for(var k=0;k<(lod===0?7:3);k++)sm.push(mtx(0.25+Math.sin(k)*0.1,1.3+k*0.22,0.15,0,0.16+k*0.05));inst(g,comp(function(n){P(n,ic(1,1),0xf3f1ec,0,0,0);}),sm);
      var rim=new THREE.Mesh(tor(2.1,0.18,5,lod===0?48:24),cm(0x8da36a));rim.rotation.x=Math.PI/2;rim.position.y=0.15;rim.scale.z=0.6;g.add(rim);
      K.stairs(g,0.7,0.6,0.9,lod===0?12:5,0.18,0.07,0.08,0xe8dcc0);
      if(lod===0){for(var j=0;j<4;j++){var jeep=G(g);jeep.position.set(1.2-j*0.35,0.12,1.3+Math.sin(j)*0.15);P(jeep,bx(0.22,0.1,0.12),[0x2e7d32,0xc62828,0x1565c0,0xf9a825][j],0,0.07,0);P(jeep,bx(0.14,0.07,0.11),0xdddddd,-0.02,0.15,0);}}}
    return{g:g,h:2.3,r:2.5};};
  B.bromoSmall=function(lod,seed){var g=G();pad(g,2.2,2.0,0xcfc2a8,seed,0.08);volcano(g,1.5,1.6,0.35,0x8f8273,seed,lod,0,0,0x3a3430);
    if(lod<2){var sm=[];for(var k=0;k<(lod===0?6:3);k++)sm.push(mtx(Math.sin(k)*0.1,1.85+k*0.25,0,0,0.2+k*0.05));inst(g,comp(function(n){P(n,ic(1,1),0xf3f1ec,0,0,0);}),sm);}
    return{g:g,h:2.4,r:2.2};};
  B.merapiSmall=B.bromoSmall;
  B.sandsea=function(lod,seed){var g=G(),r=rng(seed||9);pad(g,2.4,2.1,0xcdbb9a,seed,0.06);hill(g,2.25,0.28,1.95,0xc8b18d,lod===0?40:lod===1?20:10,seed||9,0,0,0.25);if(lod<2){for(var j=0;j<(lod===0?5:2);j++){var jeep=G(g);jeep.position.set(-1+j*0.5,0.26,Math.sin(j*1.3)*0.6);jeep.rotation.y=j;
      P(jeep,bx(0.3,0.12,0.16),[0x2e7d32,0xc62828,0x1565c0,0xf9a825,0xffffff][j],0,0.09,0);P(jeep,bx(0.18,0.09,0.15),0xdddddd,-0.03,0.19,0);}
      var hz=[];for(var k=0;k<(lod===0?9:4);k++)hz.push(mtx(-1.6+k*0.4,0.1,-1.2+r()*0.3,r()*3,0.18+r()*0.1));inst(g,comp(function(n){P(n,dd(1),0x9b8e7f,0,0.4,0);}),hz);}
    volcano(g,0.9,0.95,0.3,0x9b8e7f,seed,lod,1.2,-0.9,0x3a3430);return{g:g,h:1.2,r:2.4};};
  B.savanna=function(lod,seed){var g=G(),r=rng(seed||10);pad(g,2.4,2.1,0x9ccf5a,seed,0.06);hill(g,1.4,0.55,1.1,0xb5d36a,lod===0?32:16,seed+1,-0.7,-0.5,0.2);hill(g,1.2,0.45,1.0,0xa6cf62,lod===0?32:16,seed+2,0.9,0.4,0.2);
    if(lod<2){var L=[];for(var k=0;k<(lod===0?14:6);k++)L.push([-1.8+r()*3.6,-1.5+r()*3,0.6+r()*0.4,0,0.2]);K.trees(g,L,lod);
      if(lod===0){for(var hh=0;hh<4;hh++){var h2=G(g);h2.position.set(-0.6+hh*0.35,0.3,0.6);P(h2,bx(0.22,0.1,0.07),0x7a4a2a,0,0.12,0);P(h2,bx(0.06,0.1,0.06),0x7a4a2a,0.12,0.2,0);
        [[-0.08,-0.02],[0.08,-0.02],[-0.08,0.02],[0.08,0.02]].forEach(function(q){P(h2,bx(0.025,0.1,0.025),0x5b3a1e,q[0],0.04,q[1]);});}}}
    return{g:g,h:1.0,r:2.4};};
  B.sikunir=function(lod,seed){var g=G();hill(g,2.3,1.3,2.0,0x6fbf5c,lod===0?32:lod===1?16:10,seed||11,0,0,0.12);
    if(lod<2){var tg=[];for(var i=0;i<(lod===0?60:24);i++){var a=i/(lod===0?60:24)*Math.PI*2,d=1.2+(i%3)*0.3;tg.push(mtx(Math.cos(a)*d,0.55-(d-1.2)*0.5,Math.sin(a)*d*0.9,0,0.6,0,0,0.5));}
      inst(g,comp(function(n){P(n,bx(0.18,0.08,0.06),0x5f9e3a,0,0.04,0);}),tg);
      var dk=G(g);dk.position.y=1.25;P(dk,cy(0.45,0.45,0.06,lod===0?20:10),0xa07850,0,0,0);for(var k=0;k<(lod===0?12:6);k++){var a2=k/(lod===0?12:6)*Math.PI*2;P(dk,cy(0.012,0.012,0.22,4),0x6b4423,Math.cos(a2)*0.43,0.11,Math.sin(a2)*0.43);}
      K.stairs(g,0.9,0.7,0.8,lod===0?10:5,0.2,0.08,0.1,0xb08a5a);}
        return{g:g,h:2.0,r:2.3};};
  B.viewpoint=function(lod,seed){var g=G(),r=rng(seed||13);hill(g,2.2,1.0,1.9,0x6fc85a,lod===0?28:14,seed||13,0,0,0.15);
    var dk=G(g);dk.position.set(0.2,0.98,0.1);P(dk,bx(1.1,0.07,0.6),0xa07850,0,0,0);var n=lod===0?10:4;for(var i=0;i<n;i++)P(dk,cy(0.012,0.012,0.22,4),0x6b4423,-0.53+i*(1.06/(n-1)),0.11,0.3);
    P(dk,bx(1.1,0.03,0.03),0x6b4423,0,0.22,0.3);for(var k=0;k<4;k++)P(dk,cy(0.03,0.03,0.9,5),0x6b4423,(k%2-0.5)*1.0,-0.45,(Math.floor(k/2)-0.5)*0.5);
    K.flag(g,-0.6,0.2,1.6,0xff3b30);if(lod<2){var ms=G(g);ms.position.set(-0.9,0.6,0.9);K.tajug(ms,0.5,1,0xc2410c,0.3,lod,false);P(ms,bx(0.35,0.3,0.35),0xfff3e0,0,0.15,0);}
    if(lod<2)K.scatterTrees(g,lod===0?18:8,2.0,1.7,function(x,z){return Math.hypot(x-0.2,z-0.1)<0.8;},seed,lod,0.3,0.3);
    return{g:g,h:1.8,r:2.2};};
  B.pengger=function(lod,seed){var g=G(),r=rng(seed||14);hill(g,2.3,0.8,2.0,0x5fae4f,lod===0?24:12,seed||14,0,0,0.1);
    var L=[];for(var i=0;i<(lod===0?70:lod===1?32:12);i++){var a=r()*Math.PI*2,d=0.5+Math.sqrt(r())*1.5;L.push([Math.cos(a)*d,Math.sin(a)*d*0.85,0.75+r()*0.5,1,Math.max(0,0.7-d*0.3)]);}
    K.trees(g,L,lod);var art=G(g);art.position.set(0.1,0.72,0.2);
    var n=lod===0?14:6;for(var k=0;k<n;k++){var a2=k/n*Math.PI;var b=P(art,bx(0.05,0.05,0.7),0x9a6b3c,Math.cos(a2)*0.5,Math.sin(a2)*0.5,0);b.rotation.z=a2;}
    P(art,bx(1.2,0.05,0.5),0xa07850,0,0,0);if(lod<2)K.stairs(g,-0.6,0.7,0.6,lod===0?8:4,0.2,0.08,0.1,0xb08a5a);
    return{g:g,h:1.8,r:2.3};};
  B.mangunan=B.pengger;
  B.tea=function(lod,seed){var g=G();hill(g,2.4,0.9,2.1,0x76b84e,lod===0?32:14,seed||15,0,0,0.08);var ms=[],rows=lod===0?9:lod===1?5:3;
    for(var j=0;j<rows;j++){var rr=0.4+j*(1.7/rows),n=Math.floor(rr*(lod===0?18:9));for(var i=0;i<n;i++){var a=i/n*Math.PI*2,y=0.9*Math.sqrt(Math.max(0,1-Math.pow(rr/2.3,2)))-0.05;
      ms.push(mtx(Math.cos(a)*rr,y,Math.sin(a)*rr*0.88,-a,1,0,0,0.7));}}
    inst(g,comp(function(n2){P(n2,sp(0.13,lod===0?8:5,lod===0?6:4),0x2f8f3e,0,0.06,0);}),ms);
    if(lod<2){var h=K.house(g,1.4,1.2,0.5,0.4,0.3,0xffffff,0x0e7c8c,0.6,lod);h.position.y=0.2;}return{g:g,h:1.2,r:2.4};};
  B.lembang=B.tea;
  B.apple=function(lod,seed){var g=G(),r=rng(seed||16);pad(g,2.3,2.0,0x8fd46a,seed);var ms=[],ap=[];
    for(var i=0;i<(lod===0?6:lod===1?4:3);i++)for(var j=0;j<(lod===0?5:3);j++){var x=-1.5+i*(3/(lod===0?5:lod===1?3:2)),z=-1.2+j*(2.4/(lod===0?4:2));ms.push(mtx(x,0.12,z,r()*6,0.7+r()*0.2));}
    inst(g,comp(function(n){P(n,cy(0.05,0.07,0.45,6),0x7a5230,0,0.22,0);P(n,ic(0.32,lod===0?1:0),0x3f9e4a,0,0.6,0);if(lod<2){for(var k=0;k<6;k++)P(n,sp(0.05,6,4),0xd62828,Math.cos(k)*0.26,0.55+(k%2)*0.12,Math.sin(k)*0.26);}}),ms);
    if(lod<2){K.house(g,1.7,-1.3,0.6,0.5,0.35,0xffffff,0xc2410c,0.3,lod);for(var b=0;b<(lod===0?4:2);b++)P(g,cy(0.08,0.07,0.1,10),0xb08a5a,1.2+b*0.2,0.17,-0.6);}
    return{g:g,h:1.3,r:2.3};};
  /* ---------- water features ---------- */
  B.waterfall=function(lod,seed){var g=G(),r=rng(seed||17);pad(g,2.3,2.0,0x6fc85a,seed);
    var cl=hill(g,1.9,2.4,1.0,0x8c8a7a,lod===0?28:lod===1?14:8,seed,0,-1.0,0.25);
    var lips=lod===0?3:lod===1?2:1;for(var t=0;t<lips;t++){var h=2.1-t*0.75,w=0.5-t*0.06;
      var f=new THREE.Mesh(new THREE.PlaneGeometry(w,lod===2?2.0:0.75,1,lod===0?6:2),new THREE.MeshStandardMaterial({color:0xe9fbff,roughness:0.2,transparent:true,opacity:0.88}));
      f.position.set(0,lod===2?1.1:h-0.35,-0.1+t*0.12);g.add(f);if(lod===2)break;}
    if(lod===0){var st=[];for(var s=0;s<26;s++)st.push(mtx((r()-0.5)*0.45,0.3+r()*1.8,-0.05+r()*0.1,0,0.4+r()*0.6,0,0,2.5));inst(g,comp(function(n){P(n,bx(0.02,0.18,0.01),0xffffff,0,0,0);}),st);}
    K.water(g,0.85,0.55,0x3cc6d9,0.14,seed,lod);
    if(lod<2){var mist=[];for(var k=0;k<(lod===0?9:4);k++)mist.push(mtx((r()-0.5)*0.6,0.2+r()*0.2,0.1+r()*0.3,0,0.12+r()*0.12));inst(g,comp(function(n){P(n,ic(1,1),0xffffff,0,0,0);}),mist);
      K.rocks(g,lod===0?16:7,1.0,0.7,0x8d8378,seed,lod,0.06,0.16,0.1);
      K.scatterTrees(g,lod===0?20:8,2.1,1.8,function(x,z){return Math.abs(x)<1.1&&z<0.9;},seed,lod,0.2);
      var br=P(g,bx(1.2,0.04,0.16),0xa07850,0,0.32,0.75);P(g,bx(1.2,0.03,0.02),0x6b4423,0,0.46,0.68);P(g,bx(1.2,0.03,0.02),0x6b4423,0,0.46,0.82);}
    return{g:g,h:2.4,r:2.3};};
  B.lake=function(lod,seed,opt){var g=G(),r=rng(seed||18);opt=opt||{};pad(g,2.4,2.1,0x7dcc63,seed);K.water(g,1.65,1.25,opt.col||0x2bb8d6,0.16,seed,lod);
    if(opt.hills!==false){hill(g,1.1,1.2,0.8,0x5aa64d,lod===0?18:9,seed+2,-1.3,-1.4,0.2);hill(g,1.3,0.9,0.9,0x66b552,lod===0?18:9,seed+3,1.2,-1.5,0.2);}
    if(lod<2){P(g,bx(0.16,0.04,0.9),0xa07850,1.1,0.2,0.9);K.boat(g,0.3,0.3,0.4,0xff5a3c,lod,0.7);if(lod===0)K.boat(g,-0.6,-0.2,-0.7,0xffc531,lod,0.6);
      K.scatterTrees(g,lod===0?22:9,2.2,1.9,function(x,z){return Math.pow(x/1.8,2)+Math.pow(z/1.4,2)<1;},seed,lod,0.4);
      var gz=G(g);gz.position.set(-1.5,0.12,1.0);for(var k=0;k<4;k++)P(gz,cy(0.02,0.02,0.4,5),0x6b4423,(k%2-0.5)*0.4,0.2,(Math.floor(k/2)-0.5)*0.4);K.tajug(gz,0.6,1,0xc2410c,0.4,lod,false);}
    return{g:g,h:1.3,r:2.4};};
  B.lake2=function(lod,seed){return B.lake(lod,seed,{col:0x1d9fd1});};
  B.ulundanu=function(lod,seed){var g=G();var L=B.lake(lod,seed,{col:0x3aa7c9});g.add(L.g);var t=G(g);t.position.set(0.2,0.14,0.0);
    function meru(x,z,tiers,s){var m=G(t);m.position.set(x,0,z);P(m,bx(0.5*s,0.18*s,0.5*s),0xd6c7a8,0,0.09*s,0);P(m,bx(0.36*s,0.3*s,0.36*s),0xc9a77a,0,0.33*s,0);var y=0.48*s,w=0.75*s;
      for(var i=0;i<tiers;i++){var rf=P(m,new THREE.ConeGeometry(w*0.72,0.12*s,4),0x2f2a26,0,y+0.06*s,0,Math.PI/4);y+=0.13*s;P(m,bx(w*0.25,0.05*s,w*0.25),0x8a6b4a,0,y,0);y+=0.04*s;w*=0.85;}
      P(m,cy(0.01,0.03*s,0.12*s,5),GOLD,0,y+0.05*s,0);}
    meru(0,0,lod===2?7:11,1.3);meru(0.75,0.3,lod===2?3:5,0.9);var pl=P(t,cy(0.65,0.7,0.1,lod===0?20:10),0xbdb19b,0.35,-0.02,0.12);
    if(lod<2){K.gapura(t,0.35,0xb84a2b,lod,true).position.set(-0.6,0,0.55);}return{g:g,h:2.1,r:2.4};};
  B.river=function(lod,seed){var g=G(),r=rng(seed||19);var c1=hill(g,0.9,1.4,2.2,0x5aa64d,lod===0?20:10,seed,-1.2,0,0.25),c2=hill(g,0.9,1.5,2.2,0x5fae4f,lod===0?20:10,seed+1,1.2,0,0.25);
    var w=new THREE.PlaneGeometry(1.2,4.2,2,lod===0?24:8);w.rotateX(-Math.PI/2);var p=w.attributes.position;for(var i=0;i<p.count;i++)p.setX(i,p.getX(i)+Math.sin(p.getZ(i)*1.4)*0.25);
    var wm=new THREE.Mesh(w,WATER(0x2fb5a8));wm.position.y=0.1;g.add(wm);
    if(lod<2){for(var k=0;k<(lod===0?4:2);k++){var raft=G(g);raft.position.set(Math.sin(k*1.4)*0.25,0.14,-1.2+k*0.8);P(raft,cy(0.12,0.12,0.5,8),[0xff7a00,0xffc531,0x1565c0,0xff3b30][k],0,0,0,0,Math.PI/2);}
      K.rocks(g,lod===0?14:6,0.5,2.0,0x7d766c,seed,lod,0.05,0.14,0.05);K.scatterTrees(g,lod===0?18:8,2.2,2.0,function(x,z){return Math.abs(x)<0.9;},seed,lod,0,1.1);}
    return{g:g,h:1.6,r:2.3};};
  B.cave=function(lod,seed){var g=G(),r=rng(seed||20);pad(g,2.2,2.0,0x8fd46a,seed);var m=hill(g,1.8,1.6,1.5,0x9c9283,lod===0?28:14,seed,0,-0.2,0.3);
    var mouth=P(g,new THREE.SphereGeometry(0.55,lod===0?18:10,lod===0?10:6,0,Math.PI*2,0,Math.PI/2),0x1e1a17,0,0.1,1.12);mouth.scale.set(1,0.95,0.35);
    if(lod<2){var st=[];for(var k=0;k<(lod===0?10:4);k++)st.push(mtx(-0.4+k*0.09,0.55,1.15,0,0.06+r()*0.05,Math.PI,0,2.2));inst(g,comp(function(n){P(n,co(1,1,5),0xb5aa98,0,0,0);}),st);
      K.stairs(g,0,1.8,0,lod===0?7:3,0.5,0.04,0.12,0xd9d2c3);K.lamp(g,-0.55,1.55,0.45);K.lamp(g,0.55,1.55,0.45);
      K.scatterTrees(g,lod===0?14:6,1.9,1.6,function(x,z){return z>0.6&&Math.abs(x)<0.8||Math.hypot(x,z+0.2)<1.4;},seed,lod,0.1,0.1);
      if(lod===0)K.water(g,0.4,0.25,0x2bb8d6,0.14,seed,lod).position.set(0.9,0.14,1.4);}
    return{g:g,h:1.7,r:2.2};};
  B.crater=function(lod,seed,opt){var g=G();opt=opt||{};pad(g,2.4,2.2,0x9c9283,seed,0.1);var v=volcano(g,2.2,0.9,1.3,opt.rim||0x8e8676,seed,lod,0,0,false);
    K.water(g,1.2,1.15,opt.lake||0x63d6c9,0.75,seed,lod);
    if(lod<2){var sm=[];for(var k=0;k<(lod===0?10:4);k++)sm.push(mtx(-0.5+k*0.15,1.0+(k%3)*0.2,0.3,0,0.12+(k%3)*0.05));inst(g,comp(function(n){P(n,ic(1,1),0xffffff,0,0,0);}),sm);
      if(opt.sulfur){K.rocks(g,lod===0?12:5,1.1,1.0,0xf5d742,seed,lod,0.05,0.12,0.78);}
      K.stairs(g,1.5,1.2,-0.9,lod===0?9:4,0.2,0.08,0.08,0xd9d2c3);}
    return{g:g,h:1.4,r:2.4};};
  B.kawahputih=function(lod,seed){return B.crater(lod,seed,{lake:0xb9f0dc,rim:0xd6d0c2});};
  B.ijen=function(lod,seed){return B.crater(lod,seed,{lake:0x5fd3c4,sulfur:true});};
  B.nepal=function(lod,seed){var g=G(),r=rng(seed||21);var h=hill(g,2.3,1.9,2.0,0x7cc96a,lod===0?28:14,seed,0,0,0.1);var n=lod===0?28:lod===1?14:6;
    var cols=[0xffffff,0xfff3e0,0xffe0b2,0xb3e5fc],roofs=[0xc2410c,0x0e7c8c,0x2f855a,0xb91c1c];
    for(var i=0;i<n;i++){var a=r()*Math.PI*2,d=0.3+r()*1.6,y=1.9*Math.sqrt(Math.max(0,1-Math.pow(d/2.3,2)))*0.95;var x=Math.cos(a)*d,z=Math.sin(a)*d*0.87;
      K.house(g,x,z,0.26,0.22,0.18,cols[i%4],roofs[i%4],r()*6,lod).position.y=y-0.06;}
    if(lod<2)K.scatterTrees(g,lod===0?16:6,2.2,1.9,null,seed,lod,0.3,0.2);return{g:g,h:2.3,r:2.3};};
  B.flower=function(lod,seed){var g=G(),r=rng(seed||22);pad(g,2.3,2.0,0x8fd46a,seed);var cols=[0xff4d6d,0xffc531,0xff8fab,0xffffff,0xa78bfa,0xff7a00];
    var rows=lod===0?9:lod===1?5:3,ms=[],cc=[];for(var j=0;j<rows;j++){var z=-1.4+j*(2.8/(rows-1));P(g,bx(3.4,0.08,0.18),0x7a5230,0,0.14,z);
      var n=lod===0?30:lod===1?12:0;for(var i=0;i<n;i++){ms.push(mtx(-1.65+i*(3.3/(n-1)),0.2,z,0,0.8+r()*0.3));cc.push(cols[j%6]);}}
    if(n||lod<2)inst(g,comp(function(n2){P(n2,cy(0.01,0.01,0.12,4),0x2f8f3e,0,0.06,0);P(n2,sp(0.05,lod===0?6:4,4),0xffffff,0,0.13,0);}),ms,cc);
    if(lod===2){for(var k=0;k<rows;k++)P(g,bx(3.2,0.1,0.14),cols[k%6],0,0.22,-1.4+k*1.4);}
    var wm=G(g);wm.position.set(1.5,0.12,-1.5);P(wm,cy(0.15,0.22,1.0,8),0xffffff,0,0.5,0);P(wm,co(0.25,0.3,8),0xc2410c,0,1.15,0);
    var bl=G(wm);bl.position.set(0,0.95,0.24);for(var b=0;b<4;b++){var bb=P(bl,bx(0.07,0.6,0.02),0xf3e5cf,0,0,0);bb.rotation.z=b*Math.PI/2;bb.position.set(Math.sin(b*Math.PI/2)*0.3,Math.cos(b*Math.PI/2)*0.3,0);bb.rotation.z=-b*Math.PI/2;}
    if(lod<2){var gz=G(g);gz.position.set(-1.6,0.12,1.4);for(var q=0;q<4;q++)P(gz,cy(0.02,0.02,0.4,5),0xffffff,(q%2-0.5)*0.4,0.2,(Math.floor(q/2)-0.5)*0.4);K.tajug(gz,0.6,1,0xff8fab,0.4,lod,false);}
    return{g:g,h:1.4,r:2.3};};
  /* ---------- buildings ---------- */
  function colonial(g,w,d,h,wall,roof,lod,cols){var b=G(g);P(b,bx(w+0.2,0.12,d+0.3),0xd9d2c3,0,0.06,0);P(b,bx(w,h,d),wall,0,0.12+h/2,0);
    var rf=P(b,new THREE.ConeGeometry(Math.max(w,d)*0.74,h*0.45,4),roof,0,0.12+h+h*0.22,0,Math.PI/4);rf.scale.z=d/w;
    if(lod<2){var nw=Math.max(2,lod===0?Math.round(w*4):Math.round(w*2)),ms=[];for(var fl=0;fl<(h>0.9?2:1);fl++)for(var i=0;i<nw;i++){var x=(i/(nw-1)-0.5)*w*0.86,y=0.12+h*(fl?0.72:0.32);
      ms.push(mtx(x,y,d/2+0.01,0,1));ms.push(mtx(x,y,-d/2-0.01,0,1));}
      inst(b,comp(function(n){P(n,bx(0.12,0.2,0.02),0x2f6f8f,0,0,0);if(lod===0){P(n,bx(0.16,0.03,0.03),0xffffff,0,0.12,0);P(n,bx(0.03,0.22,0.03),0xffffff,0,0,0);}}),ms);}
    if(cols&&lod<2){var n2=lod===0?6:4;for(var c=0;c<n2;c++)P(b,cy(0.045,0.05,h*0.8,lod===0?10:6),0xffffff,(c/(n2-1)-0.5)*w*0.5,0.12+h*0.4,d/2+0.22);
      var pd=P(b,new THREE.ConeGeometry(w*0.36,0.3,3),0xffffff,0,0.12+h*0.9,d/2+0.22,0,0,0);pd.rotation.x=0;pd.scale.z=0.2;P(b,bx(w*0.55,0.08,0.4),0xffffff,0,0.12+h*0.82,d/2+0.12);}
    return b;}
  B.museum=function(lod,seed){var g=G(),r=rng(seed||23);pad(g,2.3,2.0,0x8fd46a,seed);colonial(g,2.6,1.4,0.95,[0xfff7ea,0xf3e5cf,0xffffff][Math.floor(r()*3)],0xb84a2b,lod,true).position.z=-0.3;
    if(lod<2){K.stairs(g,0,0.55,0,3,1.2,0.04,0.1,0xd9d2c3);var lawn=P(g,bx(2.4,0.04,0.8),0x6fc85a,0,0.14,1.35);
      [[-1.2,1.3],[1.2,1.3]].forEach(function(p){K.tree(g,p[0],p[1],0.6,null,null,r).position.y=0.12;});K.flag(g,0,1.5,1.4,0xff3b30);
      for(var k=0;k<(lod===0?6:2);k++)K.lamp(g,-1.0+k*(2.0/Math.max(1,(lod===0?5:1))),1.75,0.35);}
    return{g:g,h:1.8,r:2.3};};
  B.braga=function(lod,seed){var g=G(),r=rng(seed||24);pad(g,2.4,2.0,0xd9d2c3,seed);P(g,bx(4.2,0.03,0.7),0x5a5a5a,0,0.13,0.1);
    var W=[0xfff7ea,0xffe0b2,0xd7ccc8,0xffffff,0xb3e5fc,0xfff3c4],n=lod===0?8:lod===1?5:3;
    [-1,1].forEach(function(side){for(var i=0;i<n;i++){var w=3.8/n*0.92,h=0.6+r()*0.6,x=-1.9+(i+0.5)*(3.8/n);var b=colonial(g,w,0.6,h,W[(i+(side>0?2:0))%6],[0xb84a2b,0x7c2d12,0x4a3628][i%3],lod,false);b.position.set(x,0.1,side*0.75);
      if(lod===0){var aw=P(g,bx(w*0.9,0.03,0.2),[0xff5a3c,0x12b5a5,0xffc531][i%3],x,0.45,side*0.38);}}});
    if(lod<2){for(var k=0;k<(lod===0?8:4);k++)K.lamp(g,-1.8+k*(3.6/((lod===0?8:4)-1)),0.47,0.4);if(lod===0){for(var c=0;c<3;c++){var car=G(g);car.position.set(-1+c*0.9,0.14,0.1+(c%2)*0.15);P(car,bx(0.3,0.1,0.15),[0x1565c0,0xc62828,0xffffff][c],0,0.06,0);P(car,bx(0.17,0.08,0.14),0xcfd8dc,-0.02,0.15,0);}}}
    return{g:g,h:1.6,r:2.4};};
  B.malioboro=B.braga;B.beringharjo=function(lod,seed){var g=G();var b=B.braga(lod,seed);g.add(b.g);var m=colonial(g,1.6,0.9,1.0,0xfff7ea,0x2f6f8f,lod,true);m.position.set(0,0.1,-1.3);return{g:g,h:1.8,r:2.4};};
  B.keraton=function(lod,seed){var g=G(),r=rng(seed||25);pad(g,2.5,2.3,0xe9dfc9,seed);P(g,bx(4.4,0.05,4.0),0xe5d9bf,0,0.13,0);
    var wall=[[-2.1,-1.9],[2.1,-1.9],[2.1,1.9],[-2.1,1.9],[-2.1,-1.9]];for(var i=0;i<4;i++){var a=wall[i],b=wall[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);var m=P(g,bx(L,0.28,0.1),0xf7f1e4,(a[0]+b[0])/2,0.27,(a[1]+b[1])/2);m.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0]);}
    var gp=K.gapura(g,0.7,0xf3ecdf,lod,false);gp.position.set(0,0.12,1.9);var pd=K.joglo(g,2.0,1.5,0x3d2b20,0xf3e5cf,lod,true);pd.position.set(0,0.12,0.3);
    var dl=K.joglo(g,1.3,0.9,0x5b3a1e,0xf7ead2,lod,false);dl.position.set(0,0.12,-1.2);
    if(lod<2){[[-1.5,-0.6],[1.5,-0.6]].forEach(function(p){var s=K.joglo(g,0.8,0.6,0x5b3a1e,0xf7ead2,lod,false);s.position.set(p[0],0.12,p[1]);});
      [[-1.2,1.2],[1.2,1.2]].forEach(function(p){var bn=G(g);bn.position.set(p[0],0.12,p[1]);P(bn,cy(0.08,0.12,0.5,8),0x6b4423,0,0.25,0);P(bn,sp(0.5,lod===0?14:8,lod===0?10:6),0x2f8f4e,0,0.75,0).scale.y=0.7;});}
    return{g:g,h:1.8,r:2.5};};
  B.alkid=function(lod,seed){var g=G();pad(g,2.3,2.1,0x9ad56b,seed);[[-0.5,0],[0.5,0]].forEach(function(p){var bn=G(g);bn.position.set(p[0],0.12,p[1]);P(bn,cy(0.1,0.16,0.7,8),0x6b4423,0,0.35,0);
      P(bn,sp(0.6,lod===0?16:8,lod===0?10:6),0x2f8f4e,0,1.0,0).scale.y=0.75;var f=P(bn,cy(0.62,0.62,0.18,lod===0?20:10,true),0xffffff,0,0.15,0);});
    if(lod<2){var c=[0xff5a3c,0xffc531,0x12b5a5,0xa78bfa];for(var k=0;k<(lod===0?6:3);k++){var car=G(g);car.position.set(Math.cos(k)*1.5,0.12,Math.sin(k)*1.3);car.rotation.y=k;P(car,bx(0.35,0.12,0.22),c[k%4],0,0.1,0);P(car,bx(0.37,0.03,0.24),0xfff3c4,0,0.32,0);
      for(var q=0;q<4;q++)P(car,cy(0.008,0.008,0.18,4),0xffffff,(q%2-0.5)*0.32,0.22,(Math.floor(q/2)-0.5)*0.2);}}
    return{g:g,h:1.4,r:2.3};};
  /* Hindu candi (generic temple); also Candi Ijo, Sukuh, Cetho, Plaosan, Sewu, Gedong Songo */
  B.temple=function(lod,seed){var g=G(),r=rng(seed||26),ST=0x8f887d,STL=0xa8a196;pad(g,2.3,2.1,0x8fd46a,seed);
    function candi(x,z,s){var c=G(g);c.position.set(x,0.12,z);c.scale.setScalar(s);P(c,bx(1.3,0.28,1.3),STL,0,0.14,0);P(c,bx(1.0,0.12,1.0),ST,0,0.34,0);P(c,bx(0.8,0.7,0.8),STL,0,0.75,0);
      if(lod<2){[0,1,2,3].forEach(function(k){var a=k*Math.PI/2;var n=P(c,bx(0.26,0.4,0.05),0x6c655b,Math.sin(a)*0.41,0.75,Math.cos(a)*0.41);n.rotation.y=a;});}
      var y=1.1,w=0.95;for(var t=0;t<(lod===2?3:5);t++){P(c,bx(w,0.14,w),t%2?ST:STL,0,y+0.07,0);if(lod===0){[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(function(q){P(c,co(0.05,0.14,6),ST,q[0]*w*0.45,y+0.21,q[1]*w*0.45);});}y+=0.16;w*=0.8;}
      P(c,cy(0.06,0.14,0.3,8),ST,0,y+0.15,0);K.stairs(c,0,0.8,0,4,0.3,0.07,0.08,STL);}
    candi(0,-0.2,1.15);if(lod<2){candi(-1.4,0.9,0.55);candi(1.4,0.9,0.55);}
    if(lod===0){K.rocks(g,16,2.0,1.8,0x8d8378,seed,lod,0.05,0.12,0.12);}
    return{g:g,h:2.3,r:2.3};};
  B.candiijo=B.temple;
  B.tanahlot=function(lod,seed){var g=G();seaPatch(g,2.5,2.3,0x1fb2cf,lod,seed);var rk=hill(g,1.1,1.3,0.9,0x6f6455,lod===0?24:12,seed,0,0,0.3);
    P(g,ic(0.9,lod===0?2:1),0x3f9e4a,0,1.15,0).scale.y=0.35;var t=G(g);t.position.set(0,1.25,0);
    var y=0,w=0.5;for(var i=0;i<(lod===2?4:7);i++){P(t,new THREE.ConeGeometry(w*0.72,0.1,4),0x2f2a26,0,y+0.05,0,Math.PI/4);y+=0.11;w*=0.84;}
    if(lod<2){var t2=G(g);t2.position.set(0.5,1.15,0.25);var y2=0,w2=0.3;for(var j=0;j<(lod===0?5:3);j++){P(t2,new THREE.ConeGeometry(w2*0.72,0.08,4),0x2f2a26,0,y2+0.04,0,Math.PI/4);y2+=0.09;w2*=0.84;}
      var foam=new THREE.Mesh(tor(1.0,0.06,4,lod===0?32:16),cm(0xffffff));foam.rotation.x=Math.PI/2;foam.scale.set(1.15,0.95,1);foam.position.y=0.06;g.add(foam);
      P(g,ext(shp(blob(20,1.2,0.5,0.2,seed)),0.08,0.03,2),0xd9c7a1,0,0.02,1.6);}
    return{g:g,h:2.1,r:2.4};};
  B.uluwatu=function(lod,seed){var g=G();seaPatch(g,2.5,2.3,0x1488c4,lod,seed);var c=hill(g,2.0,1.7,1.2,0x8a7d68,lod===0?28:14,seed,-0.2,-0.9,0.22);
    P(g,ext(shp(blob(24,1.9,1.0,0.15,seed)),0.1,0.03,2),0x6fc85a,-0.2,1.62,-0.9);var t=G(g);t.position.set(0.6,1.7,-0.7);
    var y=0,w=0.42;for(var i=0;i<(lod===2?3:5);i++){P(t,new THREE.ConeGeometry(w*0.72,0.1,4),0x2f2a26,0,y+0.05,0,Math.PI/4);y+=0.11;w*=0.84;}
    if(lod<2){K.gapura(g,0.4,0x9b8f80,lod,true).position.set(-0.6,1.7,-0.6);K.fence(g,[[-1.8,-0.4],[1.2,-0.4]],0.12,0xd9d2c3,0.15,lod);
      var foam=new THREE.Mesh(tor(1.0,0.05,4,lod===0?32:16,Math.PI),cm(0xffffff));foam.rotation.x=Math.PI/2;foam.scale.set(2.0,1.0,1);foam.position.set(-0.2,0.06,-0.5);g.add(foam);}
    return{g:g,h:2.3,r:2.4};};
  /* GWK: stylised statue on a tall plinth, no face detail */
  B.gwk=function(lod,seed){var g=G();pad(g,2.3,2.1,0xd9cdb5,seed);var pl=G(g);pl.position.y=0.12;P(pl,cy(0.9,1.1,0.8,lod===0?24:10),0xcfc4ad,0,0.4,0);
    P(pl,cy(0.6,0.75,0.5,lod===0?24:10),0xbfb39b,0,1.05,0);var s=G(pl);s.position.y=1.3;var CU=0x2f9e86,CU2=0xd4af37;
    var bird=P(s,sp(0.45,lod===0?16:8,lod===0?12:6),CU,0,0.35,0);bird.scale.set(1.2,0.6,0.7);
    [-1,1].forEach(function(k){var wg=P(s,bx(1.3,0.06,0.5),CU,k*0.8,0.65,-0.1);wg.rotation.z=k*0.55;if(lod===0){for(var f=0;f<5;f++){var fe=P(s,bx(0.3,0.04,0.12),CU2,k*(1.0+f*0.12),0.78+f*0.09,-0.25+f*0.06);fe.rotation.z=k*0.6;}}});
    P(s,cy(0.14,0.2,0.8,lod===0?14:8),CU2,0,1.0,0.05);P(s,sp(0.15,lod===0?14:8,lod===0?10:6),CU2,0,1.5,0.05);P(s,co(0.12,0.3,lod===0?12:6),CU2,0,1.75,0.05);
    [-1,1].forEach(function(k){var a=P(s,cy(0.05,0.06,0.6,6),CU2,k*0.28,1.2,0.05);a.rotation.z=k*0.9;});
    if(lod<2){K.stairs(g,0,1.4,0,lod===0?10:5,1.0,0.05,0.1,0xd9cdb5);K.scatterTrees(g,lod===0?12:5,2.1,1.9,function(x,z){return Math.hypot(x,z)<1.4||Math.abs(x)<0.6&&z>0;},seed,lod);}
    return{g:g,h:3.6,r:2.3};};
  B.ferris=function(lod,seed){var g=G(),r=rng(seed||27);pad(g,2.3,2.0,0x8fd46a,seed);var w=G(g);w.position.set(-0.4,1.45,-0.5);var R=1.15,n=lod===0?16:lod===1?10:8;
    var rim=new THREE.Mesh(tor(R,0.035,5,lod===0?48:24),cm(0xffffff));w.add(rim);var rim2=rim.clone();rim2.position.z=0.12;w.add(rim2);
    for(var i=0;i<n;i++){var a=i/n*Math.PI*2;var sp2=P(w,bx(0.02,R,0.02),0xffffff,Math.cos(a)*R/2,Math.sin(a)*R/2,0.06);sp2.rotation.z=a-Math.PI/2;
      if(lod<2)P(w,bx(0.14,0.14,0.14),[0xff5a3c,0xffc531,0x12b5a5,0xa78bfa][i%4],Math.cos(a)*R,Math.sin(a)*R-0.1,0.06);}
    [-1,1].forEach(function(k){var l=P(g,bx(0.06,1.6,0.06),0xdddddd,-0.4+k*0.45,0.8,-0.4);l.rotation.z=-k*0.3;});
    if(lod<2){var cr=G(g);cr.position.set(1.2,0.12,0.8);P(cr,cy(0.55,0.6,0.08,lod===0?20:10),0xffffff,0,0.04,0);P(cr,cy(0.05,0.05,0.6,6),0xffc531,0,0.35,0);P(cr,co(0.65,0.35,lod===0?20:10),0xff5a3c,0,0.8,0);
      for(var h=0;h<(lod===0?8:4);h++){var a2=h/(lod===0?8:4)*Math.PI*2;P(cr,bx(0.1,0.12,0.06),0xffffff,Math.cos(a2)*0.45,0.25,Math.sin(a2)*0.45);}
      K.scatterTrees(g,lod===0?10:4,2.1,1.8,function(x,z){return Math.hypot(x+0.4,z+0.4)<1.2||Math.hypot(x-1.2,z-0.8)<0.8;},seed,lod);}
    return{g:g,h:2.7,r:2.3};};
  /* ---------- named-place models (recognizable silhouettes) ---------- */
  B.lawangsewu=function(lod,seed){var g=G();pad(g,2.4,2.0,0xd9d2c3,seed);
    /* L-plan colonial, red-brown tile roofs, verdigris tower caps (research 2026-12-24) */
    var main=colonial(g,3.4,1.15,1.25,0xf3ede0,0x9a4a38,lod,true);main.position.z=-0.55;
    var wing=colonial(g,2.0,1.0,1.1,0xf3ede0,0x9a4a38,lod,true);
    wing.position.set(-1.55,0,0.55);wing.rotation.y=Math.PI/2;
    [-1.45,1.45].forEach(function(x){var t=G(g);t.position.set(x,0.1,-0.55);
      P(t,bx(0.62,1.9,0.95),0xf3ede0,0,0.95,0);
      var cap=P(t,sp(0.46,lod===0?16:10,lod===0?10:7),0x5e8c7b,0,2.05,0);cap.scale.set(1,1.25,1.35);
      P(t,co(0.14,0.4,8),0x5e8c7b,0,2.72,0);P(t,sp(0.07,8,6),GOLD,0,2.97,0);
      if(lod<2)for(var f=0;f<3;f++)P(t,bx(0.2,0.36,0.03),0x3a4a4a,0,0.45+f*0.58,0.49);});
    if(lod<2){/* stained-glass centre bay amber/blue + Tugu Muda roundabout */
      P(g,bx(0.5,0.95,0.05),0xd97706,0,0.85,0.05);P(g,bx(0.34,0.7,0.055),0x2f6f8f,0,0.85,0.06);
      P(g,bx(3.6,0.05,0.85),0x6fc85a,0.35,0.14,1.25);
      var tm=G(g);tm.position.set(1.15,0.12,1.35);
      P(tm,cy(0.34,0.4,0.12,14),0xd9d2c3,0,0.06,0);
      P(tm,cy(0.05,0.13,0.85,8),0xe8e1d3,0,0.55,0);
      P(tm,co(0.11,0.3,8),0xff8a3c,0,1.12,0);
      K.flag(g,-0.2,1.55,1.45,0xff3b30);
      [[-1.9,1.35],[2.0,0.9]].forEach(function(p){K.tree(g,p[0],p[1],0.6).position.y=0.12;});}
    return{g:g,h:3.05,r:2.4};};
  B.kotalama=function(lod,seed){var g=G(),r=rng(seed||31);pad(g,2.4,2.0,0xd9d2c3,seed);
    /* Gereja Blenduk: white octagon, big copper dome, twin towers, colonial blocks */
    P(g,bx(4.5,0.04,0.75),0x6b6f66,0,0.13,1.25);
    var W=[0xffffff,0xfff3e0,0xffe0b2,0xf3e5cf],n=lod===0?6:4;
    for(var i=0;i<n;i++){var w=4.3/n*0.9,h=0.7+r()*0.5,x=-2.15+(i+0.5)*(4.3/n);
      if(Math.abs(x)<0.85)continue;
      var b=colonial(g,w,0.8,h,W[i%4],[0xb5533c,0x8a4b36,0x4a3628][i%3],lod,false);
      b.position.set(x,0.1,-1.05);}
    var ch=G(g);ch.position.set(0,0.1,-0.05);
    P(ch,cy(0.78,0.85,1.05,8),0xf7f3e8,0,0.53,0);
    var dome=P(ch,sp(0.8,lod===0?20:12,lod===0?14:8),0x8a4b36,0,1.12,0);dome.scale.y=1.12;
    P(ch,cy(0.16,0.22,0.28,8),0xf7f3e8,0,2.05,0);
    P(ch,co(0.2,0.42,8),0x8a4b36,0,2.38,0);P(ch,sp(0.08,8,6),GOLD,0,2.66,0);
    [-0.85,0.85].forEach(function(x){var t=G(ch);t.position.set(x,0,0.55);
      P(t,bx(0.42,1.55,0.42),0xf7f3e8,0,0.78,0);
      var td=P(t,sp(0.3,10,8),0xb5533c,0,1.68,0);td.scale.y=1.15;
      P(t,sp(0.06,8,6),GOLD,0,2.08,0);
      if(lod<2){P(t,bx(0.18,0.3,0.03),0x2f6f8f,0,1.15,0.22);
        P(t,cy(0.11,0.11,0.03,12),0xffffff,0,1.42,0.22,0,Math.PI/2);}});
    if(lod<2){for(var c=0;c<4;c++)P(ch,cy(0.05,0.06,0.75,8),0xffffff,-0.45+c*0.3,0.38,0.95);
      P(ch,bx(1.15,0.1,0.3),0xf7f3e8,0,0.82,0.95);
      P(ch,bx(0.34,0.6,0.04),0x4a3628,0,0.32,0.82);
      for(var k=0;k<4;k++)K.lamp(g,-1.8+k*1.2,1.05,0.42);}
    return{g:g,h:2.85,r:2.4};};
  B.sampookong=function(lod,seed){var g=G();pad(g,2.3,2.0,0xe8d9b8,seed);
    /* all-red triple-tier temple, grey rock/cave wall behind, gold accents */
    var rock=P(g,dd(1.15),0x8d8378,0,0.75,-1.35);rock.scale.set(1.7,1.05,0.65);
    if(lod<2){var rock2=P(g,dd(0.8),0x7a7264,-1.5,0.5,-1.2);rock2.scale.set(1,0.9,0.6);
      var rock3=P(g,dd(0.8),0x9a9182,1.5,0.5,-1.2);rock3.scale.set(1,0.9,0.6);}
    P(g,bx(3.7,0.16,2.9),0xe8e1d3,0,0.16,-0.1);
    var main=G(g);main.position.set(0,0.24,-0.5);
    P(main,bx(1.75,1.1,1.05),0xb3231b,0,0.55,0);
    var y=1.1,w=2.2;
    for(var i=0;i<3;i++){var rf=P(main,new THREE.ConeGeometry(w*0.74,0.46,4),0x6e2a24,0,y+0.22,0,Math.PI/4);
      rf.scale.z=0.7;
      if(lod<2)[-1,1].forEach(function(k){var tip=P(main,co(0.09,0.3,6),0xd9a441,k*w*0.52,y+0.3,0);
        tip.rotation.z=-k*0.7;});
      y+=0.42;w*=0.72;}
    P(main,sp(0.12,8,6),GOLD,0,y+0.14,0);
    if(lod<2){P(main,bx(0.55,0.8,0.04),0x2a1a12,0,0.45,0.54);
      [-0.62,0.62].forEach(function(x){P(main,bx(0.3,0.5,0.04),0xd9a441,x,0.6,0.54);});}
    [-1.5,1.5].forEach(function(x){var p=G(g);p.position.set(x,0.24,-0.3);
      P(p,bx(0.7,0.8,0.7),0xb3231b,0,0.4,0);
      P(p,new THREE.ConeGeometry(0.66,0.45,4),0x6e2a24,0,1.02,0,Math.PI/4);
      P(p,new THREE.ConeGeometry(0.42,0.38,4),0xb3231b,0,1.38,0,Math.PI/4);
      P(p,sp(0.07,8,6),GOLD,0,1.64,0);});
    if(lod<2){K.stairs(g,0,0.85,0,4,1.1,0.09,0.16,0xe8e1d3);
      [-0.85,0.85].forEach(function(x){var lion=G(g);lion.position.set(x,0.24,0.75);
        P(lion,bx(0.3,0.22,0.42),0x8d8378,0,0.2,0);
        P(lion,sp(0.19,8,6),0x9a9182,0,0.48,0.12);});
      var gp=K.gapura(g,0.8,0xb3231b,lod,false);gp.position.set(0,0.12,1.55);
      [[-1.15,1.35],[1.15,1.35]].forEach(function(p){
        P(g,sp(0.19,8,6),0xff3b30,p[0],0.9,p[1]);
        P(g,cy(0.02,0.02,0.75,5),0x8a5a34,p[0],0.45,p[1]);});}
    return{g:g,h:2.85,r:2.3};};
  B.semilir=function(lod,seed){var g=G();pad(g,2.4,2.1,0x8fd46a,seed);
    /* 7 brown woven-glass stupas, tallest centre + rainbow slide */
    function stupa(x,z,s){var d=G(g);d.position.set(x,0.12,z);d.scale.setScalar(s);
      P(d,cy(0.8,0.92,0.24,18),0xd9c7a1,0,0.12,0);
      var bell=P(d,sp(0.72,lod===0?20:12,lod===0?14:8),0x8a6642,0,0.62,0);bell.scale.y=1.14;
      if(lod<2){for(var q=0;q<6;q++){var a=q/6*Math.PI*2;
          var rib=P(d,bx(0.045,0.95,0.045),0x6b4a2a,Math.cos(a)*0.62,0.62,Math.sin(a)*0.62);
          rib.rotation.z=Math.cos(a)*0.35;rib.rotation.x=-Math.sin(a)*0.35;}
        var glass=P(d,cy(0.55,0.66,0.3,14),0xb8cfc8,0,0.34,0);glass.material=cm(0xb8cfc8,0.25,0.1);}
      P(d,cy(0.2,0.3,0.22,10),0x8a6642,0,1.44,0);
      P(d,co(0.16,0.55,8),0x6b4a2a,0,1.82,0);
      if(lod<2)P(d,bx(0.3,0.42,0.04),0x4a3628,0,0.42,0.7);}
    stupa(0,-0.75,1.18);stupa(-1.35,-0.1,0.82);stupa(1.35,-0.1,0.82);
    stupa(-0.8,-1.35,0.6);stupa(0.8,-1.35,0.6);stupa(-1.7,0.75,0.55);stupa(1.7,0.75,0.55);
    if(lod<2){/* rainbow slide: 6 coloured lanes down a slope, front centre */
      var cols=[0xff3b30,0xff8a3c,0xffc531,0x2fbf71,0x2f7fe0,0xa78bfa];
      var hill2=P(g,bx(1.7,0.55,1.15),0x6fc85a,0,0.32,0.95);hill2.rotation.x=0.32;
      cols.forEach(function(c,i){var lane=P(g,bx(0.2,0.05,1.35),c,-0.62+i*0.25,0.68,1.05);
        lane.rotation.x=0.42;});
      var fcols=[0xff4d6d,0xffc531,0xff8fab,0xa78bfa];
      for(var i2=0;i2<8;i2++)P(g,sp(0.08,6,5),fcols[i2%4],-1.9+i2*0.55,0.22,1.8);}
    return{g:g,h:2.7,r:2.4};};
  B.saloka=function(lod,seed){var g=G();pad(g,2.4,2.1,0x8fd46a,seed);
    /* Cakrawala wheel + green dragon Loka + coaster + drop tower + pool */
    var w=G(g);w.position.set(-1.1,1.6,-0.7);var R=1.28,n=lod===0?16:10;
    var rim=new THREE.Mesh(tor(R,0.045,5,lod===0?48:24),cm(0xffffff));w.add(rim);
    var rim2=rim.clone();rim2.position.z=0.15;w.add(rim2);
    for(var i=0;i<n;i++){var a=i/n*Math.PI*2;
      var spoke=P(w,bx(0.025,R,0.025),0xff5a3c,Math.cos(a)*R/2,Math.sin(a)*R/2,0.07);
      spoke.rotation.z=a-Math.PI/2;
      if(lod<2)P(w,bx(0.17,0.17,0.17),
        [0xffc531,0x12b5a5,0xa78bfa,0xff4d6d,0x2f7fe0][i%5],
        Math.cos(a)*R,Math.sin(a)*R-0.12,0.07);}
    [-1,1].forEach(function(k){var l=P(g,bx(0.07,1.85,0.07),0xdddddd,-1.1+k*0.52,0.92,-0.6);
      l.rotation.z=-k*0.3;});
    var pts=[[0.3,-1.25,0.3],[1.05,-0.85,1.2],[1.7,-0.15,0.45],[1.3,0.55,1.05],[0.55,0.95,0.4]];
    for(var s2=0;s2<pts.length-1;s2++){var A=pts[s2],B2=pts[s2+1];
      var len=Math.hypot(B2[0]-A[0],B2[2]-A[2],B2[1]-A[1]);
      var seg=P(g,cy(0.045,0.045,len,6),0xd6336c,(A[0]+B2[0])/2,(A[1]+B2[1])/2+0.12,(A[2]+B2[2])/2);
      seg.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),
        new THREE.Vector3(B2[0]-A[0],B2[1]-A[1],B2[2]-A[2]).normalize());
      P(g,cy(0.035,0.045,A[1]+0.12,5),0x9ca3af,A[0],(A[1]+0.12)/2,A[2]);}
    P(g,bx(0.34,0.16,0.22),0xffc531,1.05,1.45,-0.85,0.6);
    if(lod<2){/* green dragon mascot at gate */
      var dr=G(g);dr.position.set(0.95,0.12,1.35);dr.rotation.y=-0.5;
      var body=P(dr,sp(0.34,10,8),0x3e9b4f,0,0.42,0);body.scale.set(1.25,0.95,0.85);
      P(dr,cy(0.13,0.19,0.55,8),0x3e9b4f,0.38,0.78,0).rotation.z=-0.5;
      var head=P(dr,bx(0.42,0.3,0.34),0x3e9b4f,0.62,1.02,0);
      P(dr,bx(0.3,0.12,0.26),0x8fd46a,0.68,0.86,0);
      [-0.12,0.12].forEach(function(dz){P(dr,sp(0.07,8,6),0xffffff,0.72,1.16,dz);
        P(dr,co(0.06,0.24,6),0xffc531,0.45,1.28,dz).rotation.z=0.5;});
      var tail=P(dr,co(0.16,0.7,8),0x3e9b4f,-0.55,0.4,0);tail.rotation.z=1.25;
      [-0.25,0.25].forEach(function(dx){P(dr,cy(0.09,0.11,0.4,8),0x2f7d3e,dx,0.2,0.22);
        P(dr,cy(0.09,0.11,0.4,8),0x2f7d3e,dx,0.2,-0.22);});
      /* drop tower + pool */
      P(g,cy(0.09,0.13,1.7,8),0x2f7fe0,1.85,0.97,-1.15);
      P(g,cy(0.3,0.3,0.18,10),0xffc531,1.85,1.55,-1.15);
      P(g,co(0.24,0.4,8),0xff5a3c,1.85,2.0,-1.15);
      K.water(g,0.75,0.55,0x2bb8d6,0.16,seed+5,lod).position.set(1.55,0.16,0.75);}
    [-0.55,0.55].forEach(function(x){P(g,bx(0.16,1.0,0.16),0xff5a3c,x-0.55,0.62,1.5);});
    P(g,bx(1.5,0.3,0.18),0xffc531,-0.55,1.25,1.5);
    if(lod<2)for(var k2=0;k2<5;k2++)P(g,sp(0.08,6,5),
      [0xff3b30,0x12b5a5,0xffc531][k2%3],-1.15+k2*0.3,1.48,1.5);
    return{g:g,h:3.0,r:2.4};};
  B.gedongsongo=function(lod,seed){var g=G();pad(g,2.4,2.1,0x7dcc63,seed);
    /* 5 clusters of small dark andesite shrines up a pine slope, stone path, steam */
    hill(g,2.25,1.2,1.95,0x5aa64d,lod===0?24:12,seed,0,-0.35,0.16);
    function candi(x,z,y,s){var c=G(g);c.position.set(x,y,z);c.scale.setScalar(s);
      P(c,bx(0.88,0.2,0.88),0x6e6e6a,0,0.1,0);
      P(c,bx(0.58,0.55,0.58),0x5a5a58,0,0.48,0);
      if(lod<2)P(c,bx(0.2,0.36,0.04),0x24221f,0,0.45,0.3);
      var yy=0.76,ww=0.74;
      for(var t=0;t<4;t++){P(c,bx(ww,0.12,ww),t%2?0x5a5a58:0x6e6e6a,0,yy+0.06,0);
        yy+=0.14;ww*=0.8;}
      P(c,cy(0.05,0.12,0.26,8),0x5a5a58,0,yy+0.13,0);}
    /* cluster III centre-high with guardians, others scattered */
    candi(0,-0.85,1.0,1.05);candi(-0.85,-0.85,0.92,0.72);candi(0.85,-0.85,0.92,0.72);
    candi(-1.45,0.25,0.6,0.8);candi(1.45,0.25,0.6,0.8);
    if(lod<2){candi(-0.8,0.95,0.34,0.62);candi(0.8,0.95,0.34,0.62);
      candi(-1.7,1.15,0.22,0.5);candi(1.7,1.15,0.22,0.5);
      [-0.45,0.45].forEach(function(x){P(g,bx(0.16,0.34,0.16),0x5a5a58,x,1.18,-0.25);});
      for(var s3=0;s3<7;s3++)P(g,bx(0.34,0.05,0.2),0xb9b2a2,
        Math.sin(s3*0.9)*0.35,0.2+s3*0.13,1.55-s3*0.3);
      var steam=P(g,sp(0.34,10,8),0xf4f7f2,1.15,0.62,1.25);steam.scale.y=0.55;
      var steam2=P(g,sp(0.24,10,8),0xffffff,1.3,0.85,1.15);steam2.scale.y=0.6;
      P(g,cy(0.3,0.36,0.07,12),0xd8e86f,1.18,0.3,1.28);
      K.scatterTrees(g,lod===0?16:7,2.2,1.9,
        function(x,z){return Math.abs(x)<1.1&&z<0.5;},seed,lod,0.55,0.3);}
    return{g:g,h:2.75,r:2.4};};
  B.elingbening=function(lod,seed){var g=G();pad(g,2.4,2.1,0x7dcc63,seed);
    /* white pavilion + turquoise infinity pool + white dragon boat to lake view */
    K.water(g,1.9,1.0,0x5e9ea6,0.14,seed,lod).position.z=1.15;
    hill(g,1.7,1.05,1.1,0x5aa64d,lod===0?18:10,seed+2,0,-1.15,0.2);
    var pav=G(g);pav.position.set(-0.95,0.35,-0.45);
    P(pav,bx(1.9,0.14,1.25),0xf6f2ea,0,0.07,0);
    P(pav,bx(1.6,0.75,0.95),0xf6f2ea,0,0.52,-0.1);
    var pr=P(pav,new THREE.ConeGeometry(1.45,0.55,4),0xb5533c,0,1.18,-0.1,Math.PI/4);
    pr.scale.z=0.72;
    if(lod<2){for(var c=0;c<5;c++)P(pav,cy(0.04,0.045,0.8,7),0xffffff,-0.8+c*0.4,0.55,0.55);
      for(var w2=0;w2<3;w2++)P(pav,bx(0.3,0.42,0.03),0x2f6f8f,-0.5+w2*0.5,0.55,0.39);}
    var pool=P(g,bx(1.7,0.14,0.8),0x4fb8b0,0.95,0.52,-0.15);
    pool.material=cm(0x4fb8b0,0.2,0.1);
    P(g,bx(1.85,0.1,0.95),0xf6f2ea,0.95,0.42,-0.15);
    if(lod<2){/* dragon boat jutting toward the lake */
      var db=G(g);db.position.set(0.25,0.42,0.85);db.rotation.y=0.35;
      var hull=P(db,cy(0.22,0.13,1.9,12),0xffffff,0,0.12,0);hull.rotation.z=Math.PI/2;
      hull.scale.z=0.75;
      P(db,bx(1.5,0.08,0.42),0xf6f2ea,0,0.3,0);
      P(db,cy(0.09,0.14,0.6,8),0xffffff,0.95,0.5,0).rotation.z=-0.55;
      P(db,bx(0.45,0.3,0.32),0xffffff,1.22,0.78,0);
      P(db,bx(0.34,0.12,0.26),0xffe0b2,1.3,0.62,0);
      [-0.13,0.13].forEach(function(dz){P(db,sp(0.07,8,6),0x2b2b2b,1.36,0.88,dz);
        P(db,co(0.06,0.3,6),0xd9a441,1.05,1.05,dz).rotation.z=0.6;
        P(db,bx(0.5,0.05,0.2),0xffffff,-0.1,0.42,dz*2.4).rotation.x=dz>0?-0.4:0.4;});
      var tail2=P(db,co(0.15,0.6,8),0xffffff,-1.05,0.35,0);tail2.rotation.z=1.9;
      var fcols=[0xff4d6d,0xffc531,0xff8fab,0xa78bfa];
      for(var i3=0;i3<9;i3++)P(g,sp(0.08,6,5),fcols[i3%4],-1.9+i3*0.48,0.24,0.35);
      K.tree(g,-1.95,-0.9,0.6).position.y=0.15;
      K.tree(g,1.95,-1.0,0.55).position.y=0.15;}
    return{g:g,h:2.0,r:2.4};};
  B.masjidagung=function(lod,seed){var g=G();pad(g,2.4,2.1,0xe9dfc9,seed);
    /* MAJT: joglo-pyramidal roof + dome, 4 minarets, 6 umbrellas, tall tower */
    P(g,bx(3.9,0.1,3.3),0xf4efe3,0,0.16,0.1);
    var hall=G(g);hall.position.set(-0.55,0.2,-0.55);
    P(hall,bx(1.85,0.85,1.85),0xffffff,0,0.43,0);
    var pyr=P(hall,new THREE.ConeGeometry(1.55,0.85,4),0xb5533c,0,1.28,0,Math.PI/4);
    var dome=P(hall,sp(0.52,lod===0?18:12,lod===0?12:8),0x0e7c8c,0,1.72,0);
    dome.scale.y=1.05;
    P(hall,co(0.1,0.42,8),GOLD,0,2.42,0);
    [[-1.55,-1.45],[0.45,-1.45],[-1.55,0.35],[0.45,0.35]].forEach(function(p){
      var mn=G(g);mn.position.set(p[0],0.2,p[1]);
      P(mn,cy(0.09,0.14,1.85,8),0xffffff,0,0.93,0);
      P(mn,cy(0.17,0.17,0.1,8),0x0e7c8c,0,1.55,0);
      P(mn,co(0.15,0.42,8),0x0e7c8c,0,2.05,0);});
    var tw=G(g);tw.position.set(1.6,0.12,-0.75);
    P(tw,cy(0.16,0.26,3.0,10),0xf6f2ea,0,1.5,0);
    P(tw,cy(0.3,0.3,0.14,10),0x0e7c8c,0,2.45,0);
    P(tw,co(0.26,0.65,10),0x0e7c8c,0,3.32,0);P(tw,sp(0.07,8,6),GOLD,0,3.72,0);
    if(lod<2){for(var u=0;u<6;u++){var ux=-1.55+(u%3)*1.05,uz=0.85+Math.floor(u/3)*0.75;
        P(g,cy(0.025,0.025,0.85,5),0x8a5a34,ux,0.62,uz);
        var um=P(g,co(0.44,0.3,8),0xf3e5cf,ux,1.18,uz);}
      K.flag(g,-1.95,1.55,1.3,0xff3b30);}
    return{g:g,h:3.85,r:2.4};};
  B.trainmuseum=function(lod,seed){var g=G();pad(g,2.4,2.0,0xd9d2c3,seed);
    var st=colonial(g,2.9,1.0,0.9,0xfff7ea,0x7c2d12,lod,true);st.position.z=-0.95;
    P(g,bx(4.4,0.06,0.55),0x5a5a5a,0,0.15,0.75);
    [-0.14,0.14].forEach(function(dz){P(g,bx(4.4,0.05,0.06),0x9ca3af,0,0.2,0.75+dz);});
    var loco=G(g);loco.position.set(-0.35,0.2,0.75);
    var boiler=P(loco,cy(0.3,0.3,1.7,14),0x1f2937,-0.45,0.48,0);boiler.rotation.z=Math.PI/2;
    P(loco,bx(0.75,0.85,0.72),0x111827,0.75,0.62,0);
    P(loco,bx(0.9,0.1,0.85),0xb91c1c,0.75,1.1,0);
    P(loco,cy(0.11,0.16,0.45,10),0x111827,-1.05,0.95,0);
    P(loco,sp(0.2,10,8),0xb91c1c,-0.25,0.85,0);
    [[-0.95,0.3],[-0.95,-0.3],[0.05,0.3],[0.05,-0.3],[0.8,0.3],[0.8,-0.3]].forEach(function(p,i){
      var wh=P(loco,cy(i<4?0.24:0.3,i<4?0.24:0.3,0.09,14),0xb91c1c,p[0],i<4?0.24:0.3,p[1]);wh.rotation.x=Math.PI/2;});
    if(lod<2){var car=G(g);car.position.set(1.75,0.2,0.75);
      P(car,bx(1.15,0.62,0.66),0x0e7c8c,0,0.55,0);P(car,bx(1.25,0.09,0.74),0x5b3a2a,0,0.9,0);
      for(var i=0;i<3;i++)P(car,bx(0.2,0.26,0.03),0xbfe9ff,-0.36+i*0.36,0.62,0.34);}
    return{g:g,h:1.9,r:2.4};};
  B.rawapening=function(lod,seed){var g=G();pad(g,2.5,2.2,0x7dcc63,seed);
    /* hyacinth lake: muted water, bright green mats, lift nets, reed edge */
    K.water(g,2.05,1.55,0x5e9ea6,0.16,seed,lod);
    hill(g,1.35,1.3,0.95,0x5aa64d,lod===0?20:10,seed+2,-1.5,-1.6,0.2);
    hill(g,1.5,1.55,1.0,0x4f9e4a,lod===0?20:10,seed+3,1.4,-1.65,0.2);
    if(lod<2){var r=rng(seed||17),mats=[];
      for(var m2=0;m2<(lod===0?30:16);m2++){var a=r()*Math.PI*2,d=0.35+Math.sqrt(r())*0.6;
        mats.push(mtx(Math.cos(a)*1.95*d,0.19,Math.sin(a)*1.45*d,r()*6,
          0.5+r()*0.9,0,0,0.35));}
      inst(g,comp(function(n){P(n,cy(0.3,0.34,0.07,10),0x69a84f,0,0,0);}),mats,
        mats.map(function(_,i){return[0x69a84f,0x7fbf5a,0x558f42][i%3];}));
      K.boat(g,-0.7,0.35,0.5,0xff5a3c,lod,0.8);K.boat(g,0.8,-0.3,-0.6,0xffc531,lod,0.7);
      [[-1.2,-0.7],[0.25,0.85],[1.25,0.55]].forEach(function(p){
        var ln=G(g);ln.position.set(p[0],0.16,p[1]);
        P(ln,bx(0.42,0.05,0.42),0x8a5a34,0,0.12,0);
        [[-0.18,-0.18],[0.18,-0.18],[-0.18,0.18],[0.18,0.18]].forEach(function(q){
          P(ln,cy(0.02,0.02,0.42,5),0x6b4423,q[0],0.21,q[1]);});
        P(ln,bx(0.4,0.03,0.4),0xbfe9ff,0,0.4,0);});
      var ms=[];for(var i=0;i<(lod===0?26:12);i++){var a2=i/(lod===0?26:12)*Math.PI*2;
        ms.push(mtx(Math.cos(a2)*2.05,0.14,Math.sin(a2)*1.55,0,0.85));}
      inst(g,comp(function(n){P(n,co(0.07,0.44,5),0x2f8f4e,0,0.2,0);}),ms);}
    return{g:g,h:1.95,r:2.5};};
  B.tamansari=function(lod,seed){var g=G();pad(g,2.3,2.0,0xe9dfc4,seed);
    /* sunken water castle: 3 turquoise pools, high cream walls, tower, fountains */
    P(g,bx(3.6,0.5,0.18),0xf7f3e8,0,0.37,-1.35);P(g,bx(3.6,0.5,0.18),0xf7f3e8,0,0.37,1.35);
    P(g,bx(0.18,0.5,2.9),0xf3ead2,-1.8,0.37,0);P(g,bx(0.18,0.5,2.9),0xf3ead2,1.8,0.37,0);
    [-1.05,0,1.05].forEach(function(x,i){
      P(g,bx(0.92,0.16,2.2),0x12b5c9,x,0.2,0);
      P(g,bx(1.0,0.1,0.14),0xffffff,x,0.3,-1.12);P(g,bx(1.0,0.1,0.14),0xffffff,x,0.3,1.12);
      if(lod<2)for(var f=0;f<3;f++){var fz=-0.7+f*0.7;
        P(g,cy(0.05,0.09,0.22,8),0xfff7ea,x,0.36,fz);
        P(g,sp(0.11,10,7),0xbfeef2,x,0.52,fz);}});
    var tw=G(g);tw.position.set(0,0.12,-1.35);
    P(tw,bx(0.55,1.15,0.45),0xf7f3e8,0,0.58,0);
    P(tw,co(0.48,0.4,4),0x14453d,0,1.36,0,Math.PI/4);
    P(tw,bx(0.2,0.34,0.05),0x14453d,0,0.72,0.24);
    if(lod<2){[[-1.8,-1.35],[1.8,-1.35],[-1.8,1.35],[1.8,1.35]].forEach(function(q){
      P(g,cy(0.14,0.18,0.85,8),0xf3ead2,q[0],0.55,q[1]);
      P(g,co(0.24,0.3,8),0xb65c3d,q[0],1.12,q[1]);});
      K.scatterTrees(g,lod===0?10:6,2.2,1.9,function(x,z){return Math.abs(x)<1.95&&Math.abs(z)<1.5;},seed+4,lod,0,0.12);}
    return{g:g,h:1.85,r:2.3};};
  B.heha=B.viewpoint;B.obelix=B.viewpoint;B.seaview=B.beach2;B.ullen=B.museum;B.bhumi=B.flower;B.ibarbo=B.ferris;B.suraloka=B.flower;B.ledok=B.lake;
  B.indrayanti=B.beach;B.drini=B.island;B.wediombo=B.beach2;B.sadranan=B.snorkel;B.nglambor=B.snorkel;B.siung=B.beach2;B.ngobaran=B.beach2;
  /* ---------- build, bake, measure ---------- */
  function build(type,lod,seed){var f=B[type];if(!f)return null;HD=lod===0;TG={};var res;try{res=f(lod,seed||1);}finally{HD=false;}if(sfFlatten)sfFlatten(res.g);
    if(lod===2)res.g.traverse(function(o){if(o.isMesh&&!o.material.vertexColors&&!o.material.transparent){var c=o.material.color;o.material=cm(c?c.getHex():0xffffff);}});var obj=sfBake(res.g,{cast:!LOWFX&&lod<2});
    var tris=0,calls=0;obj.traverse(function(o){if(o.isMesh){calls++;var n=(o.geometry.index?o.geometry.index.count:o.geometry.attributes.position.count)/3;tris+=o.isInstancedMesh?n*o.count:n;}});
    obj.userData.h=res.h;obj.userData.r=res.r;obj.userData.tris=tris;obj.userData.calls=calls;return obj;}
  return{has:function(t){return !!B[t];},build:build,types:Object.keys(B),K:K,cm:cm};
};
