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
    if(lod<2){for(var bc=0;bc<(lod===0?12:6);bc++)
        P(t,bx(1.14-bc*0.035,0.035,1.14-bc*0.035),bc%2?0x8a3a22:0xe0a37a,0,0.55+bc*0.16,0);
      porcelain(t,0,1.05,0.58,lod===0?5:3,lod);
      porcelain(t,0,1.55,0.5,lod===0?3:3,lod);}
    var kt=G(g);kt.position.set(-1.35,0.14,0.75);
    P(kt,bx(0.95,0.3,0.95),0xffffff,0,0.15,0);P(kt,bx(0.68,0.34,0.68),0xfdfaf2,0,0.46,0);
    K.tajug(kt,1.05,2,0x0a6b3c,0.62,lod);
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
  /* Pink Beach / Pantai Merah: rose crescent on Komodo's east
     coast south of Loh Liang, reef in front, dry hills behind */
  B.pinkbeach=function(lod,seed){var g=G();
    pad(g,3.0,2.8,WATER(0x12809c),seed);
    var reef=P(g,cy(2.62,2.8,0.1,lod===0?44:24),WATER(0x2ec4b6),0,0.13,0.35);
    reef.scale.set(1.1,1,0.92);
    hill(g,2.3,1.25,1.35,0xc9a84a,lod===0?38:19,seed+1,0,-1.35,0.24)
      .position.y=0.12; /* savanna hill backdrop */
    hill(g,1.0,0.95,1.0,0xb98a2e,lod===0?28:14,seed+2,-2.0,-0.35,0.26)
      .position.y=0.14; /* west headland */
    hill(g,1.0,0.9,1.0,0xbf9a42,lod===0?28:14,seed+3,2.0,-0.35,0.26)
      .position.y=0.14; /* east headland */
    var foam=P(g,cy(1.95,2.05,0.07,lod===0?40:22),0xffffff,0,0.22,0.55);
    foam.scale.set(1.12,1,0.62);
    var pink=P(g,cy(1.82,1.92,0.1,lod===0?40:22),0xf2a0b5,0,0.28,0.42);
    pink.scale.set(1.12,1,0.62); /* the pink crescent ribbon */
    var wet=P(g,cy(1.7,1.8,0.06,lod===0?36:20),0xe87a9b,0,0.34,0.72);
    wet.scale.set(1.1,1,0.5); /* darker wet edge */
    zCoral(g,lod,[[-1.7,1.85],[-0.6,2.15],[0.7,2.1],[1.8,1.8],
      [0,1.65]]);
    K.umbrella(g,-0.95,0.15,0xdb2777);K.umbrella(g,0.85,0.05,0xffffff);
    if(lod<2){[[-0.35,1.55],[0.55,1.75]].forEach(function(q){
      P(g,sp(0.09,8,6),0xd9a077,q[0],0.42,q[1]);
      P(g,bx(0.3,0.05,0.12),0x0e7c8c,q[0],0.36,q[1]);});} /* snorkellers */
    zLontar(g,-1.45,-1.15,0.95,lod);zLontar(g,1.55,-1.25,0.9,lod);
    zAcacia(g,0.25,-1.55,0.85,lod);
    zBoats(g,lod,[[2.45,1.35,0.5,0.74],[-2.5,1.15,-0.5,0.68]]);
    return{g:g,h:2.5,r:3.05};};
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
  /* Padar: hourglass ridge, three pocket bays white NE / pink S /
     black W in one read, stepped trail, jetty + hut, NO dragon */
  B.padar=function(lod,seed){var g=G();
    pad(g,3.0,2.8,WATER(0x0e7fa8),seed);
    var reef=P(g,cy(2.62,2.8,0.1,lod===0?44:24),WATER(0x6fe3e8),0,0.13,0);
    reef.scale.set(1.08,1,0.9);
    hill(g,2.25,1.5,1.75,0xc9a84a,lod===0?40:20,seed+1,0,-0.15,0.24)
      .position.y=0.12; /* bare golden-grass slopes */
    hill(g,1.45,1.95,1.15,0xd9b45b,lod===0?36:18,seed+2,-0.15,-0.3,0.2)
      .position.y=0.3; /* narrow central spine, steepest look */
    hill(g,1.05,1.15,0.95,0xb98a2e,lod===0?28:14,seed+3,1.05,0.55,0.24)
      .position.y=0.16;
    hill(g,0.95,1.0,0.9,0xbf9a42,lod===0?28:14,seed+4,-1.25,0.65,0.24)
      .position.y=0.16;
    /* three bays, colour separation exaggerated on purpose */
    [[1.72,-1.28,0xfff3d6],[0.42,1.98,0xf2a0b5],[-2.02,0.62,0x2b2b30]]
      .forEach(function(q){
        var foam=P(g,cy(0.92,1.0,0.07,lod===0?30:16),0xffffff,
          q[0],0.2,q[1]);foam.scale.set(1.18,1,0.72);
        var bay=P(g,cy(0.8,0.88,0.09,lod===0?30:16),q[2],
          q[0],0.26,q[1]);bay.scale.set(1.18,1,0.72);});
    /* stepped switchback trail jetty -> summit, terrace viewpoints */
    var steps=lod===0?22:12,sm=[];
    for(var i=0;i<steps;i++){var t=i/(steps-1);
      sm.push(mtx(1.55-t*1.75+Math.sin(t*9)*0.3,0.42+t*1.85,
        -1.05+t*0.72,0.5,1));}
    inst(g,comp(function(n2){P(n2,bx(0.36,0.07,0.22),0xe8dcc0,0,0,0);}),sm);
    [[0.95,1.05,-0.72],[0.3,1.68,-0.5],[-0.18,2.28,-0.32]]
      .forEach(function(q){
        P(g,cy(0.42,0.48,0.09,lod===0?20:11),0xa07850,q[0],q[1],q[2]);
        if(lod<2)for(var rp=0;rp<8;rp++){var ra=rp/8*Math.PI*2;
          P(g,cy(0.016,0.016,0.24,4),0x6b4423,
            q[0]+Math.cos(ra)*0.4,q[1]+0.15,q[2]+Math.sin(ra)*0.4);}});
    K.flag(g,-0.18,-0.32,2.9,0xff5a3c);
    var jet=P(g,bx(1.05,0.08,0.34),0xa8843e,2.42,0.3,-1.55);
    jet.rotation.y=-0.55; /* landing jetty at the white bay */
    K.house(g,1.35,-0.55,0.58,0.48,0.4,0xfff3e0,0x8a6a42,0.4,lod)
      .position.y=0.52; /* ranger hut */
    zLontar(g,-1.55,-1.05,0.95,lod);zLontar(g,1.5,1.05,0.85,lod);
    if(lod<2)zLontar(g,-0.75,1.55,0.8,lod);
    zBoats(g,lod,[[2.55,-0.55,0.6,0.78],[-2.45,-1.35,-0.4,0.7]]);
    return{g:g,h:3.1,r:3.05};};
  /* Komodo: largest island, N-S savanna spine, Loh Liang pier +
     ranger post on the east coast, hero dragon on the trail */
  B.komodo=function(lod,seed){var g=G();
    pad(g,3.0,2.85,WATER(0x0b6e96),seed);
    var reef=P(g,cy(2.6,2.78,0.1,lod===0?44:24),WATER(0x54d8dc),0,0.13,0);
    reef.scale.set(0.92,1,1.05);
    hill(g,1.85,1.35,2.35,0xc9a84a,lod===0?40:20,seed+1,-0.35,0,0.26)
      .position.y=0.12; /* rounded savanna hills, N-S axis */
    hill(g,1.3,1.85,1.55,0xd9b45b,lod===0?36:18,seed+2,-0.55,-0.75,0.22)
      .position.y=0.3; /* spine highest in the north */
    hill(g,1.05,1.1,1.2,0xb98a2e,lod===0?30:15,seed+3,-0.2,1.25,0.26)
      .position.y=0.18;
    hill(g,0.85,0.62,1.05,0x3f6b35,lod===0?26:13,seed+4,0.55,0.95,0.2)
      .position.y=0.2; /* monsoon-forest valley pocket */
    [[-1.75,-1.7],[1.15,-1.9],[-1.95,0.9],[0.95,2.05]]
      .forEach(function(q){var pk=P(g,cy(0.52,0.6,0.08,20),0xfff3d6,
        q[0],0.24,q[1]);pk.scale.set(1.2,1,0.7);}); /* pocket beaches */
    /* Loh Liang: long pier east, ranger cluster, tamarind shade */
    var pier=P(g,bx(1.5,0.09,0.4),0xa8843e,2.05,0.32,-0.55);
    pier.rotation.y=0.18;
    for(var pp=0;pp<5;pp++)P(g,cy(0.04,0.04,0.34,6),0x6b4423,
      1.5+pp*0.32,0.16,-0.62+pp*0.06);
    K.house(g,1.05,-1.25,0.72,0.58,0.46,0xfff3e0,0x8a6a42,0.3,lod)
      .position.y=0.42;
    K.house(g,0.35,-1.7,0.6,0.5,0.4,0xf3e5cf,0xb65c3d,-0.2,lod)
      .position.y=0.5;
    zAcacia(g,1.35,-0.15,0.95,lod);zAcacia(g,0.7,-1.0,0.8,lod);
    var trail=P(g,bx(1.9,0.05,0.3),0xe8d9b0,0.55,0.5,0.28);
    trail.rotation.y=0.55;trail.rotation.z=0.1;
    zDragon(g,0.62,0.78,-0.55,1.05,lod); /* hero dragon, tongue out */
    zLontar(g,-1.65,-0.55,1.0,lod);zLontar(g,-0.95,1.85,0.9,lod);
    if(lod<2){zLontar(g,0.15,-2.05,0.85,lod);
      zLontar(g,-1.9,1.6,0.8,lod);}
    zBoats(g,lod,[[2.6,0.35,0.5,0.78],[2.35,-1.75,-0.5,0.7]]);
    return{g:g,h:3.0,r:3.05};};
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
  B.sikunir=function(lod,seed){var g=G(),r=rng(seed||11);pad(g,2.45,2.15,0x7cc96a,seed);
    /* steep sunrise hill, NOT a volcano cone; Telaga Cebong at its foot */
    hill(g,1.95,1.55,1.7,0x6fbf5c,lod===0?36:lod===1?18:10,seed,0,-0.35,0.1);
    hill(g,1.5,0.9,1.25,0x7cc96a,lod===0?28:14,seed+3,-0.9,0.35,0.14);
    K.water(g,0.95,0.62,0x3e7c6b,0.16,seed+5,lod).position.set(0.75,0.16,1.45);
    /* stone stair scar up the south face, with handrails + headlamp dots */
    var steps=lod===0?16:lod===1?10:5,sm=[],rm=[];
    for(var i=0;i<steps;i++){var t=i/(steps-1),sx=-0.55+t*0.75,sz=1.15-t*1.35,sy=0.18+t*1.32;
      sm.push(mtx(sx,sy,sz,0.5,1));rm.push(mtx(sx-0.17,sy+0.1,sz+0.05,0,1));rm.push(mtx(sx+0.17,sy+0.1,sz-0.05,0,1));}
    inst(g,comp(function(n){P(n,bx(0.34,0.07,0.2),0xb9afa0,0,0,0);}),sm);
    if(lod<2)inst(g,comp(function(n){P(n,cy(0.014,0.014,0.2,4),0x6b4423,0,0.1,0);}),rm);
    if(lod===0){var hd=[];for(var k=0;k<9;k++){var t2=k/8;hd.push(mtx(-0.5+t2*0.7,0.42+t2*1.25,1.08-t2*1.28,0,0.035+r()*0.02));}
      inst(g,comp(function(n){P(n,sp(1,6,5),0xfff3c4,0,0,0);}),hd);}
    /* summit viewing platform + hut + flag */
    var dk=G(g);dk.position.set(0.2,1.52,-0.25);P(dk,cy(0.52,0.58,0.09,lod===0?22:12),0xa07850,0,0,0);
    var np=lod===0?14:7;for(var q=0;q<np;q++){var a=q/np*Math.PI*2;P(dk,cy(0.014,0.014,0.24,4),0x6b4423,Math.cos(a)*0.5,0.14,Math.sin(a)*0.5);}
    var hut=G(dk);hut.position.set(-0.28,0.05,-0.3);P(hut,bx(0.42,0.3,0.36),0xfff3e0,0,0.15,0);
    P(hut,new THREE.ConeGeometry(0.38,0.26,4),0xc2410c,0,0.43,0,Math.PI/4);
    K.flag(dk,0.42,-0.35,0.75,0xff3b30);
    /* golden sunrise disc low in the east + Sembungan rooftops below */
    var sun=P(g,cy(0.34,0.34,0.05,lod===0?26:14),GOLD,2.05,1.05,-0.9);sun.rotation.z=Math.PI/2;sun.rotation.y=0.5;
    if(lod<2){for(var h2=0;h2<(lod===0?10:5);h2++){var hx=-1.85+(h2%5)*0.42,hz=1.25+Math.floor(h2/5)*0.45;
        K.house(g,hx,hz,0.32,0.28,0.24,[0xffffff,0xffe0b2,0xb3e5fc][h2%3],[0xc2410c,0x0e7c8c,0xb91c1c][h2%3],r()*0.6-0.3,lod).position.y=0.12;}
      K.scatterTrees(g,lod===0?20:9,2.3,2.0,function(x,z){return Math.hypot(x,z+0.35)<1.35||Math.hypot(x-0.75,z-1.45)<1.0;},seed+7,lod,0.55,0.12);}
    return{g:g,h:2.3,r:2.45};};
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
  B.nepal=function(lod,seed){var g=G(),r=rng(seed||21);pad(g,2.5,2.2,0x69b84f,seed);
    /* Sumbing slope wedge: colourful houses stacked in terraced contour rows */
    var slope=hill(g,2.45,1.55,2.1,0x5ea84e,lod===0?36:lod===1?18:10,seed,0,-0.55,0.06);
    var cols=[0xff6b5e,0x12b5a5,0xffc531,0xff8fab,0xffffff,0x4db8d6,0xff9a3c,0xa78bfa];
    var roofs=[0x7a4a3a,0x5e6e7e,0xc2410c,0x374151];
    var rows=lod===0?7:lod===1?6:4;
    for(var j=0;j<rows;j++){var t=j/(rows-1),rz=1.35-t*2.15,ry=0.22+t*1.62,half=1.75-t*0.95;
      P(g,bx(half*2+0.3,0.09,0.34),j%2?0x7fa653:0x9dbe7a,0,ry-0.1,rz+0.12);
      var per=lod===0?11:lod===1?8:5;
      for(var i=0;i<per;i++){var hx=per===1?0:-half+2*half*i/(per-1)+(r()-0.5)*0.09;
        if(Math.abs(hx)<0.17&&j%2===0)continue; /* steep central lane gap */
        K.house(g,hx,rz,0.36,0.3,0.32+r()*0.16,cols[(i+j*3)%8],roofs[(i+j)%4],(r()-0.5)*0.25,lod).position.y=ry;}}
    /* vegetable terraces flanking + stream gully + gate arch at foot */
    [-2.05,2.05].forEach(function(sx){for(var t2=0;t2<4;t2++)
      P(g,bx(0.75,0.08,0.4),[0x9dbe7a,0x7fa653,0xb9e36a,0x5e8c3f][t2],sx,0.2+t2*0.34,1.15-t2*0.62);});
    var stream=P(g,bx(0.14,0.04,3.4),WATER(0x4db8d6),0.02,0.95,-0.1);stream.rotation.x=0.62;
    var gate=G(g);gate.position.set(0,0.12,1.95);[-0.42,0.42].forEach(function(gx){P(gate,bx(0.14,0.72,0.14),0xfff3e0,gx,0.36,0);});
    P(gate,bx(1.15,0.16,0.18),0x0a6b3c,0,0.8,0);P(gate,new THREE.ConeGeometry(0.55,0.3,4),0xc2410c,0,1.02,0,Math.PI/4);
    if(lod===0){var la=[];for(var k=0;k<16;k++)la.push(mtx(-1.5+r()*3,0.75+r()*1.15,0.9-r()*1.9,r()*3,1));
      inst(g,comp(function(n){P(n,bx(0.13,0.1,0.01),0xffffff,0,0,0);}),la,
        [0xff4d6d,0xffc531,0x4db8d6,0xffffff,0xff8fab,0x12b5a5,0xff9a3c,0xa78bfa,0xff4d6d,0xffc531,0x4db8d6,0xffffff,0xff8fab,0x12b5a5,0xff9a3c,0xa78bfa]);}
    if(lod<2)K.scatterTrees(g,lod===0?14:6,2.4,2.1,function(x,z){return Math.abs(x)<2.0&&z<1.6;},seed+4,lod,0.4,0.12);
    return{g:g,h:2.6,r:2.5};};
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
  /* ---------- Bali heroes (research 2026-12-24) ---------- */
  function meruT(g,x,z,tiers,s,y){var m=G(g);m.position.set(x,y||0,z);
    P(m,bx(0.5*s,0.16*s,0.5*s),0x9b8f80,0,0.08*s,0);P(m,bx(0.34*s,0.3*s,0.34*s),0xb5532f,0,0.3*s,0);
    var yy=0.45*s,w=0.78*s;for(var i=0;i<tiers;i++){P(m,new THREE.ConeGeometry(w*0.72,0.13*s,4),0x1f1b18,0,yy+0.06*s,0,Math.PI/4);
      yy+=0.14*s;P(m,bx(w*0.24,0.05*s,w*0.24),0x8a6b4a,0,yy,0);yy+=0.03*s;w*=0.84;}
    P(m,cy(0.01,0.035*s,0.14*s,5),GOLD,0,yy+0.05*s,0);return m;}
  function dolphin(g,x,y,z,s,ry){var d=G(g);d.position.set(x,y,z);d.rotation.y=ry||0;d.scale.setScalar(s||1);
    var arc=new THREE.Mesh(tor(0.42,0.09,6,14,Math.PI*0.85),cm(0x7fa8b8));arc.rotation.z=0.25;d.add(arc);
    P(d,co(0.09,0.3,6),0x7fa8b8,0.42,0.28,0,0,0,-2.2);P(d,co(0.07,0.2,5),0x5b8fa8,-0.05,0.48,0,0,0,0.4);return d;}
  function terraceRows(g,n,w0,y0,z0,dz,cols){for(var i=0;i<n;i++){var w=w0-i*0.22;
    P(g,bx(w,0.09,0.34),cols[i%cols.length],0,y0+i*0.13,z0-i*dz);
    P(g,bx(w*0.96,0.03,0.1),0xbfe3d0,0,y0+i*0.13+0.05,z0-i*dz+0.1);}}
  B.kuta=function(lod,seed){var g=G(),r=rng(seed||61);seaPatch(g,2.5,2.2,0x2fa3b8,lod,seed);
    P(g,ext(shp(blob(26,2.15,0.85,0.1,seed)),0.1,0.04,2),0xe8d29a,0,0.02,0.55);
    if(lod<2){[0.95,1.3,1.65].forEach(function(z,i){var f=new THREE.Mesh(tor(1.0,0.035,4,lod===0?40:20,Math.PI),cm(0xffffff));
      f.rotation.x=Math.PI/2;f.rotation.z=Math.PI;f.scale.set(2.2,0.5,1);f.position.set(0,0.09,z);g.add(f);});
      var bc=[0xff5a3c,0xffc531,0x12b5a5,0xff8fab,0x4db8d6];
      for(var i=0;i<(lod===0?9:5);i++){var bd=P(g,bx(0.09,0.55,0.03),bc[i%5],-1.7+i*0.42,0.36,0.25+(i%2)*0.18);bd.rotation.z=(r()-0.5)*0.35;}
      for(var u=0;u<(lod===0?6:3);u++)K.umbrella(g,-1.4+u*0.55,0.75,bc[u%5]);}
    for(var b=0;b<(lod===0?7:4);b++){var h=0.45+r()*0.55;
      P(g,bx(0.42,h,0.4),[0xfff3e0,0xffe0b2,0xffffff,0xf3e5cf][b%4],-1.8+b*0.6,0.1+h/2,-0.75);
      P(g,bx(0.46,0.06,0.44),0xc2410c,-1.8+b*0.6,0.13+h,-0.75);}
    for(var p=0;p<4;p++)K.palm(g,-1.9+p*1.25,-0.15,0.5,lod,0.3);
    return{g:g,h:1.6,r:2.4};};
  B.nusadua=function(lod,seed){var g=G(),r=rng(seed||62);seaPatch(g,2.5,2.2,0x8fe0d2,lod,seed);
    P(g,ext(shp(blob(26,2.0,1.05,0.1,seed)),0.1,0.04,2),0xf2e6c4,0,0.02,0.35);
    P(g,ext(shp(blob(24,2.05,0.8,0.14,seed+1)),0.14,0.04,2),0x6fc85a,0,0.02,-0.95);
    if(lod<2){var reef=new THREE.Mesh(tor(1.0,0.05,4,lod===0?40:20,Math.PI),cm(0xffffff));
      reef.rotation.x=Math.PI/2;reef.rotation.z=Math.PI;reef.scale.set(2.3,0.75,1);reef.position.set(0,0.08,1.55);g.add(reef);
      /* Waterblow spout on rock spur */
      P(g,ic(0.42,lod===0?1:0),0x8d8378,1.85,0.18,1.15).scale.y=0.6;
      P(g,co(0.16,0.85,lod===0?12:8),0xe9fbff,1.85,0.75,1.15);
      P(g,sp(0.2,lod===0?10:6,6),0xffffff,1.85,1.2,1.15).scale.y=0.6;}
    [-1.35,0,1.35].forEach(function(x,i){var h=0.5+(i%2)*0.18;
      P(g,bx(1.05,h,0.62),0xfff7ea,x,0.12+h/2,-0.95);
      var rf=P(g,new THREE.ConeGeometry(0.82,0.34,4),0xb5532f,x,0.12+h+0.17,-0.95,Math.PI/4);rf.scale.z=0.62;});
    for(var p=0;p<5;p++)K.palm(g,-1.8+p*0.9,-0.2,0.48,lod,0.25);
    return{g:g,h:1.7,r:2.4};};
  B.sanur=function(lod,seed){var g=G();seaPatch(g,2.5,2.2,0x7fd1c0,lod,seed);
    P(g,ext(shp(blob(26,2.1,0.8,0.1,seed)),0.1,0.04,2),0xf6e3b4,0,0.02,0.6);
    P(g,ext(shp(blob(24,2.05,0.65,0.14,seed+1)),0.14,0.04,2),0x7cc96a,0,0.02,-0.95);
    P(g,bx(3.9,0.05,0.34),0xe9e4d8,0,0.16,0.05); /* promenade */
    P(g,bx(0.34,0.06,1.7),0xa07850,1.15,0.14,1.15); /* pier */
    if(lod<2){K.boat(g,-1.3,1.25,0.4,0xff5a3c,lod,0.85);K.boat(g,-0.2,1.55,-0.3,0x12b5a5,lod,0.8);
      K.boat(g,1.75,1.7,0.9,0xffffff,lod,0.95);
      for(var l=0;l<(lod===0?6:3);l++)K.lamp(g,-1.7+l*0.68,0.05,0.42);}
    for(var p=0;p<5;p++)K.palm(g,-1.8+p*0.9,-0.55,0.5,lod,0.28);
    return{g:g,h:1.5,r:2.4};};
  B.bajrasandhi=function(lod,seed){var g=G();pad(g,2.4,2.15,0x7cc96a,seed);
    K.water(g,1.55,1.3,0x4db8d6,0.15,seed,lod);
    P(g,cy(0.85,0.95,0.22,lod===0?24:12),0xd9d2c3,0,0.22,0);
    var bell=P(g,new THREE.SphereGeometry(0.62,lod===0?24:12,lod===0?16:8,0,Math.PI*2,0,Math.PI*0.72),0x5a554e,0,0.95,0);
    bell.scale.y=1.55;bell.rotation.x=Math.PI;
    P(g,cy(0.1,0.2,0.5,10),0x5a554e,0,1.95,0);P(g,co(0.16,0.45,10),0x3d3a36,0,2.4,0);
    if(lod<2){K.stairs(g,0,1.15,0,lod===0?7:4,0.5,0.05,0.12,0xd9d2c3);
      K.scatterTrees(g,lod===0?14:6,2.25,2.0,function(x,z){return Math.hypot(x,z)<1.75;},seed,lod);}
    return{g:g,h:2.7,r:2.4};};
  B.monkeyforest=function(lod,seed){var g=G(),r=rng(seed||63);pad(g,2.4,2.15,0x2f5d33,seed);
    var canopy=[[-1.1,-0.7,1.05],[0.9,-0.9,0.95],[-0.2,0.15,1.2],[1.25,0.55,0.8],[-1.35,0.75,0.75]];
    canopy.forEach(function(c,i){P(g,cy(0.09,0.15,0.9,7),0x6b4a2f,c[0],0.5,c[1]);
      P(g,ic(c[2],lod===0?2:1),i%2?0x2f6b3a:0x357a40,c[0],1.15,c[1]).scale.y=0.72;
      if(lod<2)for(var a=0;a<4;a++)P(g,cy(0.015,0.02,0.75,4),0x8a6b4a,
        c[0]+Math.cos(a*1.7+i)*c[2]*0.75,0.75,c[1]+Math.sin(a*1.7+i)*c[2]*0.75);});
    meruT(g,0.15,-0.35,lod===2?5:7,0.95,0.75);
    if(lod<2){K.gapura(g,0.62,0x7a746c,lod,true).position.set(0,0.1,1.55);
      [-0.75,0.75].forEach(function(x){P(g,bx(0.24,0.5,0.24),0x6f7a68,x,0.35,1.35);
        P(g,sp(0.15,8,6),0x5f6a58,x,0.72,1.35);P(g,bx(0.27,0.1,0.27),0x2b2b2b,x,0.48,1.35);});
      /* monkeys on gate + roots */
      [[-0.3,1.05,1.55],[0.34,0.95,1.5],[-1.1,0.55,0.6],[1.05,0.6,0.95]].forEach(function(mk){
        P(g,sp(0.13,8,6),0x8a7a68,mk[0],mk[1],mk[2]).scale.y=1.15;
        P(g,sp(0.09,8,6),0xb8a894,mk[0],mk[1]+0.2,mk[2]+0.03);
        var tl=P(g,cy(0.015,0.02,0.42,4),0x8a7a68,mk[0]+0.14,mk[1]+0.1,mk[2]-0.05);tl.rotation.z=-0.7;});}
    return{g:g,h:2.3,r:2.4};};
  B.tegalalang=function(lod,seed){var g=G();pad(g,2.45,2.2,0x57a639,seed);
    var cols=[0x57a639,0x8fd14f,0x6fbf4a,0xa8d86a];
    [-1,1].forEach(function(side){for(var i=0;i<(lod===2?4:6);i++){
      var w=1.55-i*0.13,x=side*(0.85+i*0.16);
      P(g,bx(w,0.1,3.3-i*0.28),cols[i%4],x,0.16+i*0.17,0);
      if(lod<2)P(g,bx(w*0.9,0.03,0.5),0xbfe3d0,x,0.23+i*0.17,-0.7+i*0.3);}});
    P(g,bx(0.34,0.05,3.4),0x4db8d6,0,0.14,0);
    if(lod<2){for(var p=0;p<5;p++)K.palm(g,(p%2?1.75:-1.75),-1.4+p*0.7,0.5,lod,0.3);
      /* swing + nest */
      P(g,cy(0.03,0.04,1.15,6),0x8a5a34,1.55,0.85,-1.15);P(g,cy(0.03,0.04,1.15,6),0x8a5a34,1.55,0.85,-0.45);
      P(g,bx(0.05,0.05,0.85),0x8a5a34,1.55,1.42,-0.8);
      P(g,bx(0.3,0.04,0.24),0xff5a3c,1.35,0.95,-0.8);
      var nest=new THREE.Mesh(tor(0.3,0.07,6,14),cm(0xa07850));nest.position.set(-1.6,0.85,1.15);g.add(nest);}
    return{g:g,h:1.8,r:2.45};};
  B.tirtaempul=function(lod,seed){var g=G();pad(g,2.4,2.15,0x7cc96a,seed);
    P(g,bx(3.1,0.14,1.7),0x9b8f80,0,0.16,0.55);
    P(g,bx(2.85,0.08,1.45),WATER(0x4fb3a9),0,0.26,0.55);
    var n=lod===0?12:lod===1?8:5;
    for(var i=0;i<n;i++){var x=-1.3+i*(2.6/(n-1));
      P(g,bx(0.13,0.34,0.13),0x7a746c,x,0.42,-0.12);
      if(lod<2){var arc=new THREE.Mesh(tor(0.17,0.022,4,10,Math.PI*0.6),WATER(0xbfe9ff));
        arc.position.set(x,0.52,0.02);arc.rotation.y=Math.PI/2;arc.rotation.z=0.5;g.add(arc);}}
    if(lod<2){var sc=[0xff5a3c,0xffc531,0x12b5a5,0xff8fab];
      for(var b=0;b<(lod===0?7:4);b++){P(g,cy(0.07,0.09,0.3,7),sc[b%4],-1.1+b*0.37,0.42,0.75);
        P(g,sp(0.07,7,5),0xc98d64,-1.1+b*0.37,0.64,0.75);}}
    meruT(g,-0.85,-1.25,lod===2?5:9,1.05,0.1);meruT(g,0.75,-1.35,5,0.8,0.1);
    if(lod<2)K.gapura(g,0.55,0xb5532f,lod,true).position.set(0,0.1,-1.15);
    return{g:g,h:2.2,r:2.4};};
  B.besakih=function(lod,seed){var g=G();pad(g,2.45,2.2,0x6cbf58,seed);
    for(var t=0;t<6;t++){var w=3.6-t*0.42;
      P(g,bx(w,0.16,0.62),t%2?0x8a8276:0x9b9284,0,0.16+t*0.24,1.35-t*0.52);}
    K.stairs(g,0,1.95,0,lod===0?12:7,0.55,0.09,0.13,0xbdb19b);
    if(lod<2)K.gapura(g,0.85,0x7a746c,lod,true).position.set(0,0.55,0.85);
    meruT(g,0,-1.35,lod===2?7:11,1.15,1.35);
    meruT(g,-1.05,-0.85,7,0.85,0.95);meruT(g,1.05,-0.85,5,0.8,0.95);
    if(lod<2){meruT(g,-1.45,0.05,5,0.65,0.55);meruT(g,1.45,0.05,3,0.6,0.55);
      [-0.62,0.62].forEach(function(x){P(g,bx(0.2,0.55,0.2),0x9b8f80,x,1.15,-0.5);
        P(g,co(0.16,0.3,6),0x7a746c,x,1.58,-0.5);});}
    return{g:g,h:3.1,r:2.45};};
  B.kintamani=function(lod,seed){var g=G();pad(g,2.5,2.25,0x6cbf58,seed);
    var rim=new THREE.Mesh(tor(1.55,0.42,lod===0?10:6,lod===0?40:20),cm(0x5aa64d));
    rim.rotation.x=Math.PI/2;rim.scale.set(1,0.88,0.55);rim.position.y=0.32;g.add(rim);
    P(g,cy(1.5,1.6,0.12,lod===0?32:16),0x3a3632,0,0.2,0).scale.z=0.88;
    var cone=P(g,co(0.78,1.25,lod===0?28:14),0x6b5a4a,0.25,0.82,-0.15);
    P(g,cy(0.2,0.3,0.16,12),0x3a3632,0.25,1.42,-0.15);
    var lake=P(g,cy(0.62,0.62,0.07,lod===0?24:12),WATER(0x3e7cb1),1.05,0.3,0.55);lake.scale.z=1.5;
    if(lod<2){K.rocks(g,lod===0?16:7,1.15,0.95,0x2e2a28,seed,lod,0.06,0.16,0.28);
      for(var h=0;h<4;h++)K.house(g,-1.95,-0.75+h*0.5,0.36,0.32,0.3,0xfff3e0,0xc2410c,0.5,lod).position.y=0.55;
      P(g,sp(0.3,10,7),0xffffff,0.25,1.75,-0.15).scale.y=0.55;}
    return{g:g,h:2.0,r:2.5};};
  B.lempuyang=function(lod,seed){var g=G();pad(g,2.3,2.05,0x8fd46a,seed);
    P(g,bx(3.2,0.1,2.6),0xcfc8bc,0,0.15,0.2);
    P(g,bx(2.2,0.04,1.3),0xe8e2d4,0,0.22,0.85); /* glossy plaza, no lake */
    var gp=K.gapura(g,1.5,0xcfc8bc,lod,true);gp.position.set(0,0.2,-0.55);gp.scale.setScalar(1.35);
    K.stairs(g,0,0.55,0,lod===0?8:5,0.6,0.07,0.13,0xbdb19b);
    if(lod<2){[-1,1].forEach(function(s){var dr=P(g,cy(0.07,0.1,1.5,7),0x9b9284,s*0.55,0.55,0.15);
        dr.rotation.x=1.05;});
      K.scatterTrees(g,lod===0?10:5,2.1,1.9,function(x,z){return Math.abs(x)<1.7&&z>-1.4;},seed,lod);}
    return{g:g,h:2.6,r:2.3};};
  B.amed=function(lod,seed){var g=G();seaPatch(g,2.5,2.2,0x1fa8b8,lod,seed);
    P(g,ext(shp(blob(26,2.15,0.8,0.1,seed)),0.1,0.04,2),0x2e2a28,0,0.02,0.55);
    hill(g,2.0,0.85,0.8,0x5aa64d,lod===0?20:10,seed,-0.3,-1.25,0.18);
    if(lod<2){K.boat(g,-1.4,1.2,0.4,0xff5a3c,lod,0.85);K.boat(g,-0.3,1.5,-0.25,0x12b5a5,lod,0.8);
      K.boat(g,0.9,1.25,0.7,0xffc531,lod,0.8);K.boat(g,1.7,0.75,1.1,0xffffff,lod,0.7);
      for(var c=0;c<(lod===0?10:5);c++)P(g,ic(0.09,0),[0xff8fab,0xff7a00,0xa78bfa][c%3],
        -1.8+c*0.4,0.1,1.85-(c%2)*0.25);}
    for(var p=0;p<4;p++)K.palm(g,-1.7+p*1.1,-0.25,0.5,lod,0.3);
    return{g:g,h:1.5,r:2.4};};
  B.lovina=function(lod,seed){var g=G();seaPatch(g,2.5,2.2,0x2e7fa3,lod,seed);
    P(g,ext(shp(blob(26,2.15,0.8,0.1,seed)),0.1,0.04,2),0x33302c,0,0.02,0.55);
    hill(g,2.05,0.8,0.75,0x4f9e4a,lod===0?20:10,seed,0.2,-1.3,0.16);
    dolphin(g,-0.9,0.28,1.45,1.0,0.3);dolphin(g,0.15,0.42,1.7,1.15,-0.2);
    if(lod<2){dolphin(g,1.15,0.26,1.4,0.9,0.5);
      K.boat(g,-1.65,0.95,0.5,0xff8a3c,lod,0.8);K.boat(g,1.75,0.9,-0.6,0x12b5a5,lod,0.8);}
    for(var h=0;h<3;h++)K.house(g,-1.1+h*1.05,-0.55,0.55,0.48,0.42,0xfff3e0,0xc2410c,0,lod).position.y=0.12;
    for(var p=0;p<4;p++)K.palm(g,-1.8+p*1.2,-0.1,0.5,lod,0.28);
    return{g:g,h:1.6,r:2.4};};
  B.jatiluwih=function(lod,seed){var g=G();pad(g,2.5,2.25,0x69b84f,seed);
    hill(g,1.7,1.25,1.0,0x4f8f46,lod===0?24:12,seed,-0.4,-1.55,0.14);
    terraceRows(g,lod===2?4:7,3.9,0.14,1.55,0.42,[0x57a639,0x8fd14f,0x6fbf4a,0xa8d86a]);
    if(lod<2){for(var p=0;p<6;p++)K.palm(g,-1.9+p*0.76,1.75-(p%2)*0.5,0.45,lod,0.3);
      var hut=G(g);hut.position.set(1.55,0.75,-0.4);
      P(hut,bx(0.5,0.34,0.45),0xe7c697,0,0.17,0);
      P(hut,new THREE.ConeGeometry(0.48,0.32,4),0x8a5a34,0,0.5,0,Math.PI/4);}
    return{g:g,h:1.9,r:2.5};};
  B.sekumpul=function(lod,seed){var g=G(),r=rng(seed||64);pad(g,2.35,2.1,0x2e6b3a,seed);
    hill(g,1.9,1.7,1.0,0x357a40,lod===0?26:13,seed,0,-1.15,0.2);
    var n=lod===0?7:lod===1?5:3;
    for(var i=0;i<n;i++){var x=(i-(n-1)/2)*0.34,h=1.65-Math.abs(i-(n-1)/2)*0.16;
      var fall=P(g,bx(0.2,h,0.05),WATER(0xe9fbff),x,0.25+h/2,-0.32+Math.abs(i-(n-1)/2)*0.05);
      fall.rotation.x=0.1;}
    K.water(g,1.25,0.8,0x4fb3a9,0.16,seed,lod).position.z=0.85;
    if(lod<2){P(g,sp(0.55,12,8),0xffffff,0,0.42,0.15).scale.y=0.45;
      K.rocks(g,lod===0?14:6,1.7,0.8,0x6f7a68,seed,lod,0.07,0.18,0.1);
      K.scatterTrees(g,lod===0?20:9,2.15,1.9,function(x,z){return Math.abs(x)<1.25&&z<0.6;},seed,lod,0,0.35);}
    return{g:g,h:2.3,r:2.35};};
  B.menjangan=function(lod,seed){var g=G();seaPatch(g,2.55,2.3,0x1fa8b8,lod,seed);
    P(g,ext(shp(blob(24,1.55,1.0,0.16,seed)),0.16,0.05,2),0xa9a15e,-0.55,0.02,-0.35);
    hill(g,1.15,0.55,0.8,0x4e6b3a,lod===0?18:9,seed,-0.7,-0.5,0.2);
    P(g,ext(shp(blob(20,0.85,0.62,0.16,seed+2)),0.14,0.04,2),0xd9c7a1,1.45,0.02,0.75);
    meruT(g,1.45,0.65,5,0.7,0.14);
    if(lod<2){/* deer + ferry */
      [[-1.25,0.25],[-0.35,0.55]].forEach(function(d){P(g,bx(0.34,0.2,0.16),0xb08954,d[0],0.42,d[1]);
        P(g,bx(0.1,0.24,0.1),0xb08954,d[0]+0.2,0.6,d[1]);
        P(g,co(0.05,0.22,5),0xe9e4d8,d[0]+0.24,0.82,d[1]);});
      var fe=G(g);fe.position.set(0.35,0.08,1.65);fe.rotation.y=0.5;
      P(fe,bx(1.15,0.22,0.42),0xffffff,0,0.14,0);P(fe,bx(0.8,0.24,0.36),0x2f7fe0,0,0.36,0);
      P(fe,bx(0.3,0.3,0.3),0xffffff,-0.35,0.55,0);
      K.scatterTrees(g,lod===0?12:6,1.5,1.0,function(x,z){return x>0.6;},seed,lod,0,0.3);}
    return{g:g,h:1.7,r:2.5};};
  B.penida=function(lod,seed){var g=G();seaPatch(g,2.6,2.35,0x1fa8b8,lod,seed);
    P(g,ext(shp(blob(26,1.95,1.35,0.14,seed)),0.34,0.06,2),0xd8c9a3,0.25,0.02,-0.35);
    hill(g,1.7,0.7,1.05,0x8fae5e,lod===0?22:11,seed,0.35,-0.55,0.16);
    /* Kelingking T-Rex headland curving into the sea */
    var rex=G(g);rex.position.set(-1.15,0,0.75);
    var neck=P(rex,cy(0.34,0.52,1.5,lod===0?14:8),0x6f9e4e,0,0.55,-0.35);neck.rotation.x=0.85;
    P(rex,sp(0.52,lod===0?16:9,lod===0?11:6),0x7fae57,0,0.62,0.42).scale.set(0.85,0.75,1.35);
    P(rex,ic(0.4,lod===0?1:0),0xd8c9a3,0,0.18,0.95).scale.set(1.1,0.45,1.2);
    P(g,ext(shp(blob(18,0.75,0.4,0.18,seed+3)),0.08,0.03,2),0xf2e6c4,-1.15,0.03,1.75);
    if(lod<2){/* Broken Beach arch ring + Angel's Billabong pool */
      var ring=new THREE.Mesh(tor(0.42,0.15,7,lod===0?24:13,Math.PI*1.55),cm(0xcbb98f));
      ring.rotation.x=Math.PI/2;ring.rotation.z=0.7;ring.position.set(1.55,0.42,0.85);g.add(ring);
      K.water(g,0.36,0.36,0x2cc4d4,0.3,seed,lod).position.set(1.55,0.3,0.85);
      P(g,bx(0.72,0.16,0.5),0xcbb98f,0.75,0.48,1.25);
      P(g,bx(0.6,0.05,0.38),WATER(0x4fe0e6),0.75,0.58,1.25);
      for(var p=0;p<4;p++)K.palm(g,-0.4+p*0.75,-1.25,0.46,lod,0.3);}
    return{g:g,h:1.9,r:2.55};};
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
  /* ---------- Malang-Batu named models (city 3 research 2026-12-24) ---------- */
  function mlWheel(g,x,z,R,lod,rimC,cabCols,baseY){var w=G(g);w.position.set(x,(baseY||0.12)+R+0.25,z);
    var n=lod===0?16:lod===1?12:8;
    var rim=new THREE.Mesh(tor(R,0.04,5,lod===0?56:28),cm(rimC));w.add(rim);
    var rim2=rim.clone();rim2.position.z=0.14;w.add(rim2);
    for(var i=0;i<n;i++){var a=i/n*Math.PI*2;
      var spoke=P(w,bx(0.025,R,0.025),rimC,Math.cos(a)*R/2,Math.sin(a)*R/2,0.07);spoke.rotation.z=a-Math.PI/2;
      if(lod<2)P(w,bx(0.16,0.16,0.16),cabCols[i%cabCols.length],Math.cos(a)*R,Math.sin(a)*R-0.11,0.07);}
    P(w,cy(0.09,0.09,0.2,10),0xffc531,0,0,0.07,0,Math.PI/2);
    [-1,1].forEach(function(k){var l=P(g,bx(0.07,R+0.45,0.07),0xe5e7eb,x+k*R*0.42,(baseY||0.12)+(R+0.45)/2,z+0.03);l.rotation.z=-k*0.28;});
    return w;}
  function mlElephant(g,x,z,s,ry,lod){var e=G(g);e.position.set(x,0.12,z);e.rotation.y=ry||0;e.scale.setScalar(s||1);
    var body=P(e,sp(0.34,lod===0?16:10,lod===0?12:8),0x9aa3ad,0,0.48,0);body.scale.set(1.25,0.95,0.85);
    P(e,sp(0.24,lod===0?14:10,lod===0?10:8),0xa8b0b8,0.48,0.58,0);
    [-0.16,0.16].forEach(function(dz){var ear=P(e,sp(0.17,10,8),0x8b95a1,0.36,0.6,dz*1.5);ear.scale.set(0.5,1,0.35);
      P(e,co(0.035,0.3,6),0xfff7ea,0.66,0.42,dz).rotation.z=1.9;});
    var trunk=P(e,cy(0.05,0.075,0.55,8),0x9aa3ad,0.72,0.3,0);trunk.rotation.z=0.25;
    [[-0.28,0.18],[-0.28,-0.18],[0.28,0.18],[0.28,-0.18]].forEach(function(q){P(e,cy(0.09,0.1,0.42,8),0x8b95a1,q[0],0.21,q[1]);});
    return e;}
  function mlGiraffe(g,x,z,s,ry,lod){var e=G(g);e.position.set(x,0.12,z);e.rotation.y=ry||0;e.scale.setScalar(s||1);
    var body=P(e,sp(0.3,lod===0?14:10,lod===0?10:8),0xf2c14e,0,0.72,0);body.scale.set(1.3,0.85,0.7);
    var neck=P(e,cy(0.09,0.13,0.85,8),0xf2c14e,0.48,1.15,0);neck.rotation.z=-0.55;
    P(e,bx(0.34,0.18,0.2),0xf6d47c,0.78,1.55,0);
    [-0.07,0.07].forEach(function(dz){P(e,cy(0.02,0.03,0.16,5),0xb45309,0.68,1.72,dz);P(e,sp(0.04,6,5),0x92400e,0.68,1.82,dz);});
    [[-0.26,0.14],[-0.26,-0.14],[0.26,0.14],[0.26,-0.14]].forEach(function(q){P(e,cy(0.045,0.055,0.72,6),0xeab308,q[0],0.36,q[1]);});
    if(lod<2)for(var i=0;i<7;i++)P(e,sp(0.07,6,5),0xb45309,-0.3+i*0.11,0.78+((i%3)-1)*0.12,(i%2?0.2:-0.2));
    return e;}
  B.angkut=function(lod,seed){var g=G();pad(g,2.45,2.1,0xd9d2c3,seed);
    /* Museum Angkut: RI-1 Boeing 737 on the hall roof, Buckingham facade, red double-decker */
    P(g,bx(3.5,1.05,2.2),0xf3e5cf,0,0.65,-0.35);
    P(g,bx(3.7,0.16,2.4),0xb84a2b,0,1.24,-0.35);
    if(lod<2){var wins=[];for(var i=0;i<(lod===0?10:6);i++){wins.push(mtx(-1.5+i*(3/((lod===0?10:6)-1)),0.72,0.76,0,1));}
      inst(g,comp(function(n){P(n,bx(0.18,0.34,0.03),0x2f6f8f,0,0,0);}),wins);}
    var pl=G(g);pl.position.set(0,1.72,-0.35);pl.rotation.y=0.12;
    var fus=P(pl,cy(0.34,0.34,3.3,lod===0?24:14),0xffffff,0,0,0);fus.rotation.z=Math.PI/2;
    var nose=P(pl,sp(0.34,lod===0?18:12,lod===0?12:8),0xffffff,1.65,0,0);nose.scale.set(1.25,1,1);
    P(pl,bx(3.1,0.13,0.05),0x2f7fe0,0,-0.08,0.33);P(pl,bx(3.1,0.13,0.05),0x2f7fe0,0,-0.08,-0.33);
    if(lod<2){var pw=[];for(var k=0;k<(lod===0?14:8);k++)pw.push(mtx(-1.35+k*(2.7/((lod===0?14:8)-1)),0.13,0.335,0,1));
      inst(pl,comp(function(n){P(n,bx(0.09,0.09,0.02),0x1e3a5f,0,0,0);}),pw);}
    [-1,1].forEach(function(s){var wing=P(pl,bx(0.85,0.06,1.35),0xe5e7eb,-0.15,-0.12,s*0.85);wing.rotation.y=s*0.28;
      P(pl,bx(0.34,0.2,0.2),0x9ca3af,-0.05,-0.3,s*0.72);});
    var fin=P(pl,bx(0.55,0.75,0.07),0x2f7fe0,-1.62,0.48,0);fin.rotation.z=0.35;
    P(pl,bx(0.5,0.05,0.95),0xe5e7eb,-1.66,0.18,0);
    P(pl,sp(0.06,8,6),0xff3b30,0,0.4,0);
    if(lod<2){/* Buckingham strip + double-decker + vintage cars + harbour masts */
      var bk=G(g);bk.position.set(-1.35,0.12,1.25);
      P(bk,bx(1.7,0.85,0.35),0xe8dcc0,0,0.43,0);P(bk,bx(1.85,0.12,0.45),0x9a8a6a,0,0.92,0);
      for(var c=0;c<6;c++)P(bk,cy(0.045,0.05,0.8,7),0xffffff,-0.7+c*0.28,0.4,0.22);
      var bus=G(g);bus.position.set(1.05,0.12,1.3);bus.rotation.y=-0.25;
      P(bus,bx(1.25,0.62,0.45),0xd62828,0,0.42,0);P(bus,bx(1.3,0.09,0.5),0xffffff,0,0.77,0);
      P(bus,bx(1.1,0.16,0.03),0xbfe9ff,0,0.58,0.24);P(bus,bx(1.1,0.16,0.03),0xbfe9ff,0,0.3,0.24);
      [[-0.42,0.2],[0.42,0.2],[-0.42,-0.2],[0.42,-0.2]].forEach(function(q){var wh=P(bus,cy(0.13,0.13,0.07,12),0x1f2937,q[0],0.13,q[1]);wh.rotation.x=Math.PI/2;});
      [[-0.2,1.72,0xffc531],[0.55,1.78,0x12b5a5]].forEach(function(q){var car=G(g);car.position.set(q[0],0.12,q[1]);
        P(car,bx(0.55,0.16,0.28),q[2],0,0.16,0);P(car,bx(0.3,0.16,0.26),0xfff7ea,-0.03,0.32,0);});
      [-1.95,1.95].forEach(function(x){P(g,cy(0.025,0.035,1.5,6),0x8a5a34,x,0.85,-1.35);
        var sail=P(g,co(0.3,0.85,3),0xfff2c8,x+0.18,0.95,-1.35);sail.scale.z=0.1;});}
    return{g:g,h:2.5,r:2.45};};
  B.jatim1=function(lod,seed){var g=G();pad(g,2.45,2.15,0x8fd46a,seed);
    /* Jatim Park 1: coaster loop + drop tower over turquoise waterboom, 3 statues, mini volcano */
    volcano(g,0.95,1.15,0.3,0x7fa860,seed,lod,-1.45,-1.15,0x6c9a50);
    var pool=P(g,cy(1.15,1.2,0.16,lod===0?36:20),0x2bb8d6,0.75,0.2,0.75);pool.scale.z=0.78;
    P(g,cy(1.28,1.32,0.09,lod===0?36:20),0xffffff,0.75,0.14,0.75).scale.z=0.78;
    if(lod<2){var slide=P(g,bx(0.22,0.07,1.15),0xffc531,0.15,0.62,0.45);slide.rotation.x=0.62;
      var slide2=P(g,bx(0.22,0.07,1.15),0xff4d6d,1.35,0.62,0.45);slide2.rotation.x=0.62;}
    [-0.55,0.05,0.65].forEach(function(x,i){var st=G(g);st.position.set(x,0.12,-0.15);
      P(st,bx(0.34,0.18,0.34),0xd9c7a1,0,0.09,0);
      P(st,cy(0.13,0.2,0.85,9),i===1?0xd9a441:0xc9a77a,0,0.6,0);
      P(st,sp(0.15,10,8),i===1?0xe8b84b:0xd8b98a,0,1.18,0);
      P(st,co(0.16,0.42,8),0x8a5a34,0,1.5,0);});
    var loop=new THREE.Mesh(tor(0.62,0.05,6,lod===0?44:24),cm(0xd6336c));
    loop.position.set(1.35,1.15,-0.95);g.add(loop);
    var loop2=loop.clone();loop2.position.z=-0.82;g.add(loop2);
    [[0.85,-0.9],[1.85,-0.9]].forEach(function(q){P(g,cy(0.04,0.055,1.15,7),0x9ca3af,q[0],0.68,q[1]);});
    var pts=[[-0.2,-1.45,0.5],[0.55,-1.5,1.5],[1.35,-0.95,1.78],[2.0,-0.2,0.55],[1.5,0.45,1.0]];
    for(var s2=0;s2<pts.length-1;s2++){var A=pts[s2],B2=pts[s2+1];
      var len=Math.hypot(B2[0]-A[0],B2[2]-A[2],B2[1]-A[1]);
      var seg=P(g,cy(0.04,0.04,len,6),0xd6336c,(A[0]+B2[0])/2,(A[1]+B2[1])/2+0.1,(A[2]+B2[2])/2);
      seg.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),
        new THREE.Vector3(B2[0]-A[0],B2[1]-A[1],B2[2]-A[2]).normalize());
      P(g,cy(0.03,0.045,A[1]+0.1,5),0x9ca3af,A[0],(A[1]+0.1)/2,A[2]);}
    P(g,bx(0.36,0.16,0.24),0xffc531,0.55,1.72,-1.5,0.4);
    P(g,cy(0.09,0.14,1.95,9),0x7c3aed,-0.95,1.1,0.95);
    P(g,cy(0.34,0.34,0.2,12),0xffc531,-0.95,1.78,0.95);
    P(g,co(0.27,0.45,9),0xff5a3c,-0.95,2.28,0.95);
    if(lod<2){P(g,bx(1.5,0.55,0.3),0x7c3aed,-0.35,0.4,1.72);
      P(g,sp(0.16,10,8),0xffc531,-0.95,0.85,1.72);P(g,sp(0.16,10,8),0xffc531,0.25,0.85,1.72);}
    return{g:g,h:2.6,r:2.45};};
  B.jatim2=function(lod,seed){var g=G();pad(g,2.5,2.1,0x8fd46a,seed);
    /* Jatim Park 2 trio: Museum Satwa columns+elephants, Pohon Inn trunk, red-mesh zoo gate */
    var mus=G(g);mus.position.set(-1.25,0.12,-0.55);
    P(mus,bx(1.75,0.95,0.95),0xf7f3e8,0,0.48,0);
    var ped=P(mus,new THREE.ConeGeometry(1.25,0.5,4),0xe8dcc0,0,1.22,0,Math.PI/4);ped.scale.z=0.55;
    for(var c=0;c<5;c++)P(mus,cy(0.06,0.07,0.95,9),0xffffff,-0.68+c*0.34,0.48,0.55);
    P(mus,bx(1.8,0.12,0.3),0xe8dcc0,0,1.0,0.55);
    if(lod<2)P(mus,bx(0.34,0.55,0.04),0x4a3628,0,0.32,0.5);
    mlElephant(g,-1.85,0.55,0.62,0.4,lod);mlElephant(g,-0.65,0.55,0.62,-0.4,lod);
    var tree=G(g);tree.position.set(0.55,0.12,-0.75);
    var trunk=P(tree,cy(0.42,0.62,1.85,lod===0?18:12),0x8a6642,0,0.93,0);
    if(lod<2){for(var r2=0;r2<5;r2++){var a=r2/5*Math.PI*2;
        var root=P(tree,cy(0.07,0.13,0.7,6),0x6b4a2a,Math.cos(a)*0.5,0.3,Math.sin(a)*0.5);
        root.rotation.z=Math.cos(a)*0.6;root.rotation.x=-Math.sin(a)*0.6;}
      for(var w2=0;w2<4;w2++)P(tree,bx(0.16,0.2,0.03),0xffd76a,-0.24+(w2%2)*0.48,0.65+Math.floor(w2/2)*0.55,0.48);}
    [[0,2.25,0,0.85],[-0.62,2.0,0.2,0.55],[0.62,2.05,-0.15,0.6],[0.1,2.0,0.55,0.5]].forEach(function(q){
      var can=P(tree,ic(q[3],lod===0?1:0),0x3f9e4a,q[0],q[1],q[2]);can.scale.y=0.72;});
    var gate=G(g);gate.position.set(1.65,0.12,0.55);
    [-0.55,0.55].forEach(function(x){P(gate,bx(0.16,1.15,0.16),0xd62828,x,0.58,0);});
    P(gate,bx(1.45,0.3,0.18),0xd62828,0,1.3,0);
    if(lod<2){for(var m2=0;m2<6;m2++)P(gate,bx(0.03,0.85,0.03),0xef4444,-0.42+m2*0.17,0.55,0);
      P(gate,sp(0.13,10,8),0xffc531,0,1.58,0);}
    mlGiraffe(g,1.95,-0.85,0.85,-0.5,lod);
    mlElephant(g,0.75,1.15,0.7,2.6,lod);
    if(lod<2)K.scatterTrees(g,lod===0?10:5,2.3,1.9,function(x,z){return Math.abs(x)<2.1&&Math.abs(z)<1.35;},seed,lod);
    return{g:g,h:3.0,r:2.5};};
  B.jatim3=function(lod,seed){var g=G();pad(g,2.5,2.15,0xe6d3a3,seed);
    /* Jatim Park 3: T-rex + sauropod over dino gate, looping train, Legend-Star palace */
    var pal=G(g);pal.position.set(-1.35,0.12,-1.15);
    P(pal,bx(1.7,0.95,0.6),0xffffff,0,0.48,0);
    var proof=P(pal,new THREE.ConeGeometry(1.2,0.5,4),0x2f6f8f,0,1.2,0,Math.PI/4);proof.scale.z=0.45;
    [-0.72,0.72].forEach(function(x){P(pal,cy(0.17,0.2,1.25,10),0xf7f3e8,x,0.63,0.15);
      P(pal,co(0.24,0.5,9),0x2f6f8f,x,1.5,0.15);});
    if(lod<2)for(var c=0;c<4;c++)P(pal,cy(0.04,0.045,0.8,7),0xffffff,-0.48+c*0.32,0.42,0.36);
    var sau=G(g);sau.position.set(0.55,0.12,-0.55);sau.rotation.y=-0.35;
    var sbody=P(sau,sp(0.52,lod===0?18:12,lod===0?12:8),0x7a9a4d,0,0.95,0);sbody.scale.set(1.45,0.95,0.8);
    for(var n2=0;n2<4;n2++){var neck=P(sau,cy(0.13-n2*0.015,0.16-n2*0.015,0.55,9),0x7a9a4d,0.72+n2*0.3,1.3+n2*0.34,0);neck.rotation.z=-0.72;}
    P(sau,bx(0.42,0.24,0.28),0x8fae5c,2.0,2.62,0);
    var stail=P(sau,co(0.2,1.25,9),0x7a9a4d,-1.05,0.85,0);stail.rotation.z=1.85;
    [[-0.45,0.26],[-0.45,-0.26],[0.45,0.26],[0.45,-0.26]].forEach(function(q){P(sau,cy(0.14,0.17,0.85,9),0x6b8a42,q[0],0.43,q[1]);});
    var rex=G(g);rex.position.set(-0.75,0.12,0.95);rex.rotation.y=0.55;
    var rbody=P(rex,sp(0.42,lod===0?16:10,lod===0?12:8),0x5d8a3c,0,0.85,0);rbody.scale.set(1.35,0.95,0.75);rbody.rotation.z=0.25;
    P(rex,bx(0.62,0.36,0.4),0x6b9a48,0.72,1.32,0);
    P(rex,bx(0.5,0.14,0.34),0xe8dcc0,0.78,1.12,0);
    if(lod<2){for(var t2=0;t2<5;t2++)P(rex,co(0.035,0.13,5),0xffffff,0.58+t2*0.1,1.06,(t2%2?0.13:-0.13)).rotation.x=Math.PI;
      [-0.14,0.14].forEach(function(dz){P(rex,sp(0.06,8,6),0x1f2937,0.88,1.45,dz);});}
    var rtail=P(rex,co(0.17,1.1,9),0x5d8a3c,-0.85,0.72,0);rtail.rotation.z=1.95;
    [[0.05,0.2],[0.05,-0.2]].forEach(function(q){P(rex,cy(0.13,0.16,0.8,8),0x4f7a34,q[0],0.4,q[1]);
      P(rex,bx(0.34,0.1,0.2),0x4f7a34,q[0]+0.12,0.05,q[1]);});
    [-0.24,0.24].forEach(function(dz){var arm=P(rex,cy(0.04,0.05,0.34,6),0x5d8a3c,0.48,0.95,dz);arm.rotation.z=0.8;});
    if(lod<2){var rail=new THREE.Mesh(tor(1.55,0.035,4,lod===0?48:24),cm(0x8a5a34));
      rail.rotation.x=Math.PI/2;rail.position.set(0.45,0.16,0.55);rail.scale.set(1,0.72,1);g.add(rail);
      var train=G(g);train.position.set(1.85,0.12,1.15);train.rotation.y=-0.7;
      P(train,bx(0.62,0.34,0.36),0xd62828,0,0.3,0);P(train,bx(0.34,0.3,0.34),0xffc531,-0.42,0.32,0);
      P(train,cy(0.07,0.09,0.3,8),0x1f2937,0.22,0.6,0);
      var glow=[];for(var gl=0;gl<(lod===0?26:12);gl++){var ga=gl/(lod===0?26:12)*Math.PI*2;
        glow.push(mtx(-1.35+Math.cos(ga)*0.95,0.35+((gl%3)*0.14),0.95+Math.sin(ga)*0.55,0,1));}
      inst(g,comp(function(n){P(n,sp(0.055,7,5),0xffd76a,0,0,0);}),glow,
        glow.map(function(_,i){return[0xffd76a,0xff8fab,0x7dd3fc,0xa7f3d0][i%4];}));}
    return{g:g,h:3.0,r:2.5};};
  B.santerra=function(lod,seed){var g=G();pad(g,2.45,2.15,0x7dcc63,seed);
    /* Santerra: Dutch windmill + replica houses on terraced flower stripes */
    var cols=[0xff4d6d,0xffc531,0xa78bfa,0xff8fab,0xffffff,0xff7a00];
    for(var t3=0;t3<5;t3++){P(g,bx(4.1-t3*0.35,0.14,0.62),t3%2?0x6fc85a:0x86d061,0,0.16+t3*0.13,-1.25+t3*0.62);
      P(g,bx(4.0-t3*0.35,0.07,0.4),cols[t3%6],0,0.26+t3*0.13,-1.25+t3*0.62);}
    if(lod<2){var fl=[];for(var i=0;i<(lod===0?90:36);i++){var row=i%5;
        fl.push(mtx(-1.85+(i*0.37)%3.7,0.34+row*0.13,-1.25+row*0.62+((i*13)%10-5)*0.03,0,0.9));}
      inst(g,comp(function(n){P(n,sp(0.055,7,5),0xffffff,0,0,0);}),fl,
        fl.map(function(_,i){return cols[i%6];}));}
    var wm=G(g);wm.position.set(-1.25,0.55,-0.95);
    P(wm,cy(0.3,0.46,1.55,lod===0?16:10),0xf7f3e8,0,0.78,0);
    P(wm,co(0.42,0.5,10),0xc2410c,0,1.8,0);
    var bl=G(wm);bl.position.set(0,1.55,0.42);
    for(var b2=0;b2<4;b2++){var blade=P(bl,bx(0.16,0.95,0.03),0xf3e5cf,0,0,0);
      blade.position.set(Math.sin(b2*Math.PI/2+0.6)*0.48,Math.cos(b2*Math.PI/2+0.6)*0.48,0);
      blade.rotation.z=-(b2*Math.PI/2+0.6);}
    P(bl,sp(0.09,8,6),0xc2410c,0,0,0.03);
    K.house(g,0.15,-1.25,0.62,0.55,0.5,0xfff3e0,0xd62828,0.15,lod).position.y=0.42;
    K.house(g,1.05,-0.95,0.58,0.52,0.46,0xbfe9ff,0x2f6f8f,-0.1,lod).position.y=0.55;
    K.house(g,0.55,-0.25,0.55,0.5,0.44,0xffe0b2,0x0e7c8c,0.3,lod).position.y=0.68;
    if(lod<2){var kh=G(g);kh.position.set(1.65,0.68,0.15);
      P(kh,bx(0.7,0.45,0.6),0xf7f3e8,0,0.23,0);
      var kr=P(kh,new THREE.ConeGeometry(0.62,0.34,4),0x374151,0,0.62,0,Math.PI/4);kr.scale.z=0.85;
      [-1,1].forEach(function(k){var tip=P(kh,co(0.07,0.26,6),0x374151,k*0.48,0.72,0);tip.rotation.z=-k*0.7;});}
    mlWheel(g,1.55,1.25,0.72,lod,0xffffff,[0xff4d6d,0xffc531,0x12b5a5,0xa78bfa],0.12);
    if(lod<2){var rcols=[0xff3b30,0xff8a3c,0xffc531,0x2fbf71,0x2f7fe0,0xa78bfa];
      rcols.forEach(function(c,i){var lane=P(g,bx(0.17,0.05,1.25),c,-1.55+i*0.21,0.55,1.15);lane.rotation.x=0.45;});}
    return{g:g,h:2.9,r:2.45};};
  B.petikapel=function(lod,seed){var g=G(),r=rng(seed||41);pad(g,2.45,2.1,0x86d061,seed);
    /* Petik Apel: terraced orchard rows, red apples, gate arch, crates, gazebo */
    for(var t4=0;t4<4;t4++)P(g,bx(4.2-t4*0.3,0.13,0.85),t4%2?0x74c75a:0x8fd46a,0,0.15+t4*0.12,-1.35+t4*0.85);
    var ms=[];var rows=lod===0?5:lod===1?4:3,per=lod===0?7:5;
    for(var j=0;j<rows;j++)for(var i=0;i<per;i++)
      ms.push(mtx(-1.75+i*(3.5/(per-1))+(j%2)*0.18,0.24+j*0.1,-1.45+j*(2.5/(rows-1)),r()*6,0.72+r()*0.18));
    inst(g,comp(function(n){P(n,cy(0.05,0.075,0.48,7),0x7a5230,0,0.24,0);
      P(n,ic(0.34,lod===0?1:0),0x3f9e4a,0,0.66,0);
      if(lod<2)for(var k=0;k<7;k++)P(n,sp(0.055,7,5),k%3?0xd62828:0x8fd46a,
        Math.cos(k*2.4)*0.28,0.58+(k%3)*0.13,Math.sin(k*2.4)*0.28);}),ms);
    var arch=G(g);arch.position.set(0,0.12,1.72);
    [-0.75,0.75].forEach(function(x){P(arch,cy(0.07,0.09,1.15,8),0x8a5a34,x,0.58,0);});
    var top=P(arch,cy(0.06,0.06,1.7,8),0x8a5a34,0,1.2,0);top.rotation.z=Math.PI/2;
    P(arch,sp(0.17,10,8),0xd62828,0,1.48,0);P(arch,co(0.08,0.2,6),0x3f9e4a,0.08,1.68,0);
    if(lod<2){for(var b3=0;b3<5;b3++){P(g,cy(0.14,0.11,0.18,10),0xb08a5a,-1.55+b3*0.34,0.21,1.55);
        P(g,sp(0.09,8,6),0xd62828,-1.55+b3*0.34,0.36,1.55);}
      var gz=G(g);gz.position.set(1.75,0.12,1.25);
      for(var q=0;q<4;q++)P(gz,cy(0.025,0.025,0.5,5),0x8a5a34,(q%2-0.5)*0.55,0.25,(Math.floor(q/2)-0.5)*0.55);
      K.tajug(gz,0.85,1,0xc2410c,0.5,lod,false);}
    return{g:g,h:1.95,r:2.45};};
  B.bromomalang=function(lod,seed){var g=G();pad(g,2.55,2.3,0xcfc2a8,seed,0.08);
    /* Tengger caldera from Malang: ash Sand Sea, ribbed Batok, smoking Bromo, savanna, Semeru */
    var sand=new THREE.CircleGeometry(2.2,lod===0?56:28);sand.rotateX(-Math.PI/2);
    P(g,sand,0xb8ab94,0,0.11,0.15);
    var rim=new THREE.Mesh(tor(2.2,0.2,6,lod===0?56:28),cm(0x7d9a5c));
    rim.rotation.x=Math.PI/2;rim.position.set(0,0.18,0.15);rim.scale.set(1,0.88,1);g.add(rim);
    volcano(g,0.92,1.0,0.4,0x8f8273,seed+1,lod,-0.95,0.35,0x6c655b);
    volcano(g,1.0,1.2,0.34,0x9b8e7f,seed,lod,0.3,0.05,0x3a3430);
    volcano(g,1.15,2.15,0.13,0x6f9d55,seed+2,lod,0.95,-1.45,0x6f6a62);
    var sav=P(g,cy(0.85,0.95,0.22,lod===0?28:16),0x9ccf5a,-0.55,0.2,1.45);sav.scale.z=0.7;
    if(lod<2){var sm=[];for(var k=0;k<(lod===0?8:4);k++)
        sm.push(mtx(0.3+Math.sin(k*1.2)*0.13,1.45+k*0.24,0.05,0,0.17+k*0.055));
      inst(g,comp(function(n){P(n,ic(1,1),0xf3f1ec,0,0,0);}),sm);
      K.stairs(g,1.05,0.72,0.85,lod===0?12:6,0.2,0.07,0.08,0xe8dcc0);
      for(var j=0;j<(lod===0?5:3);j++){var jeep=G(g);
        jeep.position.set(1.35-j*0.42,0.13,1.55+Math.sin(j*1.4)*0.18);jeep.rotation.y=j*0.7;
        P(jeep,bx(0.26,0.11,0.15),[0x2e7d32,0xc62828,0x1565c0,0xf9a825,0xffffff][j],0,0.08,0);
        P(jeep,bx(0.16,0.08,0.14),0xdddddd,-0.02,0.17,0);}
      var hz=[];for(var h2=0;h2<(lod===0?12:5);h2++)
        hz.push(mtx(-1.7+h2*0.32,0.12,1.95-((h2*7)%3)*0.14,h2,0.1+((h2*13)%10)*0.012));
      inst(g,comp(function(n){P(n,dd(1),0x9b8e7f,0,0.4,0);}),hz);}
    return{g:g,h:2.45,r:2.55};};
  B.bns=function(lod,seed){var g=G();pad(g,2.45,2.1,0x1e2a4a,seed);
    /* BNS: lit ferris wheel over lantern garden, dancing fountain - the night model */
    P(g,bx(4.3,0.07,3.6),0x24365e,0,0.14,0);
    mlWheel(g,-0.85,-0.65,1.22,lod,0xffd76a,[0xff4d6d,0xffc531,0x7dd3fc,0xa78bfa,0xa7f3d0],0.16);
    if(lod<2){var bulbs=[];for(var i=0;i<(lod===0?32:16);i++){var a=i/(lod===0?32:16)*Math.PI*2;
        bulbs.push(mtx(-0.85+Math.cos(a)*1.22,1.63+Math.sin(a)*1.22,-0.5,0,1));}
      inst(g,comp(function(n){P(n,sp(0.05,7,5),0xfff3c4,0,0,0);}),bulbs,
        bulbs.map(function(_,i){return[0xffd76a,0xff8fab,0x7dd3fc][i%3];}));}
    var pool=P(g,cy(0.78,0.84,0.14,lod===0?32:18),0x2f7fe0,1.25,0.22,0.85);pool.scale.z=0.78;
    if(lod<2){for(var f2=0;f2<(lod===0?7:4);f2++){var jet=P(g,co(0.07,0.62,7),0xbfeef2,
        0.85+f2*0.14,0.6,0.85+((f2%3)-1)*0.16);jet.rotation.z=(f2-3)*0.16;}
      var lant=[];for(var l2=0;l2<(lod===0?42:18);l2++)
        lant.push(mtx(-1.9+(l2*0.43)%3.9,0.32+((l2*7)%3)*0.1,-0.15+Math.floor(l2/7)*0.34,l2,0.85+((l2*11)%10)*0.03));
      inst(g,comp(function(n){P(n,cy(0.012,0.012,0.3,4),0x374151,0,-0.12,0);
        P(n,sp(0.085,9,7),0xffffff,0,0.08,0);}),lant,
        lant.map(function(_,i){return[0xffd76a,0xff8fab,0xff8a3c,0xa7f3d0,0x7dd3fc][i%5];}));
      var tower=G(g);tower.position.set(1.8,0.16,-1.25);
      P(tower,cy(0.05,0.09,1.35,8),0xe5e7eb,0,0.68,0);
      var tr=P(tower,new THREE.ConeGeometry(0.24,0.55,4),0xffd76a,0,1.62,0,Math.PI/4);tr.scale.z=0.5;}
    return{g:g,h:3.05,r:2.45};};
  B.selecta=function(lod,seed){var g=G();pad(g,2.45,2.1,0x8fd46a,seed);
    /* Selecta: formal parterre beds, spring pool, colonial pavilion, sky-bike line */
    var cols=[0xff4d6d,0xffc531,0xff8fab,0xffffff];
    for(var j=0;j<4;j++)for(var i=0;i<4;i++){
      P(g,bx(0.72,0.09,0.5),0x6fc85a,-1.55+i*0.85,0.17,-1.25+j*0.62);
      P(g,bx(0.58,0.07,0.36),cols[(i+j)%4],-1.55+i*0.85,0.24,-1.25+j*0.62);}
    if(lod<2){var fl=[];for(var k=0;k<(lod===0?80:32);k++)
        fl.push(mtx(-1.85+(k*0.31)%3.3,0.32,-1.4+Math.floor(k/10)*0.62+((k*7)%10)*0.035,0,0.85));
      inst(g,comp(function(n){P(n,sp(0.05,7,5),0xffffff,0,0,0);}),fl,
        fl.map(function(_,i){return cols[i%4];}));}
    var pool=P(g,cy(0.95,1.0,0.15,lod===0?36:20),0x2bb8d6,1.15,0.2,1.05);pool.scale.z=0.72;
    P(g,cy(1.06,1.1,0.08,lod===0?36:20),0xffffff,1.15,0.14,1.05).scale.z=0.72;
    if(lod<2){P(g,cy(0.07,0.11,0.5,9),0xffffff,1.15,0.45,1.05);
      P(g,sp(0.17,10,8),0xbfeef2,1.15,0.82,1.05);}
    var pav=colonial(g,1.7,0.95,0.8,0xfff7ea,0xb84a2b,lod,true);
    pav.position.set(-1.25,0.12,1.15);
    var cable=P(g,cy(0.018,0.018,3.6,5),0x374151,0.35,2.05,-0.45);cable.rotation.z=Math.PI/2-0.1;
    [-1.35,2.05].forEach(function(x){P(g,cy(0.045,0.06,1.95,7),0x9ca3af,x,1.05,-0.45);});
    if(lod<2)for(var b4=0;b4<3;b4++){var bike=G(g);bike.position.set(-0.7+b4*1.05,1.78-b4*0.1,-0.45);
      P(bike,cy(0.015,0.015,0.3,4),0x374151,0,0.16,0);
      P(bike,bx(0.34,0.2,0.3),[0xff5a3c,0xffc531,0x12b5a5][b4],0,-0.08,0);}
    mlWheel(g,1.8,-1.3,0.58,lod,0xffffff,[0x2fbf71,0xffc531,0xff8fab],0.12);
    return{g:g,h:2.35,r:2.45};};
  B.cobanrondo=function(lod,seed){var g=G();pad(g,2.4,2.15,0x5fae4f,seed);
    /* Coban Rondo: single tall thin 84 m ribbon fall, dark cliff, pine forest, hedge maze */
    var cliff=hill(g,1.85,2.9,1.0,0x6b6a5e,lod===0?30:15,seed,0,-1.05,0.28);
    var fall=new THREE.Mesh(new THREE.PlaneGeometry(0.34,2.75,1,lod===0?12:4),
      new THREE.MeshStandardMaterial({color:0xe9fbff,roughness:0.15,transparent:true,opacity:0.92}));
    fall.position.set(0,1.55,-0.02);g.add(fall);
    if(lod<2){var streaks=[];for(var s3=0;s3<(lod===0?30:12);s3++)
        streaks.push(mtx(((s3*37)%10-5)*0.028,0.35+((s3*53)%100)/100*2.45,0.03,0,0.5+((s3*13)%10)*0.06,0,0,3));
      inst(g,comp(function(n){P(n,bx(0.018,0.2,0.01),0xffffff,0,0,0);}),streaks);}
    K.water(g,0.8,0.55,0x3cc6d9,0.16,seed,lod).position.set(0,0.16,0.55);
    if(lod<2){var mist=[];for(var m3=0;m3<(lod===0?10:5);m3++)
        mist.push(mtx(((m3*29)%10-5)*0.07,0.28+(m3%3)*0.1,0.35+(m3%2)*0.18,0,0.14+(m3%3)*0.05));
      inst(g,comp(function(n){P(n,ic(1,1),0xffffff,0,0,0);}),mist);
      K.rocks(g,lod===0?16:7,1.05,0.7,0x8d8378,seed,lod,0.06,0.17,0.12);}
    var maze=G(g);maze.position.set(-1.35,0.12,1.15);
    [[0,-0.62,1.35,0.14],[0,0.62,1.35,0.14],[-0.62,0,0.14,1.35],[0.62,0.25,0.14,0.75],
     [-0.2,-0.25,0.85,0.12],[0.25,0.18,0.12,0.7],[-0.35,0.32,0.6,0.12]].forEach(function(q){
      P(maze,bx(q[2],0.42,q[3]),0x2f7d3e,q[0],0.21,q[1]);});
    P(maze,cy(0.05,0.07,0.75,7),0x8a5a34,0,0.38,0);
    P(maze,co(0.3,0.4,8),0xc2410c,0,0.95,0);
    K.scatterTrees(g,lod===0?34:16,2.25,1.95,function(x,z){
      return Math.abs(x)<0.95&&z<1.0||Math.hypot(x+1.35,z-1.15)<1.0;},seed,lod,0.85);
    return{g:g,h:3.1,r:2.4};};
  B.cobanrais=function(lod,seed){var g=G();pad(g,2.4,2.15,0x5fae4f,seed);
    /* Coban Rais: shorter wider fall in pine gorge + viewing decks + Hobbit house above */
    hill(g,1.25,2.0,1.05,0x6b7a5e,lod===0?24:12,seed,-1.15,-0.85,0.28);
    hill(g,1.25,2.15,1.05,0x5f7a52,lod===0?24:12,seed+1,1.15,-0.85,0.28);
    var fall=new THREE.Mesh(new THREE.PlaneGeometry(0.85,1.85,1,lod===0?8:3),
      new THREE.MeshStandardMaterial({color:0xe9fbff,roughness:0.15,transparent:true,opacity:0.92}));
    fall.position.set(0,1.12,-0.28);g.add(fall);
    if(lod<2){var streaks=[];for(var s4=0;s4<(lod===0?26:10);s4++)
        streaks.push(mtx(((s4*41)%10-5)*0.075,0.35+((s4*47)%100)/100*1.6,-0.22,0,0.5+((s4*13)%10)*0.06,0,0,2.4));
      inst(g,comp(function(n){P(n,bx(0.02,0.18,0.01),0xffffff,0,0,0);}),streaks);}
    K.water(g,0.95,0.6,0x3cc6d9,0.16,seed,lod).position.set(0,0.16,0.55);
    var deck=G(g);deck.position.set(-1.45,0.95,0.85);
    P(deck,bx(1.25,0.09,0.85),0xa07850,0,0,0);
    [[-0.55,-0.35],[0.55,-0.35],[-0.55,0.35],[0.55,0.35]].forEach(function(q){
      P(deck,cy(0.035,0.045,0.95,6),0x8a5a34,q[0],-0.48,q[1]);});
    P(deck,bx(1.25,0.04,0.04),0x6b4423,0,0.34,0.42);
    if(lod<2)for(var i=0;i<6;i++)P(deck,cy(0.015,0.015,0.34,4),0x6b4423,-0.58+i*0.23,0.18,0.42);
    var hob=G(g);hob.position.set(1.45,0.55,0.95);
    var mound=P(hob,sp(0.72,lod===0?18:12,lod===0?12:8),0x6fc85a,0,0.1,0);mound.scale.y=0.78;
    var door=P(hob,cy(0.3,0.3,0.08,18),0x8a5a34,0,0.28,0.62);door.rotation.x=Math.PI/2;
    var doorIn=P(hob,cy(0.22,0.22,0.09,18),0x5b3a1e,0,0.28,0.63);doorIn.rotation.x=Math.PI/2;
    if(lod<2){[-0.45,0.45].forEach(function(x){var win=P(hob,cy(0.12,0.12,0.06,12),0xffd76a,x,0.42,0.55);win.rotation.x=Math.PI/2;});
      var fl=[];for(var f3=0;f3<(lod===0?24:10);f3++)
        fl.push(mtx(-1.9+(f3*0.37)%3.8,0.3,1.55+((f3*7)%10)*0.035,0,0.9));
      inst(g,comp(function(n){P(n,sp(0.055,7,5),0xffffff,0,0,0);}),fl,
        fl.map(function(_,i){return[0xff4d6d,0xffc531,0xff8fab,0xa78bfa][i%4];}));}
    K.scatterTrees(g,lod===0?30:14,2.25,1.95,function(x,z){
      return Math.abs(x)<1.0&&z<1.0||Math.hypot(x+1.45,z-0.85)<0.95||Math.hypot(x-1.45,z-0.95)<0.95;},seed,lod,0.85);
    return{g:g,h:2.5,r:2.4};};
  B.jodipan=function(lod,seed){var g=G(),r=rng(seed||43);pad(g,2.5,2.15,0xd9d2c3,seed);
    /* Jodipan: rainbow house cascade down Brantas bank, yellow bridge, blue Arema cluster */
    var river=P(g,bx(0.85,0.1,4.1),0x2bb8d6,0.35,0.17,0);river.rotation.y=0.12;
    var cols=[0xff3b30,0xff8a3c,0xffc531,0x2fbf71,0x2f7fe0,0xa78bfa,0xff4d6d,0x12b5a5];
    var houses=[],roofs=[],hc=[],rc=[];
    var n=lod===0?64:lod===1?36:18;
    for(var i=0;i<n;i++){var row=Math.floor(i/(lod===0?8:6)),col=i%(lod===0?8:6);
      var x=-2.0+col*0.26+((row*13)%10)*0.012,z=-1.55+row*0.42;
      var h=0.34+((i*37)%10)*0.045+(2.0+col*0.26)*0.1;
      houses.push(mtx(x,0.14+h/2,z,0,1,0,0,h/0.5));hc.push(cols[i%8]);
      roofs.push(mtx(x,0.16+h,z,Math.PI/4,1));rc.push(cols[(i+3)%8]);}
    inst(g,comp(function(nn){P(nn,bx(0.24,0.5,0.36),0xffffff,0,0,0);}),houses,hc);
    inst(g,comp(function(nn){P(nn,new THREE.ConeGeometry(0.2,0.16,4),0xffffff,0,0.08,0);}),roofs,rc);
    var blue=[],bc=[];var nb=lod===0?30:16;
    for(var j=0;j<nb;j++){var brow=Math.floor(j/5),bcol=j%5;
      var bx2=1.25+bcol*0.27,bz=-1.35+brow*0.45,bh=0.36+((j*29)%10)*0.04;
      blue.push(mtx(bx2,0.14+bh/2,bz,0,1,0,0,bh/0.5));bc.push(j%3?0x2f7fe0:0x60a5fa);}
    inst(g,comp(function(nn){P(nn,bx(0.25,0.5,0.38),0xffffff,0,0,0);}),blue,bc);
    var bridge=G(g);bridge.position.set(0.35,0.52,0.35);bridge.rotation.y=0.12;
    P(bridge,bx(1.7,0.09,0.42),0xffc531,0,0,0);
    [-0.18,0.18].forEach(function(dz){P(bridge,bx(1.7,0.05,0.04),0xf59e0b,0,0.24,dz);
      if(lod<2)for(var p2=0;p2<7;p2++)P(bridge,cy(0.014,0.014,0.24,4),0xf59e0b,-0.78+p2*0.26,0.12,dz);});
    if(lod<2){var umb=[];for(var u2=0;u2<(lod===0?14:7);u2++)
        umb.push(mtx(-1.85+u2*0.14,0.72,-0.9+u2*0.13,0,1));
      inst(g,comp(function(nn){P(nn,co(0.13,0.09,8),0xffffff,0,0,0);}),umb,
        umb.map(function(_,i){return cols[i%8];}));
      K.boat(g,0.35,1.35,0.2,0xff5a3c,lod,0.65);}
    return{g:g,h:1.55,r:2.5};};
  B.balekambang=function(lod,seed){var g=G();seaPatch(g,2.55,2.3,0x1fb2cf,lod,seed);
    /* Balekambang: meru temple on Ismoyo islet, long footbridge, 2 side islets, surf */
    var sand=P(g,ext(shp(blob(26,2.2,0.75,0.12,seed)),0.12,0.04,2),0xf6dc9f,0,0.04,1.55);
    var islet=hill(g,0.95,0.85,0.8,0x6f6455,lod===0?26:14,seed,0,0.15,0.3);
    P(g,ic(0.72,lod===0?2:1),0x3f9e4a,0,0.78,0.15).scale.y=0.32;
    var t=G(g);t.position.set(0,0.82,0.05);
    var y=0,w=0.62;for(var i=0;i<(lod===2?5:9);i++){
      P(t,new THREE.ConeGeometry(w*0.72,0.13,4),0x2f2a26,0,y+0.07,0,Math.PI/4);
      y+=0.14;w*=0.86;}
    P(t,cy(0.02,0.04,0.2,6),GOLD,0,y+0.08,0);
    if(lod<2){var t2=G(g);t2.position.set(0.55,0.72,0.42);var y2=0,w2=0.36;
      for(var j=0;j<5;j++){P(t2,new THREE.ConeGeometry(w2*0.72,0.1,4),0x2f2a26,0,y2+0.05,0,Math.PI/4);y2+=0.11;w2*=0.85;}
      K.gapura(g,0.5,0x9b8f80,lod,true).position.set(-0.55,0.72,0.55);}
    var bridge=G(g);bridge.position.set(0,0.34,1.05);
    P(bridge,bx(0.42,0.09,1.65),0xe8e1d3,0,0,0);
    [-0.2,0.2].forEach(function(dx){P(bridge,bx(0.04,0.04,1.65),0x12b5a5,dx,0.22,0);
      if(lod<2)for(var p3=0;p3<7;p3++)P(bridge,cy(0.015,0.015,0.22,4),0x12b5a5,dx,0.11,-0.75+p3*0.25);});
    [[-1.65,-0.55,0.55],[1.7,-0.75,0.65]].forEach(function(q){
      hill(g,q[2],0.55,q[2]*0.85,0x6f6455,lod===0?18:10,seed+3,q[0],q[1],0.32);
      P(g,ic(q[2]*0.62,lod===0?1:0),0x3f9e4a,q[0],0.5,q[1]).scale.y=0.35;});
    if(lod<2){[1.15,0.55,-0.15].forEach(function(rad,ri){
        var foam=new THREE.Mesh(tor(rad,0.04,4,lod===0?40:20,Math.PI*1.25),cm(0xffffff));
        foam.rotation.x=Math.PI/2;foam.rotation.z=ri*0.7;
        foam.position.set(ri===1?-1.65:ri===2?1.7:0,0.09,ri===0?0.15:ri===1?-0.55:-0.75);g.add(foam);});
      for(var p4=0;p4<5;p4++)K.palm(g,-1.7+p4*0.85,1.75,0.42,lod,0.2+(p4%3)*0.08);}
    return{g:g,h:2.35,r:2.55};};
  B.prigen=function(lod,seed){var g=G();pad(g,2.5,2.15,0x6fc85a,seed);
    /* Prigen safari: giant tusk gate, drive-through loop, animals, Arjuno rainforest */
    hill(g,2.3,1.15,1.0,0x4f9e4a,lod===0?26:13,seed,0,-1.45,0.2);
    var loop=new THREE.Mesh(tor(1.45,0.17,4,lod===0?52:26),cm(0xd9c7a1));
    loop.rotation.x=Math.PI/2;loop.position.set(0.15,0.17,0.45);loop.scale.set(1,0.74,1);g.add(loop);
    [-1,1].forEach(function(k){var tusk=new THREE.Mesh(tor(0.95,0.11,8,lod===0?36:18,Math.PI*0.62),cm(0xfff7ea));
      tusk.position.set(k*0.15,0.25,1.55);tusk.rotation.z=k>0?Math.PI*0.72:Math.PI*0.72-0.62*Math.PI;
      tusk.rotation.y=k>0?0:Math.PI;g.add(tusk);
      P(g,bx(0.34,0.5,0.34),0x8a5a34,k*0.95,0.37,1.55);});
    P(g,bx(1.5,0.24,0.16),0x0a6b3c,0,1.62,1.55);
    mlElephant(g,-0.85,0.15,0.95,0.7,lod);
    mlGiraffe(g,1.15,-0.35,0.95,-0.8,lod);
    if(lod<2){var zebra=G(g);zebra.position.set(0.55,0.12,1.05);zebra.rotation.y=2.4;
      var zb=P(zebra,sp(0.26,12,9),0xffffff,0,0.48,0);zb.scale.set(1.35,0.9,0.7);
      P(zebra,bx(0.34,0.18,0.18),0xffffff,0.48,0.72,0);
      for(var s5=0;s5<4;s5++)P(zebra,bx(0.07,0.34,0.4),0x1f2937,-0.24+s5*0.16,0.52,0);
      [[-0.24,0.12],[-0.24,-0.12],[0.24,0.12],[0.24,-0.12]].forEach(function(q){
        P(zebra,cy(0.04,0.05,0.48,6),0xe5e7eb,q[0],0.24,q[1]);});
      var lion=G(g);lion.position.set(-1.45,0.12,1.0);lion.rotation.y=0.9;
      var lb=P(lion,sp(0.27,12,9),0xe8b84b,0,0.42,0);lb.scale.set(1.35,0.9,0.72);
      P(lion,sp(0.24,12,9),0xb45309,0.44,0.58,0);P(lion,sp(0.16,10,8),0xf2c14e,0.56,0.58,0);
      [[-0.24,0.12],[-0.24,-0.12],[0.24,0.12],[0.24,-0.12]].forEach(function(q){
        P(lion,cy(0.05,0.06,0.42,6),0xd9a441,q[0],0.21,q[1]);});
      var tiger=G(g);tiger.position.set(1.7,0.12,0.85);tiger.rotation.y=-1.8;
      var tb=P(tiger,sp(0.26,12,9),0xffffff,0,0.42,0);tb.scale.set(1.35,0.9,0.72);
      for(var s6=0;s6<4;s6++)P(tiger,bx(0.06,0.32,0.38),0x374151,-0.22+s6*0.15,0.46,0);
      P(tiger,sp(0.17,10,8),0xffffff,0.46,0.56,0);
      [[-0.24,0.12],[-0.24,-0.12],[0.24,0.12],[0.24,-0.12]].forEach(function(q){
        P(tiger,cy(0.045,0.055,0.42,6),0xf3f4f6,q[0],0.21,q[1]);});}
    K.scatterTrees(g,lod===0?36:16,2.35,2.0,function(x,z){
      var d=Math.hypot((x-0.15)/1.45,(z-0.45)/1.07);
      return d>0.72&&d<1.3||Math.abs(z-1.55)<0.45&&Math.abs(x)<1.3;},seed,lod,0.25);
    return{g:g,h:2.2,r:2.5};};
  B.madakaripura=function(lod,seed){var g=G();pad(g,2.4,2.15,0x5fae4f,seed);
    /* Madakaripura: circular gorge, rim water curtain, main fall, mist, exit slot */
    var n=lod===0?18:12;
    for(var i=0;i<n;i++){var a=i/n*Math.PI*2;
      if(Math.abs(Math.sin(a))<0.22&&Math.cos(a)>0.9)continue;
      var front=Math.sin(a)>0.55;
      var h=front?1.05:2.25+((i*37)%10)*0.07;
      var rock=P(g,dd(0.52),i%2?0x5f6a58:0x6b7a5e,Math.cos(a)*1.62,h/2,Math.sin(a)*1.42-0.15);
      rock.scale.set(1.05,h/0.95,0.9);rock.rotation.y=a;}
    var curtain=new THREE.Mesh(new THREE.CylinderGeometry(1.48,1.42,1.95,lod===0?48:24,1,true),
      new THREE.MeshStandardMaterial({color:0xdff4ff,roughness:0.15,transparent:true,opacity:0.34,side:THREE.DoubleSide}));
    curtain.position.set(0,1.22,-0.15);g.add(curtain);
    var fall=new THREE.Mesh(new THREE.PlaneGeometry(0.62,2.35,1,lod===0?10:4),
      new THREE.MeshStandardMaterial({color:0xe9fbff,roughness:0.15,transparent:true,opacity:0.94}));
    fall.position.set(0,1.32,-1.32);g.add(fall);
    K.water(g,1.15,0.95,0x3cc6d9,0.17,seed,lod).position.set(0,0.17,-0.1);
    var stream=P(g,bx(0.5,0.08,1.5),0x3cc6d9,0,0.17,1.35);
    if(lod<2){var streaks=[];for(var s7=0;s7<(lod===0?36:14);s7++){var sa=s7/(lod===0?36:14)*Math.PI*2;
        streaks.push(mtx(Math.cos(sa)*1.44,0.55+((s7*43)%100)/100*1.75,Math.sin(sa)*1.26-0.15,0,0.45,0,0,2.6));}
      inst(g,comp(function(nn){P(nn,bx(0.018,0.2,0.01),0xffffff,0,0,0);}),streaks);
      var mist=[];for(var m4=0;m4<(lod===0?12:6);m4++)
        mist.push(mtx(((m4*31)%10-5)*0.14,0.35+(m4%3)*0.14,-0.55+(m4%4)*0.24,0,0.17+(m4%3)*0.06));
      inst(g,comp(function(nn){P(nn,ic(1,1),0xffffff,0,0,0);}),mist);
      K.rocks(g,lod===0?14:6,1.25,1.0,0x6b7a5e,seed,lod,0.07,0.18,0.14);}
    K.scatterTrees(g,lod===0?20:9,2.3,2.0,function(x,z){
      return Math.hypot(x/1.75,(z+0.15)/1.55)<1.12;},seed,lod,0.5,0.35);
    return{g:g,h:2.9,r:2.4};};
  /* ---------- Bandung-Lembang-Ciwidey popped models (research 2026-12-24) ---------- */
  B.tangkuban=function(lod,seed){var g=G();pad(g,2.55,2.15,0x5fae4f,seed,0.1);
    /* broad upturned-boat ridge, NOT a cone: elongated hull + twin craters */
    var hull=hill(g,2.45,1.05,1.55,0x6f9d55,lod===0?40:20,seed,0,-0.15,0.1);hull.scale.x=1.08;
    hill(g,1.7,0.72,1.15,0x5aa64d,lod===0?28:14,seed+1,-1.15,0.45,0.14);
    /* Kawah Ratu terraced bowl */
    [1.28,1.05,0.82].forEach(function(rr,i){var ring=new THREE.Mesh(tor(rr,0.11,6,lod===0?44:22),cm([0x9c9283,0xb8ab94,0xd6c9a8][i]));
      ring.rotation.x=Math.PI/2;ring.position.set(0.25,0.98-i*0.13,-0.35);ring.scale.set(1.25,0.82,1);g.add(ring);});
    var lake=P(g,cy(0.78,0.78,0.06,lod===0?36:18),0x63d6c9,0.25,0.66,-0.35);lake.scale.set(1.25,1,0.82);
    /* Kawah Upas smaller bowl + sulphur */
    var up=P(g,cy(0.52,0.62,0.22,lod===0?28:14),0x8e8676,-1.35,0.72,0.35);up.scale.z=0.8;
    P(g,cy(0.38,0.38,0.05,20),0xf5d742,-1.35,0.85,0.35).scale.z=0.8;
    if(lod<2){var sm=[];for(var k=0;k<(lod===0?12:5);k++)sm.push(mtx(0.25+Math.sin(k*1.7)*0.35,1.15+k*0.17,-0.35,0,0.13+k*0.035));
      inst(g,comp(function(n){P(n,ic(1,1),0xffffff,0,0,0);}),sm);
      K.rocks(g,lod===0?14:6,1.5,1.0,0xf5d742,seed,lod,0.05,0.13,0.72);
      /* rim road + parking arc + pine skirt */
      var rd=new THREE.Mesh(tor(1.72,0.07,5,lod===0?44:22),cm(0x6b7280));rd.rotation.x=Math.PI/2;
      rd.position.set(0.25,0.88,-0.35);rd.scale.set(1.25,0.82,1);g.add(rd);
      K.scatterTrees(g,lod===0?30:14,2.45,2.0,function(x,z){return Math.hypot(x-0.25,(z+0.35)/0.8)<1.75;},seed+3,lod,0.9,0.1);}
    return{g:g,h:2.2,r:2.55};};
  B.kawahputih=function(lod,seed){var g=G();pad(g,2.5,2.2,0x4f8f46,seed,0.1);
    /* Patuha massif behind, milky turquoise lake in white crater on flank */
    hill(g,2.3,1.35,1.9,0x4f8f46,lod===0?36:18,seed,-0.5,-0.85,0.12);
    hill(g,1.6,0.9,1.4,0x5aa64d,lod===0?28:14,seed+1,1.25,-0.9,0.14);
    [1.55,1.32,1.1].forEach(function(rr,i){var ring=new THREE.Mesh(tor(rr,0.13,6,lod===0?44:22),cm([0xe8e2d2,0xf4efe0,0xffffff][i]));
      ring.rotation.x=Math.PI/2;ring.position.set(0,0.72-i*0.15,0.45);ring.scale.set(1.18,0.85,1);g.add(ring);});
    var lake=P(g,cy(1.02,1.02,0.07,lod===0?40:20),0x9fe8d8,0,0.42,0.45);lake.scale.set(1.18,1,0.85);
    P(g,cy(0.55,0.55,0.075,24),0xc9f6e8,-0.35,0.44,0.3).scale.set(1.2,1,0.8);
    if(lod<2){/* dead white trees at shore + boardwalk + Cantigi skywalk arc */
      for(var t=0;t<(lod===0?9:5);t++){var a=t/(lod===0?9:5)*Math.PI*1.5+0.4,tx=Math.cos(a)*1.55,tz=0.45+Math.sin(a)*1.15;
        P(g,cy(0.025,0.045,0.55,5),0xf7f3e8,tx,0.62,tz).rotation.z=Math.cos(a)*0.25;
        P(g,cy(0.015,0.025,0.34,4),0xefe9dc,tx+0.1,0.88,tz).rotation.z=-0.7;}
      K.stairs(g,1.65,1.45,-0.8,lod===0?9:4,0.24,0.07,0.09,0xd9c9a8);
      var arc=new THREE.Mesh(tor(1.85,0.045,5,lod===0?36:18,Math.PI*0.85),cm(0xb0894f));
      arc.rotation.x=Math.PI/2;arc.rotation.z=0.4;arc.position.set(0,0.95,0.45);arc.scale.set(1.15,0.85,1);g.add(arc);
      K.scatterTrees(g,lod===0?24:11,2.4,2.05,function(x,z){return Math.hypot(x,(z-0.45)/0.85)<1.85;},seed+4,lod,0.75,0.12);}
    return{g:g,h:2.0,r:2.5};};
  B.farmhouse=function(lod,seed){var g=G();pad(g,2.4,2.1,0x8fd46a,seed);
    /* Hobbit mound, round red door */
    var mound=hill(g,1.15,0.85,0.95,0x69b84f,lod===0?28:14,seed,-1.05,0.55,0.08);
    var door=P(g,cy(0.34,0.34,0.09,lod===0?24:12),0xc62828,-1.05,0.42,1.42);door.rotation.x=Math.PI/2;
    var frame=new THREE.Mesh(tor(0.36,0.05,6,24),cm(0xf7f1e1));frame.position.set(-1.05,0.42,1.46);g.add(frame);
    P(g,sp(0.045,8,6),GOLD,-1.05,0.42,1.52);
    [-1.55,-0.55].forEach(function(x){var w=P(g,cy(0.15,0.15,0.07,16),0xfff3c4,x,0.62,1.28);w.rotation.x=Math.PI/2;});
    /* Dutch windmill, red blades */
    var wm=G(g);wm.position.set(1.25,0.1,-0.95);
    P(wm,cy(0.34,0.52,1.55,lod===0?16:10),0xf3e5cf,0,0.78,0);
    P(wm,co(0.48,0.5,10),0x7c4a2d,0,1.8,0);
    var bl=G(wm);bl.position.set(0,1.62,0.42);
    for(var b=0;b<4;b++){var bb=P(bl,bx(0.16,0.95,0.03),0xc62828,0,0,0);
      bb.position.set(Math.sin(b*Math.PI/2+0.5)*0.5,Math.cos(b*Math.PI/2+0.5)*0.5,0);bb.rotation.z=-(b*Math.PI/2+0.5);}
    P(bl,sp(0.11,10,8),0x5b3a1e,0,0,0.05);
    /* half-timbered European cottages + giant milk churn */
    [[0.15,-1.25,0.5],[1.35,0.55,-0.4],[-0.35,0.15,0.2]].forEach(function(q,i){
      var hs=K.house(g,q[0],q[1],0.85,0.7,0.55,0xfff7ea,[0xc2410c,0x8a5a34,0xb84a2b][i],q[2],lod);hs.position.y=0.1;
      if(lod<2){P(g,bx(0.9,0.07,0.05),0x5b3a1e,q[0],0.62,q[1]+0.37);P(g,bx(0.06,0.5,0.05),0x5b3a1e,q[0],0.4,q[1]+0.37);}});
    var churn=G(g);churn.position.set(0.75,0.1,1.35);
    P(churn,cy(0.2,0.27,0.62,14),0xe8eef2,0,0.31,0);P(churn,cy(0.24,0.2,0.14,14),0xb9c6ce,0,0.69,0);
    P(churn,bx(0.3,0.16,0.03),0x2f7fe0,0,0.34,0.26);
    if(lod<2){K.fence(g,[[-2.0,1.75],[2.0,1.75]],0.3,0xffffff,0.32,lod);
      K.scatterTrees(g,lod===0?12:6,2.25,1.95,function(x,z){return Math.hypot(x+1.05,z-0.55)<1.25||Math.hypot(x-1.25,z+0.95)<0.8;},seed+5,lod,0.2,0.1);}
    return{g:g,h:2.3,r:2.4};};
  B.greatasia=function(lod,seed){var g=G(),r=rng(seed||31);pad(g,2.45,2.15,0x7dcc63,seed);
    /* miniature Asia-Africa cluster on terraces */
    hill(g,2.25,0.55,1.95,0x69b84f,lod===0?28:14,seed,0,-0.4,0.1);
    /* Japanese torii + pagoda */
    var tor2=G(g);tor2.position.set(-1.45,0.32,0.75);tor2.rotation.y=0.5;
    [-0.34,0.34].forEach(function(x){P(tor2,cy(0.06,0.07,0.95,8),0xc62828,x,0.48,0);});
    P(tor2,bx(1.15,0.1,0.12),0xc62828,0,1.0,0);P(tor2,bx(0.9,0.08,0.1),0xa51f1f,0,0.74,0);
    var pag=G(g);pag.position.set(-1.35,0.42,-0.85);
    for(var t=0;t<3;t++){P(pag,bx(0.52-t*0.1,0.3,0.52-t*0.1),0xfff3e0,0,0.15+t*0.42,0);
      var pr=P(pag,new THREE.ConeGeometry(0.52-t*0.09,0.24,4),0x374151,0,0.42+t*0.42,0,Math.PI/4);}
    P(pag,cy(0.025,0.04,0.34,6),GOLD,0,1.55,0);
    /* Korean hanok curved roofs */
    [[-0.25,-1.3],[0.55,-1.15]].forEach(function(q,i){var hs=G(g);hs.position.set(q[0],0.42,q[1]);hs.rotation.y=i?0.35:-0.2;
      P(hs,bx(0.72,0.4,0.58),0xf7ead2,0,0.2,0);
      var rf=P(hs,new THREE.ConeGeometry(0.66,0.34,4),0x2b3a4a,0,0.58,0,Math.PI/4);rf.scale.z=0.78;
      [-0.42,0.42].forEach(function(x){P(hs,bx(0.2,0.06,0.62),0x2b3a4a,x,0.5,0).rotation.z=x>0?-0.5:0.5;});});
    /* Thai golden spire + Indian dome */
    var th=G(g);th.position.set(1.45,0.4,-0.75);
    P(th,bx(0.62,0.45,0.62),0xfff7ea,0,0.22,0);
    P(th,co(0.42,0.55,4),0xd9a441,0,0.72,0,Math.PI/4);P(th,co(0.2,0.85,8),0xffc531,0,1.3,0);
    var ind=G(g);ind.position.set(1.35,0.28,0.65);
    P(ind,bx(0.78,0.5,0.7),0xfbe9e7,0,0.25,0);
    var dm=P(ind,sp(0.36,lod===0?20:12,10),0xffffff,0,0.62,0);dm.scale.y=1.2;
    P(ind,cy(0.02,0.035,0.3,6),GOLD,0,1.12,0);
    [-0.5,0.5].forEach(function(x){P(ind,cy(0.07,0.09,0.75,8),0xf3d9cf,x,0.38,0.3);P(ind,sp(0.11,10,7),0xffffff,x,0.82,0.3);});
    /* Moroccan mud walls + gondola line */
    [[-0.55,0.95,0xd9a066],[0.25,1.15,0xc98a52]].forEach(function(q){
      P(g,bx(0.62,0.55,0.55),q[2],q[0],0.4,q[1]);P(g,bx(0.2,0.34,0.04),0x5b3a1e,q[0],0.32,q[1]+0.29);});
    if(lod<2){var cable=P(g,cy(0.018,0.018,3.6,5),0x374151,0,1.72,-0.1);cable.rotation.z=Math.PI/2-0.14;
      [-1.5,1.5].forEach(function(x){P(g,cy(0.045,0.06,1.75,7),0x6b7280,x,0.95,-0.1+x*0.14);});
      [-0.7,0.55].forEach(function(x,i){var cab=G(g);cab.position.set(x,1.28-i*0.1,-0.1+x*0.14);
        P(cab,bx(0.34,0.32,0.3),[0xff5a3c,0x12b5a5][i],0,0,0);P(cab,bx(0.36,0.05,0.32),0xffffff,0,0.19,0);
        P(cab,cy(0.02,0.02,0.3,5),0x374151,0,0.34,0);});
      K.scatterTrees(g,lod===0?16:8,2.3,2.0,function(x,z){return Math.abs(z+0.4)<1.25&&Math.abs(x)<1.7;},seed+6,lod,0.3,0.1);}
    return{g:g,h:2.1,r:2.45};};
  B.orchidforest=function(lod,seed){var g=G(),r=rng(seed||33);pad(g,2.45,2.15,0x3f8f46,seed);
    hill(g,2.35,0.7,2.0,0x4f9e4a,lod===0?30:15,seed,0,-0.3,0.1);
    /* very tall straight Cikole pines */
    var pines=[],np=lod===0?42:lod===1?24:12;
    for(var i=0;i<np;i++){var a=r()*Math.PI*2,d=0.55+Math.sqrt(r())*1.75;
      pines.push([Math.cos(a)*d*1.08,-0.25+Math.sin(a)*d*0.85,0.95+r()*0.65,1,0.18]);}
    K.trees(g,pines,lod);
    /* Wood Bridge: sagging suspension walkway */
    var A=[-1.85,1.45,0.95],B2=[1.85,1.55,-0.75],prev=null;
    var nseg=lod===0?18:10;
    for(var s2=0;s2<=nseg;s2++){var t=s2/nseg,sag=Math.sin(t*Math.PI)*0.42;
      var px=A[0]+(B2[0]-A[0])*t,py=A[1]+(B2[1]-A[1])*t-sag,pz=A[2]+(B2[2]-A[2])*t;
      P(g,bx(0.24,0.045,0.34),0xb0894f,px,py,pz,-Math.atan2(B2[2]-A[2],B2[0]-A[0]));
      if(lod<2&&s2%2===0){P(g,sp(0.045,6,5),0xffd76a,px,py+0.24,pz-0.17);P(g,sp(0.045,6,5),0xffd76a,px,py+0.24,pz+0.17);}}
    [-0.18,0.18].forEach(function(off){var pts=[];for(var s3=0;s3<=nseg;s3++){var t2=s3/nseg;
        pts.push(new THREE.Vector3(A[0]+(B2[0]-A[0])*t2,A[1]+(B2[1]-A[1])*t2-Math.sin(t2*Math.PI)*0.42+0.28,
          A[2]+(B2[2]-A[2])*t2+off));}
      var tube=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),lod===0?36:18,0.022,5),cm(0x8a5a34));g.add(tube);});
    /* orchid-petal entrance arch + glass Orchid House */
    var arch=new THREE.Mesh(tor(0.62,0.09,6,lod===0?28:16,Math.PI),cm(0xd6336c));
    arch.position.set(-1.55,0.35,1.55);arch.rotation.y=0.6;g.add(arch);
    [-2.05,-1.05].forEach(function(x){P(g,cy(0.06,0.08,0.5,7),0x8a5a34,x,0.35,1.55+(x+1.55)*0.6);});
    var gh=G(g);gh.position.set(1.35,0.35,1.15);gh.rotation.y=-0.4;
    P(gh,bx(1.05,0.5,0.8),0xbfe9ff,0,0.25,0);
    var grf=P(gh,new THREE.ConeGeometry(0.82,0.5,4),0x7fd8f7,0,0.75,0,Math.PI/4);grf.scale.z=0.75;
    if(lod<2){var ms=[],cc=[];for(var f=0;f<(lod===0?36:16);f++){var fa=r()*Math.PI*2,fd=0.4+r()*1.8;
        ms.push(mtx(Math.cos(fa)*fd*1.05,0.34,-0.2+Math.sin(fa)*fd*0.8,0,0.8+r()*0.5));
        cc.push([0xff4d9d,0xffffff,0xa78bfa,0xffc531][f%4]);}
      inst(g,comp(function(n){P(n,sp(0.07,6,5),0xffffff,0,0,0);P(n,cy(0.012,0.012,0.16,4),0x2f8f3e,0,-0.1,0);}),ms,cc);}
    return{g:g,h:2.4,r:2.45};};
  B.floatingmarket=function(lod,seed){var g=G();pad(g,2.5,2.15,0x7dcc63,seed);
    /* Situ Umar lake + food boats bow-in along boardwalk */
    K.water(g,1.75,1.35,0x2aa8b8,0.17,seed,lod).position.set(-0.35,0.17,0.35);
    P(g,bx(3.5,0.09,0.42),0xb0894f,-0.35,0.22,-1.05);
    var cols=[0xff5a3c,0xffc531,0x2f7fe0,0x12b76a,0xff4d9d,0xff8a3c,0x7c5cd6];
    var nb=lod===0?7:lod===1?5:3;
    for(var i=0;i<nb;i++){var bx2=-1.75+i*(2.8/Math.max(1,nb-1)),boat=G(g);
      boat.position.set(bx2,0.2,-0.55);boat.rotation.y=Math.PI/2+(i%2?0.08:-0.08);
      P(boat,bx(0.78,0.13,0.3),0x8a5a34,0,0.05,0);
      P(boat,co(0.16,0.3,6),0x8a5a34,0.5,0.05,0,0,0,-Math.PI/2).scale.z=0.9;
      [-0.18,0.18].forEach(function(x){P(boat,cy(0.02,0.02,0.34,5),0x6b4423,x,0.26,0.11);P(boat,cy(0.02,0.02,0.34,5),0x6b4423,x,0.26,-0.11);});
      var can=P(boat,new THREE.ConeGeometry(0.34,0.22,4),cols[i%7],0,0.52,0,Math.PI/4);can.scale.set(1.25,1,0.72);
      if(lod<2)P(boat,bx(0.4,0.12,0.2),0xfff3c4,0,0.2,0);}
    /* Kota Mini European buildings behind */
    [[1.55,-1.25,0xff8fab],[1.95,-0.45,0x7fd8f7],[1.45,0.45,0xffd76a],[1.95,1.2,0xa78bfa]].forEach(function(q,i){
      var hs=K.house(g,q[0],q[1],0.62,0.55,0.62+i*0.09,0xfff7ea,q[2],i*0.5-0.6,lod);hs.position.y=0.1;});
    if(lod<2){/* rainbow slide + lamps + swan boat */
      var sl=P(g,bx(1.15,0.07,0.34),0xff4d6d,-1.65,0.62,1.35);sl.rotation.z=0.62;
      P(g,cy(0.05,0.07,1.05,7),0xffffff,-2.05,0.6,1.35);
      for(var l=0;l<(lod===0?7:4);l++)K.lamp(g,-1.95+l*0.55,-1.32,0.42);
      K.boat(g,0.55,1.05,0.7,0xffffff,lod,0.85).position.y=0.2;
      K.scatterTrees(g,lod===0?12:6,2.35,2.0,function(x,z){return Math.hypot(x+0.35,(z-0.35)/0.78)<1.9||x>1.0;},seed+7,lod,0.15,0.1);}
    return{g:g,h:1.7,r:2.5};};
  B.dusunbambu=function(lod,seed){var g=G();pad(g,2.5,2.15,0x6fbf5c,seed);
    hill(g,2.2,0.65,1.85,0x5aa64d,lod===0?28:14,seed,-0.6,-1.05,0.12);
    /* Purbasari lake + thatched saung on stilts */
    K.water(g,1.45,1.05,0x17b6a8,0.17,seed,lod).position.set(0.45,0.17,0.65);
    var ns=lod===0?6:4;
    for(var i=0;i<ns;i++){var a=i/ns*Math.PI*1.65+2.6,sx=0.45+Math.cos(a)*1.45,sz=0.65+Math.sin(a)*1.02;
      var sa=G(g);sa.position.set(sx,0.16,sz);sa.rotation.y=-a;
      [-0.2,0.2].forEach(function(x){[-0.16,0.16].forEach(function(z){P(sa,cy(0.03,0.035,0.42,6),0x8a5a34,x,0.1,z);});});
      P(sa,bx(0.56,0.07,0.46),0xb0894f,0,0.34,0);
      var rf=P(sa,new THREE.ConeGeometry(0.5,0.34,4),0xa97a3f,0,0.62,0,Math.PI/4);rf.scale.z=0.82;}
    /* Lutung Kasarung bird-nest cocoons on bamboo poles */
    [[-1.55,-0.35],[-0.75,-1.15],[1.75,-0.95]].forEach(function(q,i){
      P(g,cy(0.05,0.07,1.25,7),0xc9a86a,q[0],0.72,q[1]);
      var nest=P(g,sp(0.42,lod===0?18:10,12),0xb0894f,q[0],1.55,q[1]);nest.scale.set(1,1.18,1);
      for(var w2=0;w2<(lod===0?5:3);w2++){var ring=new THREE.Mesh(tor(0.42-w2*0.045,0.028,5,20),cm(0x8a5a34));
        ring.rotation.x=Math.PI/2;ring.position.set(q[0],1.28+w2*0.16,q[1]);g.add(ring);}
      P(g,cy(0.17,0.17,0.06,14),0x3a2a18,q[0],1.58,q[1]+0.38).rotation.x=Math.PI/2;});
    /* bamboo arch gate */
    var arch=new THREE.Mesh(tor(0.68,0.07,6,lod===0?28:16,Math.PI),cm(0xc9a86a));
    arch.position.set(-1.7,0.3,1.5);arch.rotation.y=0.7;g.add(arch);
    if(lod<2){K.boat(g,0.45,0.65,0.4,0xff8a3c,lod,0.8).position.y=0.2;
      K.scatterTrees(g,lod===0?26:12,2.4,2.05,function(x,z){return Math.hypot(x-0.45,(z-0.65)/0.75)<1.65;},seed+8,lod,0.55,0.1);}
    return{g:g,h:2.2,r:2.5};};
  B.saungangklung=function(lod,seed){var g=G();pad(g,2.4,2.1,0x7dcc63,seed);
    /* open bamboo pavilion, steep thatch roof */
    P(g,bx(3.1,0.14,2.2),0xd9c9a8,0,0.18,-0.35);
    var nx=lod===0?6:4;
    for(var i=0;i<nx;i++)for(var j=0;j<2;j++)
      P(g,cy(0.055,0.065,1.15,7),0xc9a86a,-1.35+i*(2.7/(nx-1)),0.82,-1.25+j*1.8);
    var roof=P(g,new THREE.ConeGeometry(2.05,1.05,4),0xa97a3f,0,1.95,-0.35,Math.PI/4);roof.scale.set(1.18,1,0.82);
    var roof2=P(g,new THREE.ConeGeometry(1.15,0.7,4),0x8a6234,0,2.55,-0.35,Math.PI/4);roof2.scale.set(1.15,1,0.8);
    /* tiered audience + performers */
    for(var t=0;t<3;t++)P(g,bx(2.5-t*0.3,0.16,0.4),0xb0894f,0,0.32+t*0.17,0.95+t*0.34);
    if(lod<2)for(var p2=0;p2<(lod===0?10:5);p2++){
      var px=-1.05+(p2%5)*0.52,pz=-0.75+Math.floor(p2/5)*0.55;
      P(g,cy(0.09,0.11,0.34,7),[0xff5a3c,0xffc531,0x12b5a5,0x2f7fe0][p2%4],px,0.42,pz);
      P(g,sp(0.085,8,6),0xf2c49b,px,0.68,pz);}
    /* oversized angklung foreground symbol */
    var ang=G(g);ang.position.set(1.72,0.12,1.25);ang.rotation.y=-0.55;
    [-0.42,0.42].forEach(function(x){P(ang,bx(0.07,1.5,0.07),0x8a5a34,x,0.75,0);});
    P(ang,bx(1.0,0.08,0.08),0x8a5a34,0,1.48,0);P(ang,bx(1.0,0.08,0.08),0x8a5a34,0,0.28,0);
    var tubes=lod===0?7:5;
    for(var u=0;u<tubes;u++){var th=0.55+Math.abs(u-(tubes-1)/2)*-0.07+0.35;
      P(ang,cy(0.055,0.055,th,8),u%2?0xd9b878:0xc9a86a,-0.36+u*(0.72/(tubes-1)),0.32+th/2,0);
      P(ang,cy(0.045,0.045,th*0.72,8),0xe6cc96,-0.36+u*(0.72/(tubes-1)),0.32+th*0.36,0.13);}
    if(lod<2){/* bamboo grove */
      var ms=[];for(var b2=0;b2<(lod===0?26:12);b2++){var a=b2*2.4;
        ms.push(mtx(-2.0+Math.cos(a)*0.35+(b2%3)*0.22,0.1,-1.6+Math.sin(a)*0.5,0,0.9+(b2%4)*0.16));}
      inst(g,comp(function(n){P(n,cy(0.035,0.045,1.7,6),0x69b84f,0,0.85,0);
        P(n,co(0.16,0.55,6),0x4f9e4a,0,1.85,0);}),ms);}
    return{g:g,h:2.9,r:2.4};};
  B.transstudio=function(lod,seed){var g=G();pad(g,2.5,2.15,0xd9d2c3,seed);
    /* huge indoor theme-park mall box */
    P(g,bx(3.9,1.25,2.7),0xe8dcc4,0,0.74,-0.25);
    P(g,bx(4.05,0.18,2.85),0xc9b896,0,1.45,-0.25);
    P(g,bx(3.2,0.5,0.1),0x2b3a4a,0,1.02,1.12);
    if(lod<2){var ms=[];for(var i=0;i<(lod===0?14:7);i++)ms.push(mtx(-1.65+i*(3.3/Math.max(1,(lod===0?13:6))),0.62,1.12,0,1));
      inst(g,comp(function(n){P(n,bx(0.16,0.3,0.04),0x9fd9f2,0,0,0);}),ms);
      P(g,bx(1.7,0.34,0.08),0xc62828,0,1.68,1.05);
      for(var s2=0;s2<7;s2++)P(g,bx(0.13,0.2,0.03),0xffffff,-0.66+s2*0.22,1.68,1.1);}
    /* red racing coaster bursting out: loop + hills on roof */
    var loop=new THREE.Mesh(tor(0.72,0.055,6,lod===0?44:24),cm(0xd62828));
    loop.position.set(-1.15,2.15,-0.55);loop.rotation.y=0.35;g.add(loop);
    var loop2=new THREE.Mesh(tor(0.72,0.03,5,lod===0?44:24),cm(0xffffff));
    loop2.position.set(-1.15,2.15,-0.42);loop2.rotation.y=0.35;g.add(loop2);
    var pts=[[-1.15,1.45,-0.55],[-0.15,2.5,-0.9],[0.85,1.7,-0.6],[1.65,2.35,-0.15],[1.95,1.5,0.55],[0.9,1.75,0.8],[-0.15,1.5,0.65]];
    for(var s3=0;s3<pts.length-1;s3++){var A=pts[s3],B2=pts[s3+1];
      var len=Math.hypot(B2[0]-A[0],B2[1]-A[1],B2[2]-A[2]);
      var seg=P(g,cy(0.05,0.05,len,6),0xd62828,(A[0]+B2[0])/2,(A[1]+B2[1])/2,(A[2]+B2[2])/2);
      seg.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),
        new THREE.Vector3(B2[0]-A[0],B2[1]-A[1],B2[2]-A[2]).normalize());
      P(g,cy(0.035,0.045,A[1]-1.35,5),0x9ca3af,A[0],1.35+(A[1]-1.35)/2,A[2]);}
    P(g,bx(0.42,0.16,0.24),0xffc531,0.85,1.86,-0.6,0.5);
    if(lod<2){[-1.7,1.7].forEach(function(x){K.tree(g,x,1.55,0.65,null,null).position.y=0.1;});
      for(var c=0;c<3;c++){var car=G(g);car.position.set(-1.2+c*1.15,0.12,1.62);
        P(car,bx(0.42,0.13,0.2),[0x1565c0,0xc62828,0xffffff][c],0,0.08,0);
        P(car,bx(0.24,0.11,0.18),0xcfd8dc,-0.02,0.19,0);}}
    return{g:g,h:3.0,r:2.5};};
  B.pangalengan=function(lod,seed){var g=G(),r=rng(seed||37);pad(g,2.5,2.2,0x69b84f,seed);
    /* tea contour hills + Situ Cileunca reservoir + dam */
    hill(g,2.35,0.95,2.0,0x5aa64d,lod===0?32:16,seed,-0.7,-0.9,0.1);
    [1.85,1.45,1.05].forEach(function(rr,i){var ring=new THREE.Mesh(tor(rr,0.045,5,lod===0?40:20),cm(0x8ccf52));
      ring.rotation.x=Math.PI/2;ring.position.set(-0.7,0.42+i*0.22,-0.9);ring.scale.set(1.15,0.9,1);g.add(ring);});
    K.water(g,1.5,1.02,0x1d7fb8,0.18,seed,lod).position.set(0.55,0.18,0.85);
    P(g,bx(2.5,0.3,0.24),0x9aa0a3,0.55,0.3,1.82);
    /* Nimo U-shaped glass sky bridge over tea slope */
    var bridge=new THREE.Mesh(tor(0.85,0.07,6,lod===0?36:18,Math.PI),cm(0xbfe9ff));
    bridge.rotation.x=Math.PI/2;bridge.rotation.z=Math.PI;bridge.position.set(-1.35,1.18,0.75);g.add(bridge);
    [-2.18,-0.52].forEach(function(x){P(g,cy(0.05,0.07,1.05,7),0xffffff,x,0.62,0.75);});
    /* white Santorini blocks + dairy cows */
    [[1.75,-1.25],[1.25,-1.55],[1.95,-0.55]].forEach(function(q,i){
      var hs=K.house(g,q[0],q[1],0.6,0.52,0.5,0xffffff,0x2f7fe0,i*0.6,lod);hs.position.y=0.12;});
    if(lod<2){for(var c=0;c<(lod===0?6:3);c++){var cow=G(g);
        cow.position.set(-1.85+(c%3)*0.62,0.16,1.55+Math.floor(c/3)*0.45);cow.rotation.y=c*1.1;
        P(cow,bx(0.42,0.24,0.22),0xffffff,0,0.3,0);
        P(cow,bx(0.16,0.12,0.05),0x374151,0.08,0.36,0.12);
        P(cow,bx(0.18,0.18,0.18),0xf7f1e1,0.3,0.36,0);
        [-0.14,0.14].forEach(function(x){[-0.07,0.07].forEach(function(z){P(cow,cy(0.025,0.03,0.22,5),0xe8e1d3,x,0.1,z);});});}
      K.boat(g,0.55,0.85,0.5,0xff5a3c,lod,0.85).position.y=0.2;
      K.scatterTrees(g,lod===0?18:9,2.4,2.1,function(x,z){return Math.hypot(x-0.55,(z-0.85)/0.7)<1.65||Math.hypot(x+0.7,z+0.9)<1.5;},seed+9,lod,0.6,0.1);}
    return{g:g,h:1.9,r:2.5};};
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
  /* ---------- Dieng city system (research 2026-12-24) ---------- */
  B.telagawarna=function(lod,seed){var g=G(),r=rng(seed||31);pad(g,2.5,2.2,0x4f8f46,seed);
    /* forested crater bowl behind twin lakes: Warna milky turquoise, Pengilon dark mirror */
    hill(g,2.3,1.15,1.15,0x3f7d3a,lod===0?32:16,seed,0,-1.35,0.16);
    hill(g,1.15,0.8,1.5,0x4f8f46,lod===0?24:12,seed+2,-1.85,-0.2,0.18);
    hill(g,1.05,0.7,1.4,0x558f42,lod===0?24:12,seed+3,1.9,-0.25,0.18);
    /* Warna: concentric colour bands turquoise -> green -> milky */
    [[1.32,1.02,0x8fd14f,0.15],[1.18,0.9,0x37b8a5,0.175],[0.88,0.64,0x2fb5a8,0.2],[0.52,0.36,0xd8e6c8,0.225]].forEach(function(L){
      K.water(g,L[0],L[1],L[2],L[3],seed+5,lod).position.set(-0.55,L[3],0.35);});
    /* Pengilon: smaller, dark, glossy, split by a low lava sill */
    K.water(g,0.78,0.6,0x1e4d4a,0.19,seed+8,lod).position.set(1.25,0.19,0.75);
    K.water(g,0.5,0.36,0x2a6b62,0.215,seed+9,lod).position.set(1.25,0.215,0.75);
    var sill=hill(g,0.34,0.3,1.15,0x6b7a52,lod===0?20:10,seed+11,0.62,0.45,0.3);
    /* shore boardwalk arc + round viewing deck */
    var bw=[],n=lod===0?18:10;for(var i=0;i<n;i++){var a=Math.PI*(0.08+0.84*i/(n-1));
      bw.push(mtx(-0.55+Math.cos(a)*1.5,0.24,0.35+Math.sin(a)*1.18,-a+Math.PI/2,1));}
    inst(g,comp(function(n2){P(n2,bx(0.42,0.05,0.3),0x8a6844,0,0,0);P(n2,cy(0.02,0.02,0.22,4),0x6b4423,0.16,-0.1,0.1);P(n2,cy(0.02,0.02,0.22,4),0x6b4423,-0.16,-0.1,0.1);}),bw);
    var dk=G(g);dk.position.set(-0.55,0.3,1.72);P(dk,cy(0.42,0.46,0.07,lod===0?20:10),0xa07850,0,0,0);
    if(lod<2){var mist=[];for(var k=0;k<(lod===0?8:4);k++)mist.push(mtx(-1.4+r()*2.8,0.42+r()*0.3,-0.2+r()*1.1,0,0.16+r()*0.14,0,0,0.55));
      inst(g,comp(function(n3){P(n3,ic(1,1),0xffffff,0,0,0);}),mist);
      K.scatterTrees(g,lod===0?30:13,2.45,2.15,function(x,z){
        return Math.pow((x+0.55)/1.55,2)+Math.pow((z-0.35)/1.25,2)<1||Math.pow((x-1.25)/0.95,2)+Math.pow((z-0.75)/0.8,2)<1;},seed+13,lod,0.65,0.14);}
    return{g:g,h:1.5,r:2.5};};
  B.ratapan=function(lod,seed){var g=G(),r=rng(seed||32);pad(g,2.4,2.1,0x66b552,seed);
    /* twin andesite boulders on a hill above the twin lakes */
    hill(g,2.15,1.25,1.85,0x5aa64d,lod===0?32:16,seed,0,-0.3,0.14);
    [[-0.55,-0.55,0.78,0.4],[0.5,-0.7,0.92,-0.3]].forEach(function(B2,i){
      var rock=P(g,dd(B2[2]),i?0x5c5c60:0x4a4a4f,B2[0],1.28,B2[1]);rock.rotation.set(B2[3],i*1.3,B2[3]*0.6);rock.scale.y=1.25;
      var cap=P(g,ic(B2[2]*0.55,1),0x6b8f4e,B2[0]+0.12,1.28+B2[2]*0.95,B2[1]-0.08);cap.scale.y=0.4;});
    /* wooden deck wedged between the boulders + railing + stairs */
    var dk=G(g);dk.position.set(0,1.32,0.05);P(dk,bx(1.25,0.07,0.85),0x8a6844,0,0,0);
    var np=lod===0?9:5;for(var i=0;i<np;i++){var px=-0.58+i*(1.16/(np-1));
      P(dk,cy(0.015,0.015,0.26,4),0x6b4423,px,0.16,0.4);}
    P(dk,bx(1.25,0.035,0.035),0x6b4423,0,0.3,0.4);
    K.stairs(g,-0.95,1.55,0.55,lod===0?9:5,0.34,0.11,0.13,0xb9afa0);
    /* the postcard below: mini twin lakes, turquoise + dark mirror */
    K.water(g,0.72,0.48,0x37b8a5,0.17,seed+4,lod).position.set(-0.85,0.17,1.62);
    K.water(g,0.52,0.38,0x1e4d4a,0.17,seed+6,lod).position.set(0.75,0.17,1.7);
    if(lod<2){K.rocks(g,lod===0?14:6,2.0,1.7,0x5c5c60,seed+8,lod,0.07,0.2,0.25);
      K.scatterTrees(g,lod===0?20:9,2.3,2.0,function(x,z){return Math.hypot(x,z+0.3)<1.25||z>1.25;},seed+10,lod,0.6,0.14);
      var gz=G(g);gz.position.set(1.55,0.12,0.75);P(gz,bx(0.55,0.34,0.45),0xfff3e0,0,0.17,0);
      P(gz,new THREE.ConeGeometry(0.48,0.3,4),0xc2410c,0,0.49,0,Math.PI/4);}
    return{g:g,h:2.5,r:2.4};};
  B.candiarjuna=function(lod,seed){var g=G(),r=rng(seed||33);pad(g,2.5,2.25,0x6e9a4c,seed);
    /* five small dark andesite temples on a flat lawn court: 4 in a N-S row + Semar hall */
    P(g,bx(3.5,0.07,3.3),0xcfc6b4,0,0.15,0);P(g,bx(3.7,0.05,3.5),0x7fa653,0,0.11,0);
    function temple(x,z,s,ry,long){var t=G(g);t.position.set(x,0.18,z);t.rotation.y=ry;t.scale.setScalar(s);
      P(t,bx(0.95,0.14,long?1.5:0.95),0x5a5a60,0,0.07,0);
      P(t,bx(0.82,0.12,long?1.34:0.82),0x66666c,0,0.2,0);
      P(t,bx(0.62,0.52,long?1.1:0.62),0x73737a,0,0.52,0);
      /* porch + dark doorway under a kala arch, front stairs */
      P(t,bx(0.4,0.44,0.3),0x66666c,0,0.48,(long?0.55:0.31)+0.13);
      P(t,bx(0.2,0.34,0.04),0x17171a,0,0.43,(long?0.55:0.31)+0.29);
      var arch=P(t,tor(0.17,0.045,5,lod===0?16:8,Math.PI),0x6b6b70,0,0.62,(long?0.55:0.31)+0.29);
      for(var st=0;st<3;st++)P(t,bx(0.34,0.07,0.14),0x3f3f44,0,0.1-st*0.02,(long?0.55:0.31)+0.36+st*0.13);
      if(lod<2){[-1,1].forEach(function(sd){P(t,bx(0.04,0.26,0.18),0x2e2e33,sd*0.32,0.55,0);
        P(t,bx(0.05,0.05,0.24),0x6b6b70,sd*0.32,0.72,0);});}
      /* stepped-tier roof with miniature corner shrines */
      var y=0.78,w=0.78;for(var tier=0;tier<3;tier++){
        P(t,bx(w,0.13,w*(long?1.5:1)),tier%2?0x73737a:0x5f5f66,0,y+0.065,0);
        if(lod<2)[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(cn){
          P(t,new THREE.ConeGeometry(0.075,0.17,4),0x3f3f44,cn[0]*w*0.42,y+0.2,cn[1]*w*0.42*(long?1.5:1),Math.PI/4);});
        y+=0.15;w*=0.72;}
      P(t,new THREE.ConeGeometry(0.17,0.3,4),0x3f3f44,0,y+0.13,0,Math.PI/4);
      P(t,sp(0.055,8,6),0x6b8f4e,0,y+0.3,0);return t;}
    /* row faces west in reality; turned SW so doors read from the south camera */
    temple(-0.95,-1.18,1.12,-0.55);temple(-0.95,-0.4,0.92,-0.55);
    temple(-0.95,0.38,0.98,-0.55);temple(-0.95,1.16,0.86,-0.55);
    temple(0.95,-1.05,0.95,Math.PI-0.55,true); /* Semar, long low hall facing Arjuna */
    if(lod<2){K.fence(g,[[-1.85,-1.7],[1.85,-1.7],[1.85,1.7],[-1.85,1.7],[-1.85,-1.7]],0.3,0x8a6844,0.42,lod);
      for(var pf=0;pf<(lod===0?8:4);pf++)P(g,bx(0.62,0.06,0.3),pf%2?0x5e8c3f:0x9dbe7a,-2.05,0.16,-1.4+pf*0.4);
      K.scatterTrees(g,lod===0?12:6,2.45,2.2,function(x,z){return Math.abs(x)<2.0&&Math.abs(z)<1.85;},seed+6,lod,0.5,0.12);}
    return{g:g,h:2.0,r:2.5};};
  B.sikidang=function(lod,seed){var g=G(),r=rng(seed||34);pad(g,2.5,2.25,0x7cc96a,seed);
    /* flat pale geothermal field in a green basin: mud pots, sulphur, boardwalk */
    hill(g,2.3,0.85,1.0,0x5aa64d,lod===0?28:14,seed,0,-1.7,0.16);
    var field=P(g,cy(2.05,2.2,0.16,lod===0?40:20),0xd9d4c7,0,0.16,0.15);field.scale.z=0.88;
    /* main bubbling mud pool + smaller pots */
    K.water(g,0.85,0.68,0x8e8b82,0.27,seed+3,lod).position.set(-0.35,0.27,0.1);
    var bub=[],nb=lod===0?26:12;for(var i=0;i<nb;i++){var a=r()*Math.PI*2,d=Math.sqrt(r())*0.62;
      bub.push(mtx(-0.35+Math.cos(a)*d,0.3+r()*0.05,0.1+Math.sin(a)*d*0.8,0,0.05+r()*0.09,0,0,0.6));}
    inst(g,comp(function(n){P(n,sp(1,lod===0?8:5,lod===0?6:4),0xa8a49a,0,0,0);}),bub);
    [[0.95,-0.55,0.34],[1.25,0.55,0.28],[-1.35,0.85,0.3],[0.35,1.05,0.24],[-1.15,-0.75,0.26],[0.75,-1.05,0.2]].forEach(function(q,qi){
      K.water(g,q[2],q[2]*0.8,qi%2?0x9a978c:0x8e8b82,0.26,seed+qi,lod).position.set(q[0],0.26,q[1]);});
    /* yellow-orange sulphur crust patches */
    var su=[],ns=lod===0?34:16;for(var k=0;k<ns;k++){var a2=r()*Math.PI*2,d2=0.5+Math.sqrt(r())*1.35;
      su.push(mtx(Math.cos(a2)*d2,0.26,0.15+Math.sin(a2)*d2*0.85,r()*3,0.1+r()*0.16,0,0,0.35));}
    inst(g,comp(function(n2){P(n2,ic(1,0),0xe8c832,0,0,0);}),su,
      su.map(function(_,i2){return[0xe8c832,0xd98e2b,0xf5d742][i2%3];}));
    /* raised wooden boardwalk loop with rails */
    var bw=[],posts=[],seg=lod===0?26:14;
    for(var s2=0;s2<seg;s2++){var a3=s2/seg*Math.PI*2,bx3=Math.cos(a3)*1.55,bz3=0.15+Math.sin(a3)*1.32;
      bw.push(mtx(bx3,0.42,bz3,-a3+Math.PI/2,1));
      if(s2%2===0)posts.push(mtx(Math.cos(a3)*1.72,0.55,0.15+Math.sin(a3)*1.47,0,1));}
    inst(g,comp(function(n3){P(n3,bx(0.44,0.05,0.34),0x8a6844,0,0,0);
      P(n3,cy(0.02,0.02,0.3,4),0x6b4423,0.16,-0.16,0.12);P(n3,cy(0.02,0.02,0.3,4),0x6b4423,-0.16,-0.16,0.12);}),bw);
    if(lod<2)inst(g,comp(function(n4){P(n4,cy(0.016,0.016,0.3,4),0x6b4423,0,0,0);}),posts);
    /* steam plumes */
    var stm=[],nt=lod===0?20:9;for(var t=0;t<nt;t++){var src=[[-0.35,0.1],[0.95,-0.55],[-1.35,0.85]][t%3];
      stm.push(mtx(src[0]+(r()-0.5)*0.3,0.55+Math.floor(t/3)*0.22,src[1]+(r()-0.5)*0.25,0,0.13+Math.floor(t/3)*0.045,0,0,0.8));}
    inst(g,comp(function(n5){P(n5,ic(1,1),0xffffff,0,0,0);}),stm);
    if(lod<2)K.scatterTrees(g,lod===0?16:7,2.45,2.2,function(x,z){return Math.pow(x/2.15,2)+Math.pow((z-0.15)/1.9,2)<1;},seed+9,lod,0.55,0.12);
    return{g:g,h:1.7,r:2.5};};
  B.menjer=function(lod,seed){var g=G(),r=rng(seed||35);pad(g,2.55,2.25,0x69b84f,seed);
    /* big calm foothill lake (biggest water here), Pakuwaja hill behind */
    hill(g,2.35,1.3,1.15,0x4f8f46,lod===0?32:16,seed,0.3,-1.75,0.14);
    K.water(g,1.95,1.42,0x2e6b5e,0.17,seed+3,lod).position.set(0,0.17,0.35);
    K.water(g,1.6,1.12,0x357a68,0.195,seed+4,lod).position.set(0,0.195,0.35);
    /* pier + floating food stalls + fish-cage grid */
    P(g,bx(0.3,0.06,1.15),0xa07850,-1.15,0.26,1.45);
    [[0.85,1.05],[-0.55,-0.35],[1.25,-0.15]].forEach(function(q,i){
      var st=G(g);st.position.set(q[0],0.2,q[1]);P(st,bx(0.62,0.07,0.5),0xc8a96a,0,0,0);
      P(st,bx(0.46,0.3,0.38),[0xfff3e0,0xffe0b2,0xb3e5fc][i],0,0.19,0);
      P(st,new THREE.ConeGeometry(0.42,0.26,4),[0xc2410c,0x0e7c8c,0xff8a3c][i],0,0.47,0,Math.PI/4);});
    var cg=[],nc=lod===0?4:2;for(var i=0;i<nc;i++)for(var j=0;j<3;j++)
      cg.push(mtx(-1.25+i*0.42,0.23,-0.75+j*0.42,0,1));
    inst(g,comp(function(n){P(n,bx(0.36,0.03,0.05),0xc8a96a,0,0,0.16);P(n,bx(0.36,0.03,0.05),0xc8a96a,0,0,-0.16);
      P(n,bx(0.05,0.03,0.36),0xc8a96a,0.16,0,0);P(n,bx(0.05,0.03,0.36),0xc8a96a,-0.16,0,0);}),cg);
    /* bamboo getek boats with canopies */
    [[-0.4,0.75,0.5],[0.55,0.25,-0.7],[-1.0,0.1,1.2]].forEach(function(q,i){
      if(lod===2&&i>0)return;var bt=G(g);bt.position.set(q[0],0.22,q[1]);bt.rotation.y=q[2];
      P(bt,bx(0.72,0.06,0.34),0xc8a96a,0,0,0);
      [-0.3,0.3].forEach(function(px){P(bt,cy(0.015,0.015,0.3,4),0x8a5a34,px,0.17,0);});
      P(bt,bx(0.66,0.04,0.42),[0xff5a3c,0xffc531,0x12b5a5][i],0,0.34,0);});
    /* Garung hydro pipeline exiting south */
    var pipe=P(g,cy(0.11,0.11,1.9,lod===0?14:8),0x9aa3a8,1.72,0.42,1.25);pipe.rotation.x=1.05;pipe.rotation.z=0.25;
    var pipe2=P(g,cy(0.11,0.11,1.2,lod===0?14:8),0x8d9499,1.45,0.78,0.55);pipe2.rotation.x=1.25;
    if(lod<2)K.scatterTrees(g,lod===0?22:10,2.5,2.2,function(x,z){
      return Math.pow(x/2.05,2)+Math.pow((z-0.35)/1.55,2)<1;},seed+7,lod,0.5,0.14);
    return{g:g,h:1.8,r:2.55};};
  B.silancur=function(lod,seed){var g=G(),r=rng(seed||36);pad(g,2.5,2.2,0x7ba653,seed);
    /* flower-garden viewpoint: terraced beds, wooden decks, camping lawn */
    hill(g,2.3,0.95,1.9,0x69b84f,lod===0?30:15,seed,0,-0.75,0.1);
    var cols=[0xff4d6d,0xff8a3c,0xffc531,0xa78bfa,0xff8fab,0xffffff];
    var bands=lod===0?5:4;for(var j=0;j<bands;j++){var bz=1.35-j*0.52,by=0.24+j*0.21,bw2=3.5-j*0.42;
      P(g,bx(bw2,0.09,0.42),0x6b4a33,0,by-0.06,bz);
      var bl=[],bc=[],per=lod===0?26:13;
      for(var i=0;i<per;i++){bl.push(mtx(-bw2/2+0.15+(bw2-0.3)*i/(per-1),by+0.05,bz+(r()-0.5)*0.16,0,0.75+r()*0.4));bc.push(cols[(j+i)%6]);}
      inst(g,comp(function(n){P(n,cy(0.01,0.01,0.11,4),0x2f8f3e,0,0.05,0);P(n,sp(0.055,lod===0?7:5,5),0xffffff,0,0.13,0);}),bl,bc);}
    /* two-level wooden viewing deck + cafe pavilion facing east sunrise */
    var dk=G(g);dk.position.set(0.95,0.95,-1.15);
    P(dk,bx(1.7,0.08,1.05),0x9a744e,0,0,0);P(dk,bx(1.3,0.08,0.85),0xa87f56,-0.15,0.42,-0.1);
    [[-0.78,-0.45],[0.78,-0.45],[-0.78,0.45],[0.78,0.45]].forEach(function(q){
      P(dk,cy(0.035,0.04,0.95,6),0x6b4423,q[0],-0.5,q[1]);});
    var np=lod===0?8:4;for(var q2=0;q2<np;q2++){var px=-0.8+q2*(1.6/(np-1));
      P(dk,cy(0.014,0.014,0.26,4),0x6b4423,px,0.17,0.5);}
    P(dk,bx(1.7,0.035,0.035),0x6b4423,0,0.31,0.5);
    var cafe=G(dk);cafe.position.set(-0.45,0.46,-0.25);P(cafe,bx(0.85,0.42,0.62),0xfff3e0,0,0.21,0);
    P(cafe,new THREE.ConeGeometry(0.68,0.34,4),0x7a2e1d,0,0.59,0,Math.PI/4);
    if(lod<2){[0.25,0.65].forEach(function(tx){P(dk,cy(0.16,0.16,0.04,10),0xffffff,tx,0.22,0.22);
      P(dk,cy(0.02,0.02,0.2,5),0x6b4423,tx,0.1,0.22);});}
    /* photo-frame props + camping tents + sign blocks */
    [[-1.55,-0.55,0xff4d6d],[-0.85,-1.25,0x12b5a5]].forEach(function(q){
      var fr=G(g);fr.position.set(q[0],0.62,q[1]);fr.rotation.y=0.4;
      P(fr,bx(0.62,0.06,0.05),q[2],0,0.31,0);P(fr,bx(0.62,0.06,0.05),q[2],0,-0.31,0);
      P(fr,bx(0.06,0.68,0.05),q[2],-0.31,0,0);P(fr,bx(0.06,0.68,0.05),q[2],0.31,0,0);});
    [[-1.7,0.55,0xff8a3c],[-1.15,0.95,0x2f7fe0],[1.85,0.35,0xffc531]].forEach(function(q,i){
      if(lod===2&&i>0)return;var tn=P(g,new THREE.ConeGeometry(0.34,0.42,4),q[2],q[0],0.36,q[1],Math.PI/4);tn.scale.z=1.25;});
    var sign="SILANCUR";for(var s3=0;s3<sign.length;s3++)
      P(g,bx(0.17,0.26,0.06),cols[s3%6],-0.72+s3*0.21,0.32,1.95);
    /* sea of clouds below the deck edge */
    var cl=[],ncl=lod===0?12:6;for(var c=0;c<ncl;c++)
      cl.push(mtx(-2.1+c*(4.2/(ncl-1)),0.1+r()*0.12,2.15+r()*0.25,0,0.3+r()*0.22,0,0,0.5));
    inst(g,comp(function(n2){P(n2,ic(1,1),0xffffff,0,0,0);}),cl);
    if(lod<2)K.scatterTrees(g,lod===0?14:6,2.45,2.15,function(x,z){return z>-0.2||Math.abs(x)<1.9;},seed+5,lod,0.55,0.14);
    return{g:g,h:2.1,r:2.5};};
  /* ---------- Bromo-Tumpak Sewu city system (research 2026-12-24) ----------
     North up in region layout; hero models use the Penanjakan postcard
     composition (Batok ribbed + taller than low truncated Bromo, Semeru
     giant behind). Tumpak Sewu is a popped horseshoe gorge inset with the
     Goa Tetes travertine vignette downstream SE. No road crosses Semeru. */
  function brJeep(g,x,z,ry,col,s){var j=G(g);j.position.set(x,0.12,z);j.rotation.y=ry||0;
    j.scale.setScalar(s||1);P(j,bx(0.3,0.12,0.17),col,0,0.1,0);
    P(j,bx(0.17,0.11,0.16),0xe8e8e8,-0.03,0.21,0);
    P(j,bx(0.31,0.04,0.18),0x2b2b2b,0,0.03,0);
    [[-0.1,-0.09],[0.1,-0.09],[-0.1,0.09],[0.1,0.09]].forEach(function(q){
      var w=P(j,cy(0.045,0.045,0.03,8),0x1c1c1c,q[0],0.045,q[1]);w.rotation.x=Math.PI/2;});
    return j;}
  function brSmoke(g,x,y,z,n,s,seed){var ms=[],r=rng(seed||7);
    for(var k=0;k<n;k++)ms.push(mtx(x+Math.sin(k*1.3)*0.12*s+k*0.05*s,
      y+k*0.24*s,z+(r()-0.5)*0.08,0,(0.15+k*0.05)*s,0,0,0.82));
    inst(g,comp(function(n2){P(n2,ic(1,1),0xf5f2ec,0,0,0);}),ms);}
  /* steep cone with radial gully ribs cut into the geometry (Batok/Semeru) */
  function brRibbed(g,R,H,ribs,c1,c2,x,z,lod,capR){
    var seg=lod===0?ribs*4:lod===1?ribs*2:48,rows=lod===0?14:lod===1?8:4;
    var gg=new THREE.CylinderGeometry(capR||0.03,R,H,seg,rows,true),
      p=gg.attributes.position,cl=[],A=new THREE.Color(c1),Bc=new THREE.Color(c2);
    for(var i=0;i<p.count;i++){var px=p.getX(i),pz=p.getZ(i),py=p.getY(i),
      a=Math.atan2(pz,px),t=(py+H/2)/H,rib=Math.sin(a*ribs),
      k=1+0.075*rib*(1-t*0.55);
      p.setX(i,px*k);p.setZ(i,pz*k);
      var c=A.clone().lerp(Bc,Math.min(1,Math.max(0,0.5+rib*0.42+t*0.28)));
      cl.push(c.r,c.g,c.b);}
    gg.setAttribute("color",new THREE.Float32BufferAttribute(cl,3));
    gg.computeVertexNormals();
    var m=new THREE.Mesh(gg,VC);m.position.set(x,H/2,z);g.add(m);
    if(capR){var cap=new THREE.CircleGeometry(capR*1.02,seg>64?48:seg);
      cap.rotateX(-Math.PI/2);P(g,cap,0x4a4238,x,H-0.03,z);}
    return m;}
  function brCalderaWall(g,cx,cz,R,lod,seed,backOnly){
    var n=lod===0?22:lod===1?14:8;
    for(var i=0;i<n;i++){var a=(backOnly?Math.PI:0)+i/(n-1)*(backOnly?Math.PI:Math.PI*2);
      var x=cx+Math.cos(a)*R,z=cz+Math.sin(a)*R*0.86;
      var h=hill(g,0.62,0.55+((i*37)%5)*0.09,0.5,i%2?0x7d9a5c:0x6b8a52,
        lod===0?18:10,seed+i,x,z,0.3);}}
  function brBromoScene(lod,seed,fromMalang){var g=G(),r=rng(seed||41);
    pad(g,2.6,2.35,0x8a857c,seed,0.07);
    /* dead-flat grey Sea of Sand, darker jeep-track braids */
    var sand=new THREE.CircleGeometry(2.35,lod===0?56:28);sand.rotateX(-Math.PI/2);
    var sm=P(g,sand,0x9a948a,0,0.1,0.1);sm.scale.z=0.88;
    [[-1.9,1.5,0.5],[1.8,1.65,-0.45],[0.2,2.0,0.05]].forEach(function(q){
      var tr=P(g,bx(2.6,0.025,0.13),0x6f6a61,q[0]*0.45,0.13,q[1]*0.62);tr.rotation.y=q[2];});
    brCalderaWall(g,0,-0.15,2.42,lod,seed+3,true);
    /* Semeru: giant backdrop cone, bare grey top over green skirt */
    brRibbed(g,1.12,2.55,lod===0?36:24,0x4f7d46,0x8a7d6c,-0.25,-1.62,lod,0.14);
    var scar=P(g,bx(0.3,1.15,0.1),0x5c5348,0.28,1.72,-1.28);scar.rotation.z=0.32;
    if(lod<2)brSmoke(g,-0.25,2.72,-1.62,lod===0?6:3,0.85,seed+5);
    /* Batok: perfect ribbed cone, TALLER than Bromo, no smoke, cemara flecks */
    brRibbed(g,0.88,1.62,lod===0?48:32,0x6b5a44,0x9a8468,-1.02,-0.62,lod,0.13);
    if(lod<2){var flecks=[],nf=lod===0?42:18;
      for(var f=0;f<nf;f++){var fa=r()*Math.PI*2,ft=0.25+r()*0.65,
        fr=0.88*(1-ft)+0.13*ft;
        flecks.push(mtx(-1.02+Math.cos(fa)*fr,ft*1.62,-0.62+Math.sin(fa)*fr,0,0.55+r()*0.4));}
      inst(g,comp(function(n){P(n,co(0.09,0.3,6),0x2f5233,0,0.15,0);}),flecks);}
    /* Bromo: low broad truncated cone, elliptical open crater, sulphur rim */
    var bx0=0.62,bz0=0.28,BH=1.02;
    var cone=brRibbed(g,1.02,BH,lod===0?36:24,0x7a6a58,0xa89a86,bx0,bz0,lod,0.52);
    cone.scale.z=0.78;
    var funnel=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.5,0.42,
      lod===0?48:24,3,true),new THREE.MeshStandardMaterial({color:0x4a4038,
      roughness:0.95,side:THREE.DoubleSide}));
    funnel.position.set(bx0,BH-0.2,bz0);funnel.scale.z=0.78;g.add(funnel);
    var sulphur=new THREE.Mesh(tor(0.47,0.055,6,lod===0?48:24),cm(0xe8c832));
    sulphur.rotation.x=Math.PI/2;sulphur.position.set(bx0,BH-0.04,bz0);
    sulphur.scale.set(1,0.78,1);g.add(sulphur);
    var throat=new THREE.CircleGeometry(0.17,lod===0?32:16);
    throat.rotateX(-Math.PI/2);P(g,throat,0x241e1a,bx0,BH-0.4,bz0);
    if(lod<2)brSmoke(g,bx0,BH+0.18,bz0,lod===0?8:4,1,seed+9);
    /* concrete stairs up the north flank from Pura Luhur Poten */
    K.stairs(g,bx0-0.12,bz0-0.62,Math.PI,lod===0?16:8,0.2,0.055,0.045,0xd9d2c3);
    var poten=G(g);poten.position.set(bx0-0.12,0.1,bz0-1.28);
    P(poten,bx(0.85,0.06,0.6),0x3a3430,0,0.03,0);
    [-0.2,0.2].forEach(function(px){var tw=G(poten);tw.position.x=px;
      for(var tier=0;tier<4;tier++)P(tw,bx(0.3-tier*0.05,0.17,0.3-tier*0.05),
        tier%2?0x2b2622:0x1e1a17,0,0.12+tier*0.17,0);
      P(tw,new THREE.ConeGeometry(0.14,0.24,4),0x141110,0,0.92,0,Math.PI/4);});
    P(poten,bx(0.62,0.3,0.34),0x2b2622,0,0.2,-0.28);
    var proof=P(poten,new THREE.ConeGeometry(0.48,0.3,4),0x1e1a17,0,0.5,-0.28,Math.PI/4);
    proof.scale.z=0.72;
    /* savana green patch SW with hard ash boundary */
    var savX=fromMalang?-1.55:1.72,savZ=1.42;
    for(var s2=0;s2<(lod===0?9:5);s2++)
      hill(g,0.42,0.2,0.34,s2%2?0x69b84f:0x7cc95a,lod===0?16:8,seed+s2,
        savX+(r()-0.5)*1.1,savZ+(r()-0.5)*0.55,0.1);
    if(lod<2){var jeeps=lod===0?6:3;
      for(var j=0;j<jeeps;j++)brJeep(g,-1.75+j*0.44,1.72-Math.sin(j*1.2)*0.14,
        0.5+j*0.35,[0x2e7d32,0xc62828,0x1565c0,0xf9a825,0xffffff,0x374151][j],0.92);
      K.rocks(g,lod===0?16:7,2.1,1.7,0x6f6a61,seed+11,lod,0.05,0.15,0.1);}
    return{g:g,h:2.95,r:2.6};}
  B.bromo=function(lod,seed){return brBromoScene(lod,seed,false);};
  B.bromomalang=function(lod,seed){return brBromoScene(lod,seed,true);};
  B.penanjakan=function(lod,seed){var g=G(),r=rng(seed||42);
    /* NW rim shoulder: highest rim point, terrace facing SE over caldera */
    hill(g,2.5,1.35,2.15,0x5a7d4a,lod===0?36:18,seed,0,-0.35,0.14);
    hill(g,1.7,0.95,1.5,0x6b8a52,lod===0?28:14,seed+2,-1.15,0.75,0.16);
    var dk=G(g);dk.position.set(0.25,1.32,0.35);
    P(dk,bx(2.15,0.1,1.05),0xb9b3a6,0,0,0);
    P(dk,bx(1.7,0.09,0.8),0xcac3b4,-0.1,0.24,-0.12);
    var posts=[],np=lod===0?15:8;
    for(var i=0;i<np;i++)posts.push(mtx(-1.0+i*(2.0/(np-1)),0.2,0.5,0,1));
    inst(dk,comp(function(n){P(n,cy(0.018,0.018,0.4,5),0x374151,0,0,0);}),posts);
    P(dk,bx(2.1,0.045,0.045),0x374151,0,0.42,0.5);
    P(dk,bx(2.1,0.035,0.035),0x6b7280,0,0.24,0.5);
    [-1.05,1.05].forEach(function(px){P(dk,bx(0.045,0.045,1.0),0x374151,px,0.42,0);});
    /* warung row + sign blocks behind the terrace */
    if(lod<2)for(var w=0;w<(lod===0?5:3);w++){
      var wr=G(g);wr.position.set(-1.45+w*0.62,1.06,-0.95);wr.rotation.y=0.12;
      P(wr,bx(0.52,0.36,0.44),[0xfff3e0,0xffe0b2,0xe3f2fd,0xffffff,0xfce4ec][w],0,0.18,0);
      var rf=P(wr,new THREE.ConeGeometry(0.44,0.26,4),[0xc2410c,0x0e7c8c,0x7a2e1d][w%3],
        0,0.49,0,Math.PI/4);rf.scale.z=0.85;}
    var signCols=[0xff5a3c,0xffc531,0x12b5a5,0x2f7fe0];
    for(var s3=0;s3<10;s3++)P(g,bx(0.16,0.27,0.06),signCols[s3%4],
      -0.72+s3*0.19,1.62,-0.42);
    /* parked jeeps on the rim road + switchbacks down the west slope */
    if(lod<2){for(var j=0;j<(lod===0?5:3);j++)
        brJeep(g,-1.7+j*0.52,1.55+Math.sin(j)*0.12,1.35,
          [0x2e7d32,0xc62828,0xf9a825,0x1565c0,0xffffff][j],0.95);
      for(var sw=0;sw<4;sw++){var seg=P(g,bx(1.7-sw*0.18,0.05,0.3),0x8a7f72,
        -1.55+sw*0.22,0.32+sw*0.26,1.05-sw*0.42);seg.rotation.y=sw%2?0.5:-0.5;}
      K.scatterTrees(g,lod===0?26:11,2.35,2.0,function(x,z){
        return Math.hypot(x-0.25,z-0.35)<1.35||z>1.15;},seed+4,lod,0.85,0.35);}
    /* sunrise disc low over the caldera edge */
    var sun=P(g,sp(0.3,lod===0?20:10,lod===0?14:8),GOLD,1.95,1.85,1.15);
    return{g:g,h:2.25,r:2.5};}
  B.pasirberbisik=function(lod,seed){var g=G(),r=rng(seed||43);
    pad(g,2.55,2.25,0x8a857c,seed,0.06);
    /* flat ash plain (never dunes): wind ripples + track braids + dust */
    var plain=new THREE.CircleGeometry(2.3,lod===0?56:28);plain.rotateX(-Math.PI/2);
    var pm=P(g,plain,0xa39c90,0,0.1,0.25);pm.scale.z=0.86;
    var rip=[],nr=lod===0?110:lod===1?52:20;
    for(var i=0;i<nr;i++){var a=r()*Math.PI*2,d=Math.sqrt(r())*1.95;
      rip.push(mtx(Math.cos(a)*d,0.13,0.25+Math.sin(a)*d*0.82,
        0.5+Math.sin(a*2)*0.35,0.7+r()*0.8,0,0,0.5));}
    inst(g,comp(function(n){P(n,bx(0.34,0.035,0.07),0x8a857c,0,0,0);}),rip,
      rip.map(function(_,i2){return[0x8a857c,0x7d776c,0xb5aea0][i2%3];}));
    [[-2.0,1.7,0.62],[2.0,1.8,-0.58],[0,2.15,0.02],[-1.2,-0.6,1.15]].forEach(function(q){
      var tr=P(g,bx(3.1,0.03,0.16),0x6f6a61,q[0]*0.42,0.14,0.25+q[1]*0.45);
      tr.rotation.y=q[2];});
    /* steep gullied caldera wall closing the back */
    brCalderaWall(g,0,0.1,2.45,lod,seed+3,true);
    var gullies=[],ng=lod===0?36:16;
    for(var gu=0;gu<ng;gu++){var ga=Math.PI+gu/(ng-1)*Math.PI;
      gullies.push(mtx(Math.cos(ga)*2.32,0.42,0.1+Math.sin(ga)*2.0,
        -ga+Math.PI/2,1,0.5,0,1));}
    inst(g,comp(function(n){P(n,bx(0.05,0.85,0.05),0x5c6b46,0,0,0);}),gullies);
    if(lod<2){for(var j=0;j<(lod===0?5:3);j++)
        brJeep(g,-1.35+j*0.68,0.95-Math.sin(j*1.1)*0.35,0.9+j*0.3,
          [0xc62828,0x2e7d32,0xf9a825,0xffffff,0x1565c0][j],1);
      var dust=[],nd=lod===0?14:6;
      for(var d2=0;d2<nd;d2++)dust.push(mtx(-1.8+r()*3.6,0.3+r()*0.4,
        -0.4+r()*1.8,0,0.22+r()*0.25,0,0,0.45));
      inst(g,comp(function(n){P(n,ic(1,1),0xe8e2d4,0,0,0);}),dust);
      K.rocks(g,lod===0?20:8,2.1,1.7,0x6f6a61,seed+6,lod,0.05,0.17,0.1);
      [[-1.95,0.9],[2.0,0.55]].forEach(function(q){
        K.tree(g,q[0],q[1],0.85,0x2f5233,"pine",r);});}
    return{g:g,h:1.35,r:2.55};}
  B.savanabromo=function(lod,seed){var g=G(),r=rng(seed||44);
    /* hard boundary: grey ash west, emerald hummock field east/south */
    pad(g,2.55,2.25,0x9a948a,seed,0.06);
    var green=P(g,cy(1.95,2.05,0.14,lod===0?44:22),0x69b84f,0.55,0.12,0.3);
    green.scale.z=0.85;
    var humps=[],nh=lod===0?20:lod===1?13:7;
    for(var i=0;i<nh;i++){var a=r()*Math.PI*2,d=Math.sqrt(r())*1.45;
      humps.push(mtx(0.55+Math.cos(a)*d,0.14,0.3+Math.sin(a)*d*0.8,
        r()*3,0.34+r()*0.34,0,0,0.62+r()*0.3));}
    inst(g,comp(function(n){var s=new THREE.SphereGeometry(1,lod===0?20:12,
      lod===0?10:6,0,Math.PI*2,0,Math.PI/2);P(n,s,0xffffff,0,0,0);}),humps,
      humps.map(function(_,i2){return[0x69b84f,0x7cc95a,0x5aa64d,0x8ccf52][i2%4];}));
    /* jeep track threading the mounds, climbing out at Jemplang (back-left) */
    [[-2.1,1.75],[-1.0,1.15],[0.15,0.95],[1.15,0.35],[1.75,-0.65],[1.35,-1.6]]
      .forEach(function(q,i2,arr){if(i2===arr.length-1)return;var b=arr[i2+1],
        dx=b[0]-q[0],dz=b[1]-q[1],L=Math.hypot(dx,dz);
        var seg=P(g,bx(L,0.035,0.2),0xd9c9a8,(q[0]+b[0])/2,0.2,(q[1]+b[1])/2);
        seg.rotation.y=-Math.atan2(dz,dx);});
    hill(g,1.15,0.85,0.95,0x6b8a52,lod===0?24:12,seed+2,-1.85,-1.35,0.16);
    if(lod<2){brJeep(g,-0.55,1.32,0.95,0xc62828,1);
      brJeep(g,1.45,-0.95,2.2,0x2e7d32,0.95);
      for(var hh=0;hh<(lod===0?4:2);hh++){var horse=G(g);
        horse.position.set(-0.25+hh*0.55,0.32,1.55-hh*0.22);horse.rotation.y=hh*0.8;
        P(horse,bx(0.26,0.12,0.09),0x7a4a2a,0,0.14,0);
        P(horse,bx(0.07,0.13,0.07),0x7a4a2a,0.15,0.24,0);
        [[-0.09,-0.03],[0.09,-0.03],[-0.09,0.03],[0.09,0.03]].forEach(function(q){
          P(horse,bx(0.03,0.13,0.03),0x5b3a1e,q[0],0.04,q[1]);});}
      K.scatterTrees(g,lod===0?8:4,2.4,2.1,function(x,z){
        return x>-1.3;},seed+5,lod,0.8,0.12);}
    return{g:g,h:1.25,r:2.55};}
  B.tumpaksewu=function(lod,seed){var g=G(),r=rng(seed||45);
    pad(g,2.6,2.35,0x3f7d3a,seed,0.07);
    /* 180-degree horseshoe cliff amphitheatre, stratified wet rock */
    var cx=0,cz=0.15,R=1.62,tiers=3,segs=lod===0?30:lod===1?20:12;
    var cliff=[],cols=[];
    for(var t=0;t<tiers;t++)for(var i=0;i<segs;i++){
      var a=Math.PI+i/(segs-1)*Math.PI;
      cliff.push(mtx(cx+Math.cos(a)*R,0.32+t*0.52,cz+Math.sin(a)*R*0.88,
        -a+Math.PI/2,1));
      cols.push([0x4a4238,0x5c5348,0x3a3430,0x6b5f4e][(i+t)%4]);}
    inst(g,comp(function(n){P(n,bx(0.36,0.54,0.42),0xffffff,0,0,0);}),cliff,cols);
    /* curtain of many separate fall ribbons, not one waterfall */
    var falls=[],nf=lod===0?96:lod===1?52:24;
    for(var f=0;f<nf;f++){var fa=Math.PI+(f/(nf-1))*Math.PI+(r()-0.5)*0.03,
      fh=1.35+r()*0.35;
      falls.push(mtx(cx+Math.cos(fa)*(R-0.24),0.18+fh/2,
        cz+Math.sin(fa)*(R-0.24)*0.88,-fa+Math.PI/2,0.8+r()*0.5,0.1,0,fh/1.5));}
    inst(g,comp(function(n){P(n,bx(0.045,1.5,0.03),0xffffff,0,0,0);}),falls,
      falls.map(function(_,i2){return[0xffffff,0xd8f2fb,0xbfe9ff][i2%3];}));
    /* jungle rim + Glidik river arriving over the back rim */
    var rimTrees=[],nt=lod===0?34:16;
    for(var rt=0;rt<nt;rt++){var ra=Math.PI+rt/(nt-1)*Math.PI;
      rimTrees.push([cx+Math.cos(ra)*(R+0.28),cz+Math.sin(ra)*(R+0.28)*0.88,
        0.75+r()*0.45,rt%3===0?1:0,1.78]);}
    K.trees(g,rimTrees,lod);
    var river=P(g,bx(0.34,0.05,1.5),0x2f9fd1,0,1.86,-1.55);
    hill(g,2.2,0.9,0.95,0x4f8f46,lod===0?28:14,seed+2,0,-1.85,0.16);
    /* rocky riverbed, pool and mist at the base */
    var bed=new THREE.CircleGeometry(1.35,lod===0?40:20);bed.rotateX(-Math.PI/2);
    var bm=P(g,bed,0x7d766c,0,0.12,0.55);bm.scale.z=0.78;
    K.water(g,0.72,0.5,0x3cc6d9,0.16,seed+4,lod).position.set(0,0.16,0.85);
    if(lod<2){var mist=[],nm=lod===0?16:7;
      for(var m2=0;m2<nm;m2++){var ma=Math.PI+r()*Math.PI;
        mist.push(mtx(cx+Math.cos(ma)*1.15,0.3+r()*0.35,
          cz+Math.sin(ma)*1.0+0.35,0,0.2+r()*0.22,0,0,0.55));}
      inst(g,comp(function(n){P(n,ic(1,1),0xffffff,0,0,0);}),mist);
      K.rocks(g,lod===0?22:9,1.25,0.95,0x5c5348,seed+6,lod,0.06,0.2,0.1);
      /* panorama deck on the rim edge + steep stair descent */
      var dk=G(g);dk.position.set(-1.95,1.62,0.75);dk.rotation.y=0.5;
      P(dk,bx(0.95,0.08,0.7),0xa07850,0,0,0);
      P(dk,bx(0.95,0.04,0.04),0x6b4423,0,0.3,0.34);
      for(var dp=0;dp<6;dp++)P(dk,cy(0.015,0.015,0.3,4),0x6b4423,
        -0.42+dp*0.17,0.16,0.34);
      [[-0.4,-0.28],[0.4,-0.28],[-0.4,0.28],[0.4,0.28]].forEach(function(q){
        P(dk,cy(0.03,0.035,1.5,5),0x6b4423,q[0],-0.78,q[1]);});
      K.stairs(g,-1.55,1.55,0.65,lod===0?11:6,0.3,0.13,0.11,0xb9afa0);
      /* Goa Tetes vignette SE: orange travertine terraces, dark cave mouth,
         thin falls curtaining the entrance, stalactites */
      var goa=G(g);goa.position.set(1.78,0.1,1.42);goa.rotation.y=-0.45;
      for(var gt=0;gt<4;gt++){var terr=P(goa,cy(0.62-gt*0.11,0.68-gt*0.11,0.16,
        lod===0?24:12),[0xd98e4a,0xe8b06a,0xc97a3a,0xf0c98a][gt],0,0.1+gt*0.17,0);
        terr.scale.z=0.72;}
      var mouth=P(goa,new THREE.SphereGeometry(0.34,lod===0?18:10,
        lod===0?10:6,0,Math.PI*2,0,Math.PI/2),0x1e1a17,0,0.62,-0.08);
      mouth.scale.set(1,1.05,0.55);
      var drapes=[],nd2=lod===0?16:8;
      for(var dr=0;dr<nd2;dr++)drapes.push(mtx(-0.3+dr*(0.6/(nd2-1)),
        0.52,0.24,0,0.7+r()*0.5,0,0,1.6+r()*0.7));
      inst(goa,comp(function(n){P(n,bx(0.035,0.62,0.025),0xd8f2fb,0,0,0);}),drapes);
      var stals=[],ns2=lod===0?10:5;
      for(var st2=0;st2<ns2;st2++)stals.push(mtx(-0.26+st2*(0.52/(ns2-1)),
        0.88,0.1,0,0.05+r()*0.04,Math.PI,0,2.4));
      inst(goa,comp(function(n){P(n,co(1,1,6),0xe8b06a,0,0,0);}),stals);
      K.scatterTrees(g,lod===0?18:8,2.5,2.25,function(x,z){
        return Math.hypot(x,z-0.15)<2.05||Math.hypot(x-1.78,z-1.42)<0.85;},
        seed+8,lod,0.25,0.12);}
    return{g:g,h:2.55,r:2.6};}
  /* ---------- Solo / Klaten / Karanganyar (city 7, research 2026-12-24) ---------- */
  function soSpire(g,x,z,s,lod,base){var t=G(g);t.position.set(x,base||0.12,z);t.scale.setScalar(s);
    var ST=0x8f887d,STL=0xa8a196;
    P(t,bx(1.15,0.22,1.15),STL,0,0.11,0);P(t,bx(0.82,0.62,0.82),ST,0,0.53,0);
    if(lod<2){[0,1,2,3].forEach(function(k){var a=k*Math.PI/2;
      var n=P(t,bx(0.24,0.4,0.04),0x5c564c,Math.sin(a)*0.42,0.53,Math.cos(a)*0.42);n.rotation.y=a;});}
    var y=0.84,w=0.78,tiers=lod===0?7:lod===1?5:3;
    for(var i=0;i<tiers;i++){P(t,bx(w,0.15,w),i%2?ST:STL,0,y+0.075,0);
      if(lod===0)[[1,1],[1,-1],[-1,1],[-1,-1]].forEach(function(q){
        P(t,co(0.045,0.13,6),ST,q[0]*w*0.46,y+0.2,q[1]*w*0.46);});
      y+=0.15;w*=0.82;}
    P(t,cy(0.02,0.11,0.34,8),ST,0,y+0.17,0);return t;}
  function soStupaGeo(lod){return comp(function(n){var ST=0x8f887d,STL=0xa8a196;
    P(n,bx(0.3,0.16,0.3),STL,0,0.08,0);P(n,bx(0.24,0.2,0.24),ST,0,0.26,0);
    P(n,sp(0.13,lod===0?12:8,lod===0?8:6),STL,0,0.42,0);
    P(n,cy(0.015,0.05,0.18,6),ST,0,0.58,0);});}
  function soFall(g,x,z,h,w,lod,seed){var f=G(g);f.position.set(x,0.1,z);var r=rng(seed||3);
    /* dark stratified cliff, white multi-strand cascade, plunge pool */
    var rows=lod===0?6:4;
    for(var i=0;i<rows;i++)P(f,bx(w*(1-i*0.05),h/rows,0.55),
      [0x4a4238,0x5c5348,0x3a3430,0x6b5f4e][i%4],(r()-0.5)*0.08,(i+0.5)*h/rows,-0.28);
    var nf=lod===0?44:lod===1?26:12,falls=[];
    for(var k=0;k<nf;k++){var fx=(k/(nf-1)-0.5)*w*0.62+(r()-0.5)*0.05,
      fh=h*(0.9+r()*0.12);
      falls.push(mtx(fx,fh/2+0.05,0.02+Math.abs(fx)*0.12,0,0.8+r()*0.6,0.06,0,fh/1.4));}
    inst(f,comp(function(n){P(n,bx(0.05,1.4,0.03),0xffffff,0,0,0);}),falls,
      falls.map(function(_,i2){return[0xffffff,0xd8f2fb,0xbfe9ff][i2%3];}));
    K.water(f,w*0.42,0.5,0x3cc6d9,0.08,seed+2,lod).position.set(0,0.08,0.55);
    if(lod<2){var mist=[],nm=lod===0?12:6;
      for(var m2=0;m2<nm;m2++)mist.push(mtx((r()-0.5)*w*0.7,0.2+r()*0.3,0.35+r()*0.3,0,0.16+r()*0.18,0,0,0.55));
      inst(f,comp(function(n){P(n,ic(1,1),0xf5f2ec,0,0,0);}),mist);
      K.rocks(f,lod===0?14:6,w*0.55,0.4,0x5c5348,seed+4,lod,0.05,0.16,0.05);}
    return f;}
  function soBanyan(g,x,z,s,lod){var b=G(g);b.position.set(x,0.12,z);b.scale.setScalar(s);
    P(b,cy(0.09,0.15,0.55,8),0x6b4423,0,0.27,0);
    if(lod<2)[0,1,2].forEach(function(k){var a=k*2.1;
      var br=P(b,cy(0.035,0.05,0.55,6),0x6b4423,Math.cos(a)*0.22,0.62,Math.sin(a)*0.22);
      br.rotation.z=Math.cos(a)*0.7;br.rotation.x=-Math.sin(a)*0.7;});
    P(b,ic(0.55,lod===0?1:0),0x2f8f4e,0,0.92,0).scale.y=0.72;
    P(b,ic(0.4,lod===0?1:0),0x3a9e57,0.34,0.78,0.14).scale.y=0.7;
    P(b,ic(0.38,lod===0?1:0),0x27854a,-0.32,0.8,-0.12).scale.y=0.7;return b;}
  /* Keraton Kasunanan: white-blue walls, pendopo, twin banyans,
     Panggung Sanggabuwana tower, Masjid Agung tajug beside alun-alun */
  B.keratonsolo=function(lod,seed){var g=G(),r=rng(seed||51);
    pad(g,2.55,2.35,0xe9dfc9,seed);P(g,bx(4.5,0.05,4.1),0xe5d9bf,0,0.13,0);
    var BLU=0x2b5ea7,WHT=0xf7f3e8;
    var wall=[[-2.15,-1.95],[2.15,-1.95],[2.15,0.55],[0.55,0.55]];
    var wall2=[[-0.55,0.55],[-2.15,0.55],[-2.15,-1.95]];
    [wall,wall2].forEach(function(W){for(var i=0;i<W.length-1;i++){
      var a=W[i],b=W[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);
      var m=P(g,bx(L,0.34,0.11),WHT,(a[0]+b[0])/2,0.3,(a[1]+b[1])/2);
      m.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0]);
      var cap=P(g,bx(L,0.07,0.15),BLU,(a[0]+b[0])/2,0.5,(a[1]+b[1])/2);
      cap.rotation.y=m.rotation.y;}});
    var gp=K.gapura(g,0.72,BLU,lod,false);gp.position.set(0,0.12,0.55);
    var pd=K.joglo(g,2.1,1.55,0x3d2b20,0xf3e5cf,lod,true);pd.position.set(-0.55,0.12,-0.75);
    var dl=K.joglo(g,1.25,0.9,0x5b3a1e,0xf7ead2,lod,false);dl.position.set(1.15,0.12,-1.35);
    if(lod<2){var s1=K.joglo(g,0.85,0.62,0x5b3a1e,0xf7ead2,lod,false);
      s1.position.set(-1.6,0.12,-1.45);}
    /* Sanggabuwana: octagonal tiered tower, the recogniser */
    var tw=G(g);tw.position.set(1.35,0.12,-0.35);
    P(tw,cy(0.34,0.4,0.3,lod===0?16:8),WHT,0,0.15,0);
    var ty=0.3,tw2=0.3;
    for(var ti=0;ti<(lod===2?3:5);ti++){
      P(tw,cy(tw2,tw2*1.08,0.34,lod===0?16:8),ti%2?BLU:WHT,0,ty+0.17,0);
      P(tw,cy(tw2*1.25,tw2*1.25,0.06,lod===0?16:8),0x3d2b20,0,ty+0.36,0);
      ty+=0.4;tw2*=0.86;}
    P(tw,new THREE.ConeGeometry(0.3,0.42,lod===0?16:8),0x3d2b20,0,ty+0.2,0);
    P(tw,sp(0.06,8,6),GOLD,0,ty+0.47,0);
    /* alun-alun: green square, twin banyans, Masjid Agung west side */
    P(g,bx(4.3,0.04,1.35),0x7cc96a,0,0.14,1.32);
    soBanyan(g,-0.85,1.32,0.85,lod);soBanyan(g,0.85,1.32,0.85,lod);
    var mq=G(g);mq.position.set(-1.75,0.12,1.3);
    P(mq,bx(0.85,0.42,0.85),0xf3ecdf,0,0.21,0);K.tajug(mq,1.05,3,0x4a3628,0.42,lod);
    if(lod<2){K.lamp(g,-1.9,0.75,0.4);K.lamp(g,1.9,0.75,0.4);
      K.flag(g,1.95,1.75,0.85,0xff3b30);}
    return{g:g,h:2.75,r:2.55};};
  /* Pura Mangkunegaran: giant open Pendhapa Ageng, pale blue-green,
     pareanom green/yellow, pamedan court, NO tower */
  B.mangkunegaran=function(lod,seed){var g=G(),r=rng(seed||52);
    pad(g,2.55,2.3,0xdcead2,seed);P(g,bx(4.5,0.05,4.0),0xe8e4d2,0,0.13,0);
    var pd=G(g);pd.position.set(0,0.12,-0.55);
    P(pd,bx(3.3,0.14,2.3),0xd9c9a8,0,0.07,0);
    var n=lod===0?6:4;
    for(var i=0;i<n;i++)for(var j=0;j<3;j++)
      P(pd,cy(0.045,0.045,0.78,7),0x7fb3a8,(i/(n-1)-0.5)*2.9,0.53,(j-1)*0.85);
    if(lod<2)for(var i2=0;i2<n;i2++)
      P(pd,bx(0.16,0.3,0.03),i2%2?0x2e7d4f:0xf2c200,(i2/(n-1)-0.5)*2.9,0.32,1.02);
    var y0=0.92;
    [[3.6,0.5,2.6],[2.5,0.48,1.85],[1.45,0.5,1.1]].forEach(function(q,qi){
      var rf=P(pd,new THREE.ConeGeometry(q[0]*0.72,q[1],4),qi===1?0x4a3628:0x3d2b20,
        0,y0+q[1]/2,0,Math.PI/4);rf.scale.z=q[2]/q[0];
      P(pd,bx(q[0]*0.98,0.05,q[2]*0.98),qi%2?0xf2c200:0x2e7d4f,0,y0+0.02,0);
      y0+=q[1]*0.78;});
    P(pd,cy(0.03,0.06,0.22,8),GOLD,0,y0+0.08,0);
    /* pamedan court + gate + side pavilions */
    P(g,bx(3.6,0.04,1.3),0x8fd46a,0,0.14,1.35);
    var gp=K.gapura(g,0.66,0x2e7d4f,lod,false);gp.position.set(0,0.12,1.95);
    if(lod<2){[-1.75,1.75].forEach(function(px){
        var s=K.joglo(g,0.8,0.6,0x3d2b20,0xdcead2,lod,false);
        s.position.set(px,0.12,-0.4);});
      soBanyan(g,-1.55,1.35,0.7,lod);soBanyan(g,1.55,1.35,0.7,lod);}
    return{g:g,h:2.35,r:2.55};};
  /* De Tjolomadoe: red-brick ex sugar factory, tall chimney, glass annex */
  B.tjolomadoe=function(lod,seed){var g=G(),r=rng(seed||53);
    pad(g,2.5,2.25,0xd8e8c9,seed);P(g,bx(4.4,0.05,3.6),0xe5ddc9,0,0.13,0);
    var BR=0xa85438,BRD=0x8f4230;
    var hall=G(g);hall.position.set(-0.35,0.12,-0.45);
    P(hall,bx(3.1,1.0,1.5),BR,0,0.5,0);
    var rf=P(hall,new THREE.ConeGeometry(2.3,0.62,4),0x5c4a3a,0,1.31,0,Math.PI/4);
    rf.scale.set(1,1,0.52);
    var nw=lod===0?7:4;
    for(var i=0;i<nw;i++){var wx=(i/(nw-1)-0.5)*2.7;
      P(hall,bx(0.24,0.55,0.03),0x3a2a20,wx,0.52,0.76);
      P(hall,cy(0.12,0.12,0.03,10),0x3a2a20,wx,0.8,0.76,0,Math.PI/2);}
    P(hall,bx(0.7,0.8,0.04),0x2e2018,0,0.4,0.77);
    /* chimney: tapered brick stack with banding */
    var ch=G(g);ch.position.set(1.55,0.12,-0.75);
    P(ch,bx(0.62,0.3,0.62),BRD,0,0.15,0);
    P(ch,cy(0.17,0.27,2.15,lod===0?18:10),BR,0,1.37,0);
    [0.65,1.15,1.65,2.15].forEach(function(cy2){
      P(ch,cy(0.24-(cy2-0.65)*0.035,0.24-(cy2-0.65)*0.035,0.07,lod===0?18:10),
        0xf3e5cf,0,cy2,0);});
    P(ch,cy(0.21,0.19,0.14,lod===0?18:10),BRD,0,2.5,0);
    /* modern glass annex + plaza + sign blocks */
    var an=G(g);an.position.set(0.9,0.12,0.95);
    P(an,bx(1.7,0.55,0.85),0x9fd9f2,0,0.28,0);
    P(an,bx(1.8,0.07,0.95),0x374151,0,0.6,0);
    if(lod<2){for(var k=0;k<5;k++)
        P(an,bx(0.05,0.55,0.03),0xffffff,-0.68+k*0.34,0.28,0.44);
      var sc=[0xff5a3c,0xffc531,0x12b5a5,0x2f7fe0,0xa78bfa,0xff8fab];
      for(var s2=0;s2<6;s2++)P(g,bx(0.17,0.3,0.06),sc[s2],-1.55+s2*0.21,0.32,1.55);
      K.scatterTrees(g,lod===0?10:5,2.3,2.0,function(x,z){
        return Math.abs(x+0.35)<1.9&&z<0.6||Math.hypot(x-1.55,z+0.75)<0.6;},
        seed,lod,0,0.12);}
    return{g:g,h:2.75,r:2.5};};
  /* Masjid Raya Sheikh Zayed: all-white, 4 minarets, dome rows */
  B.zayed=function(lod,seed){var g=G(),r=rng(seed||54);
    pad(g,2.5,2.3,0xe8f0e2,seed);P(g,bx(4.3,0.06,3.9),0xf5f2ea,0,0.14,0);
    var m=G(g);m.position.y=0.16;mosqueDome(m,0.92,0xf8f6f0,lod);
    /* rows of small white domes around the main hall (82 in reality) */
    var domes=[],nd=lod===0?28:lod===1?16:8;
    for(var i=0;i<nd;i++){var a=i/nd*Math.PI*2;
      domes.push(mtx(Math.cos(a)*1.42,1.02,Math.sin(a)*1.42,0,1));}
    inst(g,comp(function(n){P(n,cy(0.13,0.15,0.12,lod===0?12:8),0xffffff,0,0,0);
      var d=P(n,new THREE.SphereGeometry(0.15,lod===0?16:10,lod===0?10:6,
        0,Math.PI*2,0,Math.PI/2),0xf8f6f0,0,0.06,0);
      P(n,sp(0.03,6,5),GOLD,0,0.26,0);}),domes);
    if(lod<2){/* courtyard pool + palm rows */
      P(g,bx(1.5,0.04,0.55),0x7fd4e8,0,0.18,1.62);
      [-1.7,-1.15,1.15,1.7].forEach(function(px){
        K.palm(g,px,1.55,0.42,lod,0.12);});
      K.fence(g,[[-2.0,1.95],[2.0,1.95]],0.16,0xffffff,0.3,lod);}
    return{g:g,h:2.85,r:2.5};};
  /* Pasar Gede: cream block under an oversized palace roof, twin across street */
  B.pasargede=function(lod,seed){var g=G(),r=rng(seed||55);
    pad(g,2.5,2.25,0xe9dfc9,seed);P(g,bx(4.5,0.05,0.8),0x5a5f66,0,0.13,0.55);
    function block(x,z,s){var b=G(g);b.position.set(x,0.12,z);b.scale.setScalar(s);
      P(b,bx(2.6,0.95,1.5),0xf7ead2,0,0.48,0);
      var na=lod===0?6:3;
      for(var i=0;i<na;i++){var ax=(i/(na-1)-0.5)*2.15;
        P(b,bx(0.26,0.55,0.03),0x5b3a1e,ax,0.42,0.76);
        P(b,cy(0.13,0.13,0.03,10),0x5b3a1e,ax,0.7,0.76,0,Math.PI/2);
        if(lod<2)P(b,bx(0.2,0.22,0.03),0x9fd9f2,ax,0.82,0.76);}
      /* the recogniser: roof bigger than the building */
      var r1=P(b,new THREE.ConeGeometry(2.15,0.85,4),0x4a3628,0,1.38,0,Math.PI/4);
      r1.scale.z=0.62;
      var r2=P(b,new THREE.ConeGeometry(1.15,0.7,4),0x5b3a1e,0,1.95,0,Math.PI/4);
      r2.scale.z=0.6;
      P(b,cy(0.03,0.06,0.24,8),GOLD,0,2.4,0);return b;}
    block(-0.45,-0.65,1);block(1.35,1.35,0.62);
    if(lod<2){var sc=[0xff5a3c,0xffc531,0x12b5a5,0xff8fab];
      for(var k=0;k<(lod===0?6:3);k++){
        var st=G(g);st.position.set(-1.7+k*0.55,0.12,1.45);
        P(st,bx(0.42,0.3,0.34),0xfff7ea,0,0.15,0);
        P(st,bx(0.5,0.04,0.42),sc[k%4],0,0.42,0);}
      K.lamp(g,-1.9,0.55,0.45);K.lamp(g,1.9,0.55,0.45);}
    return{g:g,h:2.6,r:2.5};};
  /* Kampung Batik Laweyan: merchant-house lanes, hanging batik cloth */
  B.laweyan=function(lod,seed){var g=G(),r=rng(seed||56);
    pad(g,2.5,2.25,0xe9dfc9,seed);
    P(g,bx(0.55,0.04,4.0),0x9a8f80,0,0.13,0);
    P(g,bx(4.2,0.04,0.5),0x9a8f80,0,0.13,0.3);
    var cloth=[0x2b3a8f,0x6b4423,0x8f5a2b,0x1f2a6b,0xa85438,0x3a5a8f];
    [-1,1].forEach(function(side){
      var n=lod===0?4:3;
      for(var i=0;i<n;i++){var hz=-1.55+i*(3.1/Math.max(1,n-1));
        var h=K.house(g,side*1.45,hz,1.15,0.95,0.62+r()*0.25,
          [0xfff3e0,0xf1e4d3,0xffe0b2][i%3],[0x7c2d12,0x5b3a1e][i%2],
          side>0?-Math.PI/2:Math.PI/2,lod);h.position.y=0.12;
        /* batik cloth strips hanging at the lane front */
        if(lod<2)for(var c=0;c<3;c++)
          P(g,bx(0.03,0.52,0.2),cloth[(i*3+c+(side>0?2:0))%6],
            side*0.72,0.42,hz-0.28+c*0.28);}});
    var mq=G(g);mq.position.set(1.55,0.12,1.55);
    P(mq,bx(0.7,0.38,0.7),0xf3ecdf,0,0.19,0);K.tajug(mq,0.88,2,0x0a6b3c,0.38,lod);
    if(lod===0){var ms=[];
      for(var k=0;k<16;k++)ms.push(mtx((r()-0.5)*0.4,0.16,-1.8+k*0.24,0,1));
      inst(g,comp(function(n){P(n,bx(0.3,0.03,0.16),0xd9d2c3,0,0,0);}),ms);}
    return{g:g,h:1.55,r:2.5};};
  /* Taman Balekambang: park disc, pond, canopy trees, pavilion */
  B.tamanbalekambang=function(lod,seed){var g=G(),r=rng(seed||57);
    pad(g,2.5,2.3,0x6fc85a,seed,0.14);
    K.water(g,1.05,0.75,0x2bb8d6,0.2,seed+1,lod).position.set(-0.55,0.2,0.35);
    var pv=K.joglo(g,1.15,0.9,0x5b3a1e,0xf3e5cf,lod,true);
    pv.position.set(1.15,0.14,-0.75);
    soBanyan(g,-1.55,-1.15,1.0,lod);soBanyan(g,1.6,0.95,0.85,lod);
    if(lod<2){K.scatterTrees(g,lod===0?16:8,2.3,2.05,function(x,z){
        return Math.hypot(x+0.55,z-0.35)<1.25||Math.hypot(x-1.15,z+0.75)<0.95;},
        seed,lod,0,0.14);
      var dk=P(g,bx(1.1,0.05,0.4),0xa07850,-0.55,0.26,1.25);
      K.boat(g,-0.55,0.35,0.5,0xffc531,lod,0.62);
      for(var k=0;k<(lod===0?5:2);k++)K.lamp(g,-1.8+k*0.9,1.75,0.42);}
    return{g:g,h:1.7,r:2.5};};
  /* Candi Sukuh: squat truncated stepped pyramid, stair slot, turtle altars */
  B.sukuh=function(lod,seed){var g=G(),r=rng(seed||58);
    pad(g,2.5,2.3,0x7cc96a,seed);
    var ST=0x8a8478,STL=0xa39a8a;
    /* three terraces, then the flat-topped pyramid body */
    [[3.6,2.9,0.22],[3.1,2.45,0.22],[2.6,2.05,0.22]].forEach(function(q,i){
      P(g,bx(q[0],q[2],q[1]),i%2?ST:STL,0,0.12+q[2]/2+i*0.22,-0.15);});
    var py=G(g);py.position.set(0,0.78,-0.35);
    var tiers=lod===0?6:4;
    for(var i=0;i<tiers;i++){var t=i/tiers;
      P(py,bx(2.15*(1-t*0.52),0.24,1.7*(1-t*0.52)),i%2?STL:ST,0,0.12+i*0.24,0);}
    P(py,bx(1.15,0.12,0.95),STL,0,0.12+tiers*0.24,0);
    if(lod<2)P(py,bx(0.5,0.3,0.4),ST,0,0.36+tiers*0.24,-0.1);
    /* narrow stair slot up the front face */
    K.stairs(g,0,1.15,0,lod===0?12:6,0.42,0.11,0.13,STL);
    /* stone turtle altars + guardian pair in front */
    [-0.85,0.85].forEach(function(px){
      var tu=G(g);tu.position.set(px,0.12,1.25);
      P(tu,sp(0.3,lod===0?14:8,lod===0?10:6),ST,0,0.16,0).scale.set(1,0.55,1.25);
      P(tu,sp(0.13,8,6),STL,0,0.2,0.42);
      P(tu,bx(0.55,0.08,0.75),STL,0,0.04,0);});
    if(lod<2){[-1.5,1.5].forEach(function(px){
        var gd=G(g);gd.position.set(px,0.12,0.95);
        P(gd,bx(0.34,0.62,0.34),ST,0,0.31,0);
        P(gd,sp(0.19,lod===0?12:8,8),STL,0,0.78,0);});
      K.scatterTrees(g,lod===0?14:7,2.35,2.1,function(x,z){
        return Math.abs(x)<2.0&&z<1.5;},seed,lod,0.35,0.12);
      K.rocks(g,lod===0?10:5,2.2,1.9,0x8d8378,seed+2,lod,0.05,0.14,0.1);}
    return{g:g,h:2.55,r:2.5};};
  /* Candi Cetho: split gate + long rising terraces, pendopo, cloth accents */
  B.cetho=function(lod,seed){var g=G(),r=rng(seed||59);
    pad(g,2.55,2.35,0x69b84f,seed);
    hill(g,2.3,0.85,2.0,0x5aa64d,lod===0?28:14,seed,0.35,-0.55,0.12);
    var ST=0x8a8478,STL=0xa39a8a;
    var levels=lod===0?9:lod===1?7:5;
    for(var i=0;i<levels;i++){var t=i/(levels-1);
      var lx=-1.75+t*3.3,lz=1.15-t*2.1,ly=0.16+t*1.05;
      P(g,bx(1.05-t*0.35,0.16,0.85-t*0.25),i%2?ST:STL,lx,ly,lz);
      if(i>0&&i%3===0){var pv=K.joglo(g,0.62,0.5,0x3d2b20,0xf3e5cf,lod,true);
        pv.position.set(lx,ly+0.08,lz);pv.scale.setScalar(0.8);}
      if(lod<2&&i%2===0){P(g,bx(0.05,0.34,0.05),0x6b4423,lx+0.42,ly+0.25,lz+0.3);
        P(g,bx(0.2,0.26,0.02),i%4?0xffffff:0xf2c200,lx+0.53,ly+0.34,lz+0.3);}}
    /* monumental candi bentar split gate at the foot */
    var gp=K.gapura(g,1.05,ST,lod,true);gp.position.set(-2.0,0.12,1.45);
    gp.rotation.y=0.65;gp.scale.setScalar(1.25);
    /* summit shrine */
    soSpire(g,1.75,-1.15,0.72,lod,1.28);
    if(lod<2)K.scatterTrees(g,lod===0?16:8,2.4,2.15,function(x,z){
      return Math.abs((z-1.15)+(x+1.75)*0.64)<0.75;},seed,lod,0.5,0.12);
    return{g:g,h:2.6,r:2.55};};
  /* Grojogan Sewu: 81 m cascade in a pine ravine, stairs, macaques */
  B.grojogansewu=function(lod,seed){var g=G(),r=rng(seed||60);
    pad(g,2.55,2.35,0x3f7d3a,seed,0.1);
    hill(g,2.35,1.15,1.5,0x4f8f46,lod===0?30:15,seed,0,-1.15,0.14);
    soFall(g,0,-0.55,2.05,1.7,lod,seed+1);
    /* long stair switchbacks beside the fall */
    if(lod<2){for(var s2=0;s2<3;s2++)
        K.stairs(g,-1.55+s2*0.28,0.95-s2*0.62,s2%2?2.6:0.55,
          lod===0?8:4,0.3,0.09,0.11,0xb9afa0);
      /* tiny macaques on the rocks */
      var mac=[],nm2=lod===0?5:2;
      for(var k=0;k<nm2;k++)mac.push(mtx(-0.9+k*0.45,0.32+(k%2)*0.18,
        0.55+Math.sin(k*2)*0.2,k*1.3,1));
      inst(g,comp(function(n){P(n,sp(0.09,8,6),0x8a7a68,0,0.1,0);
        P(n,sp(0.055,8,6),0xc9b8a3,0,0.24,0.03);
        var tl=P(n,cy(0.012,0.012,0.3,4),0x8a7a68,-0.1,0.16,-0.05);
        tl.rotation.z=0.9;}),mac);
      K.scatterTrees(g,lod===0?20:10,2.45,2.2,function(x,z){
        return Math.abs(x)<1.15&&z>-1.3&&z<1.1;},seed,lod,0.75,0.12);}
    return{g:g,h:2.75,r:2.55};};
  /* Air Terjun Jumog: smaller cascade, picnic lawn (half of Grojogan) */
  B.jumog=function(lod,seed){var g=G(),r=rng(seed||61);
    pad(g,2.45,2.25,0x6fc85a,seed);
    hill(g,2.1,0.8,1.35,0x5aa64d,lod===0?26:13,seed,0,-1.05,0.14);
    soFall(g,-0.35,-0.5,1.15,1.05,lod,seed+1);
    if(lod<2){P(g,bx(1.5,0.04,0.9),0x8fd46a,0.85,0.16,0.85);
      var sc=[0xff5a3c,0xffc531,0x12b5a5];
      for(var k=0;k<(lod===0?4:2);k++)K.umbrella(g,0.35+k*0.42,0.85,sc[k%3]);
      K.scatterTrees(g,lod===0?14:7,2.3,2.05,function(x,z){
        return Math.abs(x+0.35)<0.95&&z>-1.2&&z<0.7||z>0.4&&x>0;},
        seed,lod,0.5,0.12);}
    return{g:g,h:1.85,r:2.45};};
  /* Kebun Teh Kemuning: contour tea bands, tea house, glass bridge line */
  B.kemuning=function(lod,seed){var g=G(),r=rng(seed||62);
    pad(g,2.55,2.3,0x5aa64d,seed);
    hill(g,2.35,0.95,2.0,0x69b84f,lod===0?30:15,seed,0,-0.3,0.1);
    var bands=lod===0?6:4;
    for(var i=0;i<bands;i++){var rr=2.05-i*0.3;
      var ring=new THREE.Mesh(tor(rr,0.09,6,lod===0?44:24),
        cm([0x2e7d4f,0x3f9e4a,0x57b84f][i%3]));
      ring.rotation.x=Math.PI/2;ring.scale.set(1,0.82,1);
      ring.position.set(0,0.32+i*0.17,-0.3);g.add(ring);}
    /* clipped tea bush rows along the contours */
    if(lod<2){var bushes=[],nb=lod===0?90:40;
      for(var k=0;k<nb;k++){var a=r()*Math.PI*2,band=Math.floor(r()*bands),
        br2=2.05-band*0.3;
        bushes.push(mtx(Math.cos(a)*br2,0.42+band*0.17,
          -0.3+Math.sin(a)*br2*0.82,r()*3,0.8+r()*0.5));}
      inst(g,comp(function(n){P(n,ic(0.11,lod===0?1:0),0x2e7d4f,0,0.05,0);}),
        bushes,bushes.map(function(_,i2){
          return[0xffffff,0xd8ffd0,0xbfe8b8][i2%3];}));}
    var th=K.house(g,1.45,1.25,0.85,0.7,0.48,0xfff3e0,0x7c2d12,0.4,lod);
    th.position.y=0.14;
    if(lod<2){/* thin modern glass-bridge line over the tea */
      var br3=P(g,bx(2.3,0.04,0.22),0xbfe9ff,-0.4,1.28,0.75);br3.rotation.y=0.35;
      [-1.25,0.45].forEach(function(px){
        P(g,cy(0.035,0.045,1.15,6),0x8a8f96,px,0.7,0.75+(px+0.4)*0.35);});
      K.scatterTrees(g,lod===0?8:4,2.4,2.1,function(x,z){
        return Math.hypot(x,z+0.3)<2.15;},seed,lod,0.6,0.12);}
    return{g:g,h:1.75,r:2.55};};
  /* Umbul Ponggok: turquoise spring pool, fish, snorkeller, bicycle prop */
  B.ponggok=function(lod,seed){var g=G(),r=rng(seed||63);
    pad(g,2.5,2.3,0x8fd46a,seed);
    /* sandy bottom + raised translucent water block so fish read from above */
    P(g,bx(3.3,0.14,2.1),0xf0dfae,0,0.19,0);
    var water=new THREE.Mesh(bx(3.15,0.5,1.95),
      new THREE.MeshStandardMaterial({color:0x1fc8d8,roughness:0.15,
        transparent:true,opacity:0.55,depthWrite:false}));
    water.position.set(0,0.48,0);g.add(water);
    P(g,bx(3.45,0.1,0.18),0xd9d2c3,0,0.3,1.12);
    P(g,bx(3.45,0.1,0.18),0xd9d2c3,0,0.3,-1.12);
    P(g,bx(0.18,0.1,2.4),0xd9d2c3,-1.72,0.3,0);
    P(g,bx(0.18,0.1,2.4),0xd9d2c3,1.72,0.3,0);
    /* fish school inside the block */
    var fish=[],nf=lod===0?42:lod===1?22:8;
    for(var i=0;i<nf;i++)fish.push(mtx((r()-0.5)*2.8,0.32+r()*0.3,
      (r()-0.5)*1.6,r()*6.3,0.8+r()*0.7));
    inst(g,comp(function(n){P(n,sp(0.055,8,6),0xffb020,0,0,0).scale.set(1.6,0.8,0.6);
      var tl=P(n,co(0.045,0.07,5),0xff7a00,-0.11,0,0,0,0,Math.PI/2);}),
      fish,fish.map(function(_,i2){
        return[0xffffff,0xffe0b2,0xd8f2fb][i2%3];}));
    /* underwater photo props: bicycle + vespa silhouettes on the floor */
    if(lod<2){var bike=G(g);bike.position.set(-0.85,0.3,0.35);
      bike.rotation.y=0.5;
      [-0.22,0.22].forEach(function(px){
        var wh=new THREE.Mesh(tor(0.14,0.018,5,lod===0?18:10),cm(0x374151));
        wh.position.set(px,0.14,0);bike.add(wh);});
      var fr=P(bike,bx(0.44,0.03,0.03),0xd62828,0,0.26,0);fr.rotation.z=0.18;
      P(bike,bx(0.03,0.2,0.03),0x374151,0.24,0.32,0);
      var ves=G(g);ves.position.set(0.95,0.26,-0.4);ves.rotation.y=-0.7;
      P(ves,bx(0.5,0.2,0.2),0x12b5a5,0,0.14,0);
      P(ves,bx(0.08,0.34,0.18),0x0e7c8c,0.24,0.3,0);
      [-0.18,0.2].forEach(function(px){
        P(ves,cy(0.09,0.09,0.05,10),0x2b2b2b,px,0.05,0,0,Math.PI/2);});
      /* snorkeller on the surface */
      var sn=G(g);sn.position.set(0.25,0.76,0.45);sn.rotation.y=0.8;
      P(sn,sp(0.09,8,6),0xf2c49b,0.3,0,0);
      P(sn,bx(0.55,0.09,0.16),0xff5a3c,-0.05,0,0);
      P(sn,cy(0.018,0.018,0.24,5),0xffc531,0.36,0.1,0.06);
      var sc=[0xff5a3c,0xffc531,0x12b5a5,0xff8fab];
      for(var k=0;k<(lod===0?4:2);k++)
        K.umbrella(g,-1.5+k*0.95,1.55,sc[k%4]);
      K.scatterTrees(g,lod===0?10:5,2.35,2.1,function(x,z){
        return Math.abs(x)<1.95&&Math.abs(z)<1.35;},seed,lod,0,0.12);}
    return{g:g,h:1.15,r:2.5};};
  /* Candi Plaosan: TWIN temples on one podium, slender stupa rows */
  B.plaosan=function(lod,seed){var g=G(),r=rng(seed||64);
    pad(g,2.55,2.3,0x8fd46a,seed);
    P(g,bx(3.9,0.24,2.2),0xa39a8a,0,0.24,0);
    P(g,bx(4.15,0.12,2.45),0x8a8478,0,0.12,0);
    soSpire(g,-0.95,-0.1,1.35,lod,0.36);
    soSpire(g,0.95,-0.1,1.35,lod,0.36);
    /* rows of slender stupas around the podium */
    var stupas=[],ns=lod===0?26:lod===1?16:8;
    for(var i=0;i<ns;i++){var t=i/(ns-1);
      stupas.push(mtx(-1.85+t*3.7,0.12,1.5,0,0.85));
      if(lod<2)stupas.push(mtx(-1.85+t*3.7,0.12,-1.5,0,0.85));}
    inst(g,soStupaGeo(lod),stupas);
    if(lod<2){[-1.95,1.95].forEach(function(px){
        var gd=G(g);gd.position.set(px,0.12,0.95);
        P(gd,bx(0.36,0.66,0.36),0x8a8478,0,0.33,0);
        P(gd,sp(0.2,lod===0?12:8,8),0xa39a8a,0,0.82,0);});
      K.stairs(g,0,1.15,0,lod===0?5:3,0.55,0.09,0.12,0xa39a8a);
      K.scatterTrees(g,lod===0?8:4,2.4,2.1,function(x,z){
        return Math.abs(x)<2.2&&Math.abs(z)<1.75;},seed,lod,0,0.12);}
    return{g:g,h:2.6,r:2.55};};
  /* Candi Sewu: Buddhist mandala, central shrine + concentric rings */
  B.sewu=function(lod,seed){var g=G(),r=rng(seed||65);
    pad(g,2.6,2.4,0x8fd46a,seed);
    var court=new THREE.Mesh(cy(2.25,2.35,0.14,lod===0?40:20),cm(0xd9d2b8));
    court.position.y=0.16;g.add(court);
    soSpire(g,0,-0.15,1.5,lod,0.22);
    /* concentric rings of small shrines (249 in reality) */
    var ring=[],rings=lod===0?[0.95,1.45,1.95]:lod===1?[1.05,1.65]:[1.35];
    rings.forEach(function(rr,ri){
      var n=Math.round(rr*(lod===0?13:9));
      for(var i=0;i<n;i++){var a=i/n*Math.PI*2+ri*0.24;
        ring.push(mtx(Math.cos(a)*rr,0.22,-0.15+Math.sin(a)*rr*0.92,
          -a,1.05-ri*0.16));}});
    inst(g,comp(function(n){var ST=0x8f887d,STL=0xa8a196;
      P(n,bx(0.34,0.14,0.34),STL,0,0.07,0);
      P(n,bx(0.26,0.3,0.26),ST,0,0.29,0);
      P(n,cy(0.02,0.13,0.3,7),STL,0,0.59,0);}),ring);
    /* twin Dvarapala guardians at the east gate */
    [-0.55,0.55].forEach(function(pz){
      var gd=G(g);gd.position.set(2.15,0.12,pz);
      P(gd,bx(0.42,0.78,0.42),0x7d766c,0,0.39,0);
      P(gd,sp(0.24,lod===0?12:8,8),0x8f887d,0,0.98,0);
      if(lod<2)P(gd,bx(0.1,0.5,0.1),0x6c655b,0.28,0.4,0);});
    if(lod<2)K.scatterTrees(g,lod===0?10:5,2.5,2.25,function(x,z){
      return Math.hypot(x,z+0.15)<2.35;},seed,lod,0,0.12);
    return{g:g,h:2.45,r:2.6};};
  /* Candi Prambanan: Shiva 47 m centre, Brahma/Vishnu 33 m, pervara ring */
  B.prambanan=function(lod,seed){var g=G(),r=rng(seed||66);
    pad(g,2.6,2.4,0x7cc96a,seed);
    P(g,bx(3.6,0.18,3.2),0xb8b09a,0,0.2,0);
    soSpire(g,0,-0.25,1.95,lod,0.28);
    soSpire(g,-1.25,0.35,1.38,lod,0.28);
    soSpire(g,1.25,0.35,1.38,lod,0.28);
    if(lod<2){soSpire(g,-0.65,1.05,0.8,lod,0.28);
      soSpire(g,0.65,1.05,0.8,lod,0.28);}
    /* ring of small pervara shrines, some ruined */
    var per=[],np=lod===0?36:lod===1?22:10;
    for(var i=0;i<np;i++){var a=i/np*Math.PI*2;
      per.push(mtx(Math.cos(a)*2.05,0.12,Math.sin(a)*1.85,-a,
        i%5===4?0.45:0.8));}
    inst(g,comp(function(n){var ST=0x8f887d,STL=0xa8a196;
      P(n,bx(0.32,0.14,0.32),STL,0,0.07,0);
      P(n,bx(0.24,0.32,0.24),ST,0,0.3,0);
      P(n,cy(0.02,0.12,0.34,7),STL,0,0.63,0);}),per);
    if(lod<2)K.scatterTrees(g,lod===0?10:5,2.5,2.3,function(x,z){
      return Math.abs(x)<2.25&&Math.abs(z)<2.0;},seed,lod,0,0.12);
    return{g:g,h:3.15,r:2.6};};
  /* Rawa Jombor: reservoir, floating raft warungs, Bukit Sidoguro gazebo */
  B.rawajombor=function(lod,seed){var g=G(),r=rng(seed||67);
    pad(g,2.6,2.35,0x7cc96a,seed,0.1);
    K.water(g,1.85,1.45,0x1d9fd1,0.16,seed+1,lod).position.set(-0.35,0.16,0.15);
    hill(g,1.15,0.95,1.0,0x5aa64d,lod===0?26:13,seed,1.65,-0.95,0.14);
    var gz=G(g);gz.position.set(1.65,0.92,-0.95);
    P(gz,cy(0.3,0.34,0.08,10),0xa07850,0,0.04,0);
    var grf=P(gz,new THREE.ConeGeometry(0.42,0.3,4),0xc2410c,0,0.42,0,Math.PI/4);
    if(lod<2)[-0.2,0.2].forEach(function(px){
      P(gz,cy(0.025,0.025,0.3,5),0x6b4423,px,0.2,px);});
    /* floating warung rafts with little roofs */
    var rafts=lod===0?6:3,sc=[0xff5a3c,0xffc531,0x12b5a5,0xff8fab];
    for(var i=0;i<rafts;i++){var a=i/rafts*Math.PI*1.5+0.4;
      var rx=-0.35+Math.cos(a)*1.15,rz=0.15+Math.sin(a)*0.9;
      var rf2=G(g);rf2.position.set(rx,0.18,rz);rf2.rotation.y=a;
      P(rf2,bx(0.55,0.05,0.42),0xb08a54,0,0.02,0);
      P(rf2,bx(0.4,0.22,0.3),0xfff3e0,0,0.16,0);
      P(rf2,bx(0.5,0.04,0.4),sc[i%4],0,0.32,0);}
    if(lod<2){K.boat(g,-1.15,0.75,0.7,0xff8a3c,lod,0.7);
      K.boat(g,0.35,-0.55,-0.4,0x0e7c8c,lod,0.62);
      K.scatterTrees(g,lod===0?12:6,2.45,2.2,function(x,z){
        return Math.hypot(x+0.35,z-0.15)<1.9||Math.hypot(x-1.65,z+0.95)<0.8;},
        seed,lod,0.2,0.12);}
    return{g:g,h:1.65,r:2.6};};
  /* ===== Surabaya-Madura-Lamongan-Tuban (research 2026-12-24) =====
     Wide panorama heroes: Suramadu red cable fans tallest, then Al-Akbar
     minaret, Sembilangan lighthouse, Tugu Pahlawan fluted spike, Kenjeran
     Kwan Im. Ampel = dark tiered tajuk roof, NOT a dome. No Kwan Kong
     giant statue at Tuban (collapsed 2020): crab gate + temple instead. */
  function sbSeg(g,a,b,thick,col){var A=new THREE.Vector3(a[0],a[1],a[2]),
    Bv=new THREE.Vector3(b[0],b[1],b[2]),d=Bv.clone().sub(A),L=d.length();
    var m=P(g,cy(thick,thick,L,6),col,(A.x+Bv.x)/2,(A.y+Bv.y)/2,(A.z+Bv.z)/2);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());return m;}
  function sbCrab(g,x,y,z,s,col,ry){var c=G(g);c.position.set(x,y,z);
    c.rotation.y=ry||0;c.scale.setScalar(s);
    var bd=P(c,sp(0.62,14,10),col,0,0.42,0);bd.scale.set(1.25,0.62,0.9);
    [-1,1].forEach(function(sd){
      var arm=P(c,cy(0.09,0.13,0.85,7),col,sd*0.85,0.62,0.28);arm.rotation.z=sd*-0.9;
      var claw=P(c,sp(0.34,12,9),col,sd*1.28,1.02,0.3);claw.scale.set(0.75,1.15,0.55);
      var pin=P(c,co(0.16,0.5,8),col,sd*1.42,1.42,0.3);pin.rotation.z=sd*-0.45;
      for(var i=0;i<3;i++){var leg=P(c,cy(0.045,0.06,0.95,6),col,
        sd*(0.72+i*0.16),0.22,-0.18-i*0.24);leg.rotation.z=sd*1.05;
        leg.rotation.x=0.25*i;}
      P(c,cy(0.03,0.03,0.3,5),0x7c2d12,sd*0.22,0.86,0.42);
      P(c,sp(0.07,8,6),0x1f2937,sd*0.22,1.03,0.42);});
    return c;}
  function sbDragon(g,x,z,ry,s,col){var d=G(g);d.position.set(x,0.12,z);
    d.rotation.y=ry||0;d.scale.setScalar(s);
    for(var i=0;i<6;i++){var t=i/5,seg=P(d,sp(0.17-t*0.07,10,8),col||0x1f9d63,
      -0.75+t*1.35,0.22+Math.sin(t*Math.PI)*0.34,Math.sin(t*4.2)*0.16);
      seg.scale.set(1.25,0.85,0.85);}
    var hd=P(d,bx(0.34,0.26,0.3),col||0x1f9d63,0.78,0.62,0);
    P(d,bx(0.3,0.13,0.22),0xf2c200,1.02,0.52,0);
    [-1,1].forEach(function(sd){
      var horn=P(d,co(0.05,0.34,6),0xf2c200,0.66,0.92,sd*0.13);
      horn.rotation.z=-0.5;P(d,sp(0.05,7,6),0xffffff,0.9,0.72,sd*0.16);
      var leg=P(d,cy(0.05,0.06,0.4,6),col||0x1f9d63,0.45,0.2,sd*0.2);
      leg.rotation.x=sd*0.5;});
    var tail=P(d,co(0.13,0.5,7),0xf2c200,-0.95,0.42,0);tail.rotation.z=1.9;
    return d;}
  function sbFish(g,x,y,z,s,col,ry,tilt){var f=G(g);f.position.set(x,y,z);
    f.rotation.y=ry||0;f.rotation.z=tilt||0;f.scale.setScalar(s);
    var bd=P(f,sp(0.55,14,10),col,0,0,0);bd.scale.set(1.7,0.62,0.34);
    var tl=P(f,co(0.34,0.62,8),col,-1.05,0.05,0);tl.rotation.z=1.35;tl.scale.z=0.22;
    var fin=P(f,co(0.2,0.42,7),col,-0.05,0.36,0);fin.scale.z=0.2;
    P(f,sp(0.06,7,6),0x1f2937,0.72,0.1,0.15);P(f,sp(0.06,7,6),0x1f2937,0.72,0.1,-0.15);
    return f;}
  function sbBull(g,x,z,ry,s,blanket){var b=G(g);b.position.set(x,0.14,z);
    b.rotation.y=ry||0;b.scale.setScalar(s);
    var bd=P(b,sp(0.52,14,10),0x8a5a34,0,0.62,0);bd.scale.set(1.45,0.85,0.72);
    P(b,bx(0.72,0.1,0.62),blanket,-0.05,1.02,0);
    var hd=P(b,bx(0.42,0.36,0.34),0x7a4a28,0.85,0.72,0);
    P(b,bx(0.24,0.2,0.26),0xd9b48c,1.12,0.6,0);
    [-1,1].forEach(function(sd){
      var horn=P(b,tor(0.2,0.035,6,12,Math.PI*0.85),0xf3e5cf,0.8,0.98,sd*0.2);
      horn.rotation.set(sd*0.4,0,sd>0?2.4:0.7);
      P(b,sp(0.09,8,6),0xffc531,0.72,1.12,sd*0.24);
      var ear=P(b,sp(0.11,8,6),0x7a4a28,0.68,0.82,sd*0.3);ear.scale.set(0.7,0.4,1.1);});
    [[0.48,0.22,0.7],[0.48,-0.22,-0.55],[-0.5,0.22,-0.65],[-0.5,-0.22,0.6]]
      .forEach(function(q){var leg=P(b,cy(0.06,0.045,0.72,7),0x7a4a28,q[0],0.34,q[1]);
        leg.rotation.z=q[2];P(b,sp(0.055,7,6),GOLD,q[0]+0.12,0.16,q[1]);});
    var tail=P(b,cy(0.025,0.04,0.7,6),0x6b4423,-0.82,0.72,0);tail.rotation.z=0.65;
    P(b,sp(0.09,8,6),0x3d2b20,-1.02,0.42,0);
    return b;}
  function sbOnion(g,x,y,z,s,col){var o=G(g);o.position.set(x,y,z);o.scale.setScalar(s);
    P(o,cy(0.52,0.58,0.22,16),0xf3ecdf,0,0.1,0);
    var d=P(o,sp(0.62,18,13),col,0,0.62,0);d.scale.y=1.18;
    P(o,co(0.16,0.5,10),col,0,1.5,0);P(o,sp(0.07,8,6),GOLD,0,1.82,0);
    P(o,cy(0.02,0.02,0.3,6),GOLD,0,1.95,0);return o;}
  function sbTempleRoof(g,x,y,z,w,col){var r=G(g);r.position.set(x,y,z);
    var rf=P(r,new THREE.ConeGeometry(w*0.78,w*0.34,4),col,0,w*0.17,0,Math.PI/4);
    rf.scale.z=0.72;
    [-1,1].forEach(function(sd){var tip=P(r,co(w*0.09,w*0.3,6),0xf2c200,
      sd*w*0.52,w*0.3,0);tip.rotation.z=sd*-0.85;});
    P(r,bx(w*0.5,w*0.07,w*0.12),0xd62828,0,w*0.36,0);
    return r;}
  /* Tugu Pahlawan: white fluted inverted nail, 10 grooves, lawn disc */
  B.tugupahlawan=function(lod,seed){var g=G();
    pad(g,2.55,2.35,0x7cc96a,seed);P(g,cy(1.55,1.65,0.1,28),0x8fd46a,0,0.16,0);
    P(g,bx(3.6,0.05,0.7),0xe5d9bf,0,0.14,1.45);
    var t=G(g);t.position.set(0,0.18,-0.35);
    P(t,cy(0.62,0.78,0.34,lod===0?24:14),0xe8e1d3,0,0.17,0);
    var spike=P(t,cy(0.1,0.34,2.35,lod===0?30:16),0xf8f6f0,0,1.5,0);
    var ribs=lod===2?5:10;
    for(var i=0;i<ribs;i++){var a=i/ribs*Math.PI*2;
      sbSeg(t,[Math.cos(a)*0.36,0.36,Math.sin(a)*0.36],
        [Math.cos(a)*0.12,2.62,Math.sin(a)*0.12],0.028,0xd9d2c3);}
    P(t,sp(0.09,10,8),0xff3b30,0,2.78,0);
    if(lod<2){[-0.5,0,0.5].forEach(function(px){
        var tr=P(t,co(0.07,0.42,6),GOLD,px*0.7,0.55,0.62);});
      var mus=G(g);mus.position.set(-1.45,0.14,-1.25);
      P(mus,bx(1.5,0.5,0.8),0xf3ecdf,0,0.25,0);
      var mr=P(mus,new THREE.ConeGeometry(1.05,0.4,4),0x374151,0,0.7,0,Math.PI/4);
      mr.scale.z=0.6;
      K.flag(g,1.7,1.35,0.95,0xff3b30);K.flag(g,-1.7,1.35,0.95,0xff3b30);
      K.scatterTrees(g,lod===0?12:6,2.4,2.2,function(x,z){
        return Math.hypot(x,z+0.35)<1.5||z>1.0;},seed,lod,0,0.12);}
    return{g:g,h:3.15,r:2.55};};
  /* House of Sampoerna: cream colonial, tall colonnade, side wings */
  B.sampoerna=function(lod,seed){var g=G();
    pad(g,2.55,2.3,0xdcead2,seed);P(g,bx(4.5,0.05,3.9),0xe9dfc9,0,0.13,0);
    var CR=0xf7ead2,RF=0xa85438;
    var main=G(g);main.position.set(0,0.14,-0.55);
    P(main,bx(2.3,1.05,1.25),CR,0,0.52,0);
    var rf=P(main,new THREE.ConeGeometry(1.75,0.62,4),RF,0,1.36,0,Math.PI/4);
    rf.scale.set(1,1,0.58);
    var nc=lod===0?7:5;
    for(var i=0;i<nc;i++){var px=(i/(nc-1)-0.5)*2.0;
      P(main,cy(0.055,0.065,0.95,8),0xffffff,px,0.48,0.78);
      P(main,bx(0.16,0.07,0.16),0xe5d9bf,px,0.99,0.78);}
    P(main,bx(2.35,0.1,0.34),0xffffff,0,1.06,0.78);
    if(lod<2)for(var w2=0;w2<5;w2++)
      P(main,bx(0.2,0.42,0.03),0x3a2a20,(w2-2)*0.42,0.5,0.64);
    [-1,1].forEach(function(sd){var wing=G(g);
      wing.position.set(sd*1.78,0.14,-0.45);
      P(wing,bx(1.05,0.72,1.05),CR,0,0.36,0);
      var wr=P(wing,new THREE.ConeGeometry(0.82,0.44,4),RF,0,0.94,0,Math.PI/4);
      wr.scale.z=0.85;
      if(lod<2)P(wing,bx(0.22,0.36,0.03),0x3a2a20,0,0.36,0.54);});
    P(g,bx(3.4,0.04,1.15),0x8fd46a,0,0.15,1.25);
    if(lod<2){K.fence(g,[[-1.9,1.85],[1.9,1.85]],0.22,0xffffff,0.32,lod);
      [-1.35,1.35].forEach(function(px){K.tree(g,px,1.25,0.75,0x3f9e4a,"round");});
      K.lamp(g,-0.8,1.7,0.5);K.lamp(g,0.8,1.7,0.5);}
    return{g:g,h:2.0,r:2.55};};
  /* Kebun Binatang Surabaya: gate, elephant, giraffe */
  B.kbs=function(lod,seed){var g=G(),r=rng(seed||71);
    pad(g,2.55,2.3,0x7cc96a,seed);P(g,bx(4.4,0.05,3.8),0xbfe3a8,0,0.13,0);
    [-1,1].forEach(function(sd){P(g,bx(0.34,1.05,0.34),0x0e7c8c,sd*1.05,0.66,1.35);
      P(g,sp(0.17,10,8),0xffc531,sd*1.05,1.3,1.35);});
    P(g,bx(2.6,0.3,0.3),0x12b5a5,0,1.32,1.35);
    var ele=G(g);ele.position.set(-0.95,0.14,0.1);ele.rotation.y=0.5;
    var eb=P(ele,sp(0.52,14,10),0x9aa3ab,0,0.62,0);eb.scale.set(1.3,0.92,0.82);
    P(ele,sp(0.34,12,9),0xa8b0b8,0.68,0.78,0);
    var trunk=P(ele,cy(0.07,0.11,0.72,8),0x9aa3ab,0.98,0.42,0);trunk.rotation.z=0.3;
    [-1,1].forEach(function(sd){var ear=P(ele,sp(0.24,10,8),0x8a939c,0.5,0.85,sd*0.3);
      ear.scale.set(0.5,1,1.1);});
    [[-0.36,-0.24],[0.36,-0.24],[-0.36,0.24],[0.36,0.24]].forEach(function(q){
      P(ele,cy(0.1,0.12,0.58,8),0x8a939c,q[0],0.29,q[1]);});
    var gir=G(g);gir.position.set(1.15,0.14,-0.55);gir.rotation.y=-0.6;
    var gb=P(gir,sp(0.44,13,10),0xf2c14e,0,0.92,0);gb.scale.set(1.3,0.85,0.7);
    var neck=P(gir,cy(0.11,0.16,1.05,9),0xf2c14e,0.62,1.5,0);neck.rotation.z=-0.42;
    P(gir,bx(0.42,0.24,0.26),0xf2c14e,0.98,2.02,0);
    [-1,1].forEach(function(sd){P(gir,cy(0.03,0.03,0.24,6),0x8a5a34,0.86,2.24,sd*0.1);
      P(gir,sp(0.055,7,6),0x8a5a34,0.86,2.38,sd*0.1);});
    [[-0.34,-0.18],[0.34,-0.18],[-0.34,0.18],[0.34,0.18]].forEach(function(q){
      P(gir,cy(0.055,0.045,0.92,7),0xe0a83e,q[0],0.46,q[1]);});
    if(lod<2){for(var i=0;i<(lod===0?10:6);i++)
        P(g,sp(0.09,8,6),0xb87333,1.15+(r()-0.5)*0.8,0.95+(r()-0.5)*0.4,
          -0.55+(r()-0.5)*0.5);
      K.fence(g,[[-2.0,-1.5],[2.0,-1.5]],0.3,0x8a5a34,0.4,lod);
      K.scatterTrees(g,lod===0?14:7,2.4,2.15,function(x,z){
        return Math.hypot(x+0.95,z-0.1)<1.2||Math.hypot(x-1.15,z+0.55)<1.0||z>1.0;},
        seed,lod,0,0.12);}
    return{g:g,h:2.65,r:2.55};};
  /* Surabaya North Quay / Tanjung Perak: cranes, containers, ship */
  B.northquay=function(lod,seed){var g=G();
    seaPatch(g,2.6,2.35,0x17a8c9,lod,seed);
    P(g,bx(4.7,0.22,1.9),0x9aa0a3,0,0.2,-1.15);
    var term=G(g);term.position.set(-1.35,0.31,-1.35);
    P(term,bx(1.7,0.62,0.85),0xf3ecdf,0,0.31,0);
    var trf=P(term,new THREE.ConeGeometry(1.25,0.4,4),0x0e7c8c,0,0.82,0,Math.PI/4);
    trf.scale.z=0.55;
    if(lod<2)for(var i=0;i<5;i++)
      P(term,bx(0.2,0.3,0.03),0x9fd9f2,-0.6+i*0.3,0.34,0.44);
    var contC=[0xd9534f,0x2f7fe0,0x2fbf71,0xff8a3c,0x7c5cd6];
    for(var ci=0;ci<(lod===0?15:9);ci++)
      P(g,bx(0.58,0.24,0.28),contC[ci%5],0.55+(ci%3)*0.66,
        0.43+Math.floor(ci/3)%2*0.25,-1.55+Math.floor(ci/6)*0.42);
    [0.75,1.85].forEach(function(cx){
      [-0.32,0.32].forEach(function(off){
        P(g,bx(0.09,1.5,0.09),0xe8e8e8,cx+off,1.05,-0.75);
        P(g,bx(0.09,1.5,0.09),0xe8e8e8,cx+off,1.05,-1.45);});
      P(g,bx(0.1,0.1,1.7),0xff8a3c,cx,1.84,-0.85);
      P(g,bx(0.86,0.09,0.09),0xe8e8e8,cx,1.8,-1.45);
      sbSeg(g,[cx,1.8,-0.2],[cx,1.05,-0.2],0.018,0x374151);
      P(g,bx(0.5,0.2,0.26),0x2f7fe0,cx,0.92,-0.2);});
    var ship=G(g);ship.position.set(0.35,0.1,0.95);ship.rotation.y=-0.12;
    var hull=P(ship,bx(3.5,0.42,0.78),0x374151,0,0.18,0);
    var bow=P(ship,co(0.4,0.85,4),0x374151,2.05,0.18,0);bow.rotation.z=-Math.PI/2;
    bow.scale.z=0.95;
    for(var si=0;si<(lod===0?8:5);si++)
      P(ship,bx(0.52,0.24,0.6),contC[si%5],-1.25+(si%4)*0.6,
        0.52+Math.floor(si/4)*0.25,0);
    P(ship,bx(0.55,0.72,0.62),0xffffff,-1.75,0.72,0);
    P(ship,bx(0.4,0.18,0.5),0x9fd9f2,-1.75,0.95,0);
    if(lod<2)K.boat(g,-1.8,1.25,0.7,0xff5a3c,lod,0.75);
    return{g:g,h:2.15,r:2.6};};
  /* Bukit Jaddih: white stepped limestone cliffs, turquoise pool */
  B.bukitjaddih=function(lod,seed){var g=G(),r=rng(seed||73);
    pad(g,2.55,2.3,0xd9c98a,seed);
    var WH=0xf5f0e2,WH2=0xe9e1cc;
    [[3.9,0.5,2.2,-0.3,-0.85],[3.3,0.5,1.8,-0.45,-0.95],[2.6,0.5,1.45,-0.6,-1.0],
     [1.9,0.48,1.1,-0.75,-1.05],[1.25,0.46,0.8,-0.9,-1.08]].forEach(function(q,qi){
      P(g,bx(q[0],q[1],q[2]),qi%2?WH2:WH,q[3],0.32+qi*0.48,q[4]);});
    if(lod<2){for(var i=0;i<(lod===0?7:4);i++)
        P(g,bx(0.34,0.42,0.06),0x8a7d6c,-1.9+i*0.52,0.55,-0.18);
      K.rocks(g,lod===0?10:5,2.1,1.9,0xe9e1cc,seed,lod,0.12,0.3,0.14);}
    K.water(g,1.35,0.85,0x14c8d8,0.2,seed+2,lod).position.set(0.75,0.2,0.95);
    P(g,bx(3.1,0.06,0.5),0xe9e1cc,0.35,0.16,1.78);
    if(lod<2){K.scatterTrees(g,lod===0?8:4,2.4,2.15,function(x,z){
        return z<0.35||Math.hypot(x-0.75,z-0.95)<1.35;},seed,lod,0,0.12);
      K.umbrella(g,1.85,1.45,0xff5a3c);}
    return{g:g,h:2.75,r:2.55};};
  /* Gili Labak: white-sand islet, palms, boat */
  B.gililabak=function(lod,seed){var g=G();
    seaPatch(g,2.6,2.35,0x14b8d8,lod,seed);
    var isl=P(g,cy(1.55,1.85,0.34,26),0xf9eec9,0,0.2,0);isl.scale.z=0.8;
    var gr=P(g,cy(1.05,1.3,0.3,22),0x8fd46a,-0.15,0.36,-0.1);gr.scale.z=0.78;
    [[-0.75,-0.45,0.62],[0.25,-0.65,0.55],[0.75,0.15,0.48],[-0.3,0.45,0.5]]
      .forEach(function(q,i){if(lod===2&&i>1)return;
        var p=K.palm(g,q[0],q[1],q[2],lod,i%2?0.3:-0.18);p.position.y=0.42;});
    if(lod<2){K.boat(g,1.55,1.05,-0.7,0xff8a3c,lod,0.95);
      K.umbrella(g,0.95,0.85,0xff5a3c);
      for(var i=0;i<4;i++)P(g,sp(0.09,8,6),i%2?0xffc531:0xff5a3c,
        -1.5+i*0.75,0.16,1.55-Math.abs(i-1.5)*0.18);}
    return{g:g,h:1.75,r:2.6};};
  /* Pulau Bawean: green island, Bawean deer */
  B.bawean=function(lod,seed){var g=G();
    seaPatch(g,2.6,2.35,0x17a8c9,lod,seed);
    var isl=P(g,cy(1.75,2.05,0.36,26),0xf6dc9f,0,0.2,0);isl.scale.z=0.82;
    hill(g,1.55,1.05,1.25,0x5aa64d,lod===0?26:14,seed,-0.25,-0.3,0.16)
      .position.y=0.3;
    hill(g,0.95,0.65,0.8,0x69b84f,lod===0?20:12,seed+3,0.95,0.35,0.16)
      .position.y=0.3;
    var deer=G(g);deer.position.set(0.55,0.42,0.95);deer.rotation.y=-0.7;
    var db=P(deer,sp(0.34,12,9),0xb87333,0,0.42,0);db.scale.set(1.35,0.85,0.7);
    var dn=P(deer,cy(0.07,0.1,0.42,8),0xb87333,0.42,0.72,0);dn.rotation.z=-0.5;
    P(deer,bx(0.3,0.18,0.2),0xc98a4a,0.62,0.92,0);
    [-1,1].forEach(function(sd){
      sbSeg(deer,[0.56,1.0,sd*0.08],[0.44,1.34,sd*0.2],0.022,0x8a5a34);
      sbSeg(deer,[0.5,1.18,sd*0.14],[0.66,1.36,sd*0.24],0.016,0x8a5a34);});
    [[-0.26,-0.13],[0.26,-0.13],[-0.26,0.13],[0.26,0.13]].forEach(function(q){
      P(deer,cy(0.035,0.028,0.44,6),0xa86a30,q[0],0.22,q[1]);});
    if(lod<2){K.scatterTrees(g,lod===0?16:8,1.9,1.55,function(x,z){
        return Math.hypot(x-0.55,z-0.95)<0.75;},seed,lod,0.25,0.4);
      K.boat(g,-1.7,1.15,0.8,0x0e7c8c,lod,0.8);}
    return{g:g,h:2.0,r:2.6};};
  /* Monumen Kapal Selam: KRI Pasopati hull on Kali Mas bank */
  B.monkasel=function(lod,seed){var g=G();
    pad(g,2.55,2.3,0xbfe3a8,seed);
    K.water(g,2.3,0.72,0x1d9fd1,0.16,seed+1,lod).position.set(0,0.16,1.35);
    P(g,bx(4.5,0.06,2.5),0xe5d9bf,0,0.14,-0.55);
    var sub=G(g);sub.position.set(0,0.62,-0.45);sub.rotation.y=0.1;
    var hull=P(sub,cy(0.42,0.42,3.3,lod===0?22:14),0x4b5563,0,0,0,0,0,Math.PI/2);
    var nose=P(sub,sp(0.42,16,12),0x4b5563,1.65,0,0);nose.scale.x=1.25;
    var tail=P(sub,co(0.42,0.85,14),0x374151,-2.0,0,0);tail.rotation.z=Math.PI/2;
    P(sub,bx(0.75,0.62,0.34),0x374151,0.35,0.62,0);
    P(sub,bx(0.85,0.09,0.44),0x2b3440,0.35,0.97,0);
    if(lod<2){[-0.18,0.18].forEach(function(off){
        P(sub,cy(0.028,0.028,0.42,6),0x9aa3ab,0.35+off,1.2,0);});
      for(var i=0;i<7;i++)P(sub,cy(0.055,0.055,0.03,8),0x9fd9f2,
        -1.15+i*0.38,0.12,0.42,0,Math.PI/2);}
    var finV=P(sub,bx(0.5,0.72,0.07),0x374151,-2.15,0.28,0);
    var finH=P(sub,bx(0.5,0.07,0.85),0x374151,-2.15,0,0);
    var prop=P(sub,tor(0.24,0.045,7,16),0xd9a441,-2.48,0,0);prop.rotation.y=Math.PI/2;
    [-1.25,0,1.25].forEach(function(px){
      P(g,bx(0.22,0.5,0.7),0x9aa0a3,px,0.38,-0.45);});
    if(lod<2){K.stairs(g,1.95,0.35,-Math.PI/2,lod===0?6:3,0.5,0.09,0.14,0xd9d2c3);
      K.flag(g,-1.95,-1.45,0.95,0xff3b30);
      K.scatterTrees(g,lod===0?8:4,2.4,2.1,function(x,z){
        return Math.abs(z+0.45)<1.0||z>0.75;},seed,lod,0,0.12);}
    return{g:g,h:1.95,r:2.55};};
  /* Jembatan Suramadu: causeway, twin H-pylons, red cable fans, ship */
  B.suramadu=function(lod,seed){var g=G();
    seaPatch(g,2.65,2.4,0x14a8c9,lod,seed);
    var br=G(g);br.rotation.y=0.62;
    P(br,bx(5.3,0.13,0.62),0xe8e8e8,0,0.78,0);
    P(br,bx(5.3,0.05,0.08),0xffc531,0,0.87,0);
    [-1,1].forEach(function(sd){P(br,bx(5.3,0.16,0.07),0xd9534f,0,0.92,sd*0.3);});
    for(var pi=0;pi<(lod===0?9:6);pi++){var px=-2.4+pi*(4.8/((lod===0?9:6)-1));
      if(Math.abs(Math.abs(px)-1.05)<0.2)continue;
      P(br,cy(0.07,0.09,0.72,8),0xc9ccd1,px,0.4,0);}
    [-1.05,1.05].forEach(function(px){
      [-0.3,0.3].forEach(function(off){
        P(br,bx(0.15,2.55,0.15),0xf3ecdf,px,1.55,off);});
      [1.15,2.05,2.72].forEach(function(py){
        P(br,bx(0.16,0.14,0.78),0xe5d9bf,px,py,0);});
      var nC=lod===0?6:4;
      for(var ci=0;ci<nC;ci++){var t=(ci+1)/(nC+0.5);
        [-0.3,0.3].forEach(function(off){
          sbSeg(br,[px,2.78-t*0.55,off],[px+(px<0?-1:1)*(0.35+t*1.15),0.88,off],
            0.02,0xd62828);
          sbSeg(br,[px,2.78-t*0.55,off],[px+(px<0?1:-1)*(0.3+t*0.72),0.88,off],
            0.02,0xd62828);});}});
    if(lod<2){var vehC=[0xff5a3c,0xffc531,0x2f7fe0,0xffffff];
      for(var vi=0;vi<6;vi++)P(br,bx(0.3,0.13,0.17),vehC[vi%4],
        -2.15+vi*0.85,0.95,vi%2?0.16:-0.16);
      var ship=G(g);ship.position.set(0.9,0.08,1.55);ship.rotation.y=0.35;
      P(ship,bx(1.7,0.3,0.5),0x374151,0,0.14,0);
      P(ship,bx(0.4,0.5,0.42),0xffffff,-0.55,0.52,0);
      P(ship,bx(0.7,0.22,0.44),0xd9534f,0.35,0.42,0);}
    return{g:g,h:3.35,r:2.65};};
  /* Api Tak Kunjung Padam: fenced earth disc, flame tongues */
  B.apitakpadam=function(lod,seed){var g=G(),r=rng(seed||79);
    pad(g,2.45,2.2,0xd9c98a,seed);
    P(g,cy(1.45,1.6,0.22,24),0x8a6a4a,0,0.24,0);
    P(g,cy(1.15,1.3,0.14,22),0x6b4a30,0,0.4,0);
    var nf=lod===0?9:6;
    for(var i=0;i<nf;i++){var a=i/nf*Math.PI*2,d=i===0?0:0.55+r()*0.4,
      fx=Math.cos(a)*d,fz=Math.sin(a)*d*0.85,fh=0.55+r()*0.55;
      var fl=P(g,co(0.17,fh,8),0xff7a00,fx,0.45+fh/2,fz);
      fl.rotation.z=(r()-0.5)*0.35;
      var core=P(g,co(0.09,fh*0.62,7),0xffc531,fx,0.45+fh*0.31,fz);
      core.rotation.z=fl.rotation.z;}
    if(lod<2){K.fence(g,[[-1.75,-1.45],[1.75,-1.45],[1.75,1.45],[-1.75,1.45],
        [-1.75,-1.45]],0.42,0x8a5a34,0.44,lod);
      K.rocks(g,lod===0?10:5,2.0,1.8,0x9c9283,seed,lod,0.1,0.26,0.14);
      var hut=K.joglo(g,0.95,0.75,0x7c2d12,0xf3e5cf,lod,false);
      hut.position.set(-1.75,0.12,1.15);
      K.scatterTrees(g,lod===0?8:4,2.35,2.1,function(x,z){
        return Math.hypot(x,z)<1.85;},seed,lod,0,0.12);}
    return{g:g,h:1.85,r:2.45};};
  /* Sunan Ampel: dark 3-tier tajuk roof, minaret, split gates, lanes */
  B.ampelmasjid=function(lod,seed){var g=G(),r=rng(seed||83);
    pad(g,2.55,2.3,0xd8e8c9,seed);P(g,bx(4.5,0.06,4.0),0xefe9dc,0,0.14,0);
    var m=G(g);m.position.set(-0.35,0.16,-0.55);
    P(m,bx(2.1,0.72,2.1),0xf7f3e8,0,0.36,0);
    if(lod<2)for(var i=0;i<5;i++)
      P(m,bx(0.16,0.44,0.03),0x0a6b3c,-0.8+i*0.4,0.36,1.06);
    K.tajug(m,2.75,3,0x2f2a26,0.7,lod);
    var mn=G(g);mn.position.set(1.55,0.14,-1.25);
    P(mn,cy(0.14,0.2,1.95,lod===0?14:9),0xf7f3e8,0,0.98,0);
    P(mn,cy(0.24,0.24,0.1,12),0x0a6b3c,0,1.72,0);
    P(mn,co(0.22,0.55,10),0x2f2a26,0,2.22,0);
    P(mn,sp(0.06,8,6),GOLD,0,2.58,0);
    var gp=K.gapura(g,0.85,0xb84a2b,lod,true);gp.position.set(-0.35,0.14,1.55);
    if(lod<2)for(var g5=0;g5<4;g5++){var gg=K.gapura(g,0.62-g5*0.07,0xb84a2b,lod,true);
      gg.position.set(-0.35+(g5%2?0.55:-0.55),0.14,1.05-g5*0.42);gg.rotation.y=(g5%2?-0.35:0.35);}
    var tb=G(g);tb.position.set(1.35,0.14,0.95);
    P(tb,bx(0.95,0.34,0.95),0xffffff,0,0.17,0);P(tb,bx(0.7,0.3,0.7),0x0a6b3c,0,0.48,0);
    P(tb,cy(0.3,0.34,0.5,lod===0?14:9),0x8a5a34,-0.75,0.25,0.45);
    if(lod<2){var gp2=K.gapura(g,0.6,0xb84a2b,lod,true);
      gp2.position.set(1.45,0.14,0.75);gp2.rotation.y=-0.5;
      var shopC=[0xfff3e0,0xffe0b2,0xe3f2fd,0xf1e4d3];
      [[-1.95,0.9],[-1.95,0.05],[1.95,-0.15],[1.75,1.65],[-1.7,1.7]]
        .forEach(function(q,qi){K.house(g,q[0],q[1],0.72,0.62,0.5,
          shopC[qi%4],[0xc2410c,0x374151,0x0e7c8c][qi%3],(r()-0.5)*0.5,lod)
          .position.y=0.14;});
      K.scatterTrees(g,lod===0?6:3,2.4,2.15,function(x,z){
        return Math.abs(x+0.35)<1.7&&z<0.9;},seed,lod,0,0.12);}
    return{g:g,h:2.85,r:2.55};};
  /* Kenjeran Sanggar Agung: Kwan Im, twin dragons, gold 4-face shrine */
  B.kenjeran=function(lod,seed){var g=G();
    seaPatch(g,2.6,2.35,0x17a8c9,lod,seed);
    P(g,bx(4.6,0.2,2.1),0xe9dfc9,0,0.2,-1.05);
    var gate=G(g);gate.position.set(-0.55,0.3,-0.75);
    P(gate,bx(1.7,0.32,1.1),0xd9534f,0,0.16,0);
    P(gate,bx(1.35,0.26,0.9),0xf3ecdf,0,0.45,0);
    var kw=G(gate);kw.position.y=0.58;
    var robe=P(kw,cy(0.2,0.52,1.35,lod===0?20:12),0xf8f6f0,0,0.68,0);
    P(kw,sp(0.21,14,11),0xf6e3c8,0,1.58,0);
    P(kw,cy(0.16,0.2,0.2,12),0x2f2a26,0,1.8,0);
    P(kw,sp(0.07,8,6),GOLD,0,1.97,0);
    [-1,1].forEach(function(sd){
      var arm=P(kw,cy(0.07,0.09,0.72,8),0xf8f6f0,sd*0.36,1.05,0.12);
      arm.rotation.z=sd*0.75;
      P(kw,sp(0.09,8,6),0xf6e3c8,sd*0.58,0.78,0.18);});
    P(kw,cy(0.09,0.12,0.3,9),0x12b5a5,0,1.02,0.34);
    sbDragon(g,-1.95,0.55,0.5,0.95,0x1f9d63).position.y=0.28;
    sbDragon(g,0.95,0.65,-2.4,0.95,0x1f9d63).position.y=0.28;
    var shrine=G(g);shrine.position.set(1.65,0.3,-1.25);
    P(shrine,bx(0.85,0.5,0.85),0xd9a441,0,0.25,0);
    P(shrine,bx(0.55,0.62,0.55),GOLD,0,0.8,0);
    [0,1,2,3].forEach(function(side){var a=side*Math.PI/2;
      P(shrine,sp(0.13,9,7),0xf6e3c8,Math.sin(a)*0.3,0.88,Math.cos(a)*0.3);});
    sbTempleRoof(shrine,0,1.12,0,1.15,0xd62828);
    if(lod<2){var temple=G(g);temple.position.set(-1.95,0.3,-1.45);
      P(temple,bx(1.15,0.62,0.85),0xd9534f,0,0.31,0);
      sbTempleRoof(temple,0,0.62,0,1.55,0x374151);
      K.boat(g,1.75,1.35,-0.6,0xff8a3c,lod,0.8);
      for(var i=0;i<5;i++){var mg=P(g,co(0.2,0.55,7),0x2f7d3e,
        -1.9+i*0.85,0.42,1.75);}}
    return{g:g,h:3.05,r:2.6};};
  /* Patung Sura-Baya: shark vs crocodile locked on plinth */
  B.sbyicon=function(lod,seed){var g=G();
    pad(g,2.5,2.25,0xdcead2,seed);
    P(g,cy(1.5,1.7,0.34,24),0xe5d9bf,0,0.3,0);
    P(g,cy(1.18,1.35,0.3,22),0x1d9fd1,0,0.6,0);
    var shark=G(g);shark.position.set(-0.55,1.18,-0.25);shark.rotation.z=0.5;
    shark.rotation.y=0.45;
    var sb=P(shark,sp(0.5,15,11),0x5b7a8c,0,0,0);sb.scale.set(1.85,0.72,0.55);
    var belly=P(shark,sp(0.46,13,10),0xf3f6f8,0.05,-0.14,0);
    belly.scale.set(1.7,0.55,0.48);
    var stl=P(shark,co(0.36,0.75,8),0x5b7a8c,-1.08,0.18,0);
    stl.rotation.z=1.15;stl.scale.z=0.2;
    var sfin=P(shark,co(0.24,0.55,7),0x49687a,-0.1,0.46,0);sfin.scale.z=0.18;
    [-1,1].forEach(function(sd){var pf=P(shark,co(0.18,0.55,7),0x49687a,
        0.35,-0.28,sd*0.34);pf.rotation.x=sd*1.15;pf.scale.z=0.25;
      P(shark,sp(0.055,7,6),0x1f2937,0.72,0.14,sd*0.22);});
    if(lod<2)for(var ti=0;ti<6;ti++)
      P(shark,co(0.035,0.11,5),0xffffff,0.82-ti*0.07,-0.2,0.14-ti*0.05)
        .rotation.x=Math.PI;
    var croc=G(g);croc.position.set(0.62,0.92,0.42);croc.rotation.y=-2.25;
    croc.rotation.z=-0.28;
    var cb=P(croc,sp(0.46,14,10),0x3f7d3a,0,0,0);cb.scale.set(1.9,0.55,0.62);
    P(croc,bx(0.78,0.2,0.34),0x4c8a44,1.05,0.08,0);
    var jaw=P(croc,bx(0.72,0.1,0.3),0x6fae5e,1.02,-0.14,0);jaw.rotation.z=-0.28;
    var ctl=P(croc,co(0.3,0.95,8),0x3f7d3a,-1.2,0.05,0);
    ctl.rotation.z=Math.PI/2+0.25;ctl.scale.z=0.45;
    [-1,1].forEach(function(sd){P(croc,sp(0.08,8,6),0xf2c200,0.72,0.3,sd*0.17);
      [[0.45,0.34],[-0.5,0.34]].forEach(function(q){
        var leg=P(croc,cy(0.07,0.09,0.44,7),0x356b31,q[0],-0.3,sd*q[1]);
        leg.rotation.x=sd*0.6;});});
    if(lod<2){for(var i=0;i<7;i++)
        P(croc,co(0.07,0.16,5),0x2f5d2a,-0.75+i*0.26,0.3,0);
      K.fence(g,[[-2.0,1.7],[2.0,1.7]],0.3,0xffffff,0.4,lod);
      K.scatterTrees(g,lod===0?9:5,2.4,2.15,function(x,z){
        return Math.hypot(x,z)<1.85;},seed,lod,0,0.12);}
    return{g:g,h:2.35,r:2.5};};
  /* Jembatan Merah: red bridge over Kali Mas, Kota Lama shophouses */
  B.jembatanmerah=function(lod,seed){var g=G(),r=rng(seed||89);
    pad(g,2.55,2.3,0xd9d2c3,seed);
    K.water(g,0.95,2.25,0x1d9fd1,0.16,seed+1,lod).position.set(0,0.16,0);
    var br=G(g);br.position.y=0.34;
    P(br,bx(4.1,0.14,0.85),0xd62828,0,0.42,0);
    [-1,1].forEach(function(sd){
      P(br,bx(4.1,0.09,0.09),0xd62828,0,1.02,sd*0.38);
      P(br,bx(4.1,0.07,0.07),0xb91c1c,0,0.72,sd*0.38);
      var nP=lod===0?7:5;
      for(var i=0;i<nP;i++){var px=(i/(nP-1)-0.5)*3.8;
        P(br,bx(0.08,0.62,0.08),0xd62828,px,0.75,sd*0.38);
        if(i<nP-1)sbSeg(br,[px,0.48,sd*0.38],
          [px+3.8/(nP-1),1.0,sd*0.38],0.032,0xb91c1c);}});
    [-1.75,1.75].forEach(function(px){
      P(br,bx(0.4,0.55,1.0),0x9aa0a3,px,0.1,0);});
    var shopC=[0xfff3e0,0xffe0b2,0xf1e4d3,0xe3f2fd];
    [[-1.85,-1.35],[-1.8,1.4],[1.85,-1.4],[1.8,1.35]].forEach(function(q,qi){
      if(lod===2&&qi>1)return;
      K.house(g,q[0],q[1],0.95,0.8,0.68,shopC[qi%4],
        [0xc2410c,0x374151][qi%2],(r()-0.5)*0.4,lod).position.y=0.14;});
    if(lod<2){K.boat(g,0.15,1.55,1.45,0xff8a3c,lod,0.7).position.y=0.14;
      K.lamp(g,-1.35,0.62,0.65);K.lamp(g,1.35,-0.62,0.65);}
    return{g:g,h:1.65,r:2.55};};
  /* Masjid Al-Akbar: turquoise dome + 99 m minaret, south anchor */
  B.alakbar=function(lod,seed){var g=G();
    pad(g,2.55,2.3,0xdcead2,seed);P(g,bx(4.5,0.06,3.9),0xe9f2e4,0,0.14,0);
    var m=G(g);m.position.set(-0.55,0.16,-0.35);
    mosqueDome(m,1.02,0x12a5b8,lod,[]);
    [-1,1].forEach(function(sd){
      var sdome=P(m,sp(0.34,14,10),0x12a5b8,sd*1.02,1.02,0.55);sdome.scale.y=1.05;
      P(m,sp(0.05,7,6),GOLD,sd*1.02,1.45,0.55);});
    var mn=G(g);mn.position.set(1.7,0.14,-0.95);
    P(mn,cy(0.17,0.26,2.9,lod===0?16:10),0xf7f3e8,0,1.45,0);
    [1.15,2.05,2.72].forEach(function(py){
      P(mn,cy(0.27,0.27,0.1,14),0x12a5b8,0,py,0);});
    P(mn,co(0.24,0.62,12),0x0e7c8c,0,3.2,0);
    P(mn,sp(0.07,8,6),GOLD,0,3.58,0);
    if(lod<2){P(g,bx(2.6,0.04,0.7),0x7fd4e8,-0.55,0.17,1.45);
      [-1.85,-1.15,0.05,0.75].forEach(function(px){
        K.palm(g,px,1.05,0.45,lod,0.12).position.y=0.14;});
      K.fence(g,[[-2.05,1.95],[2.05,1.95]],0.2,0xffffff,0.36,lod);}
    return{g:g,h:3.75,r:2.55};};
  /* Karapan Sapi: galloping decorated bull pair, kaleles, jockey */
  B.karapansapi=function(lod,seed){var g=G();
    pad(g,2.6,2.3,0xd9c98a,seed);
    P(g,bx(4.8,0.07,1.65),0xc9a86a,0,0.16,0);
    P(g,bx(4.8,0.03,0.14),0xffffff,0,0.21,0.72);
    P(g,bx(4.8,0.03,0.14),0xffffff,0,0.21,-0.72);
    sbBull(g,0.55,0.42,0,1.0,0xd62828);
    sbBull(g,0.55,-0.42,0,1.0,0x2f7fe0);
    var kal=G(g);kal.position.set(-0.95,0.2,0);
    [-0.42,0.42].forEach(function(off){
      sbSeg(kal,[0,0.42,off],[1.55,0.62,off],0.045,0x8a5a34);
      P(kal,cy(0.3,0.3,0.07,14),0x6b4423,-0.15,0.3,off*1.25,0,Math.PI/2);});
    P(kal,bx(0.55,0.07,1.05),0xa07850,-0.1,0.48,0);
    var jock=G(kal);jock.position.set(-0.12,0.52,0);jock.rotation.z=-0.32;
    P(jock,cy(0.13,0.17,0.52,9),0xff5a3c,0,0.42,0);
    P(jock,sp(0.15,11,9),0xc98a5a,0.08,0.85,0);
    P(jock,cy(0.16,0.18,0.12,10),0x2f2a26,0.08,1.0,0);
    [-1,1].forEach(function(sd){
      var arm=P(jock,cy(0.04,0.05,0.55,7),0xc98a5a,0.3,0.5,sd*0.3);
      arm.rotation.z=-1.05;arm.rotation.x=sd*0.35;
      var leg=P(jock,cy(0.055,0.065,0.5,7),0x374151,-0.05,0.02,sd*0.17);
      leg.rotation.z=0.25;});
    if(lod<2){[-1.95,-1.35].forEach(function(px,i){
        var dust=P(g,ic(0.3,1),0xe9dfc9,px,0.42,i?0.35:-0.3);dust.scale.y=0.6;});
      var flagC=[0xff5a3c,0xffc531,0x12b5a5,0x2f7fe0];
      for(var i=0;i<6;i++){var fx=-2.1+i*0.85;
        P(g,cy(0.022,0.028,1.15,6),0x8a5a34,fx,0.72,1.28);
        var fl=P(g,bx(0.3,0.5,0.02),flagC[i%4],fx+0.16,1.05,1.28);
        fl.rotation.z=0.12;}
      K.scatterTrees(g,lod===0?7:4,2.5,2.15,function(x,z){
        return Math.abs(z)<1.15;},seed,lod,0,0.12);}
    return{g:g,h:2.15,r:2.6};};
  /* Mercusuar Sembilangan: tall white lighthouse, SW Bangkalan coast */
  B.sembilangan=function(lod,seed){var g=G();
    seaPatch(g,2.6,2.35,0x17a8c9,lod,seed);
    var rock=P(g,cy(1.5,1.85,0.4,22),0xd9c98a,-0.55,0.22,-0.45);rock.scale.z=0.85;
    var lh=G(g);lh.position.set(-0.55,0.38,-0.45);
    P(lh,cy(0.34,0.52,2.5,lod===0?20:12),0xf8f6f0,0,1.25,0);
    [0.65,1.35,2.05].forEach(function(py){
      P(lh,cy(0.47-py*0.055,0.47-py*0.055,0.09,16),0xd9534f,0,py,0);});
    if(lod<2)for(var i=0;i<4;i++)
      P(lh,bx(0.13,0.2,0.03),0x374151,0,0.55+i*0.55,0.46-i*0.045);
    P(lh,cy(0.46,0.46,0.1,16),0x374151,0,2.56,0);
    P(lh,cy(0.3,0.3,0.42,14),0xffe9a8,0,2.82,0);
    P(lh,co(0.42,0.42,14),0xd62828,0,3.24,0);
    P(lh,sp(0.07,8,6),GOLD,0,3.52,0);
    var keeper=G(g);keeper.position.set(0.75,0.34,-1.15);
    P(keeper,bx(1.15,0.55,0.85),0xf7ead2,0,0.28,0);
    var kr=P(keeper,new THREE.ConeGeometry(0.88,0.4,4),0xc2410c,0,0.76,0,Math.PI/4);
    kr.scale.z=0.78;
    if(lod<2){K.rocks(g,lod===0?9:5,2.0,1.8,0x9c9283,seed,lod,0.12,0.3,0.12);
      K.boat(g,1.55,1.15,-0.7,0xff8a3c,lod,0.85);
      K.palm(g,0.95,0.15,0.5,lod,0.25).position.y=0.3;}
    return{g:g,h:3.95,r:2.6};};
  /* Masjid Agung Sumenep: tiered roof, eclectic gate, 50 m minaret */
  B.sumenepmosque=function(lod,seed){var g=G();
    pad(g,2.55,2.3,0xdcead2,seed);P(g,bx(4.5,0.06,3.9),0xe9dfc9,0,0.14,0);
    var m=G(g);m.position.set(-0.6,0.16,-0.6);
    P(m,bx(2.0,0.7,2.0),0xf7f3e8,0,0.35,0);
    if(lod<2)for(var i=0;i<5;i++)
      P(m,bx(0.15,0.42,0.03),0x0a6b3c,-0.76+i*0.38,0.35,1.01);
    K.tajug(m,2.6,3,0x4a3628,0.68,lod);
    var mn=G(g);mn.position.set(1.55,0.14,-1.2);
    P(mn,bx(0.52,0.5,0.52),0xe9dfc9,0,0.25,0);
    P(mn,cy(0.15,0.22,2.15,lod===0?16:10),0xf7f3e8,0,1.55,0);
    P(mn,cy(0.27,0.27,0.1,14),0x0a6b3c,0,2.35,0);
    P(mn,co(0.24,0.58,12),0x2f2a26,0,2.7,0);
    P(mn,sp(0.06,8,6),GOLD,0,3.06,0);
    var gate=G(g);gate.position.set(0.15,0.14,1.45);
    [-1,1].forEach(function(sd){
      P(gate,bx(0.34,1.0,0.34),0xf3ecdf,sd*0.72,0.5,0);
      P(gate,bx(0.44,0.14,0.44),0xd9534f,sd*0.72,1.06,0);});
    P(gate,bx(1.95,0.24,0.4),0x0a6b3c,0,1.28,0);
    sbTempleRoof(gate,0,1.4,0,2.0,0xd62828);
    if(lod<2){P(g,bx(3.2,0.34,0.12),0xf3ecdf,-0.6,0.32,1.5);
      K.scatterTrees(g,lod===0?9:5,2.4,2.15,function(x,z){
        return Math.abs(x+0.6)<1.6&&z<0.7||Math.hypot(x-1.55,z+1.2)<0.7;},
        seed,lod,0,0.12);}
    return{g:g,h:3.25,r:2.55};};
  /* Pantai Lombang: white sand, bent cemara udang row */
  B.lombang=function(lod,seed){var g=G(),r=rng(seed||97);
    seaPatch(g,2.6,2.35,0x14b8d8,lod,seed);
    var sand=P(g,cy(2.0,2.3,0.3,26),0xf9eec9,0,0.2,-0.85);sand.scale.z=0.62;
    var nc=lod===0?8:5;
    for(var i=0;i<nc;i++){var px=-1.75+i*(3.5/(nc-1));
      var tr=G(g);tr.position.set(px,0.32,-1.25+Math.sin(i*1.7)*0.18);
      var trunk=P(tr,cy(0.035,0.055,0.85,7),0x8a5a34,0.14,0.42,0);
      trunk.rotation.z=-0.34;
      var crown=P(tr,co(0.34,0.95,9),i%2?0x2f7d3e:0x3f9e4a,0.34,1.15,0);
      crown.rotation.z=-0.22;crown.scale.z=0.7;}
    if(lod<2){K.boat(g,-1.35,1.25,0.6,0xff8a3c,lod,0.9);
      K.boat(g,1.25,1.45,-0.5,0x0e7c8c,lod,0.75);
      K.umbrella(g,0.45,0.35,0xff5a3c);K.umbrella(g,-0.65,0.15,0xffc531);
      K.rocks(g,lod===0?7:4,2.1,1.9,0x6b7280,seed,lod,0.1,0.24,0.12);}
    return{g:g,h:1.95,r:2.6};};
  /* Pantai Camplong: beach crescent, boats, salt-pan grid behind */
  B.camplong=function(lod,seed){var g=G();
    seaPatch(g,2.6,2.35,0x17a8c9,lod,seed);
    var sand=P(g,cy(2.05,2.35,0.3,26),0xf6dc9f,0,0.2,-0.75);sand.scale.z=0.66;
    var saltC=[0xffffff,0xfde8e8,0xe8f4f8,0xfdf3d8];
    for(var gx=0;gx<4;gx++)for(var gz=0;gz<2;gz++)
      P(g,bx(0.82,0.07,0.62),saltC[(gx+gz)%4],-1.55+gx*0.95,0.38,-1.55+gz*0.72);
    [[-1.6,-0.55,0.58],[1.65,-0.6,0.52],[0.2,-0.35,0.46]].forEach(function(q,i){
      if(lod===2&&i>1)return;K.palm(g,q[0],q[1],q[2],lod,i%2?0.3:-0.2)
        .position.y=0.34;});
    if(lod<2){K.boat(g,-1.15,1.3,0.7,0xff5a3c,lod,0.9);
      K.boat(g,1.05,1.5,-0.6,0xffc531,lod,0.8);
      K.umbrella(g,0.65,0.4,0x12b5a5);
      var hut=K.joglo(g,0.9,0.7,0x7c2d12,0xf3e5cf,lod,false);
      hut.position.set(-1.8,0.3,0.55);}
    return{g:g,h:1.8,r:2.6};};
  /* Sunan Giri: hill tomb, tiered cungkup, split gate, stairs */
  B.sunangiri=function(lod,seed){var g=G();
    pad(g,2.5,2.25,0xbfe3a8,seed);
    hill(g,2.15,1.0,1.85,0x69b84f,lod===0?26:14,seed,0,-0.35,0.14)
      .position.y=0.1;
    var cg=G(g);cg.position.set(-0.25,0.92,-0.55);
    P(cg,bx(1.45,0.16,1.45),0xffffff,0,0.08,0);
    P(cg,bx(0.85,0.55,0.85),0xfdfaf2,0,0.42,0);
    K.tajug(cg,1.55,3,0x0a6b3c,0.68,lod);
    var gp=K.gapura(g,0.8,0xb84a2b,lod,true);gp.position.set(0.55,0.14,1.55);
    [-1,1].forEach(function(sd){var dh=G(g);dh.position.set(0.55+sd*0.34,1.02,1.62);
      var hd=P(dh,sp(0.15,10,8),0x1f7a4d,0,0,0);hd.scale.set(0.8,0.9,1.25);
      P(dh,co(0.07,0.3,7),0x2f9e4e,0,0.16,-0.08).rotation.x=-0.5;
      P(dh,sp(0.04,7,6),0xffc531,sd*0.08,0.05,0.14);
      var jaw=P(dh,bx(0.14,0.05,0.3),0xd62828,0,-0.1,0.12);});
    if(lod<2)[[2.9,0.28,1.15],[2.35,0.55,0.55],[1.8,0.82,-0.05]].forEach(function(q){
      P(g,bx(q[0],0.24,0.16),0xf0e9d8,0,q[1],q[2]);
      for(var an=0;an<5;an++)P(g,bx(0.16,0.15,0.03),0xcbbfa5,-q[0]/2+0.35+an*(q[0]-0.7)/4,q[1],q[2]+0.09);});
    K.stairs(g,0.35,1.05,0,lod===0?7:4,0.65,0.11,0.16,0xd9d2c3)
      .position.y=0.14;
    if(lod<2){K.scatterTrees(g,lod===0?16:8,2.35,2.1,function(x,z){
        return Math.hypot(x+0.25,z+0.55)<1.25||Math.abs(x-0.45)<0.55&&z>0.4;},
        seed,lod,0.15,0.35);
      var mq=G(g);mq.position.set(1.55,0.3,-1.15);
      P(mq,bx(0.95,0.48,0.95),0xf3ecdf,0,0.24,0);
      K.tajug(mq,1.15,2,0x4a3628,0.46,lod);}
    return{g:g,h:2.95,r:2.5};};
  /* WBL: giant crab over gate, coaster loop, slides, headland */
  B.wbl=function(lod,seed){var g=G();
    seaPatch(g,2.65,2.4,0x14b8d8,lod,seed);
    var head=P(g,cy(2.05,2.35,0.34,26),0xf6dc9f,0,0.22,-0.55);head.scale.z=0.78;
    P(g,bx(4.3,0.08,2.2),0x8fd46a,0,0.4,-0.75);
    [-1,1].forEach(function(sd){
      P(g,bx(0.36,1.0,0.36),0x0e7c8c,sd*1.05,0.92,0.85);
      P(g,sp(0.16,10,8),0xffc531,sd*1.05,1.52,0.85);});
    P(g,bx(2.55,0.3,0.34),0x12b5a5,0,1.5,0.85);
    sbCrab(g,0,1.55,0.85,1.05,0xff6a2a,0);
    var loop=P(g,tor(0.72,0.07,lod===0?10:7,lod===0?30:18),0xd62828,
      -1.45,1.35,-1.15);
    P(g,bx(0.12,1.15,0.12),0x9aa0a3,-1.85,0.95,-1.15);
    P(g,bx(0.12,1.15,0.12),0x9aa0a3,-1.05,0.95,-1.15);
    sbSeg(g,[-2.15,0.62,-1.15],[-1.45,1.95,-1.15],0.045,0xd62828);
    sbSeg(g,[-1.45,1.95,-1.15],[-0.55,0.62,-1.15],0.045,0xd62828);
    var wheel=G(g);wheel.position.set(1.55,1.35,-1.25);
    P(wheel,tor(0.78,0.05,8,lod===0?28:16),0x2f7fe0,0,0,0);
    var ncab=lod===0?8:6;
    for(var i=0;i<ncab;i++){var a=i/ncab*Math.PI*2;
      P(wheel,bx(0.2,0.2,0.2),[0xff5a3c,0xffc531,0x12b5a5,0xff8fab][i%4],
        Math.cos(a)*0.78,Math.sin(a)*0.78,0);}
    P(g,bx(0.12,1.0,0.12),0x9aa0a3,1.3,0.9,-1.25).rotation.z=0.35;
    P(g,bx(0.12,1.0,0.12),0x9aa0a3,1.8,0.9,-1.25).rotation.z=-0.35;
    if(lod<2){var slide=P(g,bx(0.34,0.08,1.5),0xffc531,0.55,0.95,-1.35);
      slide.rotation.x=0.62;
      P(g,bx(0.5,0.95,0.5),0x12b5a5,0.55,0.9,-1.85);
      K.water(g,0.72,0.5,0x4fe0e6,0.46,seed+3,lod).position.set(0.55,0.46,-0.55);
      var frog=P(g,sp(0.42,13,10),0x8a7d6c,-1.85,0.32,1.45);
      frog.scale.set(1.15,0.72,0.9);
      P(g,sp(0.11,8,6),0x8a7d6c,-2.05,0.62,1.3);
      P(g,sp(0.11,8,6),0x8a7d6c,-1.68,0.62,1.3);
      K.boat(g,1.85,1.35,-0.7,0xff8a3c,lod,0.8);}
    return{g:g,h:3.35,r:2.65};};
  /* Maharani Zoo & Goa: cave mouth, stalactites, dragons, giraffe */
  B.maharani=function(lod,seed){var g=G(),r=rng(seed||101);
    pad(g,2.55,2.3,0x8fd46a,seed);
    hill(g,1.85,1.55,1.5,0xb8a888,lod===0?28:15,seed,-0.55,-0.75,0.22)
      .position.y=0.1;
    var mouth=P(g,cy(0.62,0.72,0.24,18),0x1f2937,-0.55,0.78,0.62,0,Math.PI/2);
    mouth.scale.y=1;
    var arch=P(g,tor(0.68,0.11,8,20,Math.PI),0xe9e1cc,-0.55,0.82,0.72);
    var nst=lod===0?7:4;
    for(var i=0;i<nst;i++){var px=-1.05+i*(1.0/(nst-1));
      P(g,co(0.07,0.34+r()*0.22,7),0xf3ecdf,px,1.28,0.68).rotation.x=Math.PI;
      P(g,co(0.08,0.3+r()*0.2,7),0xe9e1cc,px,0.42,0.72);}
    sbDragon(g,-1.95,0.95,0.7,0.72,0x1f9d63);
    sbDragon(g,0.85,0.95,-2.5,0.72,0xd9a441);
    var gir=G(g);gir.position.set(1.65,0.14,-0.85);gir.rotation.y=-0.7;
    var gb=P(gir,sp(0.4,13,10),0xf2c14e,0,0.85,0);gb.scale.set(1.3,0.85,0.7);
    var neck=P(gir,cy(0.1,0.15,0.95,9),0xf2c14e,0.56,1.38,0);neck.rotation.z=-0.42;
    P(gir,bx(0.38,0.22,0.24),0xf2c14e,0.9,1.86,0);
    [[-0.3,-0.16],[0.3,-0.16],[-0.3,0.16],[0.3,0.16]].forEach(function(q){
      P(gir,cy(0.05,0.04,0.85,7),0xe0a83e,q[0],0.42,q[1]);});
    if(lod<2){K.fence(g,[[0.85,-1.65],[2.25,-1.65],[2.25,0.05]],0.34,0x8a5a34,0.38,lod);
      K.scatterTrees(g,lod===0?12:6,2.45,2.2,function(x,z){
        return Math.hypot(x+0.55,z+0.75)<1.75||Math.hypot(x-1.65,z+0.85)<0.95;},
        seed,lod,0,0.12);}
    return{g:g,h:2.55,r:2.55};};
  /* Goa Akbar Tuban: limestone cave, stalagmites, stairs */
  B.goaakbar=function(lod,seed){var g=G(),r=rng(seed||103);
    pad(g,2.5,2.25,0x9fd65a,seed);
    hill(g,2.0,1.7,1.6,0xa89a80,lod===0?28:15,seed,0,-0.7,0.26)
      .position.y=0.1;
    hill(g,1.15,0.95,0.95,0xb8a888,lod===0?20:12,seed+2,1.45,-0.95,0.24)
      .position.y=0.1;
    var mouth=P(g,cy(0.72,0.85,0.26,18),0x1f2937,-0.25,0.88,0.72,0,Math.PI/2);
    var arch=P(g,tor(0.8,0.13,8,20,Math.PI),0xd9c98a,-0.25,0.92,0.82);
    var nst=lod===0?8:5;
    for(var i=0;i<nst;i++){var px=-0.85+i*(1.2/(nst-1));
      P(g,co(0.08,0.4+r()*0.26,7),0xf3ecdf,px,1.5,0.78).rotation.x=Math.PI;
      P(g,co(0.09,0.36+r()*0.24,7),0xe9e1cc,px,0.45,0.85);}
    K.stairs(g,-0.25,1.55,0,lod===0?6:3,0.85,0.09,0.16,0xd9d2c3)
      .position.y=0.12;
    if(lod<2){[-1.65,1.15].forEach(function(px){
        P(g,bx(0.2,0.85,0.2),0xb84a2b,px,0.55,1.25);});
      P(g,bx(3.0,0.24,0.24),0xd96b4a,-0.25,1.08,1.25);
      K.scatterTrees(g,lod===0?14:7,2.4,2.15,function(x,z){
        return Math.hypot(x,z+0.7)<1.9||Math.abs(x+0.25)<0.7&&z>0.6;},
        seed,lod,0.2,0.3);
      K.rocks(g,lod===0?8:4,2.1,1.9,0x9c9283,seed,lod,0.12,0.3,0.14);}
    return{g:g,h:2.65,r:2.5};};
  /* Air Terjun Nglirip: cliff waterfall into turquoise pool */
  B.nglirip=function(lod,seed){var g=G(),r=rng(seed||107);
    pad(g,2.5,2.25,0x5fae4f,seed);
    hill(g,1.95,1.6,1.35,0x6f9d55,lod===0?26:14,seed,0,-1.05,0.2)
      .position.y=0.1;
    P(g,bx(1.5,1.7,0.55),0x8a7d6c,0,1.05,-0.72);
    var fall=P(g,bx(0.78,1.75,0.09),0xbfe9ff,0,1.08,-0.4);
    if(lod<2)for(var i=0;i<4;i++)
      P(g,bx(0.1,1.65,0.04),0xffffff,-0.28+i*0.19,1.05,-0.34);
    P(g,bx(1.05,0.14,0.3),0xffffff,0,0.28,-0.28);
    K.water(g,1.45,0.95,0x14c8d8,0.2,seed+2,lod).position.set(0,0.2,0.85);
    if(lod<2){K.rocks(g,lod===0?10:5,2.05,1.85,0x8d8378,seed,lod,0.12,0.32,0.14);
      K.scatterTrees(g,lod===0?18:9,2.4,2.15,function(x,z){
        return Math.abs(x)<1.05&&z<0.6||Math.hypot(x,z-0.85)<1.45;},
        seed,lod,0.3,0.25);
      K.umbrella(g,1.55,1.25,0xffc531);}
    return{g:g,h:2.55,r:2.5};};
  /* Sunan Drajat & Sendang Duwur: hill cungkup, split gate, sendang */
  B.drajat=function(lod,seed){var g=G();
    pad(g,2.5,2.25,0xbfe3a8,seed);
    hill(g,2.05,0.95,1.75,0x69b84f,lod===0?26:14,seed,-0.3,-0.55,0.14)
      .position.y=0.1;
    var cg=G(g);cg.position.set(-0.55,0.88,-0.75);
    P(cg,bx(1.4,0.16,1.4),0xffffff,0,0.08,0);
    P(cg,bx(0.82,0.52,0.82),0xfdfaf2,0,0.4,0);
    K.tajug(cg,1.5,3,0x0a6b3c,0.64,lod);
    for(var tr2=0;tr2<7;tr2++){var tw2=3.6-tr2*0.34;
      P(g,bx(tw2,0.13,0.5),tr2>=4?0xb85c40:0xd9d2c3,-0.3,0.2+tr2*0.13,1.35-tr2*0.34);}
    var gp=K.gapura(g,0.85,0xb84a2b,lod,true);gp.position.set(0.75,0.14,1.25);
    var gpR=K.gapura(g,0.6,0x9a8f80,lod,true);gpR.position.set(-1.35,0.35,0.55);gpR.rotation.z=0.06;
    K.stairs(g,0.45,0.8,0,lod===0?6:3,0.6,0.1,0.15,0xd9d2c3).position.y=0.14;
    K.water(g,0.72,0.55,0x1fc8d8,0.2,seed+2,lod).position.set(1.55,0.2,-0.85);
    if(lod<2){var mq=G(g);mq.position.set(1.35,0.35,-1.55);
      P(mq,bx(0.95,0.46,0.95),0xf3ecdf,0,0.23,0);
      K.tajug(mq,1.12,2,0x4a3628,0.44,lod);
      K.scatterTrees(g,lod===0?15:8,2.4,2.15,function(x,z){
        return Math.hypot(x+0.55,z+0.75)<1.2||Math.hypot(x-1.55,z+0.85)<0.85;},
        seed,lod,0.15,0.3);}
    return{g:g,h:2.85,r:2.5};};
  /* Tugu Bandeng Lele: leaping milkfish + catfish on pedestal */
  B.bandenglele=function(lod,seed){var g=G();
    pad(g,2.5,2.25,0xdcead2,seed);P(g,bx(4.4,0.05,3.8),0xe9dfc9,0,0.13,0);
    P(g,cy(1.05,1.3,0.42,22),0xe5d9bf,0,0.36,0);
    P(g,cy(0.72,0.95,0.5,20),0x1d9fd1,0,0.8,0);
    sbFish(g,-0.42,1.72,-0.2,0.92,0xc7d3da,0.35,0.62);
    var lele=sbFish(g,0.52,1.5,0.38,0.85,0x4b5563,-2.65,0.55);
    [-1,1].forEach(function(sd){
      sbSeg(lele,[0.82,-0.05,sd*0.12],[1.28,-0.32,sd*0.34],0.02,0x374151);
      sbSeg(lele,[0.82,0.05,sd*0.12],[1.22,0.28,sd*0.3],0.016,0x374151);});
    if(lod<2){for(var i=0;i<6;i++){var a=i/6*Math.PI*2;
        var splash=P(g,co(0.09,0.34,7),0xbfe9ff,Math.cos(a)*0.62,1.18,
          Math.sin(a)*0.62);splash.rotation.z=Math.cos(a)*0.4;}
      var alun=P(g,bx(3.6,0.04,1.05),0x8fd46a,0,0.15,1.45);
      K.house(g,-1.8,-1.35,0.85,0.7,0.55,0xfff3e0,0xc2410c,0.2,lod)
        .position.y=0.14;
      var mq=G(g);mq.position.set(1.75,0.14,-1.3);
      P(mq,bx(0.95,0.5,0.95),0xf3ecdf,0,0.25,0);
      K.tajug(mq,1.15,2,0x0a6b3c,0.48,lod);
      K.lamp(g,-1.5,1.35,0.55);K.lamp(g,1.5,1.35,0.55);}
    return{g:g,h:2.75,r:2.5};};
  /* Masjid Agung Tuban: 3 onion domes, 6 slim minarets, alun-alun */
  B.tubanmosque=function(lod,seed){var g=G();
    pad(g,2.55,2.3,0xdcead2,seed);P(g,bx(4.5,0.06,3.9),0xe9dfc9,0,0.14,0);
    var m=G(g);m.position.set(0,0.16,-0.55);
    P(m,bx(2.7,0.85,1.9),0xf7f3e8,0,0.42,0);
    if(lod<2)for(var i=0;i<6;i++)
      P(m,bx(0.17,0.46,0.03),0x0e7c8c,-1.05+i*0.42,0.42,0.96);
    sbOnion(m,0,0.82,0,1.05,0x12936b);
    sbOnion(m,-1.12,0.82,0.25,0.68,0x17a8c9);
    sbOnion(m,1.12,0.82,0.25,0.68,0x17a8c9);
    var mins=lod===2?[[-1.55,-1.15],[1.55,-1.15],[-1.55,0.75],[1.55,0.75]]
      :[[-1.55,-1.15],[0,-1.3],[1.55,-1.15],[-1.55,0.75],[0,0.95],[1.55,0.75]];
    mins.forEach(function(q){var mn=G(g);mn.position.set(q[0],0.14,q[1]-0.35);
      P(mn,cy(0.09,0.13,1.85,lod===0?12:8),0xf7f3e8,0,0.92,0);
      P(mn,cy(0.16,0.16,0.08,10),0xd9a441,0,1.55,0);
      P(mn,co(0.15,0.45,10),0x12936b,0,2.05,0);
      P(mn,sp(0.045,7,6),GOLD,0,2.34,0);});
    P(g,bx(3.9,0.04,1.15),0x8fd46a,0,0.15,1.5);
    if(lod<2){[-1.25,1.25].forEach(function(px){
        K.tree(g,px,1.5,0.8,0x3f9e4a,"round").position.y=0.14;});
      K.flag(g,1.95,1.75,0.9,0xff3b30);}
    return{g:g,h:3.15,r:2.55};};
  /* Sunan Bonang: tiered cungkup behind Tuban alun-alun */
  B.sunanbonang=function(lod,seed){var g=G();
    pad(g,2.45,2.2,0xbfe3a8,seed);P(g,bx(4.2,0.06,3.7),0xe9e4d8,0,0.14,0);
    var wall=[[-1.9,-1.55],[1.9,-1.55],[1.9,1.15],[0.45,1.15]];
    var wall2=[[-0.45,1.15],[-1.9,1.15],[-1.9,-1.55]];
    [wall,wall2].forEach(function(W){for(var i=0;i<W.length-1;i++){
      var a=W[i],b=W[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);
      var wm=P(g,bx(L,0.36,0.11),0xf4efe3,(a[0]+b[0])/2,0.34,(a[1]+b[1])/2);
      wm.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0]);
      var cap=P(g,bx(L,0.07,0.16),0xd96b4a,(a[0]+b[0])/2,0.55,(a[1]+b[1])/2);
      cap.rotation.y=wm.rotation.y;}});
    var gp=K.gapura(g,0.75,0xb84a2b,lod,false);gp.position.set(0,0.14,1.15);
    if(lod<2){porcelain(g,-1.15,0.36,1.22,lod===0?5:3,lod);
      porcelain(g,1.15,0.36,1.22,lod===0?5:3,lod);
      P(g,cy(0.24,0.28,0.3,12),0x9aa3ad,1.65,0.3,0.9);
      P(g,cy(0.2,0.2,0.04,12),0x2bb8d6,1.65,0.46,0.9);}
    var cg=G(g);cg.position.set(-0.4,0.16,-0.45);
    P(cg,bx(1.5,0.16,1.5),0xffffff,0,0.08,0);
    P(cg,bx(0.88,0.55,0.88),0xfdfaf2,0,0.42,0);
    K.tajug(cg,1.6,3,0x0a6b3c,0.68,lod);
    if(lod<2){var pd=K.joglo(g,1.35,1.0,0x4a3628,0xf3e5cf,lod,true);
      pd.position.set(1.25,0.14,-0.75);
      [[-1.45,0.65],[1.45,0.55],[-1.5,-1.2]].forEach(function(q){
        var t=G(g);t.position.set(q[0],0.14,q[1]);
        var tr=P(t,cy(0.04,0.06,0.55,7),0x8b6b4a,0,0.28,0);tr.rotation.z=0.22;
        P(t,ic(0.34,1),0x5cc45a,0.12,0.72,0);
        for(var i=0;i<4;i++)P(t,sp(0.055,7,6),0xff8fab,
          0.12+(i%2-0.5)*0.4,0.85,((i>>1)-0.5)*0.4);});
      for(var gi=0;gi<6;gi++)
        P(g,bx(0.09,0.22,0.05),0xffffff,0.75+(gi%3)*0.28,0.28,
          0.45+Math.floor(gi/3)*0.32);}
    return{g:g,h:2.75,r:2.45};};
  /* Klenteng Kwan Sing Bio: red gate + crab on top, upswept roofs */
  B.kwansingbio=function(lod,seed){var g=G();
    pad(g,2.55,2.3,0xe9dfc9,seed);P(g,bx(4.5,0.06,3.9),0xf3e5cf,0,0.14,0);
    var gate=G(g);gate.position.set(0,0.14,1.05);
    [-1,1].forEach(function(sd){
      P(gate,bx(0.42,1.35,0.42),0xd62828,sd*1.05,0.68,0);
      P(gate,cy(0.17,0.17,0.2,12),0xf2c200,sd*1.05,1.45,0);});
    P(gate,bx(2.7,0.34,0.46),0xd62828,0,1.42,0);
    sbTempleRoof(gate,0,1.58,0,2.9,0x374151);
    sbCrab(gate,0,1.95,0,0.78,0xff6a2a,0);
    var temple=G(g);temple.position.set(0,0.14,-0.85);
    P(temple,bx(2.9,0.95,1.5),0xd9534f,0,0.48,0);
    if(lod<2)for(var i=0;i<5;i++)
      P(temple,bx(0.24,0.5,0.03),0xf2c200,-1.05+i*0.52,0.48,0.76);
    sbTempleRoof(temple,0,0.95,0,3.5,0x2f7d3e);
    sbTempleRoof(temple,0,1.55,-0.1,2.2,0xd62828);
    sbDragon(g,-1.85,0.15,0.6,0.8,0x1f9d63);
    sbDragon(g,1.85,0.15,-2.5,0.8,0x1f9d63);
    if(lod<2){[-1.55,-0.8,0.8,1.55].forEach(function(px){
        P(g,cy(0.02,0.02,0.3,6),0x374151,px,1.35,1.05);
        var lan=P(g,sp(0.14,11,9),0xff3b30,px,1.12,1.05);lan.scale.y=1.2;
        P(g,cy(0.05,0.05,0.06,8),GOLD,px,1.3,1.05);});
      K.scatterTrees(g,lod===0?7:4,2.45,2.2,function(x,z){
        return Math.abs(x)<1.9&&z>-1.9;},seed,lod,0,0.12);}
    return{g:g,h:3.35,r:2.55};};
  /* ===== Jakarta (city 9, research 2026-12-24) ===== */
  function jkElephant(g,x,z,ry,s,col){var e=G(g);e.position.set(x,0.14,z);
    e.rotation.y=ry||0;e.scale.setScalar(s||1);
    var bd=P(e,sp(0.52,14,10),col||0x9aa3ab,0,0.62,0);bd.scale.set(1.3,0.92,0.82);
    P(e,sp(0.34,12,9),col||0xa8b0b8,0.68,0.78,0);
    var tr=P(e,cy(0.07,0.11,0.72,8),col||0x9aa3ab,0.98,0.42,0);tr.rotation.z=0.3;
    [-1,1].forEach(function(sd){var ear=P(e,sp(0.24,10,8),col||0x8a939c,0.5,0.85,sd*0.3);
      ear.scale.set(0.5,1,1.1);
      var tusk=P(e,co(0.035,0.34,6),0xfff6dd,0.95,0.55,sd*0.14);tusk.rotation.z=1.9;});
    [[-0.36,-0.24],[0.36,-0.24],[-0.36,0.24],[0.36,0.24]].forEach(function(q){
      P(e,cy(0.1,0.12,0.58,8),col||0x8a939c,q[0],0.29,q[1]);});return e;}
  function jkPinisi(g,x,z,ry,s,hullC,lod){var b=G(g);b.position.set(x,0.1,z);
    b.rotation.y=ry||0;b.scale.setScalar(s||1);
    var hull=P(b,bx(1.9,0.42,0.5),hullC,0,0.22,0);
    var prow=P(b,co(0.26,0.95,8),hullC,1.15,0.62,0);prow.rotation.z=-0.7;prow.scale.z=0.7;
    var stern=P(b,co(0.24,0.7,8),hullC,-1.08,0.5,0);stern.rotation.z=0.75;stern.scale.z=0.7;
    P(b,bx(1.7,0.09,0.56),0xf3ecdf,0,0.47,0);
    P(b,bx(0.55,0.34,0.44),0x8a5a34,-0.55,0.68,0);
    [-0.25,0.55].forEach(function(mx){
      P(b,cy(0.03,0.045,1.85,7),0x6b4423,mx,1.35,0);
      P(b,bx(0.05,0.05,0.95),0x6b4423,mx,1.95,0);
      P(b,bx(0.05,0.05,0.72),0x6b4423,mx,1.45,0);
      if(lod<2){sbSeg(b,[mx,2.28,0],[1.35,0.85,0],0.014,0x374151);
        sbSeg(b,[mx,2.28,0],[-1.25,0.72,0],0.014,0x374151);
        sbSeg(b,[mx,1.95,0.48],[mx,0.55,0.26],0.012,0x374151);
        sbSeg(b,[mx,1.95,-0.48],[mx,0.55,-0.26],0.012,0x374151);}});
    if(lod<2)for(var i=0;i<4;i++)
      P(b,sp(0.13,8,6),0xd9c9a8,0.05+i*0.3,0.58,(i%2?0.14:-0.14));
    return b;}
  function jkIslet(g,x,z,s,lod,seed){var isl=G(g);isl.position.set(x,0,z);
    isl.scale.setScalar(s||1);
    var sd=P(isl,cy(1.5,1.85,0.34,26),0xf9eec9,0,0.2,0);sd.scale.z=0.82;
    var gr=P(isl,cy(1.05,1.32,0.3,22),0x8fd46a,-0.12,0.36,-0.08);gr.scale.z=0.8;
    [[-0.7,-0.4,0.6],[0.3,-0.55,0.52],[0.72,0.18,0.46],[-0.28,0.42,0.5],[0.05,0.05,0.58]]
      .forEach(function(q,i){if(lod===2&&i>1)return;
        var p=K.palm(isl,q[0],q[1],q[2],lod,i%2?0.28:-0.16);p.position.y=0.42;});
    return isl;}
  /* Kota Tua / Fatahillah: Stadhuis, cupola, square, fountain, Si Jagur */
  B.kotatua=function(lod,seed){var g=G();
    pad(g,2.6,2.35,0xe9dfc9,seed);P(g,bx(4.7,0.06,4.0),0xf0e6d2,0,0.13,0);
    var hall=G(g);hall.position.set(0,0.14,-1.15);
    P(hall,bx(3.7,1.05,1.05),0xffffff,0,0.52,0);
    P(hall,bx(3.85,0.12,1.18),0xf3ecdf,0,1.1,0);
    var rf=P(hall,new THREE.ConeGeometry(2.15,0.62,4),0xb84a2b,0,1.46,0,Math.PI/4);
    rf.scale.set(1.02,1,0.34);
    var cup=G(hall);cup.position.set(0,1.55,0);
    P(cup,cy(0.3,0.36,0.34,12),0xffffff,0,0.17,0);
    var dm=P(cup,sp(0.34,16,11),0x0e7c8c,0,0.44,0);dm.scale.y=0.85;
    P(cup,cy(0.02,0.02,0.34,6),GOLD,0,0.85,0);P(cup,sp(0.055,8,6),GOLD,0,1.04,0);
    var nw=lod===0?9:7;
    for(var i=0;i<nw;i++){var px=(i/(nw-1)-0.5)*3.3;
      P(hall,bx(0.2,0.52,0.03),0x14532d,px,0.62,0.54);
      P(hall,bx(0.2,0.34,0.03),0x1f6f50,px,0.24,0.54);}
    P(hall,bx(0.42,0.72,0.04),0x5b3a1e,0,0.36,0.55);
    [-1,1].forEach(function(sd){var wing=G(g);
      wing.position.set(sd*2.05,0.14,-0.35);wing.rotation.y=sd*-0.5;
      P(wing,bx(1.25,0.78,0.8),0xffffff,0,0.39,0);
      var wr=P(wing,new THREE.ConeGeometry(0.95,0.45,4),0xb84a2b,0,1.0,0,Math.PI/4);
      wr.scale.set(1,1,0.62);
      if(lod<2)for(var w2=0;w2<3;w2++)
        P(wing,bx(0.18,0.4,0.03),0x14532d,(w2-1)*0.36,0.42,0.42);});
    P(g,cy(0.52,0.6,0.16,20),0xd9d2c3,0,0.22,0.85);
    P(g,cy(0.44,0.44,0.06,20),WATER(0x2bb8d6),0,0.32,0.85);
    P(g,cy(0.05,0.08,0.42,8),0xffffff,0,0.5,0.85);
    P(g,sp(0.11,10,8),0xe9fbff,0,0.76,0.85);
    var can=G(g);can.position.set(1.35,0.2,0.75);can.rotation.y=-0.7;
    var barrel=P(can,cy(0.09,0.13,0.85,10),0x374151,0,0.22,0);barrel.rotation.z=1.25;
    P(can,bx(0.5,0.18,0.3),0x6b4423,-0.1,0.09,0);
    if(lod<2){[-1.5,-0.75,0.75,1.5].forEach(function(px){
        K.lamp(g,px,1.65,0.62);});
      [[-1.15,1.15,0xff8fab],[1.05,1.3,0xffc531]].forEach(function(q){
        var bk=G(g);bk.position.set(q[0],0.16,q[1]);bk.rotation.y=0.5;
        [-0.22,0.22].forEach(function(off){
          var wh=P(bk,tor(0.17,0.025,6,16),0x374151,off,0.17,0);});
        sbSeg(bk,[-0.22,0.17,0],[0.02,0.42,0],0.025,q[2]);
        sbSeg(bk,[0.22,0.17,0],[0.02,0.42,0],0.025,q[2]);
        P(bk,bx(0.3,0.04,0.05),q[2],0.24,0.48,0);});
      K.scatterTrees(g,lod===0?8:4,2.5,2.25,function(x,z){
        return z<0.4||Math.hypot(x,z-0.85)<0.95;},seed,lod,0,0.12);}
    return{g:g,h:2.85,r:2.6};};
  /* Monas: goblet platform, tapered shaft, gold flame, Merdeka lawn */
  B.monas=function(lod,seed){var g=G();
    pad(g,2.6,2.6,0x7cc96a,seed);P(g,bx(4.9,0.06,4.9),0x8fd46a,0,0.13,0);
    P(g,bx(4.9,0.05,0.62),0xe5d9bf,0,0.16,0);
    P(g,bx(0.62,0.05,4.9),0xe5d9bf,0,0.16,0);
    var t=G(g);t.position.set(0,0.16,0);
    P(t,bx(1.85,0.18,1.85),0xe8e1d3,0,0.09,0);
    P(t,bx(1.55,0.16,1.55),0xf3ecdf,0,0.26,0);
    var gob=P(t,cy(0.72,0.3,0.55,4),0xffffff,0,0.6,0);gob.rotation.y=Math.PI/4;
    P(t,bx(1.06,0.14,1.06),0xe8e1d3,0,0.94,0);
    var shaft=P(t,cy(0.21,0.34,2.55,4),0xf8f6f0,0,2.28,0);shaft.rotation.y=Math.PI/4;
    if(lod<2)for(var i=0;i<4;i++){var a=i*Math.PI/2+Math.PI/4;
      sbSeg(t,[Math.cos(a)*0.4,1.05,Math.sin(a)*0.4],
        [Math.cos(a)*0.26,3.5,Math.sin(a)*0.26],0.022,0xd9d2c3);}
    P(t,cy(0.3,0.24,0.16,16),0xe8e1d3,0,3.62,0);
    var fl=G(t);fl.position.set(0,3.7,0);
    var f1=P(fl,sp(0.24,14,11),GOLD,0,0.26,0);f1.scale.set(0.85,1.5,0.85);
    var f2=P(fl,co(0.15,0.55,10),GOLD,0.1,0.62,0.05);f2.rotation.z=-0.28;
    var f3=P(fl,co(0.11,0.44,9),GOLD,-0.13,0.55,-0.04);f3.rotation.z=0.34;
    P(fl,sp(0.09,9,7),GOLD,0,0.06,0);
    if(lod<2){P(g,cy(0.62,0.7,0.13,22),0xd9d2c3,0,0.2,1.85);
      P(g,cy(0.54,0.54,0.05,22),WATER(0x2bb8d6),0,0.28,1.85);
      K.flag(g,-2.0,2.0,1.0,0xff3b30);K.flag(g,2.0,2.0,1.0,0xff3b30);
      K.scatterTrees(g,lod===0?16:8,2.5,2.5,function(x,z){
        return Math.hypot(x,z)<1.55||Math.abs(x)<0.5||Math.abs(z)<0.5;},
        seed,lod,0,0.12);}
    return{g:g,h:4.65,r:2.6};};
  /* Istiqlal: huge shallow dome, arcades, ONE needle minaret */
  B.istiqlal=function(lod,seed){var g=G();
    pad(g,2.6,2.4,0xdcead2,seed);P(g,bx(4.8,0.06,4.2),0xefe9dc,0,0.13,0);
    var m=G(g);m.position.set(-0.35,0.14,-0.45);
    P(m,bx(3.1,0.62,2.5),0xf7f3e8,0,0.31,0);
    var nc=lod===0?9:6;
    for(var i=0;i<nc;i++){var px=(i/(nc-1)-0.5)*2.85;
      P(m,cy(0.045,0.045,0.62,7),0xe8e1d3,px,0.31,1.32);
      P(m,bx(0.17,0.4,0.03),0x33565f,px,0.34,1.26);}
    P(m,bx(3.25,0.1,2.75),0xe8e1d3,0,0.67,0);
    P(m,cy(1.28,1.36,0.3,26),0xf3ecdf,0,0.87,0);
    var dome=P(m,sp(1.32,lod===0?30:18,lod===0?16:10),0xdfe6ea,0,1.0,0);
    dome.scale.y=0.52;
    if(lod<2)for(var rib=0;rib<8;rib++){var ra=rib/8*Math.PI*2;
      sbSeg(m,[Math.cos(ra)*1.3,1.02,Math.sin(ra)*1.3],
        [Math.cos(ra)*0.32,1.62,Math.sin(ra)*0.32],0.02,0xb9c6cc);}
    P(m,cy(0.035,0.035,0.42,7),0x9aa3ab,0,1.85,0);
    P(m,sp(0.07,9,7),GOLD,0,2.1,0);
    var mn=G(g);mn.position.set(1.95,0.14,-1.15);
    P(mn,bx(0.42,0.5,0.42),0xe8e1d3,0,0.25,0);
    P(mn,cy(0.09,0.15,2.7,lod===0?14:9),0xf7f3e8,0,1.8,0);
    P(mn,cy(0.17,0.17,0.09,12),0x0e7c8c,0,2.62,0);
    P(mn,cy(0.012,0.05,0.75,7),0x9aa3ab,0,3.5,0);
    P(mn,sp(0.05,8,6),GOLD,0,3.92,0);
    if(lod<2){P(g,bx(2.6,0.05,0.85),WATER(0x2bb8d6),-0.35,0.17,1.45);
      K.scatterTrees(g,lod===0?10:5,2.5,2.3,function(x,z){
        return Math.abs(x+0.35)<2.0&&z<1.15;},seed,lod,0,0.12);}
    return{g:g,h:4.1,r:2.6};};
  /* Katedral: twin openwork spires + centre Angelus Dei spire */
  B.katedral=function(lod,seed){var g=G();
    pad(g,2.5,2.3,0xdcead2,seed);P(g,bx(4.5,0.06,3.9),0xefe9dc,0,0.13,0);
    var ch=G(g);ch.position.set(0,0.14,-0.35);
    P(ch,bx(2.5,1.0,1.7),0xffffff,0,0.5,0);
    var rf=P(ch,new THREE.ConeGeometry(1.75,0.72,4),0x374151,0,1.36,0,Math.PI/4);
    rf.scale.set(1,1,0.62);
    var nw=lod===0?5:3;
    for(var i=0;i<nw;i++){var px=(i/(nw-1)-0.5)*1.9;
      P(ch,bx(0.17,0.62,0.03),0x7dd3fc,px,0.55,0.87);
      var arch=P(ch,co(0.13,0.24,4),0x7dd3fc,px,0.98,0.87);arch.scale.z=0.2;}
    var rose=P(ch,tor(0.3,0.05,8,lod===0?24:14),0xd9a441,0,1.28,0.88);
    P(ch,cy(0.27,0.27,0.03,20),0xdb2777,0,1.28,0.87,0,Math.PI/2);
    function spire(x,z,h,s){var t=G(ch);t.position.set(x,0,z);
      P(t,bx(0.52*s,1.25*s,0.52*s),0xffffff,0,0.62*s,0);
      P(t,bx(0.16*s,0.7*s,0.03),0x33565f,0,0.7*s,0.27*s);
      [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){
        P(t,bx(0.09*s,h,0.09*s),0xe8e1d3,q[0]*0.2*s,1.25*s+h/2,q[1]*0.2*s);});
      P(t,bx(0.55*s,0.09*s,0.55*s),0xd9d2c3,0,1.3*s,0);
      var cone=P(t,co(0.4*s,h*0.95,4),0x2b3440,0,1.25*s+h+h*0.42,0);
      cone.rotation.y=Math.PI/4;
      P(t,cy(0.018,0.018,0.34*s,6),GOLD,0,1.25*s+h*1.95,0);
      P(t,bx(0.2*s,0.045*s,0.045*s),GOLD,0,1.25*s+h*1.98,0);
      return t;}
    spire(-1.35,0.55,1.05,1);spire(1.35,0.55,1.05,1);
    spire(0,-0.55,0.72,0.72);
    if(lod<2){[-1.85,1.85].forEach(function(px){K.tree(g,px,1.35,0.8,0x3f9e4a,"round").position.y=0.14;});
      K.fence(g,[[-2.0,1.8],[2.0,1.8]],0.24,0xffffff,0.34,lod);
      K.lamp(g,-0.9,1.55,0.55);K.lamp(g,0.9,1.55,0.55);}
    return{g:g,h:3.75,r:2.5};};
  /* Museum Gajah: neoclassical portico, bronze elephant */
  B.museumgajah=function(lod,seed){var g=G();
    pad(g,2.55,2.3,0xdcead2,seed);P(g,bx(4.6,0.06,3.9),0xe9dfc9,0,0.13,0);
    var m=G(g);m.position.set(0,0.14,-0.75);
    P(m,bx(3.5,0.95,1.35),0xf7ead2,0,0.48,0);
    var rf=P(m,new THREE.ConeGeometry(2.35,0.6,4),0xa85438,0,1.25,0,Math.PI/4);
    rf.scale.set(1,1,0.4);
    var nc=lod===0?8:6;
    for(var i=0;i<nc;i++){var px=(i/(nc-1)-0.5)*3.15;
      P(m,cy(0.06,0.07,1.0,9),0xffffff,px,0.5,0.85);
      P(m,bx(0.18,0.08,0.18),0xe5d9bf,px,1.03,0.85);}
    P(m,bx(3.6,0.12,0.42),0xffffff,0,1.1,0.85);
    var ped=P(m,new THREE.ConeGeometry(1.15,0.5,4),0xf7ead2,0,1.38,0.85);
    ped.rotation.y=Math.PI/4;ped.scale.set(1.55,1,0.32);
    if(lod<2)for(var w2=0;w2<6;w2++)
      P(m,bx(0.22,0.48,0.03),0x3a2a20,(w2-2.5)*0.55,0.5,0.69);
    P(g,bx(1.15,0.3,0.95),0xd9d2c3,0,0.3,1.05);
    var ele=jkElephant(g,0,1.05,-0.35,0.72,0x5a4632);ele.position.y=0.45;
    if(lod<2){[-1.8,1.8].forEach(function(px){
        K.tree(g,px,1.25,0.85,0x3f9e4a,"round").position.y=0.14;});
      K.lamp(g,-1.1,1.7,0.55);K.lamp(g,1.1,1.7,0.55);}
    return{g:g,h:2.15,r:2.55};};
  /* Bundaran HI: fountain roundabout, waving pair, glass towers */
  B.bundaranhi=function(lod,seed){var g=G();
    pad(g,2.6,2.5,0xd8d2c4,seed);
    var ring=P(g,cy(1.85,1.95,0.1,36),0x5a5f66,0,0.18,0.25);
    var isl=P(g,cy(1.18,1.28,0.16,32),0x8fd46a,0,0.24,0.25);
    P(g,cy(0.78,0.86,0.14,28),0xd9d2c3,0,0.36,0.25);
    P(g,cy(0.68,0.68,0.06,28),WATER(0x2bb8d6),0,0.45,0.25);
    P(g,bx(0.34,0.85,0.34),0xe8e1d3,0,0.85,0.25);
    [-1,1].forEach(function(sd){var f=G(g);
      f.position.set(sd*0.2,1.28,0.25);f.rotation.y=sd*0.35;
      P(f,cy(0.09,0.13,0.62,9),0x8a6a3a,0,0.31,0);
      P(f,sp(0.11,10,8),0xa87c44,0,0.74,0);
      var arm=P(f,cy(0.035,0.045,0.55,7),0x8a6a3a,sd*0.24,0.78,0);
      arm.rotation.z=sd*-2.25;
      var arm2=P(f,cy(0.035,0.045,0.48,7),0x8a6a3a,sd*-0.2,0.5,0);
      arm2.rotation.z=sd*0.75;});
    if(lod<2)for(var j=0;j<8;j++){var a=j/8*Math.PI*2;
      sbSeg(g,[Math.cos(a)*0.18,0.95,0.25+Math.sin(a)*0.18],
        [Math.cos(a)*0.62,0.48,0.25+Math.sin(a)*0.62],0.02,0xe9fbff);}
    var twC=[0x7dd3fc,0x38bdf8,0xa5d8e8,0x5b8db8];
    [[-1.95,-1.55,2.3],[-0.85,-1.95,3.0],[0.55,-2.0,2.6],[1.8,-1.6,3.25],
     [-2.2,-0.35,1.7],[2.25,-0.3,1.9]].forEach(function(q,i){
      if(lod===2&&i>3)return;
      P(g,bx(0.62,q[2],0.62),twC[i%4],q[0],0.14+q[2]/2,q[1]);
      P(g,bx(0.7,0.09,0.7),0x33565f,q[0],0.18+q[2],q[1]);
      if(lod===0)for(var fl=0;fl<5;fl++)
        P(g,bx(0.5,0.05,0.03),0xe9fbff,q[0],0.5+fl*q[2]/5.5,q[1]+0.33);});
    if(lod<2){var vehC=[0xff5a3c,0xffc531,0xffffff,0x2f7fe0];
      for(var vi=0;vi<6;vi++){var va=vi/6*Math.PI*2+0.4;
        var veh=P(g,bx(0.34,0.14,0.19),vehC[vi%4],
          Math.cos(va)*1.52,0.3,0.25+Math.sin(va)*1.52);
        veh.rotation.y=-va+Math.PI/2;}
      K.scatterTrees(g,lod===0?8:4,2.5,2.4,function(x,z){
        return Math.hypot(x,z-0.25)<2.1||z<-0.9;},seed,lod,0,0.12);}
    return{g:g,h:3.55,r:2.6};};
  /* GBK Senayan: oval ring roof, pitch, red track */
  B.gbk=function(lod,seed){var g=G();
    pad(g,2.65,2.4,0x7cc96a,seed);P(g,bx(4.9,0.06,4.1),0xbfe3a8,0,0.13,0);
    var bowl=P(g,cy(2.05,2.3,0.72,36),0xe8e1d3,0,0.5,-0.15);bowl.scale.z=0.78;
    var track=P(g,cy(1.72,1.72,0.08,36),0xc2410c,0,0.88,-0.15);track.scale.z=0.76;
    var pitch=P(g,cy(1.38,1.38,0.09,32),0x3fbf72,0,0.9,-0.15);pitch.scale.z=0.74;
    P(g,bx(0.05,0.03,1.85),0xffffff,0,0.96,-0.15);
    var circ=P(g,tor(0.42,0.028,6,24),0xffffff,0,0.96,-0.15);
    circ.rotation.x=Math.PI/2;
    var roof=P(g,tor(2.02,0.3,lod===0?10:6,lod===0?44:26),0xf3ecdf,0,1.28,-0.15);
    roof.rotation.x=Math.PI/2;roof.scale.set(1,0.78,0.55);
    var nseg=lod===0?18:10;
    for(var i=0;i<nseg;i++){var a=i/nseg*Math.PI*2;
      sbSeg(g,[Math.cos(a)*2.28,0.72,-0.15+Math.sin(a)*1.78],
        [Math.cos(a)*2.02,1.3,-0.15+Math.sin(a)*1.58],0.035,0x9aa3ab);}
    if(lod<2){[[-2.25,-1.55],[2.25,-1.55],[-2.25,1.35],[2.25,1.35]]
      .forEach(function(q){
        P(g,cy(0.035,0.05,1.25,7),0x9aa3ab,q[0],0.75,q[1]);
        P(g,bx(0.42,0.26,0.08),0xfff3c4,q[0],1.45,q[1]);});
      K.scatterTrees(g,lod===0?12:6,2.55,2.3,function(x,z){
        return Math.hypot(x/1.15,z+0.15)<2.15;},seed,lod,0,0.12);}
    return{g:g,h:1.85,r:2.65};};
  /* Glodok Vihara Dharma Bhakti: curved roofs, lanterns, market */
  B.glodok=function(lod,seed){var g=G();
    pad(g,2.55,2.3,0xe9dfc9,seed);P(g,bx(4.6,0.06,3.9),0xf3e5cf,0,0.13,0);
    var temple=G(g);temple.position.set(0,0.14,-0.8);
    P(temple,bx(3.0,0.95,1.45),0xd9534f,0,0.48,0);
    if(lod<2)for(var i=0;i<5;i++)
      P(temple,bx(0.26,0.52,0.03),0xf2c200,(i-2)*0.55,0.48,0.74);
    sbTempleRoof(temple,0,0.95,0,3.6,0x374151);
    sbTempleRoof(temple,0,1.6,-0.12,2.3,0xd62828);
    sbDragon(g,-1.9,0.55,0.7,0.72,0x1f9d63);
    sbDragon(g,1.9,0.55,-2.4,0.72,0xd62828);
    P(g,cy(0.34,0.42,0.5,14),0xb87333,0,0.4,0.55);
    if(lod<2){for(var s2=0;s2<5;s2++)
        P(g,cy(0.018,0.018,0.42,5),0xd62828,-0.16+s2*0.08,0.85,0.55);
      [-1.6,-0.8,0.8,1.6].forEach(function(px){
        P(g,cy(0.02,0.02,0.34,6),0x374151,px,1.28,0.95);
        var lan=P(g,sp(0.15,11,9),0xff3b30,px,1.02,0.95);lan.scale.y=1.2;
        P(g,cy(0.05,0.05,0.06,8),GOLD,px,1.22,0.95);});
      var awnC=[0xff8a3c,0x12b5a5,0xffc531,0xff5a3c];
      [-1.55,-0.52,0.52,1.55].forEach(function(px,i){
        var aw=P(g,bx(0.92,0.06,0.62),awnC[i%4],px,0.72,1.62);
        aw.rotation.x=0.32;
        P(g,bx(0.8,0.5,0.45),0xfff3e0,px,0.4,1.62);
        for(var cr=0;cr<3;cr++)
          P(g,sp(0.09,8,6),[0xff7a00,0xd62828,0x2fbf71][cr],
            px-0.22+cr*0.22,0.7,1.45);});}
    return{g:g,h:2.6,r:2.55};};
  /* Sunda Kelapa: pinisi row on the old harbour quay */
  B.sundakelapa=function(lod,seed){var g=G();
    seaPatch(g,2.65,2.4,0x17a8c9,lod,seed);
    P(g,bx(5.0,0.24,1.55),0x9aa0a3,0,0.2,-1.55);
    P(g,bx(5.0,0.07,0.3),0xf6dc9f,0,0.34,-0.85);
    jkPinisi(g,-1.55,0.55,0.12,0.92,0xd9534f,lod);
    jkPinisi(g,0.15,0.95,-0.06,1.02,0x2f7fe0,lod);
    jkPinisi(g,1.8,0.5,0.2,0.85,0x0e7c8c,lod);
    if(lod<2){var wh=G(g);wh.position.set(-1.7,0.32,-1.65);
      P(wh,bx(1.5,0.62,0.8),0xf3ecdf,0,0.31,0);
      var wr=P(wh,new THREE.ConeGeometry(1.1,0.42,4),0xb84a2b,0,0.83,0,Math.PI/4);
      wr.scale.set(1,1,0.55);
      for(var i=0;i<6;i++)
        P(g,sp(0.16,8,6),0xd9c9a8,0.35+i*0.34,0.45,-1.35+(i%2)*0.3);
      [[-0.4,-1.0],[1.15,-1.0]].forEach(function(q){
        var gp=P(g,bx(0.16,0.05,0.95),0xa07850,q[0],0.42,q[1]);
        gp.rotation.x=0.28;});
      K.boat(g,-2.05,1.55,0.7,0xffc531,lod,0.7);}
    return{g:g,h:2.75,r:2.65};};
  /* Ancol & Dufan: red looping coaster, Bianglala, drop towers, beach */
  B.dufan=function(lod,seed){var g=G();
    seaPatch(g,2.65,2.4,0x14b8d8,lod,seed);
    var sand=P(g,cy(2.35,2.55,0.3,30),0xf6dc9f,0,0.18,-0.55);sand.scale.z=0.82;
    var gr=P(g,cy(2.05,2.25,0.3,28),0x8fd46a,0,0.3,-0.75);gr.scale.z=0.8;
    var loop=P(g,tor(0.62,0.055,lod===0?10:6,lod===0?36:22),0xd62828,-1.25,1.15,-0.85);
    var trackPts=[[-2.15,0.55,-0.85],[-1.9,1.15,-0.85],[-1.25,1.82,-0.85],
      [-0.55,1.35,-0.85],[-0.35,0.62,-0.85],[0.25,0.95,-0.7],[0.75,0.55,-0.55]];
    for(var i=0;i<trackPts.length-1;i++)
      sbSeg(g,trackPts[i],trackPts[i+1],0.045,0xd62828);
    trackPts.forEach(function(q){
      P(g,cy(0.035,0.045,q[1]-0.4,6),0xe8e8e8,q[0],0.4+(q[1]-0.4)/2,q[2]);});
    P(g,bx(0.42,0.16,0.24),0xffc531,-1.9,1.28,-0.85);
    var wheel=G(g);wheel.position.set(1.35,0.42,-0.95);
    var rim=P(wheel,tor(0.95,0.05,lod===0?8:5,lod===0?40:24),0xffffff,0,1.15,0);
    var cabC=[0xff5a3c,0xffc531,0x12b5a5,0xdb2777,0x2f7fe0,0xff8a3c];
    var ncab=lod===0?12:8;
    for(var c2=0;c2<ncab;c2++){var a=c2/ncab*Math.PI*2;
      sbSeg(wheel,[0,1.15,0],[Math.cos(a)*0.95,1.15+Math.sin(a)*0.95,0],
        0.022,0xe8e8e8);
      P(wheel,bx(0.17,0.2,0.17),cabC[c2%6],
        Math.cos(a)*0.95,1.02+Math.sin(a)*0.95,0);}
    [-1,1].forEach(function(sd){
      var leg=P(wheel,cy(0.04,0.05,1.35,7),0x9aa3ab,sd*0.42,0.58,0);
      leg.rotation.z=sd*0.42;});
    [-0.15,0.35].forEach(function(px,i){
      P(g,cy(0.09,0.13,1.55,10),i?0xff8a3c:0x7c5cd6,px,1.15,0.15);
      P(g,bx(0.34,0.18,0.34),0xffc531,px,1.78,0.15);
      P(g,co(0.16,0.3,8),0xd62828,px,2.05,0.15);});
    var gate=G(g);gate.position.set(-1.55,0.42,0.75);
    [-1,1].forEach(function(sd){
      P(gate,cy(0.24,0.3,1.0,12),0xf7ead2,sd*0.62,0.5,0);
      P(gate,co(0.36,0.55,12),0xd62828,sd*0.62,1.28,0);});
    P(gate,bx(1.55,0.34,0.4),0xffffff,0,0.92,0);
    P(gate,bx(1.3,0.16,0.06),0xffc531,0,0.92,0.22);
    if(lod<2){[[1.85,0.55,0.5],[0.95,0.95,0.44],[-0.55,1.25,0.4]]
      .forEach(function(q){var p=K.palm(g,q[0],q[1],q[2],lod,0.25);
        p.position.y=0.4;});
      K.umbrella(g,1.55,1.55,0xff5a3c);K.umbrella(g,0.65,1.75,0xffc531);
      K.boat(g,-1.75,1.7,-0.5,0xffffff,lod,0.75);}
    return{g:g,h:2.75,r:2.65};};
  /* JIS: enclosed oval drum, tiger-stripe facade, half-open roof */
  B.jis=function(lod,seed){var g=G();
    pad(g,2.65,2.4,0xd8d2c4,seed);P(g,bx(4.9,0.06,4.1),0xe9dfc9,0,0.13,0);
    var drum=P(g,cy(2.15,2.35,1.15,36),0xc9ccd1,0,0.72,-0.15);drum.scale.z=0.8;
    var nstripe=lod===0?36:20;
    for(var i=0;i<nstripe;i++){var a=i/nstripe*Math.PI*2;
      var st=P(g,bx(0.13,1.02,0.05),i%3?0x9aa3ab:0xf97316,
        Math.cos(a)*2.26,0.72,-0.15+Math.sin(a)*1.82);
      st.rotation.y=-a+Math.PI/2;st.rotation.z=(i%2?0.16:-0.16);}
    var seats=P(g,cy(1.85,1.85,0.1,34),0xf97316,0,1.32,-0.15);seats.scale.z=0.78;
    var pitch=P(g,cy(1.45,1.45,0.11,30),0x3fbf72,0,1.34,-0.15);pitch.scale.z=0.75;
    var roof=P(g,tor(2.05,0.34,lod===0?10:6,lod===0?40:24,Math.PI*1.25),
      0xe8e8e8,0,1.52,-0.15);
    roof.rotation.x=Math.PI/2;roof.rotation.z=0.5;roof.scale.set(1,0.8,0.5);
    if(lod<2){for(var t2=0;t2<10;t2++){var ta=t2/10*Math.PI*2;
        sbSeg(g,[Math.cos(ta)*2.3,1.25,-0.15+Math.sin(ta)*1.85],
          [Math.cos(ta)*1.95,1.58,-0.15+Math.sin(ta)*1.56],0.03,0x9aa3ab);}
      K.scatterTrees(g,lod===0?10:5,2.55,2.3,function(x,z){
        return Math.hypot(x/1.15,z+0.15)<2.2;},seed,lod,0,0.12);
      K.flag(g,-2.2,1.65,0.95,0xff3b30);K.flag(g,2.2,1.65,0.95,0xff3b30);}
    return{g:g,h:2.1,r:2.65};};
  /* Tanjung Priok: gantry cranes, container rainbow, berthed ship */
  B.tanjungpriok=function(lod,seed){var g=G();
    seaPatch(g,2.65,2.4,0x17a8c9,lod,seed);
    P(g,bx(5.0,0.24,2.1),0x9aa0a3,0,0.2,-1.1);
    var contC=[0xd9534f,0x2f7fe0,0x2fbf71,0xff8a3c,0x7c5cd6,0xf2c200];
    var ncont=lod===0?24:14;
    for(var ci=0;ci<ncont;ci++)
      P(g,bx(0.6,0.25,0.3),contC[ci%6],-1.95+(ci%6)*0.68,
        0.45+Math.floor(ci/6)%3*0.26,-1.7+Math.floor(ci/18)*0.45);
    [-1.35,0.15,1.65].forEach(function(cx){
      if(lod===2&&cx>1)return;
      [-0.34,0.34].forEach(function(off){
        P(g,bx(0.1,1.7,0.1),0xe8e8e8,cx+off,1.15,-0.45);
        P(g,bx(0.1,1.7,0.1),0xe8e8e8,cx+off,1.15,-1.25);});
      P(g,bx(0.11,0.11,2.15),0x2f7fe0,cx,2.05,-0.55);
      P(g,bx(0.92,0.1,0.1),0xe8e8e8,cx,2.0,-1.25);
      sbSeg(g,[cx,2.0,0.35],[cx,1.25,0.35],0.018,0x374151);
      P(g,bx(0.52,0.22,0.28),contC[Math.abs(Math.round(cx*3))%6],cx,1.08,0.35);});
    var ship=G(g);ship.position.set(0.2,0.1,1.15);ship.rotation.y=-0.08;
    P(ship,bx(3.9,0.44,0.82),0x374151,0,0.2,0);
    var bow=P(ship,co(0.42,0.9,4),0x374151,2.3,0.2,0);bow.rotation.z=-Math.PI/2;
    bow.scale.z=0.95;
    for(var si=0;si<(lod===0?10:6);si++)
      P(ship,bx(0.55,0.25,0.64),contC[si%6],-1.35+(si%5)*0.64,
        0.55+Math.floor(si/5)*0.26,0);
    P(ship,bx(0.58,0.78,0.66),0xffffff,-1.95,0.78,0);
    P(ship,bx(0.42,0.18,0.52),0x9fd9f2,-1.95,1.02,0);
    if(lod<2)K.boat(g,-2.0,1.75,0.6,0xff8a3c,lod,0.7);
    return{g:g,h:2.4,r:2.65};};
  /* TMII: archipelago lake, Keong Emas, rumah adat, cable car */
  B.tmii=function(lod,seed){var g=G();
    pad(g,2.65,2.45,0x7cc96a,seed);P(g,bx(4.9,0.06,4.2),0xbfe3a8,0,0.13,0);
    var lake=P(g,cy(1.55,1.65,0.1,34),WATER(0x1d9fd1),-0.35,0.2,0.55);
    lake.scale.z=0.78;
    var isles=[[-1.25,0.25,0.55,0.2],[-0.7,0.55,0.34,0.5],[-0.25,0.4,0.42,-0.4],
      [0.25,0.62,0.3,0.9],[0.62,0.95,0.36,0.2],[-0.95,0.95,0.3,0.1],
      [0.05,1.05,0.24,0]];
    isles.forEach(function(q){
      var isl=P(g,cy(q[2],q[2]*1.15,0.14,16),0x5cc45a,q[0],0.28,q[1]);
      isl.scale.z=0.55;isl.rotation.y=q[3];});
    var snail=G(g);snail.position.set(1.55,0.14,-1.05);
    var shell=P(snail,sp(0.72,20,14),GOLD,0,0.72,0);shell.scale.set(1,0.92,0.88);
    var spiral=P(snail,tor(0.42,0.09,8,26),0xd9a441,0.28,0.78,0.52);
    var spiral2=P(snail,tor(0.22,0.07,8,20),0xb8860b,0.28,0.78,0.58);
    var head=P(snail,sp(0.3,13,10),GOLD,0.78,0.42,0.25);head.scale.set(1.25,0.8,0.8);
    [-1,1].forEach(function(sd){
      sbSeg(snail,[0.95,0.62,0.25+sd*0.13],[1.18,1.05,0.25+sd*0.2],0.03,0xd9a441);
      P(snail,sp(0.06,8,6),0x374151,1.2,1.08,0.25+sd*0.21);});
    P(snail,bx(1.5,0.22,1.05),0xf3ecdf,-0.1,0.11,0.1);
    var minang=G(g);minang.position.set(-1.75,0.14,-1.25);
    P(minang,bx(1.15,0.5,0.75),0x8a5a34,0,0.42,0);
    [-0.42,0,0.42].forEach(function(off,i){
      var horn=P(minang,co(0.34,0.72,4),0x2b2118,off,0.98-Math.abs(off)*0.25,0);
      horn.rotation.y=Math.PI/4;horn.scale.z=1.5;
      var tip=P(minang,co(0.09,0.4,6),0x2b2118,off*1.25,1.32-Math.abs(off)*0.3,0);
      tip.rotation.z=off>0?-0.5:off<0?0.5:0;});
    var toraja=G(g);toraja.position.set(0.15,0.14,-1.55);
    P(toraja,bx(0.95,0.45,0.6),0xa85438,0,0.38,0);
    var boat2=P(toraja,cy(0.34,0.2,1.35,4),0x6b3423,0,0.82,0);
    boat2.rotation.z=Math.PI/2;boat2.rotation.y=Math.PI/4;boat2.scale.z=0.75;
    [-1,1].forEach(function(sd){
      var prow=P(toraja,co(0.16,0.55,7),0x6b3423,sd*0.72,1.0,0);
      prow.rotation.z=sd*-0.65;});
    var gate=K.gapura(g,0.85,0xd96b4a,lod,true);gate.position.set(1.9,0.14,0.85);
    if(lod<2){[[-2.1,0.9],[-0.4,-0.55],[1.35,1.75]].forEach(function(q){
        P(g,cy(0.04,0.055,1.35,7),0x9aa3ab,q[0],0.8,q[1]);});
      sbSeg(g,[-2.1,1.48,0.9],[-0.4,1.55,-0.55],0.018,0x374151);
      sbSeg(g,[-0.4,1.55,-0.55],[1.35,1.48,1.75],0.018,0x374151);
      [[-1.3,0.28,0xff5a3c],[0.45,0.55,0xffc531]].forEach(function(q){
        P(g,bx(0.3,0.32,0.3),q[2],q[0],1.22,q[1]);
        P(g,bx(0.34,0.07,0.34),0xffffff,q[0],1.42,q[1]);});
      K.scatterTrees(g,lod===0?12:6,2.55,2.35,function(x,z){
        return Math.hypot(x+0.35,z-0.55)<1.75||z<-0.75;},seed,lod,0,0.12);}
    return{g:g,h:2.15,r:2.65};};
  /* Ragunan: canopy, pelican pond, elephant statues, Schmutzer gate */
  B.ragunan=function(lod,seed){var g=G(),r=rng(seed||97);
    pad(g,2.6,2.4,0x5aa64d,seed);P(g,bx(4.8,0.06,4.1),0x69b84f,0,0.13,0);
    var pond=P(g,cy(1.05,1.15,0.1,28),WATER(0x3f9db8),-1.05,0.2,0.95);
    pond.scale.z=0.75;
    jkElephant(g,-1.75,0.15,0.6,0.62,0x9aa3ab);
    jkElephant(g,-0.35,0.05,-0.5,0.62,0xa8b0b8);
    if(lod<2)for(var i=0;i<4;i++){var pel=G(g);
      pel.position.set(-1.55+i*0.42,0.26,0.85+(i%2)*0.35);
      pel.rotation.y=r()*3;
      var pb=P(pel,sp(0.16,11,8),0xffffff,0,0.14,0);pb.scale.set(1.3,0.85,0.8);
      var pn=P(pel,cy(0.035,0.05,0.3,7),0xffffff,0.2,0.34,0);pn.rotation.z=-0.5;
      var beak=P(pel,co(0.05,0.34,7),0xff8a3c,0.42,0.42,0);beak.rotation.z=1.85;}
    var gate=G(g);gate.position.set(1.35,0.14,-0.95);
    P(gate,bx(1.7,0.55,0.5),0xf3ecdf,0,0.28,0);
    var dome=P(gate,sp(0.72,20,13),0x0e7c8c,0,0.62,0);dome.scale.set(1.25,0.72,0.75);
    P(gate,bx(0.55,0.62,0.56),0x33565f,0,0.31,0.1);
    if(lod<2){var bridge=P(g,bx(1.7,0.08,0.34),0xa07850,1.15,0.62,0.35);
      bridge.rotation.y=0.5;
      [-1,1].forEach(function(sd){
        P(g,bx(1.7,0.05,0.05),0x8a5a34,1.15+sd*0.1,0.85,0.35+sd*0.14)
          .rotation.y=0.5;});
      var gor=G(g);gor.position.set(1.55,0.14,1.15);gor.rotation.y=-0.6;
      var gb=P(gor,sp(0.4,14,10),0x374151,0,0.48,0);gb.scale.set(1,1.05,0.85);
      P(gor,sp(0.24,12,9),0x4b5563,0,1.0,0.08);
      [-1,1].forEach(function(sd){
        var arm=P(gor,cy(0.09,0.11,0.72,8),0x374151,sd*0.44,0.42,0.12);
        arm.rotation.z=sd*0.35;});
      var orang=G(g);orang.position.set(0.45,0.14,1.55);orang.rotation.y=0.4;
      var ob2=P(orang,sp(0.34,13,10),0xd2691e,0,0.44,0);ob2.scale.set(1,1.05,0.85);
      P(orang,sp(0.2,11,8),0xe08a3e,0,0.92,0.06);
      [-1,1].forEach(function(sd){
        var arm2=P(orang,cy(0.07,0.09,0.8,8),0xd2691e,sd*0.4,0.55,0.1);
        arm2.rotation.z=sd*-1.15;});
      var kom=G(g);kom.position.set(-0.15,0.18,-1.35);kom.rotation.y=0.8;
      var kb=P(kom,sp(0.34,13,9),0x6b7c4a,0,0.2,0);kb.scale.set(1.7,0.55,0.7);
      var tail=P(kom,co(0.14,0.85,8),0x5a6b3e,-0.85,0.16,0);tail.rotation.z=1.45;
      P(kom,bx(0.36,0.18,0.26),0x7c8c55,0.68,0.24,0);
      K.scatterTrees(g,lod===0?22:11,2.5,2.3,function(x,z){
        return Math.hypot(x+1.05,z-0.95)<1.25||Math.hypot(x-1.35,z+0.95)<1.15;},
        seed,lod,0,0.12);}
    return{g:g,h:1.95,r:2.6};};
  /* Setu Babakan: lake, Rumah Kebaya, stilt house, ondel-ondel pair */
  B.setubabakan=function(lod,seed){var g=G();
    pad(g,2.6,2.4,0x8fd46a,seed);P(g,bx(4.8,0.06,4.1),0xbfe3a8,0,0.13,0);
    var lake=P(g,cy(1.5,1.62,0.1,32),WATER(0x2bb8d6),0.55,0.2,0.95);
    lake.scale.z=0.72;
    var kebaya=G(g);kebaya.position.set(-1.35,0.14,-0.85);
    P(kebaya,bx(1.55,0.62,1.0),0xf7ead2,0,0.45,0);
    [-1,1].forEach(function(sd){
      var slope=P(kebaya,bx(1.05,0.09,1.3),0xb84a2b,sd*0.42,1.02,0);
      slope.rotation.z=sd*-0.52;
      var lip=P(kebaya,bx(0.42,0.08,1.3),0x9c3d22,sd*0.88,1.18,0);
      lip.rotation.z=sd*0.38;});
    P(kebaya,bx(1.7,0.07,0.55),0xe5d9bf,0,0.72,0.72);
    if(lod<2)for(var i=0;i<6;i++)
      P(kebaya,cy(0.028,0.028,0.62,6),0x8a5a34,-0.72+i*0.29,0.42,0.92);
    var stilt=G(g);stilt.position.set(0.75,0.14,-1.15);
    [[-0.42,-0.3],[0.42,-0.3],[-0.42,0.3],[0.42,0.3]].forEach(function(q){
      P(stilt,cy(0.045,0.055,0.62,7),0x6b4423,q[0],0.31,q[1]);});
    P(stilt,bx(1.15,0.55,0.85),0xd9b48c,0,0.9,0);
    var srf=P(stilt,new THREE.ConeGeometry(0.95,0.5,4),0x8a5a34,0,1.42,0,Math.PI/4);
    srf.scale.set(1,1,0.75);
    function ondel(x,z,faceC,costC){var o=G(g);o.position.set(x,0.14,z);
      P(o,cy(0.3,0.42,1.25,14),costC,0,0.72,0);
      P(o,tor(0.34,0.05,7,18),GOLD,0,1.28,0).rotation.x=Math.PI/2;
      P(o,sp(0.27,14,11),faceC,0,1.62,0);
      [-1,1].forEach(function(sd){
        P(o,sp(0.045,7,6),0x1f2937,sd*0.1,1.68,0.24);
        var arm=P(o,cy(0.06,0.08,0.72,8),costC,sd*0.42,0.95,0);
        arm.rotation.z=sd*0.55;});
      P(o,bx(0.16,0.05,0.03),0xd62828,0,1.5,0.26);
      for(var f2=0;f2<7;f2++){var fa=f2/6*Math.PI-Math.PI/2;
        P(o,sp(0.07,8,6),[0xff5a3c,0xffc531,0xdb2777][f2%3],
          Math.cos(fa)*0.3,1.88+Math.sin(fa)*0.14,0);}
      return o;}
    ondel(-1.85,0.75,0xd62828,0x12b5a5);
    ondel(-1.05,1.05,0xffffff,0xdb2777);
    if(lod<2){K.boat(g,1.15,1.15,-0.4,0xff8a3c,lod,0.8);
      K.boat(g,-0.15,1.45,0.5,0x0e7c8c,lod,0.65);
      K.scatterTrees(g,lod===0?14:7,2.5,2.3,function(x,z){
        return Math.hypot(x-0.55,z-0.95)<1.7||z<-0.35;},seed,lod,0,0.12);}
    return{g:g,h:2.3,r:2.6};};
  /* Tebet Eco Park: orange Infinity Link Bridge over green park */
  B.tebet=function(lod,seed){var g=G();
    pad(g,2.6,2.4,0x7cc96a,seed);P(g,bx(4.8,0.06,4.1),0x8fd46a,0,0.13,0);
    var stream=P(g,bx(4.7,0.05,0.62),WATER(0x2bb8d6),0,0.17,0.55);
    stream.rotation.y=0.16;
    var loop1=P(g,tor(0.85,0.11,lod===0?10:6,lod===0?40:24),0xf97316,-0.62,0.95,-0.25);
    loop1.rotation.set(0.5,0.35,0.2);
    var loop2=P(g,tor(0.85,0.11,lod===0?10:6,lod===0?40:24),0xfb923c,0.62,0.95,-0.25);
    loop2.rotation.set(-0.5,-0.35,-0.2);
    P(g,bx(3.4,0.09,0.42),0xf97316,0,0.62,-0.25);
    [-1.55,-0.55,0.55,1.55].forEach(function(px){
      P(g,cy(0.05,0.07,0.62,8),0xe8e8e8,px,0.42,-0.25);});
    if(lod<2){for(var i=0;i<9;i++)
        P(g,bx(0.06,0.34,0.06),0xffffff,-1.6+i*0.4,0.82,-0.02);
      P(g,bx(3.4,0.05,0.05),0xffffff,0,1.0,-0.02);
      var bw=P(g,bx(3.9,0.07,0.5),0xa07850,0,0.24,1.35);bw.rotation.y=-0.1;
      K.scatterTrees(g,lod===0?20:10,2.5,2.3,function(x,z){
        return Math.abs(z+0.25)<0.85||Math.abs(z-0.55)<0.5;},seed,lod,0,0.12);
      K.umbrella(g,-1.7,1.5,0x12b5a5);}
    return{g:g,h:2.1,r:2.6};};
  /* Blok M & MRT: elevated viaduct curve, train, station, towers */
  B.blokm=function(lod,seed){var g=G();
    pad(g,2.6,2.4,0xd8d2c4,seed);P(g,bx(4.8,0.06,4.1),0xe9dfc9,0,0.13,0);
    var pts=[[-2.35,1.55,1.35],[-1.4,1.62,0.75],[-0.3,1.66,0.35],
      [0.85,1.66,0.3],[1.85,1.6,0.7],[2.4,1.5,1.4]];
    for(var i=0;i<pts.length-1;i++){
      var a=pts[i],b=pts[i+1],dx=b[0]-a[0],dz=b[2]-a[2],L=Math.hypot(dx,dz);
      var deck=P(g,bx(L+0.15,0.14,0.62),0xc9ccd1,(a[0]+b[0])/2,a[1],(a[2]+b[2])/2);
      deck.rotation.y=-Math.atan2(dz,dx);
      var rail=P(g,bx(L+0.15,0.05,0.4),0x5a5f66,(a[0]+b[0])/2,a[1]+0.09,(a[2]+b[2])/2);
      rail.rotation.y=-Math.atan2(dz,dx);}
    pts.forEach(function(q){
      P(g,cy(0.09,0.12,q[1]-0.1,9),0xe8e8e8,q[0],(q[1]-0.1)/2+0.1,q[2]);});
    var train=G(g);train.position.set(0.25,1.86,0.32);train.rotation.y=0.03;
    for(var tc=0;tc<3;tc++){var car=G(train);car.position.x=(tc-1)*0.92;
      P(car,bx(0.86,0.42,0.5),0xe8e8e8,0,0.21,0);
      P(car,bx(0.86,0.13,0.52),0x2f7fe0,0,0.3,0);
      P(car,bx(0.88,0.07,0.54),0x374151,0,0.45,0);}
    var nose=P(train,bx(0.3,0.38,0.48),0x2f7fe0,1.55,0.2,0);
    var station=G(g);station.position.set(-1.55,0.14,-0.75);
    P(station,bx(1.9,0.75,1.05),0xf3ecdf,0,0.38,0);
    var srf=P(station,new THREE.ConeGeometry(1.35,0.45,4),0x0e7c8c,0,0.98,0,Math.PI/4);
    srf.scale.set(1,1,0.55);
    P(station,bx(1.5,0.2,0.05),0x2f7fe0,0,0.62,0.55);
    [[1.35,-1.25,2.15,0x7dd3fc],[2.15,-0.45,1.55,0xffe0b2],
     [0.45,-1.6,1.75,0xa5d8e8]].forEach(function(q,i){
      if(lod===2&&i>1)return;
      P(g,bx(0.68,q[2],0.68),q[3],q[0],0.14+q[2]/2,q[1]);
      P(g,bx(0.76,0.09,0.76),0x33565f,q[0],0.18+q[2],q[1]);});
    if(lod<2){var vehC=[0xff5a3c,0xffc531,0xffffff];
      for(var vi=0;vi<4;vi++)
        P(g,bx(0.36,0.15,0.2),vehC[vi%3],-1.5+vi*0.95,0.26,1.85);
      K.scatterTrees(g,lod===0?9:5,2.5,2.3,function(x,z){
        return z>0.05&&z<1.7||z<-0.25;},seed,lod,0,0.12);}
    return{g:g,h:2.6,r:2.6};};
  /* Velodrome Rawamangun: elliptical roof, banked track glimpse */
  B.velodrome=function(lod,seed){var g=G();
    pad(g,2.65,2.4,0xdcead2,seed);P(g,bx(4.9,0.06,4.1),0xe9dfc9,0,0.13,0);
    var bowl=P(g,cy(2.1,2.35,0.85,36),0xe8e1d3,0,0.56,-0.15);bowl.scale.z=0.76;
    var track=P(g,tor(1.62,0.3,lod===0?10:6,lod===0?40:24),0xd9b48c,0,1.02,-0.15);
    track.rotation.x=Math.PI/2;track.scale.set(1,0.74,0.42);
    var infield=P(g,cy(1.3,1.3,0.09,30),0x8fd46a,0,1.0,-0.15);infield.scale.z=0.72;
    var roof=P(g,tor(2.08,0.3,lod===0?10:6,lod===0?44:26),0xffffff,0,1.42,-0.15);
    roof.rotation.x=Math.PI/2;roof.scale.set(1,0.76,0.5);
    var nrib=lod===0?16:9;
    for(var i=0;i<nrib;i++){var a=i/nrib*Math.PI*2;
      sbSeg(g,[Math.cos(a)*2.32,0.85,-0.15+Math.sin(a)*1.78],
        [Math.cos(a)*2.08,1.44,-0.15+Math.sin(a)*1.6],0.032,0x9aa3ab);}
    if(lod<2){var cyc=G(g);cyc.position.set(0.75,1.06,0.35);cyc.rotation.y=-0.7;
      [-0.2,0.2].forEach(function(off){
        P(cyc,tor(0.16,0.022,6,16),0x374151,off,0.16,0);});
      sbSeg(cyc,[-0.2,0.16,0],[0.02,0.38,0],0.025,0xd62828);
      sbSeg(cyc,[0.2,0.16,0],[0.02,0.38,0],0.025,0xd62828);
      P(cyc,cy(0.07,0.1,0.4,8),0x2f7fe0,0.02,0.58,0).rotation.z=0.5;
      P(cyc,sp(0.09,9,7),0xf2c49b,0.2,0.82,0);
      K.scatterTrees(g,lod===0?11:6,2.55,2.3,function(x,z){
        return Math.hypot(x/1.15,z+0.15)<2.2;},seed,lod,0,0.12);}
    return{g:g,h:1.95,r:2.65};};
  /* Halim Perdanakusuma: runway, plane, terminal, tower */
  B.halim=function(lod,seed){var g=G();
    pad(g,2.65,2.4,0xbfe3a8,seed);P(g,bx(4.9,0.06,4.1),0x9fd65a,0,0.13,0);
    var rwy=P(g,bx(4.9,0.07,0.95),0x5a5f66,0,0.18,0.75);rwy.rotation.y=0.1;
    for(var i=0;i<7;i++){var dash=P(g,bx(0.42,0.03,0.09),0xffffff,
      -2.0+i*0.68,0.23,0.75-( -2.0+i*0.68)*0.1);dash.rotation.y=0.1;}
    var plane=G(g);plane.position.set(-0.55,0.62,0.62);plane.rotation.y=0.1;
    var fus=P(plane,cy(0.27,0.27,2.9,lod===0?18:12),0xffffff,0,0,0);
    fus.rotation.z=Math.PI/2;
    var nose=P(plane,sp(0.27,14,10),0xffffff,1.45,0,0);nose.scale.x=1.5;
    P(plane,bx(2.5,0.13,0.56),0x2f7fe0,-0.1,-0.05,0);
    var wing=P(plane,bx(0.62,0.06,2.5),0xe8e8e8,-0.15,-0.12,0);
    [-1,1].forEach(function(sd){
      P(plane,cy(0.11,0.13,0.42,10),0x9aa3ab,-0.15,-0.32,sd*0.72)
        .rotation.z=Math.PI/2;});
    var tail=P(plane,bx(0.55,0.72,0.07),0xd62828,-1.5,0.42,0);
    tail.rotation.z=0.35;
    P(plane,bx(0.45,0.06,1.05),0xe8e8e8,-1.55,0.08,0);
    if(lod<2)for(var w2=0;w2<8;w2++)
      P(plane,bx(0.11,0.11,0.03),0x33565f,-0.95+w2*0.3,0.1,0.27);
    var term=G(g);term.position.set(1.15,0.14,-1.25);
    P(term,bx(2.3,0.62,0.95),0xf3ecdf,0,0.31,0);
    var trf=P(term,new THREE.ConeGeometry(1.6,0.42,4),0x0e7c8c,0,0.83,0,Math.PI/4);
    trf.scale.set(1,1,0.45);
    if(lod<2)for(var t2=0;t2<6;t2++)
      P(term,bx(0.24,0.34,0.03),0x9fd9f2,-0.9+t2*0.36,0.34,0.49);
    var tower=G(g);tower.position.set(-1.95,0.14,-1.35);
    P(tower,cy(0.14,0.2,1.55,11),0xe8e8e8,0,0.78,0);
    P(tower,cy(0.34,0.26,0.34,12),0x33565f,0,1.72,0);
    P(tower,co(0.4,0.3,12),0xd62828,0,2.04,0);
    if(lod<2)K.scatterTrees(g,lod===0?10:5,2.55,2.3,function(x,z){
      return Math.abs(z-0.75)<0.85||z<-0.7;},seed,lod,0,0.12);
    return{g:g,h:2.35,r:2.65};};
  /* Pantjoran PIK: five-storey red pagoda, paifang gate (NW fringe) */
  B.pantjoran=function(lod,seed){var g=G();
    seaPatch(g,2.6,2.4,0x14b8d8,lod,seed);
    var isl=P(g,cy(2.2,2.45,0.32,30),0xf6dc9f,0,0.18,-0.35);isl.scale.z=0.85;
    var gr=P(g,cy(1.95,2.15,0.3,28),0x8fd46a,0,0.3,-0.45);gr.scale.z=0.82;
    var pag=G(g);pag.position.set(-0.55,0.42,-0.75);
    var ww=1.25;
    for(var tier=0;tier<5;tier++){var ty=tier*0.52;
      P(pag,bx(ww,0.42,ww*0.82),tier%2?0xd9534f:0xd62828,0,ty+0.21,0);
      if(lod<2)for(var w2=0;w2<3;w2++)
        P(pag,bx(0.14,0.22,0.03),0xf2c200,(w2-1)*ww*0.3,ty+0.22,ww*0.42);
      sbTempleRoof(pag,0,ty+0.42,0,ww*1.5,0x374151);
      ww*=0.82;}
    P(pag,cy(0.03,0.03,0.4,7),GOLD,0,2.95,0);
    P(pag,sp(0.08,9,7),GOLD,0,3.2,0);
    var gate=G(g);gate.position.set(1.15,0.42,0.55);gate.rotation.y=-0.35;
    [-1,1].forEach(function(sd){
      P(gate,bx(0.3,1.25,0.3),0xd62828,sd*0.78,0.62,0);
      P(gate,cy(0.13,0.13,0.16,11),0xf2c200,sd*0.78,1.33,0);});
    P(gate,bx(2.05,0.28,0.36),0xd62828,0,1.32,0);
    sbTempleRoof(gate,0,1.46,0,2.25,0x374151);
    if(lod<2){[-0.45,0,0.45].forEach(function(off){
        var lan=P(gate,sp(0.12,10,8),0xff3b30,off,1.02,0);lan.scale.y=1.2;});
      var guan=G(g);guan.position.set(1.55,0.42,-1.15);
      P(guan,cy(0.3,0.38,0.3,13),0xe8e1d3,0,0.15,0);
      P(guan,cy(0.13,0.24,0.85,12),0xffffff,0,0.72,0);
      P(guan,sp(0.15,11,8),0xffffff,0,1.32,0);
      K.boat(g,-1.85,1.35,0.6,0xffc531,lod,0.75);
      [[1.95,0.15,0.42],[-1.95,-0.55,0.46]].forEach(function(q){
        var p=K.palm(g,q[0],q[1],q[2],lod,0.25);p.position.y=0.42;});}
    return{g:g,h:3.85,r:2.6};};
  /* Kepulauan Seribu heroes */
  B.pulautidung=function(lod,seed){var g=G();
    seaPatch(g,2.7,2.45,0x12c7d8,lod,seed);
    jkIslet(g,-1.35,-0.35,0.92,lod,seed);
    jkIslet(g,1.4,0.35,0.85,lod,seed+3);
    var pts=[[-0.85,0.42,-0.2],[-0.4,0.85,0.0],[0.05,1.02,0.08],
      [0.5,0.85,0.18],[0.95,0.45,0.3]];
    for(var i=0;i<pts.length-1;i++)
      sbSeg(g,pts[i],pts[i+1],0.075,0xff8fab);
    pts.forEach(function(q){
      P(g,cy(0.04,0.05,q[1],7),0xe8e8e8,q[0],q[1]/2,q[2]);});
    if(lod<2){for(var h2=0;h2<4;h2++)
        P(g,sp(0.09,9,7),0xff5a8a,-0.55+h2*0.38,1.18-Math.abs(h2-1.5)*0.12,
          0.02+h2*0.07);
      K.boat(g,-0.25,1.65,0.4,0xffc531,lod,0.8);
      K.umbrella(g,-1.75,0.65,0xff5a3c);}
    return{g:g,h:1.85,r:2.7};};
  B.pulaubidadari=function(lod,seed){var g=G();
    seaPatch(g,2.6,2.4,0x14b8d8,lod,seed);
    jkIslet(g,0,-0.25,1.05,lod,seed);
    var fort=G(g);fort.position.set(-0.55,0.45,-0.75);fort.rotation.y=0.4;
    [[-0.65,-0.4],[0.65,-0.4],[0.65,0.4]].forEach(function(q,i){
      P(fort,bx(1.35,0.55,0.18),0xb8a88a,q[0]*(i===2?0.5:0),0.28,
        i===2?0:q[1]).rotation.y=i===2?Math.PI/2:0;});
    P(fort,cy(0.26,0.32,0.95,12),0xc7b79a,-0.65,0.48,-0.4);
    P(fort,cy(0.3,0.3,0.1,12),0xa89478,-0.65,1.0,-0.4);
    if(lod<2){K.rocks(g,lod===0?8:4,1.6,1.3,0xb8a88a,seed,lod,0.1,0.24,0.3);
      var hut=K.house(g,1.05,0.55,0.55,0.48,0.36,0xe7c697,0x8a5a34,-0.4,lod);
      hut.position.y=0.42;
      K.boat(g,1.65,1.45,-0.6,0xffffff,lod,0.8);
      K.umbrella(g,-1.35,0.85,0x12b5a5);}
    return{g:g,h:1.95,r:2.6};};
  B.pulaupramuka=function(lod,seed){var g=G(),r=rng(seed||103);
    seaPatch(g,2.65,2.4,0x12c7d8,lod,seed);
    jkIslet(g,-0.25,-0.3,1.12,lod,seed);
    var roofC=[0xc2410c,0x0e7c8c,0xb84a2b,0x374151];
    [[-1.15,-0.75],[0.15,-1.05],[0.95,-0.55],[-0.55,0.15]].forEach(function(q,i){
      if(lod===2&&i>1)return;
      var hut=K.house(g,q[0],q[1],0.52,0.46,0.34,0xfff3e0,roofC[i%4],
        r()*0.8-0.4,lod);hut.position.y=0.45;});
    var turtle=G(g);turtle.position.set(1.25,0.16,1.05);turtle.rotation.y=-0.7;
    var shell=P(turtle,sp(0.42,16,11),0x2f7d3e,0,0.16,0);
    shell.scale.set(1.25,0.55,0.95);
    P(turtle,sp(0.14,10,8),0x3f9e4a,0.58,0.16,0);
    [[-0.35,-0.42],[0.35,-0.42],[-0.35,0.42],[0.35,0.42]].forEach(function(q){
      var fl=P(turtle,sp(0.16,9,7),0x3f9e4a,q[0],0.06,q[1]);
      fl.scale.set(1.2,0.35,0.7);fl.rotation.y=q[1]>0?0.6:-0.6;});
    if(lod<2){P(g,bx(0.34,0.07,1.5),0xa07850,0.65,0.2,1.25).rotation.y=0.35;
      K.boat(g,-1.7,1.35,0.5,0xff8a3c,lod,0.8);
      for(var i=0;i<4;i++)P(g,sp(0.08,8,6),0xffc531,
        -1.9+i*0.55,0.14,1.95-Math.abs(i-1.5)*0.15);}
    return{g:g,h:1.75,r:2.65};};
  B.pulaupari=function(lod,seed){var g=G();
    seaPatch(g,2.6,2.4,0x12c7d8,lod,seed);
    jkIslet(g,0,-0.2,1.08,lod,seed);
    if(lod<2){var hut=K.house(g,-0.85,0.35,0.55,0.48,0.36,0xe7c697,0x8a5a34,0.4,lod);
      hut.position.y=0.42;
      P(g,bx(0.3,0.06,1.35),0xa07850,0.85,0.18,1.05).rotation.y=-0.3;
      K.boat(g,1.55,1.55,-0.5,0xffc531,lod,0.85);
      K.umbrella(g,0.95,0.55,0xff5a3c);
      for(var i=0;i<5;i++)P(g,sp(0.085,8,6),i%2?0xffc531:0xff5a3c,
        -1.7+i*0.62,0.14,1.8-Math.abs(i-2)*0.16);}
    return{g:g,h:1.8,r:2.6};};
  B.pulaulharapan=function(lod,seed){var g=G(),r=rng(seed||107);
    seaPatch(g,2.65,2.4,0x0fb9c9,lod,seed);
    jkIslet(g,-0.65,-0.45,0.95,lod,seed);
    jkIslet(g,1.35,0.65,0.62,lod,seed+5);
    if(lod<2){var hut=K.house(g,-1.0,0.15,0.52,0.46,0.34,0xfff3e0,0xc2410c,-0.3,lod);
      hut.position.y=0.42;
      K.boat(g,0.15,1.55,0.35,0xffffff,lod,0.9);
      K.boat(g,-1.85,1.15,0.9,0xff8a3c,lod,0.65);
      for(var i=0;i<4;i++)P(g,sp(0.08,8,6),0xffc531,
        0.75+i*0.5,0.14,1.9-Math.abs(i-1.5)*0.14);}
    return{g:g,h:1.8,r:2.65};};
  /* ---------- Banten heroes (research 2026-12-24): C around the land,
     west-coast diagonal Anyer>Carita>Lesung>Ujung Kulon, Krakatau offshore
     in the strait, Baduy inland, Sawarna SE Indian-Ocean edge, Old Banten N. */
  function foamRing(g,x,z,rx,rz,lod,y){var f=new THREE.Mesh(tor(1.0,0.045,4,lod===0?40:20),cm(0xffffff));
    f.rotation.x=Math.PI/2;f.scale.set(rx,rz,1);f.position.set(x,y==null?0.07:y,z);g.add(f);return f;}
  function warung(g,x,z,ry,col,lod){var w=G(g);w.position.set(x,0.1,z);w.rotation.y=ry||0;
    P(w,bx(0.52,0.3,0.4),0xf3e5cf,0,0.15,0);
    var rf=P(w,new THREE.ConeGeometry(0.44,0.22,4),col||0x0e7c8c,0,0.41,0,Math.PI/4);rf.scale.z=0.8;
    if(lod<2){P(w,bx(0.44,0.16,0.02),0x5b3a1e,0,0.18,0.21);
      P(w,bx(0.5,0.03,0.16),col||0x0e7c8c,0,0.3,0.26);}return w;}
  /* Anyer: plain-white Cikoneng lighthouse (1885, no stripes) + Karang Bolong arch */
  B.anyer=function(lod,seed){var g=G(),r=rng(seed||201);
    seaPatch(g,2.6,2.4,0x1b9ec4,lod,seed);
    P(g,ext(shp(blob(30,1.55,2.25,0.1,seed)),0.12,0.05,2),0xcbb59a,0.85,0.02,0); /* grey-brown volcanic sand */
    P(g,ext(shp(blob(24,1.15,2.0,0.14,seed+1)),0.16,0.04,2),0x6fc85a,1.35,0.02,-0.2);
    foamRing(g,-0.55,0,0.5,2.15,lod,0.06);
    var lh=G(g);lh.position.set(0.75,0.12,-0.75);
    P(lh,cy(0.42,0.5,0.22,lod===0?24:12),0xe8e1d3,0,0.11,0);
    P(lh,cy(0.21,0.34,2.5,lod===0?32:16),0xffffff,0,1.45,0); /* tapered white shaft */
    if(lod<2){[0.75,1.45,2.15].forEach(function(y){P(lh,cy(0.27-(y-0.75)*0.045,0.28-(y-0.75)*0.045,0.07,20),0xf0ead8,0,y,0);});
      var wins=[];for(var wi=0;wi<5;wi++)wins.push(mtx(0,0.65+wi*0.48,0.3-wi*0.022,0,1));
      inst(lh,comp(function(n){P(n,bx(0.09,0.16,0.03),0x2f4a55,0,0,0);}),wins);}
    P(lh,cy(0.34,0.26,0.14,lod===0?24:12),0xe8e1d3,0,2.77,0); /* gallery deck */
    if(lod<2){var bal=[],nb=lod===0?20:12;
      for(var bi=0;bi<nb;bi++){var ba=bi/nb*Math.PI*2;bal.push(mtx(Math.cos(ba)*0.32,2.95,Math.sin(ba)*0.32,0,1));}
      inst(lh,comp(function(n){P(n,cy(0.014,0.014,0.22,5),0x374151,0,0,0);}),bal);
      var rail=new THREE.Mesh(tor(0.32,0.018,4,lod===0?32:16),cm(0x374151));
      rail.rotation.x=Math.PI/2;rail.position.y=3.06;lh.add(rail);}
    P(lh,cy(0.17,0.19,0.34,lod===0?16:10),0xffd76a,0,3.02,0); /* lantern lens */
    P(lh,co(0.27,0.34,lod===0?20:10),0x374151,0,3.36,0);
    P(lh,sp(0.05,8,6),GOLD,0,3.58,0);
    var beam=P(lh,co(0.34,1.9,lod===0?16:8),new THREE.MeshStandardMaterial({color:0xfff3c4,transparent:true,opacity:0.3,roughness:1}),-1.05,3.02,0,0,0,Math.PI/2-0.1);
    K.house(g,1.55,0.15,0.62,0.52,0.42,0xffffff,0xb84a2b,0.3,lod).position.y=0.14; /* keeper house */
    P(g,bx(0.3,0.5,0.12),0xd9d2c3,0.15,0.37,-0.15); /* 0-km monument */
    P(g,bx(0.34,0.08,0.16),0xff5a3c,0.15,0.66,-0.15);
    /* Karang Bolong: holed rock arch, donut hole facing camera */
    var arch=G(g);arch.position.set(0.1,0.05,1.25);arch.rotation.y=0.25;
    var ring=new THREE.Mesh(tor(0.52,0.3,lod===0?14:8,lod===0?36:18,Math.PI),cm(0x6f6455));
    ring.position.y=0.12;arch.add(ring);
    [-0.52,0.52].forEach(function(x){var leg=P(arch,ic(0.34,lod===0?2:1),0x7d7264,x,0.18,0);leg.scale.y=1.25;});
    P(arch,ic(0.3,lod===0?1:0),0x5cc45a,0,1.0,0).scale.y=0.4;
    if(lod<2){K.stairs(arch,0.62,0.35,-0.7,lod===0?6:3,0.24,0.07,0.09,0xb8a88a);
      K.rocks(g,lod===0?12:5,0.7,0.5,0x7d7264,seed,lod,0.07,0.18,0.03);
      warung(g,1.7,0.95,-0.4,0xff5a3c,lod);warung(g,1.85,1.55,-0.2,0x12b5a5,lod);
      var bb=G(g);bb.position.set(-1.35,0.1,1.15);bb.rotation.y=0.7;
      P(bb,cy(0.11,0.11,0.85,10),0xffc531,0,0.06,0,0,0,Math.PI/2);
      P(bb,bx(0.5,0.05,0.2),0xff5a3c,0,0.14,0);}
    var palms=lod===0?6:lod===1?4:2;
    for(var pi=0;pi<palms;pi++)K.palm(g,1.15+r()*0.9,-1.7+pi*0.62,0.4+r()*0.16,lod,0.25+r()*0.3).position.y=0.12;
    return{g:g,h:3.85,r:2.6};};
  /* Carita: Curug Putri Little Green Canyon leads, beach+jetty in front */
  B.carita=function(lod,seed){var g=G(),r=rng(seed||203);
    seaPatch(g,2.6,2.4,0x22a8c8,lod,seed);
    P(g,ext(shp(blob(28,2.2,0.85,0.1,seed)),0.12,0.04,2),0xe3d3ae,0,0.02,1.35); /* pale warm-grey sand */
    P(g,ext(shp(blob(28,2.3,1.5,0.12,seed+1)),0.16,0.05,2),0x4f9e4a,0,0.02,-0.75);
    /* twin stratified canyon walls pinching emerald river */
    [-1,1].forEach(function(side){
      var bands=[0x8a6a4a,0xa07850,0x75563c,0xb08a5e,0x8a6a4a,0x9c7a54];
      var nb2=lod===0?6:4;
      for(var bi2=0;bi2<nb2;bi2++){var wy=0.25+bi2*0.3,wx=side*(0.98-bi2*0.07);
        var wall=hill(g,0.72,0.34,1.55,bands[bi2%6],lod===0?22:12,seed+bi2*3+side,wx,-0.75,0.22);
        wall.position.y=wy;}
      P(g,ic(0.62,lod===0?2:1),0x2f8f4e,side*0.95,2.15,-0.85).scale.y=0.55;});
    var river=P(g,bx(0.52,0.05,2.7),WATER(0x1fc8a8),0,0.32,-0.55);river.rotation.x=0.1;
    P(g,cy(0.42,0.48,0.07,lod===0?24:12),WATER(0x2bd8b8),0,0.2,0.95); /* pool */
    foamRing(g,0,0.95,0.45,0.45,lod,0.26);
    var falls=P(g,bx(0.34,0.62,0.05),0xe9fbff,0,0.62,-1.95);falls.rotation.x=0.18; /* small falls */
    if(lod<2){for(var fi=0;fi<(lod===0?7:3);fi++)
      P(g,bx(0.035,0.55,0.02),0xbfe9ff,-0.14+fi*0.047,0.6,-1.9).rotation.x=0.18;
      K.rocks(g,lod===0?14:6,0.55,1.2,0x8d8378,seed,lod,0.06,0.16,0.3);
      /* jetty + fast-boat, wake V pointing west to Krakatau */
      P(g,bx(0.24,0.06,1.15),0xa07850,-0.9,0.16,1.75);
      var fb=G(g);fb.position.set(-1.55,0.1,1.9);fb.rotation.y=Math.PI/2+0.25;
      P(fb,cy(0.15,0.1,0.95,10),0xffffff,0,0.08,0,0,0,Math.PI/2).scale.z=0.62;
      P(fb,bx(0.42,0.16,0.3),0x0e7c8c,0.02,0.24,0);
      [-0.09,0.09].forEach(function(z){P(fb,bx(0.12,0.2,0.09),0x374151,-0.52,0.12,z);});
      [-1,1].forEach(function(s2){var wk=P(g,bx(0.85,0.02,0.07),0xe9fbff,-1.55-0.55,0.07,1.9+s2*0.3);
        wk.rotation.y=s2*0.42;});
      warung(g,1.55,1.35,-0.3,0xff8a3c,lod);}
    K.scatterTrees(g,lod===0?26:12,2.3,1.1,function(x,z){return Math.abs(x)<1.25;},seed,lod,0,0.14)
;
    var palms2=lod===0?5:3;
    for(var pj=0;pj<palms2;pj++)K.palm(g,-1.8+pj*0.9,1.15+r()*0.3,0.4+r()*0.14,lod,0.3).position.y=0.1;
    return{g:g,h:2.5,r:2.6};};
  /* Tanjung Lesung: mortar-shaped white spit, manicured resort, calm lagoon */
  B.tanjunglesung=function(lod,seed){var g=G(),r=rng(seed||205);
    seaPatch(g,2.65,2.45,0x1fa8c8,lod,seed);
    /* lesung spit: curved white-sand arm around glassy lagoon */
    var spit=P(g,ext(shp(blob(34,2.25,1.75,0.08,seed)),0.16,0.06,2),0xfaf3dd,-0.15,0.02,-0.25);
    P(g,ext(shp(blob(30,1.85,1.35,0.1,seed+1)),0.2,0.05,2),0x8fd46a,-0.25,0.04,-0.45);
    P(g,cy(1.05,1.12,0.07,lod===0?36:18),WATER(0x5fe0d8),0.75,0.1,1.05).scale.z=0.72; /* lagoon */
    foamRing(g,0.75,1.05,1.08,0.78,lod,0.13);
    foamRing(g,-0.15,-0.25,2.28,1.78,lod,0.05);
    var cotC=[0xfff7ea,0xffffff,0xf3e5cf];
    var cots=[[-1.45,-1.15],[-0.75,-1.45],[0.05,-1.5],[-1.6,-0.35],[-0.85,-0.7],[0.75,-1.25]];
    cots.forEach(function(q,i){if(lod===2&&i>3)return;
      var c=K.house(g,q[0],q[1],0.55,0.48,0.36,cotC[i%3],0x4a3628,(r()-0.5)*0.5,lod);
      c.position.y=0.22;
      if(lod<2)P(g,bx(0.34,0.04,0.22),WATER(0x2bd8d8),q[0]+0.42,0.26,q[1]+0.3);}); /* plunge pools */
    var club=G(g);club.position.set(0.15,0.22,0.15);
    P(club,bx(0.95,0.34,0.7),0xffffff,0,0.17,0);
    var cr=P(club,new THREE.ConeGeometry(0.78,0.36,4),0x8a5a34,0,0.52,0,Math.PI/4);cr.scale.z=0.78;
    P(club,cy(0.34,0.34,0.05,20),WATER(0x2bb8d6),0.75,0.06,0.35);
    if(lod<2){P(g,bx(0.2,0.06,1.25),0xa07850,1.55,0.14,0.35).rotation.y=0.5; /* jetty */
      K.boat(g,2.0,0.95,-0.8,0xffffff,lod,0.85);K.boat(g,1.75,-0.15,-0.4,0xffc531,lod,0.7);
      /* golf green + flag */
      P(g,cy(0.52,0.56,0.06,24),0x57c84e,-1.55,0.24,0.75).scale.z=0.75;
      P(g,cy(0.015,0.015,0.42,5),0xffffff,-1.45,0.48,0.7);
      P(g,bx(0.2,0.11,0.015),0xff3b30,-1.35,0.64,0.7);
      /* lesung mortar + pestle sculpture */
      var les=G(g);les.position.set(1.25,0.2,-0.85);
      P(les,cy(0.3,0.2,0.34,lod===0?18:10),0x8a6a4a,0,0.17,0);
      P(les,cy(0.24,0.24,0.05,18),0x5b3a1e,0,0.35,0);
      var pest=P(les,cy(0.045,0.06,0.72,8),0xa07850,0.16,0.55,0);pest.rotation.z=-0.6;}
    var palms3=lod===0?7:4;
    for(var pk=0;pk<palms3;pk++){var pa=pk/palms3*Math.PI*1.5+2.6;
      K.palm(g,Math.cos(pa)*1.95-0.15,Math.sin(pa)*1.5-0.25,0.38+r()*0.13,lod,0.3).position.y=0.14;}
    return{g:g,h:1.35,r:2.65};};
  /* Sawarna: twin sail stacks in dark Indian-Ocean surf, stepped cliff, cave */
  B.sawarna=function(lod,seed){var g=G(),r=rng(seed||207);
    seaPatch(g,2.65,2.45,0x0e6ea8,lod,seed); /* darkest ocean */
    P(g,ext(shp(blob(30,2.3,1.05,0.1,seed)),0.14,0.05,2),0xf6e3b8,0,0.02,-1.15); /* white cove */
    /* stepped coral cliff headland behind */
    for(var st=0;st<(lod===0?4:3);st++)
      P(g,bx(3.6-st*0.55,0.3,0.62),[0xb8a88a,0xc7b79a,0xa89a80,0xd9c7a5][st],-0.25,0.28+st*0.3,-1.95+st*0.18);
    P(g,ext(shp(blob(24,1.9,0.6,0.16,seed+2)),0.16,0.04,2),0x57a84e,-0.25,1.32,-1.7);
    var cave=P(g,new THREE.SphereGeometry(0.34,lod===0?16:10,lod===0?10:6,0,Math.PI*2,0,Math.PI/2),
      0x1e1a17,1.15,0.18,-1.6);cave.scale.set(1,1.1,0.4); /* Goa Lalay mouth */
    /* twin sail-shaped sea stacks facing south */
    [[-0.72,1.05,1.95,-0.14],[0.55,1.3,1.55,0.18]].forEach(function(q,i){
      var stack=hill(g,0.52,1,0.34,i?0xa89a80:0xb8a88a,lod===0?26:14,seed+i*7,q[0],q[1],0.3);
      stack.scale.y=q[2];stack.rotation.z=q[3];stack.position.y=0.02;
      if(lod<2)[0.45,0.85,1.25].forEach(function(y){
        var band=new THREE.Mesh(tor(0.4-y*0.13,0.028,4,lod===0?24:12),cm(0x8d7f68));
        band.rotation.x=Math.PI/2;band.scale.set(1.25,0.8,1);
        band.position.set(q[0]+q[3]*-y*0.9,y,q[1]);g.add(band);});
      foamRing(g,q[0],q[1],0.62,0.48,lod,0.07);});
    /* curling surf wave, the only big wave on the map */
    var wave=new THREE.Mesh(tor(0.85,0.24,lod===0?12:7,lod===0?36:18,Math.PI*1.05),
      new THREE.MeshStandardMaterial({color:0x1fb8c8,roughness:0.25,transparent:true,opacity:0.92}));
    wave.position.set(-1.55,0.32,0.55);wave.rotation.set(0,0.5,2.45);g.add(wave);
    var crest=new THREE.Mesh(tor(0.85,0.09,6,lod===0?36:18,Math.PI*0.7),cm(0xffffff));
    crest.position.set(-1.55,0.36,0.55);crest.rotation.set(0,0.5,2.75);g.add(crest);
    if(lod<2){[[-1.15,1.15,0xff5a3c],[1.45,0.75,0xffc531]].forEach(function(q){
        var bd=P(g,bx(0.09,0.03,0.52),q[2],q[0],0.16,q[1]);bd.rotation.y=0.5;
        P(g,cy(0.045,0.055,0.3,6),0x8a5a34,q[0],0.34,q[1]);
        P(g,sp(0.06,8,6),0xc98a5a,q[0],0.54,q[1]);});
      /* rice terraces + homestays behind */
      for(var tr2=0;tr2<3;tr2++)P(g,bx(1.15-tr2*0.2,0.08,0.3),
        [0x8fd14f,0x6fbf4a,0xb9e36a][tr2],1.55,0.3+tr2*0.16,-1.15+tr2*0.3);
      K.house(g,-1.75,-1.35,0.55,0.46,0.36,0xfff3e0,0xb84a2b,0.3,lod).position.y=0.16;
      K.house(g,-1.15,-1.6,0.5,0.44,0.34,0xffffff,0x7c2d12,-0.2,lod).position.y=0.16;
      var casc=P(g,bx(0.12,0.85,0.03),0xe9fbff,-1.55,0.75,-1.62);casc.rotation.x=0.15;}
    foamRing(g,0,-0.35,2.25,0.55,lod,0.06);
    return{g:g,h:2.2,r:2.65};};
  /* Ujung Kulon: densest rainforest, Javan rhino (one small horn) at wallow */
  B.ujungkulon=function(lod,seed){var g=G(),r=rng(seed||209);
    seaPatch(g,2.65,2.45,0x1598b8,lod,seed);
    P(g,ext(shp(blob(34,2.35,2.0,0.1,seed)),0.18,0.06,2),0x2e7d46,-0.2,0.02,-0.35);
    hill(g,1.7,0.85,1.35,0x357f47,lod===0?26:14,seed+1,-0.55,-0.95,0.16); /* Gunung Honje */
    P(g,cy(0.78,0.88,0.07,lod===0?28:14),0x8a6a4a,0.35,0.2,0.55).scale.z=0.78; /* mud wallow */
    P(g,cy(0.55,0.62,0.05,24),WATER(0x6a8a6a),0.35,0.24,0.55).scale.z=0.75;
    /* rhino hero */
    var rh=G(g);rh.position.set(0.35,0.22,0.55);rh.rotation.y=-0.55;
    var body=P(rh,sp(0.62,lod===0?28:16,lod===0?20:10),0x8d8578,0,0.62,0);
    body.scale.set(1.35,0.92,0.82);
    var head=P(rh,sp(0.34,lod===0?20:12,lod===0?14:8),0x857d6e,0.88,0.52,0);
    head.scale.set(1.25,0.9,0.8);
    P(rh,co(0.055,0.24,lod===0?12:8),0xd9d2c3,1.08,0.82,0).rotation.z=-0.35; /* single short horn */
    [-1,1].forEach(function(s2){
      P(rh,co(0.09,0.2,8),0x7d7566,0.68,0.88,s2*0.2).rotation.x=s2*0.4; /* ears */
      P(rh,sp(0.045,8,6),0x2a241e,0.98,0.62,s2*0.24);}); /* eyes */
    var lip=P(rh,co(0.11,0.3,10),0x7d7566,1.28,0.38,0);lip.rotation.z=1.9; /* prehensile lip */
    [[-0.52,-0.3],[-0.52,0.3],[0.5,-0.3],[0.5,0.3]].forEach(function(q){
      P(rh,cy(0.13,0.16,0.55,lod===0?14:8),0x857d6e,q[0],0.27,q[1]);
      P(rh,cy(0.17,0.18,0.09,12),0x6f665b,q[0],0.05,q[1]);});
    if(lod<2){[-0.55,-0.15,0.3,0.62].forEach(function(x,i){ /* armour fold grooves */
        var fold=new THREE.Mesh(tor(0.52-i*0.03,0.035,5,lod===0?28:14),cm(0x6f665b));
        fold.rotation.y=Math.PI/2;fold.scale.set(1,1.05,0.82);
        fold.position.set(x,0.62,0);rh.add(fold);});
      var tail=P(rh,cy(0.03,0.015,0.5,6),0x7d7566,-0.88,0.55,0);tail.rotation.z=0.5;
      P(rh,sp(0.07,8,6),0x5b5348,-1.0,0.32,0);}
    /* multi-layer canopy: instanced trees + emergent buttress trees */
    K.scatterTrees(g,lod===0?70:lod===1?38:14,2.35,1.95,function(x,z){
      return Math.hypot(x-0.35,z-0.55)<1.15||z>1.55;},seed,lod,0.15,0.16);
    [[-1.7,-1.3],[-0.4,-1.75],[1.25,-1.25],[-1.95,0.35],[1.8,-0.35]].forEach(function(q,i){
      if(lod===2&&i>2)return;var em=G(g);em.position.set(q[0],0.14,q[1]);
      P(em,cy(0.09,0.2,1.5,lod===0?12:7),0x6b4a2e,0,0.75,0);
      if(lod<2)for(var bt=0;bt<4;bt++){var ba2=bt/4*Math.PI*2;
        var fin=P(em,bx(0.34,0.5,0.05),0x7a5a38,Math.cos(ba2)*0.18,0.25,Math.sin(ba2)*0.18);
        fin.rotation.y=-ba2;}
      P(em,ic(0.62,lod===0?2:1),i%2?0x2f8f4e:0x357f47,0,1.85,0).scale.y=0.72;
      P(em,ic(0.42,lod===0?1:0),0x3f9e4a,0.4,1.6,0.2).scale.y=0.7;});
    /* Peucang islet + ranger post across narrow channel, boat-only jetty */
    P(g,ext(shp(blob(24,0.95,0.62,0.14,seed+3)),0.14,0.05,2),0xf6dc9f,1.55,0.02,1.75);
    P(g,ext(shp(blob(20,0.72,0.45,0.16,seed+4)),0.18,0.04,2),0x4f9e4a,1.55,0.04,1.75);
    K.house(g,1.45,1.7,0.52,0.44,0.34,0xfff3e0,0x0a6b3c,0.4,lod).position.y=0.2;
    if(lod<2){P(g,bx(0.2,0.05,0.95),0xa07850,0.95,0.13,1.45).rotation.y=0.6;
      K.boat(g,0.45,1.85,0.9,0x0e7c8c,lod,0.8);
      /* peacock secondary fauna */
      var pc=G(g);pc.position.set(-1.25,0.2,0.95);
      P(pc,sp(0.13,10,8),0x1565c0,0,0.16,0).scale.set(1.3,0.8,0.8);
      P(pc,cy(0.025,0.035,0.3,6),0x1565c0,0.16,0.34,0);
      var fan=P(pc,new THREE.ConeGeometry(0.34,0.55,10),0x12b5a5,-0.24,0.42,0);
      fan.scale.z=0.18;fan.rotation.z=0.5;}
    return{g:g,h:2.35,r:2.65};};
  /* Baduy: leuit row with rat-guard discs, stilt houses on slope, bamboo bridge */
  B.baduy=function(lod,seed){var g=G(),r=rng(seed||211);
    pad(g,2.55,2.3,0x4f9e4a,seed);
    hill(g,2.4,1.25,1.7,0x57a84e,lod===0?30:16,seed+1,0,-0.85,0.1); /* Kendeng slope */
    /* huma dry-field patchwork, not wet sawah */
    var huma=[0xd8c98a,0xb9c96a,0x9dbe7a,0xe6d98a,0x8ccf52];
    for(var hf=0;hf<(lod===0?9:5);hf++){
      var hx2=-1.9+(hf%3)*1.35,hz2=-1.75+Math.floor(hf/3)*0.75;
      var patch=P(g,bx(1.2,0.05,0.62),huma[hf%5],hx2,0.95-Math.floor(hf/3)*0.34,hz2);
      patch.rotation.x=0.32;}
    function stiltHouse(x,z,y,s,ry){var h=G(g);h.position.set(x,y,z);h.rotation.y=ry||0;h.scale.setScalar(s);
      [[-0.3,-0.24],[0.3,-0.24],[-0.3,0.24],[0.3,0.24]].forEach(function(q,i){
        P(h,cy(0.035,0.045,0.55+i*0.07,6),0x8a6a4a,q[0],0.2+i*0.03,q[1]);}); /* uneven stilts */
      P(h,bx(0.78,0.5,0.62),0xc9a86a,0,0.72,0); /* woven bamboo walls */
      if(lod<2)for(var wv=0;wv<4;wv++)P(h,bx(0.8,0.035,0.64),0xb08a54,0,0.55+wv*0.12,0);
      var rf=P(h,new THREE.ConeGeometry(0.68,0.62,lod===0?4:4),0x5e4a32,0,1.28,0,Math.PI/4);
      rf.scale.z=0.82; /* steep kiray thatch */
      P(h,bx(0.2,0.34,0.03),0x4a3628,0,0.68,0.32);return h;}
    var houses=[[-1.55,-0.55,0.62],[-0.55,-0.85,0.78],[0.5,-0.7,0.72],[1.45,-0.5,0.58],
      [-1.05,0.15,0.34],[0.95,0.2,0.3]];
    houses.forEach(function(q,i){if(lod===2&&i>3)return;
      stiltHouse(q[0],q[1],q[2],0.92,(r()-0.5)*0.4);});
    /* front row of leuit rice barns on tall stilts with geuleubeug discs */
    var nl=lod===0?6:lod===1?5:3;
    for(var li=0;li<nl;li++){var lx=-1.75+li*(3.5/Math.max(1,nl-1)),le=G(g);
      le.position.set(lx,0.1,1.05);le.rotation.y=(r()-0.5)*0.2;
      [[-0.16,-0.14],[0.16,-0.14],[-0.16,0.14],[0.16,0.14]].forEach(function(q){
        P(le,cy(0.03,0.04,0.95,6),0x8a6a4a,q[0],0.48,q[1]);
        P(le,cy(0.11,0.11,0.035,lod===0?14:8),0xa07850,q[0],0.82,q[1]);}); /* rat-guard disc */
      P(le,bx(0.52,0.44,0.46),0xd8b878,0,1.18,0);
      var lrf=P(le,new THREE.ConeGeometry(0.5,0.5,4),0x4a3a28,0,1.65,0,Math.PI/4);lrf.scale.z=0.88;}
    /* bamboo suspension bridge over gorge at front edge */
    if(lod<2){P(g,bx(3.9,0.05,0.5),WATER(0x2bb8a8),0,0.1,1.95);
      var deck=P(g,bx(3.4,0.05,0.34),0xc9a86a,0,0.52,1.95);deck.rotation.z=0.02;
      [-1,1].forEach(function(s2){var rope=P(g,cy(0.02,0.02,3.4,5),0x8a6a4a,0,0.85,1.95+s2*0.17);
        rope.rotation.z=Math.PI/2;
        for(var rp=0;rp<(lod===0?9:5);rp++)
          P(g,cy(0.012,0.012,0.34,4),0xa07850,-1.6+rp*0.4,0.68,1.95+s2*0.17);});
      /* Inner white + Outer black figures, no modern props */
      [[-0.3,0xffffff],[0.35,0x2a2a2a]].forEach(function(q){
        P(g,cy(0.055,0.075,0.34,7),q[1],q[0],0.72,1.95);
        P(g,sp(0.065,8,6),0xc98a5a,q[0],0.97,1.95);
        P(g,cy(0.07,0.07,0.05,8),q[1],q[0],1.03,1.95);});}
    K.scatterTrees(g,lod===0?34:16,2.5,1.0,function(x,z){return z>-1.9;},seed,lod,0.1,0.55);
    return{g:g,h:2.15,r:2.55};};
  /* Krakatau: caldera ring of 3 green arcs + dark Anak cone, smoke plume */
  B.krakatau=function(lod,seed){var g=G(),r=rng(seed||213);
    seaPatch(g,2.7,2.5,0x1288b8,lod,seed); /* deep strait */
    P(g,cy(1.72,1.85,0.08,lod===0?40:20),WATER(0x7fe0d2),0,0.06,0).scale.z=0.92; /* milky caldera lagoon */
    /* Rakata south arc, tallest, sheer grey inner cliff */
    var rak=hill(g,1.55,1.5,0.85,0x357f47,lod===0?30:16,seed,0,1.45,0.18);
    var cliff=P(g,bx(2.2,1.05,0.3),0x8d8378,0,0.62,0.95);cliff.rotation.x=-0.22;
    if(lod<2)for(var cs=0;cs<(lod===0?8:4);cs++)
      P(g,bx(0.16,0.8,0.06),0x6f665b,-0.95+cs*0.27,0.6,0.82).rotation.x=-0.22;
    P(g,ic(0.7,lod===0?2:1),0x2f8f4e,-0.7,1.55,1.5).scale.y=0.5;
    P(g,ic(0.55,lod===0?1:0),0x3f9e4a,0.75,1.4,1.55).scale.y=0.5;
    /* Sertung NW + Panjang NE arcs */
    hill(g,0.95,0.95,0.7,0x3f9e4a,lod===0?24:12,seed+2,-1.55,-1.05,0.2);
    hill(g,1.0,0.8,0.68,0x4f9e4a,lod===0?24:12,seed+3,1.6,-1.0,0.2);
    P(g,ic(0.45,lod===0?1:0),0x2f8f4e,-1.55,1.0,-1.05).scale.y=0.55;
    P(g,ic(0.4,lod===0?1:0),0x357f47,1.6,0.85,-1.0).scale.y=0.55;
    foamRing(g,0,0,2.25,2.05,lod,0.05);
    /* Anak Krakatau: dark bare cone centre, crater glow, lava streaks */
    var anak=G(g);anak.position.set(0,0.05,-0.1);
    var cone=volcano(anak,1.05,1.35,0.34,0x3b3632,seed,lod,0,0,false);
    P(anak,cy(0.3,0.36,0.1,lod===0?20:10),0x2a2522,0,1.38,0);
    P(anak,cy(0.19,0.19,0.05,16),
      new THREE.MeshStandardMaterial({color:0xff6a1a,emissive:0xff4400,emissiveIntensity:0.9,roughness:0.6}),
      0,1.44,0);
    if(lod<2){for(var lv=0;lv<(lod===0?7:3);lv++){var la3=lv/7*Math.PI*2+0.4;
        var streak=P(anak,bx(0.09,0.95,0.04),lv%2?0x5a4a3c:0x8a4a2a,
          Math.cos(la3)*0.62,0.72,Math.sin(la3)*0.62);
        streak.rotation.set(Math.sin(la3)*0.62,-la3,-Math.cos(la3)*0.62);}
      /* smoke/steam plume */
      var sm=[];for(var si=0;si<(lod===0?16:7);si++)
        sm.push(mtx(0.12+si*0.09,1.65+si*0.17,-0.05-si*0.03,si*1.3,0.16+si*0.035));
      inst(anak,comp(function(n){P(n,ic(1,1),0xf2f2f2,0,0,0);}),sm);
      K.scatterTrees(anak,lod===0?10:4,1.0,1.0,function(x,z){
        return Math.hypot(x,z)<0.82;},seed,lod,0,0.08);}
    return{g:g,h:2.6,r:2.7};};
  /* Old Banten/Serang: five-tier mosque + octagonal minaret, ruins, Speelwijk */
  B.bantenlama=function(lod,seed){var g=G(),r=rng(seed||215);
    pad(g,2.6,2.35,0xa8d86a,seed); /* flat north-coast rice plain */
    P(g,bx(4.6,0.06,4.0),0xb9e36a,0,0.13,0);
    P(g,bx(1.7,0.05,1.5),0x8fd14f,1.25,0.17,1.05); /* alun-alun */
    var mos=G(g);mos.position.set(-0.55,0.16,-0.55);
    P(mos,bx(1.9,0.72,1.6),0xffffff,0,0.36,0); /* white hall, NO dome */
    if(lod<2){var cols2=[];for(var ci3=0;ci3<(lod===0?7:4);ci3++){
        cols2.push(mtx(-0.84+ci3*0.28,0.36,0.86,0,1));
        cols2.push(mtx(-0.84+ci3*0.28,0.36,-0.86,0,1));}
      inst(mos,comp(function(n){P(n,cy(0.04,0.045,0.72,7),0xf6f1e4,0,0,0);}),cols2);
      P(mos,bx(0.4,0.55,0.04),0x0a6b3c,0,0.3,0.82);}
    K.tajug(mos,2.05,5,0xb84a2b,0.72,lod); /* five-tier red-tile roof */
    /* lighthouse-like octagonal minaret, separate */
    var min=G(g);min.position.set(1.05,0.16,-0.85);
    P(min,cy(0.34,0.42,0.5,8),0xe8e1d3,0,0.25,0);
    P(min,cy(0.17,0.26,2.15,lod===0?8:8),0xffffff,0,1.55,0);
    P(min,cy(0.3,0.24,0.14,8),0xe8e1d3,0,2.68,0); /* balcony */
    if(lod<2){var mb=[];for(var mbi=0;mbi<12;mbi++){var ma=mbi/12*Math.PI*2;
        mb.push(mtx(Math.cos(ma)*0.28,2.85,Math.sin(ma)*0.28,0,1));}
      inst(min,comp(function(n){P(n,cy(0.012,0.012,0.2,4),0x374151,0,0,0);}),mb);
      [0.95,1.6,2.25].forEach(function(y){P(min,bx(0.09,0.18,0.03),0x2f4a55,0,y,0.22);});}
    P(min,cy(0.15,0.17,0.3,8),0xf6f1e4,0,2.9,0);
    P(min,co(0.24,0.36,8),0x0a6b3c,0,3.22,0);
    P(min,sp(0.045,8,6),GOLD,0,3.46,0);
    /* Surosowan/Kaibon ruined red-brick arches + bathing pool */
    var ruin=G(g);ruin.position.set(-1.65,0.16,0.95);ruin.rotation.y=0.35;
    [[-0.55,0.62],[0,0.85],[0.55,0.5]].forEach(function(q,i){
      P(ruin,bx(0.16,q[1],0.16),0xa84a32,q[0]-0.22,q[1]/2,0);
      P(ruin,bx(0.16,q[1]*0.8,0.16),0xb5532f,q[0]+0.22,q[1]*0.4,0);
      var arc2=new THREE.Mesh(tor(0.22,0.075,5,lod===0?16:9,Math.PI),cm(0xa84a32));
      arc2.position.set(q[0],q[1]*0.82,0);ruin.add(arc2);});
    P(ruin,bx(1.7,0.3,0.14),0x9c4630,0,0.15,-0.55);
    P(g,bx(0.95,0.1,0.7),0xd9c7a5,-0.35,0.2,1.35);
    P(g,bx(0.82,0.06,0.58),WATER(0x2bb8a8),-0.35,0.26,1.35); /* bathing pool */
    /* square Fort Speelwijk with corner bastions */
    var fort=G(g);fort.position.set(1.7,0.16,0.55);fort.rotation.y=-0.2;
    [[0,-0.5,1.15,0.14],[0,0.5,1.15,0.14],[-0.5,0,0.14,1.15],[0.5,0,0.14,1.15]].forEach(function(q){
      P(fort,bx(q[2],0.42,q[3]),0xc7b79a,q[0],0.21,q[1]);});
    [[-0.55,-0.55],[0.55,-0.55],[-0.55,0.55],[0.55,0.55]].forEach(function(q){
      P(fort,cy(0.2,0.24,0.55,lod===0?10:7),0xb8a88a,q[0],0.28,q[1]);});
    P(fort,bx(0.5,0.34,0.44),0xffffff,0,0.17,0);
    var fr2=P(fort,new THREE.ConeGeometry(0.42,0.26,4),0xb84a2b,0,0.47,0,Math.PI/4);fr2.scale.z=0.88;
    if(lod<2){/* modern Serang rooftops hint south + road */
      P(g,bx(0.34,0.05,2.2),0x8a7f72,0.55,0.18,1.6);
      [[1.35,1.65],[1.95,1.95],[0.05,2.0]].forEach(function(q,i){
        K.house(g,q[0],q[1],0.52,0.46,0.36,0xfff3e0,[0xc2410c,0x0e7c8c,0xb84a2b][i],r()*0.6,lod)
          .position.y=0.16;});
      K.scatterTrees(g,lod===0?12:5,2.5,2.2,function(x,z){
        return Math.hypot(x+0.55,z+0.55)<1.5||Math.hypot(x-1.05,z+0.85)<0.7||z>0.4;},
        seed,lod,0.2,0.14);}
    return{g:g,h:3.65,r:2.6};};
  /* ---------- Bogor-Puncak-Cianjur-Sukabumi heroes (research 2026-12-24):
     Bogor city N-centre, Salak W, Puncak tea saddle E, Gede-Pangrango twin
     centrepiece (Pangrango NW taller forested, Gede SE crater), Cianjur rice
     E, Sukabumi S foot, Pelabuhanratu/Cimaja/Ciletuh SW Indian-Ocean coast,
     Gunung Padang isolated S-centre. ---------- */
  function teaRows(g,cx,cz,rx,rz,lod,seed,y0){var r=rng(seed||31),ms=[],cols=[];
    var rows=lod===0?9:lod===1?6:3;
    for(var row=0;row<rows;row++){var t=row/(rows-1||1),zz=cz-rz+t*rz*2,
      half=rx*Math.sqrt(Math.max(0.12,1-Math.pow(t*2-1,2))),n=Math.max(3,Math.round(half*7));
      for(var i=0;i<n;i++){var xx=cx-half+2*half*(i/(n-1||1));
        ms.push(mtx(xx,(y0||0.16)+Math.sin(t*3.1)*0.05,zz+Math.sin(xx*1.4+row)*0.05,r()*3,0.85+r()*0.4,0,0,0.62));
        cols.push(row%2?0x57b84a:0x3f9e4a);}}
    inst(g,comp(function(n){P(n,ic(0.16,lod===0?1:0),0xffffff,0,0.08,0);}),ms,cols);}
  function falls(g,x,z,h,w,lod,tilt){var f=G(g);f.position.set(x,0,z);f.rotation.x=tilt||0.12;
    P(f,bx(w,h,0.05),0xe9fbff,0,h/2,0);
    if(lod<2){var n=lod===0?9:5;for(var i=0;i<n;i++)
      P(f,bx(0.035,h*0.94,0.02),0xbfe9ff,-w/2+ (i+0.5)*w/n,h/2,0.035);}
    foamRing(g,x,z+0.28,w*0.85,w*0.5,lod,0.2);return f;}
  function deer(g,x,z,ry,s){var d=G(g);d.position.set(x,0.16,z);d.rotation.y=ry||0;d.scale.setScalar(s||1);
    var body=P(d,sp(0.22,12,8),0xc98a5a,0,0.34,0);body.scale.set(1.35,0.85,0.8);
    [[-0.14,-0.07],[0.14,-0.07],[-0.14,0.07],[0.14,0.07]].forEach(function(q){
      P(d,cy(0.025,0.03,0.3,6),0xb57a4a,q[0],0.15,q[1]);});
    var neck=P(d,cy(0.05,0.07,0.3,7),0xc98a5a,0.32,0.52,0);neck.rotation.z=-0.5;
    P(d,sp(0.1,10,7),0xd29a66,0.45,0.66,0).scale.set(1.3,0.85,0.8);
    [-1,1].forEach(function(sd){var ant=P(d,cy(0.012,0.018,0.3,5),0x8a6a4a,0.42,0.86,sd*0.06);
      ant.rotation.set(sd*0.35,0,-0.25);
      P(d,cy(0.008,0.012,0.16,4),0x8a6a4a,0.48,0.92,sd*0.1).rotation.z=-0.9;});
    for(var i=0;i<7;i++)P(d,sp(0.028,6,5),0xffffff,-0.2+i*0.07,0.42+(i%2)*0.07,(i%3-1)*0.13);
    return d;}
  function animal(g,kind,x,z,ry,s){var a=G(g);a.position.set(x,0.16,z);a.rotation.y=ry||0;a.scale.setScalar(s||1);
    if(kind==="giraffe"){P(a,sp(0.3,12,8),0xf2b84b,0,0.62,0).scale.set(1.3,0.9,0.75);
      [[-0.24,-0.1],[0.24,-0.1],[-0.24,0.1],[0.24,0.1]].forEach(function(q){
        P(a,cy(0.04,0.05,0.62,6),0xe8a83c,q[0],0.31,q[1]);});
      var nk=P(a,cy(0.09,0.13,0.85,8),0xf2b84b,0.48,1.15,0);nk.rotation.z=-0.42;
      P(a,sp(0.13,10,7),0xf6c65c,0.72,1.58,0).scale.set(1.35,0.8,0.75);
      [-1,1].forEach(function(sd){P(a,cy(0.02,0.03,0.16,5),0x8a5a34,0.66,1.74,sd*0.06);});
      for(var i=0;i<9;i++)P(a,sp(0.055,6,5),0xb56a2a,-0.3+i*0.09,0.68+(i%3)*0.1,(i%2?0.2:-0.2));
      P(a,cy(0.02,0.03,0.5,5),0xe8a83c,-0.42,0.55,0).rotation.z=0.3;}
    else if(kind==="elephant"){P(a,sp(0.42,14,10),0x9aa3ab,0,0.55,0).scale.set(1.25,0.95,0.85);
      [[-0.3,-0.16],[0.3,-0.16],[-0.3,0.16],[0.3,0.16]].forEach(function(q){
        P(a,cy(0.09,0.11,0.52,8),0x8d979f,q[0],0.26,q[1]);});
      P(a,sp(0.3,12,9),0xa5aeb5,0.55,0.72,0);
      [-1,1].forEach(function(sd){var ear=P(a,sp(0.24,10,7),0x8d979f,0.42,0.72,sd*0.3);
        ear.scale.set(0.7,1,0.25);
        var tusk=P(a,co(0.035,0.34,7),0xffffff,0.82,0.48,sd*0.12);tusk.rotation.z=1.9;});
      for(var t2=0;t2<4;t2++)P(a,cy(0.055-t2*0.008,0.065-t2*0.008,0.24,7),0x9aa3ab,
        0.82+t2*0.05,0.62-t2*0.17,0).rotation.z=0.35+t2*0.18;}
    else if(kind==="zebra"){P(a,sp(0.28,12,8),0xffffff,0,0.5,0).scale.set(1.35,0.9,0.75);
      [[-0.22,-0.09],[0.22,-0.09],[-0.22,0.09],[0.22,0.09]].forEach(function(q){
        P(a,cy(0.035,0.045,0.5,6),0xf2f2f2,q[0],0.25,q[1]);});
      for(var i2=0;i2<6;i2++){var st=P(a,tor(0.24,0.035,4,14),0x2b2b2b,-0.28+i2*0.12,0.52,0);
        st.rotation.y=Math.PI/2;st.scale.set(1,1,0.78);}
      var nk2=P(a,cy(0.08,0.11,0.5,8),0xffffff,0.42,0.82,0);nk2.rotation.z=-0.5;
      P(a,sp(0.12,10,7),0xffffff,0.62,1.06,0).scale.set(1.4,0.8,0.7);
      P(a,bx(0.3,0.2,0.04),0x2b2b2b,0.38,0.98,0).rotation.z=-0.5;}
    else if(kind==="tiger"){P(a,sp(0.3,12,8),0xf28c28,0,0.42,0).scale.set(1.45,0.85,0.75);
      [[-0.26,-0.1],[0.26,-0.1],[-0.26,0.1],[0.26,0.1]].forEach(function(q){
        P(a,cy(0.045,0.055,0.42,6),0xe87f1e,q[0],0.21,q[1]);});
      for(var i3=0;i3<6;i3++){var st2=P(a,tor(0.23,0.03,4,14),0x2b2b2b,-0.32+i3*0.13,0.44,0);
        st2.rotation.y=Math.PI/2;st2.scale.set(1,1,0.75);}
      P(a,sp(0.19,12,9),0xf6a03c,0.5,0.55,0);
      [-1,1].forEach(function(sd){P(a,sp(0.06,7,5),0xe87f1e,0.44,0.72,sd*0.12);});
      P(a,sp(0.09,8,6),0xffffff,0.64,0.46,0).scale.set(1,0.7,0.9);
      var tail=P(a,cy(0.03,0.04,0.6,6),0xf28c28,-0.52,0.55,0);tail.rotation.z=0.8;}
    else if(kind==="panda"){P(a,sp(0.3,12,9),0xffffff,0,0.42,0).scale.set(1,1.05,0.9);
      P(a,sp(0.22,12,9),0xffffff,0,0.86,0);
      [-1,1].forEach(function(sd){P(a,sp(0.085,8,6),0x2b2b2b,sd*0.16,1.04,0);
        P(a,sp(0.055,7,5),0x2b2b2b,sd*0.09,0.9,0.19).scale.set(0.8,1.2,0.5);
        var arm=P(a,sp(0.11,8,6),0x2b2b2b,sd*0.3,0.5,0.05);arm.scale.set(0.7,1.5,0.7);
        P(a,sp(0.12,8,6),0x2b2b2b,sd*0.2,0.1,0.22).scale.set(0.9,0.55,1.3);});
      P(a,sp(0.045,7,5),0x2b2b2b,0,0.8,0.21);}
    return a;}
  /* Taman Safari: drive-through loop, hero animals, Panda Palace pair */
  B.tamansafari=function(lod,seed){var g=G(),r=rng(seed||301);
    pad(g,2.65,2.45,0x6fc85a,seed);
    hill(g,2.3,0.5,2.0,0x57b84a,lod===0?30:14,seed+1,-0.4,-0.6,0.12);
    var loop=new THREE.Mesh(tor(1.55,0.17,5,lod===0?56:28),cm(0x8a7f72));
    loop.rotation.x=Math.PI/2;loop.scale.set(1.12,0.92,1);loop.position.y=0.17;g.add(loop);
    var dash=new THREE.Mesh(tor(1.55,0.028,4,lod===0?56:28),cm(0xffffff));
    dash.rotation.x=Math.PI/2;dash.scale.set(1.12,0.92,1);dash.position.y=0.24;g.add(dash);
    animal(g,"giraffe",-0.75,-0.55,0.5,0.95);
    animal(g,"elephant",0.85,-0.75,-0.6,0.9);
    animal(g,"zebra",-0.15,0.55,2.6,0.85);
    animal(g,"tiger",1.15,0.45,2.9,0.8);
    if(lod<2){animal(g,"giraffe",0.25,-1.25,-0.4,0.62);
      /* tiny cars on the loop */
      for(var ci=0;ci<(lod===0?6:3);ci++){var ca=ci/6*Math.PI*2+0.4,
        car=G(g);car.position.set(Math.cos(ca)*1.74,0.26,Math.sin(ca)*1.43);
        car.rotation.y=-ca;
        P(car,bx(0.3,0.11,0.16),[0xff5a3c,0x2f7fe0,0xffc531,0xffffff,0x12b5a5,0xff8fab][ci],0,0.06,0);
        P(car,bx(0.17,0.09,0.14),0xbfe9ff,-0.02,0.15,0);}
      /* Panda Palace: Chinese roof + panda statue pair */
      var pp=G(g);pp.position.set(-1.55,0.14,1.35);pp.rotation.y=0.5;
      P(pp,bx(0.95,0.5,0.7),0xb84a2b,0,0.25,0);
      var pr=P(pp,new THREE.ConeGeometry(0.78,0.42,4),0x2f6f5e,0,0.72,0,Math.PI/4);pr.scale.z=0.8;
      P(pp,bx(1.05,0.06,0.8),0xd9a441,0,0.53,0);
      animal(pp,"panda",-0.62,0.55,0.3,0.62).position.y=0;
      animal(pp,"panda",0.62,0.55,-0.3,0.62).position.y=0;
      /* entrance wooden animal sculpture + carrot sellers */
      var gate=G(g);gate.position.set(1.85,0.14,1.55);gate.rotation.y=-0.7;
      [-0.45,0.45].forEach(function(x){P(gate,cy(0.06,0.08,0.85,7),0x8a5a34,x,0.42,0);});
      P(gate,bx(1.15,0.16,0.1),0xa07850,0,0.92,0);
      animal(gate,"elephant",0,0,0,0.42).position.y=0.95;
      for(var cs=0;cs<3;cs++){P(g,co(0.09,0.24,7),0xff8a3c,1.35+cs*0.22,0.28,1.95);
        P(g,ic(0.07,0),0x3f9e4a,1.35+cs*0.22,0.44,1.95);}}
    K.scatterTrees(g,lod===0?30:14,2.5,2.3,function(x,z){
      return Math.abs(Math.hypot(x/1.12,z/0.92)-1.55)<0.42||Math.hypot(x+0.75,z+0.55)<0.8;},seed,lod,0.15,0.14);
    return{g:g,h:2.3,r:2.65};};
  /* Kebun Raya Bogor: kenari tunnel, red bridge, Victoria lilies, Astrid strips */
  B.kebunrayabogor=function(lod,seed){var g=G(),r=rng(seed||303);
    pad(g,2.6,2.4,0x4f9e4a,seed);
    P(g,bx(4.4,0.07,3.9),0x57b84a,0,0.14,0); /* deep-green square garden island */
    /* Ciliwung bisecting */
    var riv=P(g,bx(0.5,0.05,4.0),WATER(0x2bb8d6),0.55,0.19,0);riv.rotation.y=0.16;
    /* red suspension bridge */
    var br=G(g);br.position.set(0.55,0.2,0.15);br.rotation.y=Math.PI/2+0.16;
    P(br,bx(1.5,0.07,0.34),0xd93a2b,0,0.34,0);
    [-0.62,0.62].forEach(function(x){[-0.15,0.15].forEach(function(z){
      P(br,cy(0.035,0.045,0.85,7),0xc22e20,x,0.42,z);});});
    [-0.16,0.16].forEach(function(z){var cab=new THREE.Mesh(
      tor(0.72,0.022,4,lod===0?28:14,Math.PI),cm(0xd93a2b));
      cab.position.set(0,0.38,z);cab.rotation.z=0;cab.scale.y=0.62;br.add(cab);});
    /* Canarium avenue: twin rows of huge buttressed trees, tunnel */
    var av=lod===0?6:4;
    for(var i=0;i<av;i++){var zz=-1.65+i*(3.3/(av-1));
      [-0.95,-1.65].forEach(function(xx){var t=G(g);t.position.set(xx,0.16,zz);
        P(t,cy(0.09,0.17,0.85,8),0x7a5230,0,0.42,0);
        for(var bt=0;bt<4;bt++){var ba=bt/4*Math.PI*2;
          var fin=P(t,bx(0.05,0.5,0.3),0x8a6a4a,Math.cos(ba)*0.16,0.24,Math.sin(ba)*0.16);
          fin.rotation.y=-ba;}
        P(t,ic(0.52,lod===0?2:1),0x2f8f4e,0.12,1.18,0).scale.y=0.85;
        P(t,ic(0.36,lod===0?1:0),0x3fa463,-0.25,1.0,0.15);});}
    /* Kolam Gunting + Victoria amazonica discs */
    P(g,cy(0.85,0.9,0.07,lod===0?32:16),WATER(0x2ba8a0),1.45,0.19,-1.15).scale.z=0.78;
    P(g,cy(0.5,0.55,0.07,20),WATER(0x2ba8a0),1.95,0.19,-0.45);
    var lilies=lod===0?8:4;
    for(var li=0;li<lilies;li++){var lx=1.05+r()*0.85,lz=-1.55+r()*0.85;
      P(g,cy(0.17+r()*0.08,0.15,0.035,lod===0?20:10),0x3fa463,lx,0.25,lz);
      var rim2=new THREE.Mesh(tor(0.18,0.028,5,lod===0?20:10),cm(0x57b84a));
      rim2.rotation.x=Math.PI/2;rim2.position.set(lx,0.28,lz);g.add(rim2);
      if(li%3===0)P(g,sp(0.06,8,6),li%2?0xff8fab:0xffffff,lx+0.14,0.3,lz+0.1);}
    /* Astrid Avenue red/yellow strips */
    for(var as=0;as<(lod===0?7:4);as++){
      P(g,bx(0.5,0.06,0.34),0xd93a2b,1.55,0.2,0.55+as*0.22);
      P(g,bx(0.5,0.06,0.34),0xffc531,2.08,0.2,0.55+as*0.22);}
    if(lod<2){/* white main-gate pillars + giant rafflesia label flower */
      [-0.3,0.3].forEach(function(x){P(g,bx(0.16,0.85,0.16),0xffffff,x-0.15,0.58,1.95);
        P(g,sp(0.11,8,6),0xf2e8d5,x-0.15,1.06,1.95);});
      var raf=G(g);raf.position.set(-2.0,0.18,1.55);
      for(var rp=0;rp<5;rp++){var ra=rp/5*Math.PI*2;
        var pet=P(raf,sp(0.24,10,7),0xb84a32,Math.cos(ra)*0.3,0.1,Math.sin(ra)*0.3);
        pet.scale.set(1,0.35,0.75);pet.rotation.y=-ra;}
      P(raf,cy(0.17,0.2,0.16,12),0x7a2a1a,0,0.14,0);
      K.scatterTrees(g,lod===0?22:10,2.45,2.25,function(x,z){
        return x<-0.6&&Math.abs(z)<1.9||Math.hypot(x-1.45,z+1.15)<1.0||Math.abs(x-0.55)<0.45;},seed,lod,0,0.16);}
    return{g:g,h:1.9,r:2.6};};
  /* Istana Bogor: low wide white colonnade, oval dome, deer on lawn */
  B.istanabogor=function(lod,seed){var g=G(),r=rng(seed||305);
    pad(g,2.65,2.4,0x8fd46a,seed);
    P(g,bx(4.6,0.07,3.8),0x9ad56b,0,0.14,0); /* lawns */
    var pal=G(g);pal.position.set(0,0.16,-0.85);
    P(pal,bx(3.6,0.62,1.15),0xffffff,0,0.42,0); /* long low wings */
    P(pal,bx(1.5,0.85,1.3),0xffffff,0,0.54,0);  /* centre block */
    var roof=P(pal,new THREE.ConeGeometry(2.55,0.5,4),0x8a8f96,0,0.98,0,Math.PI/4);
    roof.scale.set(1,1,0.34);
    var ped=P(pal,new THREE.ConeGeometry(0.85,0.5,3),0xf6f1e4,0,1.12,0.42);
    ped.rotation.set(0,0,0);ped.scale.set(1,1,0.35);
    var dome=P(pal,new THREE.SphereGeometry(0.42,lod===0?24:12,lod===0?14:8,0,Math.PI*2,0,Math.PI/2),
      0xb8c4c9,0,1.18,-0.1);dome.scale.set(1.25,0.85,1); /* oval dome */
    P(pal,cy(0.02,0.035,0.3,6),GOLD,0,1.68,-0.1);
    var cols=[],nc=lod===0?16:9;
    for(var i=0;i<nc;i++){var xx=-1.65+i*(3.3/(nc-1));
      cols.push(mtx(xx,0.42,0.66,0,1));cols.push(mtx(xx,0.42,-0.66,0,1));}
    inst(pal,comp(function(n){P(n,cy(0.045,0.055,0.72,8),0xf6f1e4,0,0,0);
      P(n,bx(0.13,0.06,0.13),0xe8e1d3,0,0.39,0);}),cols);
    if(lod<2){for(var wi=0;wi<9;wi++)P(pal,bx(0.16,0.34,0.03),0x2f4a55,-1.5+wi*0.375,0.45,0.59);}
    /* lotus pond in front + deer herd */
    P(g,cy(0.95,1.0,0.07,lod===0?30:16),WATER(0x2bb8a8),0,0.19,0.85).scale.z=0.62;
    for(var lo=0;lo<(lod===0?10:5);lo++)
      P(g,cy(0.11,0.09,0.03,10),0x3fa463,-0.7+r()*1.4,0.25,0.6+r()*0.5);
    var nd=lod===0?8:lod===1?5:3;
    [[-1.7,0.75,0.6],[-1.15,1.35,2.4],[1.55,0.7,-0.7],[1.95,1.4,2.9],
     [-0.4,1.75,1.2],[0.85,1.7,-2.2],[-2.05,1.6,0.2],[1.2,0.15,3.4]]
     .slice(0,nd).forEach(function(q){deer(g,q[0],q[1],q[2],0.85);});
    if(lod<2)K.scatterTrees(g,lod===0?16:8,2.5,2.25,function(x,z){
      return Math.abs(z+0.85)<0.95||Math.hypot(x,z-0.85)<1.25;},seed,lod,0,0.16);
    return{g:g,h:2.0,r:2.65};};
  /* Tugu Kujang: white obelisk, gold kujang blade, angkot loop */
  B.tugukujang=function(lod,seed){var g=G(),r=rng(seed||307);
    pad(g,2.45,2.25,0xd8d2c4,seed);
    var plaza=P(g,cy(1.85,1.95,0.12,lod===0?36:18),0xe8e1d3,0,0.14,0);
    plaza.scale.z=0.9;
    var road=new THREE.Mesh(tor(1.95,0.24,5,lod===0?48:24),cm(0x5a5f66));
    road.rotation.x=Math.PI/2;road.scale.set(1.05,0.92,1);road.position.y=0.15;g.add(road);
    /* triangular plaza wedge */
    P(g,ext(shp([[0,-1.15],[0.95,0.75],[-0.95,0.75]]),0.1,0.03,1),0xf2e8d5,0,0.18,0);
    var ob=G(g);ob.position.y=0.24;
    P(ob,cy(0.52,0.66,0.3,lod===0?20:10),0xe8e1d3,0,0.15,0);
    P(ob,cy(0.13,0.34,2.6,lod===0?4:4),0xffffff,0,1.6,0).rotation.y=Math.PI/4;
    if(lod<2){P(ob,bx(0.5,0.14,0.5),0xd9a441,0,0.38,0);
      for(var wi=0;wi<4;wi++)P(ob,bx(0.1,0.2,0.03),0x2f4a55,0,0.8+wi*0.5,0.24-wi*0.035);}
    /* kujang blade: extruded curved profile, bronze-gold */
    var ks=new THREE.Shape();
    ks.moveTo(-0.09,0);ks.quadraticCurveTo(0.34,0.1,0.42,0.52);
    ks.quadraticCurveTo(0.46,0.82,0.3,1.05);ks.quadraticCurveTo(0.34,0.66,0.16,0.42);
    ks.quadraticCurveTo(0.02,0.22,-0.16,0.3);ks.quadraticCurveTo(-0.2,0.12,-0.09,0);
    var blade=new THREE.Mesh(new THREE.ExtrudeGeometry(ks,
      {depth:0.09,bevelEnabled:true,bevelThickness:0.02,bevelSize:0.02,bevelSegments:1,curveSegments:14}),GOLD);
    blade.position.set(-0.05,2.92,-0.045);ob.add(blade);
    P(ob,cy(0.045,0.06,0.34,8),0x6b4423,0,2.82,0); /* handle */
    if(lod<2){for(var ai=0;ai<(lod===0?5:3);ai++){var aa=ai/5*Math.PI*2+0.6,
        ang=G(g);ang.position.set(Math.cos(aa)*2.05,0.2,Math.sin(aa)*1.8);
        ang.rotation.y=-aa+Math.PI/2;
        P(ang,bx(0.42,0.2,0.2),0x2e9e5b,0,0.14,0); /* green angkot */
        P(ang,bx(0.36,0.14,0.19),0xbfe9ff,0,0.3,0);
        P(ang,bx(0.44,0.05,0.22),0xffffff,0,0.4,0);}
      [[-1.7,-1.3],[1.75,-1.2],[-1.85,1.25],[1.8,1.35]].forEach(function(q,i){
        K.house(g,q[0],q[1],0.62,0.52,0.44,0xfff3e0,[0xc2410c,0x0e7c8c,0xb84a2b,0x7c2d12][i],r()*0.6,lod)
          .position.y=0.12;});
      K.scatterTrees(g,lod===0?10:5,2.3,2.1,function(x,z){
        return Math.hypot(x,z)<2.25;},seed,lod,0,0.12);}
    return{g:g,h:4.3,r:2.45};};
  /* Gunung Salak: dark eroded mass, double summit, Kawah Ratu steam, Curug Nangka */
  B.salak=function(lod,seed){var g=G(),r=rng(seed||309);
    pad(g,2.65,2.45,0x3f8f46,seed);
    volcano(g,2.15,2.15,0.5,0x2e6b3e,seed,lod,-0.35,-0.45,0x6f7a6a);
    volcano(g,1.45,1.7,0.4,0x357f47,seed+2,lod,0.85,-0.15,0x7a8574); /* double top */
    volcano(g,1.1,1.05,0.3,0x2f7d3e,seed+4,lod,1.35,0.75,0x6f7a6a);  /* satellite cone */
    /* Kawah Ratu pale-grey scar SW flank + steam */
    var scar=P(g,sp(0.55,lod===0?20:10,lod===0?12:7),0xc9c2b4,-1.35,1.05,0.55);
    scar.scale.set(1,0.55,0.8);scar.rotation.z=0.5;
    if(lod<2){var sm=[];for(var si=0;si<(lod===0?12:6);si++)
        sm.push(mtx(-1.35+si*0.07,1.45+si*0.16,0.55-si*0.02,si*1.2,0.14+si*0.03));
      inst(g,comp(function(n){P(n,ic(1,1),0xf2f2f2,0,0,0);}),sm);
      /* radial rain gullies */
      for(var gu=0;gu<(lod===0?10:5);gu++){var ga=gu/10*Math.PI*2+0.3;
        var gul=P(g,bx(0.07,1.5,0.04),0x245c34,Math.cos(ga)*1.25-0.35,0.85,Math.sin(ga)*1.25-0.45);
        gul.rotation.set(Math.sin(ga)*0.55,-ga,-Math.cos(ga)*0.55);}}
    /* Curug Nangka ribbon north slope */
    var cliff=hill(g,0.75,1.0,0.55,0x5a6b52,lod===0?20:10,seed+6,1.55,1.45,0.25);
    falls(g,1.55,1.78,0.95,0.34,lod,0.16).position.y=0.18;
    P(g,cy(0.42,0.48,0.07,20),WATER(0x2bd8b8),1.55,0.2,2.05);
    K.scatterTrees(g,lod===0?42:20,2.55,2.35,function(x,z){
      return Math.hypot(x+0.35,z+0.45)<1.15||Math.hypot(x-1.55,z-1.7)<0.75;},seed,lod,0.3,0.3);
    return{g:g,h:2.6,r:2.65};};
  /* Curug Cilember: staircase of falls down pine slope */
  B.cilember=function(lod,seed){var g=G(),r=rng(seed||311);
    pad(g,2.5,2.3,0x4f9e4a,seed);
    hill(g,2.3,1.7,2.0,0x3f8f46,lod===0?30:14,seed+1,0,-0.75,0.14);
    var tiers=lod===2?2:3;
    for(var ti=0;ti<tiers;ti++){var ty=1.45-ti*0.52,tz=-0.95+ti*0.72;
      P(g,bx(0.95-ti*0.12,0.3,0.6),0x6f7a6a,0,ty-0.32,tz);
      falls(g,0,tz+0.3,0.62,0.5-ti*0.07,lod,0.14).position.y=ty-0.62;
      P(g,cy(0.5-ti*0.05,0.56,0.07,20),WATER(0x2bd8b8),0,ty-0.58,tz+0.62).scale.z=0.7;}
    if(lod<2){/* boardwalk + steps beside */
      for(var st=0;st<(lod===0?9:5);st++)
        P(g,bx(0.42,0.06,0.3),0xa07850,0.85,1.5-st*0.17,-1.15+st*0.3);
      K.rocks(g,lod===0?16:7,1.6,1.4,0x8d8378,seed,lod,0.07,0.2,0.2);}
    K.scatterTrees(g,lod===0?38:18,2.4,2.2,function(x,z){
      return Math.abs(x)<0.85&&z>-1.6;},seed,lod,0.75,0.35);
    return{g:g,h:2.2,r:2.5};};
  /* Gunung Mas tea: contour rows both sides of pass road, pickers */
  B.gunungmas=function(lod,seed){var g=G(),r=rng(seed||313);
    pad(g,2.65,2.45,0x76b84e,seed);
    hill(g,2.45,0.85,1.15,0x69a84f,lod===0?30:14,seed+1,0,-1.15,0.1);
    hill(g,2.45,0.7,1.05,0x7cc96a,lod===0?30:14,seed+2,0,1.25,0.1);
    var rd=P(g,bx(5.0,0.07,0.55),0x5a5f66,0,0.34,0.05);rd.rotation.y=0.06;
    P(g,bx(5.0,0.03,0.07),0xffffff,0,0.39,0.05).rotation.y=0.06;
    teaRows(g,0,-1.15,2.15,0.85,lod,seed+3,0.62);
    teaRows(g,0,1.3,2.15,0.75,lod,seed+5,0.52);
    if(lod<2){for(var pk=0;pk<(lod===0?6:3);pk++){var px=-1.8+pk*0.72,
        pz=pk%2?1.05:-0.95,py=pk%2?0.72:0.82;
        P(g,co(0.14,0.12,10),0xe8d9a0,px,py+0.34,pz); /* conical hat */
        P(g,cy(0.05,0.07,0.26,6),[0xff5a3c,0x2f7fe0,0xffc531][pk%3],px,py+0.14,pz);
        P(g,cy(0.09,0.07,0.18,8),0xa07850,px-0.11,py+0.2,pz);} /* back basket */
      var fac=G(g);fac.position.set(1.95,0.3,-0.55);
      P(fac,bx(0.85,0.42,0.6),0xffffff,0,0.21,0);
      var fr=P(fac,new THREE.ConeGeometry(0.68,0.34,4),0x2f6f5e,0,0.6,0,Math.PI/4);fr.scale.z=0.75;
      P(fac,cy(0.05,0.07,0.7,7),0xb8a88a,0.32,0.75,-0.15);
      var car=G(g);car.position.set(-0.9,0.4,0.02);car.rotation.y=0.06;
      P(car,bx(0.42,0.14,0.2),0xff5a3c,0,0.08,0);P(car,bx(0.24,0.11,0.18),0xbfe9ff,-0.02,0.2,0);}
    return{g:g,h:1.5,r:2.65};};
  /* Atta'awun mushroom mosque + Telaga Warna + paraglider */
  B.attaawun=function(lod,seed){var g=G(),r=rng(seed||315);
    pad(g,2.6,2.4,0x69a84f,seed);
    hill(g,2.4,0.75,2.1,0x57b84a,lod===0?28:14,seed+1,0.3,0.4,0.12);
    var rd=P(g,bx(5.0,0.07,0.6),0x5a5f66,0,0.3,1.55);rd.rotation.y=-0.12;
    var mos=G(g);mos.position.set(-0.85,0.42,-0.55);
    P(mos,cy(0.85,0.95,0.55,lod===0?24:12),0xffffff,0,0.27,0);
    if(lod<2){var wins=[];for(var wi=0;wi<10;wi++){var wa=wi/10*Math.PI*2;
        wins.push(mtx(Math.cos(wa)*0.9,0.3,Math.sin(wa)*0.9,-wa+Math.PI/2,1));}
      inst(mos,comp(function(n){P(n,bx(0.14,0.3,0.03),0x0e7c8c,0,0,0);}),wins);}
    /* stacked mushroom-cap domes */
    [[1.05,0.62,0x2f8f6e],[0.78,1.02,0xffffff],[0.5,1.36,0x2f8f6e]].forEach(function(q){
      var cap=P(mos,new THREE.SphereGeometry(q[0],lod===0?28:14,lod===0?14:8,0,Math.PI*2,0,Math.PI/2),
        q[2],0,q[1],0);cap.scale.y=0.52;
      P(mos,cy(q[0]*0.42,q[0]*0.5,0.34,lod===0?18:10),0xf6f1e4,0,q[1]-0.05,0);});
    P(mos,cy(0.02,0.04,0.34,6),GOLD,0,1.85,0);
    P(mos,sp(0.06,8,6),GOLD,0,2.05,0);
    /* Telaga Warna green lake + raft */
    P(g,cy(1.0,1.08,0.08,lod===0?32:16),WATER(0x2ba86e),1.35,0.34,-0.75).scale.z=0.8;
    P(g,cy(0.55,0.6,0.06,20),WATER(0x57c88a),1.1,0.4,-0.95).scale.z=0.8;
    if(lod<2){var raft=G(g);raft.position.set(1.45,0.42,-0.6);raft.rotation.y=0.5;
      P(raft,bx(0.55,0.06,0.4),0xa07850,0,0.03,0);
      P(raft,bx(0.34,0.2,0.3),0xffffff,0,0.16,0);
      var rr2=P(raft,new THREE.ConeGeometry(0.32,0.2,4),0xff8a3c,0,0.36,0,Math.PI/4);rr2.scale.z=0.85;
      /* warung stalls along road */
      warung(g,-1.9,1.15,0.2,0xff5a3c,lod).position.y=0.3;
      warung(g,-1.25,1.3,0.1,0xffc531,lod).position.y=0.3;
      warung(g,1.9,1.15,-0.2,0x12b5a5,lod).position.y=0.3;
      /* mist band across pass */
      var mist=[];for(var mi=0;mi<(lod===0?10:5);mi++)
        mist.push(mtx(-2.1+mi*0.46,0.75+Math.sin(mi*1.7)*0.14,0.85,mi,0.34,0,0,0.45));
      inst(g,comp(function(n){P(n,ic(1,1),0xffffff,0,0,0);}),mist);}
    /* paraglider wing circling above */
    var pg=G(g);pg.position.set(0.9,2.65,0.5);pg.rotation.set(0.15,-0.6,0.28);
    var wing=P(pg,new THREE.CylinderGeometry(0.85,0.85,0.34,lod===0?20:10,1,true,0,Math.PI),
      [0xff5a3c,0xffc531,0x2f7fe0][seed%3],0,0,0);
    wing.rotation.set(0,0,Math.PI/2);wing.scale.set(1,1,0.55);
    if(lod<2){[-0.55,0.55].forEach(function(x){
        var line=P(pg,cy(0.008,0.008,0.62,4),0x374151,x,-0.34,0);line.rotation.z=x*0.5;});
      P(pg,sp(0.07,8,6),0xc98a5a,0,-0.68,0);
      P(pg,bx(0.1,0.22,0.08),0x2f4a55,0,-0.85,0);}
    K.scatterTrees(g,lod===0?24:11,2.45,2.25,function(x,z){
      return Math.hypot(x+0.85,z+0.55)<1.25||Math.hypot(x-1.35,z+0.75)<1.2||z>1.1;},seed,lod,0.4,0.3);
    return{g:g,h:3.1,r:2.6};};
  /* Kebun Raya Cibodas: Araucaria cones, pond+fountain, sakura, greenhouse */
  B.cibodas=function(lod,seed){var g=G(),r=rng(seed||317);
    pad(g,2.6,2.4,0x57b84a,seed);
    hill(g,2.4,0.65,2.1,0x4f9e4a,lod===0?28:14,seed+1,0,-0.5,0.1);
    /* big pond + fountain */
    P(g,cy(1.05,1.12,0.08,lod===0?32:16),WATER(0x2bb8d6),-0.55,0.3,0.85).scale.z=0.78;
    if(lod<2){P(g,cy(0.07,0.1,0.4,8),0xd9d2c3,-0.55,0.5,0.85);
      var jet=P(g,co(0.3,0.65,lod===0?16:8),
        new THREE.MeshStandardMaterial({color:0xe9fbff,transparent:true,opacity:0.75,roughness:0.3}),
        -0.55,0.95,0.85);jet.rotation.x=Math.PI;
      for(var lo=0;lo<7;lo++)P(g,cy(0.1,0.08,0.03,9),0x3fa463,
        -1.25+r()*1.4,0.37,0.5+r()*0.7);}
    /* Araucaria avenue: conical pines in twin rows */
    var av2=lod===0?5:3;
    for(var i=0;i<av2;i++){var zz=-1.7+i*(2.6/(av2-1));
      [0.75,1.55].forEach(function(xx){var t=G(g);t.position.set(xx,0.3,zz);
        P(t,cy(0.05,0.08,0.6,7),0x6b4423,0,0.3,0);
        for(var tier=0;tier<4;tier++)
          P(t,co(0.42-tier*0.085,0.42,lod===0?12:7),tier%2?0x2f7d3e:0x35985a,0,0.72+tier*0.3,0);});}
    /* sakura cluster pink */
    [[-1.75,-1.25],[-1.15,-1.65],[-2.0,-0.55]].forEach(function(q){
      var t=G(g);t.position.set(q[0],0.3,q[1]);
      P(t,cy(0.05,0.08,0.55,7),0x5b3a1e,0,0.27,0);
      P(t,ic(0.46,lod===0?2:1),0xffb7d5,0,0.88,0).scale.y=0.8;
      P(t,ic(0.3,lod===0?1:0),0xff8fab,0.3,0.72,0.12);});
    if(lod<2){/* greenhouse glass + orange rhododendron dots + Curug Cibogo */
      var gh=G(g);gh.position.set(1.75,0.3,1.45);gh.rotation.y=-0.4;
      P(gh,bx(0.95,0.42,0.62),
        new THREE.MeshStandardMaterial({color:0xbfe9ff,transparent:true,opacity:0.65,roughness:0.15}),0,0.21,0);
      var gr2=P(gh,new THREE.ConeGeometry(0.72,0.34,4),0xe9fbff,0,0.59,0,Math.PI/4);gr2.scale.z=0.7;
      var dots=[];for(var di=0;di<(lod===0?26:12);di++)
        dots.push(mtx(-2.1+r()*4.2,0.42,-2.0+r()*4.0,r()*3,0.8+r()*0.5));
      inst(g,comp(function(n){P(n,sp(0.055,7,5),0xff7a1a,0,0,0);}),dots);
      falls(g,-2.05,1.55,0.7,0.3,lod,0.14).position.y=0.3;}
    K.scatterTrees(g,lod===0?20:9,2.45,2.25,function(x,z){
      return Math.hypot(x+0.55,z-0.85)<1.25||x>0.45;},seed,lod,0.35,0.3);
    return{g:g,h:2.3,r:2.6};};
  /* Curug Cibeureum trio: red moss cliff is the signature */
  B.cibeureum=function(lod,seed){var g=G(),r=rng(seed||319);
    pad(g,2.55,2.35,0x3f8f46,seed);
    hill(g,2.35,1.55,1.5,0x357f47,lod===0?30:14,seed+1,0,-1.0,0.16);
    /* rusty-red rock face */
    var face=P(g,bx(2.5,1.85,0.5),0xa84a32,0,1.05,-0.95);face.rotation.x=0.1;
    if(lod<2){for(var rb=0;rb<(lod===0?7:4);rb++)
      P(g,bx(2.5-rb*0.14,0.16,0.06),rb%2?0xbf5a38:0x8f3a26,0,0.35+rb*0.26,-0.68+rb*0.012);}
    falls(g,-0.35,-0.55,1.75,0.85,lod,0.08).position.y=0.22;   /* main curtain */
    falls(g,0.85,-0.6,1.95,0.34,lod,0.08).position.y=0.22;    /* Cidendeng slim taller */
    if(lod<2)falls(g,-1.35,-0.65,1.35,0.26,lod,0.08).position.y=0.22; /* Cikundul hidden */
    P(g,cy(1.05,1.12,0.08,lod===0?30:16),WATER(0x2bd8b8),0,0.24,0.55).scale.z=0.72;
    foamRing(g,-0.35,0.15,0.62,0.45,lod,0.3);
    if(lod<2){K.rocks(g,lod===0?18:8,1.9,0.9,0x8a4a34,seed,lod,0.08,0.24,0.22);
      var brd=P(g,bx(2.6,0.06,0.42),0xa07850,0,0.42,1.55);
      for(var bp=0;bp<6;bp++)P(g,cy(0.03,0.04,0.42,6),0x8a5a34,-1.15+bp*0.46,0.2,1.55);}
    K.scatterTrees(g,lod===0?34:16,2.45,2.25,function(x,z){
      return Math.abs(x)<1.45&&z<0.9;},seed,lod,0.3,0.3);
    return{g:g,h:2.5,r:2.55};};
  /* Istana Cipanas: white veranda house, steaming hot pool, Gedung Bentol */
  B.cipanas=function(lod,seed){var g=G(),r=rng(seed||321);
    pad(g,2.6,2.4,0x8fd46a,seed);
    P(g,bx(4.5,0.07,3.9),0x9ad56b,0,0.14,0);
    var hs=G(g);hs.position.set(-0.45,0.16,-0.7);
    P(hs,bx(2.5,0.72,1.5),0xffffff,0,0.45,0);
    var rf=P(hs,new THREE.ConeGeometry(1.95,0.72,4),0x6b4a34,0,1.18,0,Math.PI/4);
    rf.scale.set(1,1,0.68); /* wide roof */
    /* deep veranda on four sides: timber posts + skirt roof */
    var posts=[],np=lod===0?8:5;
    for(var i=0;i<np;i++){var xx=-1.45+i*(2.9/(np-1));
      posts.push(mtx(xx,0.4,1.0,0,1));posts.push(mtx(xx,0.4,-1.0,0,1));}
    for(var j=0;j<4;j++){var zz=-0.75+j*0.5;
      posts.push(mtx(-1.55,0.4,zz,0,1));posts.push(mtx(1.55,0.4,zz,0,1));}
    inst(hs,comp(function(n){P(n,cy(0.04,0.05,0.8,7),0x6b4423,0,0,0);}),posts);
    var skirt=P(hs,new THREE.ConeGeometry(2.35,0.42,4),0x8a5a34,0,0.95,0,Math.PI/4);
    skirt.scale.set(1,1,0.72);
    if(lod<2)for(var wi=0;wi<6;wi++)P(hs,bx(0.22,0.4,0.03),0x2f4a55,-1.05+wi*0.42,0.48,0.77);
    /* steaming hot-spring pool */
    P(g,cy(0.8,0.86,0.09,lod===0?28:14),0xd9c7a5,1.35,0.2,0.85);
    P(g,cy(0.68,0.72,0.06,24),WATER(0x5fe0d8),1.35,0.26,0.85);
    if(lod<2){var sm=[];for(var si=0;si<(lod===0?10:5);si++)
        sm.push(mtx(1.2+si*0.05,0.55+si*0.15,0.85-si*0.03,si*1.3,0.12+si*0.025));
      inst(g,comp(function(n){P(n,ic(1,1),0xffffff,0,0,0);}),sm);
      /* Gedung Bentol bumpy river-stone walls */
      var gb=G(g);gb.position.set(-1.85,0.16,1.15);gb.rotation.y=0.4;
      P(gb,bx(0.95,0.6,0.75),0xa89a80,0,0.3,0);
      var bumps=[];for(var bi=0;bi<(lod===0?36:16);bi++)
        bumps.push(mtx(-0.42+r()*0.84,0.1+r()*0.45,0.39,r()*3,0.7+r()*0.6));
      inst(gb,comp(function(n){P(n,sp(0.07,7,5),0xbfb49c,0,0,0);}),bumps);
      var gr3=P(gb,new THREE.ConeGeometry(0.72,0.36,4),0x6b4a34,0,0.78,0,Math.PI/4);gr3.scale.z=0.8;
      /* Pandawa pavilions */
      [[1.8,-1.25],[0.9,-1.6]].forEach(function(q){
        var pv=G(g);pv.position.set(q[0],0.16,q[1]);
        P(pv,bx(0.7,0.1,0.6),0xd9c9a8,0,0.05,0);
        [[-0.28,-0.22],[0.28,-0.22],[-0.28,0.22],[0.28,0.22]].forEach(function(c){
          P(pv,cy(0.03,0.04,0.5,6),0x6b4423,c[0],0.35,c[1]);});
        var pr2=P(pv,new THREE.ConeGeometry(0.58,0.36,4),0x8a5a34,0,0.78,0,Math.PI/4);
        pr2.scale.z=0.85;});}
    K.scatterTrees(g,lod===0?20:9,2.5,2.3,function(x,z){
      return Math.hypot(x+0.45,z+0.7)<1.7||Math.hypot(x-1.35,z-0.85)<1.0;},seed,lod,0.25,0.16);
    return{g:g,h:1.9,r:2.6};};
  /* Taman Bunga Nusantara: giant peacock topiary, labyrinth, black swans */
  B.tamanbunga=function(lod,seed){var g=G(),r=rng(seed||323);
    pad(g,2.65,2.45,0x8fd46a,seed);
    P(g,bx(4.6,0.07,4.0),0x9ad56b,0,0.14,0);
    /* peacock: body sculpt + fan tail of coloured flower dots */
    var pk=G(g);pk.position.set(-0.55,0.16,-0.35);
    var tailC=[0xff4d6d,0xffc531,0x2f7fe0,0x12b5a5,0xa78bfa,0xff8a3c];
    var fan=lod===0?9:6;
    for(var fi=0;fi<fan;fi++){var fa=-1.05+fi*(2.1/(fan-1));
      var feather=P(pk,bx(0.3,1.85,0.07),0x2f8f4e,
        Math.sin(fa)*0.85,0.95,-0.42-Math.cos(fa)*0.12);
      feather.rotation.z=-fa*0.82;
      var eye=P(pk,sp(0.17,12,8),tailC[fi%6],
        Math.sin(fa)*1.62,1.78-Math.abs(fa)*0.42,-0.5);
      eye.scale.set(1,1.25,0.45);
      P(pk,sp(0.08,8,6),0x123a6e,Math.sin(fa)*1.62,1.8-Math.abs(fa)*0.42,-0.42).scale.z=0.5;}
    if(lod<2){var dots=[];for(var di=0;di<(lod===0?90:40);di++){
        var da=(r()-0.5)*2.0,dd2=0.55+r()*1.15;
        dots.push(mtx(Math.sin(da)*dd2*1.05,0.35+dd2*0.95-Math.abs(da)*0.3,-0.34,r()*3,0.8+r()*0.6));}
      var dotCols=[];for(var dc=0;dc<dots.length;dc++)dotCols.push(tailC[dc%6]);
      inst(pk,comp(function(n){P(n,sp(0.05,7,5),0xffffff,0,0,0);}),dots,dotCols);}
    var body=P(pk,sp(0.42,16,11),0x1a5fb4,0,0.52,0.15);body.scale.set(0.85,1.05,1.25);
    var neck=P(pk,cy(0.09,0.14,0.75,9),0x1a7fd4,0,1.12,0.42);neck.rotation.x=0.18;
    P(pk,sp(0.16,12,9),0x1a7fd4,0,1.56,0.5);
    P(pk,co(0.05,0.22,7),0x374151,0,1.52,0.72).rotation.x=Math.PI/2;
    [-1,0,1].forEach(function(sd){P(pk,cy(0.012,0.016,0.26,5),0x1a5fb4,sd*0.07,1.82,0.46)
      .rotation.z=-sd*0.35;P(pk,sp(0.045,7,5),0x2fbf71,sd*0.12,1.96,0.46);});
    /* hedge labyrinth */
    var lab=G(g);lab.position.set(1.55,0.16,1.25);
    [[0,-0.62,1.35,0.14],[0,0.62,1.35,0.14],[-0.62,0,0.14,1.35],[0.62,0.2,0.14,0.85],
     [-0.25,-0.25,0.75,0.12],[0.28,0.12,0.12,0.7],[-0.3,0.3,0.6,0.12]].forEach(function(q){
      P(lab,bx(q[2],0.42,q[3]),0x2f8f4e,q[0],0.21,q[1]);});
    /* swan lake + black swans + flower clock */
    P(g,cy(0.85,0.92,0.07,lod===0?28:14),WATER(0x2bb8d6),1.6,0.2,-1.35).scale.z=0.75;
    if(lod<2){[[1.35,-1.3,0.5],[1.85,-1.5,2.6]].forEach(function(q){
        var sw=G(g);sw.position.set(q[0],0.26,q[1]);sw.rotation.y=q[2];
        P(sw,sp(0.17,11,8),0x2b2b33,0,0.1,0).scale.set(1.35,0.8,0.85);
        var sn=P(sw,cy(0.035,0.05,0.34,7),0x2b2b33,0.2,0.3,0);sn.rotation.z=-0.35;
        P(sw,sp(0.07,8,6),0x2b2b33,0.3,0.48,0);
        P(sw,co(0.03,0.14,6),0xd93a2b,0.42,0.46,0).rotation.z=-Math.PI/2;});
      var clock=G(g);clock.position.set(-1.95,0.18,1.5);clock.rotation.x=-0.5;
      P(clock,cy(0.5,0.54,0.08,24),0xffffff,0,0,0);
      for(var hi=0;hi<12;hi++){var ha=hi/12*Math.PI*2;
        P(clock,sp(0.055,7,5),tailC[hi%6],Math.cos(ha)*0.4,0.06,Math.sin(ha)*0.4);}
      P(clock,bx(0.05,0.04,0.34),0x374151,0,0.07,-0.1);
      P(clock,bx(0.26,0.04,0.05),0x374151,0.1,0.07,0);}
    return{g:g,h:2.5,r:2.65};};
  /* Cianjur: Pandanwangi paddy checkerboard + modest town */
  B.cianjur=function(lod,seed){var g=G(),r=rng(seed||325);
    pad(g,2.65,2.45,0xb9e36a,seed);
    var padC=[0x9fd9f2,0x8fd14f,0xe6c84f,0x6fbf4a,0xbfe9ff,0xd8b84a];
    var gx2=lod===0?6:4,gz2=lod===0?5:4;
    for(var ix=0;ix<gx2;ix++)for(var iz=0;iz<gz2;iz++){
      if(ix>=2&&ix<=3&&iz>=1&&iz<=2)continue; /* town clearing */
      P(g,bx(0.78,0.07,0.82),padC[(ix*2+iz*3)%6],
        -2.05+ix*0.82,0.18,-1.7+iz*0.86);}
    if(lod<2){/* keramba rafts hint at NE edge reservoir */
      P(g,bx(1.5,0.06,1.1),WATER(0x2bb8d6),1.95,0.17,-1.75);
      for(var kr=0;kr<6;kr++){var kx=1.45+(kr%3)*0.48,kz=-2.05+Math.floor(kr/3)*0.55;
        P(g,bx(0.4,0.05,0.4),0xa07850,kx,0.24,kz);
        P(g,bx(0.2,0.14,0.2),0xffffff,kx,0.33,kz);}}
    var town=[[-0.55,-0.5],[0.25,-0.55],[-0.5,0.35],[0.3,0.3],[-0.1,-0.05]];
    town.forEach(function(q,i){if(lod===2&&i>2)return;
      K.house(g,q[0],q[1],0.58,0.5,0.4,[0xfff3e0,0xffffff,0xf3e5cf][i%3],
        [0xc2410c,0x0e7c8c,0xb84a2b][i%3],(r()-0.5)*0.5,lod).position.y=0.2;});
    if(lod<2){var mos=G(g);mos.position.set(-0.15,0.2,-1.05);
      P(mos,bx(0.7,0.42,0.6),0xffffff,0,0.21,0);
      K.tajug(mos,0.85,3,0x0a6b3c,0.42,lod);
      P(g,bx(0.4,0.05,4.4),0x8a7f72,0.95,0.2,0).rotation.y=0.08;
      K.scatterTrees(g,lod===0?12:6,2.5,2.3,function(x,z){
        return Math.abs(x)<1.1&&Math.abs(z)<1.2;},seed,lod,0,0.2);}
    return{g:g,h:1.4,r:2.65};};
  /* Gede-Pangrango twin: Pangrango NW taller forested, Gede SE crater+edelweiss */
  B.gedepangrango=function(lod,seed){var g=G(),r=rng(seed||327);
    pad(g,2.7,2.5,0x3f8f46,seed);
    volcano(g,1.75,2.5,0.28,0x2e7d46,seed,lod,-0.8,-0.55,0x357f47); /* Pangrango forested */
    P(g,cy(0.3,0.36,0.09,lod===0?20:10),0xd8e6c8,-0.8,2.52,-0.55); /* Mandalawangi meadow */
    volcano(g,1.6,2.25,0.52,0x4a7a52,seed+2,lod,0.95,0.55,0x8a7d5a); /* Gede crater */
    P(g,cy(0.44,0.5,0.1,lod===0?24:12),0xd8b84a,0.95,2.2,0.55);     /* sulphur floor */
    P(g,cy(0.26,0.3,0.08,16),0x6f665b,0.95,2.27,0.55);
    /* Kandang Badak saddle */
    hill(g,1.15,0.95,0.9,0x357f47,lod===0?22:11,seed+4,0.1,0.0,0.12);
    if(lod<2){var sm=[];for(var si=0;si<(lod===0?11:5);si++)
        sm.push(mtx(0.95+si*0.06,2.5+si*0.15,0.55-si*0.02,si*1.25,0.12+si*0.028));
      inst(g,comp(function(n){P(n,ic(1,1),0xf2f2f2,0,0,0);}),sm);
      /* Suryakencana silver edelweiss crescent */
      var ed=[];for(var ei=0;ei<(lod===0?60:26);ei++){
        var ea=-0.7+r()*1.5,ed2=0.85+r()*0.5;
        ed.push(mtx(0.95+Math.cos(ea)*ed2,2.25-ed2*0.85,0.55+Math.sin(ea)*ed2*0.8,r()*3,0.7+r()*0.7));}
      inst(g,comp(function(n){P(n,sp(0.045,7,5),0xf6f1e4,0,0,0);}),ed);
      /* Cibodas gate marker NE foot */
      var gate=G(g);gate.position.set(2.05,0.14,-1.35);gate.rotation.y=-0.6;
      [-0.32,0.32].forEach(function(x){P(gate,cy(0.05,0.07,0.7,7),0x8a5a34,x,0.35,0);});
      P(gate,bx(0.85,0.14,0.09),0x2f6f5e,0,0.78,0);}
    K.scatterTrees(g,lod===0?40:18,2.6,2.4,function(x,z){
      return Math.hypot(x+0.8,z+0.55)<1.25||Math.hypot(x-0.95,z-0.55)<1.15;},seed,lod,0.35,0.35);
    return{g:g,h:3.1,r:2.7};};
  /* Situ Gunung: 243 m catenary bridge over ravine, lake, Curug Sawer */
  B.situgunung=function(lod,seed){var g=G(),r=rng(seed||329);
    pad(g,2.65,2.45,0x3f8f46,seed);
    /* deep forested ravine */
    var rav=P(g,bx(1.5,0.1,4.4),0x1e4d33,0.15,0.1,0);rav.rotation.y=0.1;
    hill(g,1.55,1.05,2.3,0x357f47,lod===0?26:13,seed+1,-1.55,0,0.14);
    hill(g,1.55,1.15,2.3,0x2f7d3e,lod===0?26:13,seed+2,1.85,0,0.14);
    /* suspension bridge deck + catenary cables */
    var brg=G(g);brg.position.set(0.15,0,0.1);brg.rotation.y=0.1;
    var planks=[],np2=lod===0?26:14;
    for(var pi=0;pi<np2;pi++){var t=pi/(np2-1),xx=-1.95+t*3.9,
      yy=1.62-Math.sin(t*Math.PI)*0.34;
      planks.push(mtx(xx,yy,0,0,1));}
    inst(brg,comp(function(n){P(n,bx(0.16,0.045,0.42),0xa07850,0,0,0);}),planks);
    [-0.24,0.24].forEach(function(z){
      var cab=new THREE.Mesh(tor(2.05,0.03,5,lod===0?44:22,Math.PI),cm(0x374151));
      cab.position.set(0,1.32,z);cab.rotation.z=Math.PI;cab.scale.y=0.42;brg.add(cab);
      var hand=new THREE.Mesh(tor(2.05,0.018,4,lod===0?44:22,Math.PI),cm(0x5a6570));
      hand.position.set(0,1.62,z);hand.rotation.z=Math.PI;hand.scale.y=0.2;brg.add(hand);});
    if(lod<2){var hang=[];for(var hi2=0;hi2<(lod===0?17:9);hi2++){
        var t2=hi2/((lod===0?17:9)-1),hx=-1.9+t2*3.8,
        hy=1.62-Math.sin(t2*Math.PI)*0.34;
        hang.push(mtx(hx,hy+0.22,-0.24,0,1));hang.push(mtx(hx,hy+0.22,0.24,0,1));}
      inst(brg,comp(function(n){P(n,cy(0.012,0.012,0.48,4),0x374151,0,0,0);}),hang);
      /* tiny walkers */
      [[-0.8,0xff5a3c],[0.15,0x2f7fe0],[0.95,0xffc531]].forEach(function(q){
        var wt=(q[0]+1.95)/3.9,wy=1.66-Math.sin(wt*Math.PI)*0.34;
        P(brg,cy(0.045,0.06,0.24,6),q[1],q[0],wy+0.12,0);
        P(brg,sp(0.055,7,5),0xc98a5a,q[0],wy+0.3,0);});
      [-2.0,2.0].forEach(function(x){[-0.28,0.28].forEach(function(z){
        P(brg,cy(0.06,0.08,1.15,7),0x6b4423,x,1.35,z);});});}
    /* lake disc + Curug Sawer behind */
    P(g,cy(0.78,0.85,0.08,lod===0?28:14),WATER(0x2bb8a8),-1.65,0.72,1.55).scale.z=0.8;
    falls(g,2.0,-1.7,1.05,0.36,lod,0.14).position.y=0.55;
    K.scatterTrees(g,lod===0?36:16,2.55,2.35,function(x,z){
      return Math.abs(x-0.15)<0.85||Math.hypot(x+1.65,z-1.55)<0.95;},seed,lod,0.4,0.55);
    return{g:g,h:2.3,r:2.65};};
  /* Sukabumi city + Goalpara tea slopes north */
  B.sukabumi=function(lod,seed){var g=G(),r=rng(seed||331);
    pad(g,2.6,2.4,0xa8d86a,seed);
    hill(g,2.4,0.8,1.1,0x69a84f,lod===0?28:14,seed+1,0,-1.5,0.1);
    teaRows(g,0,-1.5,2.1,0.7,lod,seed+3,0.58);
    P(g,bx(1.15,0.07,1.0),0x8fd14f,-0.85,0.18,0.75); /* Lapang Merdeka */
    var blocks=[[-1.7,-0.25],[ -0.85,-0.35],[0.1,-0.3],[1.0,-0.4],[1.85,-0.25],
      [-1.75,0.65],[0.35,0.6],[1.25,0.55],[1.95,1.25],[0.45,1.45],[-0.55,1.65],[1.35,1.7]];
    blocks.forEach(function(q,i){if(lod===2&&i>6)return;
      K.house(g,q[0],q[1],0.56,0.48,0.38+r()*0.25,
        [0xfff3e0,0xffffff,0xf3e5cf,0xe3f2fd][i%4],
        [0xc2410c,0x0e7c8c,0xb84a2b,0x7c2d12][i%4],(r()-0.5)*0.4,lod).position.y=0.16;});
    if(lod<2){var mos=G(g);mos.position.set(0.95,0.16,-0.95);
      P(mos,bx(0.72,0.44,0.62),0xffffff,0,0.22,0);
      K.tajug(mos,0.88,3,0x0e7c8c,0.44,lod);
      P(g,bx(4.4,0.05,0.4),0x5a5f66,0,0.18,0.15).rotation.y=0.04;
      /* mochi shop sign */
      var shop=G(g);shop.position.set(-1.85,0.16,1.55);
      P(shop,bx(0.72,0.46,0.55),0xffffff,0,0.23,0);
      P(shop,bx(0.8,0.2,0.06),0xff8fab,0,0.58,0.3);
      [-0.2,0,0.2].forEach(function(x){P(shop,sp(0.09,9,7),0xfff3e0,x,0.58,0.36).scale.y=0.75;});
      K.scatterTrees(g,lod===0?14:7,2.5,2.3,function(x,z){return z>-0.75;},seed,lod,0.2,0.4);}
    return{g:g,h:1.7,r:2.6};};
  /* Pelabuhanratu: horseshoe bay, jukung fleet, white hotel slab */
  B.pelabuhanratu=function(lod,seed){var g=G(),r=rng(seed||333);
    seaPatch(g,2.65,2.45,0x0e7ea8,lod,seed);
    P(g,ext(shp(blob(30,2.35,1.25,0.1,seed)),0.14,0.05,2),0xf6e3b8,0,0.02,-1.25);
    P(g,ext(shp(blob(26,2.3,0.95,0.12,seed+1)),0.18,0.05,2),0x6fc85a,0,0.03,-1.8);
    foamRing(g,0,-0.35,2.15,1.05,lod,0.07);
    /* harbour mole curving into bay */
    for(var mi=0;mi<(lod===0?8:5);mi++){var ma=0.35+mi*0.24;
      P(g,bx(0.52,0.16,0.3),0x9a8f80,Math.cos(ma)*1.85-0.4,0.14,Math.sin(ma)*1.15-0.35)
        .rotation.y=-ma;}
    var boats2=lod===0?7:4;
    for(var bi=0;bi<boats2;bi++)
      K.boat(g,-1.7+bi*0.55+(r()-0.5)*0.2,0.55+(bi%3)*0.5,(r()-0.5)*1.2,
        [0xff5a3c,0xffc531,0x12b5a5,0x2f7fe0][bi%4],lod,0.72);
    /* Samudra Beach Hotel white slab */
    var hotel=G(g);hotel.position.set(1.55,0.16,-1.45);hotel.rotation.y=-0.35;
    P(hotel,bx(1.35,0.85,0.55),0xffffff,0,0.42,0);
    P(hotel,bx(1.45,0.1,0.65),0x8a5a34,0,0.9,0);
    if(lod<2){var wins=[];for(var wi=0;wi<14;wi++)
        wins.push(mtx(-0.55+(wi%7)*0.18,0.28+Math.floor(wi/7)*0.34,0.29,0,1));
      inst(hotel,comp(function(n){P(n,bx(0.1,0.16,0.03),0x2f4a55,0,0,0);}),wins);
      /* fish market + town */
      warung(g,-1.65,-1.15,0.3,0xff5a3c,lod).position.y=0.14;
      warung(g,-0.95,-1.35,0.15,0x12b5a5,lod).position.y=0.14;
      [[-0.2,-1.7],[0.55,-1.6]].forEach(function(q,i){
        K.house(g,q[0],q[1],0.58,0.5,0.42,0xfff3e0,[0xc2410c,0x0e7c8c][i],r()*0.5,lod)
          .position.y=0.16;});
      /* Karang Hawu rock shelf */
      P(g,bx(1.15,0.22,0.6),0x8d7f68,-2.0,0.16,0.35).rotation.y=0.5;
      foamRing(g,-2.0,0.55,0.7,0.45,lod,0.08);}
    var palms=lod===0?6:3;
    for(var pi=0;pi<palms;pi++)K.palm(g,-2.0+pi*0.8,-0.95+r()*0.25,0.4+r()*0.14,lod,0.3).position.y=0.14;
    return{g:g,h:1.5,r:2.65};};
  /* Cimaja surf: peeling reef wave, surfers, rice behind rocky coast */
  B.cimaja=function(lod,seed){var g=G(),r=rng(seed||335);
    seaPatch(g,2.65,2.45,0x0e7ea8,lod,seed);
    P(g,ext(shp(blob(28,2.3,1.05,0.12,seed)),0.14,0.05,2),0xcbb59a,0,0.02,-1.45);
    for(var tr=0;tr<3;tr++)P(g,bx(2.6-tr*0.35,0.09,0.5),
      [0x8fd14f,0xb9e36a,0x6fbf4a][tr],-0.3,0.24+tr*0.13,-1.85+tr*0.42);
    if(lod<2)K.rocks(g,lod===0?16:7,2.2,0.35,0x8d8378,seed,lod,0.08,0.22,0.1);
    /* peeling white wave curl */
    var wave=new THREE.Mesh(tor(1.15,0.3,lod===0?14:8,lod===0?40:20,Math.PI*1.1),
      new THREE.MeshStandardMaterial({color:0x1fb8c8,roughness:0.25,transparent:true,opacity:0.94}));
    wave.position.set(-0.55,0.42,0.75);wave.rotation.set(0,0.45,2.5);g.add(wave);
    var crest=new THREE.Mesh(tor(1.15,0.11,6,lod===0?40:20,Math.PI*0.75),cm(0xffffff));
    crest.position.set(-0.55,0.47,0.75);crest.rotation.set(0,0.45,2.8);g.add(crest);
    foamRing(g,0.4,1.15,1.7,0.7,lod,0.07);
    if(lod<2){[[-0.75,1.15,0xff5a3c],[0.25,1.45,0xffc531],[1.15,1.0,0x12b5a5]].forEach(function(q){
        var bd=P(g,bx(0.1,0.03,0.58),q[2],q[0],0.18,q[1]);bd.rotation.y=0.55;
        P(g,cy(0.05,0.06,0.34,6),0x8a5a34,q[0],0.38,q[1]);
        P(g,sp(0.065,8,6),0xc98a5a,q[0],0.6,q[1]);});
      warung(g,1.75,-0.95,-0.4,0xff8a3c,lod).position.y=0.14;
      K.house(g,1.15,-1.55,0.58,0.5,0.42,0xfff3e0,0xc2410c,0.3,lod).position.y=0.2;}
    var palms2=lod===0?5:3;
    for(var pj=0;pj<palms2;pj++)K.palm(g,-1.9+pj*0.95,-1.05+r()*0.2,0.4+r()*0.13,lod,0.32).position.y=0.14;
    return{g:g,h:1.8,r:2.65};};
  /* Ciletuh amphitheatre: horseshoe cliffs, Sodong twin falls, rice floor */
  B.ciletuh=function(lod,seed){var g=G(),r=rng(seed||337);
    seaPatch(g,2.7,2.5,0x0e6ea8,lod,seed);
    /* amphitheatre rim arc opening south to Palangpang beach */
    var rimN=lod===0?11:7;
    for(var i=0;i<rimN;i++){var a=Math.PI*(0.08+0.84*i/(rimN-1)),
      xx=Math.cos(a)*2.05,zz=-Math.sin(a)*1.75+0.55,
      hh=1.15+Math.sin(a)*0.75;
      var cliff=hill(g,0.72,hh,0.62,i%2?0x8a9a6a:0x7a8a5e,lod===0?18:10,seed+i*3,xx,zz,0.24);
      if(lod<2)P(g,bx(0.62,0.12,0.5),0xa89a80,xx,hh*0.55,zz+0.3).rotation.y=-a;}
    /* rice checkerboard floor */
    var padC2=[0x8fd14f,0xb9e36a,0x9fd9f2,0xe6c84f];
    for(var ix=0;ix<4;ix++)for(var iz=0;iz<3;iz++)
      P(g,bx(0.72,0.07,0.62),padC2[(ix+iz*2)%4],-1.15+ix*0.76,0.2,-0.55+iz*0.66);
    P(g,ext(shp(blob(26,2.1,0.75,0.1,seed+2)),0.12,0.04,2),0xf6e3b8,0,0.03,1.55);
    foamRing(g,0,1.35,2.0,0.65,lod,0.07);
    /* Curug Sodong twin falls + Cimarinjung tall fall off rim */
    falls(g,-1.55,-0.95,1.25,0.3,lod,0.12).position.y=0.35;
    falls(g,-1.05,-1.1,1.25,0.3,lod,0.12).position.y=0.35;
    if(lod<2){falls(g,1.65,-0.85,1.55,0.36,lod,0.12).position.y=0.35;
      falls(g,0.35,-1.55,0.95,0.7,lod,0.12).position.y=0.5; /* Awang broad curtain */
      /* Panenjoan viewpoint pavilion on rim */
      var pv=G(g);pv.position.set(0.15,1.95,-1.35);
      P(pv,bx(0.72,0.09,0.6),0xd9c9a8,0,0.05,0);
      [[-0.3,-0.24],[0.3,-0.24],[-0.3,0.24],[0.3,0.24]].forEach(function(c){
        P(pv,cy(0.03,0.04,0.5,6),0x6b4423,c[0],0.34,c[1]);});
      var pr3=P(pv,new THREE.ConeGeometry(0.6,0.36,4),0x8a5a34,0,0.76,0,Math.PI/4);
      pr3.scale.z=0.85;
      K.boat(g,-1.35,1.95,0.6,0xff5a3c,lod,0.75);
      K.boat(g,1.25,2.05,-0.5,0xffc531,lod,0.65);}
    K.scatterTrees(g,lod===0?26:12,2.55,2.35,function(x,z){
      return Math.hypot(x,z-0.1)<1.75||z>1.0;},seed,lod,0.25,0.7);
    return{g:g,h:2.9,r:2.7};};
  /* Gunung Padang: five stone terraces, hexagonal columns, steep stair */
  B.gunungpadang=function(lod,seed){var g=G(),r=rng(seed||339);
    pad(g,2.6,2.4,0x6fbf5c,seed);
    hill(g,2.35,0.85,2.1,0x57a84e,lod===0?28:14,seed+1,0,0.35,0.12);
    var hexes=[],terraces=5;
    for(var ti=0;ti<terraces;ti++){var tw=3.1-ti*0.42,td=0.78,
      ty=0.42+ti*0.34,tz=1.15-ti*0.62;
      P(g,bx(tw,0.3,td),ti%2?0x8d8378:0x9a9184,0,ty,tz);
      P(g,bx(tw+0.14,0.09,td+0.14),0x7d7264,0,ty-0.17,tz);
      var nh=lod===0?16:8;
      for(var hi3=0;hi3<nh;hi3++){
        hexes.push(mtx(-tw/2+0.18+hi3*(tw-0.36)/(nh-1),ty+0.3,tz+td/2-0.14,
          r()*3,0.75+r()*0.6,r()*0.5,r()*0.5));
        if(hi3%2===0)hexes.push(mtx(-tw/2+0.3+hi3*(tw-0.6)/(nh-1),ty+0.22,tz-0.12,
          r()*3,0.6+r()*0.5,Math.PI/2,0));}}
    inst(g,comp(function(n){P(n,cy(0.09,0.09,0.62,6),0x6f665b,0,0,0);}),hexes);
    /* steep central stair */
    var steps=lod===0?16:8;
    for(var si2=0;si2<steps;si2++)
      P(g,bx(0.55,0.11,0.3),0xb8a88a,0,0.35+si2*0.115,1.85-si2*0.19);
    if(lod<2){/* scattered standing stones + shelter */
      var stand=[];for(var st2=0;st2<(lod===0?14:7);st2++)
        stand.push(mtx(-1.9+r()*3.8,0.55+r()*0.5,-1.7+r()*1.1,r()*3,0.9+r()*0.8,r()*0.4,0));
      inst(g,comp(function(n){P(n,cy(0.1,0.11,0.8,6),0x7d7264,0,0,0);}),stand);
      var sh=G(g);sh.position.set(1.95,0.2,1.55);sh.rotation.y=-0.5;
      P(sh,bx(0.8,0.42,0.62),0xf3e5cf,0,0.21,0);
      var sr=P(sh,new THREE.ConeGeometry(0.66,0.34,4),0x8a5a34,0,0.6,0,Math.PI/4);sr.scale.z=0.8;}
    K.scatterTrees(g,lod===0?24:11,2.5,2.3,function(x,z){
      return Math.abs(x)<1.85&&z>-1.9&&z<2.0;},seed,lod,0.3,0.3);
    return{g:g,h:2.6,r:2.6};};
  /* Cimory Dairyland: barn entrance, dairy cows, hobbit houses, windmills */
  B.cimory=function(lod,seed){var g=G(),r=rng(seed||341);
    pad(g,2.6,2.4,0x8fd46a,seed);
    P(g,bx(4.5,0.07,3.9),0x9ad56b,0,0.14,0);
    /* iconic barn building */
    var barn=G(g);barn.position.set(-1.15,0.16,-1.05);barn.rotation.y=0.35;
    P(barn,bx(1.7,0.95,1.15),0xb84a2b,0,0.48,0);
    var brf=P(barn,new THREE.ConeGeometry(1.35,0.72,4),0x6b4a34,0,1.3,0,Math.PI/4);
    brf.scale.set(1,1,0.72);
    P(barn,bx(0.62,0.72,0.05),0xffffff,0,0.38,0.59);
    P(barn,bx(0.5,0.6,0.03),0x8f3a26,0,0.36,0.62);
    if(lod<2){[-0.55,0.55].forEach(function(x){
        P(barn,bx(0.3,0.34,0.04),0xffffff,x,0.62,0.59);
        P(barn,bx(0.22,0.26,0.03),0x2f4a55,x,0.62,0.62);});
      P(barn,cy(0.16,0.16,0.05,14),0xffffff,0,1.02,0.55).rotation.x=Math.PI/2;}
    /* giant Dutch windmill */
    var wm=G(g);wm.position.set(1.55,0.16,-1.15);
    P(wm,cy(0.34,0.52,1.85,lod===0?16:9),0xf3e5cf,0,0.92,0);
    P(wm,co(0.46,0.5,lod===0?16:9),0x8a5a34,0,2.08,0);
    var blades=G(wm);blades.position.set(0,1.78,0.42);blades.rotation.z=0.4;
    for(var bl=0;bl<4;bl++){var bg2=G(blades);bg2.rotation.z=bl*Math.PI/2;
      P(bg2,bx(0.09,1.05,0.04),0xffffff,0,0.58,0);
      P(bg2,bx(0.34,0.78,0.03),[0xff8fab,0xffc531,0x7fd4e0,0xa8e063][bl],0.2,0.72,0.01);}
    P(blades,sp(0.1,9,7),0xd9a441,0,0,0.05);
    /* dairy cows black-white + merino sheep in fenced pasture */
    function cow(x,z,ry,s){var c=G(g);c.position.set(x,0.18,z);c.rotation.y=ry;c.scale.setScalar(s);
      P(c,sp(0.34,13,9),0xffffff,0,0.48,0).scale.set(1.35,0.9,0.8);
      [[-0.28,-0.11],[0.28,-0.11],[-0.28,0.11],[0.28,0.11]].forEach(function(q){
        P(c,cy(0.045,0.055,0.46,6),0xf2f2f2,q[0],0.23,q[1]);});
      for(var i=0;i<6;i++)P(c,sp(0.11,8,6),0x2b2b33,-0.32+i*0.13,0.55+(i%2)*0.12,(i%3-1)*0.2)
        .scale.set(1.1,0.8,0.5);
      P(c,sp(0.17,11,8),0xffffff,0.55,0.62,0).scale.set(1.15,0.9,0.85);
      P(c,sp(0.11,9,7),0xffc4d0,0.72,0.5,0).scale.set(0.8,0.7,1);
      [-1,1].forEach(function(sd){P(c,sp(0.07,7,5),0x2b2b33,0.48,0.74,sd*0.17).scale.set(0.7,0.5,1);
        var horn=P(c,co(0.03,0.18,6),0xe8d9a0,0.5,0.84,sd*0.1);horn.rotation.x=sd*0.7;});
      P(c,sp(0.13,9,7),0xffc4d0,-0.05,0.24,0).scale.set(1,0.75,0.9);}
    cow(-0.55,0.75,0.6,0.95);cow(0.75,0.35,-2.4,0.85);
    if(lod<2){cow(-1.65,1.35,2.8,0.72);
      [[1.75,0.95],[1.25,1.5]].forEach(function(q){var sh=G(g);
        sh.position.set(q[0],0.18,q[1]);sh.rotation.y=r()*3;
        P(sh,ic(0.26,lod===0?2:1),0xffffff,0,0.36,0).scale.set(1.25,0.9,0.9);
        P(sh,sp(0.11,9,7),0x5b4a3a,0.34,0.42,0);
        [[-0.16,-0.08],[0.16,-0.08],[-0.16,0.08],[0.16,0.08]].forEach(function(c2){
          P(sh,cy(0.03,0.035,0.3,5),0x5b4a3a,c2[0],0.15,c2[1]);});});
      K.fence(g,[[-2.15,0.15],[2.15,0.15],[2.15,1.95],[-2.15,1.95],[-2.15,0.15]],
        0.34,0xffffff,0.42,lod);
      /* hobbit houses Magic Village */
      [[-2.0,-0.35],[-1.35,-0.15]].forEach(function(q,i){var hb=G(g);
        hb.position.set(q[0],0.16,q[1]);
        hill(hb,0.52,0.5,0.48,0x57b84a,lod===0?18:10,seed+i,0,-0.05,0.08);
        P(hb,cy(0.17,0.17,0.06,14),[0xffc531,0x2f7fe0][i],0,0.26,0.44).rotation.x=Math.PI/2;
        P(hb,sp(0.035,7,5),GOLD,0.08,0.26,0.49);});
      /* tulip rows + small colourful windmills De Windmills */
      var tulips=[],tcols=[],tc=[0xff4d6d,0xffc531,0xff8fab,0xa78bfa,0xff7a00];
      for(var ti=0;ti<(lod===0?48:22);ti++){
        tulips.push(mtx(0.55+r()*1.9,0.34,-0.55+r()*0.75,r()*3,0.85+r()*0.5));
        tcols.push(tc[ti%5]);}
      inst(g,comp(function(n){P(n,cy(0.012,0.016,0.3,5),0x3f9e4a,0,-0.08,0);
        P(n,sp(0.055,8,6),0xffffff,0,0.12,0).scale.y=1.3;}),tulips,tcols);
      for(var sw2=0;sw2<(lod===0?6:3);sw2++){var sx=0.7+sw2*0.34,sz2=-0.85+(sw2%2)*0.3;
        P(g,cy(0.014,0.018,0.5,5),0xffffff,sx,0.42,sz2);
        var pin=G(g);pin.position.set(sx,0.7,sz2);pin.rotation.z=sw2*0.7;
        for(var pb=0;pb<4;pb++){var pbg=G(pin);pbg.rotation.z=pb*Math.PI/2;
          P(pbg,bx(0.11,0.2,0.015),tc[(sw2+pb)%5],0.05,0.12,0);}}}
    return{g:g,h:2.6,r:2.6};};
  /* ---------- Garut-Tasik-Pangandaran heroes (research 2026-12-24):
     Papandayan SW of Garut, Cipanas/Guntur NW, Galunggung NW of Tasik,
     Green Canyon inland NW of Batu Karas, Batu Karas N-S black crescent
     sea E/NE headland SE, Pangandaran isthmus + Pananjung south. ---------- */
  function steamPuffs(g,x,y,z,n,lod,s){for(var i=0;i<n;i++){var p=P(g,ic((0.16+i*0.05)*(s||1),lod===0?1:0),0xffffff,
    x+Math.sin(i*1.7)*0.12*(s||1),y+i*0.24*(s||1),z+Math.cos(i*1.3)*0.08);p.scale.y=0.75;}}
  function surfer(g,x,z,ry,col){var s=G(g);s.position.set(x,0.22,z);s.rotation.y=ry||0;
    var bd=P(s,sp(0.16,9,6),col||0xffc531,0,0.02,0);bd.scale.set(1.9,0.22,0.55);
    P(s,cy(0.035,0.045,0.34,6),0x8a5a3a,0,0.24,0);
    P(s,sp(0.07,8,6),0xc98a5a,0,0.47,0);
    var arm=P(s,cy(0.02,0.025,0.34,5),0xc98a5a,0,0.32,0);arm.rotation.x=1.2;}
  /* Papandayan: broad truncated twin-peak, crater plateau, Kawah Mas
     sulfur yellow, Hutan Mati bleached trunks, edelweiss meadow */
  B.papandayan=function(lod,seed){var g=G(),r=rng(seed||401);
    pad(g,2.7,2.5,0x8a9a7a,seed);
    hill(g,2.45,1.15,2.2,0x4f8f46,lod===0?36:16,seed+1,0,0.35,0.16);
    /* twin truncated peaks + flat Alun-Alun plateau, NOT a perfect cone */
    var p1=P(g,cy(0.85,1.75,1.85,lod===0?36:18),0x9c9283,-0.75,1.05,-0.55);
    var p2=P(g,cy(0.7,1.45,1.6,lod===0?36:18),0xa89c88,0.85,0.92,-0.35);
    P(g,cy(1.15,1.3,0.22,lod===0?36:18),0xcac0aa,0.05,1.92,-0.45);
    /* four crater bowls */
    [[-0.75,-0.75,0.42],[0.55,-0.25,0.34],[-0.05,-0.15,0.28],[0.95,-0.65,0.24]].forEach(function(q){
      var rim=P(g,tor(q[2],0.09,6,lod===0?28:14),0x8e8676,q[0],2.02,q[1]);rim.rotation.x=Math.PI/2;
      P(g,cy(q[2]*0.85,q[2]*0.85,0.06,18),0x6b6252,q[0],1.99,q[1]);});
    /* Kawah Mas sulfur yellow + steaming vents */
    P(g,cy(0.55,0.7,0.14,20),0xf2d13c,-0.55,1.72,0.35);
    P(g,cy(0.34,0.45,0.12,16),0xe8b81e,0.35,1.6,0.55);
    steamPuffs(g,-0.55,1.95,0.35,lod===0?6:3,lod,1);
    steamPuffs(g,0.4,1.8,0.55,lod===0?5:3,lod,0.8);
    if(lod<2)steamPuffs(g,-0.75,2.25,-0.75,4,lod,0.7);
    /* Hutan Mati: bleached dead trunks on pale ash slope */
    P(g,bx(2.2,0.08,1.5),0xd8d2c2,0.15,0.72,1.15).rotation.x=0.32;
    var dead=[],dn=lod===0?90:lod===1?42:14;
    for(var di=0;di<dn;di++)dead.push(mtx(-0.95+r()*2.2,0.78+r()*0.35,0.75+r()*1.15,r()*3,0.75+r()*0.7,(r()-0.5)*0.35,(r()-0.5)*0.35));
    inst(g,comp(function(n){P(n,cy(0.018,0.035,0.62,5),0xe8e2d2,0,0.31,0);
      var b1=P(n,cy(0.01,0.016,0.3,4),0xd8d0bc,0.09,0.48,0);b1.rotation.z=-0.8;
      var b2=P(n,cy(0.01,0.016,0.26,4),0xcfc6ae,-0.08,0.56,0);b2.rotation.z=0.85;}),dead);
    /* Tegal Alun edelweiss silvery meadow cap */
    var ed=[],en=lod===0?70:30;
    for(var ei=0;ei<en;ei++){var ea=r()*6.28,ed2=Math.sqrt(r())*0.95;
      ed.push(mtx(0.05+Math.cos(ea)*ed2,2.06, -0.45+Math.sin(ea)*ed2*0.8,r()*3,0.8+r()*0.6));}
    if(lod<2)inst(g,comp(function(n){P(n,ic(0.055,0),0xe6e8da,0,0.04,0);}),ed);
    /* Pondok Saladah camp tents + trail switchbacks */
    if(lod<2){[[-1.7,1.5],[-1.25,1.75],[1.75,1.35]].forEach(function(q,i){
        var t=P(g,new THREE.ConeGeometry(0.26,0.34,4),[0xff8a3c,0x2f7fe0,0xffc531][i],q[0],0.32,q[1],Math.PI/4);t.scale.z=0.8;});
      for(var sw=0;sw<5;sw++)P(g,bx(0.85-sw*0.09,0.035,0.13),0xe8dcc0,-0.2+(sw%2?0.28:-0.28),0.5+sw*0.3,1.55-sw*0.28)
        .rotation.y=(sw%2?-0.5:0.5);}
    K.scatterTrees(g,lod===0?34:15,2.5,2.3,function(x,z){
      return z>-1.9&&z<1.9&&Math.abs(x)<2.1;},seed,lod,0.45,0.14);
    return{g:g,h:2.9,r:2.7};};
  /* Cipanas Garut: thatch bungalows on balong fish ponds, steaming pools,
     bald Guntur cone backdrop NW, Sabda Alam slide cue */
  B.cipanasgarut=function(lod,seed){var g=G(),r=rng(seed||403);
    pad(g,2.65,2.45,0x7cc96a,seed);
    /* Guntur backdrop NW */
    var gun=P(g,cy(0.32,1.55,2.15,lod===0?32:16),0x8a9a6a,-1.45,1.05,-1.35);
    P(g,cy(0.42,0.62,0.3,18),0xa89c88,-1.45,2.05,-1.35);
    hill(g,1.7,0.6,1.4,0x57b84a,lod===0?24:12,seed+2,-1.3,-1.1,0.14);
    /* balong ponds turquoise */
    [[0.35,0.55,1.65,1.25],[1.55,-0.75,0.95,0.8],[-0.55,1.55,1.05,0.7]].forEach(function(q,i){
      var pond=P(g,cy(q[2],q[2]*1.03,0.1,lod===0?32:16),WATER(0x2fc4b2),q[0],0.17,q[1]);pond.scale.z=q[3]/q[2];});
    /* stilt bungalows standing in the ponds */
    function bung(x,z,ry){var b=G(g);b.position.set(x,0.2,z);b.rotation.y=ry;
      [[-0.24,-0.18],[0.24,-0.18],[-0.24,0.18],[0.24,0.18]].forEach(function(q){
        P(b,cy(0.03,0.035,0.42,6),0x6b4a2a,q[0],0.1,q[1]);});
      P(b,bx(0.62,0.36,0.5),0xa07850,0,0.48,0);
      var rf=P(b,new THREE.ConeGeometry(0.58,0.4,4),0x8a6a3a,0,0.86,0,Math.PI/4);rf.scale.z=0.82;
      P(b,bx(0.72,0.05,0.6),0xc9a86a,0,0.3,0);
      if(lod<2)P(b,bx(0.18,0.24,0.03),0x3a2a18,0,0.46,0.26);}
    bung(-0.35,0.15,0.3);bung(0.65,-0.15,-0.25);bung(1.25,0.85,0.7);
    bung(-0.15,1.15,2.8);bung(1.65,-0.75,0.15);
    if(lod<2){bung(0.15,0.72,1.4);bung(-0.85,1.55,-0.4);}
    /* boardwalks over ponds */
    [[-0.35,0.15,0.65,-0.15],[0.65,-0.15,1.25,0.85],[-0.15,1.15,0.15,0.72]].forEach(function(q){
      var dx=q[2]-q[0],dz=q[3]-q[1],L=Math.hypot(dx,dz);
      var bw=P(g,bx(L,0.05,0.2),0xc9a86a,(q[0]+q[2])/2,0.34,(q[1]+q[3])/2);bw.rotation.y=-Math.atan2(dz,dx);});
    /* terraced soak pools + steam (instant read) */
    [[-1.55,0.75,0.62],[-1.35,1.45,0.5],[-0.65,-0.55,0.44]].forEach(function(q){
      P(g,cy(q[2],q[2]*1.08,0.22,20),0xd9c9a8,q[0],0.24,q[1]);
      P(g,cy(q[2]*0.82,q[2]*0.82,0.08,20),WATER(0x7fe8dc),q[0],0.37,q[1]);
      steamPuffs(g,q[0],0.55,q[1],lod===0?5:3,lod,0.85);});
    /* Sabda Alam cue: slide tower + wave pool */
    if(lod<2){var st=G(g);st.position.set(2.0,0.14,1.35);
      P(st,bx(0.16,1.15,0.16),0x2f7fe0,0,0.57,0);
      P(st,bx(0.42,0.08,0.42),0xffc531,0,1.18,0);
      var sl=P(st,bx(0.2,0.05,1.05),0xff5a3c,0,0.72,0.42);sl.rotation.x=0.72;
      var wp=P(g,cy(0.62,0.66,0.1,22),WATER(0x2f9fd1),1.35,0.18,1.75);wp.scale.z=0.72;
      var br=P(g,tor(0.55,0.045,5,20,Math.PI),0xffffff,1.35,0.22,1.75);br.rotation.z=0;}
    [[-2.1,0.2],[2.25,-0.2],[-1.9,2.0],[0.9,2.05]].forEach(function(q,i){
      K.palm(g,q[0],q[1],0.72,lod,i%2?0.35:-0.2);});
    K.scatterTrees(g,lod===0?22:10,2.5,2.3,function(x,z){
      return Math.hypot(x-0.35,z-0.55)<1.85||Math.hypot(x+1.45,z+1.35)<1.6;},seed,lod,0.1,0.14);
    return{g:g,h:2.5,r:2.65};};
  /* Tasikmalaya: Masjid Agung gold conical roofs + 4 minarets, giant
     Payung Geulis umbrellas, Galunggung horseshoe + emerald lake NW */
  B.tasikmalaya=function(lod,seed){var g=G(),r=rng(seed||405);
    pad(g,2.65,2.45,0x9ad56b,seed);
    /* Galunggung backdrop NW: horseshoe crater open ESE, emerald lake */
    var gal=P(g,cy(0.85,1.6,1.75,lod===0?32:16),0x6a8a5e,-1.5,0.9,-1.4);
    var lake=P(g,cy(0.58,0.58,0.1,24),WATER(0x12b76a),-1.35,1.82,-1.25);lake.scale.z=0.82;
    P(g,co(0.22,0.34,12),0x8e8676,-1.35,1.95,-1.25); /* central scoria cone */
    if(lod<2)for(var ys=0;ys<6;ys++)P(g,bx(0.3,0.05,0.14),0xffc531,-0.75+ys*0.03,0.45+ys*0.24,-0.72+ys*0.02);
    /* Ten Thousand Hills hummocks toward city */
    for(var hm=0;hm<(lod===0?16:8);hm++)
      hill(g,0.32+r()*0.22,0.3+r()*0.25,0.3,hm%2?0x66b552:0x57b84a,10,seed+hm,-0.9+r()*1.5,-0.7+r()*1.1,0.2);
    /* alun-alun + Masjid Agung */
    P(g,bx(2.5,0.07,2.1),0xe9e4d8,0.75,0.15,0.45);
    P(g,bx(1.5,0.06,0.9),0x8fd46a,0.75,0.2,1.35);
    var ms=G(g);ms.position.set(0.75,0.18,-0.15);
    P(ms,bx(1.55,0.62,1.25),0xfff7ea,0,0.31,0);
    /* five gold conical roofs */
    [[0,0,0.62,0.72],[-0.52,-0.38,0.34,0.44],[0.52,-0.38,0.34,0.44],
     [-0.52,0.38,0.34,0.44],[0.52,0.38,0.34,0.44]].forEach(function(q){
      P(ms,co(q[2],q[3],lod===0?20:12),GOLD,q[0],0.62+q[3]/2,q[1]);
      P(ms,sp(0.05,8,6),GOLD,q[0],0.66+q[3],q[1]);});
    /* four minarets */
    [[-0.95,-0.72],[0.95,-0.72],[-0.95,0.72],[0.95,0.72]].forEach(function(q){
      P(ms,cy(0.09,0.13,1.75,lod===0?12:8),0xfff7ea,q[0],0.87,q[1]);
      P(ms,cy(0.16,0.16,0.09,12),0xd9a441,q[0],1.45,q[1]);
      P(ms,co(0.15,0.42,12),GOLD,q[0],1.95,q[1]);});
    if(lod<2)for(var ar=0;ar<5;ar++)P(ms,bx(0.16,0.34,0.03),0x2f4a55,-0.56+ar*0.28,0.3,0.64);
    /* giant Payung Geulis painted umbrellas */
    function payung(x,z,col,s){var p=G(g);p.position.set(x,0.16,z);p.scale.setScalar(s||1);
      P(p,cy(0.025,0.03,0.95,6),0x8a6a3a,0,0.47,0);
      P(p,co(0.62,0.3,lod===0?24:12),col,0,1.05,0);
      if(lod<2){for(var rib=0;rib<8;rib++){var a=rib/8*6.28;
          var rb=P(p,bx(0.58,0.025,0.045),0xffffff,Math.cos(a)*0.3,0.97,Math.sin(a)*0.3);rb.rotation.y=-a;}
        for(var fl=0;fl<6;fl++){var fa=fl/6*6.28;
          P(p,sp(0.07,7,5),0xfff2f6,Math.cos(fa)*0.38,1.08,Math.sin(fa)*0.38).scale.y=0.45;}}}
    payung(-0.75,1.55,0xff4d6d,1.05);payung(2.05,1.35,0x12b5a5,0.9);
    if(lod<2)payung(1.95,-1.25,0xffc531,0.8);
    /* paddy patchwork lowland */
    var padC=[0x9fd9f2,0x8fd14f,0xe6c84f,0x6fbf4a];
    for(var gx=0;gx<3;gx++)for(var gz=0;gz<2;gz++)
      P(g,bx(0.62,0.05,0.55),padC[(gx+gz*2)%4],-1.95+gx*0.68,0.17,1.15+gz*0.62);
    K.scatterTrees(g,lod===0?20:9,2.5,2.3,function(x,z){
      return Math.abs(x-0.75)<1.6&&Math.abs(z-0.45)<1.5||Math.hypot(x+1.5,z+1.4)<1.7;},seed,lod,0.05,0.14);
    return{g:g,h:2.6,r:2.65};};
  /* Green Canyon Cukang Taneuh: emerald slot cutaway, mossy limestone
     walls, soil-bridge arch, stalactites, wooden boat, rafters */
  B.greencanyon=function(lod,seed){var g=G(),r=rng(seed||407);
    pad(g,2.6,2.4,0x4f8f46,seed);
    /* two near-vertical mossy cliff walls, river slot between, open S */
    [-1,1].forEach(function(sd){
      var wall=hill(g,1.05,1.85,2.25,sd<0?0x7a8a6a:0x6a7d5e,lod===0?30:14,seed+sd,sd*1.35,-0.25,0.3);
      wall.position.y=0.1;
      hill(g,0.85,1.25,1.7,0x5aa64d,lod===0?24:12,seed+sd+3,sd*1.55,0.45,0.3).position.y=0.55;});
    /* emerald river below rim */
    var riv=P(g,bx(1.05,0.1,4.3),WATER(0x0fae8a),0,0.32,-0.1);
    P(g,bx(0.7,0.06,4.3),WATER(0x2fe0b8),0,0.39,-0.1);
    /* soil bridge arch spanning the top (Cukang Taneuh) */
    var arch=P(g,tor(1.05,0.3,7,lod===0?26:14,Math.PI),0x6a8a4e,0,1.85,-0.85);
    P(g,bx(2.5,0.22,0.75),0x7a9a52,0,1.98,-0.85);
    K.scatterTrees(g,lod===0?10:5,1.1,0.35,null,seed+8,lod,0,2.05);
    /* stalactites + cave mouths */
    if(lod<2){for(var st2=0;st2<(lod===0?14:7);st2++){
        var sd2=st2%2?1:-1;
        P(g,co(0.07,0.42+r()*0.3,7),0xb8a888,sd2*(0.55+r()*0.25),1.35+r()*0.5,-1.7+r()*3.1)
          .rotation.x=Math.PI;}
      [-1,1].forEach(function(sd3){
        var cave=P(g,cy(0.34,0.34,0.08,16),0x1a2418,sd3*0.62,0.72,0.85);
        cave.rotation.z=Math.PI/2;cave.scale.y=1;cave.scale.x=1.35;});
      /* waterfall threads */
      falls(g,-0.68,0.15,1.15,0.2,lod,0.06).position.y=0.35;
      falls(g,0.68,-1.45,0.95,0.16,lod,0.06).position.y=0.35;}
    /* wooden motorboat + body-rafters in emerald water */
    var bt=K.boat(g,0,0.95,1.35,0x8a5a34,lod,0.85);bt.position.y=0.38;
    if(lod<2)[[-0.22,-0.35],[0.2,-0.75],[-0.1,0.25]].forEach(function(q,i){
      P(g,sp(0.11,8,6),[0xff5a3c,0xffc531,0x2f7fe0][i],q[0],0.46,q[1]).scale.y=0.6;
      P(g,sp(0.06,7,5),0xc98a5a,q[0],0.58,q[1]);});
    /* jungle rim trees on cliff tops */
    K.scatterTrees(g,lod===0?30:14,2.45,2.25,function(x,z){
      return Math.abs(x)<1.05;},seed,lod,0.15,1.15);
    K.rocks(g,lod===0?16:7,0.55,2.0,0x8d9a7d,seed+4,lod,0.09,0.22,0.36);
    return{g:g,h:2.7,r:2.6};};
  /* Batu Karas: black-sand N-S crescent, sea E/NE, SE headland, long
     peeling right-hand wave wall + longboarders, warungs west */
  B.batukaras=function(lod,seed){var g=G(),r=rng(seed||409);
    pad(g,2.6,2.5,0x17b6c9,seed);
    /* sea east, black crescent beach running N-S */
    var sea=P(g,bx(2.7,0.09,4.9),WATER(0x12a8c9),1.25,0.16,0);
    var sand=P(g,cy(1.85,1.95,0.16,lod===0?36:18),0x2b2b33,-0.75,0.18,0);sand.scale.z=1.28;
    var land=P(g,cy(1.55,1.65,0.2,lod===0?36:18),0x7cc96a,-1.35,0.2,0);land.scale.z=1.3;
    /* SE headland */
    hill(g,0.95,0.85,1.05,0x4f8f46,lod===0?24:12,seed+1,0.55,1.95,0.18).position.y=0.12;
    /* long curling right-hand wave wall peeling along crescent */
    var wave=P(g,tor(1.55,0.34,8,lod===0?44:22,Math.PI*0.95),WATER(0x1fc4d6),0.15,0.42,0.1);
    wave.rotation.set(Math.PI/2,0,0.35);wave.scale.set(1,1.25,1);
    var foam=P(g,tor(1.62,0.11,6,lod===0?44:22,Math.PI*0.95),0xffffff,0.15,0.68,0.1);
    foam.rotation.set(Math.PI/2,0,0.35);foam.scale.set(1,1.25,1);
    if(lod<2){var foam2=P(g,tor(1.25,0.07,5,36,Math.PI*0.9),0xe9fbff,0.05,0.34,0.15);
      foam2.rotation.set(Math.PI/2,0,0.35);foam2.scale.set(1,1.25,1);}
    surfer(g,1.15,0.95,-0.7,0xffc531);surfer(g,1.45,-0.35,-0.5,0xff5a3c);
    if(lod<2)surfer(g,0.85,-1.25,-0.9,0x12b5a5);
    /* Cijulang river mouth NW */
    var rm=P(g,bx(1.9,0.07,0.42),WATER(0x2fc4b2),-0.55,0.24,-2.05);rm.rotation.y=0.45;
    /* surf warungs / homestays west of beach */
    [[-1.85,-1.15],[-2.0,-0.25],[-1.9,0.7],[-1.65,1.55]].forEach(function(q,i){
      K.house(g,q[0],q[1],0.52,0.44,0.36,0xfff3e0,[0xc2410c,0x0e7c8c,0xb84a2b,0x8a5a34][i],1.25,lod)
        .position.y=0.28;});
    [[-1.15,-1.75],[-1.3,1.95],[-2.15,1.15],[0.15,2.15]].forEach(function(q,i){
      var p=K.palm(g,q[0],q[1],0.78,lod,i%2?0.4:-0.25);p.position.y=0.24;});
    if(lod<2){K.boat(g,1.95,-1.65,0.8,0x2f7fe0,lod,0.8).position.y=0.2;
      K.umbrella(g,-0.35,-0.85,0xff4d6d);K.umbrella(g,-0.15,0.55,0xffc531);}
    return{g:g,h:1.7,r:2.6};};
  /* Pangandaran: narrow isthmus, twin beaches (W surf black sand, E calm
     fishing outriggers), Pananjung forest peninsula south, Pasir Putih */
  B.pangandaran=function(lod,seed){var g=G(),r=rng(seed||411);
    pad(g,2.6,2.6,0x17b6c9,seed);
    /* mainland north + narrow sandy isthmus running south */
    var main=P(g,cy(1.9,2.0,0.2,lod===0?36:18),0x8fd46a,0,0.18,-1.85);main.scale.z=0.72;
    P(g,bx(0.85,0.16,2.5),0x3a3a42,0,0.2,-0.15); /* black-sand isthmus */
    P(g,bx(0.5,0.2,2.5),0xe8d9b0,0,0.24,-0.15);
    /* west beach surf + east beach calm */
    var ww=P(g,tor(1.15,0.2,7,lod===0?36:18,Math.PI*0.8),WATER(0x1fc4d6),-0.75,0.34,-0.15);
    ww.rotation.set(Math.PI/2,0,1.15);ww.scale.set(1,1.35,1);
    var wf=P(g,tor(1.2,0.07,5,36,Math.PI*0.8),0xffffff,-0.75,0.5,-0.15);
    wf.rotation.set(Math.PI/2,0,1.15);wf.scale.set(1,1.35,1);
    surfer(g,-1.55,0.45,-0.4,0xffc531);
    if(lod<2)surfer(g,-1.75,-0.75,-0.6,0xff5a3c);
    /* east fishing outriggers */
    [[1.45,-0.85,0.5],[1.7,0.15,0.9],[1.35,0.95,0.3]].forEach(function(q,i){
      K.boat(g,q[0],q[1],q[2],[0xff5a3c,0x2f7fe0,0x12b76a][i],lod,0.82).position.y=0.18;});
    /* town strip on isthmus */
    [[-0.28,-1.05],[0.3,-0.55],[-0.3,-0.05],[0.28,0.45]].forEach(function(q,i){
      K.house(g,q[0],q[1],0.44,0.38,0.34,0xfff3e0,[0xc2410c,0x0e7c8c,0xb84a2b,0xff8a3c][i],i%2?0.2:-0.15,lod)
        .position.y=0.3;});
    /* Pananjung peninsula: forested headland jutting south */
    hill(g,1.45,1.05,1.55,0x2e7d46,lod===0?32:16,seed+1,0,1.85,0.18).position.y=0.1;
    hill(g,1.05,0.75,1.1,0x357f47,lod===0?24:12,seed+2,0.35,2.15,0.2).position.y=0.35;
    /* Pasir Putih white cove contrast */
    var pw=P(g,cy(0.62,0.68,0.12,22),0xffffff,-0.95,0.24,1.55);pw.scale.z=0.75;
    if(lod<2){deer(g,0.55,1.75,0.6,0.85).position.y=0.72;
      /* hero Rafflesia patma */
      var raf=G(g);raf.position.set(-0.45,0.78,2.25);
      for(var rp=0;rp<5;rp++){var ra=rp/5*6.28;
        P(raf,sp(0.17,9,6),0xb83a2a,Math.cos(ra)*0.2,0.05,Math.sin(ra)*0.2).scale.y=0.42;}
      P(raf,cy(0.15,0.18,0.1,14),0x7c2418,0,0.1,0);
      /* macaque dots in reserve trees */
      [[0.9,2.3],[-0.8,2.45]].forEach(function(q){
        P(g,sp(0.09,8,6),0x8a7a66,q[0],1.05,q[1]);});}
    K.scatterTrees(g,lod===0?34:16,1.35,1.45,function(x,z){return false;},seed,lod,0.05,0.62)
      && g.children.slice(-2).forEach(function(c){c.position.z+=1.9;});
    [[-1.9,-1.9],[1.9,-1.85],[-0.65,0.95]].forEach(function(q,i){
      var p=K.palm(g,q[0],q[1],0.75,lod,i%2?0.35:-0.2);p.position.y=0.24;});
    return{g:g,h:2.0,r:2.6};};
  /* Darajat Pass: terraced hot-spring pools + steam, Garut highlands */
  B.darajat=function(lod,seed){var g=G(),r=rng(seed||413);
    pad(g,2.55,2.35,0x7cc96a,seed);
    hill(g,2.2,0.85,1.9,0x57b84a,lod===0?28:14,seed+1,-0.5,-0.9,0.15);
    [[-0.9,0.35,0.85],[0.35,0.75,0.72],[1.25,0.05,0.58],[-0.25,-0.55,0.52]].forEach(function(q,i){
      P(g,cy(q[2],q[2]*1.1,0.3+i*0.08,22),0xd9c9a8,q[0],0.28+i*0.05,q[1]);
      P(g,cy(q[2]*0.82,q[2]*0.82,0.09,22),WATER(i%2?0x7fe8dc:0x2fc4b2),q[0],0.46+i*0.05,q[1]);
      steamPuffs(g,q[0],0.7+i*0.05,q[1],lod===0?5:3,lod,0.9);});
    if(lod<2){var st=G(g);st.position.set(1.75,0.14,1.15);
      P(st,bx(0.15,1.0,0.15),0xff8a3c,0,0.5,0);
      var sl=P(st,bx(0.2,0.05,0.95),0x2f7fe0,0,0.62,0.4);sl.rotation.x=0.7;
      K.house(g,-1.75,1.35,0.62,0.5,0.42,0xfff3e0,0xc2410c,0.4,lod).position.y=0.14;}
    K.scatterTrees(g,lod===0?26:12,2.4,2.2,function(x,z){
      return Math.hypot(x,z-0.3)<1.9;},seed,lod,0.35,0.14);
    return{g:g,h:2.1,r:2.55};};
  /* Citumang: green river gorge + cave, body-rafting near Pangandaran */
  B.citumang=function(lod,seed){var g=G(),r=rng(seed||415);
    pad(g,2.55,2.35,0x4f8f46,seed);
    [-1,1].forEach(function(sd){
      hill(g,1.0,1.35,2.1,sd<0?0x5aa64d:0x4f8f46,lod===0?26:12,seed+sd,sd*1.4,-0.2,0.25).position.y=0.08;});
    P(g,bx(1.0,0.1,4.2),WATER(0x12b58a),0,0.3,-0.1);
    P(g,bx(0.62,0.06,4.2),WATER(0x3fe0b0),0,0.37,-0.1);
    var cave=P(g,tor(0.62,0.28,7,lod===0?22:12,Math.PI),0x7a8a6a,0,0.75,-1.55);
    P(g,cy(0.5,0.5,0.08,18),0x1a2418,0,0.72,-1.58).rotation.x=Math.PI/2;
    if(lod<2){falls(g,0.62,0.65,0.85,0.18,lod,0.06).position.y=0.32;
      [[-0.2,-0.5],[0.22,0.05],[-0.12,0.65]].forEach(function(q,i){
        P(g,sp(0.11,8,6),[0xffc531,0xff5a3c,0x2f7fe0][i],q[0],0.44,q[1]).scale.y=0.6;
        P(g,sp(0.06,7,5),0xc98a5a,q[0],0.56,q[1]);});}
    K.scatterTrees(g,lod===0?28:13,2.4,2.2,function(x,z){
      return Math.abs(x)<1.0;},seed,lod,0.1,0.85);
    return{g:g,h:2.2,r:2.55};};
  /* Kampung Naga: traditional stilt village in a green valley, Tasik */
  B.kampungnaga=function(lod,seed){var g=G(),r=rng(seed||417);
    pad(g,2.55,2.35,0x8fd46a,seed);
    hill(g,1.6,0.95,2.1,0x57b84a,lod===0?26:12,seed+1,-1.55,-0.3,0.16);
    hill(g,1.5,0.85,2.0,0x66b552,lod===0?26:12,seed+2,1.65,0.25,0.16);
    /* river through valley floor */
    var rv=P(g,bx(0.55,0.07,4.3),WATER(0x2f9fd1),0.95,0.18,0);rv.rotation.y=0.12;
    /* rows of uniform thatch stilt houses facing same way */
    function naga(x,z){var b=G(g);b.position.set(x,0.14,z);b.rotation.y=0.35;
      [[-0.2,-0.15],[0.2,-0.15],[-0.2,0.15],[0.2,0.15]].forEach(function(q){
        P(b,cy(0.028,0.032,0.4,6),0x6b4a2a,q[0],0.12,q[1]);});
      P(b,bx(0.56,0.34,0.44),0xc9a86a,0,0.48,0);
      var rf=P(b,new THREE.ConeGeometry(0.54,0.42,4),0x5b4a2e,0,0.86,0,Math.PI/4);rf.scale.z=0.85;}
    [[-0.75,-1.25],[-0.05,-1.35],[-0.85,-0.45],[-0.12,-0.55],
     [-0.8,0.4],[-0.08,0.3],[-0.7,1.2],[0.02,1.1]].forEach(function(q){naga(q[0],q[1]);});
    if(lod<2){naga(0.45,-0.95);naga(0.4,0.75);}
    /* rice terraces on valley side */
    var padC=[0x9fd9f2,0x8fd14f,0xe6c84f];
    for(var tr=0;tr<3;tr++)P(g,bx(1.15-tr*0.18,0.07,0.62),padC[tr],1.55,0.24+tr*0.22,-1.35+tr*0.15);
    K.scatterTrees(g,lod===0?24:11,2.4,2.2,function(x,z){
      return Math.abs(x+0.35)<1.25&&Math.abs(z)<1.85;},seed,lod,0.2,0.14);
    return{g:g,h:1.9,r:2.55};};
  /* ---------- Cirebon-Kuningan-Majalengka heroes (research 2026-12-24):
     Java Sea NE coast, Cirebon city NE, Majalengka W, Kuningan SE,
     Gunung Ciremai lone symmetrical cone dead centre. ---------- */
  function crBrickWall(g,pts,h,lod){var dots=[];
    for(var i=0;i<pts.length-1;i++){var a=pts[i],b=pts[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);
      var m=P(g,bx(L,h,0.14),0xa84a38,(a[0]+b[0])/2,h/2+0.12,(a[1]+b[1])/2);m.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0]);
      var cap=P(g,bx(L+0.05,0.07,0.2),0x8a3a2c,(a[0]+b[0])/2,h+0.15,(a[1]+b[1])/2);cap.rotation.y=m.rotation.y;
      if(lod<2){var n=Math.max(2,Math.round(L/0.34));
        for(var k=0;k<n;k++){var t=(k+0.5)/n;
          dots.push(mtx(a[0]+(b[0]-a[0])*t,0.12+h*(k%2?0.68:0.36),a[1]+(b[1]-a[1])*t,-Math.atan2(b[1]-a[1],b[0]-a[0]),1));}}}
    if(dots.length)inst(g,comp(function(n){P(n,cy(0.055,0.055,0.03,10),0x2b5ea7,0,0,0,0,Math.PI/2,0);
      P(n,cy(0.032,0.032,0.035,8),0xffffff,0,0,0,0,Math.PI/2,0);}),dots);}
  function crMegaMendung(g,x,y,z,w,h,ry){var c=G(g);c.position.set(x,y,z);c.rotation.y=ry||0;
    P(c,bx(w,h,0.05),0x7a2e35,0,0,0);
    var blues=[0x9fc7e8,0x7fb3d9,0x5b93c4,0x3d74ab,0x2b5c8f,0x1d4e7e];
    var rows=5;for(var r2=0;r2<rows;r2++){var yy=h/2-(r2+0.5)*h/rows;
      for(var k=0;k<3;k++){var xx=-w/2+(k+0.5)*w/3+(r2%2?w/9:0);
        for(var b2=0;b2<3;b2++){var s=P(c,sp(0.16-b2*0.035,12,8),blues[Math.min(5,r2+b2)],xx-b2*0.03,yy,0.045+b2*0.012);
          s.scale.set(1.9,0.62,0.22);}
        var tip=P(c,co(0.07,0.24,8),blues[Math.min(5,r2+2)],xx+0.34,yy,0.05);tip.rotation.z=-Math.PI/2;tip.scale.z=0.3;}}
    return c;}
  function crFish(g,list,col){if(!list.length)return;inst(g,comp(function(n){
    var b=P(n,sp(0.14,10,7),col||0x2b3a42,0,0,0);b.scale.set(1.9,0.55,0.4);
    var t=P(n,co(0.11,0.2,6),col||0x2b3a42,-0.32,0,0);t.rotation.z=Math.PI/2;t.scale.z=0.25;}),list);}
  function crFall(g,x,y,z,w,h,lod){var f=G(g);f.position.set(x,y,z);
    var sheet=new THREE.Mesh(bx(w,h,0.05),new THREE.MeshStandardMaterial({color:0xeaf7ff,roughness:0.25,transparent:true,opacity:0.88}));
    sheet.position.y=-h/2;f.add(sheet);
    if(lod<2)for(var i=0;i<3;i++){var st=new THREE.Mesh(bx(w*0.18,h*0.96,0.06),
      new THREE.MeshStandardMaterial({color:0xffffff,roughness:0.2,transparent:true,opacity:0.75}));
      st.position.set((i-1)*w*0.3,-h/2,0.015);f.add(st);}
    for(var k=0;k<(lod===0?7:3);k++){var p=P(f,ic(0.13+k*0.02,lod===0?1:0),0xffffff,(k-3)*w*0.16,-h+0.05,0.12);p.scale.y=0.6;}
    return f;}
  function crHorse(g,x,z,s,ry){var h2=G(g);h2.position.set(x,0,z);h2.rotation.y=ry||0;h2.scale.setScalar(s||1);
    var W=0xf7f4ec;
    var body=P(h2,sp(0.52,16,11),W,0,1.05,0);body.scale.set(1.55,0.82,0.62);
    var chest=P(h2,sp(0.34,13,9),W,0.62,1.12,0);chest.scale.set(0.9,1.05,0.75);
    var neck=P(h2,cy(0.17,0.27,0.85,12),W,0.88,1.5,0);neck.rotation.z=-0.62;
    var head=P(h2,sp(0.26,13,9),W,1.28,1.86,0);head.scale.set(1.45,0.72,0.58);head.rotation.z=-0.35;
    var muzzle=P(h2,sp(0.15,10,7),0xe8e0d0,1.62,1.72,0);muzzle.scale.set(1.2,0.7,0.62);
    [-1,1].forEach(function(sd){var ear=P(h2,co(0.055,0.22,7),W,1.08,2.12,sd*0.11);ear.rotation.z=-0.25;
      P(h2,sp(0.035,7,5),0x2b2b2b,1.38,1.92,sd*0.15);});
    for(var mi=0;mi<6;mi++){var mane=P(h2,bx(0.1,0.34-mi*0.02,0.07),0x8a7a68,0.62+mi*0.11,1.78-mi*0.09,0);mane.rotation.z=-0.62;}
    var tail=P(h2,cy(0.05,0.11,0.85,8),0x8a7a68,-0.88,0.95,0);tail.rotation.z=0.5;
    [[0.55,0.2,0],[0.55,-0.2,0.12],[-0.58,0.2,-0.1],[-0.58,-0.2,0.18]].forEach(function(q){
      var up=P(h2,cy(0.09,0.07,0.62,9),W,q[0],0.62,q[1]);up.rotation.z=q[2];
      var lo=P(h2,cy(0.055,0.045,0.55,8),W,q[0]+Math.sin(q[2])*0.55,0.27,q[1]);lo.rotation.z=q[2]*0.4;
      P(h2,bx(0.16,0.07,0.11),0x5a4a3a,q[0]+Math.sin(q[2])*0.62+0.03,0.035,q[1]);});
    P(h2,bx(0.55,0.09,0.52),0xc2410c,-0.05,1.42,0);
    P(h2,bx(0.6,0.05,0.58),0xffc531,-0.05,1.36,0);
    return h2;}
  /* Keraton Kasepuhan: Siti Inggil red-brick wall, candi bentar split
     gate, five joglo mande pavilions, blue-white ceramic plates */
  B.keratonkasepuhan=function(lod,seed){var g=G(),r=rng(seed||501);
    pad(g,2.65,2.45,0xd9c9a8,seed);
    P(g,bx(4.3,0.14,3.7),0xe9dfc8,0,0.19,0);
    /* raised Siti Inggil terrace inside the brick wall */
    P(g,bx(3.5,0.3,2.7),0xc9a86a,0,0.4,-0.25);
    crBrickWall(g,[[-2.05,1.55],[-0.42,1.55]],0.78,lod);
    crBrickWall(g,[[0.42,1.55],[2.05,1.55],[2.05,-1.65],[-2.05,-1.65],[-2.05,1.55]],0.78,lod);
    var gp=K.gapura(g,0.95,0xa84a38,lod,true);gp.position.set(0,0.12,1.55);
    /* five mande pavilions, shingle joglo roofs */
    [[-1.35,-0.95,0.95],[0,-1.1,1.15],[1.35,-0.95,0.95],[-0.85,0.15,0.8],[0.85,0.15,0.8]].forEach(function(q,i){
      var j=K.joglo(g,q[2],q[2]*0.85,i%2?0x6b4423:0x7c2d12,0xf3e5cf,lod,true);
      j.position.set(q[0],0.55,q[1]);});
    /* whitewashed main building behind, Delft-tile dots */
    var main=G(g);main.position.set(0,0.26,-2.0);
    P(main,bx(2.6,0.85,0.7),0xf7f1e1,0,0.42,0);
    var rf=P(main,new THREE.ConeGeometry(2.0,0.75,4),0xb85c40,0,1.2,0,Math.PI/4);rf.scale.z=0.42;
    if(lod<2)for(var k=0;k<7;k++)P(main,cy(0.07,0.07,0.03,10),0x2b5ea7,-1.05+k*0.35,0.55,0.36,0,Math.PI/2,0);
    K.scatterTrees(g,lod===0?16:7,2.5,2.3,function(x,z){return Math.abs(x)<2.2&&Math.abs(z)<1.9;},seed,lod,0,0.12);
    if(lod<2){K.lamp(g,-0.75,1.95,0.85);K.lamp(g,0.75,1.95,0.85);}
    return{g:g,h:2.35,r:2.65};};
  /* Masjid Agung Sang Cipta Rasa: NO dome, 3-tier limasan roof,
     unplastered red brick, paduraksa gates */
  B.sangciptarasa=function(lod,seed){var g=G(),r=rng(seed||503);
    pad(g,2.55,2.35,0xbfe3a8,seed);
    P(g,bx(3.9,0.12,3.3),0xe9e4d8,0,0.18,0);
    crBrickWall(g,[[-1.9,1.55],[-0.35,1.55]],0.55,lod);
    crBrickWall(g,[[0.35,1.55],[1.9,1.55],[1.9,-1.55],[-1.9,-1.55],[-1.9,1.55]],0.55,lod);
    var gp=K.gapura(g,0.72,0xa84a38,lod,false);gp.position.set(0,0.12,1.55);
    var m=G(g);m.position.set(0,0.24,-0.35);
    P(m,bx(2.5,0.95,2.3),0xa84a38,0,0.48,0);
    if(lod<2){for(var s2=0;s2<4;s2++)for(var k=0;k<4;k++){var a=s2*Math.PI/2,t=(k/3-0.5)*1.7;
      var win=P(m,bx(0.3,0.52,0.03),0x3a2418,Math.cos(a)*1.26-Math.sin(a)*t,0.5,Math.sin(a)*1.16+Math.cos(a)*t);
      win.rotation.y=-a+Math.PI/2;}}
    /* tumpang tiga: three shrinking limasan tiers, red tile */
    var yy=0.95,ww=3.1;
    for(var tier=0;tier<3;tier++){var hh=ww*0.34;
      var roof=P(m,new THREE.ConeGeometry(ww*0.74,hh,4),tier%2?0xa84a38:0xb85c40,0,yy+hh/2,0,Math.PI/4);
      roof.scale.z=0.88;
      P(m,bx(ww*0.98,0.06,ww*0.86),0x8a3a2c,0,yy+0.03,0);
      yy+=hh*0.72;ww*=0.66;
      if(tier<2){P(m,bx(ww*0.72,0.3,ww*0.64),0xa84a38,0,yy+0.1,0);yy+=0.22;}}
    P(m,cy(0.035,0.06,0.4,8),GOLD,0,yy+0.18,0);P(m,sp(0.075,9,7),GOLD,0,yy+0.42,0);
    /* bedug drum pavilion + kamboja */
    if(lod<2){var bd=G(g);bd.position.set(1.55,0.24,0.9);
      [[-0.25,-0.2],[0.25,-0.2],[-0.25,0.2],[0.25,0.2]].forEach(function(q){P(bd,cy(0.03,0.03,0.55,6),0x6b4423,q[0],0.27,q[1]);});
      var dr=P(bd,cy(0.19,0.19,0.55,12),0x8a5a34,0,0.42,0,0,0,Math.PI/2);
      P(bd,cy(0.19,0.19,0.03,12),0xf3e5cf,0.29,0.42,0,0,0,Math.PI/2);
      var br=P(bd,new THREE.ConeGeometry(0.55,0.35,4),0x7c2d12,0,0.85,0,Math.PI/4);br.scale.z=0.8;}
    K.scatterTrees(g,lod===0?18:8,2.45,2.25,function(x,z){return Math.abs(x)<2.0&&Math.abs(z)<1.7;},seed,lod,0,0.12);
    return{g:g,h:3.15,r:2.55};};
  /* Gua Sunyaragi: coral-rock cave mounds, cloud motifs, dark mouths,
     stepped towers, blue pool, elephant statue */
  B.sunyaragi=function(lod,seed){var g=G(),r=rng(seed||505);
    pad(g,2.6,2.4,0x9ad56b,seed);
    var gp=K.gapura(g,0.85,0xb84a2b,lod,true);gp.position.set(-1.7,0.1,1.75);gp.rotation.y=0.5;
    /* lumpy sculpted-rock mound complex */
    var mounds=[[-0.7,-0.5,1.55,1.5],[0.75,-0.85,1.3,1.25],[0.15,0.35,1.15,1.05],[-1.45,0.45,0.95,0.85],[1.45,0.25,0.9,0.8]];
    mounds.forEach(function(q,i){
      hill(g,q[2],q[3],q[2]*0.85,i%2?0x9a7a5e:0x8a6a52,lod===0?30:16,seed+i*3,q[0],q[1],0.34);
      /* coral lumps on the surface */
      var lumps=[],ln=lod===0?46:20;
      for(var k=0;k<ln;k++){var a=r()*6.28,d=Math.sqrt(r())*0.92;
        lumps.push(mtx(q[0]+Math.cos(a)*q[2]*d,0.15+q[3]*(1-d*d)*0.92,q[1]+Math.sin(a)*q[2]*0.85*d,r()*3,0.5+r()*0.8,r(),r(),0.7));}
      inst(g,comp(function(n){P(n,ic(0.16,1),0xa8876a,0,0.05,0);}),lumps,
        [0xffffff,0xf0e0cc,0xdcc4a8,0xcbb490]);});
    /* dark cave mouths */
    [[-0.7,0.62,0.62,0],[0.75,0.5,0.28,0.3],[0.15,0.48,1.18,0],[-1.45,0.42,1.12,-0.4]].forEach(function(q){
      var mouth=P(g,sp(0.34,12,9),0x241a12,q[0],q[1],q[2]);mouth.scale.set(0.85,1.15,0.4);mouth.rotation.y=q[3];
      var lip=P(g,tor(0.34,0.07,6,lod===0?18:10),0xb59a78,q[0],q[1],q[2]+0.05);lip.scale.y=1.2;});
    /* stepped coral towers */
    [[-1.15,-1.35],[1.3,-1.5]].forEach(function(q){
      for(var t2=0;t2<4;t2++)P(g,cy(0.34-t2*0.07,0.4-t2*0.07,0.3,lod===0?14:8),t2%2?0x9a7a5e:0x8a6a52,q[0],0.28+t2*0.3,q[1]);
      P(g,co(0.16,0.4,9),0xa8876a,q[0],1.68,q[1]);});
    /* blue pool + little waterfall */
    K.water(g,1.25,0.8,0x1d9fd1,0.16,seed+9,lod).position.set(0.55,0.16,1.55);
    crFall(g,-0.15,0.95,1.15,0.4,0.8,lod);
    /* elephant statue */
    if(lod<2){var el=G(g);el.position.set(1.75,0.12,1.35);el.rotation.y=-0.7;
      var eb=P(el,sp(0.34,13,9),0x9aa0a6,0,0.52,0);eb.scale.set(1.35,0.95,0.8);
      P(el,sp(0.24,11,8),0x9aa0a6,0.48,0.62,0);
      var trunk=P(el,cy(0.045,0.07,0.55,8),0x9aa0a6,0.72,0.38,0);trunk.rotation.z=0.35;
      [-1,1].forEach(function(sd){var ear=P(el,sp(0.17,9,7),0x8a9096,0.36,0.66,sd*0.22);ear.scale.set(0.7,1,0.3);});
      [[0.3,0.16],[0.3,-0.16],[-0.3,0.16],[-0.3,-0.16]].forEach(function(q){P(el,cy(0.075,0.085,0.42,8),0x9aa0a6,q[0],0.21,q[1]);});
      P(el,bx(0.4,0.08,0.42),0xc2410c,-0.02,0.86,0);}
    K.scatterTrees(g,lod===0?20:9,2.5,2.3,function(x,z){return Math.hypot(x,z)<1.95;},seed,lod,0,0.12);
    return{g:g,h:2.15,r:2.6};};
  /* Astana Sunan Gunung Jati: nine shrinking split gates climbing a
     green hill, red-brick ceramic-plate walls */
  B.gunungjati=function(lod,seed){var g=G(),r=rng(seed||507);
    pad(g,2.6,2.45,0x8fd46a,seed);
    hill(g,2.35,1.55,2.15,0x57b84a,lod===0?32:16,seed+1,0,-0.55,0.14);
    /* ascending stair of nine gates, front to summit */
    for(var i=0;i<9;i++){var t=i/8,z=1.85-t*2.9,y=0.14+t*1.42,w=0.95-t*0.45;
      var gp=K.gapura(g,w,i%2?0xb84a2b:0xa84a38,lod,true);
      gp.position.set(0,y,z);gp.scale.setScalar(1-t*0.25);
      P(g,bx(w*1.7,0.09,0.42),0xe9dfc8,0,y+0.02,z+0.24);
      if(lod<2&&i%2===0){crBrickWall(g,[[-w*0.95,z],[ -w*1.7,z+0.1]],0.34,lod);
        crBrickWall(g,[[w*0.95,z],[w*1.7,z+0.1]],0.34,lod);}}
    /* summit cungkup */
    var cg=G(g);cg.position.set(0,1.62,-1.35);
    P(cg,bx(1.05,0.14,1.05),0xffffff,0,0.07,0);
    P(cg,bx(0.62,0.42,0.62),0xfdfaf2,0,0.35,0);
    K.tajug(cg,1.15,lod===2?2:3,0x0a6b3c,0.56,lod);
    if(lod<2){porcelain(g,-1.25,0.55,1.55,lod===0?5:3,lod);
      porcelain(g,1.25,0.55,1.55,lod===0?5:3,lod);
      porcelain(g,-0.95,1.05,0.55,3,lod);porcelain(g,0.95,1.05,0.55,3,lod);}
    K.scatterTrees(g,lod===0?30:13,2.5,2.3,function(x,z){return Math.abs(x)<0.85&&z>-1.9;},seed,lod,0,0.3);
    return{g:g,h:3.3,r:2.6};};
  /* Kampung Batik Trusmi: giant Mega Mendung cloth on drying rack,
     workshop houses, dye vats */
  B.trusmi=function(lod,seed){var g=G(),r=rng(seed||509);
    pad(g,2.6,2.4,0xe9dfc8,seed);
    P(g,bx(4.2,0.1,3.4),0xd9c9a8,0,0.16,0);
    /* drying rack with the giant cloth */
    [-1.35,1.35].forEach(function(x){P(g,cy(0.045,0.055,2.5,7),0x8a5a34,x,1.35,0.55);});
    var bar=P(g,cy(0.035,0.035,3.0,7),0x8a5a34,0,2.58,0.55,0,0,Math.PI/2);
    crMegaMendung(g,0,1.62,0.58,2.65,1.85,0);
    /* second smaller cloth behind */
    if(lod<2){[-0.95,0.95].forEach(function(x){P(g,cy(0.04,0.05,1.9,7),0x8a5a34,x-0.4,1.05,-0.75);});
      crMegaMendung(g,-0.4,1.18,-0.72,1.85,1.3,0.15);}
    /* workshop house row */
    [[-1.7,-1.65,0xfff3e0],[0.1,-1.8,0xffe0b2],[1.8,-1.6,0xf3e5cf]].forEach(function(q,i){
      K.house(g,q[0],q[1],1.15,0.95,0.72,q[2],0xb85c40,(i-1)*0.12,lod);});
    /* dye vats blue/maroon + cloth bolts */
    [[-1.75,1.55,0x1d4e7e],[-1.15,1.75,0x7a2e35],[1.7,1.6,0x2b5c8f],[1.15,1.8,0x3d74ab]].forEach(function(q){
      P(g,cy(0.27,0.23,0.42,lod===0?16:10),0x6b4a2a,q[0],0.42,q[1]);
      P(g,cy(0.24,0.24,0.05,14),q[2],q[0],0.64,q[1]);});
    if(lod<2)for(var k=0;k<5;k++){var bolt=P(g,cy(0.09,0.09,0.85,9),
      [0x1d4e7e,0x7a2e35,0x3d74ab,0x9fc7e8,0xb85c40][k],-0.55+k*0.27,0.32,1.85);bolt.rotation.z=0.5;}
    K.scatterTrees(g,lod===0?12:5,2.5,2.3,function(x,z){return Math.abs(x)<2.1&&Math.abs(z)<2.0;},seed,lod,0,0.12);
    return{g:g,h:2.75,r:2.6};};
  /* Pantai Kejawanan + fishing port: breakwater, colourful hulls with
     masts, mangrove jetty into teal Java Sea */
  B.kejawanan=function(lod,seed){var g=G(),r=rng(seed||511);
    pad(g,2.65,2.45,0xf6dc9f,seed);
    seaPatch(g,2.6,1.9,0x17b6c9,lod,seed+2).position.set(0.35,0.1,0.85);
    /* curved breakwater */
    for(var i=0;i<9;i++){var a=-0.4+i*0.32;
      P(g,ic(0.24,lod===0?1:0),0x8d8378,Math.sin(a)*2.15,0.24,0.55+Math.cos(a)*1.55);}
    /* fishing boats rows */
    var hullC=[0xff5a3c,0x0e7c8c,0xf59e0b,0x2b5ea7,0x12b76a,0xdb2777];
    [[-1.35,0.75,0.4],[-0.55,1.25,-0.3],[0.35,0.8,0.25],[1.15,1.35,-0.45],[1.8,0.7,0.35],[-1.7,1.6,-0.2]].forEach(function(q,i){
      var b=K.boat(g,q[0],q[1],q[2],hullC[i%6],lod,0.95);b.position.y=0.14;
      P(g,cy(0.02,0.025,1.05,6),0x8a5a34,q[0],0.75,q[1]);});
    /* mangrove clumps + wooden jetty */
    [[-2.0,-0.5],[-1.55,-0.95],[2.05,-0.35],[1.65,-0.9]].forEach(function(q){
      for(var k=0;k<(lod===0?5:3);k++){var t=G(g);t.position.set(q[0]+(r()-0.5)*0.5,0.1,q[1]+(r()-0.5)*0.4);
        P(t,cy(0.03,0.05,0.5,6),0x6b4a2a,0,0.25,0);
        P(t,ic(0.34,lod===0?1:0),0x1f7a4d,0,0.72,0);}});
    var jet=G(g);jet.position.set(0.2,0.12,-0.15);jet.rotation.y=0.25;
    P(jet,bx(0.55,0.07,2.1),0xa8794a,0,0.32,0.75);
    for(var j2=0;j2<5;j2++){P(jet,cy(0.035,0.035,0.4,6),0x8a5a34,-0.22,0.15,-0.1+j2*0.45);
      P(jet,cy(0.035,0.035,0.4,6),0x8a5a34,0.22,0.15,-0.1+j2*0.45);}
    /* port shed + lighthouse-ish beacon */
    K.house(g,-1.55,-1.55,1.25,0.95,0.7,0xfff3e0,0x0e7c8c,0.2,lod);
    P(g,cy(0.13,0.18,1.5,lod===0?14:9),0xffffff,2.05,0.85,-1.45);
    P(g,cy(0.145,0.145,0.3,12),0xff5a3c,2.05,1.15,-1.45);
    P(g,sp(0.11,9,7),0xffc531,2.05,1.72,-1.45);
    K.palm(g,-0.6,-1.8,0.85,lod);K.palm(g,0.9,-1.85,0.75,lod);
    return{g:g,h:1.95,r:2.65};};
  /* Setu Patok: reservoir with hill-island emerging mid-lake */
  B.setupatok=function(lod,seed){var g=G(),r=rng(seed||513);
    pad(g,2.6,2.4,0x8fd46a,seed);
    K.water(g,2.15,1.8,0x1d9fd1,0.17,seed+3,lod);
    hill(g,0.95,0.72,0.85,0x57b84a,lod===0?26:14,seed+5,0.25,-0.2,0.2);
    K.scatterTrees(g,lod===0?14:6,0.85,0.75,function(x,z){return Math.hypot(x-0.25,z+0.2)>0.8;},seed,lod,0,0.42);
    [[-1.35,0.9,0.5],[1.45,0.75,-0.6],[-0.7,-1.25,1.2]].forEach(function(q,i){
      var b=K.boat(g,q[0],q[1],q[2],[0xff5a3c,0xf59e0b,0x0e7c8c][i],lod,0.8);b.position.y=0.2;});
    /* dam edge + gazebo shore */
    P(g,bx(3.6,0.22,0.4),0x9aa0a6,0,0.24,2.0);
    if(lod<2){var gz=G(g);gz.position.set(-1.85,0.12,1.55);
      [[-0.28,-0.28],[0.28,-0.28],[-0.28,0.28],[0.28,0.28]].forEach(function(q){P(gz,cy(0.03,0.03,0.6,6),0x8a5a34,q[0],0.3,q[1]);});
      var gr=P(gz,new THREE.ConeGeometry(0.62,0.42,4),0xb85c40,0,0.85,0,Math.PI/4);gr.scale.z=0.9;}
    K.scatterTrees(g,lod===0?22:10,2.5,2.3,function(x,z){return Math.hypot(x/2.15,z/1.8)<1.08;},seed+7,lod,0,0.12);
    return{g:g,h:1.35,r:2.6};};
  /* Gunung Ciremai: lone symmetrical green cone, E-W elongated crater,
     grey-brown rim sulphur streaks, pine belt, farmland skirt.
     Tallest model on the board; no snow, no sharp peak. */
  B.ciremai=function(lod,seed){var g=G(),r=rng(seed||515);
    pad(g,2.7,2.55,0x7cc96a,seed);
    /* farmland patchwork skirt */
    var padC=[0xa8c256,0xd9c25a,0x8fd14f,0x6fbf4a];
    for(var k=0;k<(lod===0?26:12);k++){var a=k/26*6.28,d=2.05+(k%3)*0.22;
      var f=P(g,bx(0.62,0.06,0.5),padC[k%4],Math.cos(a)*d,0.16,Math.sin(a)*d*0.94);f.rotation.y=-a;}
    /* broad even cone, layered greens */
    var cone=P(g,cy(0.52,2.35,3.1,lod===0?56:28),0x3f8f46,0,1.68,0);
    var mid=P(g,cy(0.95,1.85,1.9,lod===0?48:24),0x2f6b3a,0,1.55,0);
    var top=P(g,cy(0.5,1.05,1.35,lod===0?44:22),0x357f47,0,2.62,0);
    /* erosion gullies: dark ribs down the cone */
    var ribs=[],rn=lod===0?42:18;
    for(var i=0;i<rn;i++){var a2=i/rn*6.28;
      ribs.push(mtx(Math.cos(a2)*1.45,1.55,Math.sin(a2)*1.45,-a2,1,0,0.62));}
    inst(g,comp(function(n){P(n,bx(0.09,2.5,0.06),0x2a5c33,0,0,0);}),ribs);
    /* pine belt + canopy masses */
    var pines=[],pn=lod===0?150:60;
    for(var p2=0;p2<pn;p2++){var a3=r()*6.28,hh=0.35+r()*2.1,rad=2.35-(hh/3.1)*1.83;
      pines.push(mtx(Math.cos(a3)*rad,hh,Math.sin(a3)*rad,r()*3,0.55+r()*0.6));}
    inst(g,comp(function(n){P(n,co(0.16,0.5,7),0x1f6b3a,0,0.25,0);
      P(n,co(0.11,0.38,7),0x2f8f4e,0,0.52,0);}),pines,[0xffffff,0xd8f0c8,0xb8e0a8]);
    /* crater bowl E-W elongated, sulphur streaks */
    var rim=P(g,tor(0.52,0.14,8,lod===0?36:18),0x8a7a68,0,3.26,0);
    rim.rotation.x=Math.PI/2;rim.scale.set(1.35,0.85,1);
    var bowl=P(g,cy(0.5,0.34,0.22,lod===0?32:16),0x6b5a48,0,3.2,0);bowl.scale.x=1.35;
    P(g,cy(0.3,0.3,0.06,20),0xd9b84a,-0.18,3.3,0.05).scale.x=1.4;
    P(g,cy(0.18,0.18,0.06,16),0xb85c40,0.28,3.3,-0.08);
    if(lod<2)steamPuffs(g,0,3.55,0,lod===0?5:3,lod,0.85);
    /* trail switchbacks + base village */
    if(lod<2){for(var sw=0;sw<6;sw++){var seg=P(g,bx(0.8-sw*0.07,0.04,0.13),0xe8dcc0,
      (sw%2?0.42:-0.42)+0.35,0.55+sw*0.42,1.95-sw*0.3);seg.rotation.y=(sw%2?-0.55:0.55);}
      [[-1.9,1.55],[1.95,1.35],[-2.05,-0.9]].forEach(function(q,i){
        K.house(g,q[0],q[1],0.62,0.52,0.4,0xfff3e0,0xb85c40,i*0.7,lod);});}
    return{g:g,h:3.95,r:2.7};};
  /* Telaga Biru Cicerem: electric turquoise disc, orange fish under
     clear water, overhanging shade trees, swing + jetty */
  B.cicerem=function(lod,seed){var g=G(),r=rng(seed||517);
    pad(g,2.55,2.35,0x8fd46a,seed);
    P(g,cy(1.95,2.05,0.12,lod===0?40:22),0xf2e3b4,0,0.17,0).scale.z=0.86;
    var w=P(g,cy(1.78,1.82,0.1,lod===0?44:24),WATER(0x19b8c4),0,0.24,0);w.scale.z=0.86;
    var fish=[];for(var i=0;i<(lod===0?26:12);i++){var a=r()*6.28,d=Math.sqrt(r())*1.35;
      fish.push(mtx(Math.cos(a)*d,0.31,Math.sin(a)*d*0.86,r()*6.28,0.55+r()*0.5));}
    crFish(g,fish,0xff8a3c);
    /* jetty + swing over water */
    P(g,bx(0.42,0.07,1.5),0xa8794a,0.9,0.34,1.15).rotation.y=0.35;
    if(lod<2){var sw=G(g);sw.position.set(-1.15,0.2,0.95);sw.rotation.y=0.8;
      [-0.42,0.42].forEach(function(x){var leg=P(sw,cy(0.035,0.04,1.35,6),0x8a5a34,x,0.67,0);leg.rotation.z=x>0?-0.18:0.18;});
      P(sw,cy(0.03,0.03,1.0,6),0x8a5a34,0,1.36,0,0,0,Math.PI/2);
      [-0.16,0.16].forEach(function(x){P(sw,cy(0.012,0.012,0.72,5),0x6b4a2a,x,1.0,0);});
      P(sw,bx(0.46,0.05,0.24),0xc2410c,0,0.62,0);}
    /* big overhanging trees */
    [[-1.8,-1.15,1.25],[1.85,-1.0,1.1],[-0.4,-1.85,1.35],[2.0,0.75,0.95]].forEach(function(q){
      var t=G(g);t.position.set(q[0],0.12,q[1]);t.scale.setScalar(q[2]);
      P(t,cy(0.07,0.11,0.95,7),0x8a5a35,0,0.47,0);
      P(t,ic(0.62,lod===0?1:0),0x2f9e4f,0,1.25,0);
      P(t,ic(0.44,lod===0?1:0),0x3fae57,0.42,1.05,0.15);
      P(t,ic(0.4,lod===0?1:0),0x48a956,-0.4,1.1,-0.12);});
    K.scatterTrees(g,lod===0?18:8,2.45,2.25,function(x,z){return Math.hypot(x/1.95,z/1.7)<1.12;},seed,lod,0,0.12);
    return{g:g,h:1.85,r:2.55};};
  /* Talaga Remis: darker greener forest lake, dense canopy, rowing boat */
  B.talagaremis=function(lod,seed){var g=G(),r=rng(seed||519);
    pad(g,2.6,2.4,0x4f9e4a,seed);
    hill(g,2.45,0.75,2.25,0x3f8f46,lod===0?28:14,seed+1,0,-0.4,0.18);
    K.water(g,1.85,1.45,0x14665a,0.34,seed+3,lod).position.set(0,0.34,0.45);
    var b=K.boat(g,-0.55,0.75,0.7,0x8a5a34,lod,0.9);b.position.y=0.38;
    var b2=K.boat(g,0.95,0.15,-0.5,0xc2410c,lod,0.8);b2.position.y=0.38;
    /* dense canopy ring, trees leaning over water */
    var ring=[];for(var i=0;i<(lod===0?44:20);i++){var a=i/44*6.28+r()*0.14;
      ring.push([Math.cos(a)*(2.05+r()*0.3),Math.sin(a)*1.8+0.35,0.85+r()*0.55,i%5===0?1:0,0.3]);}
    K.trees(g,ring,lod);
    if(lod<2){var gz=G(g);gz.position.set(1.8,0.3,1.6);
      [[-0.26,-0.26],[0.26,-0.26],[-0.26,0.26],[0.26,0.26]].forEach(function(q){P(gz,cy(0.03,0.03,0.58,6),0x8a5a34,q[0],0.29,q[1]);});
      var gr=P(gz,new THREE.ConeGeometry(0.58,0.4,4),0x6b4423,0,0.82,0,Math.PI/4);gr.scale.z=0.9;}
    return{g:g,h:1.9,r:2.6};};
  /* Gedung Perundingan Linggarjati: white colonial villa, red hip roof,
     terrace, lawn, flagpole, Ciremai garden backdrop */
  B.linggarjati=function(lod,seed){var g=G(),r=rng(seed||521);
    pad(g,2.6,2.4,0x8fd46a,seed);
    hill(g,2.3,1.15,1.5,0x4f8f46,lod===0?26:13,seed+1,0,-1.75,0.16);
    P(g,bx(3.4,0.09,2.2),0x7cc96a,0,0.17,0.75);
    var v=G(g);v.position.set(0,0.2,-0.55);
    P(v,bx(3.0,0.16,1.9),0xd9d2c3,0,0.08,0);
    P(v,bx(2.7,0.95,1.55),0xf5f1e6,0,0.63,0);
    /* terrace columns front */
    for(var k=0;k<6;k++)P(v,cy(0.045,0.05,0.95,7),0xffffff,-1.25+k*0.5,0.63,0.92);
    P(v,bx(2.95,0.09,0.5),0xe9e4d8,0,1.14,0.82);
    if(lod<2)for(var w2=0;w2<5;w2++){P(v,bx(0.34,0.58,0.03),0x2f4a3a,-1.0+w2*0.5,0.62,0.79);
      P(v,bx(0.38,0.05,0.04),0xffffff,-1.0+w2*0.5,0.94,0.79);}
    var roof=P(v,new THREE.ConeGeometry(2.15,0.95,4),0xb85c40,0,1.62,0,Math.PI/4);roof.scale.z=0.62;
    var roof2=P(v,new THREE.ConeGeometry(1.15,0.6,4),0xa84a38,0,2.12,0,Math.PI/4);roof2.scale.z=0.62;
    /* garden: flagpole, round flower beds, path */
    K.flag(g,1.55,1.35,1.9);
    P(g,bx(0.55,0.05,1.9),0xe9dfc8,0,0.23,1.25);
    [[-1.35,1.15],[1.35,0.55],[-1.5,0.25]].forEach(function(q,i){
      P(g,cy(0.42,0.46,0.12,18),[0xff8ab0,0xffc531,0xff5a3c][i],q[0],0.26,q[1]);
      P(g,cy(0.3,0.34,0.16,16),0x3fae57,q[0],0.3,q[1]);});
    K.scatterTrees(g,lod===0?22:10,2.5,2.3,function(x,z){return Math.abs(x)<1.85&&z>-1.7&&z<1.9;},seed,lod,0.25,0.12);
    return{g:g,h:2.65,r:2.6};};
  /* Cibulan: stone rectangular spring pools, dark ikan dewa, seven
     spring basins, banyan shade */
  B.cibulan=function(lod,seed){var g=G(),r=rng(seed||523);
    pad(g,2.6,2.4,0x9ad56b,seed);
    /* two rectangular pools */
    [[-0.15,-0.75,3.3,1.35],[0.1,0.85,3.7,1.25]].forEach(function(q,pi){
      P(g,bx(q[2]+0.3,0.3,q[3]+0.3),0x8d8378,q[0],0.27,q[1]);
      P(g,bx(q[2],0.1,q[3]),WATER(0x1fb8c9),q[0],0.44,q[1]);
      var fish=[];for(var i=0;i<(lod===0?16:8);i++)
        fish.push(mtx(q[0]+(r()-0.5)*(q[2]-0.6),0.5,q[1]+(r()-0.5)*(q[3]-0.5),r()*6.28,0.8+r()*0.5));
      crFish(g,fish,0x22303a);});
    /* seven sacred spring basins in a row */
    for(var s2=0;s2<7;s2++){var x=-1.65+s2*0.55;
      P(g,cy(0.2,0.24,0.3,lod===0?14:9),0x8d8378,x,0.27,1.95);
      P(g,cy(0.16,0.16,0.05,12),WATER(0x19b8c4),x,0.44,1.95);}
    /* banyan with hanging roots */
    [[-1.95,-1.5,1.3],[2.0,-1.35,1.1]].forEach(function(q){
      var t=G(g);t.position.set(q[0],0.12,q[1]);t.scale.setScalar(q[2]);
      P(t,cy(0.11,0.17,1.05,8),0x7a5a3a,0,0.52,0);
      P(t,ic(0.72,lod===0?1:0),0x2f9e4f,0,1.45,0);
      P(t,ic(0.5,lod===0?1:0),0x3fae57,0.5,1.22,0.15);
      if(lod<2)for(var k=0;k<6;k++){var a=k/6*6.28;
        P(t,cy(0.012,0.016,0.85,5),0x8a6a4a,Math.cos(a)*0.55,0.72,Math.sin(a)*0.55);}});
    /* petilasan stones */
    K.rocks(g,lod===0?10:5,0.5,0.4,0x6f665b,seed+4,lod,0.14,0.3,0.16);
    return{g:g,h:2.15,r:2.6};};
  /* Curug Putri Palutungan: white fall over dark lava rock, tall
     straight pines, camping tents (height reports differ, form only) */
  B.curugputri=function(lod,seed){var g=G(),r=rng(seed||525);
    pad(g,2.6,2.4,0x6fbf6a,seed);
    hill(g,2.35,1.5,1.7,0x3f7a46,lod===0?28:14,seed+1,0,-1.35,0.2);
    /* dark lava cliff face */
    var cliff=P(g,bx(1.7,2.0,0.8),0x4a423c,0,1.1,-0.95);cliff.rotation.x=0.1;
    K.rocks(g,lod===0?26:12,1.15,0.5,0x5a5048,seed+3,lod,0.16,0.42,0.75);
    crFall(g,0,2.05,-0.48,0.72,1.75,lod);
    K.water(g,1.35,0.95,0x2bb8d6,0.2,seed+5,lod).position.set(0,0.2,0.55);
    /* tall straight pines */
    var pines=[];for(var i=0;i<(lod===0?40:18);i++){var x=(r()-0.5)*4.7,z=-2.1+r()*3.6;
      if(Math.abs(x)<1.25&&z>-1.6&&z<1.3)continue;
      pines.push([x,z,1.25+r()*0.7,1,0.12]);}
    K.trees(g,pines,lod);
    /* camping tents */
    [[-1.75,1.55,0xff8a3c],[-1.1,1.85,0x2f7fe0],[1.7,1.6,0xffc531],[1.15,1.9,0x12b76a]].forEach(function(q){
      var t=P(g,new THREE.ConeGeometry(0.34,0.46,4),q[2],q[0],0.35,q[1],Math.PI/4);t.scale.z=0.85;});
    return{g:g,h:2.5,r:2.6};};
  /* Taman Kota Kuningan: WHITE horse statue on stone plinth, red 0
     monument, rainbow bridge, Masjid Syiarul Islam behind */
  B.tamkotkuda=function(lod,seed){var g=G(),r=rng(seed||527);
    pad(g,2.65,2.45,0xbfe3a8,seed);
    P(g,bx(4.4,0.1,3.6),0xe9e4d8,0,0.17,0.25);
    /* mosque behind */
    var mq=G(g);mq.position.set(-1.35,0.2,-1.45);mosqueDome(mq,0.72,0x0e7c8c,lod);
    /* stone fort-like plinth + white horse */
    var pl=G(g);pl.position.set(0.55,0.2,0.15);
    P(pl,bx(2.0,0.55,1.25),0x8d8378,0,0.27,0);
    P(pl,bx(2.15,0.14,1.4),0x6f665b,0,0.6,0);
    for(var k=0;k<6;k++)P(pl,bx(0.24,0.22,0.16),0x9a9186,-0.9+k*0.36,0.72,0.62);
    crHorse(pl,-0.15,0,0.92,0.35).position.y=0.67;
    /* big red 0 kilometre monument */
    var zero=P(g,tor(0.42,0.13,10,lod===0?30:16),0xd92b2b,1.95,0.95,1.35);
    P(g,bx(0.55,0.35,0.4),0x8d8378,1.95,0.35,1.35);
    /* rainbow pedestrian bridge */
    if(lod<2){var cols=[0xff5a3c,0xff9a3c,0xffc531,0x12b76a,0x2b7fe0];
      cols.forEach(function(c,i){var arc=P(g,tor(0.85-i*0.09,0.045,6,20,Math.PI),c,-1.55,0.35,1.45);});
      P(g,bx(1.9,0.07,0.5),0xd9d2c3,-1.55,0.38,1.45);}
    K.scatterTrees(g,lod===0?16:7,2.5,2.3,function(x,z){return Math.abs(x)<2.2&&Math.abs(z)<1.9;},seed,lod,0,0.12);
    K.lamp(g,-0.4,1.95,0.9);K.lamp(g,1.5,-1.8,0.9);
    return{g:g,h:3.0,r:2.65};};
  /* Waduk Darma: biggest inland water, irregular lake, dam wall,
     tiny boats, hill rim (area reports 400-432 ha) */
  B.wadukdarma=function(lod,seed){var g=G(),r=rng(seed||529);
    pad(g,2.7,2.5,0x8fd46a,seed);
    hill(g,2.55,0.95,1.6,0x57b84a,lod===0?26:13,seed+1,-0.4,-1.8,0.18);
    hill(g,1.7,0.8,2.2,0x4f9e4a,lod===0?22:12,seed+2,-2.15,0.2,0.18);
    K.water(g,2.25,1.85,0x1d8fd1,0.22,seed+4,lod).position.set(0.3,0.22,0.35);
    /* dam wall segment front */
    var dam=P(g,bx(3.9,0.42,0.5),0x9aa0a6,0.25,0.35,2.05);dam.rotation.y=-0.06;
    P(g,bx(3.9,0.08,0.62),0x6f767e,0.25,0.6,2.05).rotation.y=-0.06;
    if(lod<2)for(var k=0;k<7;k++)K.lamp(g,-1.5+k*0.58,2.05,0.62);
    [[-0.9,0.5,0.4],[0.7,1.05,-0.5],[1.5,-0.15,0.9],[-0.15,-0.55,-0.2]].forEach(function(q,i){
      var b=K.boat(g,q[0],q[1],q[2],[0xff5a3c,0xffffff,0xf59e0b,0x0e7c8c][i],lod,0.75);b.position.y=0.26;});
    K.scatterTrees(g,lod===0?30:13,2.6,2.4,function(x,z){return Math.hypot((x-0.3)/2.25,(z-0.35)/1.85)<1.1||z>1.75;},seed,lod,0.2,0.3);
    return{g:g,h:1.55,r:2.7};};
  /* BIJB Kertajati: wavy peacock-tail membrane roof, long runway,
     ATC tower, one plane, mega mendung accent */
  B.kertajati=function(lod,seed){var g=G(),r=rng(seed||531);
    pad(g,2.7,2.5,0xbfe3a8,seed);
    /* runway diagonal, longest straight object */
    var rw=G(g);rw.position.set(0.15,0.14,1.15);rw.rotation.y=-0.42;
    P(rw,bx(5.3,0.07,0.85),0x4a5058,0,0.04,0);
    for(var k=0;k<9;k++)P(rw,bx(0.34,0.03,0.09),0xffffff,-2.3+k*0.58,0.09,0);
    P(rw,bx(5.3,0.03,0.07),0xffc531,0,0.08,0.36);P(rw,bx(5.3,0.03,0.07),0xffc531,0,0.08,-0.36);
    /* terminal with fanned wavy roof */
    var t=G(g);t.position.set(-0.55,0.14,-1.05);t.rotation.y=0.18;
    P(t,bx(3.1,0.62,1.25),0xeef4f6,0,0.31,0);
    if(lod<2)for(var w2=0;w2<8;w2++)P(t,bx(0.28,0.4,0.03),0x2b7fa3,-1.32+w2*0.38,0.34,0.64);
    for(var f2=0;f2<7;f2++){var fx=-1.65+f2*0.55;
      var wave=P(t,bx(0.62,0.09,1.75),f2%2?0xffffff:0xdff0f4,fx,0.78+Math.sin(f2/6*Math.PI)*0.34,0);
      wave.rotation.z=Math.cos(f2/6*Math.PI)*0.42;
      var tip=P(t,co(0.16,0.5,8),0x1d9e8a,fx,1.02+Math.sin(f2/6*Math.PI)*0.34,-0.72);
      tip.rotation.x=-0.7;tip.scale.z=0.4;}
    crMegaMendung(t,1.15,0.42,0.66,1.15,0.62,0);
    /* ATC tower */
    var atc=G(g);atc.position.set(1.95,0.14,-1.55);
    P(atc,cy(0.13,0.2,1.85,lod===0?14:9),0xf2f2f2,0,0.92,0);
    P(atc,cy(0.34,0.26,0.34,10),0x2b4a5a,0,2.0,0);
    P(atc,co(0.4,0.3,10),0xff5a3c,0,2.32,0);
    /* plane on apron */
    var pl=G(g);pl.position.set(1.35,0.32,0.55);pl.rotation.y=-0.42;
    var fus=P(pl,cy(0.17,0.17,1.9,lod===0?16:10),0xffffff,0,0.22,0,0,0,Math.PI/2);
    P(pl,sp(0.17,12,8),0xffffff,0.95,0.22,0);
    P(pl,bx(0.55,0.05,1.85),0x2b7fa3,-0.05,0.24,0);
    P(pl,bx(0.4,0.42,0.05),0xff5a3c,-0.92,0.48,0);
    P(pl,bx(0.34,0.04,0.8),0x2b7fa3,-0.9,0.34,0);
    [-0.55,0.55].forEach(function(z){P(pl,cy(0.09,0.09,0.3,10),0x8a949c,-0.05,0.1,z,0,Math.PI/2,0);});
    K.scatterTrees(g,lod===0?14:6,2.6,2.4,function(x,z){return z>-2.0&&z<2.1&&Math.abs(x)<2.5;},seed,lod,0,0.12);
    return{g:g,h:2.6,r:2.7};};
  /* Jatiwangi jebor: hawu kilns with tall brick chimneys, red tile
     stacks and drying racks, clay pit */
  B.jatiwangi=function(lod,seed){var g=G(),r=rng(seed||533);
    pad(g,2.6,2.4,0xe0c9a0,seed);
    P(g,bx(4.2,0.09,3.5),0xc9a878,0,0.16,0);
    /* kiln sheds + chimneys */
    [[-1.45,-1.15,2.5],[0.15,-1.45,2.9],[1.65,-1.1,2.3]].forEach(function(q,i){
      var s=G(g);s.position.set(q[0],0.2,q[1]);
      P(s,bx(1.35,0.62,1.05),0xa84a38,0,0.31,0);
      var rf=P(s,new THREE.ConeGeometry(1.05,0.5,4),0x8a5a34,0,0.88,0,Math.PI/4);rf.scale.z=0.78;
      P(s,cy(0.13,0.19,q[2],lod===0?14:9),0xb5532f,0.42,q[2]/2,0);
      P(s,cy(0.17,0.17,0.14,12),0x8a3a2c,0.42,q[2]+0.05,0);
      if(lod<2)steamPuffs(s,0.42,q[2]+0.35,0,3,lod,0.7);});
    /* tile stacks: instanced curved red tiles in piles */
    var tiles=[];for(var p2=0;p2<6;p2++){var px=-1.9+(p2%3)*1.15,pz=0.35+Math.floor(p2/3)*0.95;
      for(var layer=0;layer<(lod===0?5:3);layer++)for(var k=0;k<6;k++)
        tiles.push(mtx(px-0.3+k*0.12,0.28+layer*0.075,pz,0,1,0,0));}
    inst(g,comp(function(n){var t=P(n,cy(0.075,0.075,0.3,7,1),0xb85c40,0,0,0,0,Math.PI/2,0);t.scale.y=1;}),tiles,
      [0xffffff,0xf0d8c8,0xe0b898]);
    /* drying racks */
    if(lod<2)[[1.75,0.55],[1.75,1.5]].forEach(function(q){
      var rk=G(g);rk.position.set(q[0],0.2,q[1]);rk.rotation.y=0.3;
      [-0.5,0.5].forEach(function(x){P(rk,cy(0.03,0.035,0.85,6),0x8a5a34,x,0.42,-0.3);
        P(rk,cy(0.03,0.035,0.85,6),0x8a5a34,x,0.42,0.3);});
      for(var lv=0;lv<3;lv++){P(rk,bx(1.15,0.04,0.72),0xa8794a,0,0.25+lv*0.28,0);
        for(var k2=0;k2<6;k2++)P(rk,bx(0.13,0.045,0.6),0xc46a4a,-0.45+k2*0.18,0.3+lv*0.28,0);}});
    /* clay pit */
    P(g,cy(0.62,0.5,0.16,18),0x9a6a48,-1.95,0.22,1.75);
    P(g,cy(0.48,0.48,0.05,16),0x7a5230,-1.95,0.31,1.75);
    return{g:g,h:3.35,r:2.6};};
  /* Alun-alun Majalengka + Masjid Agung Al-Imam: GOLD dome, tall
     minarets, green alun-alun plaza */
  B.alimam=function(lod,seed){var g=G(),r=rng(seed||535);
    pad(g,2.65,2.45,0x9ad56b,seed);
    /* alun-alun lawn + paths */
    P(g,bx(2.5,0.09,3.3),0x6fbf4a,1.05,0.18,0);
    P(g,bx(0.4,0.05,3.3),0xe9dfc8,1.05,0.24,0);
    P(g,bx(2.5,0.05,0.4),0xe9dfc8,1.05,0.24,0);
    P(g,cy(0.55,0.6,0.14,22),0xf2e3b4,1.05,0.28,0);
    /* mosque west side, gold dome */
    var m=G(g);m.position.set(-1.25,0.2,-0.15);
    P(m,bx(2.1,1.0,2.1),0xffffff,0,0.5,0);
    if(lod<2)for(var s2=0;s2<4;s2++)for(var k=0;k<4;k++){var a=s2*Math.PI/2,t=(k/3-0.5)*1.55;
      var win=P(m,bx(0.2,0.5,0.03),0x0e7c8c,Math.cos(a)*1.06-Math.sin(a)*t,0.52,Math.sin(a)*1.06+Math.cos(a)*t);
      win.rotation.y=-a+Math.PI/2;}
    P(m,cy(0.68,0.74,0.32,lod===0?26:14),0xf3e5cf,0,1.16,0);
    var dome=P(m,new THREE.SphereGeometry(0.82,lod===0?32:16,lod===0?18:9,0,Math.PI*2,0,Math.PI/2),GOLD,0,1.3,0);
    dome.scale.y=1.12;
    if(lod===0)for(var rib=0;rib<12;rib++){var a2=rib/12*6.28;
      var rb=P(m,bx(0.035,0.85,0.035),0xb8860b,Math.cos(a2)*0.62,1.62,Math.sin(a2)*0.62);
      rb.rotation.z=Math.cos(a2)*0.55;rb.rotation.x=-Math.sin(a2)*0.55;}
    P(m,cy(0.025,0.045,0.42,7),GOLD,0,2.42,0);P(m,sp(0.085,9,7),GOLD,0,2.68,0);
    [[-1.3,-1.3],[1.3,-1.3],[-1.3,1.3],[1.3,1.3]].forEach(function(q){
      var mn=G(m);mn.position.set(q[0],0,q[1]);
      P(mn,cy(0.11,0.15,2.7,lod===0?14:9),0xffffff,0,1.35,0);
      if(lod<2){P(mn,cy(0.2,0.2,0.09,12),0xe5e0d3,0,1.85,0);P(mn,cy(0.2,0.2,0.09,12),0xe5e0d3,0,2.4,0);}
      P(mn,new THREE.ConeGeometry(0.19,0.62,lod===0?14:9),GOLD,0,3.0,0);});
    /* plaza trees + lamps */
    var ring=[];for(var i=0;i<(lod===0?18:9);i++){var a3=i/18*6.28;
      ring.push([1.05+Math.cos(a3)*1.55,Math.sin(a3)*1.95,0.8,0,0.2]);}
    K.trees(g,ring,lod);
    K.lamp(g,0.15,1.7,0.9);K.lamp(g,1.95,-1.7,0.9);
    return{g:g,h:3.55,r:2.65};};
  /* Terasering Panyaweuyan: contour onion/vegetable terraces wrapping
     a hill chunk, alternating greens + soil lines, farmer huts.
     NOT flooded rice. */
  B.panyaweuyan=function(lod,seed){var g=G(),r=rng(seed||537);
    pad(g,2.65,2.5,0x8fd46a,seed);
    var greens=[0x6fa84c,0x8fc45e,0x5c9a42,0xa8d46a,0x7ab84e];
    var levels=lod===0?11:7;
    for(var i=0;i<levels;i++){var t=i/levels;
      var rx=2.45-t*1.85,rz=2.3-t*1.72,y=0.2+i*0.21;
      var band=P(g,cy(rx,rx+0.1,0.2,lod===0?44:24),greens[i%5],0,y,0);band.scale.z=rz/rx;
      var soil=P(g,tor(rx-0.02,0.035,5,lod===0?44:22),0x8a6a4a,0,y+0.1,0);
      soil.rotation.x=Math.PI/2;soil.scale.set(1,rz/rx,1);}
    /* crop rows on terraces */
    var crops=[];for(var c2=0;c2<(lod===0?220:90);c2++){var lv=Math.floor(r()*levels),tt=lv/levels;
      var a=r()*6.28,rx2=2.45-tt*1.85-0.12;
      crops.push(mtx(Math.cos(a)*rx2,0.32+lv*0.21,Math.sin(a)*rx2*0.94,r()*3,0.7+r()*0.6));}
    inst(g,comp(function(n){P(n,co(0.07,0.2,6),0x3f8f46,0,0.1,0);}),crops,[0xffffff,0xd8f0b8,0xfff0b8]);
    /* farmer huts */
    [[-1.55,0.95,0.75],[1.35,1.15,0.55],[0.4,-1.5,1.15]].forEach(function(q,i){
      var h2=K.house(g,q[0],q[1],0.55,0.48,0.38,0xc9a86a,0x6b4423,i*0.8,lod);h2.position.y=q[2];});
    K.scatterTrees(g,lod===0?14:6,2.55,2.4,function(x,z){return Math.hypot(x/2.45,z/2.3)<1.05;},seed,lod,0,0.12);
    return{g:g,h:2.75,r:2.65};};
  /* Curug Ibun Pelangi: slot canyon between two lava walls, narrow
     fall, emerald plunge pool, faint rainbow arc */
  B.curugibun=function(lod,seed){var g=G(),r=rng(seed||539);
    pad(g,2.6,2.45,0x6fbf6a,seed);
    /* two high canyon walls */
    [-1,1].forEach(function(sd){
      var wall=hill(g,1.25,2.15,2.3,sd<0?0x4a5a42:0x3f5240,lod===0?26:14,seed+sd,sd*1.45,-0.25,0.3);
      K.rocks(g,lod===0?22:10,0.75,1.9,0x5a5048,seed+sd*3,lod,0.18,0.45,0.9);});
    /* canyon floor stream + emerald pool */
    P(g,bx(0.85,0.07,3.6),WATER(0x12a37a),0,0.2,0.35);
    K.water(g,0.95,0.85,0x0fae8a,0.24,seed+6,lod).position.set(0,0.24,1.25);
    crFall(g,0,2.25,-0.85,0.5,2.0,lod);
    /* faint rainbow */
    if(lod<2){var cols=[0xff6b5e,0xffa53c,0xffd23c,0x3ecf6e,0x3c9fe0];
      cols.forEach(function(c,i){var arc=new THREE.Mesh(tor(0.95-i*0.09,0.04,6,24,Math.PI),
        new THREE.MeshStandardMaterial({color:c,roughness:0.6,transparent:true,opacity:0.55}));
        arc.position.set(0,0.35,0.15);g.add(arc);});}
    var pines=[];for(var i=0;i<(lod===0?30:14);i++){var sd2=i%2?1:-1;
      pines.push([sd2*(1.35+r()*0.95),-2.0+r()*3.9,0.95+r()*0.5,1,1.15+r()*0.5]);}
    K.trees(g,pines,lod);
    return{g:g,h:2.7,r:2.6};};
  /* Situ Cipanten: green-blue forest spring lake, jetty, pedal boats */
  B.situcipanten=function(lod,seed){var g=G(),r=rng(seed||541);
    pad(g,2.6,2.4,0x7cc96a,seed);
    hill(g,2.45,0.8,2.25,0x4f9e4a,lod===0?26:13,seed+1,0,-0.7,0.18);
    K.water(g,2.0,1.6,0x1fa8a0,0.3,seed+3,lod).position.set(0,0.3,0.4);
    var fish=[];for(var i=0;i<(lod===0?18:9);i++){var a=r()*6.28,d=Math.sqrt(r())*1.4;
      fish.push(mtx(Math.cos(a)*d,0.37,0.4+Math.sin(a)*d*0.8,r()*6.28,0.5+r()*0.45));}
    crFish(g,fish,0xffc531);
    /* swan pedal boats */
    [[-0.95,0.95,0.5],[0.85,0.35,-0.7],[0.1,1.35,1.4]].forEach(function(q){
      var b=G(g);b.position.set(q[0],0.34,q[1]);b.rotation.y=q[2];
      var hull=P(b,sp(0.3,12,8),0xffffff,0,0.08,0);hull.scale.set(1.4,0.5,0.8);
      var neck=P(b,cy(0.045,0.06,0.42,7),0xffffff,0.38,0.34,0);neck.rotation.z=-0.4;
      P(b,sp(0.09,8,6),0xffffff,0.52,0.55,0);
      P(b,co(0.04,0.14,6),0xff8a3c,0.64,0.53,0).rotation.z=-Math.PI/2;
      P(b,bx(0.4,0.16,0.34),0xff8ab0,-0.08,0.24,0);});
    P(g,bx(0.45,0.07,1.6),0xa8794a,1.55,0.42,1.35).rotation.y=0.5;
    var ring=[];for(var k=0;k<(lod===0?34:16);k++){var a2=k/34*6.28+r()*0.15;
      ring.push([Math.cos(a2)*2.2,0.4+Math.sin(a2)*1.95,0.85+r()*0.5,k%6===0?1:0,0.28]);}
    K.trees(g,ring,lod);
    return{g:g,h:1.8,r:2.6};};
  /* Museum Talaga Manggung: traditional house, tall leuit rice barn
     on stilts, standing stones */
  B.talagamanggung=function(lod,seed){var g=G(),r=rng(seed||543);
    pad(g,2.55,2.35,0xbfe3a8,seed);
    P(g,bx(3.9,0.1,3.2),0xe9dfc8,0,0.17,0);
    /* Bumi Alit traditional house */
    var h2=G(g);h2.position.set(-0.75,0.22,-0.7);
    [[-0.65,-0.45],[0.65,-0.45],[-0.65,0.45],[0.65,0.45]].forEach(function(q){
      P(h2,cy(0.045,0.05,0.5,6),0x6b4a2a,q[0],0.25,q[1]);});
    P(h2,bx(1.6,0.72,1.15),0xc9a86a,0,0.86,0);
    if(lod<2)for(var k=0;k<4;k++)P(h2,bx(0.24,0.4,0.03),0x5b3a1e,-0.55+k*0.37,0.86,0.59);
    var rf=P(h2,new THREE.ConeGeometry(1.35,0.85,4),0x6b4423,0,1.65,0,Math.PI/4);rf.scale.z=0.78;
    var rf2=P(h2,new THREE.ConeGeometry(0.7,0.55,4),0x5b3a1e,0,2.1,0,Math.PI/4);rf2.scale.z=0.78;
    /* leuit: tall barn on stilts with anti-rat discs */
    var le=G(g);le.position.set(1.45,0.22,-0.85);
    [[-0.32,-0.28],[0.32,-0.28],[-0.32,0.28],[0.32,0.28]].forEach(function(q){
      P(le,cy(0.04,0.045,1.15,6),0x6b4a2a,q[0],0.57,q[1]);
      P(le,cy(0.14,0.14,0.04,10),0x8a5a34,q[0],0.95,q[1]);});
    P(le,bx(0.95,0.85,0.85),0xd9b878,0,1.58,0);
    var lr=P(le,new THREE.ConeGeometry(0.85,0.8,4),0x5b4a2e,0,2.4,0,Math.PI/4);lr.scale.z=0.9;
    /* standing stones: lingga-yoni + palungguhan seats */
    [[-1.5,1.25,0.85],[-0.55,1.55,0.6],[0.45,1.35,0.95],[1.45,1.5,0.7]].forEach(function(q,i){
      var st=P(g,cy(0.16,0.24,q[2],lod===0?9:7),0x8d8378,q[0],0.22+q[2]/2,q[1]);
      st.rotation.z=(i-1.5)*0.06;
      P(g,bx(0.55,0.14,0.55),0x6f665b,q[0],0.29,q[1]);});
    P(g,cy(0.3,0.36,0.22,12),0x9a9186,0.95,0.33,0.55);
    K.scatterTrees(g,lod===0?20:9,2.45,2.25,function(x,z){return Math.abs(x)<2.0&&Math.abs(z)<1.8;},seed,lod,0,0.12);
    return{g:g,h:3.0,r:2.55};};
  /* Kebun Teh Cipasung: dark-green tea carpet contours on Cakrabuana
     slope, lookout tower */
  B.cipasung=function(lod,seed){var g=G(),r=rng(seed||545);
    pad(g,2.65,2.5,0x7cc96a,seed);
    var levels=lod===0?9:6;
    for(var i=0;i<levels;i++){var t=i/levels;
      var rx=2.5-t*1.7,rz=2.35-t*1.58,y=0.2+i*0.2;
      var band=P(g,cy(rx,rx+0.09,0.19,lod===0?42:22),i%2?0x2e5e33:0x357a3d,0,y,0);
      band.scale.z=rz/rx;}
    /* tea bush rows */
    var bushes=[];for(var b2=0;b2<(lod===0?260:110);b2++){var lv=Math.floor(r()*levels),tt=lv/levels;
      var a=r()*6.28,rx2=2.5-tt*1.7-0.14;
      bushes.push(mtx(Math.cos(a)*rx2,0.34+lv*0.2,Math.sin(a)*rx2*0.94,r()*3,0.8+r()*0.7));}
    inst(g,comp(function(n){P(n,ic(0.11,1),0x2e6b35,0,0.05,0);}),bushes,[0xffffff,0xc8e8b8,0xa8d898]);
    /* gardu pandang lookout */
    var tw=G(g);tw.position.set(0.35,1.85,-0.3);
    [[-0.3,-0.3],[0.3,-0.3],[-0.3,0.3],[0.3,0.3]].forEach(function(q){
      P(tw,cy(0.035,0.04,0.95,6),0x8a5a34,q[0],0.47,q[1]);});
    P(tw,bx(0.95,0.09,0.95),0xa8794a,0,0.98,0);
    if(lod<2)K.fence(tw,[[-0.45,-0.45],[0.45,-0.45],[0.45,0.45],[-0.45,0.45],[-0.45,-0.45]],0.32,0xffffff,0.22,lod);
    var rf=P(tw,new THREE.ConeGeometry(0.85,0.5,4),0xb85c40,0,1.62,0,Math.PI/4);
    /* pickers with baskets */
    if(lod<2)[[-1.5,1.15],[1.35,0.95],[-0.5,1.75]].forEach(function(q,i){
      var p3=G(g);p3.position.set(q[0],0.55,q[1]);
      P(p3,cy(0.09,0.12,0.42,7),[0xff5a3c,0xffc531,0x2b7fe0][i],0,0.21,0);
      P(p3,sp(0.09,8,6),0xc98a5a,0,0.52,0);
      P(p3,co(0.17,0.12,9),0xe8dcc0,0,0.6,0);
      P(p3,cy(0.13,0.1,0.24,8),0xa8794a,0.2,0.3,-0.12);});
    return{g:g,h:3.35,r:2.65};};
  /* ---------- Purwokerto-Banyumas-Kebumen-Cilacap + Tegal-Pekalongan heroes
     (research 2026-12-24): mirror pair hinged on Gunung Slamet. South board
     sea at bottom (Indian Ocean, surf foam, karst), Slamet top; north board
     sea at top (calm Java Sea, no foam), Guci/Petungkriyono uplands bottom.
     Countable features exact: Pancuran Pitu 7, Pancuran 13, Jenggala 3 falls,
     Van der Wijck 8 sides, Benteng Pendem 5 sides, Saka Tunggal 1 pillar. */
  function pwPines(g,lod,seed,n,rx,rz,avoid,y){K.scatterTrees(g,lod===0?n:Math.max(4,Math.round(n*0.45)),rx,rz,avoid,seed,lod,0.85,y==null?0.12:y);}
  function pwCloth(g,x,y,z,w,h,cols,ry){var c=G(g);c.position.set(x,y,z);c.rotation.y=ry||0;
    P(c,bx(w,h,0.05),cols[0],0,0,0);
    var rows=4;for(var r2=0;r2<rows;r2++)for(var k=0;k<4;k++){
      var xx=-w/2+(k+0.5)*w/4+(r2%2?w/10:0),yy=h/2-(r2+0.5)*h/rows;
      var d=P(c,cy(0.11,0.11,0.03,10),cols[1+(r2+k)%(cols.length-1)],xx,yy,0.045,0,Math.PI/2,0);
      P(c,sp(0.045,7,5),0xffffff,xx,yy,0.07);}
    return c;}
  function pwSpouts(g,n,cliffC,poolC,lod,seed){/* terraced hot pools, EXACT spout count */
    hill(g,2.35,1.55,1.35,cliffC,lod===0?30:15,seed+1,0,-1.15,0.3);
    var streak=[];for(var s2=0;s2<(lod===0?34:16);s2++){var a=(s2%9-4)*0.42;
      streak.push(mtx(a,0.75+((s2*7)%5)*0.22,-0.42-Math.abs(a)*0.12,0,0.7+((s2*3)%4)*0.2));}
    inst(g,comp(function(nn){P(nn,ic(0.17,1),0xd9a441,0,0,0);}),streak,[0xffffff,0xf0d9a8,0xe8c47a]);
    for(var t=0;t<3;t++){var w=3.5-t*0.75,z=0.95-t*0.62,y=0.2+t*0.3;
      P(g,bx(w,0.22,0.85),0x8d8378,0,y,z);
      var pw=P(g,bx(w-0.24,0.07,0.62),WATER(poolC),0,y+0.14,z);pw.receiveShadow=true;}
    for(var i=0;i<n;i++){var x=n===1?0:(i/(n-1)-0.5)*2.9;
      P(g,cy(0.045,0.06,0.34,7),0x6b5a48,x,1.32,-0.28);
      var arc=P(g,bx(0.055,0.62,0.055),0xeaf7ff,x,1.05,0.02);arc.rotation.x=0.55;
      P(g,sp(0.085,8,6),0xffffff,x,0.82,0.3).scale.y=0.55;}
    if(lod<2)steamPuffs(g,-0.7,1.15,0.5,lod===0?5:3,lod,0.8);
    if(lod<2)steamPuffs(g,0.85,0.95,0.9,lod===0?4:2,lod,0.65);}
  function pwFallCliff(g,lod,seed,falls,rockC,poolC){/* falls: [x,width,height] */
    hill(g,2.45,1.9,1.5,rockC||0x4f7a4a,lod===0?32:16,seed+1,0,-1.05,0.32);
    hill(g,1.7,1.25,1.15,0x3f8f46,lod===0?24:12,seed+3,-1.45,-0.75,0.3);
    hill(g,1.55,1.05,1.05,0x57b84a,lod===0?24:12,seed+5,1.55,-0.8,0.3);
    K.water(g,1.95,1.05,poolC||0x2bb8a6,0.17,seed+7,lod).position.set(0,0.17,1.05);
    falls.forEach(function(f){crFall(g,f[0],0.35+f[2],0.08,f[1],f[2],lod);});
    K.rocks(g,lod===0?20:9,2.2,0.65,0x7a7a72,seed+9,lod,0.09,0.26,0.12);}
  function pwBeach(g,lod,seed,sandC,seaC,foam){/* sea front +z, sand behind */
    pad(g,2.65,2.45,sandC,seed);
    seaPatch(g,2.65,1.75,seaC,lod,seed+2).position.set(0,0.09,1.15);
    P(g,bx(4.7,0.1,1.15),sandC,0,0.15,-0.15);
    if(foam){for(var i=0;i<3;i++){var f=P(g,bx(4.9-i*0.5,0.045,0.17),0xffffff,0,0.13+i*0.012,0.62+i*0.42);
      f.scale.x=1;if(lod<2)for(var k=0;k<(lod===0?9:5);k++)
        P(g,sp(0.13,8,6),0xffffff,-2.1+k*0.52+(i%2)*0.24,0.16,0.62+i*0.42).scale.y=0.45;}}}
  function pwBoats(g,lod,list){var cols=[0xff5a3c,0x0e7c8c,0xf59e0b,0x2b5ea7,0x12b76a,0xdb2777];
    list.forEach(function(q,i){var b=K.boat(g,q[0],q[1],q[2]||0,cols[i%6],lod,q[3]||0.85);b.position.y=0.14;});}
  function pwMangrove(g,lod,seed,list){var r=rng(seed||9);
    list.forEach(function(q){for(var k=0;k<(lod===0?6:3);k++){var t=G(g);
      t.position.set(q[0]+(r()-0.5)*0.75,0.08,q[1]+(r()-0.5)*0.55);
      P(t,cy(0.03,0.055,0.55,6),0x6b4a2a,0,0.27,0);
      P(t,ic(0.36,lod===0?1:0),k%2?0x1f7a4d:0x2e8f5a,0,0.78,0);}});}
  function pwCemara(g,lod,list){list.forEach(function(q,i){
    P(g,cy(0.035,0.05,0.7,6),0x8a5a34,q[0],0.45,q[1]);
    P(g,co(0.24,1.15,lod===0?10:7),i%2?0x2f8f4e:0x357f47,q[0],1.25,q[1]);});}
  function pwBoardwalk(g,pts,lod){for(var i=0;i<pts.length-1;i++){var a=pts[i],b=pts[i+1],
      L=Math.hypot(b[0]-a[0],b[1]-a[1]),m=P(g,bx(L,0.07,0.42),0xa8794a,(a[0]+b[0])/2,0.42,(a[1]+b[1])/2);
      m.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0]);
      var n=Math.max(2,Math.round(L/0.55));
      for(var k=0;k<=n;k++){var t=k/n;P(g,cy(0.035,0.035,0.42,6),0x8a5a34,
        a[0]+(b[0]-a[0])*t,0.2,a[1]+(b[1]-a[1])*t);}}}
  /* Baturraden Pancuran Pitu: SEVEN sulfur spouts, golden cliff, terraced
     turquoise pools, park gate, Gumawang stream, pine slope */
  B.baturraden=function(lod,seed){var g=G(),r=rng(seed||601);
    pad(g,2.65,2.45,0x6fc85a,seed);
    pwSpouts(g,7,0xc9a24a,0x2fc4b2,lod,seed);
    /* Pancuran Telu annex: three small spouts west */
    if(lod<2){hill(g,0.85,0.8,0.7,0xb8934a,lod===0?18:10,seed+11,-2.05,-0.55,0.3);
      for(var i=0;i<3;i++){P(g,cy(0.04,0.05,0.26,7),0x6b5a48,-2.3+i*0.26,0.78,-0.05);
        var arc=P(g,bx(0.05,0.45,0.05),0xeaf7ff,-2.3+i*0.26,0.58,0.16);arc.rotation.x=0.55;}
      P(g,bx(1.05,0.16,0.6),0x8d8378,-2.05,0.24,0.42);
      P(g,bx(0.9,0.06,0.46),WATER(0x2fc4b2),-2.05,0.35,0.42);}
    var gp=K.gapura(g,0.8,0x0e7c8c,lod,false);gp.position.set(1.85,0.12,1.75);gp.rotation.y=-0.5;
    var stream=P(g,bx(0.34,0.05,2.3),WATER(0x35c4d6),1.35,0.16,0.9);stream.rotation.y=0.35;
    pwPines(g,lod,seed+13,34,2.55,2.35,function(x,z){return Math.abs(x)<2.0&&z>-1.9&&z<1.5;});
    return{g:g,h:2.65,r:2.65};};
  /* Gunung Slamet: broad symmetrical cone, forested lower flanks, bare
     grey-red scree upper third, crater cluster, radial gullies, cinder
     cones. Tallest on the south board; no snow cap. */
  B.slamet=function(lod,seed){var g=G(),r=rng(seed||603);
    pad(g,2.75,2.6,0x7cc96a,seed);
    var padC=[0xa8c256,0xd9c25a,0x8fd14f,0x6fbf4a];
    for(var k=0;k<(lod===0?24:12);k++){var a=k/24*6.28,d=2.25+(k%3)*0.2;
      var f=P(g,bx(0.6,0.06,0.48),padC[k%4],Math.cos(a)*d,0.15,Math.sin(a)*d*0.94);f.rotation.y=-a;}
    P(g,cy(0.95,2.5,2.5,lod===0?56:28),0x3f8f46,0,1.37,0);
    P(g,cy(0.62,1.55,1.7,lod===0?48:24),0x5a7a52,0,2.75,0);
    P(g,cy(0.34,0.92,1.25,lod===0?44:22),0x8a6a58,0,3.72,0);
    var ribs=[],rn=lod===0?44:20;
    for(var i=0;i<rn;i++){var a2=i/rn*6.28;
      ribs.push(mtx(Math.cos(a2)*1.55,1.85,Math.sin(a2)*1.55,-a2,1,0,0.6));}
    inst(g,comp(function(n){P(n,bx(0.09,3.1,0.06),0x2a5c33,0,0,0);}),ribs);
    var scree=[],sn=lod===0?70:30;
    for(var s3=0;s3<sn;s3++){var a3=r()*6.28,hh=3.15+r()*1.15,rad=1.02-(hh-3.15)*0.55;
      scree.push(mtx(Math.cos(a3)*rad,hh,Math.sin(a3)*rad,r()*3,0.5+r()*0.7,r(),r(),0.7));}
    inst(g,comp(function(n){P(n,dd(0.14),0x9a7a68,0,0,0);}),scree,[0xffffff,0xe8d0c0,0xc9a48a]);
    var pines=[],pn=lod===0?160:64;
    for(var p2=0;p2<pn;p2++){var a4=r()*6.28,hh2=0.35+r()*2.3,rad2=2.5-(hh2/2.5)*1.5;
      pines.push(mtx(Math.cos(a4)*rad2,hh2,Math.sin(a4)*rad2,r()*3,0.55+r()*0.6));}
    inst(g,comp(function(n){P(n,co(0.16,0.5,7),0x1f6b3a,0,0.25,0);
      P(n,co(0.11,0.38,7),0x2f8f4e,0,0.52,0);}),pines,[0xffffff,0xd8f0c8,0xb8e0a8]);
    var rim=P(g,tor(0.36,0.11,8,lod===0?32:16),0x7a5a4a,0,4.36,0);rim.rotation.x=Math.PI/2;
    P(g,cy(0.34,0.24,0.2,lod===0?28:14),0x5a4638,0,4.3,0);
    P(g,cy(0.16,0.16,0.06,14),0xd9b84a,0.05,4.4,0.03);
    [[1.75,1.15,0.55],[-1.85,-0.75,0.45]].forEach(function(q){
      P(g,co(q[2],q[2]*1.15,lod===0?18:10),0x6a8a52,q[0],q[2]*0.55,q[1]);});
    if(lod<2)steamPuffs(g,0,4.62,0,lod===0?5:3,lod,0.8);
    return{g:g,h:4.7,r:2.75};};
  /* Curug Jenggala: THREE parallel falls, middle widest, wooden bridge */
  B.jenggala=function(lod,seed){var g=G(),r=rng(seed||605);
    pad(g,2.6,2.4,0x6fc85a,seed);
    pwFallCliff(g,lod,seed,[[-1.05,0.52,1.75],[0,0.85,2.05],[1.05,0.52,1.75]],0x4a6b42,0x2bb8a6);
    var br=G(g);br.position.set(0,0.72,1.55);
    P(br,bx(3.1,0.09,0.55),0xa8794a,0,0,0);
    [-1,1].forEach(function(sd){P(br,bx(3.1,0.05,0.05),0x8a5a34,0,0.42,sd*0.26);
      for(var k=0;k<(lod===0?9:5);k++)P(br,cy(0.03,0.03,0.42,6),0x8a5a34,-1.4+k*0.35,0.21,sd*0.26);});
    [-1.45,1.45].forEach(function(x){P(g,cy(0.06,0.07,0.85,7),0x8a5a34,x,0.42,1.55);});
    pwPines(g,lod,seed+7,30,2.5,2.3,function(x,z){return Math.abs(x)<2.1&&z<1.9;});
    return{g:g,h:2.85,r:2.6};};
  /* Telaga Sunyi: small crystal pool, mini fall, dense pine ring */
  B.telagasunyi=function(lod,seed){var g=G(),r=rng(seed||607);
    pad(g,2.55,2.35,0x57b84a,seed);
    hill(g,1.9,1.0,1.15,0x3f8f46,lod===0?26:13,seed+1,0,-1.25,0.28);
    P(g,cy(1.55,1.65,0.12,lod===0?36:20),0xd9c9a8,0,0.16,0.35).scale.z=0.82;
    var w=P(g,cy(1.38,1.42,0.1,lod===0?40:22),WATER(0x35d0dc),0,0.23,0.35);w.scale.z=0.82;
    crFall(g,0,1.15,-0.55,0.42,0.85,lod);
    K.rocks(g,lod===0?22:10,1.8,1.15,0x8d8378,seed+3,lod,0.1,0.3,0.14);
    if(lod<2){var cv2=P(g,dd(0.42),0x2a3a2e,-1.55,0.55,-0.55);cv2.scale.set(1.1,0.85,0.7);
      var of=P(g,bx(0.3,0.05,1.5),WATER(0x35c4d6),1.15,0.2,1.15);of.rotation.y=0.45;
      for(var ri3=0;ri3<6;ri3++){P(g,bx(0.05,0.3,0.05),ri3%2?0x1c1a24:0xffc531,1.62,0.42,-0.75+ri3*0.34);}
      var rail=P(g,bx(0.05,0.05,1.85),0xffc531,1.62,0.58,0.1);}
    if(lod<2){var dk=G(g);dk.position.set(1.25,0.18,1.35);dk.rotation.y=-0.6;
      P(dk,bx(1.15,0.07,0.45),0xa8794a,0,0.22,0);
      [[-0.45,-0.16],[0.45,-0.16],[-0.45,0.16],[0.45,0.16]].forEach(function(q){
        P(dk,cy(0.035,0.035,0.3,6),0x8a5a34,q[0],0.08,q[1]);});}
    pwPines(g,lod,seed+5,52,2.5,2.3,function(x,z){return Math.hypot(x,(z-0.35)*1.2)<1.75;});
    return{g:g,h:1.75,r:2.55};};
  /* Curug Cipendok: single tall thin fall, forest amphitheatre, lake */
  B.cipendok=function(lod,seed){var g=G(),r=rng(seed||609);
    pad(g,2.6,2.4,0x4fa24e,seed);
    pwFallCliff(g,lod,seed,[[0,0.5,2.85]],0x3a5c3a,0x1d9fd1);
    var notch=P(g,bx(0.72,0.5,0.4),0x2e4a2e,0,3.15,-0.35);
    pwPines(g,lod,seed+7,44,2.55,2.35,function(x,z){return Math.abs(x)<1.9&&z<1.9;});
    if(lod<2)steamPuffs(g,0,0.62,0.75,lod===0?4:2,lod,0.7);
    return{g:g,h:3.5,r:2.6};};
  /* Menara Pandang Teratai: slim shaft, blooming lotus crown, glass ring,
     LED pastel skin, podium. No height plaque (sources dispute it). */
  B.menarateratai=function(lod,seed){var g=G(),r=rng(seed||611);
    pad(g,2.6,2.4,0xd8e8c9,seed);
    P(g,bx(4.4,0.12,3.6),0xe9e4d8,0,0.17,0);
    P(g,cy(1.15,1.35,0.34,lod===0?28:16),0xf3efe6,0,0.4,0);
    P(g,cy(0.3,0.46,2.35,lod===0?24:14),0xffffff,0,1.72,0);
    var led=[0xf9a8d4,0xa5b4fc,0x67e8f9,0xfde68a];
    for(var i=0;i<(lod===0?16:8);i++){var a=i/(lod===0?16:8)*6.28;
      var strip=P(g,bx(0.07,2.1,0.04),led[i%4],Math.cos(a)*0.4,1.72,Math.sin(a)*0.4);
      strip.rotation.y=-a+Math.PI/2;}
    var ring=P(g,tor(0.72,0.09,8,lod===0?36:18),WATER(0x9fd9f2),0,2.72,0);ring.rotation.x=Math.PI/2;
    P(g,cy(0.68,0.68,0.07,lod===0?28:16),0xeaf7ff,0,2.68,0);
    /* lotus petals opening */
    var petalC=[0xffffff,0xfce7f3,0xf9a8d4];
    for(var p2=0;p2<(lod===0?12:8);p2++){var a2=p2/(lod===0?12:8)*6.28;
      var pet=P(g,sp(0.34,lod===0?14:9,lod===0?10:6),petalC[p2%3],
        Math.cos(a2)*0.52,3.12,Math.sin(a2)*0.52);
      pet.scale.set(0.55,1.35,0.22);pet.rotation.y=-a2;pet.rotation.x=Math.sin(a2)*0.62;
      pet.rotation.z=-Math.cos(a2)*0.62;}
    P(g,sp(0.3,lod===0?16:10,lod===0?12:7),0xfde68a,0,3.18,0).scale.y=1.25;
    P(g,cy(0.03,0.05,0.42,7),GOLD,0,3.62,0);P(g,sp(0.07,9,7),GOLD,0,3.88,0);
    if(lod<2){[[-1.75,1.25],[1.75,1.25],[-1.75,-1.3],[1.75,-1.3]].forEach(function(q,i){
        K.house(g,q[0],q[1],0.85,0.75,0.55,[0xfff3e0,0xffe0b2,0xe3f2fd,0xf3e5cf][i],0xb85c40,i*0.4,lod);});
      K.lamp(g,-1.1,1.65,0.9);K.lamp(g,1.1,1.65,0.9);}
    K.scatterTrees(g,lod===0?18:8,2.5,2.3,function(x,z){return Math.abs(x)<2.15&&Math.abs(z)<1.8;},seed,lod,0,0.12);
    return{g:g,h:3.95,r:2.6};};
  /* Alun-alun Purwokerto + Pendopo Si Panji: joglo pendopo, banyans */
  B.alunalunpurwo=function(lod,seed){var g=G(),r=rng(seed||613);
    pad(g,2.65,2.45,0x8fd46a,seed);
    P(g,bx(4.6,0.1,3.9),0x9ad56b,0,0.16,0);
    P(g,bx(4.6,0.05,0.5),0xe9dfc8,0,0.22,0.9);P(g,bx(0.5,0.05,3.9),0xe9dfc8,0,0.22,0);
    var pd=K.joglo(g,2.3,1.9,0x7c2d12,0xf3e5cf,lod,true);pd.position.set(0,0.2,-1.05);
    [[-1.85,0.95],[1.85,0.95],[-1.85,-1.55]].forEach(function(q){
      P(g,cy(0.09,0.14,0.85,8),0x6b4a2a,q[0],0.62,q[1]);
      P(g,ic(0.62,lod===0?1:0),0x2f8f4e,q[0],1.35,q[1]);
      P(g,ic(0.44,lod===0?1:0),0x3fa463,q[0]+0.4,1.1,q[1]+0.25);
      if(lod<2)for(var k=0;k<5;k++){var a=k*1.26;
        P(g,cy(0.018,0.018,0.75,5),0x8a6a4a,q[0]+Math.cos(a)*0.5,0.85,q[1]+Math.sin(a)*0.5);}});
    if(lod<2){K.flag(g,1.7,-1.6,1.5,0xff3b30);
      for(var i=0;i<(lod===0?8:4);i++){var x=-1.75+i*0.5;
        P(g,bx(0.34,0.06,0.16),0xa8794a,x,0.36,1.62);K.lamp(g,x,1.95,0.75);}}
    K.scatterTrees(g,lod===0?14:6,2.55,2.35,function(x,z){return Math.abs(x)<2.25&&Math.abs(z)<1.95;},seed,lod,0,0.12);
    return{g:g,h:2.3,r:2.65};};
  /* Museum BRI: colonial bank block, portico, hipped roof, coin prop */
  B.museumbri=function(lod,seed){var g=G(),r=rng(seed||615);
    pad(g,2.55,2.35,0xd8e8c9,seed);
    P(g,bx(4.2,0.12,3.4),0xe9e4d8,0,0.17,0);
    var b=G(g);b.position.set(0,0.22,-0.55);
    P(b,bx(3.3,1.25,1.9),0xf7ecd2,0,0.62,0);
    var rf=P(b,new THREE.ConeGeometry(2.55,0.95,4),0x4a3628,0,1.72,0,Math.PI/4);rf.scale.z=0.62;
    P(b,bx(1.7,0.16,0.75),0xffffff,0,1.32,1.18);
    var pr=P(b,new THREE.ConeGeometry(1.28,0.5,4),0x4a3628,0,1.62,1.18,Math.PI/4);pr.scale.z=0.5;
    [-0.68,-0.23,0.23,0.68].forEach(function(x){P(b,cy(0.07,0.08,1.25,9),0xffffff,x,0.62,1.42);});
    if(lod<2){for(var k=0;k<7;k++){var x=-1.38+k*0.46;if(Math.abs(x)<0.85)continue;
        P(b,bx(0.26,0.62,0.04),0x2b4a5a,x,0.68,0.97);
        var arch=P(b,cy(0.13,0.13,0.04,10),0x2b4a5a,x,1.0,0.97,0,Math.PI/2,0);}
      P(b,bx(0.55,0.85,0.05),0x5b3a1e,0,0.44,0.97);}
    /* giant coin + banknote prop */
    var coin=P(g,cy(0.52,0.52,0.09,lod===0?28:16),GOLD,1.72,0.82,1.35,0,Math.PI/2,0);
    P(g,cy(0.38,0.38,0.1,lod===0?24:14),0xd9a441,1.72,0.82,1.35,0,Math.PI/2,0);
    P(g,bx(0.16,0.55,0.16),0x8d8378,1.72,0.4,1.35);
    if(lod<2){var note=P(g,bx(1.05,0.55,0.04),0xa8d8a8,-1.65,0.72,1.4);note.rotation.z=0.18;
      P(g,cy(0.16,0.16,0.05,14),0x2f8f4e,-1.65,0.72,1.44,0,Math.PI/2,0);}
    K.scatterTrees(g,lod===0?14:6,2.45,2.25,function(x,z){return Math.abs(x)<2.1&&Math.abs(z)<1.75;},seed,lod,0,0.12);
    return{g:g,h:2.55,r:2.55};};
  /* Banyumas Lama: pendopo + wayang screen (gunungan) + banyan */
  B.banyumaslama=function(lod,seed){var g=G(),r=rng(seed||617);
    pad(g,2.6,2.4,0xbfe3a8,seed);
    P(g,bx(4.4,0.1,3.6),0xe9dfc8,0,0.16,0);
    var pd=K.joglo(g,2.1,1.75,0x6b4423,0xf3e5cf,lod,true);pd.position.set(-0.75,0.2,-0.85);
    /* wayang kulit screen with gunungan leaf shape */
    var sc=G(g);sc.position.set(1.35,0.2,0.55);sc.rotation.y=-0.35;
    P(sc,bx(1.65,1.05,0.07),0xfff7ea,0,0.85,0);
    P(sc,bx(1.78,0.09,0.12),0x6b4423,0,1.42,0);P(sc,bx(1.78,0.09,0.12),0x6b4423,0,0.3,0);
    var gun=P(sc,co(0.34,0.95,lod===0?14:8),0xd9a441,0,0.92,0.07);gun.scale.z=0.22;
    P(sc,sp(0.17,10,7),0xb85c40,0,0.62,0.08).scale.z=0.3;
    if(lod<2){[-0.55,0.55].forEach(function(x){
        P(sc,cy(0.035,0.035,0.62,6),0x8a5a34,x,0.55,0.1);
        P(sc,sp(0.11,8,6),0x3a2a1a,x,0.95,0.1).scale.z=0.35;});
      var lamp=P(sc,sp(0.09,8,6),0xfff3c4,0,1.62,0.15);}
    P(g,cy(0.09,0.14,0.9,8),0x6b4a2a,1.9,0.65,-1.45);
    P(g,ic(0.66,lod===0?1:0),0x2f8f4e,1.9,1.45,-1.45);
    if(lod<2)K.house(g,-1.8,1.35,0.95,0.8,0.6,0xfff3e0,0xb85c40,0.25,lod);
    K.scatterTrees(g,lod===0?16:7,2.5,2.3,function(x,z){return Math.abs(x)<2.15&&Math.abs(z)<1.85;},seed,lod,0,0.12);
    return{g:g,h:2.35,r:2.6};};
  /* Masjid Saka Tunggal: tiered tajug roof cut away at front to show the
     ONE central pillar. No date plaque (disputed). */
  B.sakatunggal=function(lod,seed){var g=G(),r=rng(seed||619);
    pad(g,2.55,2.35,0xbfe3a8,seed);
    P(g,bx(3.9,0.12,3.3),0xe9e4d8,0,0.17,0);
    var m=G(g);m.position.set(0,0.22,-0.3);
    /* walls: back + sides only, front open cutaway */
    P(m,bx(2.3,0.95,0.14),0xf3ecdf,0,0.48,-1.05);
    P(m,bx(0.14,0.95,2.2),0xf3ecdf,-1.1,0.48,0);
    P(m,bx(0.14,0.95,2.2),0xf3ecdf,1.1,0.48,0);
    P(m,bx(2.3,0.1,2.3),0xd9c9a8,0,0.06,0);
    /* THE single pillar, thick dark timber, centre */
    P(m,cy(0.17,0.2,1.85,lod===0?16:10),0x4a2e18,0,0.95,0);
    P(m,bx(0.62,0.16,0.62),0x6b4423,0,0.18,0);
    P(m,bx(0.85,0.14,0.85),0x6b4423,0,1.82,0);
    if(lod<2){[0,1,2,3].forEach(function(s2){var a=s2*Math.PI/2+0.78;
      var brace=P(m,bx(0.09,0.85,0.09),0x6b4423,Math.cos(a)*0.42,1.55,Math.sin(a)*0.42);
      brace.rotation.z=Math.cos(a)*0.7;brace.rotation.x=-Math.sin(a)*0.7;});}
    /* tajug tiers, front quarter sliced: use 3/4 cones rotated to opening */
    var yy=0.98,ww=2.95;
    for(var tier=0;tier<3;tier++){var hh=ww*0.36;
      var roof=new THREE.Mesh(new THREE.ConeGeometry(ww*0.72,hh,lod===0?24:12,1,false,Math.PI*0.78,Math.PI*1.44),
        cm(tier%2?0x5b3a1e:0x6b4423));
      roof.position.set(0,yy+hh/2,0);roof.rotation.y=Math.PI/4;m.add(roof);
      yy+=hh*0.7;ww*=0.64;
      if(tier<2){P(m,bx(ww*0.7,0.26,ww*0.7),0xf3ecdf,0,yy+0.08,0);yy+=0.2;}}
    P(m,cy(0.035,0.06,0.36,8),GOLD,0,yy+0.16,0);P(m,sp(0.07,9,7),GOLD,0,yy+0.4,0);
    if(lod<2){var bd=G(g);bd.position.set(1.65,0.2,1.15);
      [[-0.24,-0.19],[0.24,-0.19],[-0.24,0.19],[0.24,0.19]].forEach(function(q){
        P(bd,cy(0.03,0.03,0.52,6),0x6b4423,q[0],0.26,q[1]);});
      P(bd,cy(0.18,0.18,0.52,12),0x8a5a34,0,0.4,0,0,0,Math.PI/2);
      var br=P(bd,new THREE.ConeGeometry(0.52,0.34,4),0x6b4423,0,0.8,0,Math.PI/4);br.scale.z=0.8;}
    K.scatterTrees(g,lod===0?18:8,2.45,2.25,function(x,z){return Math.abs(x)<1.95&&Math.abs(z)<1.75;},seed,lod,0,0.12);
    return{g:g,h:3.15,r:2.55};};
  /* Benteng Van der Wijck: OCTAGONAL red-brick drum, 2 storeys arched
     windows, brick rooflets, courtyard. Shape is the icon. */
  B.vanderwijck=function(lod,seed){var g=G(),r=rng(seed||621);
    pad(g,2.65,2.5,0x9ad56b,seed);
    P(g,cy(2.35,2.45,0.14,lod===0?32:8),0xd9c9a8,0,0.18,0).rotation.y=Math.PI/8;
    var drum=P(g,cy(1.72,1.82,1.35,8),0xa83a2a,0,0.92,0);drum.rotation.y=Math.PI/8;
    var band=P(g,cy(1.8,1.8,0.14,8),0x8a2e20,0,1.02,0);band.rotation.y=Math.PI/8;
    var rim2=P(g,cy(1.86,1.86,0.16,8),0x8a2e20,0,1.66,0);rim2.rotation.y=Math.PI/8;
    /* arched windows two storeys on every face */
    var wins=[];
    for(var f=0;f<8;f++){var a=f/8*6.28+Math.PI/8;
      for(var k=-1;k<=1;k++){var t=k*0.52;
        [0.62,1.28].forEach(function(y){
          wins.push(mtx(Math.cos(a)*1.78-Math.sin(a)*t,y,Math.sin(a)*1.78+Math.cos(a)*t,-a+Math.PI/2,1));});}}
    inst(g,comp(function(n){P(n,bx(0.24,0.4,0.05),0x2e1a12,0,0,0);
      P(n,cy(0.12,0.12,0.05,10),0x2e1a12,0,0.2,0,0,Math.PI/2,0);}),wins);
    /* courtyard + inner brick rooflets */
    P(g,cy(1.05,1.05,0.1,8),0xe9dfc8,0,1.72,0).rotation.y=Math.PI/8;
    for(var i=0;i<8;i++){var a2=i/8*6.28;
      var rl=P(g,new THREE.ConeGeometry(0.42,0.42,4),0xb84a2b,
        Math.cos(a2)*1.32,1.95,Math.sin(a2)*1.32,Math.PI/4);rl.scale.z=0.75;}
    var keep=P(g,bx(0.85,0.55,0.85),0xa83a2a,0,2.0,0);
    var kr=P(g,new THREE.ConeGeometry(0.72,0.55,4),0x8a2e20,0,2.55,0,Math.PI/4);
    /* gates at four sides */
    [0,1,2,3].forEach(function(s2){var a3=s2*Math.PI/2;
      var gt=P(g,bx(0.55,0.85,0.18),0x2e1a12,Math.cos(a3)*1.86,0.62,Math.sin(a3)*1.86);
      gt.rotation.y=-a3+Math.PI/2;});
    if(lod<2)K.flag(g,0,0,3.35,0xff3b30);
    K.scatterTrees(g,lod===0?16:7,2.55,2.4,function(x,z){return Math.hypot(x,z)<2.25;},seed,lod,0,0.12);
    return{g:g,h:3.0,r:2.65};};
  /* Waduk Sempor: curved rockfill dam, reservoir arms between hills */
  B.sempor=function(lod,seed){var g=G(),r=rng(seed||623);
    pad(g,2.65,2.45,0x6fc85a,seed);
    hill(g,1.65,1.05,1.5,0x4f8f46,lod===0?26:13,seed+1,-1.75,-1.15,0.25);
    hill(g,1.55,0.95,1.4,0x57b84a,lod===0?26:13,seed+3,1.85,-1.25,0.25);
    hill(g,1.35,0.8,1.2,0x66b552,lod===0?22:11,seed+5,0.2,-1.9,0.25);
    K.water(g,2.05,1.55,0x1d9fd1,0.2,seed+7,lod).position.set(0,0.2,-0.55);
    /* curved dam crest across the front */
    for(var i=0;i<9;i++){var t=(i/8-0.5)*2,x=t*2.05,z=1.05-Math.abs(t)*0.42;
      var seg=P(g,bx(0.62,0.72,0.55),i%2?0x8d9499:0x7d8489,x,0.52,z);seg.rotation.y=-t*0.42;
      var crest=P(g,bx(0.64,0.09,0.62),0xd9d2c3,x,0.92,z);crest.rotation.y=-t*0.42;}
    if(lod<2){var spill=P(g,bx(0.55,0.75,0.08),0xeaf7ff,0,0.55,1.42);spill.rotation.x=0.35;
      pwBoats(g,lod,[[-1.05,-0.35,0.5,0.75],[0.95,-0.85,-0.6,0.75],[0.25,0.15,1.1,0.65]]);}
    pwPines(g,lod,seed+9,26,2.55,2.35,function(x,z){return z<0.75&&Math.abs(x)<2.2;});
    return{g:g,h:1.85,r:2.65};};
  /* Watu Kelir: upright red chert slab, banded strata, geopark sign */
  B.watukelir=function(lod,seed){var g=G(),r=rng(seed||625);
    pad(g,2.55,2.35,0x8fd46a,seed);
    hill(g,2.3,0.85,1.9,0x66b552,lod===0?26:13,seed+1,0,-0.5,0.22);
    var strata=[0xa83a2a,0xc2543a,0x8a2e20,0xd9764a,0x9a3a2a,0xb84a2b];
    for(var i=0;i<6;i++){var w=1.75-i*0.13,h=0.34;
      var slab=P(g,bx(w,h,0.52-i*0.045),strata[i],(i%2?0.06:-0.05),0.62+i*h,-0.35);
      slab.rotation.z=(i%2?1:-1)*0.035;}
    var cap=P(g,co(0.62,0.55,6),0xa83a2a,0,2.88,-0.35);cap.scale.z=0.45;
    if(lod<2){var rocks=[];for(var k=0;k<(lod===0?26:12);k++){var a=r()*6.28,d=0.9+r()*1.25;
        rocks.push(mtx(Math.cos(a)*d,0.3,Math.sin(a)*d*0.85-0.2,r()*3,0.45+r()*0.7,r(),r(),0.7));}
      inst(g,comp(function(n){P(n,dd(0.22),0xb84a2b,0,0,0);}),rocks,[0xffffff,0xf0c8b0,0xd98a6a]);
      var sign=G(g);sign.position.set(1.55,0.15,1.45);sign.rotation.y=-0.45;
      P(sign,cy(0.04,0.04,0.85,7),0x6b4423,0,0.42,0);
      P(sign,bx(0.95,0.5,0.07),0x0e7c8c,0,1.05,0);
      P(sign,bx(0.8,0.12,0.08),0xffffff,0,1.16,0);P(sign,bx(0.62,0.1,0.08),0xffc531,0,0.94,0);}
    K.scatterTrees(g,lod===0?22:10,2.45,2.25,function(x,z){return Math.abs(x)<1.35&&z<0.6;},seed,lod,0.25,0.12);
    return{g:g,h:3.15,r:2.55};};
  /* Goa Jatijajar: karst cliff, dark cave arch, stalactite teeth, GIANT
     dinosaur statue spouting sendang water (mandatory landmark) */
  B.jatijajar=function(lod,seed){var g=G(),r=rng(seed||627);
    pad(g,2.65,2.45,0x8fd46a,seed);
    hill(g,2.45,1.95,1.55,0xc7b79a,lod===0?34:17,seed+1,0,-1.05,0.34);
    hill(g,1.6,1.3,1.2,0xb8a88a,lod===0?26:13,seed+3,-1.65,-0.7,0.32);
    hill(g,1.5,1.15,1.1,0xd0be9e,lod===0?26:13,seed+5,1.7,-0.75,0.32);
    var mouth=P(g,sp(0.78,16,12),0x1e150e,0,0.85,0.28);mouth.scale.set(0.95,1.2,0.45);
    var lip=P(g,tor(0.74,0.13,7,lod===0?26:14),0xa89478,0,0.88,0.42);lip.scale.y=1.22;
    for(var i=0;i<(lod===0?9:5);i++){var x=(i/((lod===0?9:5)-1)-0.5)*1.25;
      var tooth=P(g,co(0.09,0.42-(Math.abs(x)*0.22),7),0xe9dfc8,x,1.62-Math.abs(x)*0.35,0.48);
      tooth.rotation.x=Math.PI;}
    if(lod<2)for(var s2=0;s2<5;s2++){var st=P(g,co(0.08,0.34,7),0xd9c9a8,-0.5+s2*0.25,0.3,0.55);}
    K.water(g,1.25,0.8,0x2bb8a6,0.16,seed+7,lod).position.set(0.35,0.16,1.55);
    /* dinosaur statue in front, water from its mouth */
    var dino=G(g);dino.position.set(-1.35,0.14,1.05);dino.rotation.y=0.55;
    var DC=0x7a8a6a,DD=0x5f7052;
    var body=P(dino,sp(0.52,16,11),DC,0,0.72,0);body.scale.set(1.45,0.95,0.78);
    var neck=P(dino,cy(0.14,0.2,0.85,11),DC,0.72,1.15,0);neck.rotation.z=-0.55;
    var head=P(dino,sp(0.27,13,9),DC,1.08,1.52,0);head.scale.set(1.4,0.78,0.72);
    P(dino,bx(0.42,0.13,0.3),DD,1.38,1.42,0);
    [-1,1].forEach(function(sd){P(dino,sp(0.045,7,5),0x1e1e1e,1.16,1.62,sd*0.17);
      for(var spk=0;spk<4;spk++)P(dino,co(0.07,0.2,6),DD,-0.45+spk*0.32,1.22-spk*0.05,0);});
    var tail=P(dino,cy(0.05,0.17,1.15,9),DC,-0.95,0.62,0);tail.rotation.z=1.05;
    [[0.42,0.24],[0.42,-0.24],[-0.45,0.24],[-0.45,-0.24]].forEach(function(q){
      P(dino,cy(0.11,0.13,0.62,9),DD,q[0],0.31,q[1]);});
    var jet=P(dino,bx(0.06,0.85,0.06),0xeaf7ff,1.62,0.95,0);jet.rotation.z=0.5;
    P(dino,sp(0.16,9,6),0xffffff,1.86,0.55,0).scale.y=0.55;
    pwPines(g,lod,seed+9,26,2.55,2.35,function(x,z){return Math.abs(x)<2.05&&z<1.75;});
    return{g:g,h:2.7,r:2.65};};
  /* Pantai Menganti: white bay, green karst headlands, cliff path, boats,
     lighthouse on the south hill */
  B.menganti=function(lod,seed){var g=G(),r=rng(seed||629);
    pwBeach(g,lod,seed,0xffffff,0x0e8aa8,true);
    hill(g,1.35,1.5,1.25,0x4f8f46,lod===0?28:14,seed+1,-1.85,-1.05,0.3);
    hill(g,1.45,1.7,1.3,0x3f8f46,lod===0?28:14,seed+3,1.95,-0.95,0.3);
    hill(g,0.95,0.95,0.9,0xc7b79a,lod===0?22:11,seed+5,-2.05,0.55,0.34);
    /* cliff path zigzag + viewpoint */
    if(lod<2)for(var i=0;i<5;i++){var step=P(g,bx(0.85,0.06,0.3),0xe9dfc8,
      1.95-(i%2?0.35:-0.1),0.55+i*0.3,-0.35+i*0.08);step.rotation.y=(i%2?0.5:-0.5);}
    var lh=G(g);lh.position.set(2.05,1.55,-1.25);
    P(lh,cy(0.17,0.24,1.25,lod===0?16:10),0xffffff,0,0.62,0);
    P(lh,cy(0.2,0.21,0.34,14),0xff5a3c,0,0.92,0);
    P(lh,cy(0.15,0.15,0.24,12),0x2b3a42,0,1.36,0);
    P(lh,co(0.22,0.3,10),0xc2410c,0,1.62,0);
    P(lh,sp(0.09,9,7),0xffc531,0,1.36,0);
    pwBoats(g,lod,[[-0.95,1.15,0.5],[0.35,1.55,-0.4],[1.25,1.05,0.9],[-1.65,1.7,-0.2]]);
    if(lod<2){K.umbrella(g,-0.7,-0.25,0xff5a3c);K.umbrella(g,0.15,-0.35,0xffc531);
      K.umbrella(g,0.95,-0.2,0x12b5a5);}
    pwPines(g,lod,seed+7,20,2.5,1.5,function(x,z){return z>-0.75;});
    return{g:g,h:3.35,r:2.65};};
  /* Pantai Karangbolong: HOLED coral rock arch, swiftlet cave, Sagara
     View deck on hill, surf at base */
  B.karangbolong=function(lod,seed){var g=G(),r=rng(seed||631);
    pwBeach(g,lod,seed,0xf6dc9f,0x0e8aa8,true);
    hill(g,1.7,1.35,1.35,0x57b84a,lod===0?28:14,seed+1,1.65,-1.35,0.28);
    /* holed rock: two pillars + lintel, hole reads from front */
    var rockC=0x8a7a68;
    var p1=P(g,cy(0.52,0.72,1.85,lod===0?18:10),rockC,-1.05,1.0,0.55);p1.rotation.z=0.14;
    var p2=P(g,cy(0.48,0.68,1.75,lod===0?18:10),0x7a6a58,0.55,0.95,0.55);p2.rotation.z=-0.12;
    var lintel=P(g,sp(0.95,lod===0?20:11,lod===0?13:7),rockC,-0.25,1.98,0.55);
    lintel.scale.set(1.55,0.62,0.78);
    var lumps=[];for(var k=0;k<(lod===0?30:14);k++){var a=r()*6.28;
      lumps.push(mtx(-0.25+Math.cos(a)*1.25,1.95+Math.sin(a)*0.42,0.55+(r()-0.5)*0.55,r()*3,0.55+r()*0.7,r(),r(),0.7));}
    inst(g,comp(function(n){P(n,ic(0.17,1),0x9a8a76,0,0,0);}),lumps,[0xffffff,0xe8dcc8,0xcbb490]);
    var cave=P(g,sp(0.42,12,9),0x241a12,-1.85,0.55,-0.55);cave.scale.set(0.9,1.1,0.45);
    /* Sagara View deck */
    var deck=G(g);deck.position.set(1.65,1.42,-1.35);
    P(deck,bx(1.35,0.09,0.95),0xa8794a,0,0,0);
    [-1,1].forEach(function(sd){P(deck,bx(1.35,0.05,0.05),0xffffff,0,0.42,sd*0.45);
      for(var kk=0;kk<5;kk++)P(deck,cy(0.025,0.025,0.42,6),0xffffff,-0.6+kk*0.3,0.21,sd*0.45);});
    if(lod<2){P(deck,bx(0.5,0.07,0.34),0xffc531,-0.3,0.16,0);
      var umb=P(deck,co(0.42,0.2,9),0xff5a3c,0.38,0.72,0.1);
      P(deck,cy(0.02,0.02,0.62,6),0xffffff,0.38,0.36,0.1);}
    pwBoats(g,lod,[[1.35,1.45,-0.5],[2.0,0.95,0.6]]);
    pwPines(g,lod,seed+5,18,2.5,1.6,function(x,z){return z>-0.9;});
    return{g:g,h:2.75,r:2.65};};
  /* Pantai Suwuk-Logending: long grey beach, limestone ends, mangrove */
  B.suwuk=function(lod,seed){var g=G(),r=rng(seed||633);
    pwBeach(g,lod,seed,0xb8b0a4,0x0e8aa8,true);
    hill(g,1.25,1.25,1.1,0xc7b79a,lod===0?26:13,seed+1,-2.0,-1.0,0.32);
    hill(g,1.35,1.4,1.15,0xb8a88a,lod===0?26:13,seed+3,2.05,-1.05,0.32);
    P(g,ic(0.42,lod===0?1:0),0x5cc45a,-2.0,1.35,-1.0);
    P(g,ic(0.46,lod===0?1:0),0x4fb552,2.05,1.5,-1.05);
    pwMangrove(g,lod,seed+5,[[-1.35,-0.75],[1.3,-0.8],[0.1,-1.15]]);
    pwBoats(g,lod,[[-0.75,1.3,0.4],[0.65,1.6,-0.5],[1.55,1.15,0.8]]);
    if(lod<2){for(var i=0;i<4;i++)K.house(g,-1.35+i*0.9,-1.72,0.68,0.58,0.45,
        [0xfff3e0,0xffe0b2,0xe3f2fd,0xfce7f3][i],0xb85c40,(i-1.5)*0.1,lod);
      K.umbrella(g,-0.35,-0.3,0xffc531);K.umbrella(g,0.55,-0.4,0xff5a3c);}
    return{g:g,h:2.15,r:2.65};};
  /* Benteng Pendem: PENTAGON plan, moat ring + bridge, grass mound roofs,
     cannon row, brick vault mouths. Low and half-buried, never tall. */
  B.pendem=function(lod,seed){var g=G(),r=rng(seed||635);
    pad(g,2.7,2.55,0x8fd46a,seed);
    var moat=P(g,cy(2.42,2.42,0.12,5),WATER(0x2b8aa8),0,0.16,0);moat.rotation.y=Math.PI/5;
    var bank=P(g,cy(2.08,2.18,0.3,5),0x6fbf4a,0,0.3,0);bank.rotation.y=Math.PI/5;
    var wall=P(g,cy(1.88,1.98,0.5,5),0xa84a38,0,0.55,0);wall.rotation.y=Math.PI/5;
    var inner=P(g,cy(1.62,1.62,0.14,5),0x9ad56b,0,0.84,0);inner.rotation.y=Math.PI/5;
    /* grass mound roofs over buried barracks */
    [[-0.85,-0.55,0.3],[0.8,-0.6,-0.25],[-0.7,0.55,-0.4],[0.75,0.5,0.45],[0,-0.05,0.1]].forEach(function(q){
      var mound=P(g,sp(0.58,lod===0?18:10,lod===0?11:6),0x57b84a,q[0],0.92,q[1]);
      mound.scale.set(1.35,0.55,0.85);mound.rotation.y=q[2];
      var vault=P(g,cy(0.2,0.2,0.08,12),0x2e1a12,q[0]+Math.sin(q[2])*0.62,0.86,q[1]+Math.cos(q[2])*0.62,0,Math.PI/2,0);});
    /* cannon row on the seaward rampart */
    [-0.95,-0.32,0.32,0.95].forEach(function(x){
      var can=P(g,cy(0.07,0.1,0.62,10),0x2b2b2b,x,0.98,1.62);can.rotation.x=Math.PI/2-0.18;
      P(g,sp(0.11,8,6),0x4a4a4a,x-0.14,0.84,1.42);P(g,sp(0.11,8,6),0x4a4a4a,x+0.14,0.84,1.42);});
    /* bridge over moat + gate */
    P(g,bx(0.62,0.09,1.05),0xa8794a,0,0.42,2.28);
    [-1,1].forEach(function(sd){P(g,bx(0.05,0.05,1.05),0x8a5a34,sd*0.3,0.72,2.28);});
    var gt=K.gapura(g,0.62,0xa84a38,lod,false);gt.position.set(0,0.3,1.78);
    pwMangrove(g,lod,seed+5,[[-2.15,1.35],[2.2,1.25],[-2.3,-0.9]]);
    K.scatterTrees(g,lod===0?16:7,2.6,2.45,function(x,z){return Math.hypot(x,z)<2.35;},seed,lod,0,0.12);
    return{g:g,h:1.55,r:2.7};};
  /* Pantai Teluk Penyu: dark volcanic sand arc, boats, warung row */
  B.telukpenyu=function(lod,seed){var g=G(),r=rng(seed||637);
    pwBeach(g,lod,seed,0x4a3f38,0x0e7a9e,true);
    P(g,bx(4.7,0.09,0.55),0x9aa0a6,0,0.2,-0.85);
    pwBoats(g,lod,[[-1.6,1.05,0.4],[-0.55,1.5,-0.35],[0.55,1.1,0.7],[1.55,1.55,-0.55],[0.05,2.0,0.1]]);
    if(lod<2){for(var i=0;i<5;i++){var x=-1.85+i*0.93;
        K.house(g,x,-1.62,0.76,0.62,0.5,[0xfff3e0,0xffe0b2,0xe3f2fd,0xfce7f3,0xd9f2e2][i],
          [0xff5a3c,0x0e7c8c,0xf59e0b,0xdb2777,0x12b76a][i],(i-2)*0.07,lod);
        K.umbrella(g,x+0.3,-0.35,[0xff5a3c,0xffc531,0x12b5a5,0xffffff,0xf472b6][i]);}
      K.lamp(g,-1.4,-0.85,0.85);K.lamp(g,0,-0.85,0.85);K.lamp(g,1.4,-0.85,0.85);}
    K.palm(g,-2.15,-1.05,0.85,lod);K.palm(g,2.2,-1.1,0.8,lod);
    return{g:g,h:1.65,r:2.65};};
  /* Pulau Nusakambangan: long forested ridge island, white east coves,
     tiny Karang Bolong fort. Exterior only. */
  B.nusakambangan=function(lod,seed){var g=G(),r=rng(seed||639);
    seaPatch(g,2.75,2.35,0x0e7a9e,lod,seed+2);
    P(g,ext(shp(blob(30,2.45,1.05,0.14,seed)),0.14,0.05,2),0xf6dc9f,0,0.03,0);
    hill(g,2.25,1.05,0.92,0x2e7d46,lod===0?34:17,seed+1,-0.15,-0.1,0.2);
    hill(g,1.35,0.78,0.78,0x357f47,lod===0?26:13,seed+3,1.25,0.05,0.22);
    hill(g,1.05,0.62,0.68,0x2f8f4e,lod===0?24:12,seed+5,-1.65,0.12,0.22);
    var foam=P(g,tor(1.55,0.045,4,lod===0?44:22,Math.PI),cm(0xffffff));
    foam.rotation.x=Math.PI/2;foam.scale.set(1.62,0.72,1);foam.position.set(0,0.12,0.55);g.add(foam);
    /* tiny fort at east end */
    var fort=G(g);fort.position.set(2.05,0.42,0.42);
    P(fort,bx(0.62,0.34,0.5),0xa84a38,0,0.17,0);
    [[-0.3,-0.24],[0.3,-0.24],[-0.3,0.24],[0.3,0.24]].forEach(function(q){
      P(fort,cy(0.1,0.12,0.5,8),0x8a3a2c,q[0],0.25,q[1]);});
    if(lod<2)P(fort,co(0.3,0.3,4),0x6b4423,0,0.55,0,Math.PI/4);
    pwBoats(g,lod,[[-1.35,1.55,0.5,0.75],[0.85,1.7,-0.4,0.75]]);
    K.scatterTrees(g,lod===0?44:18,2.35,0.95,function(x,z){return Math.abs(z)>0.85;},seed,lod,0.3,0.55);
    return{g:g,h:1.95,r:2.75};};
  /* Segara Anakan / Kampung Laut: mangrove channel maze, mudflats,
     stilt-house heritage cluster, compreng boats */
  B.segaraanakan=function(lod,seed){var g=G(),r=rng(seed||641);
    pad(g,2.7,2.5,0x8a7a5e,seed);
    K.water(g,2.45,2.15,0x7fc4b2,0.14,seed+2,lod);
    var mud=[[-1.5,-1.2,1.15],[1.45,-1.3,1.0],[-1.7,1.15,1.05],[1.6,1.25,1.2],[0,-1.75,0.95]];
    mud.forEach(function(q,i){var m=P(g,cy(q[2],q[2]*1.08,0.16,lod===0?22:12),
      i%2?0x9a8a6a:0x8a7a5e,q[0],0.2,q[1]);m.scale.z=0.78;});
    pwMangrove(g,lod,seed+4,[[-1.5,-1.2],[1.45,-1.3],[-1.7,1.15],[1.6,1.25],[0,-1.75],[-0.2,1.8]]);
    /* stilt houses on tall posts */
    [[-0.75,0.15,0.2],[0.15,-0.35,-0.15],[0.95,0.35,0.35],[-0.25,0.85,-0.3]].forEach(function(q,i){
      var hse=G(g);hse.position.set(q[0],0,q[1]);hse.rotation.y=q[2];
      [[-0.3,-0.24],[0.3,-0.24],[-0.3,0.24],[0.3,0.24]].forEach(function(p2){
        P(hse,cy(0.035,0.04,0.95,6),0x6b4a2a,p2[0],0.48,p2[1]);});
      P(hse,bx(0.85,0.07,0.68),0xa8794a,0,0.98,0);
      P(hse,bx(0.72,0.5,0.58),[0xfff3e0,0xffe0b2,0xe3f2fd,0xfce7f3][i],0,1.27,0);
      var rf=P(hse,new THREE.ConeGeometry(0.62,0.42,4),0x8a5a34,0,1.72,0,Math.PI/4);
      rf.scale.z=0.82;});
    pwBoats(g,lod,[[-1.25,0.75,0.9,0.8],[1.35,-0.55,-0.7,0.8],[0.45,1.65,0.2,0.7]]);
    return{g:g,h:2.15,r:2.7};};
  /* Kilang Pertamina RU IV: white tank farm, stacks, pipe racks */
  B.pertamina=function(lod,seed){var g=G(),r=rng(seed||643);
    pad(g,2.65,2.45,0xc9ccd1,seed);
    P(g,bx(4.6,0.1,3.8),0xb8bcc0,0,0.16,0);
    var tanks=[[-1.55,-0.95,0.62],[-0.35,-1.15,0.72],[0.95,-1.0,0.58],[-1.7,0.45,0.55],
      [-0.55,0.3,0.66],[0.75,0.45,0.52],[1.85,-0.25,0.48]];
    tanks.forEach(function(q,i){
      P(g,cy(q[2],q[2],0.72,lod===0?26:14),0xf4f6f8,q[0],0.58,q[1]);
      P(g,cy(q[2]*0.96,q[2],0.14,lod===0?26:14),0xdfe6ea,q[0],1.0,q[1]);
      P(g,tor(q[2],0.035,5,lod===0?30:16),cm(0xff8a3c),q[0],0.82,q[1]).rotation.x=Math.PI/2;});
    [[1.95,-1.45,2.5],[1.45,-1.6,2.05],[-2.05,-1.5,1.8]].forEach(function(q){
      P(g,cy(0.13,0.19,q[2],lod===0?16:10),0xe8ecef,q[0],0.2+q[2]/2,q[1]);
      P(g,cy(0.145,0.145,0.3,12),0xff5a3c,q[0],0.2+q[2]-0.18,q[1]);
      if(lod<2)steamPuffs(g,q[0],0.45+q[2],q[1],lod===0?4:2,lod,0.6);});
    if(lod<2){for(var i=0;i<6;i++){var x=-1.9+i*0.72;
        P(g,bx(0.09,0.62,0.09),0x8d9499,x,0.52,1.45);}
      P(g,bx(4.0,0.09,0.3),0xaab0b5,0,0.88,1.45);
      P(g,bx(4.0,0.07,0.16),0xff8a3c,0,0.72,1.45);
      var tower=P(g,bx(0.55,1.7,0.55),0xdfe6ea,1.9,1.05,0.95);
      P(g,cy(0.2,0.24,0.7,12),0xc9d4da,1.9,2.2,0.95);}
    return{g:g,h:3.15,r:2.65};};
  /* Muara Serayu & Widarapayung: river ribbon meeting surf, sand bar,
     long straight beach */
  B.widarapayung=function(lod,seed){var g=G(),r=rng(seed||645);
    pwBeach(g,lod,seed,0x8a7a68,0x0e8aa8,true);
    var river=P(g,bx(0.85,0.06,3.1),WATER(0x6a9a6a),-0.55,0.2,-0.55);river.rotation.y=0.32;
    var river2=P(g,bx(0.6,0.06,1.7),WATER(0x35a8b8),-0.05,0.19,1.05);river2.rotation.y=-0.22;
    var bar=P(g,sp(0.85,lod===0?18:10,lod===0?11:6),0xd9c9a8,0.75,0.16,1.15);
    bar.scale.set(1.7,0.22,0.55);bar.rotation.y=-0.35;
    pwBoats(g,lod,[[-1.55,1.45,0.5],[1.65,1.65,-0.5],[-0.35,2.0,0.9,0.75]]);
    if(lod<2){for(var i=0;i<4;i++)K.house(g,-1.95+i*0.85,-1.78,0.66,0.56,0.45,
        [0xfff3e0,0xffe0b2,0xe3f2fd,0xd9f2e2][i],0xb85c40,(i-1.5)*0.08,lod);
      K.umbrella(g,1.25,-0.35,0xff5a3c);K.umbrella(g,1.95,-0.5,0xffc531);}
    K.palm(g,-2.2,-1.15,0.9,lod);K.palm(g,2.25,-1.2,0.85,lod);K.palm(g,1.55,-1.55,0.75,lod);
    return{g:g,h:1.7,r:2.65};};
  /* Guci Pancuran 13: THIRTEEN spouts, terraced stone pools, clear water,
     pine backdrop, villa roofs. Mirror of Baturraden, count differs. */
  B.guci=function(lod,seed){var g=G(),r=rng(seed||701);
    pad(g,2.65,2.45,0x57b84a,seed);
    pwSpouts(g,13,0x7a8a72,0x35d0dc,lod,seed);
    if(lod<2){[[-2.0,1.35,0xfff3e0],[2.05,1.3,0xffe0b2],[-2.15,-0.35,0xe3f2fd]].forEach(function(q,i){
        K.house(g,q[0],q[1],0.9,0.78,0.58,q[2],0x7c2d12,(i-1)*0.3,lod);});
      var gp=K.gapura(g,0.75,0x0e7c8c,lod,false);gp.position.set(0,0.12,2.05);}
    pwPines(g,lod,seed+11,42,2.6,2.4,function(x,z){return Math.abs(x)<2.05&&z>-1.95&&z<1.65;});
    return{g:g,h:2.7,r:2.65};};
  /* Curug Cantel: single tall fall in narrow green cliff slot */
  B.cantel=function(lod,seed){var g=G(),r=rng(seed||703);
    pad(g,2.6,2.4,0x4fa24e,seed);
    pwFallCliff(g,lod,seed,[[0,0.62,2.45]],0x3f6b42,0x2bb8a6);
    pwPines(g,lod,seed+7,40,2.55,2.35,function(x,z){return Math.abs(x)<1.95&&z<1.9;});
    if(lod<2)steamPuffs(g,0,0.6,0.8,lod===0?4:2,lod,0.65);
    return{g:g,h:3.15,r:2.6};};
  /* Bukit Bintang & Baron Hill: hilltop deck, glass bridge span, tents */
  B.baronhill=function(lod,seed){var g=G(),r=rng(seed||705);
    pad(g,2.65,2.45,0x6fc85a,seed);
    hill(g,1.65,1.35,1.5,0x4f8f46,lod===0?30:15,seed+1,-1.15,-0.55,0.24);
    hill(g,1.35,1.05,1.3,0x57b84a,lod===0?26:13,seed+3,1.65,0.75,0.24);
    var deck=G(g);deck.position.set(-1.15,1.42,-0.55);
    P(deck,bx(1.7,0.09,1.25),0xa8794a,0,0,0);
    [-1,1].forEach(function(sd){P(deck,bx(1.7,0.05,0.05),0xffffff,0,0.44,sd*0.6);
      for(var k=0;k<6;k++)P(deck,cy(0.025,0.025,0.44,6),0xffffff,-0.75+k*0.3,0.22,sd*0.6);});
    /* glass bridge to the second hill */
    var br=G(g);br.position.set(0.28,1.62,0.12);br.rotation.y=-0.42;
    P(br,bx(2.9,0.07,0.62),WATER(0x9fe8f2),0,0,0);
    [-1,1].forEach(function(sd){P(br,bx(2.9,0.05,0.05),0xffffff,0,0.46,sd*0.3);
      P(br,bx(2.9,0.3,0.03),WATER(0xc9f2fa),0,0.24,sd*0.3);});
    [[-1.45,0],[1.45,0]].forEach(function(q){
      P(br,cy(0.09,0.12,1.05,9),0x8d9499,q[0],-0.55,q[1]);});
    if(lod<2){[[-1.95,1.45,0xff8a3c],[-1.15,1.75,0x2b7fe0],[1.95,-1.25,0xffc531]].forEach(function(q){
        var tent=P(g,co(0.42,0.62,4),q[2],q[0],0.45,q[1],Math.PI/4);tent.scale.z=0.85;
        P(g,bx(0.2,0.3,0.04),0x2e2e2e,q[0],0.32,q[1]+0.3);});
      var star=P(g,sp(0.16,10,7),0xffc531,-1.15,2.35,-0.55);star.scale.set(1,1.5,0.35);
      P(g,cy(0.025,0.03,0.65,6),0xffffff,-1.15,1.95,-0.55);
      K.lamp(g,1.65,1.75,0.85);}
    pwPines(g,lod,seed+9,30,2.55,2.35,function(x,z){
      return Math.hypot(x+1.15,z+0.55)<1.45||Math.hypot(x-1.65,z-0.75)<1.25;});
    return{g:g,h:2.65,r:2.65};};
  /* Waduk Cacaban: dam crest, reservoir, floating stalls + boats */
  B.cacaban=function(lod,seed){var g=G(),r=rng(seed||707);
    pad(g,2.65,2.45,0x8fd46a,seed);
    hill(g,1.6,0.95,1.4,0x66b552,lod===0?26:13,seed+1,-1.85,-1.3,0.24);
    hill(g,1.5,0.85,1.3,0x57b84a,lod===0?26:13,seed+3,1.95,-1.35,0.24);
    K.water(g,2.15,1.6,0x1d9fd1,0.2,seed+5,lod).position.set(0,0.2,-0.45);
    for(var i=0;i<9;i++){var t=(i/8-0.5)*2,x=t*2.1,z=1.15-Math.abs(t)*0.35;
      var seg=P(g,bx(0.62,0.6,0.52),i%2?0x9aa0a6:0x8d9499,x,0.46,z);seg.rotation.y=-t*0.38;
      var crest=P(g,bx(0.64,0.09,0.6),0xe9dfc8,x,0.8,z);crest.rotation.y=-t*0.38;}
    /* floating food stalls */
    [[-1.05,-0.15,0xff5a3c],[0.15,-0.75,0xf59e0b],[1.15,-0.2,0x12b76a]].forEach(function(q){
      P(g,bx(0.95,0.12,0.7),0xa8794a,q[0],0.3,q[1]);
      [[-0.38,-0.26],[0.38,-0.26],[-0.38,0.26],[0.38,0.26]].forEach(function(p2){
        P(g,cy(0.025,0.025,0.5,6),0x8a5a34,q[0]+p2[0],0.58,q[1]+p2[1]);});
      var rf=P(g,new THREE.ConeGeometry(0.72,0.4,4),q[2],q[0],1.02,q[1],Math.PI/4);
      rf.scale.z=0.75;});
    pwBoats(g,lod,[[-1.65,0.65,0.6,0.7],[1.7,0.55,-0.7,0.7]]);
    K.scatterTrees(g,lod===0?20:9,2.55,2.35,function(x,z){return z<0.85&&Math.abs(x)<2.25;},seed,lod,0.2,0.12);
    return{g:g,h:1.7,r:2.65};};
  /* Alun-alun Tegal + Masjid Agung: square, dancing fountain, mosque
     tiered roof + minaret west side, Tegal Bahari letter blocks */
  B.alunaluntegal=function(lod,seed){var g=G(),r=rng(seed||709);
    pad(g,2.65,2.45,0x9ad56b,seed);
    P(g,bx(4.6,0.1,3.9),0x8fd46a,0,0.16,0);
    P(g,cy(0.95,1.05,0.22,lod===0?28:16),0xd9d2c3,0.55,0.3,0.35);
    P(g,cy(0.82,0.82,0.08,lod===0?28:16),WATER(0x35c4d6),0.55,0.44,0.35);
    P(g,cy(0.09,0.13,0.55,9),0xffffff,0.55,0.68,0.35);
    for(var i=0;i<(lod===0?10:6);i++){var a=i/(lod===0?10:6)*6.28;
      var jet=P(g,bx(0.045,0.72,0.045),0xeaf7ff,0.55+Math.cos(a)*0.34,0.82,0.35+Math.sin(a)*0.34);
      jet.rotation.z=Math.cos(a)*0.55;jet.rotation.x=-Math.sin(a)*0.55;}
    /* mosque west */
    var m=G(g);m.position.set(-1.72,0.2,-0.85);
    P(m,bx(1.55,0.85,1.45),0xffffff,0,0.43,0);
    if(lod<2)for(var k=0;k<4;k++)P(m,bx(0.2,0.45,0.04),0x0e7c8c,-0.55+k*0.37,0.45,0.74);
    K.tajug(m,1.95,3,0x0a6b3c,0.85,lod);
    var min=G(g);min.position.set(-2.35,0.2,0.35);
    P(min,cy(0.14,0.19,2.15,lod===0?14:9),0xffffff,0,1.08,0);
    P(min,cy(0.24,0.24,0.1,12),0xe5e0d3,0,1.72,0);
    P(min,co(0.2,0.55,10),0x0a6b3c,0,2.42,0);
    P(min,sp(0.06,8,6),GOLD,0,2.76,0);
    /* letter blocks row (abstract, no text geometry) */
    var cols=[0xff5a3c,0xffc531,0x12b5a5,0x2b7fe0,0xdb2777,0x12b76a];
    for(var b2=0;b2<6;b2++){var blk=P(g,bx(0.34,0.62,0.16),cols[b2],-0.35+b2*0.44,0.52,1.72);
      blk.rotation.y=(b2-2.5)*0.06;}
    if(lod<2){K.flag(g,2.15,-1.6,1.6,0xff3b30);
      for(var j=0;j<5;j++)K.lamp(g,-1.6+j*0.85,1.15,0.8);}
    K.scatterTrees(g,lod===0?16:7,2.55,2.35,function(x,z){return Math.abs(x)<2.25&&Math.abs(z)<1.95;},seed,lod,0,0.12);
    return{g:g,h:2.95,r:2.65};};
  /* Monumen Bahari: warship-shaped base, tank, Nomad plane on plinth,
     cannon, torpedo. All required. */
  B.monumenbahari=function(lod,seed){var g=G(),r=rng(seed||711);
    pad(g,2.7,2.5,0xf6dc9f,seed);
    seaPatch(g,2.7,1.5,0x7fc4c9,lod,seed+2).position.set(0,0.08,1.55);
    P(g,bx(4.8,0.12,2.6),0xe9dfc8,0,0.17,-0.55);
    /* warship hull monument */
    var ship=G(g);ship.position.set(-0.55,0.22,-0.75);ship.rotation.y=0.32;
    var hull=P(ship,cy(0.42,0.3,3.1,lod===0?18:10),0x5a6b7a,0,0.42,0,0,0,Math.PI/2);
    hull.scale.z=0.72;
    var bow=P(ship,co(0.42,0.95,lod===0?16:9),0x5a6b7a,2.0,0.42,0,0,0,-Math.PI/2);bow.scale.z=0.72;
    P(ship,bx(2.5,0.14,0.72),0x8d9aa6,-0.15,0.86,0);
    P(ship,bx(0.85,0.55,0.6),0xe8ecef,-0.55,1.18,0);
    P(ship,cy(0.03,0.04,1.15,7),0x4a5a68,-0.55,1.95,0);
    P(ship,bx(0.55,0.06,0.06),0x4a5a68,-0.55,2.25,0);
    var gun=P(ship,cy(0.06,0.08,0.95,9),0x2b3a42,1.05,1.12,0);gun.rotation.z=Math.PI/2-0.22;
    P(ship,cy(0.24,0.28,0.3,12),0x6b7c8c,0.85,0.98,0);
    if(lod<2)for(var k=0;k<7;k++)P(ship,cy(0.055,0.055,0.04,9),0xfff3c4,
      -1.25+k*0.42,0.52,0.31,0,Math.PI/2,0);
    /* Nomad plane on plinth */
    var pl=G(g);pl.position.set(1.72,0.22,0.75);pl.rotation.y=-0.65;
    P(pl,bx(0.5,0.85,0.5),0xd9d2c3,0,0.43,0);
    var fus=P(pl,cy(0.17,0.13,1.55,lod===0?16:10),0xffffff,0,1.22,0,0,0,Math.PI/2);
    var nose=P(pl,co(0.17,0.42,12),0x2b7fe0,0.98,1.22,0,0,0,-Math.PI/2);
    var wing=P(pl,bx(0.42,0.05,1.85),0xe8ecef,0.05,1.38,0);
    P(pl,bx(0.3,0.05,0.85),0xe8ecef,-0.78,1.3,0);
    var fin=P(pl,bx(0.34,0.42,0.05),0x2b7fe0,-0.8,1.52,0);
    [-1,1].forEach(function(sd){P(pl,cy(0.11,0.11,0.34,10),0x5a6b7a,0.18,1.22,sd*0.52,0,0,Math.PI/2);
      var prop=P(pl,bx(0.04,0.62,0.09),0x2b2b2b,0.42,1.22,sd*0.52);});
    /* tank */
    var tank=G(g);tank.position.set(-1.85,0.22,1.05);tank.rotation.y=0.5;
    P(tank,bx(1.05,0.34,0.62),0x4a5c42,0,0.34,0);
    [-1,1].forEach(function(sd){var tr=P(tank,bx(1.2,0.3,0.2),0x2e2e2e,0,0.17,sd*0.34);
      for(var w2=0;w2<4;w2++)P(tank,cy(0.11,0.11,0.05,10),0x5a6b52,-0.42+w2*0.28,0.17,sd*0.45,0,Math.PI/2,0);});
    P(tank,cy(0.3,0.36,0.3,12),0x556b4c,-0.08,0.66,0);
    var barrel=P(tank,cy(0.045,0.055,1.05,9),0x3a4a36,0.55,0.72,0);barrel.rotation.z=Math.PI/2-0.1;
    /* cannon + torpedo */
    if(lod<2){var can=G(g);can.position.set(0.55,0.22,1.55);can.rotation.y=-0.4;
      P(can,bx(0.62,0.24,0.42),0x6b7c8c,0,0.24,0);
      var cb=P(can,cy(0.06,0.09,0.95,10),0x2b3a42,0.32,0.52,0);cb.rotation.z=Math.PI/2-0.3;
      var torp=P(g,cy(0.13,0.13,1.25,12),0x9aa6b2,1.85,0.42,-1.55,0,0,Math.PI/2);
      P(g,co(0.13,0.34,10),0xff5a3c,2.62,0.42,-1.55,0,0,-Math.PI/2);
      P(g,bx(0.5,0.3,0.3),0xd9d2c3,1.85,0.2,-1.55);}
    K.palm(g,-2.3,-1.7,0.85,lod);K.palm(g,2.35,1.85,0.8,lod);
    return{g:g,h:2.85,r:2.7};};
  /* Pantai Alam Indah: calm straight beach, promenade, shade trees.
     NO surf foam (north coast). */
  B.pai=function(lod,seed){var g=G(),r=rng(seed||713);
    pwBeach(g,lod,seed,0xf2e3b4,0x7fc4c9,false);
    P(g,bx(4.8,0.09,0.6),0xd9d2c3,0,0.2,-0.95);
    pwCemara(g,lod,[[-2.0,-1.5],[-1.2,-1.6],[-0.35,-1.5],[0.5,-1.6],[1.35,-1.5],[2.1,-1.6]]);
    pwBoats(g,lod,[[-1.35,1.35,0.4],[0.25,1.7,-0.4],[1.6,1.3,0.8]]);
    if(lod<2){for(var i=0;i<5;i++){K.umbrella(g,-1.7+i*0.85,-0.35,
        [0xff5a3c,0xffc531,0x12b5a5,0xffffff,0xf472b6][i]);
        K.lamp(g,-1.7+i*0.85,-0.95,0.85);}
      var gate=K.gapura(g,0.85,0x0e7c8c,lod,false);gate.position.set(0,0.14,-1.95);}
    return{g:g,h:2.05,r:2.65};};
  /* Teh poci + warteg: giant clay poci + cup, rock sugar, warteg stall
     with bench + glass case. Icon prop cluster. */
  B.tehpoci=function(lod,seed){var g=G(),r=rng(seed||715);
    pad(g,2.6,2.4,0xe9dfc8,seed);
    P(g,bx(4.5,0.1,3.7),0xd9c9a8,0,0.16,0);
    /* giant poci */
    var poci=G(g);poci.position.set(-1.05,0.2,0.15);
    var body=P(poci,sp(0.78,lod===0?26:14,lod===0?18:10),0xb85c38,0,0.82,0);
    body.scale.set(1.08,0.92,1.08);
    P(poci,cy(0.42,0.52,0.24,lod===0?22:12),0xa84a2e,0,1.52,0);
    P(poci,sp(0.16,11,8),0x8a3a22,0,1.72,0);
    var spout=P(poci,cy(0.09,0.17,0.85,11),0xb85c38,0.92,1.12,0);spout.rotation.z=-0.85;
    var handle=P(poci,tor(0.42,0.09,7,lod===0?22:12,Math.PI),cm(0xa84a2e),-0.82,0.98,0);
    handle.rotation.z=Math.PI/2;
    if(lod<2)steamPuffs(g,-0.15,2.15,0.15,lod===0?4:2,lod,0.6);
    /* cup + rock sugar */
    var cup=G(g);cup.position.set(0.35,0.2,1.35);
    P(cup,cy(0.42,0.3,0.42,lod===0?22:12),0xc96a42,0,0.21,0);
    P(cup,cy(0.38,0.38,0.06,20),0x7a3a1e,0,0.43,0);
    P(cup,cy(0.55,0.55,0.07,22),0xa84a2e,0,0.04,0);
    if(lod<2){var sugar=[];for(var k=0;k<10;k++)
        sugar.push(mtx(1.05+(k%3)*0.17,0.3,1.2+Math.floor(k/3)*0.17,k*1.3,0.75+r()*0.5,r(),r(),0.8));
      inst(g,comp(function(n){P(n,dd(0.11),0xffffff,0,0,0);}),sugar);}
    /* warteg stall */
    var st=G(g);st.position.set(1.45,0.2,-0.75);st.rotation.y=-0.18;
    P(st,bx(1.9,0.95,1.15),0xffffff,0,0.48,0);
    P(st,bx(1.9,0.34,1.18),0x12b76a,0,0.78,0);
    var srf=P(st,new THREE.ConeGeometry(1.55,0.55,4),0x0a6b3c,0,1.32,0,Math.PI/4);srf.scale.z=0.68;
    var glass=P(st,bx(1.55,0.52,0.5),WATER(0xc9f2fa),0,0.62,0.62);
    if(lod<2){var dish=[0xff8a3c,0xd9534f,0xf59e0b,0x7ac74f,0xb85c38,0xffc531];
      for(var d2=0;d2<6;d2++)P(st,cy(0.14,0.11,0.12,10),dish[d2],-0.62+d2*0.25,0.48,0.64);
      P(st,bx(1.7,0.07,0.3),0xa8794a,0,0.34,1.08);
      [-0.7,0.7].forEach(function(x){P(st,bx(0.09,0.34,0.24),0x8a5a34,x,0.17,1.08);});}
    K.scatterTrees(g,lod===0?12:5,2.5,2.3,function(x,z){return Math.abs(x)<2.2&&Math.abs(z)<1.85;},seed,lod,0,0.12);
    return{g:g,h:2.45,r:2.6};};
  /* Pantai Purwahamba Indah: beach park, cemara row, pool hint, calm sea */
  B.purwahamba=function(lod,seed){var g=G(),r=rng(seed||717);
    pwBeach(g,lod,seed,0xf2e3b4,0x7fc4c9,false);
    pwCemara(g,lod,[[-2.1,-1.45],[-1.35,-1.6],[-0.6,-1.45],[0.15,-1.6],[0.9,-1.45],[1.65,-1.6],[2.25,-1.45]]);
    P(g,cy(0.85,0.92,0.18,lod===0?26:14),0xd9d2c3,-1.25,0.26,-0.55);
    P(g,cy(0.72,0.72,0.08,lod===0?26:14),WATER(0x35c4d6),-1.25,0.38,-0.55);
    if(lod<2){var slide=P(g,bx(0.28,0.07,1.15),0xff5a3c,-0.62,0.72,-0.55);slide.rotation.x=0.62;
      P(g,bx(0.34,0.85,0.34),0xffc531,-0.62,0.62,-1.05);
      for(var i=0;i<4;i++)K.umbrella(g,0.55+i*0.62,-0.35,[0xff5a3c,0xffc531,0x12b5a5,0xffffff][i]);}
    pwBoats(g,lod,[[0.9,1.5,-0.4],[1.9,1.25,0.6]]);
    return{g:g,h:2.05,r:2.65};};
  /* Pantai Widuri: wooden Dermaga Cinta pier, cemara grove, circuit loop */
  B.widuri=function(lod,seed){var g=G(),r=rng(seed||719);
    pwBeach(g,lod,seed,0xf2e3b4,0x7fc4c9,false);
    pwBoardwalk(g,[[-0.4,-0.7],[-0.25,0.7],[0.15,1.9],[0.75,2.25]],lod);
    var heart=G(g);heart.position.set(0.85,0.95,2.3);
    P(heart,sp(0.2,11,8),0xdb2777,-0.14,0.12,0);P(heart,sp(0.2,11,8),0xdb2777,0.14,0.12,0);
    var tip=P(heart,co(0.27,0.5,10),0xdb2777,0,-0.22,0);tip.rotation.x=Math.PI;tip.scale.z=0.45;
    P(g,cy(0.04,0.05,0.95,7),0x8a5a34,0.85,0.48,2.3);
    pwCemara(g,lod,[[-2.15,-1.4],[-1.45,-1.6],[-0.75,-1.4],[1.55,-1.5],[2.2,-1.35]]);
    /* small racing circuit loop */
    var loop=P(g,tor(0.72,0.17,5,lod===0?36:18),cm(0x5a5f66),1.55,0.2,-0.45);
    loop.rotation.x=Math.PI/2;loop.scale.set(1.25,0.85,0.35);
    if(lod<2){var kart=G(g);kart.position.set(2.25,0.3,-0.45);kart.rotation.y=-0.8;
      P(kart,bx(0.42,0.14,0.3),0xff5a3c,0,0.12,0);
      [[-0.16,-0.17],[0.16,-0.17],[-0.16,0.17],[0.16,0.17]].forEach(function(q){
        P(kart,cy(0.08,0.08,0.06,9),0x2b2b2b,q[0],0.06,q[1],0,Math.PI/2,0);});
      K.umbrella(g,-1.55,-0.35,0xffc531);K.umbrella(g,-0.85,-0.45,0xff5a3c);}
    pwBoats(g,lod,[[-1.7,1.5,0.5],[1.95,1.6,-0.6]]);
    return{g:g,h:2.1,r:2.65};};
  /* Museum Batik Pekalongan: white Indis colonial block, tall windows,
     draped batik banner (pink/blue/yellow), old-town neighbours */
  B.museumbatik=function(lod,seed){var g=G(),r=rng(seed||721);
    pad(g,2.6,2.4,0xd8e8c9,seed);
    P(g,bx(4.5,0.12,3.6),0xe9e4d8,0,0.17,0);
    var b=G(g);b.position.set(0,0.22,-0.65);
    P(b,bx(3.4,1.45,1.95),0xffffff,0,0.73,0);
    var rf=P(b,new THREE.ConeGeometry(2.65,0.95,4),0x7c2d12,0,1.92,0,Math.PI/4);rf.scale.z=0.62;
    P(b,bx(3.55,0.14,2.1),0xe5e0d3,0,1.48,0);
    if(lod<2){for(var k=0;k<7;k++){var x=-1.44+k*0.48;
        P(b,bx(0.28,0.85,0.04),0x2b4a5a,x,0.78,0.99);
        P(b,cy(0.14,0.14,0.04,10),0x2b4a5a,x,1.22,0.99,0,Math.PI/2,0);}
      P(b,bx(0.6,1.05,0.05),0x5b3a1e,0,0.55,0.99);}
    /* draped batik banner on the facade */
    pwCloth(g,-1.05,1.05,0.42,1.05,1.45,[0xdb2777,0x2b7fe0,0xffc531,0xffffff],0.06);
    pwCloth(g,1.12,1.0,0.42,0.95,1.3,[0x2b7fe0,0xf472b6,0xffc531,0xffffff],-0.06);
    if(lod<2){K.house(g,-2.0,1.25,0.85,0.72,0.6,0xfff3e0,0xb85c40,0.3,lod);
      var church=G(g);church.position.set(2.0,0.2,1.1);
      P(church,bx(0.75,0.85,0.95),0xffffff,0,0.43,0);
      var cr2=P(church,new THREE.ConeGeometry(0.62,0.5,4),0x5a5f66,0,1.1,0,Math.PI/4);cr2.scale.z=0.8;
      P(church,bx(0.3,1.25,0.3),0xffffff,0,0.85,0.62);
      P(church,co(0.26,0.6,4),0x5a5f66,0,1.78,0.62,Math.PI/4);}
    K.scatterTrees(g,lod===0?14:6,2.5,2.3,function(x,z){return Math.abs(x)<2.2&&Math.abs(z)<1.85;},seed,lod,0,0.12);
    return{g:g,h:2.75,r:2.6};};
  /* Kampung Batik Kauman: narrow lane, workshop houses, cloth drying
     lines in coastal batik brights, canting + wax pot */
  B.kaumanbatik=function(lod,seed){var g=G(),r=rng(seed||723);
    pad(g,2.65,2.45,0xe9dfc8,seed);
    P(g,bx(1.05,0.08,4.3),0xc9bda6,0,0.18,0);
    [[-1.75,-1.45,0xfff3e0],[-1.8,-0.15,0xffe0b2],[-1.72,1.25,0xfce7f3],
     [1.75,-1.35,0xe3f2fd],[1.8,0.05,0xd9f2e2],[1.72,1.4,0xfff3e0]].forEach(function(q,i){
      K.house(g,q[0],q[1],1.25,1.05,0.78,q[2],[0xb85c40,0x7c2d12,0x0e7c8c][i%3],
        q[0]<0?0.35:-0.35,lod);});
    /* drying lines across the lane */
    var clothCols=[[0xdb2777,0x2b7fe0,0xffc531,0xffffff],[0x2b7fe0,0xf472b6,0xffffff,0xffc531],
      [0xffc531,0xdb2777,0x12b5a5,0xffffff]];
    [-1.05,0.15,1.3].forEach(function(z,i){
      var line=P(g,cy(0.018,0.018,3.1,6),0x8a5a34,0,2.05,z,0,0,Math.PI/2);
      pwCloth(g,-0.78,1.52,z,1.25,1.0,clothCols[i%3],0.04);
      pwCloth(g,0.72,1.58,z,1.15,0.92,clothCols[(i+1)%3],-0.04);});
    if(lod<2){var pot=G(g);pot.position.set(0.85,0.2,2.0);
      P(pot,cy(0.3,0.24,0.34,lod===0?16:10),0x6b4a2a,0,0.17,0);
      P(pot,cy(0.27,0.27,0.05,14),0xd9a441,0,0.36,0);
      var cant=P(pot,cy(0.025,0.035,0.55,7),0x8a5a34,0.28,0.55,0.1);cant.rotation.z=-0.7;
      P(pot,co(0.07,0.18,8),0xb85c38,0.48,0.72,0.1).rotation.z=-0.7;
      for(var k=0;k<4;k++){var bolt=P(g,cy(0.09,0.09,0.8,9),
        [0xdb2777,0x2b7fe0,0xffc531,0x12b5a5][k],-0.95+k*0.26,0.42,2.05);bolt.rotation.z=0.45;}}
    return{g:g,h:2.35,r:2.65};};
  /* Masjid Agung Al-Jami' Kauman: joglo/limasan tiered roof, slim minaret,
     alun-alun edge. Tiered roof, NOT a big dome. */
  B.aljami=function(lod,seed){var g=G(),r=rng(seed||725);
    pad(g,2.6,2.4,0xbfe3a8,seed);
    P(g,bx(4.4,0.1,3.7),0xe9e4d8,0,0.16,0);
    P(g,bx(2.2,0.06,1.5),0x9ad56b,1.05,0.22,1.15);
    var m=G(g);m.position.set(-0.55,0.2,-0.55);
    P(m,bx(2.35,0.95,2.15),0xf7ecd2,0,0.48,0);
    if(lod<2){for(var s2=0;s2<4;s2++)for(var k=0;k<4;k++){var a=s2*Math.PI/2,t=(k/3-0.5)*1.6;
        var win=P(m,bx(0.26,0.55,0.04),0x0e7c8c,Math.cos(a)*1.19-Math.sin(a)*t,0.5,
          Math.sin(a)*1.09+Math.cos(a)*t);win.rotation.y=-a+Math.PI/2;}}
    var yy=0.95,ww=2.95;
    for(var tier=0;tier<3;tier++){var hh=ww*0.35;
      var roof=P(m,new THREE.ConeGeometry(ww*0.72,hh,4),tier%2?0x7c2d12:0x8a3a2c,
        0,yy+hh/2,0,Math.PI/4);roof.scale.z=0.9;
      P(m,bx(ww*0.98,0.06,ww*0.88),0x6b4423,0,yy+0.03,0);
      yy+=hh*0.7;ww*=0.64;
      if(tier<2){P(m,bx(ww*0.72,0.28,ww*0.65),0xf7ecd2,0,yy+0.09,0);yy+=0.21;}}
    P(m,cy(0.035,0.06,0.38,8),GOLD,0,yy+0.17,0);P(m,sp(0.075,9,7),GOLD,0,yy+0.42,0);
    var min=G(g);min.position.set(1.72,0.2,-1.35);
    P(min,bx(0.52,0.7,0.52),0xf7ecd2,0,0.35,0);
    P(min,cy(0.15,0.2,2.3,lod===0?14:9),0xffffff,0,1.75,0);
    P(min,cy(0.26,0.26,0.1,12),0xe5e0d3,0,2.45,0);
    P(min,co(0.22,0.62,10),0x0a6b3c,0,3.2,0);
    P(min,sp(0.065,8,6),GOLD,0,3.58,0);
    if(lod<2){K.lamp(g,0.35,1.85,0.85);K.lamp(g,1.85,1.85,0.85);K.flag(g,2.15,0.65,1.5,0xff3b30);}
    K.scatterTrees(g,lod===0?16:7,2.5,2.3,function(x,z){return Math.abs(x)<2.15&&Math.abs(z)<1.85;},seed,lod,0,0.12);
    return{g:g,h:3.75,r:2.6};};
  /* Pantai Pasir Kencana: promenade arc, amphitheatre steps, plaza, stage */
  B.pasirkencana=function(lod,seed){var g=G(),r=rng(seed||727);
    pwBeach(g,lod,seed,0xf2e3b4,0x7fc4c9,false);
    P(g,bx(4.9,0.12,1.5),0xd9d2c3,0,0.2,-1.05);
    var arc=P(g,tor(1.85,0.14,5,lod===0?40:20,Math.PI),cm(0xe9dfc8),0,0.28,-0.35);
    arc.rotation.x=Math.PI/2;arc.scale.set(1.3,0.62,0.5);g.add(arc);
    /* amphitheatre steps facing the sea */
    for(var i=0;i<4;i++)P(g,bx(2.5-i*0.34,0.16,0.42),i%2?0xc9bda6:0xd9c9a8,
      -1.05,0.34+i*0.17,-1.55+i*0.34);
    var stage=G(g);stage.position.set(1.55,0.26,-1.15);
    P(stage,bx(1.65,0.22,1.05),0xa8794a,0,0.11,0);
    [[-0.72,-0.42],[0.72,-0.42],[-0.72,0.42],[0.72,0.42]].forEach(function(q){
      P(stage,cy(0.04,0.04,1.05,7),0x8a5a34,q[0],0.72,q[1]);});
    var srf=P(stage,new THREE.ConeGeometry(1.25,0.5,4),0xdb2777,0,1.48,0,Math.PI/4);
    srf.scale.z=0.68;
    if(lod<2){pwCloth(stage,0,0.72,-0.48,1.3,0.75,[0x2b7fe0,0xf472b6,0xffc531,0xffffff],0);
      for(var k=0;k<5;k++)K.lamp(g,-2.0+k*1.0,-0.45,0.85);}
    pwCemara(g,lod,[[-2.25,-1.75],[2.3,-1.8]]);
    pwBoats(g,lod,[[-1.5,1.55,0.4],[1.35,1.7,-0.5]]);
    return{g:g,h:2.15,r:2.65};};
  /* Mangrove Park Pekalongan: boardwalk zigzag, mangrove, observation tower */
  B.mangrovepark=function(lod,seed){var g=G(),r=rng(seed||729);
    pad(g,2.65,2.45,0x7a9a6a,seed);
    K.water(g,2.5,2.2,0x7fc4b2,0.13,seed+2,lod);
    pwMangrove(g,lod,seed+4,[[-1.85,-1.35],[-0.55,-1.6],[0.85,-1.45],[2.0,-1.15],
      [-2.05,0.35],[2.1,0.55],[-1.65,1.65],[0.35,1.85],[1.85,1.75]]);
    pwBoardwalk(g,[[-2.15,1.95],[-0.9,0.85],[0.35,1.15],[1.15,0.05],[0.55,-1.05]],lod);
    var tw=G(g);tw.position.set(0.55,0,-1.35);
    [[-0.34,-0.34],[0.34,-0.34],[-0.34,0.34],[0.34,0.34]].forEach(function(q){
      var leg=P(tw,cy(0.045,0.055,2.15,7),0x8a5a34,q[0]*0.72,1.08,q[1]*0.72);
      leg.rotation.z=q[0]*0.32;leg.rotation.x=-q[1]*0.32;});
    P(tw,bx(1.15,0.1,1.15),0xa8794a,0,2.18,0);
    [-1,1].forEach(function(sd){P(tw,bx(1.15,0.05,0.05),0xffffff,0,2.62,sd*0.55);
      P(tw,bx(0.05,0.05,1.15),0xffffff,sd*0.55,2.62,0);});
    var trf=P(tw,new THREE.ConeGeometry(0.95,0.55,4),0xb85c38,0,3.05,0,Math.PI/4);
    [[-0.42,-0.42],[0.42,-0.42],[-0.42,0.42],[0.42,0.42]].forEach(function(q){
      P(tw,cy(0.035,0.035,0.62,6),0x8a5a34,q[0],2.52,q[1]);});
    if(lod<2)K.flag(tw,0.45,0.45,0.85,0xff3b30);
    pwBoats(g,lod,[[-1.85,1.15,0.7,0.7],[1.95,-0.35,-0.6,0.7]]);
    return{g:g,h:3.35,r:2.65};};
  /* Black Canyon Petungkriyono: BLACK rock walls pinching clear river,
     tubing rings, rainforest */
  B.blackcanyon=function(lod,seed){var g=G(),r=rng(seed||731);
    pad(g,2.6,2.4,0x3f8f46,seed);
    var river=P(g,bx(1.05,0.07,4.5),WATER(0x2fd0a8),0,0.2,0);river.rotation.y=0.14;
    [-1,1].forEach(function(sd){
      hill(g,1.55,1.85,2.15,0x2b2b30,lod===0?34:17,seed+sd*3,sd*1.72,-0.15,0.36);
      hill(g,1.15,1.25,1.55,0x3a3a40,lod===0?28:14,seed+sd*5,sd*1.95,1.15,0.36);
      var lumps=[];for(var k=0;k<(lod===0?30:14);k++){
        lumps.push(mtx(sd*(1.05+r()*0.95),0.45+r()*1.55,-1.9+r()*3.8,r()*3,0.6+r()*0.8,r(),r(),0.75));}
      inst(g,comp(function(n){P(n,dd(0.2),0x232328,0,0,0);}),lumps,[0xffffff,0xd8d8e0,0xa8a8b5]);});
    if(lod<2){[[0,0.85,0xff5a3c],[-0.22,-0.35,0xffc531],[0.25,-1.45,0x2b7fe0]].forEach(function(q){
        var ring=P(g,tor(0.24,0.09,7,lod===0?20:12),cm(q[2]),q[0],0.3,q[1]);
        ring.rotation.x=Math.PI/2;g.add(ring);});
      var rope=P(g,cy(0.02,0.02,2.6,6),0xffffff,0,1.85,0.85,0,0,Math.PI/2);}
    pwPines(g,lod,seed+9,34,2.55,2.35,function(x,z){return Math.abs(x)<1.75;});
    return{g:g,h:2.5,r:2.6};};
  /* Curug Bajing: tall TIERED fall over rock steps, rainforest walls */
  B.bajing=function(lod,seed){var g=G(),r=rng(seed||733);
    pad(g,2.6,2.4,0x3f8f46,seed);
    hill(g,2.45,2.0,1.55,0x356b42,lod===0?32:16,seed+1,0,-1.1,0.32);
    hill(g,1.6,1.35,1.2,0x2e7d46,lod===0?26:13,seed+3,-1.6,-0.8,0.3);
    hill(g,1.5,1.2,1.15,0x3f8f46,lod===0?26:13,seed+5,1.65,-0.85,0.3);
    K.water(g,1.95,1.05,0x2bb8a6,0.17,seed+7,lod).position.set(0,0.17,1.1);
    /* three rock steps, fall tiers between them */
    var steps=[[0,2.55,0.95,-0.28],[0.12,1.72,1.2,0.12],[-0.08,0.92,1.45,0.52]];
    steps.forEach(function(q,i){
      P(g,bx(q[2],0.24,0.62),0x6a7a68,q[0],q[1]-0.12,q[3]);
      crFall(g,q[0],q[1],q[3]+0.34,q[2]*0.62,0.78,lod);});
    crFall(g,0,3.35,-0.62,0.5,0.8,lod);
    K.rocks(g,lod===0?22:10,2.2,0.7,0x5a6b58,seed+9,lod,0.1,0.28,0.12);
    pwPines(g,lod,seed+11,42,2.55,2.35,function(x,z){return Math.abs(x)<2.0&&z<1.9;});
    return{g:g,h:3.6,r:2.6};};
  /* Linggoasri: pine grove recreation lawns, small pura hint, gazebo */
  B.linggoasri=function(lod,seed){var g=G(),r=rng(seed||735);
    pad(g,2.6,2.4,0x8fd46a,seed);
    hill(g,2.2,0.75,1.7,0x66b552,lod===0?26:13,seed+1,0,-1.15,0.2);
    P(g,bx(3.6,0.09,2.2),0x9ad56b,0,0.18,0.75);
    var gz=K.joglo(g,1.55,1.3,0x7c2d12,0xf3e5cf,lod,true);gz.position.set(-1.15,0.2,0.65);
    if(lod<2){var pura=G(g);pura.position.set(1.55,0.2,-0.55);
      P(pura,bx(0.85,0.22,0.85),0x8d8378,0,0.11,0);
      var tiers=5,ww=0.78,yy=0.22;
      for(var t=0;t<tiers;t++){P(pura,bx(ww,0.17,ww),t%2?0x6a6a72:0x7d7d85,0,yy+0.085,0);
        yy+=0.19;ww*=0.78;}
      P(pura,bx(0.3,0.5,0.06),0x2e2e2e,0,0.45,0.4);
      for(var i=0;i<4;i++){K.umbrella(g,-0.25+i*0.62,1.55,[0xff5a3c,0xffc531,0x12b5a5,0xffffff][i]);
        P(g,bx(0.42,0.04,0.3),[0xf472b6,0x67e8f9,0xfde68a,0xa7f3d0][i],-0.25+i*0.62,0.25,1.25);}}
    pwPines(g,lod,seed+5,56,2.55,2.35,function(x,z){return Math.abs(x)<1.95&&z>-0.35;});
    return{g:g,h:2.0,r:2.6};};
  /* Pantai Sigandu + Alas Roban: calm beach, eco-park trees, forested
     hill backdrop */
  B.sigandu=function(lod,seed){var g=G(),r=rng(seed||737);
    pwBeach(g,lod,seed,0xf2e3b4,0x7fc4c9,false);
    hill(g,2.5,1.5,1.35,0x2e7d46,lod===0?32:16,seed+1,0.35,-1.95,0.26);
    hill(g,1.6,1.0,1.1,0x357f47,lod===0?26:13,seed+3,-1.95,-1.55,0.26);
    pwCemara(g,lod,[[-2.1,-0.85],[-1.35,-1.0],[1.85,-0.9],[2.3,-0.7]]);
    if(lod<2){var gate=K.gapura(g,0.9,0x0a6b3c,lod,false);gate.position.set(0.15,0.14,-1.05);
      for(var i=0;i<4;i++)K.house(g,-1.85+i*0.95,-1.72,0.7,0.6,0.48,
        [0xfff3e0,0xd9f2e2,0xffe0b2,0xe3f2fd][i],0x0a6b3c,(i-1.5)*0.08,lod);
      K.umbrella(g,-0.85,-0.3,0x12b76a);K.umbrella(g,0.95,-0.4,0xffc531);}
    pwBoats(g,lod,[[-1.45,1.5,0.4],[0.75,1.75,-0.5],[1.9,1.35,0.7]]);
    K.scatterTrees(g,lod===0?30:13,2.5,1.3,function(x,z){return z>-1.15;},seed,lod,0.35,0.55);
    return{g:g,h:2.35,r:2.65};};
  /* Mangrove Pandansari Brebes: boardwalk, bakau, tambak ponds */
  B.pandansari=function(lod,seed){var g=G(),r=rng(seed||739);
    pad(g,2.65,2.45,0x7a9a6a,seed);
    K.water(g,2.5,2.2,0x7fc4b2,0.13,seed+2,lod);
    var tambak=[0x9fd9f2,0xbfe8d8,0x7fc4c9,0xd8f2e2];
    for(var i=0;i<4;i++)P(g,bx(1.05,0.07,0.85),WATER(tambak[i]),
      -1.85+(i%2)*3.7,0.2,-1.55+Math.floor(i/2)*0.15);
    pwMangrove(g,lod,seed+4,[[-1.9,-0.55],[-0.6,-0.85],[0.8,-0.7],[2.0,-0.45],
      [-2.05,0.95],[2.1,1.05],[-0.9,1.75],[1.15,1.8]]);
    pwBoardwalk(g,[[-2.2,2.0],[-1.0,1.05],[0.25,1.35],[1.25,0.35],[0.85,-0.85]],lod);
    if(lod<2){var hut=K.house(g,0.85,-1.55,0.85,0.72,0.55,0xfff3e0,0x0e7c8c,0.3,lod);
      pwBoats(g,lod,[[-1.75,1.35,0.8,0.7],[1.9,1.55,-0.6,0.7]]);}
    return{g:g,h:1.85,r:2.65};};
  /* Pantai Ujungnegoro Batang: calm beach, cemara, small hill + boats */
  B.ujungnegoro=function(lod,seed){var g=G(),r=rng(seed||741);
    pwBeach(g,lod,seed,0xf2e3b4,0x7fc4c9,false);
    hill(g,1.45,1.05,1.2,0x57b84a,lod===0?26:13,seed+1,1.95,-1.45,0.26);
    pwCemara(g,lod,[[-2.15,-1.35],[-1.45,-1.55],[-0.75,-1.4],[0.35,-1.55],[1.05,-1.4]]);
    pwBoats(g,lod,[[-1.55,1.4,0.45],[0.15,1.7,-0.4],[1.65,1.4,0.75]]);
    if(lod<2){for(var i=0;i<4;i++)K.umbrella(g,-1.6+i*0.85,-0.35,
        [0xff5a3c,0xffc531,0x12b5a5,0xffffff][i]);
      K.house(g,-1.95,-1.85,0.78,0.66,0.52,0xfff3e0,0xb85c40,0.2,lod);}
    return{g:g,h:1.95,r:2.65};};
  /* ===== city 16 Blitar-Kediri-Tulungagung + Pacitan, research 2026-12-24 ===== */
  function zSea(g,lod,seed,sandC){pad(g,2.65,2.45,sandC||0xf6dc9f,seed);
    P(g,bx(5.1,0.09,2.3),WATER(0x17b6c9),0,0.1,1.55);
    P(g,bx(5.1,0.07,0.85),WATER(0x3fd0dd),0,0.13,0.85);
    for(var i=0;i<(lod===0?7:4);i++)P(g,bx(0.62,0.05,0.13),0xffffff,-2.1+i*0.7,0.17,0.55+((i*37)%3)*0.22);}
  function zRock(g,x,z,h,r,col,seed,lod){var rr=rng(seed),n=lod===0?6:4;
    for(var i=0;i<n;i++){var m=P(g,dd(r*(1-i*0.11)),i%2?col:0x9a9484,
      x+(rr()-0.5)*r*0.5,0.25+i*h/n,z+(rr()-0.5)*r*0.5,rr()*3,rr()*0.6,rr()*0.6);
      m.scale.y=1.25;}}
  function zShrine(g,x,z,s,tiers,col,lod){var b=G(g);b.position.set(x,0,z);
    P(b,bx(1.5*s,0.16*s,1.5*s),0x8d8378,0,0.08*s,0);
    var w=1.15*s,y=0.16*s;
    for(var t=0;t<tiers;t++){var hh=0.34*s;P(b,bx(w,hh,w),t%2?0x5d5a55:(col||0x4c4a46),0,y+hh/2,0);
      if(lod===0)for(var q=0;q<5;q++)P(b,bx(0.09*s,0.2*s,0.03),0x7a766e,
        (q-2)*w*0.18,y+hh/2,w/2+0.015);
      y+=hh;w*=0.78;}
    P(b,bx(0.3*s,0.52*s,0.05),0x1f1c19,0,0.42*s,0.6*s); /* kala doorway */
    P(b,co(0.2*s,0.3*s,4),0x6e6a62,0,y+0.15*s,0,Math.PI/4);return b;}
  function zStatue(g,x,z,s,shirt){var b=G(g);b.position.set(x,0,z);b.scale.setScalar(s);
    P(b,bx(0.55,0.18,0.55),0xd9d2c3,0,0.09,0);
    P(b,cy(0.11,0.14,0.62,8),0x3a3f4a,-0.11,0.49,0);
    P(b,cy(0.11,0.14,0.62,8),0x3a3f4a,0.11,0.49,0);
    P(b,cy(0.2,0.26,0.62,10),shirt||0xf3efe6,0,1.1,0);
    var arm=P(b,cy(0.06,0.07,0.66,7),shirt||0xf3efe6,0.42,1.32,0.1);arm.rotation.z=-1.15;
    var arm2=P(b,cy(0.06,0.07,0.58,7),shirt||0xf3efe6,-0.3,1.05,0);arm2.rotation.z=0.35;
    P(b,sp(0.17,10,8),0xd9a077,0,1.62,0);
    P(b,cy(0.15,0.16,0.14,10),0x1c1c22,0,1.79,0); /* peci */
    return b;}
  function zBoats(g,lod,list){list.forEach(function(q,i){
    K.boat(g,q[0],q[1],q[2],[0xff5a3c,0x2f7fe0,0xffc531,0x12b5a5,0xdb2777][i%5],lod,q[3]||0.8);});}
  function zPalms(g,lod,list){list.forEach(function(q,i){K.palm(g,q[0],q[1],q[2]||0.75,lod,i%2?0.3:-0.2);});}
  /* Makam Bung Karno: 3-tier copper joglo, split gate, statue, flag */
  B.makambungkarno=function(lod,seed){var g=G();
    pad(g,2.65,2.45,0x9ad56b,seed);
    P(g,bx(2.5,0.14,2.1),0xf2e8d5,0,0.14,-0.35);
    var jog=G(g);jog.position.set(-0.25,0.2,-0.55);
    [[-0.95,-0.75],[0.95,-0.75],[-0.95,0.75],[0.95,0.75],[-0.95,0],[0.95,0]].forEach(function(q){
      P(jog,cy(0.07,0.08,0.85,8),0x6b4423,q[0],0.42,q[1]);});
    P(jog,bx(1.15,0.3,0.85),0xffffff,0,0.32,0); /* grave slab */
    P(jog,bx(0.5,0.42,0.14),0xd9d2c3,0,0.55,-0.42);
    var tiers=[[2.55,0.62,0x9a5a34],[1.85,0.55,0xa86438],[1.15,0.5,0xb5703e]],yy=0.88;
    tiers.forEach(function(t){var m=P(jog,new THREE.ConeGeometry(t[0]*0.72,t[1],4),t[2],0,yy+t[1]/2,0,Math.PI/4);
      m.scale.z=0.82;yy+=t[1]*0.72;});
    P(jog,sp(0.09,8,6),GOLD,0,yy+0.14,0);
    var gate=K.gapura(g,1.15,0xb5532f,lod,true);gate.position.set(-0.25,0.1,1.55);
    zStatue(g,1.55,0.75,1.05,0xf3efe6);
    K.flag(g,1.95,-1.35,2.3,0xff3b30);
    if(lod<2){K.house(g,-1.85,-1.25,1.05,0.8,0.55,0xfff3e0,0x7c2d12,0.15,lod);
      K.trees(g,[[-2.1,0.9,0.9,0],[2.15,1.7,0.8,0],[-1.4,1.95,0.7,0]],lod);}
    return{g:g,h:2.95,r:2.65};};
  /* Candi Penataran: 3 axial courtyards, Naga shrine, roofless 3-terrace main */
  B.penataran=function(lod,seed){var g=G();
    pad(g,2.7,2.5,0x8fd46a,seed);
    P(g,bx(2.0,0.12,4.3),0xb8b0a0,0,0.13,0);
    [-1.85,-0.55,0.75].forEach(function(z){ /* courtyard walls */
      P(g,bx(2.0,0.34,0.14),0x5d5a55,0,0.3,z+0.62);
      P(g,bx(0.14,0.34,1.25),0x5d5a55,-0.98,0.3,z);
      P(g,bx(0.14,0.34,1.25),0x5d5a55,0.98,0.3,z);});
    zShrine(g,-0.55,1.55,0.62,3,0x4c4a46,lod);
    zShrine(g,0.55,1.55,0.52,2,0x55524c,lod);
    /* Naga temple: serpent coiling round shrine body */
    var naga=G(g);naga.position.set(0,0.15,0.15);
    P(naga,bx(0.62,0.95,0.62),0x4c4a46,0,0.48,0);
    for(var i=0;i<(lod===0?14:8);i++){var a=i/(lod===0?14:8)*Math.PI*3.2;
      P(naga,sp(0.1,7,5),0x6e6a62,Math.cos(a)*0.42,0.18+i*0.055,Math.sin(a)*0.42);}
    P(naga,co(0.13,0.3,7),0x7a766e,0.48,1.05,0.2,0,0,-0.7);
    /* main temple rear: broad 3 terraces, NO stone roof */
    var main=G(g);main.position.set(0,0.15,-1.45);
    [[1.85,0.42],[1.45,0.4],[1.05,0.38]].forEach(function(t,i){
      P(main,bx(t[0],t[1],t[0]*0.88),i%2?0x55524c:0x45423e,0,0.21+i*0.4,0);
      if(lod===0)for(var q=0;q<7;q++)P(main,bx(0.11,0.24,0.03),0x8a857a,
        (q-3)*t[0]*0.13,0.21+i*0.4,t[0]*0.44+0.015);});
    P(main,bx(0.42,0.34,0.42),0x3d3a36,0,1.36,0);
    K.stairs(g,0,-0.45,Math.PI,lod===0?6:4,0.55,0.14,0.16,0x8d8378);
    zShrine(g,1.65,-1.7,0.5,4,0x4c4a46,lod); /* dated temple, tall stepped */
    if(lod<2)K.trees(g,[[-2.15,-1.9,0.95,0],[2.2,0.4,0.85,0],[-2.2,1.6,0.8,0],[2.15,1.9,0.75,0]],lod);
    return{g:g,h:2.35,r:2.7};};
  B.istanagebang=function(lod,seed){var g=G();
    pad(g,2.65,2.45,0x9ad56b,seed);
    K.house(g,-0.5,-0.5,2.5,1.5,0.85,0xffffff,0xb5532f,0,lod);
    K.house(g,1.35,0.55,1.25,1.0,0.68,0xfff8ec,0x9a4a2c,0.2,lod);
    if(lod<2){for(var i=0;i<5;i++)P(g,bx(0.2,0.42,0.03),0x7a5230,-1.35+i*0.42,0.5,0.27);
      P(g,bx(2.7,0.1,0.55),0xf2e8d5,-0.5,0.95,0.32);}
    K.tree(g,1.75,-1.25,1.65,0x3f9e4d,"round",rng(seed));
    K.trees(g,[[-2.05,1.15,0.9,0],[0.4,1.75,0.75,0],[-1.9,-1.65,0.8,0]],lod);
    K.flag(g,-1.95,0.6,1.9,0xff3b30);
    return{g:g,h:2.35,r:2.65};};
  B.tambakrejo=function(lod,seed){var g=G();zSea(g,lod,seed,0xffffff);
    P(g,bx(0.55,0.06,1.7),WATER(0x2f9fd1),-2.25,0.15,-0.5); /* twin estuaries */
    P(g,bx(0.55,0.06,1.7),WATER(0x2f9fd1),2.25,0.15,-0.5);
    zBoats(g,lod,[[-1.5,0.55,0.25,0.85],[-0.5,0.7,-0.2,0.85],[0.5,0.55,0.15,0.85],
      [1.5,0.7,-0.25,0.85],[-1.0,1.45,0.5,0.75],[0.9,1.5,-0.45,0.75]]);
    if(lod<2){K.house(g,0,-1.55,1.7,0.8,0.55,0xfff3e0,0x0e7c8c,0,lod); /* auction shed */
      zPalms(g,lod,[[-1.9,-1.2,0.8],[1.95,-1.15,0.85],[-1.2,-1.85,0.7]]);}
    return{g:g,h:1.85,r:2.65};};
  /* Kelud: irregular dome crater, green lake + dome island, lahar gullies */
  B.kelud=function(lod,seed){var g=G();pad(g,2.7,2.55,0x57b84a,seed);
    hill(g,2.55,1.55,2.35,0x3f8f46,lod===0?36:18,seed+1,0,0,0.22);
    hill(g,1.85,2.15,1.7,0x4f9e4a,lod===0?32:16,seed+2,0.1,-0.15,0.26);
    hill(g,1.3,2.6,1.2,0x7a7264,lod===0?30:15,seed+3,0.15,-0.25,0.34); /* grey upper */
    var rim=P(g,tor(0.72,0.3,lod===0?14:8,lod===0?30:16),0x8a8174,0.15,2.62,-0.25);
    rim.rotation.x=Math.PI/2;rim.scale.set(1,0.88,0.62);
    var lake=P(g,cy(0.68,0.68,0.1,lod===0?28:16),WATER(0x1fc8a8),0.15,2.58,-0.25);
    lake.scale.z=0.88;
    zRock(g,0.32, -0.3,0.55,0.34,0x4c463e,seed+4,lod); /* lava dome island */
    P(g,sp(0.3,10,7),0xffffff,0.15,3.15,-0.25).scale.set(1.3,0.55,1); /* steam */
    for(var i=0;i<5;i++){var a=2.25+i*0.34; /* lahar gullies SW */
      var gl=P(g,bx(0.2,0.06,1.9),0xd8d2c4,Math.sin(a)*1.55,0.85,Math.cos(a)*1.45);
      gl.rotation.y=a;gl.rotation.x=0.5;}
    K.trees(g,[[-1.9,1.35,0.85,1],[1.95,1.2,0.8,1],[-2.15,-0.5,0.75,1],
      [2.1,-1.15,0.7,1],[-1.2,1.95,0.7,1],[1.35,1.9,0.65,1]],lod);
    return{g:g,h:3.35,r:2.7};};
  /* Simpang Lima Gumul: arch void, attic openings, 5 spokes, Ganesha */
  B.slg=function(lod,seed){var g=G();pad(g,2.7,2.55,0xd9d2c3,seed);
    for(var s5=0;s5<5;s5++){var a=s5/5*Math.PI*2+0.5;
      var rd=P(g,bx(0.52,0.06,2.5),0x5a5f66,Math.sin(a)*1.55,0.14,Math.cos(a)*1.55);
      rd.rotation.y=a;
      var ln=P(g,bx(0.07,0.07,2.5),0xffffff,Math.sin(a)*1.55,0.16,Math.cos(a)*1.55);
      ln.rotation.y=a;}
    P(g,cy(1.05,1.15,0.16,lod===0?28:16),0xe8dcc4,0,0.16,0);
    var arch=G(g);arch.position.y=0.22;
    P(arch,bx(0.52,1.85,0.78),0xe3cfa3,-0.62,0.93,0);
    P(arch,bx(0.52,1.85,0.78),0xe3cfa3,0.62,0.93,0);
    P(arch,bx(1.76,0.62,0.78),0xecd9ae,0,1.98,0);
    P(arch,bx(1.9,0.2,0.9),0xd9bd8a,0,2.38,0);
    if(lod<2){for(var i=0;i<7;i++)P(arch,bx(0.13,0.3,0.04),0x8a6f45,(i-3)*0.24,2.0,0.41);
      [-0.62,0.62].forEach(function(x){for(var q=0;q<3;q++)
        P(arch,bx(0.3,0.42,0.04),0xc9a86f,x,0.55+q*0.55,0.41);});}
    var gan=G(g);gan.position.set(1.55,0.14,1.35); /* Ganesha corner */
    P(gan,bx(0.5,0.18,0.5),0xd9d2c3,0,0.09,0);
    P(gan,sp(0.3,10,8),0x9a9484,0,0.48,0).scale.set(1,1.15,0.9);
    P(gan,sp(0.2,9,7),0xa39c8d,0,0.92,0.05);
    var trunk=P(gan,cy(0.05,0.08,0.5,7),0xa39c8d,0.08,0.62,0.28);trunk.rotation.x=0.5;
    P(gan,sp(0.14,8,6),0x8d877a,-0.24,0.92,0);P(gan,sp(0.14,8,6),0x8d877a,0.24,0.92,0);
    K.trees(g,[[-1.95,-1.55,0.75,0],[2.0,-1.5,0.7,0],[-2.05,1.45,0.65,0]],lod);
    return{g:g,h:2.85,r:2.7};};
  /* Puhsarang: dark stone, boat-curved roof, split tower, grotto + Mary */
  B.puhsarang=function(lod,seed){var g=G();pad(g,2.65,2.45,0x7cc96a,seed);
    hill(g,2.2,0.9,1.8,0x57a84e,lod===0?24:12,seed+1,-0.5,-1.1,0.2);
    var ch=G(g);ch.position.set(-0.65,0.18,-0.35);
    P(ch,bx(1.5,0.95,2.0),0x4c463e,0,0.48,0);
    if(lod<2)for(var i=0;i<6;i++)P(ch,sp(0.11,7,5),0x6e675c,
      -0.6+(i%3)*0.6,0.3+Math.floor(i/3)*0.45,1.01);
    var roof=P(ch,cy(0.85,0.85,2.15,lod===0?18:10),0x8a4a34,0,1.12,0);
    roof.rotation.x=Math.PI/2;roof.scale.set(1,1,0.52); /* boat/mountain curve */
    P(ch,bx(0.1,0.5,0.06),0xffffff,0,1.72,0.85);
    P(ch,bx(0.34,0.1,0.06),0xffffff,0,1.78,0.85);
    var tw=K.gapura(g,0.85,0x5d554a,lod,true);tw.position.set(-0.65,0.12,1.35);
    var gr=G(g);gr.position.set(1.45,0.1,-0.5); /* Lourdes grotto */
    zRock(gr,0,-0.25,1.5,0.72,0x6e675c,seed+2,lod);
    P(gr,bx(0.62,1.05,0.2),0x2a2622,0,0.62,0.42);
    P(gr,co(0.2,0.78,9),0xffffff,0,0.62,0.55);
    P(gr,sp(0.13,8,6),0xf6e3c8,0,1.12,0.55);
    P(gr,sp(0.16,8,6),0x3a6fd8,0,1.22,0.5).scale.set(1,0.7,1);
    K.trees(g,[[-2.05,0.9,0.85,1],[2.1,1.35,0.8,0],[-1.85,-1.7,0.75,1]],lod);
    return{g:g,h:2.45,r:2.65};};
  B.tegowangi=function(lod,seed){var g=G();pad(g,2.4,2.25,0x8fd46a,seed);
    zShrine(g,0,-0.3,1.55,5,0x4c4a46,lod);
    if(lod<2){zShrine(g,-1.55,0.9,0.55,2,0x55524c,lod);
      K.trees(g,[[1.75,0.7,0.9,0],[-1.85,-1.25,0.85,0],[1.7,-1.55,0.75,0]],lod);}
    return{g:g,h:2.6,r:2.4};};
  B.surowono=function(lod,seed){var g=G();pad(g,2.4,2.25,0x9ad56b,seed);
    P(g,bx(2.3,0.34,2.0),0x6e6a62,0,0.25,-0.3);
    if(lod===0)for(var i=0;i<8;i++)P(g,bx(0.16,0.24,0.04),0x9a9484,(i-3.5)*0.27,0.25,0.72);
    zShrine(g,0,-0.3,1.35,4,0x504d47,lod);
    if(lod<2)K.trees(g,[[-1.85,1.0,0.85,0],[1.9,0.9,0.8,0],[1.75,-1.6,0.75,0]],lod);
    return{g:g,h:2.25,r:2.4};};
  B.selomangleng=function(lod,seed){var g=G();pad(g,2.5,2.35,0x86c95e,seed);
    hill(g,2.15,1.7,1.95,0x6f9a52,lod===0?28:14,seed+1,0,-0.35,0.3);
    zRock(g,-0.55,0.95,0.9,0.55,0x8d8378,seed+2,lod);
    zRock(g,0.75,0.85,0.8,0.48,0x9a9484,seed+3,lod);
    [-0.55,0.75].forEach(function(x){ /* twin cave mouths */
      P(g,bx(0.52,0.78,0.18),0x241f1a,x,0.52,1.28);
      P(g,cy(0.26,0.26,0.18,10),0x241f1a,x,0.91,1.28).rotation.x=Math.PI/2;});
    K.trees(g,[[-1.8,1.25,0.8,0],[1.9,1.3,0.75,0],[0.2,-1.95,0.85,1]],lod);
    return{g:g,h:2.05,r:2.5};};
  B.dolo=function(lod,seed){var g=G();pad(g,2.5,2.35,0x57a84e,seed);
    hill(g,2.2,2.0,1.7,0x3f8f46,lod===0?28:14,seed+1,-0.35,-0.85,0.24);
    hill(g,1.5,1.5,1.4,0x4f9e4a,lod===0?22:12,seed+2,1.25,-0.7,0.24);
    var tiers=[[0.25,2.15,0.55],[0.1,1.5,0.95],[-0.05,0.85,1.3]];
    tiers.forEach(function(t,i){
      P(g,bx(0.52-i*0.06,t[2],0.1),WATER(0xeaf7ff),t[0],t[1],0.62+i*0.3);
      P(g,bx(0.72-i*0.06,0.09,0.34),0x8d8378,t[0],t[1]-t[2]/2,0.68+i*0.3);});
    K.water(g,1.15,0.85,0x2fc8b8,0.16,seed+3,lod);
    K.trees(g,[[-1.9,0.9,0.95,1],[1.95,0.8,0.9,1],[-1.6,-1.7,0.85,1],
      [1.8,-1.75,0.8,1],[0.9,1.75,0.7,1]],lod);
    return{g:g,h:2.75,r:2.5};};
  /* Kedung Tumpang: limestone shelf, 7 turquoise lagoons, no sand */
  B.kedungtumpang=function(lod,seed){var g=G();
    pad(g,2.7,2.5,0xb8b0a0,seed);
    P(g,bx(5.1,0.09,2.2),WATER(0x0e8aa8),0,0.08,1.65);
    for(var i=0;i<(lod===0?8:5);i++)P(g,bx(0.6,0.05,0.14),0xffffff,
      -2.1+i*0.62,0.15,1.05+((i*29)%3)*0.3);
    var steps=[[0,0.32,-1.35,4.6,1.15],[0,0.58,-0.55,4.1,1.0],[0,0.86,0.22,3.5,0.9]];
    steps.forEach(function(t,i){P(g,bx(t[3],t[1],t[4]),i%2?0xa8a090:0xbdb5a4,0,t[1]/2+0.08,t[2]);});
    var pools=[[-1.55,0.95,0.05,0.52],[-0.45,1.02,0.28,0.44],[0.75,0.95,0.02,0.5],
      [1.65,0.72,-0.5,0.42],[-1.15,0.68,-0.62,0.46],[0.25,0.72,-0.48,0.4],
      [-0.2,0.42,-1.3,0.48],[1.25,0.42,-1.25,0.4]];
    pools.forEach(function(q){var p=P(g,cy(q[3],q[3]*1.05,0.09,lod===0?20:12),
      WATER(0x1fe0c8),q[0],q[1],q[2]);p.scale.z=0.78;
      var rim2=P(g,tor(q[3],0.055,6,lod===0?22:12),0x8d877a,q[0],q[1]+0.02,q[2]);
      rim2.rotation.x=Math.PI/2;rim2.scale.set(1,0.78,1);});
    zRock(g,-2.05,0.55,0.8,0.42,0x9a9484,seed+1,lod);
    zRock(g,2.1,0.45,0.7,0.38,0xa8a090,seed+2,lod);
    if(lod<2)K.trees(g,[[-2.0,-1.8,0.75,0],[2.05,-1.75,0.7,0]],lod);
    return{g:g,h:1.65,r:2.7};};
  B.popoh=function(lod,seed){var g=G();zSea(g,lod,seed);
    hill(g,1.5,1.35,1.9,0x3f8f46,lod===0?24:12,seed+1,-1.85,-0.5,0.22);
    hill(g,1.5,1.25,1.9,0x4f9e4a,lod===0?24:12,seed+2,1.85,-0.5,0.22);
    P(g,bx(0.42,0.16,1.9),0x9aa0a3,0.85,0.22,1.15); /* jetty */
    zBoats(g,lod,[[-0.85,0.95,0.4,0.8],[0.05,1.35,-0.3,0.8],[-0.35,1.85,0.6,0.72],
      [1.55,1.75,-0.5,0.72]]);
    if(lod<2){K.house(g,-0.55,-1.35,1.35,0.75,0.52,0xfff3e0,0x0e7c8c,0.1,lod);
      K.house(g,0.75,-1.5,1.0,0.7,0.48,0xffe0b2,0xb5532f,-0.1,lod);
      zPalms(g,lod,[[-1.15,-0.7,0.75],[1.25,-0.75,0.8]]);}
    return{g:g,h:2.0,r:2.65};};
  B.gemah=function(lod,seed){var g=G();zSea(g,lod,seed,0xfaf0d2);
    for(var i=0;i<6;i++)K.tree(g,-2.0+i*0.8,-1.05,0.95,0x1f6b3a,"pine",rng(seed+i));
    if(lod<2){for(var q=0;q<3;q++)K.house(g,-1.35+q*1.35,-1.85,0.95,0.65,0.45,
        [0xfff3e0,0xffe0b2,0xe0f2fe][q],0xb5532f,0,lod);
      for(var u=0;u<4;u++)K.umbrella(g,-1.5+u*0.95,-0.15,
        [0xff5a3c,0xffc531,0x12b5a5,0xffffff][u]);}
    zBoats(g,lod,[[-1.7,1.55,0.4,0.72],[1.75,1.6,-0.4,0.72]]);
    return{g:g,h:1.95,r:2.65};};
  B.wonorejo=function(lod,seed){var g=G();pad(g,2.65,2.45,0x7cc96a,seed);
    hill(g,2.0,1.25,1.7,0x4f9e4a,lod===0?24:12,seed+1,-1.5,-1.2,0.2);
    hill(g,1.9,1.1,1.6,0x57a84e,lod===0?24:12,seed+2,1.6,-1.25,0.2);
    K.water(g,2.05,1.35,0x1d9fd1,0.2,seed+3,lod);
    var dam=P(g,cy(2.35,2.35,0.62,lod===0?30:16),0x9aa0a3,0,0.42,2.55);
    dam.scale.set(1,1,0.32); /* curved earth dam wall, front */
    P(g,bx(4.5,0.12,0.5),0xd9d2c3,0,0.78,1.72);
    zBoats(g,lod,[[-1.1,0.25,0.4,0.62],[0.95,-0.35,-0.5,0.62]]);
    if(lod<2){K.house(g,1.85,1.35,0.8,0.65,0.45,0xffffff,0x0e7c8c,0.2,lod);
      K.trees(g,[[-2.1,1.3,0.8,1],[2.15,-0.4,0.75,1]],lod);}
    return{g:g,h:1.95,r:2.65};};
  B.marmer=function(lod,seed){var g=G();pad(g,2.65,2.45,0xe8e2d2,seed);
    [[-1.15,-1.15,2.5,0.95],[-1.0,-0.45,2.2,0.65],[-0.85,0.25,1.9,0.38]].forEach(function(t,i){
      P(g,bx(t[2],t[3],0.85),i%2?0xf6f1e2:0xffffff,t[0],t[3]/2+0.1,t[1]);});
    for(var i=0;i<(lod===0?8:5);i++){var sl=P(g,bx(0.14,0.95,0.62),
      i%2?0xffffff:0xf2ead6,0.75+(i%4)*0.34,0.58,0.95+Math.floor(i/4)*0.75);
      sl.rotation.z=-0.16;}
    if(lod<2){K.house(g,1.55,-1.35,1.35,0.95,0.58,0xfff8ec,0x8a6f45,0.1,lod);
      zStatue(g,2.05,0.35,0.72,0xffffff);
      P(g,sp(0.3,10,8),0xffffff,-1.95,0.42,1.35).scale.set(1,1.2,0.9);}
    K.trees(g,[[-2.15,0.4,0.75,0],[0.2,-1.95,0.7,0]],lod);
    return{g:g,h:1.9,r:2.65};};
  B.candidadi=function(lod,seed){var g=G();pad(g,2.4,2.25,0x9ad56b,seed);
    hill(g,1.95,0.95,1.75,0x6f9a52,lod===0?24:12,seed+1,0,-0.4,0.24);
    zShrine(g,0,-0.45,1.25,4,0x504d47,lod);
    if(lod<2){K.stairs(g,0,0.75,Math.PI,5,0.6,0.13,0.18,0x8d8378);
      K.trees(g,[[-1.8,1.05,0.85,0],[1.85,0.95,0.8,0],[1.7,-1.6,0.75,1]],lod);}
    return{g:g,h:2.35,r:2.4};};
  /* Klayar: Sphinx rock, arch, blowhole spray plume */
  B.klayar=function(lod,seed){var g=G();zSea(g,lod,seed,0xffffff);
    var sph=G(g);sph.position.set(-1.35,0.08,0.75);
    var body=P(sph,dd(0.85),0xb8b0a0,0,0.55,0);body.scale.set(1.45,0.78,0.85);
    var head=P(sph,dd(0.48),0xa8a090,1.0,1.12,0);head.scale.set(0.85,1.2,0.8);
    P(sph,dd(0.3),0x9a9484,1.28,0.82,0).scale.set(1,0.8,0.8);
    zRock(g,1.55,0.95,1.15,0.55,0xa8a090,seed+1,lod);
    var arch=P(g,tor(0.62,0.2,lod===0?10:6,lod===0?22:12,Math.PI),0xbdb5a4,1.55,0.35,1.05);
    for(var i=0;i<(lod===0?16:8);i++){var a=i*2.4,rr2=0.1+(i%5)*0.07;
      P(g,sp(0.13-(i%4)*0.02,7,5),0xffffff,
        0.35+Math.cos(a)*rr2,0.55+i*0.11,1.15+Math.sin(a)*rr2);} /* spray plume */
    P(g,co(0.34,1.5,lod===0?12:8),0xe9fbff,0.35,0.95,1.15).material=
      new THREE.MeshStandardMaterial({color:0xe9fbff,roughness:0.4,transparent:true,opacity:0.55});
    hill(g,1.7,1.15,1.5,0x6f9a52,lod===0?24:12,seed+2,-1.75,-1.25,0.24);
    if(lod<2)zPalms(g,lod,[[1.9,-1.15,0.85],[0.7,-1.7,0.75]]);
    return{g:g,h:2.5,r:2.65};};
  /* Goa Gong cutaway: sliced karst hill, lit chamber, formations */
  B.goagong=function(lod,seed){var g=G();pad(g,2.7,2.5,0x86c95e,seed);
    hill(g,2.45,2.05,1.75,0x6f9a52,lod===0?30:15,seed+1,0,-1.05,0.26);
    P(g,bx(3.9,2.15,0.34),0xd8cdb2,0,1.18,0.32); /* pale cut face rim */
    P(g,bx(3.45,1.8,0.3),0x3a2f26,0,1.08,0.48); /* chamber dark */
    var warm=new THREE.MeshStandardMaterial({color:0xffb84d,roughness:0.5,
      emissive:0xcc7a1a,emissiveIntensity:0.85});
    var teal=new THREE.MeshStandardMaterial({color:0x2fd8c8,roughness:0.5,
      emissive:0x0e7c74,emissiveIntensity:0.7});
    var rr=rng(seed+2),n=lod===0?26:13;
    for(var i=0;i<n;i++){var x=-1.55+rr()*3.1,h2=0.35+rr()*0.75;
      P(g,co(0.09+rr()*0.07,h2,7),i%3?0xe8dcc0:warm,x,1.95-h2/2,0.66,0,Math.PI,0);}
    for(var j=0;j<n;j++){var x2=-1.55+rr()*3.1,h3=0.3+rr()*0.7;
      P(g,co(0.1+rr()*0.08,h3,7),j%3?0xdccfb2:teal,x2,0.22+h3/2,0.66);}
    [-1.15,0.15,1.25].forEach(function(x){ /* joined columns */
      P(g,cy(0.11,0.15,1.55,9),0xe8dcc0,x,1.02,0.68);
      P(g,sp(0.17,8,6),warm,x,1.55,0.7);});
    P(g,bx(3.3,0.09,0.42),0x8a6f45,0,0.3,0.82); /* walkway */
    if(lod<2)for(var q=0;q<6;q++)P(g,bx(0.42,0.07,0.3),0xa8835a,-1.45+q*0.58,0.36,0.82);
    K.trees(g,[[-2.15,1.35,0.85,0],[2.2,1.3,0.8,0],[-1.7,-2.0,0.75,0],[1.8,-2.0,0.7,0]],lod);
    return{g:g,h:2.6,r:2.7};};
  B.tabuhan=function(lod,seed){var g=G();pad(g,2.5,2.35,0x86c95e,seed);
    hill(g,2.0,1.75,1.8,0x6f9a52,lod===0?26:13,seed+1,-0.3,-0.6,0.26);
    P(g,bx(1.05,1.25,0.24),0x2a241e,-0.3,0.72,0.95);
    P(g,cy(0.52,0.52,0.24,12),0x2a241e,-0.3,1.35,0.95).rotation.x=Math.PI/2;
    for(var i=0;i<(lod===0?8:4);i++)P(g,co(0.08,0.42,6),0xe8dcc0,
      -0.68+i*0.11,1.42,1.1,0,Math.PI,0);
    var frame=G(g);frame.position.set(1.45,0.1,0.95); /* gamelan gong */
    P(frame,bx(0.09,1.05,0.09),0x8a2f2f,-0.42,0.53,0);
    P(frame,bx(0.09,1.05,0.09),0x8a2f2f,0.42,0.53,0);
    P(frame,bx(1.0,0.11,0.11),0xb5532f,0,1.08,0);
    var gong=P(frame,cy(0.36,0.36,0.07,lod===0?22:12),GOLD,0,0.62,0);
    gong.rotation.x=Math.PI/2;
    P(frame,sp(0.1,8,6),GOLD,0,0.62,0.07);
    K.trees(g,[[-2.0,1.25,0.8,0],[2.05,-1.25,0.75,0]],lod);
    return{g:g,h:2.25,r:2.5};};
  B.banyutibo=function(lod,seed){var g=G();zSea(g,lod,seed,0xffffff);
    hill(g,2.15,1.85,1.6,0x6f9a52,lod===0?26:13,seed+1,-0.55,-1.05,0.26);
    zRock(g,-1.95,0.35,1.0,0.5,0xa8a090,seed+2,lod);
    zRock(g,1.95,0.3,0.9,0.46,0xb8b0a0,seed+3,lod);
    P(g,bx(0.55,1.95,0.1),WATER(0xeaf7ff),0.15,1.12,0.28); /* fall onto sand */
    P(g,bx(0.8,0.09,0.5),WATER(0xbfeef5),0.15,0.18,0.55);
    for(var i=0;i<(lod===0?8:4);i++)P(g,sp(0.1,7,5),0xffffff,
      -0.15+(i%4)*0.2,0.3+Math.floor(i/4)*0.16,0.62);
    if(lod<2)zPalms(g,lod,[[1.55,-1.25,0.85],[-1.7,-1.7,0.75]]);
    return{g:g,h:2.5,r:2.65};};
  B.buyutan=function(lod,seed){var g=G();zSea(g,lod,seed,0xffffff);
    var crown=G(g);crown.position.set(0.15,0.05,1.35);
    P(crown,dd(0.72),0xa8a090,0,0.55,0).scale.set(1,1.3,0.9);
    for(var i=0;i<5;i++){var a=(i-2)*0.42;
      var pr=P(crown,co(0.2,0.85,7),0xb8b0a0,Math.sin(a)*0.55,1.55,Math.cos(a)*0.12);
      pr.rotation.z=-a*0.55;}
    zRock(g,-1.95,1.15,0.55,0.36,0xbdb5a4,seed+1,lod);
    hill(g,1.8,1.0,1.4,0x6f9a52,lod===0?22:11,seed+2,1.7,-1.35,0.24);
    if(lod<2){zPalms(g,lod,[[-1.85,-1.1,0.85],[-0.9,-1.7,0.75]]);
      K.umbrella(g,1.35,-0.35,0xff5a3c);}
    return{g:g,h:2.35,r:2.65};};
  /* Watu Karung + Kasap: green-topped islet cluster, surf curl */
  B.watukarung=function(lod,seed){var g=G();
    pad(g,2.7,2.55,0x17b6c9,seed);
    P(g,bx(5.2,0.09,4.9),WATER(0x1fc8d8),0,0.1,0.25);
    var islets=[[-1.75,-0.9,0.62,1.15],[-0.55,-1.45,0.5,0.9],[0.75,-1.1,0.66,1.3],
      [1.85,-0.35,0.48,0.8],[-1.25,0.55,0.44,0.7],[0.35,0.35,0.55,0.95],[1.6,1.15,0.4,0.62]];
    islets.forEach(function(q,i){
      zRock(g,q[0],q[1],q[3],q[2],0xa8a090,seed+i,lod);
      hill(g,q[2]*0.95,0.34,q[2]*0.85,0x3f9e4d,lod===0?16:8,seed+9+i,q[0],q[1],0.2)
        .position.y=q[3]+0.18;});
    var curl=P(g,tor(0.72,0.17,lod===0?12:7,lod===0?24:12,Math.PI*1.15),
      WATER(0x3fd0dd),-0.55,0.62,1.65);
    curl.rotation.z=0.5;
    for(var i=0;i<(lod===0?10:5);i++)P(g,sp(0.1,7,5),0xffffff,
      -1.25+i*0.17,0.24+((i*31)%3)*0.12,1.95);
    if(lod<2){var sb=P(g,bx(0.5,0.05,0.16),0xffc531,0.75,0.3,1.8);sb.rotation.y=0.5;
      zStatue(g,0.75,1.8,0.42,0xff5a3c).position.y=0.3;}
    return{g:g,h:2.15,r:2.7};};
  B.srau=function(lod,seed){var g=G();zSea(g,lod,seed,0xffffff);
    [-0.95,0.95].forEach(function(x,i){ /* two headlands, three coves */
      hill(g,0.95,1.05,1.55,0x6f9a52,lod===0?22:11,seed+i,x,-0.35,0.26);
      zRock(g,x,0.85,0.75,0.42,0xa8a090,seed+3+i,lod);});
    if(lod<2){zPalms(g,lod,[[-1.95,-1.25,0.8],[0,-1.75,0.75],[1.95,-1.25,0.8]]);
      K.umbrella(g,-1.75,-0.15,0x12b5a5);K.umbrella(g,0.05,-0.3,0xffc531);
      K.umbrella(g,1.8,-0.15,0xff5a3c);}
    zBoats(g,lod,[[-1.75,1.65,0.4,0.68],[1.8,1.7,-0.4,0.68]]);
    return{g:g,h:1.9,r:2.65};};
  B.sungaimaron=function(lod,seed){var g=G();pad(g,2.65,2.45,0x3f9e4d,seed);
    var pts=[[-0.7,-2.2],[0.45,-1.1],[-0.4,0.1],[0.55,1.2],[0.1,2.25]];
    for(var i=0;i<pts.length-1;i++){var a=pts[i],b=pts[i+1],
      L=Math.hypot(b[0]-a[0],b[1]-a[1]);
      var seg=P(g,bx(0.78,0.08,L+0.35),WATER(0x12a594),
        (a[0]+b[0])/2,0.16,(a[1]+b[1])/2);
      seg.rotation.y=Math.atan2(b[0]-a[0],b[1]-a[1]);}
    var trees=[];
    for(var t=0;t<(lod===0?22:12);t++){var side=t%2?1:-1,
      zz=-2.1+t*(4.2/(lod===0?21:11));
      trees.push([Math.sin(zz*1.6)*0.45+side*(1.05+(t%3)*0.32),zz,0.85+(t%4)*0.12,0]);}
    K.trees(g,trees,lod);
    K.boat(g,0.15,0.75,0.35,0xff8a3c,lod,0.85);
    P(g,bx(1.7,0.07,0.7),0xf6dc9f,0.1,0.14,2.3); /* sand spit */
    return{g:g,h:2.0,r:2.65};};
  B.telengria=function(lod,seed){var g=G();zSea(g,lod,seed,0xfaf0d2);
    var cols=[0xfff3e0,0xffe0b2,0xe0f2fe,0xfce7f3];
    for(var i=0;i<(lod===0?12:7);i++)
      K.house(g,-2.0+(i%6)*0.8,-1.55+Math.floor(i/6)*0.85,0.62,0.55,
        0.42+(i%3)*0.13,cols[i%4],i%2?0xb5532f:0x0e7c8c,(i%3-1)*0.14,lod);
    zBoats(g,lod,[[-1.6,1.35,0.35,0.78],[-0.45,1.7,-0.3,0.78],[0.8,1.45,0.5,0.72],
      [1.85,1.8,-0.45,0.72]]);
    P(g,bx(0.4,0.15,1.6),0x9aa0a3,2.05,0.2,0.9); /* harbour jetty */
    if(lod<2)zPalms(g,lod,[[-2.05,-0.35,0.8],[1.35,-0.55,0.75]]);
    return{g:g,h:1.8,r:2.65};};
  B.kampungcoklat=function(lod,seed){var g=G();pad(g,2.55,2.4,0x7cc96a,seed);
    K.house(g,0.9,-1.15,1.7,1.1,0.72,0xfff3e0,0x5b3a1e,0.08,lod);
    P(g,bx(1.15,0.62,0.09),0x5b3a1e,0.9,1.28,-0.52); /* chocolate bar sign */
    for(var q=0;q<6;q++)P(g,bx(0.26,0.2,0.05),0x7a4a26,0.55+(q%3)*0.35,1.16+Math.floor(q/3)*0.26,-0.46);
    var spots=[[-1.8,-1.2],[-0.7,-1.5],[-1.9,0.1],[-0.8,-0.25],[-1.7,1.25],[-0.55,0.95],[0.65,0.75],[1.85,0.55]];
    spots.forEach(function(pt,i){K.tree(g,pt[0],pt[1],0.95,0x2f8f4e,"round",rng(seed+i));
      for(var k=0;k<(lod===0?6:3);k++){var a=k*1.05+i;
        var pod=P(g,sp(0.11,7,5),k%2?0xff8a3c:0xd9534f,
          pt[0]+Math.cos(a)*0.34,0.62+(k%3)*0.2,pt[1]+Math.sin(a)*0.34);
        pod.scale.set(0.75,1.45,0.75);}});
    if(lod<2){P(g,bx(1.5,0.08,0.95),0xd9c9a8,1.25,0.16,1.55); /* drying beans */
      for(var b2=0;b2<14;b2++)P(g,sp(0.07,6,5),0x6b4423,
        0.7+(b2%5)*0.28,0.24,1.3+Math.floor(b2/5)*0.26).scale.set(1,0.55,0.8);}
    return{g:g,h:2.0,r:2.55};};
  /* ===== city 17 Banyuwangi-Ijen-Baluran + Papuma Jember, research 2026-12-24 ===== */
  var BLUEFIRE=new THREE.MeshStandardMaterial({color:0x2e7cff,emissive:0x1a5cff,emissiveIntensity:1.7,roughness:0.4});
  var BLUECORE=new THREE.MeshStandardMaterial({color:0x9fd8ff,emissive:0x6fc4ff,emissiveIntensity:1.4,roughness:0.4});
  var IJENLAKE=new THREE.MeshStandardMaterial({color:0x3ec6b8,emissive:0x0e7c74,emissiveIntensity:0.35,roughness:0.18,metalness:0.1});
  function zBanteng(g,x,z,ry,s,coat){var b=G(g);b.position.set(x,0.12,z);
    b.rotation.y=ry||0;b.scale.setScalar(s||1);coat=coat||0x2b211c;
    var body=P(b,sp(0.34,12,9),coat,0,0.42,0);body.scale.set(1.35,0.95,0.85);
    P(b,sp(0.2,10,8),coat,0.28,0.58,0).scale.set(1,0.8,0.9);
    var head=P(b,sp(0.17,10,8),coat,0.55,0.42,0);head.scale.set(1.15,0.95,0.85);
    P(b,bx(0.16,0.14,0.2),0xd9c9a8,0.72,0.34,0);
    [-1,1].forEach(function(sd){
      var horn=P(b,co(0.045,0.34,7),0xe8dcc4,0.5,0.62,sd*0.2);
      horn.rotation.x=sd*1.15;horn.rotation.z=-0.35;
      P(b,sp(0.07,7,5),coat,0.42,0.52,sd*0.2);});
    var rump=P(b,sp(0.24,10,8),0xf3ead8,-0.42,0.44,0);
    rump.scale.set(0.55,0.95,0.92); /* white rump patch */
    [[0.3,0.16],[0.3,-0.16],[-0.3,0.16],[-0.3,-0.16]].forEach(function(q){
      P(b,cy(0.055,0.045,0.3,7),coat,q[0],0.22,q[1]);
      P(b,cy(0.048,0.042,0.16,7),0xf3ead8,q[0],0.08,q[1]);}); /* white stockings */
    var tail=P(b,cy(0.02,0.03,0.42,6),coat,-0.52,0.38,0);tail.rotation.z=0.35;
    return b;}
  function zDeer(g,x,z,ry,s){var b=G(g);b.position.set(x,0.12,z);
    b.rotation.y=ry||0;b.scale.setScalar(s||1);
    var body=P(b,sp(0.28,11,8),0xa86438,0,0.48,0);body.scale.set(1.35,0.9,0.78);
    var neck=P(b,cy(0.07,0.1,0.44,8),0xa86438,0.4,0.72,0);neck.rotation.z=-0.55;
    var head=P(b,sp(0.13,9,7),0xb5703e,0.58,0.94,0);head.scale.set(1.3,0.9,0.8);
    P(b,bx(0.14,0.1,0.13),0xd9c9a8,0.74,0.88,0);
    [-1,1].forEach(function(sd){
      var ant=P(b,cy(0.018,0.028,0.42,6),0xe8dcc4,0.5,1.22,sd*0.09);
      ant.rotation.x=sd*0.45;ant.rotation.z=0.3;
      var tine=P(b,cy(0.012,0.018,0.24,5),0xe8dcc4,0.42,1.3,sd*0.17);
      tine.rotation.x=sd*0.9;
      P(b,sp(0.06,7,5),0xa86438,0.48,1.02,sd*0.14);});
    [[0.26,0.13],[0.26,-0.13],[-0.26,0.13],[-0.26,-0.13]].forEach(function(q){
      P(b,cy(0.035,0.028,0.48,6),0x8a4b2a,q[0],0.24,q[1]);});
    var tail=P(b,co(0.06,0.2,7),0xf3ead8,-0.42,0.56,0);tail.rotation.z=0.7;
    return b;}
  function zPeacock(g,x,z,ry,s){var b=G(g);b.position.set(x,0.12,z);
    b.rotation.y=ry||0;b.scale.setScalar(s||1);
    var fan=P(b,new THREE.CylinderGeometry(0.52,0.52,0.05,18,1,false,0,Math.PI),
      0x1f9d63,0,0.52,-0.14);
    fan.rotation.x=Math.PI/2;fan.rotation.y=Math.PI/2;
    for(var i=0;i<7;i++){var a=i/6*Math.PI;
      P(b,sp(0.055,7,5),i%2?0x2f7fe0:0xffc531,
        Math.cos(a)*0.42,0.52+Math.sin(a)*0.42,-0.1).scale.set(1,1.35,0.5);}
    var body=P(b,sp(0.17,10,8),0x2456a6,0,0.3,0.08);body.scale.set(0.85,0.9,1.25);
    var neck=P(b,cy(0.04,0.06,0.42,8),0x2f7fe0,0,0.62,0.24);neck.rotation.x=0.25;
    P(b,sp(0.09,9,7),0x2f7fe0,0,0.86,0.3);
    for(var c=0;c<3;c++)P(b,sp(0.03,6,5),0x3fd0dd,(c-1)*0.05,1.0,0.3);
    [-0.07,0.07].forEach(function(lx){P(b,cy(0.018,0.018,0.24,5),0x8a6f45,lx,0.12,0.08);});
    return b;}
  function zAcacia(g,x,z,s,lod){var b=G(g);b.position.set(x,0.1,z);b.scale.setScalar(s);
    P(b,cy(0.05,0.09,0.85,7),0x6b4a30,0,0.42,0);
    [-0.5,0,0.5].forEach(function(off){
      var br=P(b,cy(0.03,0.05,0.7,6),0x6b4a30,off*0.55,1.05,off*0.3);
      br.rotation.z=-off*1.1;});
    [[0,1.42,0,0.85],[0.5,1.3,0.2,0.55],[-0.5,1.32,-0.15,0.58]].forEach(function(q,i){
      var c=P(b,ic(q[3],lod===0?1:0),i%2?0x7a8a3e:0x8a9a44,q[0],q[1],q[2]);
      c.scale.y=0.34;}); /* flat umbrella canopy */
    return b;}
  function zTrembesi(g,x,z,s,seed,lod){var b=G(g);b.position.set(x,0.1,z);
    b.scale.setScalar(s);var r=rng(seed);
    for(var i=0;i<4;i++)P(b,cy(0.16-i*0.025,0.21-i*0.025,0.42,9),
      i%2?0x6b4a30:0x5c4632,(r()-0.5)*0.15,0.21+i*0.38,(r()-0.5)*0.15);
    for(var l=0;l<5;l++){var a=l/5*Math.PI*2+seed;
      var limb=P(b,cy(0.045,0.09,0.95,7),0x5c4632,
        Math.cos(a)*0.34,1.78,Math.sin(a)*0.34);
      limb.rotation.z=Math.cos(a)*0.85;limb.rotation.x=-Math.sin(a)*0.85;}
    [[0,2.28,0,0.98],[0.58,2.06,0.26,0.68],[-0.58,2.1,-0.2,0.72],
     [0.1,2.04,0.62,0.62],[-0.15,2.02,-0.6,0.64]].forEach(function(q,i){
      var c=P(b,ic(q[3],lod===0?1:0),i%2?0x2f6b33:0x3c7a3a,q[0],q[1],q[2]);
      c.scale.y=0.52;});
    var nf=lod===0?14:8;
    for(var f=0;f<nf;f++){var fa=f/nf*Math.PI*2+r()*0.4,fr=0.78+r()*0.48;
      var fern=P(b,co(0.055,0.55+r()*0.42,6),f%3?0x6b8f4e:0x87a85e,
        Math.cos(fa)*fr,1.7,Math.sin(fa)*fr);
      fern.rotation.x=Math.PI;} /* hanging fern curtains */
    return b;}
  function zFerry(g,x,z,ry,s,lod){var b=G(g);b.position.set(x,0.14,z);
    b.rotation.y=ry||0;b.scale.setScalar(s||1);
    P(b,bx(1.3,0.26,0.54),0x2456a6,0,0.13,0);
    var bow=P(b,sp(0.27,10,8),0x2456a6,0.68,0.13,0);bow.scale.set(1.1,0.5,1);
    P(b,bx(1.12,0.1,0.58),0xffffff,0,0.3,0);
    P(b,bx(0.88,0.3,0.47),0xffffff,-0.04,0.5,0);
    P(b,bx(0.9,0.09,0.49),0x2f7fe0,-0.04,0.58,0);
    P(b,bx(0.42,0.24,0.42),0xf3efe6,0.3,0.76,0);
    P(b,bx(0.44,0.08,0.44),0x2f7fe0,0.3,0.84,0);
    P(b,cy(0.09,0.11,0.36,9),0xff5a3c,-0.44,0.84,0);
    if(lod<2)[-0.52,-0.28].forEach(function(cx,i){
      P(b,bx(0.2,0.11,0.34),[0xffc531,0x12b5a5][i],cx,0.4,0);});
    var wake=P(b,bx(0.85,0.03,0.62),
      new THREE.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:0.55,roughness:0.4}),
      -1.05,0.03,0);
    return b;}
  function zGandrung(g,x,z,s){var b=G(g);b.position.set(x,0.12,z);b.scale.setScalar(s);
    P(b,cy(0.36,0.44,0.24,14),0xd9d2c3,0,0.12,0);
    P(b,co(0.31,0.78,14),0xc2274b,0,0.63,0); /* skirt */
    P(b,cy(0.17,0.19,0.1,12),GOLD,0,1.0,0);
    P(b,cy(0.13,0.17,0.44,11),0x8a1f3d,0,1.26,0);
    var armL=P(b,cy(0.04,0.05,0.58,7),0xd9a077,-0.34,1.42,0);armL.rotation.z=1.05;
    var armR=P(b,cy(0.04,0.05,0.58,7),0xd9a077,0.36,1.5,0.08);armR.rotation.z=-1.25;
    var fan=P(b,co(0.3,0.42,12),0xffc531,0.68,1.72,0.12);
    fan.scale.z=0.22;fan.rotation.z=-0.5; /* dancer fan */
    P(b,sp(0.145,11,9),0xd9a077,0,1.66,0);
    var crown=P(b,sp(0.19,12,9),GOLD,0,1.82,-0.04);crown.scale.set(1.25,0.75,0.7);
    for(var i=0;i<7;i++){var a=(i-3)*0.34;
      var spike=P(b,co(0.045,0.3,6),i%2?0xc2274b:0xffc531,
        Math.sin(a)*0.24,1.98+Math.cos(a)*0.08,-0.08);
      spike.rotation.z=-a;}
    return b;}
  function zTurtle(g,x,z,ry,s){var b=G(g);b.position.set(x,0.12,z);
    b.rotation.y=ry||0;b.scale.setScalar(s||1);
    var shell=P(b,sp(0.34,14,10),0x3c6b3a,0,0.2,0);shell.scale.set(1.25,0.55,1);
    var dome=P(b,sp(0.26,12,9),0x55854a,0,0.27,0);dome.scale.set(1.2,0.5,0.95);
    P(b,sp(0.11,9,7),0x6b9a5e,0.48,0.2,0);
    [[0.28,0.34],[0.28,-0.34],[-0.3,0.34],[-0.3,-0.34]].forEach(function(q){
      var fl=P(b,sp(0.13,8,6),0x55854a,q[0],0.1,q[1]);
      fl.scale.set(1.3,0.35,0.8);fl.rotation.y=q[1]>0?-0.5:0.5;});
    return b;}
  /* Kawah Ijen: truncated cone, milky-turquoise lake disc, yellow sulfur
     shore, ceramic pipes, electric-blue fire, miners with twin baskets */
  B.ijen=function(lod,seed){var g=G();pad(g,2.7,2.55,0x7a8a5e,seed);
    hill(g,2.55,1.35,2.35,0x5d8f52,lod===0?36:18,seed+1,0,0,0.2);
    hill(g,2.0,1.95,1.85,0x7a7264,lod===0?34:17,seed+2,0,-0.1,0.26);
    P(g,cy(1.32,1.95,1.15,lod===0?36:20),0x8a8378,0,1.72,-0.1); /* truncated cone */
    var rim=P(g,tor(1.24,0.3,lod===0?16:9,lod===0?36:20),0x9a8f7a,0,2.3,-0.1);
    rim.rotation.x=Math.PI/2;rim.scale.set(1,0.9,0.62);
    var lake=P(g,cy(1.14,1.14,0.12,lod===0?36:20),IJENLAKE,0,2.3,-0.1);
    lake.scale.z=0.9; /* the turquoise disc icon, near rim level */
    for(var i=0;i<(lod===0?9:5);i++){var a=Math.PI*0.75+i*0.32;
      var crust=P(g,sp(0.24,9,7),i%2?0xf2c230:0xe8b41e,
        Math.cos(a)*0.92,2.36,-0.1+Math.sin(a)*0.8);
      crust.scale.set(1.25,0.32,0.9);} /* sulfur crust sector */
    for(var p2=0;p2<6;p2++){
      var pipe=P(g,cy(0.05,0.065,0.52,8),0x9a9484,
        -0.72+p2*0.13,2.42,0.42+(p2%2)*0.14);
      pipe.rotation.z=0.5;pipe.rotation.x=-0.35;} /* ceramic pipes */
    for(var f2=0;f2<7;f2++){
      var fx=-0.62+f2*0.14,fz=0.55+((f2*37)%3)*0.1,fh=0.42+((f2*53)%4)*0.11;
      P(g,co(0.11,fh,9),BLUEFIRE,fx,2.42+fh/2,fz);
      P(g,co(0.055,fh*0.62,8),BLUECORE,fx,2.42+fh*0.31,fz);}
    var glow=P(g,cy(0.55,0.62,0.05,20),
      new THREE.MeshStandardMaterial({color:0x2e7cff,transparent:true,opacity:0.4,roughness:0.4,emissive:0x1a5cff,emissiveIntensity:0.8}),
      -0.2,2.4,0.58);
    for(var sm=0;sm<(lod===0?6:3);sm++){
      var plume=P(g,sp(0.3+sm*0.07,10,8),
        new THREE.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:0.62-sm*0.07,roughness:1}),
        0.15+sm*0.34,2.85+sm*0.16,-0.35-sm*0.06);
      plume.scale.set(1.35,0.6,1);} /* fume drifting across lake */
    [[-1.15,0.85],[1.25,0.55],[0.75,-1.25]].forEach(function(q,i){
      var miner=zStatue(g,q[0],q[1],0.34,[0xffc531,0xff5a3c,0x12b5a5][i]);
      miner.position.y=1.62;
      [-1,1].forEach(function(sd){
        P(miner,bx(0.3,0.34,0.3),0xf2c230,sd*0.42,0.95,0);});});
    for(var dt=0;dt<(lod===0?6:3);dt++){var da=dt*1.15+0.6;
      var dx=Math.cos(da)*1.55,dz=-0.1+Math.sin(da)*1.35;
      P(g,cy(0.03,0.05,0.62,6),0x8a8378,dx,2.15,dz);
      var br=P(g,cy(0.015,0.03,0.42,5),0x8a8378,dx+0.14,2.45,dz);
      br.rotation.z=-0.8;} /* dead rim trees */
    K.trees(g,[[-2.05,1.45,0.85,1],[2.1,1.3,0.8,1],[-2.2,-0.7,0.75,1],
      [2.2,-1.2,0.7,1],[1.45,1.95,0.65,1]],lod);
    return{g:g,h:3.45,r:2.7};};
  /* Baluran: gold plain in front, flat-top cone behind, banteng + peacock,
     watchtower, Bama white crescent on the strait side */
  B.baluran=function(lod,seed){var g=G();pad(g,2.7,2.55,0xd9a94a,seed);
    P(g,cy(2.45,2.6,0.14,lod===0?36:20),0xc79a3e,0,0.14,0.25).scale.z=0.9;
    P(g,cy(0.46,1.5,1.95,lod===0?30:16),0x6e7a5a,-0.35,1.05,-1.35);
    P(g,cy(0.5,0.62,0.22,lod===0?24:14),0x7d8a66,-0.35,2.08,-1.35); /* flat top */
    hill(g,1.9,0.75,1.15,0x8a9a5e,lod===0?26:13,seed+1,-0.4,-1.55,0.18);
    var hole=P(g,cy(0.52,0.58,0.09,22),WATER(0x2f9fd1),0.75,0.22,0.75);
    hole.scale.z=0.78; /* Bekol waterhole */
    var mud=P(g,tor(0.54,0.09,7,26),0xa8843e,0.75,0.22,0.75);
    mud.rotation.x=Math.PI/2;mud.scale.set(1,0.78,0.7);
    var track=P(g,bx(0.42,0.05,3.4),0xe3c98a,-0.9,0.2,0.5);track.rotation.y=0.22;
    var tower=G(g);tower.position.set(-1.65,0.12,-0.35);
    [[-0.22,-0.22],[0.22,-0.22],[-0.22,0.22],[0.22,0.22]].forEach(function(q){
      P(tower,cy(0.04,0.05,1.15,7),0x6b4a30,q[0],0.58,q[1]);});
    P(tower,bx(0.72,0.5,0.72),0xfff3e0,0,1.4,0);
    P(tower,bx(0.74,0.16,0.74),0x2f7fe0,0,1.5,0);
    P(tower,co(0.62,0.42,4),0x8a4a34,0,1.86,0,Math.PI/4);
    zBanteng(g,0.1,1.25,0.5,1.05,0x2b211c);
    zBanteng(g,-0.85,0.75,-0.4,0.88,0x8a4b2a);
    zBanteng(g,1.35,1.65,2.6,0.85,0x9a5a34);
    zDeer(g,-1.55,1.55,0.9,0.9);
    zDeer(g,1.75,0.15,-1.9,0.82);
    zPeacock(g,1.55,1.05,-0.7,0.95);
    [[-2.0,0.6,1.0],[0.55,-0.55,0.9],[-0.25,1.95,0.85],[2.05,-0.85,0.95],
     [-1.25,-1.15,0.8],[1.15,-1.5,0.78]].forEach(function(q){
      zAcacia(g,q[0],q[1],q[2],lod);});
    if(lod<2){zAcacia(g,-2.25,1.85,0.75,lod);zAcacia(g,0.9,2.05,0.72,lod);}
    P(g,bx(0.85,0.08,2.6),WATER(0x1fa8c9),2.35,0.14,-0.7); /* Bali Strait edge */
    var bama=P(g,cy(0.62,0.68,0.09,20,1),0xffffff,1.95,0.18,-0.7);
    bama.scale.set(0.55,1,1.9); /* Bama white crescent */
    [[1.8,-1.75],[1.95,0.35]].forEach(function(q,i){
      var mg=P(g,ic(0.42,lod===0?1:0),0x2f7d4a,q[0],0.38,q[1]);mg.scale.y=0.65;});
    return{g:g,h:2.75,r:2.7};};
  /* De Djawatan: giant fern-draped trembesi tunnel over a dirt avenue */
  B.djawatan=function(lod,seed){var g=G();pad(g,2.65,2.5,0x4e8f3f,seed);
    P(g,bx(0.95,0.07,4.7),0xc9a86f,0,0.15,0); /* dirt avenue */
    P(g,bx(0.14,0.08,4.7),0xa8843e,-0.55,0.15,0);
    P(g,bx(0.14,0.08,4.7),0xa8843e,0.55,0.15,0);
    var spots=[[-1.35,-1.7,1.05],[1.35,-1.55,1.0],[-1.45,-0.35,1.12],
      [1.45,-0.2,1.08],[-1.35,1.05,1.0],[1.35,1.2,1.05],
      [-0.7,-2.05,0.92],[0.75,1.95,0.9],[-2.05,0.45,0.85],[2.05,0.55,0.85]];
    spots.forEach(function(q,i){zTrembesi(g,q[0],q[1],q[2],seed+i*13,lod);});
    if(lod<2)zTrembesi(g,0,-1.15,0.8,seed+99,lod);
    for(var ray=0;ray<3;ray++){
      var beam=P(g,co(0.42,2.9,lod===0?16:9),
        new THREE.MeshStandardMaterial({color:0xfff3c4,transparent:true,opacity:0.17,roughness:1,depthWrite:false}),
        -0.65+ray*0.65,1.65,-0.7+ray*0.75);
      beam.rotation.z=0.32;beam.rotation.x=Math.PI;} /* god rays */
    [[-0.25,1.55,0xff5a3c],[0.3,0.9,0xffc531],[-0.15,0.15,0x12b5a5],
     [0.22,-0.75,0xdb2777]].forEach(function(q){
      var vis=zStatue(g,q[0],q[1],0.3,q[2]);vis.position.y=0.16;});
    var sign=G(g);sign.position.set(0.95,0.12,2.05);
    P(sign,cy(0.04,0.04,0.72,7),0x6b4a30,-0.32,0.36,0);
    P(sign,cy(0.04,0.04,0.72,7),0x6b4a30,0.32,0.36,0);
    P(sign,bx(0.95,0.42,0.07),0x2f6b33,0,0.82,0);
    P(sign,bx(0.8,0.1,0.08),0xffc531,0,0.88,0);
    return{g:g,h:3.25,r:2.65};};
  /* Banyuwangi town + Ketapang ferry + cropped Bali sliver */
  B.ketapang=function(lod,seed){var g=G();pad(g,2.7,2.55,0x9ad56b,seed);
    var cols=[0xfff3e0,0xffe0b2,0xe0f2fe,0xfce7f3];
    for(var i=0;i<(lod===0?12:7);i++)
      K.house(g,-2.05+(i%4)*0.72,-1.6+Math.floor(i/4)*0.95,0.6,0.54,
        0.42+(i%3)*0.14,cols[i%4],i%2?0xb65c3d:0x8a4a34,(i%3-1)*0.12,lod);
    zGandrung(g,-0.85,0.95,1.05);
    P(g,bx(0.55,0.07,3.6),0x5a5f66,0.05,0.16,-0.2); /* coast road */
    P(g,bx(0.5,0.16,3.9),0x9aa0a3,0.62,0.2,-0.1); /* Ketapang quay */
    [[0.62,-1.45],[0.62,1.15]].forEach(function(q){
      P(g,cy(0.05,0.06,1.0,7),0xe8e8e8,q[0],0.7,q[1]);
      var jib=P(g,bx(0.95,0.08,0.08),0xff8a3c,q[0]+0.34,1.18,q[1]);});
    P(g,bx(1.35,0.09,4.9),WATER(0x1b6fa8),1.5,0.13,0); /* Bali Strait */
    P(g,bx(0.5,0.07,4.9),WATER(0x39b5c4),1.02,0.16,0);
    for(var fd=0;fd<5;fd++)
      P(g,bx(0.16,0.04,0.09),0xffffff,0.95+fd*0.3,0.2,-0.55);
    zFerry(g,1.45,-0.55,0,0.95,lod);
    zFerry(g,1.62,1.35,Math.PI,0.8,lod);
    hill(g,0.95,1.15,2.3,0x4e7d46,lod===0?26:13,seed+3,2.55,-0.5,0.16);
    hill(g,0.8,0.8,1.6,0x5d8f52,lod===0?22:11,seed+4,2.65,1.35,0.16);
    var gate=K.gapura(g,0.72,0x8a6f5a,lod,true);
    gate.position.set(2.15,0.12,-0.55);gate.rotation.y=Math.PI/2;
    if(lod<2)K.house(g,2.2,0.45,0.55,0.5,0.4,0xfff3e0,0xb65c3d,0.3,lod);
    K.trees(g,[[-2.25,1.75,0.8,0],[-0.1,-2.05,0.75,0],[2.3,-1.95,0.7,0]],lod);
    return{g:g,h:2.85,r:2.7};};
  /* Raung: bigger than Ijen but duller, dark empty caldera, no lake/fire */
  B.raung=function(lod,seed){var g=G();pad(g,2.7,2.55,0x6f9a52,seed);
    hill(g,2.6,1.5,2.4,0x5d8f52,lod===0?36:18,seed+1,0,0,0.2);
    hill(g,2.05,2.25,1.9,0x6e675e,lod===0?34:17,seed+2,0,-0.1,0.28);
    P(g,cy(0.98,1.7,1.35,lod===0?34:18),0x7a7264,0,2.05,-0.1);
    var rim=P(g,tor(0.92,0.27,lod===0?15:9,lod===0?34:18),0x5e594f,0,2.74,-0.1);
    rim.rotation.x=Math.PI/2;rim.scale.set(1,0.9,0.66);
    var bowl=P(g,cy(0.84,0.84,0.1,lod===0?30:16),0x3d3a36,0,2.7,-0.1);
    bowl.scale.z=0.9; /* dark empty caldera */
    for(var i=0;i<6;i++){var a=0.7+i*0.5;
      var gl=P(g,bx(0.17,0.06,1.85),0xcfc8b8,
        Math.sin(a)*1.6,1.0,Math.cos(a)*1.5-0.1);
      gl.rotation.y=a;gl.rotation.x=0.52;} /* gullied flanks */
    for(var sm=0;sm<(lod===0?5:3);sm++){
      var ash=P(g,sp(0.28+sm*0.08,10,8),
        new THREE.MeshStandardMaterial({color:0xb8b0a0,transparent:true,opacity:0.55-sm*0.07,roughness:1}),
        0.1+sm*0.3,3.25+sm*0.2,-0.25);
      ash.scale.set(1.3,0.58,1);}
    K.trees(g,[[-2.05,1.4,0.85,1],[2.1,1.25,0.8,1],[-2.2,-0.75,0.75,1],
      [2.2,-1.25,0.7,1],[1.4,1.95,0.65,1],[-1.35,1.95,0.65,1]],lod);
    return{g:g,h:3.8,r:2.7};};
  /* Alas Purwo + G-Land: deep forest peninsula, Sadengan banteng, wave tube */
  B.alaspurwo=function(lod,seed){var g=G();pad(g,2.7,2.55,0x26532e,seed);
    hill(g,2.45,0.95,1.85,0x2f6b33,lod===0?32:16,seed+1,-0.35,-0.85,0.22);
    var trees=[];
    for(var t=0;t<(lod===0?30:16);t++){
      var a=t*2.4,rr2=0.45+((t*37)%10)/10*1.55;
      trees.push([-0.35+Math.cos(a)*rr2*1.15,-0.85+Math.sin(a)*rr2*0.82,
        0.85+(t%4)*0.14,0]);}
    K.trees(g,trees,lod);
    var clear=P(g,cy(0.78,0.85,0.09,24),0xb9c25a,1.05,0.18,-0.25);
    clear.scale.z=0.8; /* Sadengan clearing */
    zBanteng(g,0.85,-0.15,0.7,0.85,0x2b211c);
    zBanteng(g,1.45,-0.55,2.4,0.72,0x8a4b2a);
    P(g,bx(5.1,0.09,1.85),WATER(0x1493b8),0,0.12,1.85); /* Grajagan Bay */
    P(g,bx(5.1,0.07,0.75),0xf6dc9f,0,0.16,1.05);
    var curl=P(g,tor(0.78,0.24,lod===0?14:8,lod===0?28:14,Math.PI*1.2),
      WATER(0x2fa8c9),-0.85,0.72,1.72);
    curl.rotation.z=0.45; /* Plengkung left-hand tube */
    var curl2=P(g,tor(0.5,0.17,lod===0?12:7,lod===0?22:12,Math.PI*1.1),
      WATER(0x3fd0dd),0.55,0.55,1.95);
    curl2.rotation.z=0.45;
    for(var i=0;i<(lod===0?12:6);i++)
      P(g,sp(0.1,7,5),0xffffff,-1.85+i*0.34,0.26+((i*31)%3)*0.1,2.28);
    var board=P(g,bx(0.55,0.05,0.17),0xffc531,-0.85,0.42,1.78);
    board.rotation.y=0.5;
    var surfer=zStatue(g,-0.85,1.78,0.42,0xff5a3c);surfer.position.y=0.42;
    if(lod<2){K.house(g,1.95,0.75,0.8,0.65,0.5,0xfff3e0,0x2f6b33,0.15,lod);
      zPalms(g,lod,[[-2.05,0.75,0.85],[2.15,-1.35,0.8]]);}
    return{g:g,h:2.35,r:2.7};};
  /* Pulau Merah: lone forested cone in the surf, red soil band, sandbar */
  B.pulaumerah=function(lod,seed){var g=G();pad(g,2.65,2.5,0x17b6c9,seed);
    P(g,bx(5.1,0.09,3.4),WATER(0x1fc8d8),0,0.12,0.75);
    P(g,bx(5.1,0.08,1.55),0xefe3c8,0,0.16,-1.75); /* beach arc */
    hill(g,1.35,1.0,1.0,0x7cc96a,lod===0?26:13,seed+1,-1.7,-2.0,0.18);
    hill(g,1.3,0.9,0.95,0x86c95e,lod===0?26:13,seed+2,1.75,-2.05,0.18);
    P(g,cy(0.32,1.05,1.55,lod===0?30:16),0x3e7040,0,0.95,0.55); /* islet cone */
    P(g,cy(0.72,0.92,0.42,lod===0?28:15),0xa64b32,0,0.62,0.55); /* red soil band */
    hill(g,0.62,0.62,0.58,0x2f8f4e,lod===0?24:12,seed+3,0,0.55,0.24)
      .position.y=1.55;
    var foam=P(g,tor(1.08,0.1,7,32),0xffffff,0,0.22,0.55);
    foam.rotation.x=Math.PI/2;foam.scale.set(1,0.92,0.6);
    var bar=P(g,bx(0.42,0.06,1.7),0xefe3c8,0.15,0.2,-0.55);
    bar.rotation.y=0.12; /* low-tide sandbar */
    for(var i=0;i<(lod===0?10:5);i++)
      P(g,sp(0.09,7,5),0xffffff,-2.0+i*0.44,0.24+((i*29)%3)*0.09,2.05);
    [[-1.55,-1.35,0xff5a3c],[-1.25,-1.3,0xffc531],[1.45,-1.35,0x12b5a5],
     [1.75,-1.28,0x2f7fe0]].forEach(function(q){
      var sb=P(g,bx(0.16,0.72,0.05),q[2],q[0],0.55,q[1]);
      sb.rotation.z=0.18;}); /* surfboards */
    if(lod<2){K.umbrella(g,-0.75,-1.5,0xff5a3c);K.umbrella(g,0.85,-1.55,0xffc531);
      zPalms(g,lod,[[-2.05,-1.15,0.85],[2.1,-1.1,0.8]]);}
    zBoats(g,lod,[[-1.85,1.45,0.4,0.72],[1.9,1.55,-0.4,0.72]]);
    return{g:g,h:2.55,r:2.65};};
  /* Meru Betiri + Sukamade: dark sand turtle beach, dense forest behind */
  B.merubetiri=function(lod,seed){var g=G();pad(g,2.65,2.5,0x2a5a34,seed);
    hill(g,2.5,1.05,1.7,0x26532e,lod===0?32:16,seed+1,-0.2,-1.15,0.22);
    var trees=[];
    for(var t=0;t<(lod===0?26:14);t++){
      var a=t*2.35,rr3=0.4+((t*41)%10)/10*1.6;
      trees.push([-0.2+Math.cos(a)*rr3*1.2,-1.15+Math.sin(a)*rr3*0.75,
        0.85+(t%4)*0.13,0]);}
    K.trees(g,trees,lod);
    P(g,bx(5.1,0.09,1.7),WATER(0x1493b8),0,0.12,1.95);
    var dark=P(g,cy(2.35,2.5,0.1,lod===0?32:18),0x4a423c,0,0.17,1.05);
    dark.scale.z=0.42; /* dark volcanic sand, contrasts Papuma white */
    var cove=P(g,cy(0.62,0.68,0.08,22),WATER(0x1fc8a8),1.95,0.2,0.55);
    cove.scale.z=0.8; /* Teluk Hijau */
    zTurtle(g,-0.55,1.25,-0.5,1.15);
    zTurtle(g,0.75,1.55,2.7,0.8);
    for(var i=0;i<8;i++){
      P(g,sp(0.07,7,5),0x332c28,-0.95+i*0.16,0.24,1.55-i*0.07)
        .scale.set(1,0.4,1);} /* turtle track marks */
    for(var f3=0;f3<(lod===0?11:6);f3++)
      P(g,sp(0.09,7,5),0xffffff,-2.05+f3*0.42,0.25+((f3*31)%3)*0.09,2.25);
    if(lod<2){K.house(g,-1.95,0.35,0.85,0.65,0.5,0xfff3e0,0x2f6b33,0.1,lod);
      zPalms(g,lod,[[2.1,-0.75,0.8],[-2.15,-1.5,0.75]]);}
    return{g:g,h:2.3,r:2.65};};
  /* Papuma, Jember: white crescent, forested headland, sea-stack row */
  B.papuma=function(lod,seed){var g=G();pad(g,2.7,2.55,0xf5eedc,seed);
    P(g,bx(5.2,0.09,2.9),WATER(0x2aa7b8),0.35,0.12,1.25); /* turquoise surf */
    var cres=P(g,cy(2.35,2.5,0.1,lod===0?36:20),0xffffff,0.35,0.17,0.15);
    cres.scale.z=0.55; /* white sand crescent */
    hill(g,1.55,1.45,1.85,0x356b3a,lod===0?32:16,seed+1,-1.75,-0.85,0.22);
    hill(g,1.15,1.0,1.3,0x3c7a3a,lod===0?26:13,seed+2,-1.35,-1.65,0.2);
    var gazebo=G(g);gazebo.position.set(-1.75,1.42,-0.85);
    [[-0.24,-0.24],[0.24,-0.24],[-0.24,0.24],[0.24,0.24]].forEach(function(q){
      P(gazebo,cy(0.035,0.04,0.52,7),0x6b4a30,q[0],0.26,q[1]);});
    P(gazebo,co(0.52,0.4,4),0xb5532f,0,0.72,0,Math.PI/4);
    K.trees(g,[[-2.25,0.35,0.9,0],[-1.15,-2.0,0.85,0],[-2.3,-1.75,0.8,0],
      [2.25,-1.55,0.75,0]],lod);
    var stacks=[[-0.55,1.55,1.15,0.42],[0.35,1.85,1.45,0.5],[1.2,1.6,1.0,0.4],
      [1.95,1.9,1.3,0.46],[-1.35,1.9,0.8,0.36],[0.85,2.25,0.72,0.34]];
    stacks.forEach(function(q,i){
      zRock(g,q[0],q[1],q[2],q[3],i%2?0x7d7468:0x9a8b74,seed+i*7,lod);
      var ring=P(g,tor(q[3]*1.25,0.07,6,24),0xffffff,q[0],0.24,q[1]);
      ring.rotation.x=Math.PI/2;ring.scale.set(1,0.9,0.6);}); /* foam rings */
    for(var i=0;i<(lod===0?12:6);i++)
      P(g,sp(0.09,7,5),0xffffff,-1.9+i*0.4,0.25+((i*31)%3)*0.09,2.42);
    [[-0.15,0.55],[0.95,0.35],[1.7,0.7]].forEach(function(q){
      var pool=P(g,cy(0.3,0.34,0.05,18),WATER(0x3fd0dd),q[0],0.24,q[1]);
      pool.scale.z=0.75;}); /* tide pools */
    if(lod<2){K.umbrella(g,0.15,-0.35,0xff5a3c);K.umbrella(g,1.55,-0.5,0x12b5a5);
      zPalms(g,lod,[[2.2,-0.95,0.85],[-0.55,-1.55,0.75]]);}
    return{g:g,h:2.6,r:2.7};};
  /* ===== city 18 Lombok, research 2026-12-24 ===== */
  function zLumbung(g,x,z,s,ry,lod){var b=G(g);b.position.set(x,0.12,z);
    b.rotation.y=ry||0;b.scale.setScalar(s||1);
    [[-0.32,-0.28],[0.32,-0.28],[-0.32,0.28],[0.32,0.28]].forEach(function(q){
      P(b,cy(0.045,0.055,0.62,7),0x6b4a30,q[0],0.31,q[1]);
      P(b,cy(0.17,0.17,0.05,12),0x8a6a42,q[0],0.6,q[1]);}); /* rat-guard discs */
    P(b,bx(0.95,0.14,0.82),0xa8843e,0,0.7,0); /* raised floor */
    P(b,bx(0.72,0.42,0.6),0xc9a86f,0,0.98,0);
    var roof=P(b,co(0.88,1.05,lod===0?16:10),0x8a6a42,0,1.72,0);
    roof.scale.z=0.82; /* oversized steep thatch bonnet */
    var ridge=P(b,sp(0.3,10,7),0x77582f,0,2.18,0);ridge.scale.set(1.5,0.45,0.7);
    if(lod<2)P(b,bx(0.3,0.4,0.03),0x5b3a1e,0,0.95,0.32);
    return b;}
  function zSwing(g,x,z,ry){var b=G(g);b.position.set(x,0.1,z);b.rotation.y=ry||0;
    [-0.34,0.34].forEach(function(q){P(b,cy(0.03,0.04,0.95,6),0x8a6a42,q,0.48,0);});
    P(b,cy(0.03,0.03,0.85,6),0x8a6a42,0,0.96,0,0,0,Math.PI/2);
    [-0.2,0.2].forEach(function(q){P(b,cy(0.012,0.012,0.55,5),0xf7f1e1,q,0.68,0);});
    P(b,bx(0.55,0.05,0.2),0xc98a4a,0,0.4,0);return b;}
  function zMinaret(g,x,z,h,col,lod){var b=G(g);b.position.set(x,0.12,z);
    P(b,bx(0.34,0.3,0.34),0xffffff,0,0.15,0);
    P(b,cy(0.09,0.12,h,lod===0?12:8),0xffffff,0,h/2+0.25,0);
    P(b,cy(0.17,0.17,0.07,12),0xe5e0d3,0,h*0.72+0.25,0);
    P(b,co(0.15,0.42,10),col||0x0a6b3c,0,h+0.46,0);
    P(b,sp(0.05,8,6),GOLD,0,h+0.72,0);return b;}
  function zPrincess(g,x,z,s){var b=G(g);b.position.set(x,0.12,z);b.scale.setScalar(s||1);
    P(b,co(0.34,0.95,14),0xc2274b,0,0.48,0); /* dress */
    P(b,cy(0.13,0.17,0.42,10),0x8a1f3d,0,1.12,0);
    P(b,sp(0.15,11,9),0xd9a077,0,1.5,0);
    var crown=P(b,sp(0.19,12,9),GOLD,0,1.64,-0.03);crown.scale.set(1.2,0.7,0.7);
    var scarf=P(b,bx(0.16,0.85,0.03),0xffc531,0.3,1.05,0.08);scarf.rotation.z=0.35;
    var arm=P(b,cy(0.04,0.05,0.55,7),0xd9a077,0.32,1.28,0.05);arm.rotation.z=-1.1;
    return b;}
  /* Rinjani: truncated cone, oval caldera W of summit, crescent Segara
     Anak, Barujari cone at lake east edge, NO snow cap */
  B.rinjani=function(lod,seed){var g=G();pad(g,2.75,2.6,0x5da854,seed);
    hill(g,2.6,1.15,2.4,0x4f8f46,lod===0?36:18,seed+1,0,0,0.2);
    hill(g,2.05,1.8,1.9,0x5d8f52,lod===0?34:17,seed+2,0.25,-0.1,0.24);
    P(g,cy(0.52,1.9,2.55,lod===0?40:22),0x7a6a58,0.62,1.72,-0.15); /* main cone E */
    P(g,cy(0.34,1.05,1.45,lod===0?36:20),0x8a7a68,0.72,2.85,-0.15); /* scree upper */
    var ridge=P(g,co(0.42,1.05,lod===0?20:12),0x6e5f4e,1.08,3.72,-0.15);
    ridge.scale.set(1.25,1,0.72); /* highest summit ridge, east rim */
    var rim=P(g,tor(1.02,0.26,lod===0?16:9,lod===0?40:22),0x8a7a68,-0.58,2.6,-0.15);
    rim.rotation.x=Math.PI/2;rim.scale.set(1.28,0.94,0.6); /* oval caldera rim */
    var lake=P(g,cy(1.0,1.0,0.14,lod===0?40:22),
      new THREE.MeshStandardMaterial({color:0x2fd4c4,emissive:0x0e7c74,
        emissiveIntensity:0.55,roughness:0.18,metalness:0.1}),-0.66,2.7,-0.15);
    lake.scale.set(1.28,1,0.92); /* Segara Anak disc */
    P(g,cy(0.16,0.5,0.9,lod===0?26:15),0x4c4238,0.3,2.95,-0.15);
    /* Barujari eats the lake's east edge -> crescent reads from above */
    for(var i=0;i<6;i++){var a=0.5+i*0.62;
      var gl=P(g,bx(0.16,0.06,1.7),0x9a8a74,
        0.62+Math.sin(a)*1.55,1.15,-0.15+Math.cos(a)*1.45);
      gl.rotation.y=a;gl.rotation.x=0.5;} /* radial gullies */
    var sav=P(g,sp(0.85,14,9),0xc9a84a,1.95,0.72,0.62);
    sav.scale.set(1.15,0.4,0.95); /* Sembalun savanna-gold E approach */
    var fall=P(g,bx(0.2,1.9,0.05),WATER(0xbfefff),-0.35,1.55,-1.72);
    fall.rotation.x=0.42; /* Senaru-side waterfall ribbon, north slope */
    [[-1.25,0.62,0xff5a3c],[-0.55,0.85,0xffc531],[0.25,0.72,0x12b5a5],
     [-1.6,-0.25,0x2f7fe0]].forEach(function(q){
      var tent=P(g,co(0.2,0.3,4),q[2],q[0],2.82,q[1]);tent.rotation.y=Math.PI/4;});
    K.trees(g,[[-2.15,1.35,0.9,1],[2.2,1.25,0.85,1],[-2.25,-0.9,0.8,1],
      [2.25,-1.35,0.75,1],[-1.5,2.0,0.7,0],[1.45,2.0,0.7,0]],lod);
    return{g:g,h:4.3,r:2.75};};
  function zGiliBase(g,lod,seed,sandR){pad(g,2.9,2.65,WATER(0x2fc8d8),seed);
    var reef=P(g,cy(sandR+0.42,sandR+0.55,0.1,lod===0?40:22),WATER(0x6fe3e8),0,0.14,0);
    reef.scale.set(1.14,1,0.84); /* pale reef halo */
    var sand=P(g,cy(sandR,sandR+0.12,0.14,lod===0?40:22),0xffffff,0,0.2,0);
    sand.scale.set(1.14,1,0.84); /* white coral rim */
    var green=P(g,cy(sandR-0.32,sandR-0.2,0.14,lod===0?36:20),0x7cc96a,0,0.27,0);
    green.scale.set(1.14,1,0.84);}
  /* Gili Trawangan: largest, westernmost, E strip, SW hill, W swings */
  B.gilitrawangan=function(lod,seed){var g=G();zGiliBase(g,lod,seed,2.2);
    hill(g,0.95,0.55,0.8,0x5da854,lod===0?24:13,seed+1,-1.25,0.72,0.18)
      .position.y=0.24; /* low SW hill, only gili that rises */
    var cols=[0xfff3e0,0xffe0b2,0xe0f2fe,0xfce7f3,0xffffff];
    for(var i=0;i<(lod===0?9:6);i++)
      K.house(g,1.62,-1.25+i*0.42,0.52,0.4,0.36+(i%3)*0.1,cols[i%5],
        i%2?0xb65c3d:0x0e7c8c,Math.PI/2+(i%3-1)*0.1,lod).position.y=0.3;
    zMinaret(g,1.05,-1.05,1.15,0x0a6b3c,lod).position.y=0.3;
    P(g,bx(0.85,0.08,0.3),0xa8843e,2.45,0.28,0.25); /* east jetty */
    zSwing(g,-2.5,-0.55,0.3).position.y=0.12;
    zSwing(g,-2.38,0.72,-0.2).position.y=0.12; /* sunset swings W */
    zPalms(g,lod,[[-1.7,-0.9,0.85],[-0.7,-1.25,0.8],[0.35,-1.05,0.85],
      [-0.35,0.15,0.8],[0.65,0.75,0.85],[-1.55,1.35,0.75],[0.9,1.3,0.75]]);
    if(lod<2)zPalms(g,lod,[[-0.95,-0.15,0.7],[0.15,-0.55,0.7]]);
    zBoats(g,lod,[[2.35,1.05,0.5,0.72],[1.15,1.95,-0.4,0.72]]);
    zTurtle(g,-0.6,-2.05,0.6,0.85).position.y=0.16;
    return{g:g,h:2.35,r:3.05};};
  /* Gili Meno: smallest, emptiest, salt lake, Nest statue ring W */
  B.gilineno=function(lod,seed){var g=G();zGiliBase(g,lod,seed,1.82);
    var salt=P(g,cy(0.58,0.62,0.07,26),WATER(0xd8f4f0),-0.15,0.36,0.05);
    salt.scale.z=0.8; /* inland salt-lake disc */
    zPalms(g,lod,[[-1.25,-0.85,0.8],[0.75,-0.95,0.75],[1.15,0.55,0.8],
      [-0.95,0.95,0.72],[0.45,1.05,0.7]]);
    K.house(g,1.05,-0.25,0.62,0.5,0.42,0xfff3e0,0x8a6a42,0.4,lod).position.y=0.3;
    P(g,bx(0.8,0.08,0.28),0xa8843e,2.15,0.28,0.45); /* one jetty E */
    var nestN=lod===0?14:10;
    for(var i=0;i<nestN;i++){var a=i/nestN*Math.PI*2;
      var fx=-2.42+Math.cos(a)*0.55,fz=Math.sin(a)*0.55;
      P(g,cy(0.07,0.09,0.42,7),0x9aa8a2,fx,0.32,fz);
      P(g,sp(0.09,8,6),0x8a9892,fx,0.6,fz);} /* Nest ring offshore W */
    zTurtle(g,0.7,1.95,2.6,0.9).position.y=0.16;
    zBoats(g,lod,[[1.9,1.35,-0.5,0.68]]);
    return{g:g,h:1.9,r:3.25};};
  /* Gili Air: closest to Lombok, village + mosque centre, harbour SE */
  B.giliair=function(lod,seed){var g=G();zGiliBase(g,lod,seed,2.02);
    var path=P(g,tor(1.5,0.06,6,lod===0?40:22),0xf2e3b4,0,0.35,0);
    path.rotation.x=Math.PI/2;path.scale.set(1.14,0.84,0.5); /* coast path loop */
    var cols=[0xfff3e0,0xffe0b2,0xf3e5cf,0xffffff];
    [[-0.85,-0.55],[0.75,-0.7],[-0.95,0.45],[0.85,0.35],[-0.15,0.85],
     [0.25,-1.0]].forEach(function(q,i){
      K.house(g,q[0],q[1],0.58,0.48,0.4+(i%3)*0.09,cols[i%4],
        0xb5532f,(i%3-1)*0.35,lod).position.y=0.3;}); /* village cluster */
    var mq=G(g);mq.position.set(-0.1,0.3,-0.15);
    P(mq,bx(0.78,0.5,0.78),0xffffff,0,0.25,0);
    var dome=P(mq,sp(0.42,lod===0?20:12,lod===0?12:8),0x0a6b3c,0,0.62,0);
    dome.scale.y=0.85;P(mq,sp(0.07,8,6),GOLD,0,1.08,0);
    zMinaret(g,0.55,-0.55,1.05,0x0a6b3c,lod).position.y=0.3;
    var jetty=P(g,bx(1.05,0.08,0.32),0xa8843e,1.95,0.28,1.35);
    jetty.rotation.y=-0.6; /* harbour SE */
    zBoats(g,lod,[[2.25,0.85,0.7,0.72],[1.55,2.0,-0.3,0.72]]);
    zPalms(g,lod,[[-1.75,-0.75,0.82],[1.55,-1.05,0.8],[-1.6,1.05,0.78],
      [0.95,1.25,0.75],[-0.45,-1.35,0.72]]);
    zTurtle(g,1.75,-1.8,2.2,0.9).position.y=0.16; /* turtle reef NE */
    return{g:g,h:2.2,r:3.1};};
  /* Senggigi: linear bay string W coast, pierced Batu Bolong S end */
  B.senggigi=function(lod,seed){var g=G();pad(g,2.35,2.8,0xf6dc9f,seed);
    P(g,bx(1.7,0.09,5.5),WATER(0x1fa8c9),-1.75,0.13,0); /* sea W */
    P(g,bx(0.85,0.07,5.5),WATER(0xf2a65a),-2.35,0.15,0); /* sunset amber */
    hill(g,1.55,1.2,2.55,0x4f8f46,lod===0?32:17,seed+1,1.45,0,0.2)
      .position.y=0.05; /* hills behind the strip */
    [-1.75,0,1.55].forEach(function(z){ /* three scalloped bays */
      var bay=P(g,cy(0.95,1.02,0.09,26),0xffffff,-0.95,0.2,z);
      bay.scale.set(0.72,1,1.05);});
    var roadPts=[[-0.15,-2.55],[0.12,-1.3],[-0.05,0],[0.15,1.25],[-0.3,2.35]];
    for(var i=0;i<roadPts.length-1;i++){var a=roadPts[i],b=roadPts[i+1],
      L=Math.hypot(b[0]-a[0],b[1]-a[1]);
      var seg=P(g,bx(L,0.06,0.34),0x5a5f66,(a[0]+b[0])/2,0.24,(a[1]+b[1])/2);
      seg.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0]);} /* coast road */
    [[0.72,-1.55],[0.8,-0.45],[0.72,0.65]].forEach(function(q,i){
      K.house(g,q[0],q[1],0.85,0.7,0.5+(i%2)*0.14,0xffffff,
        i%2?0xb65c3d:0x0e7c8c,0.15,lod).position.y=0.18;}); /* low resorts */
    zPalms(g,lod,[[-0.55,-2.1,0.8],[0.35,-0.95,0.75],[-0.5,0.55,0.8],
      [0.4,1.65,0.72],[1.15,-2.25,0.7]]);
    zBoats(g,lod,[[-1.25,-0.75,0.35,0.7],[-1.15,0.95,-0.3,0.7]]);
    /* Batu Bolong: pierced rock headland + tiered shrine, south end */
    var bb=G(g);bb.position.set(-1.3,0.12,2.1);
    zRock(bb,-0.34,0,1.05,0.34,0x6e6257,seed+3,lod);
    zRock(bb,0.34,0,1.05,0.34,0x7d7060,seed+4,lod);
    var lintel=P(bb,dd(0.52),0x75685a,0,1.32,0);lintel.scale.set(1.5,0.62,0.95);
    /* gap between pillars = the through-hole, sea visible behind */
    [[0.62,0.3],[0.46,0.28],[0.3,0.26]].forEach(function(q,i){
      P(bb,bx(q[0],q[1],q[0]),i%2?0x3a332c:0x4c4238,0,1.72+i*0.29,0);});
    P(bb,co(0.16,0.34,4),0x2e2822,0,2.72,0,Math.PI/4); /* meru shrine */
    hill(g,1.05,0.85,0.95,0x5d9a52,lod===0?26:14,seed+2,0.55,-2.35,0.18)
      .position.y=0.1; /* Malimbu headland N end */
    var gz=G(g);gz.position.set(0.55,0.92,-2.35);
    [[-0.2,-0.2],[0.2,-0.2],[-0.2,0.2],[0.2,0.2]].forEach(function(q){
      P(gz,cy(0.03,0.04,0.42,6),0x6b4a30,q[0],0.21,q[1]);});
    P(gz,co(0.46,0.34,4),0xb5532f,0,0.6,0,Math.PI/4);
    return{g:g,h:3.0,r:2.8};};
  /* Kuta-Mandalika: Kuta bay W, 17-corner circuit ribbon, Seger E */
  B.mandalika=function(lod,seed){var g=G();pad(g,2.75,2.6,0xa8b45e,seed);
    P(g,bx(5.3,0.09,1.5),WATER(0x1fc8d8),0,0.12,2.05); /* south sea */
    [[-1.7,1.35],[1.75,1.3]].forEach(function(q){ /* Kuta + Seger bays */
      var bay=P(g,cy(1.05,1.12,0.09,28),0xffffff,q[0],0.19,q[1]);
      bay.scale.set(1.05,1,0.62);});
    var cols=[0xfff3e0,0xffe0b2,0xe0f2fe,0xfce7f3];
    for(var i=0;i<(lod===0?6:4);i++)
      K.house(g,-2.25+i*0.16,0.55-i*0.34,0.55,0.46,0.38+(i%3)*0.1,
        cols[i%4],i%2?0xb65c3d:0x0e7c8c,0.5,lod).position.y=0.14;
    P(g,bx(1.9,0.07,0.3),0xe9e4d8,-1.7,0.22,1.05).rotation.y=0.25;
    /* circuit ribbon: irregular 17-corner loop, NOT a generic oval */
    var pts=[[-1.45,0.62],[-0.65,0.82],[0.55,0.78],[1.5,0.5],[1.88,-0.12],
      [1.38,-0.58],[1.7,-1.28],[0.92,-1.74],[0.02,-1.56],[-0.55,-1.94],
      [-1.38,-1.62],[-1.74,-0.82],[-1.28,-0.24]];
    for(var s2=0;s2<pts.length;s2++){var a2=pts[s2],b2=pts[(s2+1)%pts.length],
      L2=Math.hypot(b2[0]-a2[0],b2[1]-a2[1]);
      var seg2=P(g,bx(L2+0.3,0.09,0.36),0x3a3f4a,(a2[0]+b2[0])/2,0.24,
        (a2[1]+b2[1])/2);
      seg2.rotation.y=-Math.atan2(b2[1]-a2[1],b2[0]-a2[0]);
      var kerb=P(g,bx(0.3,0.11,0.44),s2%2?0xffffff:0xff3b30,a2[0],0.25,a2[1]);
      kerb.rotation.y=-Math.atan2(b2[1]-a2[1],b2[0]-a2[0]);} /* red/white kerbs */
    P(g,bx(1.95,0.34,0.44),0xffffff,0.1,0.38,0.28); /* pit building */
    P(g,bx(2.0,0.09,0.5),0x2f7fe0,0.1,0.6,0.28);
    [0,1,2].forEach(function(rw){ /* grandstand steps S of straight */
      P(g,bx(1.7-rw*0.18,0.16,0.3),rw%2?0xffc531:0xe9e4d8,
        0.1,0.3+rw*0.17,1.28+rw*0.05);});
    hill(g,1.5,0.55,0.95,0x97a854,lod===0?26:14,seed+1,0.1,-0.75,0.16)
      .position.y=0.14; /* grassy infield */
    zLumbung(g,-2.05,-1.85,0.85,0.3,lod);
    zLumbung(g,2.15,-1.95,0.8,-0.25,lod); /* lumbung inland edge */
    /* Seger: Princess Mandalika statue group on shore rock */
    zRock(g,2.0,1.72,0.55,0.4,0x8d8378,seed+5,lod);
    zPrincess(g,2.0,1.72,0.92).position.y=0.62;
    zStatue(g,1.45,1.95,0.5,0x12b5a5).position.y=0.2;
    zStatue(g,2.5,2.0,0.5,0xffc531).position.y=0.2;
    for(var f=0;f<(lod===0?9:5);f++)
      P(g,sp(0.09,7,5),0xffffff,-2.1+f*0.52,0.24+((f*29)%3)*0.08,2.5);
    zPalms(g,lod,[[-2.35,-0.6,0.78],[2.4,-0.7,0.75],[-1.15,1.55,0.7]]);
    return{g:g,h:2.3,r:2.75};};
  /* Bukit Merese + Tanjung Aan double bay */
  B.merese=function(lod,seed){var g=G();pad(g,2.7,2.55,0xa8b45e,seed);
    P(g,bx(5.2,0.09,1.9),WATER(0x1fc8d8),0,0.12,1.8);
    hill(g,2.0,1.3,1.55,0x97a854,lod===0?34:18,seed+1,0,-0.85,0.18)
      .position.y=0.08; /* grassy headland */
    hill(g,1.35,0.85,1.1,0xa8b45e,lod===0?28:15,seed+2,-1.35,-1.35,0.18)
      .position.y=0.08;
    [[-1.2,1.25],[1.2,1.25]].forEach(function(q){ /* double bay */
      var bay=P(g,cy(1.12,1.2,0.09,30),0xffffff,q[0],0.19,q[1]);
      bay.scale.set(1.02,1,0.66);});
    zRock(g,0,1.7,0.7,0.42,0x9a8b74,seed+3,lod); /* point between bays */
    var pathPts=[[0,0.75],[-0.25,0.05],[0.2,-0.65],[0,-1.15]];
    for(var i=0;i<pathPts.length-1;i++){var a=pathPts[i],b=pathPts[i+1],
      L=Math.hypot(b[0]-a[0],b[1]-a[1]);
      var seg=P(g,bx(L,0.06,0.26),0xe3c98a,(a[0]+b[0])/2,0.72+i*0.3,
        (a[1]+b[1])/2);
      seg.rotation.y=-Math.atan2(b[1]-a[1],b[0]-a[0]);} /* viewpoint path */
    var gz=G(g);gz.position.set(0,1.38,-1.15);
    [[-0.22,-0.22],[0.22,-0.22],[-0.22,0.22],[0.22,0.22]].forEach(function(q){
      P(gz,cy(0.035,0.045,0.5,6),0x6b4a30,q[0],0.25,q[1]);});
    P(gz,co(0.52,0.4,4),0x8a6a42,0,0.72,0,Math.PI/4);
    zStatue(g,0.55,-0.95,0.42,0xff5a3c).position.y=1.18;
    for(var f=0;f<(lod===0?10:6);f++)
      P(g,sp(0.09,7,5),0xffffff,-2.15+f*0.47,0.24+((f*31)%3)*0.08,2.42);
    zPalms(g,lod,[[-2.25,0.35,0.78],[2.25,0.3,0.75],[-1.85,-1.8,0.7]]);
    K.trees(g,[[1.9,-1.75,0.75,0],[-2.3,-0.9,0.7,0]],lod);
    return{g:g,h:2.55,r:2.7};};
  /* Lumbung Sasak village cluster, generic forms (not a Sade claim) */
  B.lumbung=function(lod,seed){var g=G();pad(g,2.7,2.55,0x8fd46a,seed);
    var earth=P(g,cy(1.95,2.05,0.09,32),0xd9c9a8,0,0.17,0.1);
    earth.scale.z=0.88;
    zLumbung(g,-1.25,-0.95,1.05,0.25,lod);
    zLumbung(g,0.15,-1.25,1.15,-0.1,lod);
    zLumbung(g,1.45,-0.85,1.0,-0.35,lod);
    zLumbung(g,-0.75,0.75,0.95,0.5,lod);
    zLumbung(g,0.95,0.85,1.05,0.15,lod);
    if(lod<2)zLumbung(g,-1.95,0.15,0.8,0.9,lod);
    K.fence(g,[[-2.25,1.75],[-0.6,1.95],[1.1,1.9],[2.3,1.6]],0.42,0x8a6a42,0.34,lod);
    [[-2.15,2.15],[2.15,2.1]].forEach(function(q,i){ /* rice patch edge */
      P(g,bx(1.15,0.07,0.75),i?0x9fd9f2:0xa8c256,q[0],0.2,q[1]);});
    zPalms(g,lod,[[-2.3,-1.6,0.82],[2.35,-1.7,0.8],[2.4,0.6,0.72]]);
    K.trees(g,[[-2.35,1.0,0.8,0],[0.1,1.65,0.7,0]],lod);
    zStatue(g,0.15,1.35,0.42,0xc2274b).position.y=0.2;
    return{g:g,h:2.75,r:2.7};};
  /* ===== city 19 Makassar-Tana Toraja, research 2026-12-24 ===== */
  function zTongkonan(g,x,z,s,ry,lod,alang){var b=G(g);b.position.set(x,0.12,z);
    b.rotation.y=ry||0;b.scale.setScalar(s||1);
    var legN=alang?2:3;
    for(var lx=-1;lx<=1;lx+=2)for(var lz=0;lz<legN;lz++){
      P(b,cy(alang?0.09:0.055,alang?0.1:0.065,0.72,8),0x5b4630,lx*0.34,0.36,-0.62+lz*0.62);
      if(alang)P(b,cy(0.17,0.17,0.05,12),0x8a6a42,lx*0.34,0.68,-0.62+lz*0.62);}
    P(b,bx(0.92,0.13,1.62),0x6e5233,0,0.78,0); /* raised floor */
    P(b,bx(0.8,0.62,1.42),alang?0x8a6a42:0x2e2620,0,1.15,0); /* small dark body */
    if(!alang){/* carved north facade: black ground, red/yellow/white motifs */
      P(b,bx(0.84,0.66,0.05),0x1d1712,0,1.16,-0.74);
      var fc=[0xc2274b,0xffc531,0xffffff,0xc2274b];
      for(var fi=0;fi<4;fi++){var dia=P(b,bx(0.17,0.17,0.03),fc[fi],
        -0.3+fi*0.2,1.32,-0.78);dia.rotation.z=Math.PI/4;
        P(b,bx(0.05,0.3,0.03),fc[(fi+1)%4],-0.3+fi*0.2,1.02,-0.78);}
      P(b,bx(0.3,0.44,0.04),0x120e0a,0,1.05,-0.79); /* door */
      /* tulak somba front post + stacked pale buffalo horns */
      P(b,cy(0.055,0.07,1.85,8),0x4c3a26,0,0.95,-0.98);
      for(var hn=0;hn<(lod===0?6:4);hn++){
        var horn=P(b,tor(0.17-hn*0.012,0.032,6,14,Math.PI),0xf2e8d5,
          0,0.55+hn*0.24,-1.0);
        horn.rotation.z=0;horn.rotation.y=0;}}
    /* boat-saddle roof: slabs along N-S axis, sagging middle, upswept ends */
    var segs=lod===0?11:7;
    for(var ri=0;ri<segs;ri++){var t=ri/(segs-1)*2-1;
      var ry2=1.62+Math.pow(Math.abs(t),2.2)*0.95;
      var slab=P(b,bx(1.28+Math.abs(t)*0.34,0.13,2.75/segs+0.05),
        ri%2?0x3a2c20:0x463627,0,ry2,t*1.32);
      slab.rotation.x=-t*0.72;
      var ridge=P(b,bx(0.16,0.1,2.75/segs+0.05),0x2e2118,0,ry2+0.1,t*1.32);
      ridge.rotation.x=-t*0.72;}
    [-1,1].forEach(function(e){/* prow/stern tips overhanging both ends */
      var tip=P(b,co(0.15,0.62,8),0x2e2118,0,2.78,e*1.52);
      tip.rotation.x=e*0.5;
      P(b,cy(0.04,0.05,0.95,7),0x4c3a26,0,1.95,e*1.28);});
    return b;}
  /* Tana Toraja Ke'te Kesu: 3 tongkonan N-facing vs 3 alang, terraces */
  B.tongkonan=function(lod,seed){var g=G();pad(g,2.85,2.65,0x6fbf58,seed);
    var c=G(g);c.rotation.y=0.42; /* angle row so N facades catch camera */
    [[-1.65,0.72],[0,0.95],[1.65,0.72]].forEach(function(q){
      zTongkonan(c,q[0],-1.05,q[1],0,lod,false);});
    [[-1.55,0.52],[0,0.58],[1.55,0.52]].forEach(function(q){
      zTongkonan(c,q[0],1.35,q[1],Math.PI,lod,true);});
    P(c,bx(4.6,0.07,0.85),0xd9c9a8,0,0.16,0.15); /* open yard */
    /* burial cliff behind (north), tau-tau balcony, restrained */
    [[-2.2,-2.25,1.7],[-0.7,-2.45,2.1],[0.9,-2.4,1.9],[2.3,-2.2,1.5]]
      .forEach(function(q,i){zRock(c,q[0],q[1],q[2],0.62,
        i%2?0x8d8378:0x9a8b74,seed+i*5,lod);});
    P(c,bx(0.85,0.08,0.3),0x6e5233,0.9,1.25,-2.05);
    for(var tt=0;tt<4;tt++)P(c,cy(0.045,0.06,0.34,7),0xd9c9a8,
      0.62+tt*0.19,1.46,-2.05); /* tau-tau figures on balcony */
    /* terraced paddies stepping down south/east edges */
    for(var tr=0;tr<4;tr++){
      P(g,bx(4.9-tr*0.5,0.09,0.42),[0x8fd14f,0xa8c256,0x9fd9f2,0x7fbf5a][tr],
        0.25,0.2+tr*0.02,2.25-tr*0.05).rotation.y=0.06;
      P(g,bx(0.42,0.09,3.6-tr*0.4),[0xa8c256,0x8fd14f,0x7fbf5a,0x9fd9f2][tr],
        2.45-tr*0.06,0.2,-0.2);}
    K.trees(g,[[-2.5,1.6,0.85,1],[2.55,-1.7,0.8,1],[-2.55,-0.6,0.75,0]],lod);
    return{g:g,h:3.6,r:2.9};};
  /* Rammang-Rammang: sheer flat-top karst towers, Pute river boat, Berua */
  B.rammang=function(lod,seed){var g=G();pad(g,2.85,2.65,0x8fd14f,seed);
    for(var gx=0;gx<5;gx++)for(var gz=0;gz<4;gz++)
      P(g,bx(1.02,0.06,0.92),(gx+gz)%2?0xa8c256:0x9fd9f2,
        -2.2+gx*1.1,0.15,-1.8+gz*1.05); /* paddy/pond checkerboard */
    var towers=[[-1.9,-1.5,3.1,0.46],[-0.7,-1.85,3.7,0.52],[0.75,-1.6,3.3,0.48],
      [1.95,-1.35,2.7,0.42],[-2.05,0.15,2.5,0.4],[1.9,0.35,3.0,0.45],
      [-0.15,-0.55,2.2,0.36],[0.95,1.55,2.4,0.4],[-1.75,1.7,2.0,0.36]];
    towers.forEach(function(q,i){
      var tw=P(g,cy(q[3]*0.82,q[3]*1.12,q[2],lod===0?18:11),
        i%2?0x8d9299:0x7d848c,q[0],0.15+q[2]/2,q[1]);
      tw.scale.z=0.82;
      var cap=P(g,sp(q[3]*1.02,12,8),i%2?0x4f8f46:0x5da854,
        q[0],0.18+q[2],q[1]);cap.scale.set(1,0.38,0.85); /* green cap */
      for(var st=0;st<(lod===0?3:1);st++)
        P(g,bx(0.09,q[2]*0.55,0.04),0x5da854,
          q[0]+(st-1)*q[3]*0.5,0.15+q[2]*0.62,q[1]+q[3]*0.78);
      zRock(g,q[0]+q[3]*0.9,q[1]+0.3,0.55,0.22,0x9aa0a3,seed+i*3,lod);});
    /* S-curve Pute river threading between towers */
    var river=[[-2.7,2.3],[-1.4,1.15],[-0.2,0.55],[0.55,-0.25],[0.35,-1.25],
      [1.15,-2.15],[2.2,-2.6]];
    for(var rs=0;rs<river.length-1;rs++){var a=river[rs],bb=river[rs+1],
      L=Math.hypot(bb[0]-a[0],bb[1]-a[1]);
      var seg=P(g,bx(L+0.25,0.07,0.52),WATER(0x2fb9c9),
        (a[0]+bb[0])/2,0.21,(a[1]+bb[1])/2);
      seg.rotation.y=-Math.atan2(bb[1]-a[1],bb[0]-a[0]);}
    var boat=G(g);boat.position.set(-0.55,0.26,0.72);boat.rotation.y=0.7;
    P(boat,bx(1.55,0.13,0.3),0x8a5a34,0,0.07,0);
    [-1,1].forEach(function(e){var prow=P(boat,co(0.15,0.5,6),0x77582f,
      e*0.95,0.16,0);prow.rotation.z=-e*1.25;});
    P(boat,bx(0.55,0.06,0.42),0xc9a86f,-0.15,0.32,0);
    [-0.38,0.08].forEach(function(x){P(boat,cy(0.025,0.025,0.3,6),
      0x6b4a30,x,0.2,0);});
    P(boat,sp(0.09,8,6),0xd9a077,0.45,0.34,0); /* boatman */
    /* Kampung Berua stilt houses ringed by karst */
    [[1.35,0.95],[2.05,1.35],[0.75,1.95]].forEach(function(q,i){
      var hs=G(g);hs.position.set(q[0],0.15,q[1]);hs.rotation.y=i*0.5-0.4;
      [[-0.24,-0.2],[0.24,-0.2],[-0.24,0.2],[0.24,0.2]].forEach(function(p){
        P(hs,cy(0.035,0.045,0.5,6),0x6b4a30,p[0],0.25,p[1]);});
      P(hs,bx(0.68,0.42,0.56),0xc9a86f,0,0.72,0);
      var rf=P(hs,co(0.58,0.5,4),0x8a6a42,0,1.18,0);rf.rotation.y=Math.PI/4;
      rf.scale.z=0.85;});
    /* Taman Batu stone-forest blades in front */
    for(var bl=0;bl<(lod===0?9:5);bl++){
      var blade=P(g,co(0.13,0.75+((bl*37)%4)*0.16,5),0x9aa0a3,
        -2.35+bl*0.34,0.5,2.35-((bl*23)%3)*0.16);
      blade.rotation.z=(bl%3-1)*0.14;}
    if(lod<2){var mist=P(g,tor(1.9,0.16,8,36),
      new THREE.MeshStandardMaterial({color:0xffffff,transparent:true,
        opacity:0.35,roughness:1}),0,2.15,-1.2);
      mist.rotation.x=Math.PI/2;mist.scale.set(1.25,0.8,0.5);} /* rammang mist */
    return{g:g,h:4.05,r:2.9};};
  function zButterfly(g,x,y,z,s,c1,c2,ry){var b=G(g);b.position.set(x,y,z);
    b.rotation.y=ry||0;b.scale.setScalar(s||1);
    P(b,cy(0.045,0.06,0.62,7),0x2e2620,0,0,0).rotation.x=Math.PI/2;
    P(b,sp(0.09,8,6),0x2e2620,0,0.05,-0.36);
    [-1,1].forEach(function(e){
      var w1=P(b,sp(0.34,12,8),c1,e*0.34,0.1,-0.14);
      w1.scale.set(1.25,0.14,0.85);w1.rotation.z=e*0.5;
      var w2=P(b,sp(0.26,11,8),c2,e*0.28,0.06,0.24);
      w2.scale.set(1.15,0.14,0.8);w2.rotation.z=e*0.42;});
    return b;}
  /* Bantimurung: wide tiered curtain, pool, caves, giant butterflies */
  B.bantimurung=function(lod,seed){var g=G();pad(g,2.85,2.65,0x4f8f46,seed);
    hill(g,2.6,1.5,1.5,0x3c7a3a,lod===0?32:16,seed+1,0,-1.55,0.2)
      .position.y=0.1; /* forested karst amphitheatre */
    /* pale limestone cliff arc */
    for(var ci=0;ci<7;ci++){var ca=(ci-3)*0.3;
      var cliff=P(g,bx(0.78,2.15-Math.abs(ci-3)*0.16,0.55),
        ci%2?0xd9d2c0:0xcabfa8,Math.sin(ca)*2.15,1.2,-1.05-Math.cos(ca)*0.35+0.35);
      cliff.rotation.y=ca;}
    /* wide water curtain, broader than tall, three tiers */
    [[2.7,1.15,1.72,-0.62],[2.35,0.85,1.05,-0.38],[2.0,0.6,0.55,-0.12]]
      .forEach(function(q,i){
        var sheet=P(g,bx(q[0],q[1],0.09),WATER(i?0xbfefff:0xe6fbff),
          0,q[2],q[3]);sheet.rotation.x=0.14;
        for(var fo=0;fo<(lod===0?8:5);fo++)
          P(g,sp(0.11,7,5),0xffffff,-q[0]/2+0.2+fo*(q[0]-0.4)/7,
            q[2]-q[1]/2+0.04,q[3]+0.12);});
    var pool=P(g,cy(1.65,1.8,0.12,lod===0?36:20),WATER(0x2fd4c4),0,0.22,0.85);
    pool.scale.z=0.72; /* turquoise plunge pool */
    for(var sw=0;sw<(lod===0?9:5);sw++)
      P(g,sp(0.1,7,5),0xffffff,-1.25+sw*0.31,0.31,0.28+((sw*29)%3)*0.14);
    /* two dark cave mouths flanking the falls */
    [-1,1].forEach(function(e){
      var cave=P(g,cy(0.42,0.42,0.14,18),0x241d16,e*1.95,0.78,-0.55);
      cave.rotation.x=Math.PI/2;cave.scale.y=1;
      var lip=P(g,tor(0.44,0.09,7,20),0xb8ab90,e*1.95,0.78,-0.46);
      for(var st2=0;st2<3;st2++)P(g,co(0.06,0.3,6),0xe8e0cc,
        e*1.95+(st2-1)*0.2,1.02,-0.44).rotation.x=Math.PI;});
    /* stone staircase up the east side */
    for(var sq=0;sq<8;sq++)P(g,bx(0.52,0.11,0.34),0xb8ab90,
      2.25,0.32+sq*0.21,0.75-sq*0.2);
    K.trees(g,[[-2.45,0.55,0.95,0],[2.5,-1.6,0.9,0],[-2.5,-1.7,0.9,0],
      [-1.55,1.95,0.8,0],[1.7,1.95,0.8,0]],lod);
    zButterfly(g,-1.35,2.55,0.55,1.15,0x2e2620,0xffc531,0.5);
    zButterfly(g,1.25,2.9,0.15,1.0,0x2f7fe0,0x6fd3ff,-0.6);
    zButterfly(g,0.25,3.35,-0.5,0.85,0xff8a3c,0x2e2620,0.2);
    if(lod<2){zButterfly(g,-2.15,1.85,1.25,0.75,0x2f7fe0,0x2e2620,1.1);
      zButterfly(g,2.2,2.1,1.05,0.8,0xffc531,0x2e2620,-1.0);}
    return{g:g,h:3.7,r:2.9};};
  /* Fort Rotterdam: turtle plan from above, exactly five bastions */
  B.fortrotterdam=function(lod,seed){var g=G();pad(g,2.85,2.65,0x9fd98a,seed);
    P(g,bx(1.15,0.08,5.2),WATER(0x1fa8c9),-2.55,0.13,0); /* sea W, head points here */
    var outline=[[-2.45,0],[-1.95,0.55],[-1.55,1.35],[-1.95,1.95],[-1.15,1.8],
      [0.2,1.72],[1.35,1.95],[1.85,1.35],[1.55,0.55],[1.95,0],[1.55,-0.55],
      [1.85,-1.35],[1.35,-1.95],[0.2,-1.72],[-1.15,-1.8],[-1.95,-1.95],
      [-1.55,-1.35],[-1.95,-0.55]];
    P(g,ext(shp(outline),0.52,0.06,2),0x5a5f66,0,0.1,0); /* dark rampart ring */
    var inner=outline.map(function(p){return[p[0]*0.8,p[1]*0.78];});
    P(g,ext(shp(inner),0.56,0.04,2),0x7fcd5e,0,0.1,0); /* green courtyard */
    var bastions=[[-2.25,0],[-1.75,-1.7],[-1.75,1.7],[1.6,-1.62],[1.6,1.62]];
    bastions.forEach(function(q,i){/* Bonie head W, Boeton/Bacan/Mandassar/Amboina */
      P(g,cy(0.3,0.38,0.62,lod===0?14:9),0x4c5157,q[0],0.42,-q[1]);
      var cannon=P(g,cy(0.055,0.075,0.55,8),0x1d2126,q[0]-0.18,0.82,-q[1]);
      cannon.rotation.z=1.25;cannon.rotation.y=i*0.7;});
    var blocks=[[-0.95,-1.05],[0.15,-1.18],[1.05,-0.95],[-1.05,0.95],
      [0.1,1.15],[1.1,0.9],[-1.25,0],[0.95,0.05]];
    blocks.forEach(function(q,i){/* white Dutch blocks, steep red roofs */
      var bh=0.5+(i%3)*0.14;
      P(g,bx(0.72,bh,0.55),0xffffff,q[0],0.66+bh/2,q[1]);
      var rf=P(g,co(0.58,0.48,4),0xb5532f,q[0],0.66+bh+0.24,q[1]);
      rf.rotation.y=Math.PI/4;rf.scale.set(1.25,1,0.95);
      if(lod<2)P(g,bx(0.16,0.3,0.04),0x4c3a26,q[0],0.85,q[1]+0.29);});
    P(g,bx(0.34,0.72,0.62),0x3a3f45,1.88,0.46,0); /* east gate block */
    P(g,bx(0.1,0.5,0.34),0x17130f,2.06,0.36,0); /* arched gate mouth */
    var moat=P(g,tor(1.55,0.13,7,26,Math.PI*0.75),WATER(0x3f9db8),
      -1.15,0.18,1.55);
    moat.rotation.x=Math.PI/2;moat.rotation.z=0.6; /* remnant moat arc SW */
    K.trees(g,[[-0.35,0.35,0.7,0],[0.45,-0.4,0.65,0]],lod);
    return{g:g,h:2.15,r:2.9};};
  /* Losari: paved promenade, letters, floating mosque on stilts, NO sand */
  B.losari=function(lod,seed){var g=G();pad(g,2.5,2.85,0xd9d2c0,seed);
    P(g,bx(2.3,0.09,5.7),WATER(0x1493b8),-1.85,0.13,0); /* Makassar Strait W */
    P(g,bx(0.75,0.07,5.7),WATER(0xf2a65a),-2.72,0.15,0); /* sunset amber */
    for(var ps=0;ps<6;ps++){var pz=-2.35+ps*0.94,px=0.15+Math.sin(ps*0.9)*0.22;
      var slab=P(g,bx(1.25,0.16,0.98),ps%2?0xe9e4d8:0xded5c2,px,0.24,pz);
      slab.rotation.y=Math.cos(ps*0.9)*0.1;
      if(ps%2===0)P(g,bx(0.85,0.14,0.8),0xe9e4d8,px-0.95,0.22,pz);
      /* railing posts along sea edge */
      for(var rp=0;rp<3;rp++)P(g,cy(0.028,0.028,0.34,6),0x8d9499,
        px-0.58,0.48,pz-0.32+rp*0.32);}
    /* giant PANTAI LOSARI block letters facing sea/camera */
    var letterC=[0xff5a3c,0xffc531,0x12b5a5,0x2f7fe0,0xff8a3c,0xc2274b,0x0e7c8c];
    P(g,bx(0.34,0.22,4.5),0x5a5f66,0.72,0.32,0);
    for(var lt=0;lt<7;lt++){var lz=-1.95+lt*0.65;
      P(g,bx(0.2,0.95,0.42),letterC[lt],0.72,0.9,lz);
      P(g,bx(0.2,0.2,0.5),letterC[lt],0.72,1.42,lz);
      if(lt%2===0)P(g,bx(0.2,0.18,0.46),letterC[lt],0.72,0.92,lz);}
    /* Amirul Mukminin floating mosque IN the water, west of strip */
    var mq=G(g);mq.position.set(-1.85,0.1,-1.35);
    [[-0.5,-0.5],[0.5,-0.5],[-0.5,0.5],[0.5,0.5],[0,0]].forEach(function(q){
      P(mq,cy(0.07,0.09,0.85,8),0x9aa0a3,q[0],0.42,q[1]);}); /* stilts */
    P(mq,bx(1.5,0.16,1.5),0xe9e4d8,0,0.9,0);
    P(mq,bx(1.05,0.72,1.05),0xffffff,0,1.34,0);
    var dome=P(mq,sp(0.62,lod===0?22:13,lod===0?14:9),GOLD,0,1.86,0);
    dome.scale.y=0.9;P(mq,sp(0.09,9,7),GOLD,0,2.5,0);
    zMinaret(mq,-0.72,0.62,1.5,0xffc531,lod).position.y=0.95;
    zMinaret(mq,0.72,0.62,1.5,0xffc531,lod).position.y=0.95;
    /* food carts + low city blocks east of promenade */
    for(var fc2=0;fc2<(lod===0?6:4);fc2++){
      K.house(g,1.75,-2.0+fc2*0.82,0.62,0.55,0.5+(fc2%3)*0.22,
        [0xfff3e0,0xffe0b2,0xe0f2fe][fc2%3],0xb5532f,0.08,lod).position.y=0.14;}
    zPalms(g,lod,[[1.15,-2.45,0.8],[1.2,2.45,0.8],[1.05,0.9,0.72]]);
    zBoats(g,lod,[[-2.35,1.15,0.4,0.8],[-1.55,2.25,-0.3,0.72]]);
    for(var f4=0;f4<(lod===0?10:6);f4++)
      P(g,sp(0.09,7,5),0xffffff,-0.95+((f4*17)%3)*0.12,0.26,-2.4+f4*0.52);
    return{g:g,h:3.35,r:2.9};};
  /* Masjid 99 Kubah: 99 domes in red-orange-yellow pyramid rings */
  B.masjid99=function(lod,seed){var g=G();pad(g,2.7,2.6,0xf2e3b4,seed);
    P(g,bx(1.0,0.08,5.1),WATER(0x1fa8c9),-2.45,0.13,0); /* reclaimed coast W */
    var domeC=[0xc2274b,0xe2483d,0xff5a3c,0xff8a3c,0xffb03c,0xffc531];
    var tiers=[[6,2.55,0.42],[5,2.1,0.92],[4,1.68,1.42],[3,1.26,1.92],
      [2,0.84,2.42]];
    var count=0;
    tiers.forEach(function(q,ti){
      P(g,bx(q[1]+0.42,0.34,q[1]+0.42),0xfff7ea,0,q[2]-0.2,0);
      for(var ix=0;ix<q[0];ix++)for(var iz=0;iz<q[0];iz++){
        var dx=q[0]>1?(ix/(q[0]-1)-0.5)*q[1]:0,
            dz=q[0]>1?(iz/(q[0]-1)-0.5)*q[1]:0;
        var dm=P(g,sp(0.27-ti*0.02,lod===0?16:10,lod===0?11:7),
          domeC[Math.min(5,ti+((ix+iz)%2))],dx,q[2]+0.08,dz);
        dm.scale.y=0.92;count++;}});
    /* crown ring brings the model to exactly 99 domes */
    for(var cr=0;cr<8;cr++){var ca2=cr/8*Math.PI*2;
      var cd=P(g,sp(0.2,13,9),domeC[4+(cr%2)],
        Math.cos(ca2)*0.42,2.82,Math.sin(ca2)*0.42);cd.scale.y=0.92;count++;}
    var top=P(g,sp(0.3,lod===0?18:11,12),GOLD,0,3.42,0);top.scale.y=1.05;
    P(g,sp(0.08,9,7),GOLD,0,3.82,0);
    zMinaret(g,1.95,-1.55,2.5,0xff5a3c,lod);
    K.house(g,1.85,1.45,0.85,0.7,0.55,0xffffff,0xff8a3c,0.2,lod)
      .position.y=0.12;
    zPalms(g,lod,[[-1.55,1.95,0.8],[2.25,0.35,0.78],[-1.7,-2.0,0.75]]);
    return{g:g,h:3.95,r:2.75,domes:count+1};};
  /* Pulau Samalona: coral islet, reef halo, jetty, palms */
  B.samalona=function(lod,seed){var g=G();pad(g,2.9,2.65,WATER(0x2fc8d8),seed);
    var reef=P(g,cy(2.45,2.6,0.1,lod===0?40:22),WATER(0x6fe3e8),0,0.14,0);
    reef.scale.set(1.12,1,0.86);
    var sand=P(g,cy(2.05,2.18,0.15,lod===0?40:22),0xffffff,0,0.2,0);
    sand.scale.set(1.12,1,0.86);
    var green=P(g,cy(1.68,1.8,0.15,lod===0?36:20),0x7cc96a,0,0.27,0);
    green.scale.set(1.12,1,0.86);
    K.house(g,-0.55,-0.45,0.78,0.65,0.52,0xfff3e0,0xb5532f,0.3,lod)
      .position.y=0.32;
    K.house(g,0.75,0.55,0.66,0.55,0.46,0xe0f2fe,0x0e7c8c,-0.25,lod)
      .position.y=0.32;
    P(g,bx(1.15,0.08,0.34),0xa8843e,2.25,0.3,0.95).rotation.y=-0.5;
    zPalms(g,lod,[[-1.45,-0.95,0.9],[0.25,-1.25,0.85],[1.45,-0.65,0.85],
      [-1.25,0.95,0.8],[0.55,1.2,0.78],[-0.25,0.15,0.72]]);
    zBoats(g,lod,[[2.45,0.35,0.6,0.8],[1.35,1.95,-0.4,0.72],[-2.2,1.25,0.3,0.7]]);
    zTurtle(g,-0.85,-2.0,0.7,0.9).position.y=0.16;
    for(var f5=0;f5<(lod===0?10:6);f5++)
      P(g,sp(0.09,7,5),0xffffff,-2.2+f5*0.48,0.25,2.25-((f5*19)%3)*0.15);
    return{g:g,h:2.3,r:3.05};};
  /* ===== city 20 Manado-Bunaken-Tomohon, research 2026-12-24 ===== */
  function zReefBase(g,lod,seed,sandR,sz){pad(g,2.9,2.65,WATER(0x1493b8),seed);
    var reef=P(g,cy(sandR+0.45,sandR+0.6,0.1,lod===0?40:22),WATER(0x6fe3e8),0,0.14,0);
    reef.scale.set(1.14,1,sz||0.84);
    var sand=P(g,cy(sandR,sandR+0.12,0.15,lod===0?40:22),0xffffff,0,0.2,0);
    sand.scale.set(1.14,1,sz||0.84);return sand;}
  function zCoral(g,lod,list){list.forEach(function(q,i){
    var c=[0xff8a3c,0xa78bfa,0xff4d6d,0xffc531][i%4];
    P(g,ic(0.17,lod===0?1:0),c,q[0],0.3,q[1]);
    var fan=P(g,co(0.2,0.42,6),c,q[0]+0.16,0.42,q[1]+0.08);
    fan.scale.z=0.3;fan.rotation.z=0.3;});}
  function zSmoke(g,x,y,z,s,lod){for(var i=0;i<(lod===0?6:4);i++){
    var puff=P(g,sp(0.2+i*0.07,lod===0?12:8,8),
      new THREE.MeshStandardMaterial({color:0xffffff,transparent:true,
        opacity:0.75-i*0.09,roughness:1}),x+i*0.13*s,y+i*0.3*s,z-i*0.05*s);
    puff.scale.y=0.72;}}
  function zConeGullies(g,cx,cz,r0,y0,n,col){for(var i=0;i<n;i++){
    var a=i/n*Math.PI*2+0.3;
    var gl=P(g,bx(0.13,0.05,r0*1.15),col,
      cx+Math.sin(a)*r0*0.62,y0,cz+Math.cos(a)*r0*0.62);
    gl.rotation.y=a;gl.rotation.x=0.62;}}
  /* Bunaken: low crescent, Lekuan vertical coral wall cutaway S, turtle */
  B.bunaken=function(lod,seed){var g=G();pad(g,2.95,2.7,WATER(0x0e7fa8),seed);
    var reef=P(g,cy(2.55,2.72,0.1,lod===0?44:24),WATER(0x6fe3e8),0,0.14,0);
    reef.scale.set(1.12,1,0.82); /* turquoise reef flat ring */
    /* crescent plateau: overlapping discs leaving a south bay bite */
    [[-1.25,-0.55,1.15],[0,-0.95,1.35],[1.25,-0.55,1.15],[-1.55,0.35,0.85],
     [1.55,0.35,0.85]].forEach(function(q){
      var d=P(g,cy(q[2],q[2]+0.1,0.34,lod===0?30:18),0x7cc96a,q[0],0.36,q[1]);
      d.scale.z=0.85;});
    hill(g,1.7,0.5,1.05,0x5da854,lod===0?28:15,seed+1,0,-0.75,0.16)
      .position.y=0.42; /* flat fossil-coral plateau, max ~71 m */
    /* Lekuan wall: vertical coral skirt dropping off the south edge */
    for(var wi=0;wi<(lod===0?13:8);wi++){var wa=-0.9+wi*((lod===0?13:8)-1>0?1.8/((lod===0?13:8)-1):0);
      var wx=Math.sin(wa)*2.35,wz=0.55+Math.cos(wa)*1.35;
      var wall=P(g,bx(0.42,1.05,0.3),wi%3?0x8a6a8f:0x6e5a7d,wx,0.32,wz);
      wall.rotation.y=wa;}
    zCoral(g,lod,[[-1.9,1.75],[-0.95,2.05],[0,2.15],[0.95,2.05],[1.9,1.75],
      [-2.45,0.9],[2.45,0.9]]);
    var cols=[0xfff3e0,0xffe0b2,0xe0f2fe,0xffffff];
    [[-1.15,-0.5],[-0.3,-0.85],[0.65,-0.6],[1.3,-0.25],[-0.75,0.05]]
      .forEach(function(q,i){K.house(g,q[0],q[1],0.52,0.44,0.36+(i%3)*0.08,
        cols[i%4],0xb5532f,(i%3-1)*0.3,lod).position.y=0.52;}); /* village */
    P(g,bx(0.9,0.08,0.3),0xa8843e,2.1,0.3,1.15).rotation.y=-0.5; /* jetty */
    zPalms(g,lod,[[-1.8,-1.15,0.85],[1.75,-1.1,0.85],[-0.15,-1.55,0.8],
      [2.05,0.25,0.75],[-2.05,0.2,0.75]]);
    zBoats(g,lod,[[1.35,2.25,0.4,0.85],[-1.7,2.1,-0.5,0.7]]); /* dive boat */
    zTurtle(g,-0.35,1.95,0.9,1.0).position.y=0.2;
    return{g:g,h:2.15,r:3.05};};
  /* Manado Tua: perfect symmetrical green cone from the sea, no smoke */
  B.manadotua=function(lod,seed){var g=G();zReefBase(g,lod,seed,2.15,0.9);
    hill(g,2.15,0.75,1.95,0x4f8f46,lod===0?34:18,seed+1,0,0,0.14)
      .position.y=0.22;
    P(g,co(1.72,2.9,lod===0?44:24),0x3c7a3a,0,1.85,0); /* the cone */
    P(g,co(1.05,1.9,lod===0?38:20),0x4f8f46,0,2.35,0);
    P(g,co(0.42,0.85,lod===0?28:16),0x5da854,0,3.05,0); /* green summit */
    zConeGullies(g,0,0,1.75,1.55,lod===0?10:6,0x2f6b34);
    zPalms(g,lod,[[-1.95,0.9,0.8],[1.95,0.85,0.8],[-1.6,-1.25,0.75],
      [1.65,-1.2,0.75]]);
    K.house(g,1.55,1.35,0.55,0.46,0.4,0xfff3e0,0xb5532f,0.4,lod)
      .position.y=0.28;
    P(g,bx(0.85,0.08,0.28),0xa8843e,2.35,0.3,1.5).rotation.y=-0.6;
    zBoats(g,lod,[[2.45,0.6,0.5,0.72],[-2.35,1.5,-0.4,0.68]]);
    zCoral(g,lod,[[-2.2,-0.7],[2.25,-0.75],[0.4,2.3]]);
    return{g:g,h:3.55,r:3.0};};
  /* Siladen: tiny flat white sand cay, dense palms, one resort jetty */
  B.siladen=function(lod,seed){var g=G();zReefBase(g,lod,seed,1.95,0.82);
    var green=P(g,cy(1.55,1.68,0.16,lod===0?36:20),0x7cc96a,0,0.3,0);
    green.scale.set(1.14,1,0.82); /* no topography at all */
    K.house(g,-0.55,-0.3,0.8,0.64,0.48,0xffffff,0x0e7c8c,0.25,lod)
      .position.y=0.36; /* resort */
    K.house(g,0.7,0.45,0.62,0.52,0.42,0xfff3e0,0xb65c3d,-0.3,lod)
      .position.y=0.36;
    P(g,bx(1.15,0.08,0.32),0xa8843e,2.15,0.3,0.95).rotation.y=-0.5;
    zPalms(g,lod,[[-1.5,-0.85,0.9],[-0.5,-1.15,0.88],[0.6,-1.05,0.9],
      [1.5,-0.7,0.85],[-1.45,0.75,0.85],[0.05,0.95,0.88],[1.35,0.9,0.8],
      [-0.15,-0.15,0.8],[0.95,0.05,0.78]]);
    zBoats(g,lod,[[2.4,0.25,0.6,0.75],[-1.9,1.7,-0.4,0.68]]);
    zTurtle(g,-0.9,-1.95,0.7,0.85).position.y=0.16;
    zCoral(g,lod,[[1.9,-1.5],[-2.2,-0.9]]);
    return{g:g,h:2.0,r:3.0};};
  /* Mantehage: largest, flattest mangrove pancake, tidal channel cuts */
  B.mantehage=function(lod,seed){var g=G();pad(g,2.95,2.7,WATER(0x1493b8),seed);
    var reef=P(g,cy(2.6,2.78,0.09,lod===0?42:24),WATER(0x6fe3e8),0,0.13,0);
    reef.scale.set(1.1,1,0.84);
    var pan=P(g,cy(2.3,2.42,0.2,lod===0?40:22),0x2f6b3a,0,0.26,0);
    pan.scale.set(1.1,1,0.84); /* dark mangrove pancake, barely above water */
    /* tidal channels cut across the flat */
    [[-2.2,0.4,0.3,0.55],[-0.6,-1.6,2.0,0.5],[0.9,1.7,-1.4,0.5],
     [2.3,-0.5,-0.4,0.55],[-1.5,1.8,0.6,0.42]].forEach(function(q){
      var ch=P(g,bx(Math.hypot(q[2]-q[0],q[3]-q[1])+0.4,0.07,0.34),
        WATER(0x2fb9c9),(q[0]+q[2])/2,0.38,(q[1]+q[3])/2);
      ch.rotation.y=-Math.atan2(q[3]-q[1],q[2]-q[0]);});
    var mang=[];for(var mi=0;mi<(lod===0?26:14);mi++){
      var ma=mi*2.4,md=0.5+((mi*37)%10)/10*1.7;
      mang.push([Math.cos(ma)*md*1.08,Math.sin(ma)*md*0.8,0.55+((mi*29)%4)*0.1,0,0.36]);}
    K.trees(g,mang,lod); /* dense mangrove canopy */
    K.house(g,1.5,1.15,0.58,0.48,0.42,0xfff3e0,0x8a6a42,0.35,lod)
      .position.y=0.36;
    P(g,bx(0.9,0.08,0.28),0xa8843e,2.3,0.3,1.5).rotation.y=-0.6;
    zBoats(g,lod,[[2.45,0.7,0.5,0.7],[-2.4,-1.2,-0.4,0.66]]);
    return{g:g,h:1.55,r:3.05};};
  /* Nain: smooth green dome 139 m, furthest north, reef ring */
  B.nain=function(lod,seed){var g=G();zReefBase(g,lod,seed,2.05,0.88);
    hill(g,1.95,1.35,1.75,0x5da854,lod===0?36:19,seed+1,0,-0.1,0.12)
      .position.y=0.24; /* dome, rounder + lower than Manado Tua */
    hill(g,1.3,0.95,1.15,0x6fbf58,lod===0?30:16,seed+2,0.25,-0.35,0.14)
      .position.y=0.55;
    var cols=[0xfff3e0,0xffe0b2,0xffffff];
    [[-1.15,1.05],[-0.25,1.35],[0.75,1.2]].forEach(function(q,i){
      K.house(g,q[0],q[1],0.52,0.44,0.38,cols[i%3],0xb5532f,(i-1)*0.3,lod)
        .position.y=0.3;});
    zPalms(g,lod,[[-1.95,0.35,0.82],[1.95,0.3,0.82],[-1.5,-1.3,0.75],
      [1.55,-1.25,0.75],[0.2,1.75,0.78]]);
    K.trees(g,[[-0.8,-0.7,0.8,0],[0.85,-0.85,0.75,0],[0.1,-1.35,0.7,0]],lod);
    P(g,bx(0.9,0.08,0.28),0xa8843e,1.9,0.3,1.55).rotation.y=-0.7;
    zBoats(g,lod,[[2.4,0.9,0.5,0.7],[-2.35,1.4,-0.4,0.66]]);
    zCoral(g,lod,[[-2.25,-0.8],[2.3,-0.85]]);
    return{g:g,h:2.15,r:3.0};};
  /* Manado city: bay-curve strip, Boulevard, Megamas, Soekarno Bridge */
  B.manadocity=function(lod,seed){var g=G();pad(g,2.85,2.7,0xd9d2c0,seed);
    P(g,bx(5.6,0.09,1.7),WATER(0x1493b8),-0.3,0.13,-2.05); /* Manado Bay N */
    var bay=P(g,cy(2.5,2.62,0.09,36),WATER(0x2fb9c9),0.4,0.15,-1.7);
    bay.scale.set(1.15,1,0.55); /* bay curve bite */
    hill(g,2.7,1.0,1.35,0x4f8f46,lod===0?30:16,seed+1,0.3,2.15,0.18)
      .position.y=0.08; /* green hills immediately behind the city */
    /* boulevard promenade arc along the waterfront */
    for(var bp=0;bp<7;bp++){var ba=-0.85+bp*0.28;
      var slab=P(g,bx(0.95,0.15,0.6),bp%2?0xe9e4d8:0xded5c2,
        Math.sin(ba)*2.35,0.26,-0.55-Math.cos(ba)*0.85+0.85);
      slab.rotation.y=ba;
      P(g,cy(0.03,0.03,0.4,6),0x8d9499,Math.sin(ba)*2.35,0.52,
        -0.85-Math.cos(ba)*0.85+0.85);}
    /* Megamas / Mantos mid-rise blocks, warm off-white + terracotta */
    var cols=[0xfff7ea,0xffe0b2,0xe0f2fe,0xf3e5cf,0xffffff];
    [[-1.7,0.75,1.15],[-0.85,0.55,1.5],[0.05,0.7,1.25],[0.95,0.5,1.65],
     [1.8,0.8,1.05],[-1.25,1.45,0.8],[0.5,1.5,0.95],[1.55,1.55,0.75]]
     .forEach(function(q,i){
      P(g,bx(0.68,q[2],0.6),cols[i%5],q[0],0.2+q[2]/2,q[1]);
      P(g,bx(0.74,0.1,0.66),0xb5532f,q[0],0.25+q[2],q[1]);
      if(lod<2)for(var wn=0;wn<3;wn++)
        P(g,bx(0.12,0.16,0.03),0x7dd3fc,q[0]-0.18+wn*0.18,
          0.55+((i+wn)%3)*0.32,q[1]-0.32);});
    /* Soekarno Bridge arc over the river mouth, east end */
    var river=P(g,bx(0.55,0.07,2.2),WATER(0x2fb9c9),2.25,0.18,0.1);
    for(var bs=0;bs<5;bs++){var bt=bs/4;
      var deck=P(g,bx(0.85,0.09,0.5),0xe9e4d8,1.65+bt*1.25,
        0.55+Math.sin(bt*Math.PI)*0.42,-0.55);
      deck.rotation.z=(0.5-bt)*0.55;}
    [-1,1].forEach(function(e){
      P(g,cy(0.06,0.08,0.85,8),0xffffff,2.28+e*0.42,0.6,-0.55);});
    var arch=P(g,tor(0.62,0.05,7,20,Math.PI),0xff5a3c,2.28,0.72,-0.55);
    /* harbour boats + palms on the promenade */
    zBoats(g,lod,[[-1.9,-1.75,0.4,0.75],[-0.5,-2.15,-0.3,0.7],
      [1.15,-1.95,0.55,0.72]]);
    zPalms(g,lod,[[-2.15,-0.35,0.78],[-0.9,-0.75,0.75],[0.55,-0.8,0.78],
      [1.9,-0.3,0.72]]);
    return{g:g,h:2.75,r:2.95};};
  /* Christ Blessing: white outstretched figure, tall pedestal, hill */
  B.yesusmemberkati=function(lod,seed){var g=G();pad(g,2.7,2.6,0x6fbf58,seed);
    hill(g,2.35,1.15,2.1,0x4f8f46,lod===0?32:17,seed+1,0,0.25,0.16)
      .position.y=0.1; /* Citraland hill */
    hill(g,1.55,0.8,1.4,0x5da854,lod===0?28:15,seed+2,0,-0.15,0.14)
      .position.y=0.55;
    P(g,cy(0.85,1.0,0.28,lod===0?26:15),0xe9e4d8,0,1.18,-0.15);
    P(g,cy(0.3,0.52,1.35,lod===0?20:12),0xf3efe6,0,1.95,-0.15);
    /* pedestal = 20 m of the 50 m total; figure above */
    var fig=G(g);fig.position.set(0,2.42,-0.15);fig.scale.setScalar(0.88);
    var robe=P(fig,co(0.42,1.25,lod===0?22:13),0xffffff,0,0.62,0);
    robe.scale.z=0.72;
    P(fig,cy(0.2,0.3,0.55,14),0xffffff,0,1.32,0); /* torso */
    P(fig,sp(0.19,lod===0?16:10,lod===0?12:8),0xffffff,0,1.78,0); /* head */
    [-1,1].forEach(function(e){ /* outstretched blessing arms */
      var arm=P(fig,cy(0.07,0.09,0.95,9),0xffffff,e*0.52,1.52,0);
      arm.rotation.z=e*1.15;
      P(fig,sp(0.09,8,6),0xffffff,e*0.95,1.74,0);});
    var sash=P(fig,bx(0.16,0.95,0.05),0xffc531,0.1,1.05,0.24);
    sash.rotation.z=0.3;
    K.trees(g,[[-1.95,0.9,0.85,0],[1.95,0.85,0.85,0],[-1.7,-1.3,0.8,0],
      [1.75,-1.25,0.8,0],[-2.15,-0.2,0.75,1],[2.2,-0.15,0.75,1]],lod);
    [[-0.9,1.55],[0.9,1.55]].forEach(function(q,i){
      K.house(g,q[0],q[1],0.62,0.52,0.44,0xfff3e0,0xb5532f,(i? -1:1)*0.3,lod)
        .position.y=0.42;});
    return{g:g,h:4.25,r:2.8};};
  /* Ban Hin Kiong: red temple, upturned ridges, dragon ornaments, 1819 */
  B.banhinkiong=function(lod,seed){var g=G();pad(g,2.7,2.6,0xd9d2c0,seed);
    P(g,bx(5.3,0.09,1.15),WATER(0x2fb9c9),0,0.13,-2.15); /* waterfront */
    P(g,bx(3.6,0.14,3.0),0xe9e4d8,0,0.2,0.15); /* courtyard */
    [[-1.95,0.9],[1.95,0.9],[-1.95,-0.75],[1.95,-0.75]].forEach(function(q,i){
      K.house(g,q[0],q[1],0.72,0.6,0.55,[0xfff3e0,0xffe0b2][i%2],
        0xb5532f,(i%2? -1:1)*0.15,lod).position.y=0.16;}); /* old town */
    var tp=G(g);tp.position.set(0,0.27,0.1);
    P(tp,bx(1.9,0.95,1.5),0xc2272f,0,0.48,0); /* red walls */
    P(tp,bx(0.62,0.72,0.06),0x5b1a12,0,0.4,-0.78); /* door */
    [-0.72,0.72].forEach(function(x){
      P(tp,cy(0.09,0.1,0.95,9),0xd62828,x,0.48,-0.78); /* red pillars */
      P(tp,sp(0.13,9,7),0xffc531,x,1.02,-0.78);});
    /* two curved roof tiers with upturned eave tips */
    [[2.5,1.95,1.12],[1.8,1.45,1.72]].forEach(function(q,ti){
      var roof=P(tp,co(q[0]*0.72,0.62,4),ti?0x0e7c8c:0x9a3412,0,q[2]+0.3,0);
      roof.rotation.y=Math.PI/4;roof.scale.set(1,1,q[1]/q[0]);
      P(tp,bx(q[0],0.09,q[1]),0xffc531,0,q[2],0); /* gold eave band */
      [-1,1].forEach(function(ex){[-1,1].forEach(function(ez){
        var tip=P(tp,co(0.11,0.42,6),0xffc531,ex*q[0]*0.52,q[2]+0.18,
          ez*q[1]*0.52);
        tip.rotation.z=-ex*0.7;tip.rotation.x=ez*0.7;});});});
    /* ridge dragons: arched bodies + heads, gold-green */
    [-1,1].forEach(function(e){
      var body=P(tp,tor(0.34,0.075,7,16,Math.PI*0.9),0x12b76a,
        e*0.55,2.42,0);
      body.rotation.z=e>0?-0.25:Math.PI+0.25;
      P(tp,sp(0.13,9,7),0xffc531,e*0.92,2.62,0);
      P(tp,co(0.07,0.26,6),0xd62828,e*1.02,2.78,0);});
    P(tp,sp(0.14,10,8),GOLD,0,2.72,0);
    /* lanterns + incense burner in the courtyard */
    [-1.25,1.25].forEach(function(x){
      P(tp,cy(0.03,0.03,0.85,6),0x5b4630,x,0.42,-1.25);
      var lant=P(tp,sp(0.17,11,8),0xff3b30,x,0.95,-1.25);lant.scale.y=0.85;});
    P(tp,cy(0.3,0.22,0.42,12),0x8a6a42,0,0.21,-1.3);
    zSmoke(tp,0,0.55,-1.3,0.55,lod);
    zPalms(g,lod,[[-2.25,-1.5,0.78],[2.25,-1.45,0.78]]);
    zBoats(g,lod,[[-1.4,-2.3,0.4,0.7],[1.5,-2.35,-0.4,0.68]]);
    return{g:g,h:3.35,r:2.8};};
  /* Klabat: tallest symmetrical forested cone, tiny crater lake, no smoke */
  B.klabat=function(lod,seed){var g=G();pad(g,2.85,2.7,0x5da854,seed);
    hill(g,2.6,0.95,2.4,0x3c7a3a,lod===0?34:18,seed+1,0,0.15,0.16)
      .position.y=0.12;
    P(g,co(2.05,4.2,lod===0?46:25),0x2f6b34,0,2.45,0); /* darkest green */
    P(g,co(1.35,2.9,lod===0?40:22),0x3c7a3a,0,3.35,0);
    P(g,co(0.62,1.45,lod===0?30:17),0x4f8f46,0,4.35,0);
    var rim=P(g,tor(0.34,0.11,lod===0?10:6,lod===0?26:15),0x5d9a52,0,5.02,0);
    rim.rotation.x=Math.PI/2; /* crater dimple */
    P(g,cy(0.3,0.3,0.07,20),WATER(0x2fd4c4),0,5.02,0); /* crater lake */
    zConeGullies(g,0,0,2.0,2.0,lod===0?11:7,0x24562a);
    K.scatterTrees(g,lod===0?34:18,2.45,2.3,function(x,z){
      return Math.hypot(x,z)<1.55;},seed+4,lod,0.35,0.3);
    [[-2.05,1.7],[2.05,1.65]].forEach(function(q,i){
      K.house(g,q[0],q[1],0.58,0.48,0.42,0xfff3e0,0xb5532f,(i?-1:1)*0.3,lod)
        .position.y=0.3;});
    return{g:g,h:5.25,r:2.95};};
  /* Lokon-Empung: twin summits, bare Tompaluan crater, smoke plume */
  B.lokon=function(lod,seed){var g=G();pad(g,2.85,2.7,0x5da854,seed);
    hill(g,2.65,0.9,2.35,0x4f8f46,lod===0?34:18,seed+1,0,0.3,0.18)
      .position.y=0.1;
    P(g,co(1.55,3.1,lod===0?42:23),0x5d8f52,-1.05,1.95,-0.35); /* Lokon W */
    P(g,co(0.95,2.0,lod===0?36:20),0x7a6a58,-1.05,2.75,-0.35);
    P(g,co(1.4,2.75,lod===0?42:23),0x5d8f52,1.15,1.8,-0.3); /* Empung E */
    P(g,co(0.82,1.7,lod===0?34:19),0x8a7a68,1.15,2.5,-0.3);
    /* bare grey-brown Tompaluan crater between the summits */
    var cr=P(g,cy(0.78,1.05,0.85,lod===0?30:17),0x8d7a68,0.05,2.35,0.25);
    cr.scale.z=0.82;
    var crim=P(g,tor(0.72,0.16,lod===0?11:7,lod===0?30:17),0x6e5f4e,
      0.05,2.78,0.25);
    crim.rotation.x=Math.PI/2;crim.scale.set(1,0.82,0.7);
    P(g,cy(0.58,0.58,0.09,24),0x4c4238,0.05,2.8,0.25); /* dark crater floor */
    P(g,sp(0.16,9,7),0xff8a3c,0.05,2.88,0.25); /* hot vent glow */
    zSmoke(g,0.05,3.05,0.25,1.15,lod); /* only smoking volcano */
    /* lava-flow gullies on the flank facing Tomohon (south) */
    [-0.55,0.05,0.65].forEach(function(x){
      var flow=P(g,bx(0.3,0.07,1.9),0x5a4a3a,x,1.35,1.35);
      flow.rotation.x=0.72;});
    zConeGullies(g,-1.05,-0.35,1.5,1.7,lod===0?8:5,0x4c7a42);
    K.scatterTrees(g,lod===0?26:14,2.5,2.3,function(x,z){
      return Math.hypot(x+1.05,z+0.35)<1.7||Math.hypot(x-1.15,z+0.3)<1.6||
        Math.abs(x)<1.0&&z>0.4;},seed+5,lod,0.4,0.3);
    return{g:g,h:4.35,r:2.95};};
  /* Mahawu: green crater bowl, milky-green acidic lake, flank cones */
  B.mahawu=function(lod,seed){var g=G();pad(g,2.85,2.7,0x6fbf58,seed);
    hill(g,2.6,0.85,2.35,0x4f8f46,lod===0?34:18,seed+1,0,0.25,0.16)
      .position.y=0.1;
    P(g,co(1.95,2.9,lod===0?44:24),0x5d9a52,0,1.85,0);
    P(g,co(1.3,1.95,lod===0?38:21),0x6fbf58,0,2.5,0);
    /* wide crater bowl: pale inner walls + green lake disc */
    var bowl=P(g,cy(0.92,0.55,0.75,lod===0?34:19),0xd9d2b8,0,3.28,0);
    var brim=P(g,tor(0.92,0.17,lod===0?12:7,lod===0?34:19),0x7fbf5a,0,3.62,0);
    brim.rotation.x=Math.PI/2;brim.scale.z=0.75;
    var lake=P(g,cy(0.74,0.74,0.1,lod===0?32:18),
      new THREE.MeshStandardMaterial({color:0x7fe3b0,emissive:0x1f8a5a,
        emissiveIntensity:0.45,roughness:0.18,metalness:0.1}),0,3.52,0);
    lake.scale.z=0.92; /* milky-green acidic crater lake */
    zSmoke(g,0.25,3.75,-0.2,0.6,lod); /* faint steam, not eruption smoke */
    /* two small pyroclastic cones on the north flank */
    [[-1.35,-1.55,0.5],[1.45,-1.4,0.42]].forEach(function(q){
      P(g,co(q[2],q[2]*1.5,lod===0?22:13),0x8a7a68,q[0],0.55+q[2]*0.6,q[1]);});
    /* Bukit Doa: tiny white chapel + cross on the lower slope */
    var ch=G(g);ch.position.set(1.55,0.72,1.35);ch.rotation.y=-0.5;
    P(ch,bx(0.5,0.42,0.42),0xffffff,0,0.21,0);
    var crf=P(ch,co(0.42,0.36,4),0xb5532f,0,0.6,0);crf.rotation.y=Math.PI/4;
    P(ch,bx(0.06,0.42,0.06),0xffffff,0,0.95,0);
    P(ch,bx(0.26,0.06,0.06),0xffffff,0,1.0,0);
    zConeGullies(g,0,0,1.9,1.75,lod===0?9:6,0x4c8a42);
    K.scatterTrees(g,lod===0?28:15,2.5,2.3,function(x,z){
      return Math.hypot(x,z)<1.75;},seed+6,lod,0.45,0.3);
    return{g:g,h:4.15,r:2.95};};
  /* Tomohon: flower terraces, Pasar Beriman, church spires, veg plots */
  B.tomohon=function(lod,seed){var g=G();pad(g,2.85,2.7,0x7cc96a,seed);
    hill(g,2.6,0.55,2.3,0x5da854,lod===0?30:16,seed+1,0,-0.5,0.14)
      .position.y=0.08; /* highland saddle shelf */
    /* saturated flower-bed terraces, the identity cue */
    var fc=[0xff4d6d,0xffc531,0xa78bfa,0xff8fab,0xff5a3c,0xffffff];
    for(var tr=0;tr<5;tr++)
      P(g,bx(4.5-tr*0.45,0.12,0.44),fc[tr],-0.15,0.3+tr*0.13,1.95-tr*0.42);
    for(var fl=0;fl<(lod===0?30:16);fl++)
      P(g,sp(0.09,7,5),fc[fl%6],-2.0+((fl*37)%40)/10,0.52+((fl*13)%5)*0.13,
        0.55+((fl*23)%16)/10);
    /* Pasar Beriman market hall */
    var mk=G(g);mk.position.set(-1.15,0.42,-0.75);mk.rotation.y=0.18;
    P(mk,bx(1.65,0.62,1.05),0xfff3e0,0,0.31,0);
    var mrf=P(mk,co(1.25,0.62,4),0x0e7c8c,0,0.93,0);
    mrf.rotation.y=Math.PI/4;mrf.scale.set(1.15,1,0.78);
    for(var st=0;st<4;st++)
      P(mk,bx(0.3,0.3,0.3),fc[st],-0.6+st*0.4,0.15,0.72);
    /* church with spire */
    var chu=G(g);chu.position.set(1.25,0.42,-0.95);chu.rotation.y=-0.25;
    P(chu,bx(0.85,0.85,1.25),0xffffff,0,0.43,0);
    var crf2=P(chu,co(0.72,0.6,4),0x5a5f66,0,1.15,0);
    crf2.rotation.y=Math.PI/4;crf2.scale.set(0.9,1,1.3);
    P(chu,bx(0.34,1.35,0.34),0xffffff,0,0.68,-0.82);
    P(chu,co(0.3,0.75,4),0x374151,0,1.72,-0.82).rotation.y=Math.PI/4;
    P(chu,bx(0.05,0.34,0.05),GOLD,0,2.25,-0.82);
    P(chu,bx(0.2,0.05,0.05),GOLD,0,2.3,-0.82);
    /* cool-green vegetable plots + town houses */
    [[-2.0,-1.85],[0.1,-2.0],[2.05,-1.8]].forEach(function(q,i){
      P(g,bx(1.05,0.09,0.7),[0x8ccf52,0xa8d86a,0x7fbf5a][i],q[0],0.34,q[1]);});
    [[-2.05,0.35],[2.1,0.3],[0.25,-0.15]].forEach(function(q,i){
      K.house(g,q[0],q[1],0.66,0.55,0.52,[0xfff3e0,0xe0f2fe,0xffe0b2][i],
        0xb5532f,(i-1)*0.3,lod).position.y=0.38;});
    K.trees(g,[[-2.45,-1.2,0.85,1],[2.5,-1.15,0.85,1],[-2.5,1.3,0.8,0],
      [2.55,1.35,0.8,0]],lod);
    return{g:g,h:2.95,r:2.95};};
  /* Ekayana: nine stacked red tiers, upturned eaves, gold finial */
  B.ekayana=function(lod,seed){var g=G();pad(g,2.7,2.6,0x6fbf58,seed);
    hill(g,2.35,0.85,2.1,0x4f8f46,lod===0?30:16,seed+1,0,0.3,0.15)
      .position.y=0.08; /* Kakaskasen hillside */
    P(g,cy(1.15,1.3,0.3,lod===0?26:15),0xe9e4d8,0,0.72,0);
    var pg=G(g);pg.position.set(0,0.87,0);pg.scale.setScalar(0.66);
    var yy=0;
    for(var ti=0;ti<9;ti++){var w=1.55-ti*0.135,th=0.34;
      P(pg,bx(w,th,w),ti%2?0xb91c1c:0xc2272f,0,yy+th/2,0);
      if(lod<2)for(var wn=0;wn<3;wn++)
        P(pg,bx(0.13,0.17,0.03),0xffd76a,-w*0.28+wn*w*0.28,
          yy+th/2,-w/2-0.02);
      var eave=P(pg,co(w*0.82,0.3,4),0x7c1d12,0,yy+th+0.13,0);
      eave.rotation.y=Math.PI/4;
      P(pg,bx(w*1.14,0.06,w*1.14),0xffc531,0,yy+th+0.01,0);
      [-1,1].forEach(function(ex){[-1,1].forEach(function(ez){
        var tip=P(pg,co(0.07,0.26,5),0xffc531,ex*w*0.6,yy+th+0.13,ez*w*0.6);
        tip.rotation.z=-ex*0.65;tip.rotation.x=ez*0.65;});});
      yy+=th+0.17;}
    P(pg,cy(0.05,0.09,0.5,9),GOLD,0,yy+0.22,0); /* gold finial */
    P(pg,sp(0.13,10,8),GOLD,0,yy+0.55,0);
    P(pg,co(0.09,0.34,8),GOLD,0,yy+0.82,0);
    /* temple hall + lanterns at the base */
    K.house(g,-1.65,1.35,0.85,0.68,0.55,0xfff3e0,0xc2272f,0.35,lod)
      .position.y=0.42;
    K.house(g,1.7,1.3,0.8,0.65,0.52,0xffffff,0x0e7c8c,-0.3,lod)
      .position.y=0.42;
    [-1.05,1.05].forEach(function(x){
      P(g,cy(0.035,0.035,0.9,6),0x5b4630,x,0.95,1.15);
      var lant=P(g,sp(0.17,11,8),0xff3b30,x,1.5,1.15);lant.scale.y=0.85;});
    K.trees(g,[[-2.2,-1.15,0.9,1],[2.25,-1.1,0.9,1],[-2.35,0.45,0.8,0],
      [2.4,0.5,0.8,0]],lod);
    return{g:g,h:4.65,r:2.8};};
  /* Woloan: Minahasan stilt houses, twin front staircases */
  function zWoloanHouse(g,x,z,s,ry,lod){var b=G(g);b.position.set(x,0.14,z);
    b.rotation.y=ry||0;b.scale.setScalar(s||1);
    for(var lx=-1;lx<=1;lx+=2)for(var lz=-1;lz<=1;lz+=2)
      P(b,cy(0.05,0.065,0.95,8),0x5b4630,lx*0.42,0.48,lz*0.36);
    P(b,cy(0.05,0.065,0.95,8),0x5b4630,0,0.48,0);
    P(b,bx(1.15,0.12,0.95),0x6e5233,0,0.99,0); /* raised floor ~3 m */
    P(b,bx(1.0,0.68,0.82),0xc9a86f,0,1.39,0); /* warm timber body */
    P(b,bx(0.3,0.5,0.04),0x4c3a26,0,1.32,-0.44); /* door */
    [-0.32,0.32].forEach(function(wx){
      P(b,bx(0.2,0.26,0.04),0x7dd3fc,wx,1.48,-0.44);});
    var roof=P(b,co(0.95,0.78,4),0x8a5a34,0,2.12,0); /* steep roof */
    roof.rotation.y=Math.PI/4;roof.scale.set(1.15,1,0.95);
    P(b,bx(0.5,0.09,0.14),0x6e4525,0,2.52,0);
    /* signature pair of front staircases, left and right */
    [-1,1].forEach(function(e){
      for(var sq=0;sq<5;sq++)
        P(b,bx(0.34,0.09,0.24),0xa8843e,e*0.38,0.18+sq*0.19,
          -0.95+sq*0.13);
      var rail=P(b,bx(0.05,0.05,1.05),0x6e5233,e*0.58,0.72,-0.72);
      rail.rotation.x=0.62;});
    return b;}
  B.woloan=function(lod,seed){var g=G();pad(g,2.85,2.7,0x7cc96a,seed);
    var earth=P(g,cy(2.0,2.12,0.09,32),0xd9c9a8,0,0.17,0.1);
    earth.scale.z=0.88;
    zWoloanHouse(g,-1.35,-0.85,1.02,0.22,lod);
    zWoloanHouse(g,0.15,-1.15,1.12,-0.08,lod);
    zWoloanHouse(g,1.6,-0.8,0.98,-0.32,lod);
    zWoloanHouse(g,-0.8,0.95,0.95,0.45,lod);
    zWoloanHouse(g,1.05,1.05,1.0,0.12,lod);
    K.fence(g,[[-2.35,1.95],[-0.6,2.15],[1.1,2.1],[2.4,1.8]],0.42,
      0x8a6a42,0.34,lod);
    [[-2.2,2.25],[2.25,2.2]].forEach(function(q,i){
      P(g,bx(1.1,0.07,0.7),i?0x9fd9f2:0xa8c256,q[0],0.2,q[1]);});
    zPalms(g,lod,[[-2.4,-1.65,0.82],[2.45,-1.7,0.8],[2.5,0.55,0.72]]);
    K.trees(g,[[-2.45,0.85,0.8,0],[0.05,1.85,0.7,0]],lod);
    zStatue(g,0.15,1.55,0.42,0xc2274b).position.y=0.2;
    return{g:g,h:3.1,r:2.95};};
  /* Linow: colour-gradient sulfur lake, yellow shores, steam wisps */
  B.linow=function(lod,seed){var g=G();pad(g,2.85,2.7,0x5da854,seed);
    hill(g,2.6,0.7,2.3,0x4f8f46,lod===0?30:16,seed+1,0,-0.4,0.15)
      .position.y=0.08;
    var rim=P(g,tor(1.85,0.2,lod===0?10:6,lod===0?38:22),0x7fbf5a,0,0.42,0.15);
    rim.rotation.x=Math.PI/2;rim.scale.set(1.12,0.85,0.6);
    /* gradient disc: turquoise centre -> green -> brown-green edge */
    [[1.95,0x8a7a4a],[1.72,0x3fae7a],[1.42,0x2fd4c4],[1.02,0x1fa8c9],
     [0.58,0x2fd4e8]].forEach(function(q,i){
      var d=P(g,cy(q[0],q[0],0.09,lod===0?38:22),
        new THREE.MeshStandardMaterial({color:q[1],
          emissive:i>1?0x0e6b74:0x000000,emissiveIntensity:0.4,
          roughness:0.18,metalness:0.1}),0,0.4+i*0.025,0.15);
      d.scale.set(1.12,1,0.85);});
    /* pale sulfur-yellow shoreline patches */
    for(var sp2=0;sp2<(lod===0?12:7);sp2++){var sa=sp2/(lod===0?12:7)*Math.PI*2;
      var patch=P(g,cy(0.3,0.36,0.07,12),sp2%2?0xf2e38a:0xe8d86a,
        Math.cos(sa)*2.05,0.46,0.15+Math.sin(sa)*1.55);
      patch.scale.z=0.7;}
    zSmoke(g,-1.15,0.75,0.85,0.75,lod); /* hydrothermal steam wisps */
    zSmoke(g,1.35,0.75,-0.55,0.65,lod);
    zSmoke(g,0.35,0.8,1.25,0.55,lod);
    /* lakeside cafe hut + viewing deck */
    K.house(g,2.05,1.55,0.8,0.64,0.52,0xfff3e0,0xb5532f,-0.4,lod)
      .position.y=0.34;
    P(g,bx(1.15,0.08,0.55),0xa8843e,1.35,0.5,1.5).rotation.y=-0.4;
    K.trees(g,[[-2.4,-1.5,0.9,1],[2.45,-1.45,0.9,1],[-2.5,0.9,0.82,1],
      [0.2,-2.15,0.85,1]],lod);
    zStatue(g,-1.75,1.75,0.44,0xff8a3c).position.y=0.34;
    return{g:g,h:2.3,r:2.95};};
  /* Tondano: long N-S ribbon lake, Likri islet, rice W, ridge E, town N */
  B.tondano=function(lod,seed){var g=G();pad(g,2.7,2.9,0x7cc96a,seed);
    /* long blue-green ribbon, never round */
    var lake=P(g,cy(1.35,1.45,0.12,lod===0?40:24),WATER(0x1d9fd1),0,0.24,0.25);
    lake.scale.set(0.92,1,1.95);
    var shallow=P(g,cy(1.05,1.12,0.08,lod===0?36:20),WATER(0x2fd4c4),
      -0.15,0.31,0.35);
    shallow.scale.set(0.9,1,1.9);
    var rim=P(g,tor(1.38,0.11,lod===0?9:6,lod===0?40:24),0xf6dc9f,0,0.3,0.25);
    rim.rotation.x=Math.PI/2;rim.scale.set(0.95,1.95,0.55);
    /* Likri islet near the east shore */
    var lik=P(g,cy(0.42,0.5,0.22,18),0x5da854,0.78,0.36,0.9);
    lik.scale.z=1.35;
    K.trees(g,[[0.78,0.65,0.62,0],[0.85,1.15,0.58,0]],lod);
    /* rice-field patchwork west shore */
    var pc=[0xa8c256,0x8fd14f,0x9fd9f2,0xd9c25a];
    for(var gz=0;gz<6;gz++)for(var gx=0;gx<2;gx++)
      P(g,bx(0.72,0.07,0.72),pc[(gx+gz*2)%4],-2.05+gx*0.78,0.22,
        -1.85+gz*0.8);
    /* steeper Lembean ridge east shore */
    hill(g,1.05,1.05,2.5,0x4f8f46,lod===0?28:15,seed+1,2.15,0.2,0.16)
      .position.y=0.08;
    hill(g,0.8,0.75,1.7,0x5d9a52,lod===0?24:13,seed+2,2.3,-1.2,0.15)
      .position.y=0.3;
    /* floating restaurants + fish cages on the water */
    [[-0.55,-0.9],[0.35,0.15],[-0.4,1.35]].forEach(function(q,i){
      var fr=G(g);fr.position.set(q[0],0.36,q[1]);fr.rotation.y=i*0.5-0.4;
      P(fr,bx(0.72,0.1,0.55),0xa8843e,0,0.05,0);
      [[-0.26,-0.18],[0.26,-0.18],[-0.26,0.18],[0.26,0.18]].forEach(
        function(p){P(fr,cy(0.03,0.035,0.34,6),0x6b4a30,p[0],0.26,p[1]);});
      var rf=P(fr,co(0.55,0.34,4),0xb5532f,0,0.58,0);
      rf.rotation.y=Math.PI/4;rf.scale.set(1.2,1,0.9);});
    for(var fc3=0;fc3<(lod===0?8:5);fc3++)
      P(g,bx(0.34,0.06,0.34),0x8a6a42,-0.85+(fc3%3)*0.55,0.36,
        -1.95+Math.floor(fc3/3)*0.55);
    /* Tondano town cluster at the north end */
    [[-0.95,-2.45],[0.05,-2.6],[1.0,-2.4],[-0.45,-2.05],[0.6,-2.1]]
      .forEach(function(q,i){
        K.house(g,q[0],q[1],0.6,0.5,0.46+(i%3)*0.1,
          [0xfff3e0,0xe0f2fe,0xffe0b2][i%3],0xb5532f,(i%3-1)*0.3,lod)
          .position.y=0.26;});
    var chu2=G(g);chu2.position.set(1.55,0.3,-2.15);
    P(chu2,bx(0.34,0.95,0.34),0xffffff,0,0.48,0);
    P(chu2,co(0.3,0.6,4),0x374151,0,1.25,0).rotation.y=Math.PI/4;
    zBoats(g,lod,[[0.75,-1.55,0.4,0.68],[-0.75,2.25,-0.5,0.66]]);
    K.trees(g,[[-2.45,2.35,0.82,0],[2.5,2.4,0.82,1],[-2.5,-2.3,0.78,0]],lod);
    return{g:g,h:2.2,r:2.95};};
  /* Bukit Kasih: interfaith hill, five houses of worship, long stair */
  B.bukitkasih=function(lod,seed){var g=G();pad(g,2.85,2.7,0x6fbf58,seed);
    hill(g,2.45,1.5,2.2,0x4f8f46,lod===0?34:18,seed+1,0,-0.35,0.15)
      .position.y=0.08;
    hill(g,1.7,1.05,1.5,0x5da854,lod===0?28:15,seed+2,0,-0.55,0.13)
      .position.y=0.6;
    /* long staircase up the south face */
    for(var sq=0;sq<11;sq++)
      P(g,bx(0.62,0.11,0.34),sq%2?0xe9e4d8:0xd9d2c0,0,0.32+sq*0.145,
        2.25-sq*0.21);
    /* five houses of worship around the summit terrace */
    var spots=[[-1.35,-0.9],[ -0.45,-1.45],[0.55,-1.4],[1.4,-0.85],[0.05,-0.55]];
    spots.forEach(function(q,i){
      var hs=G(g);hs.position.set(q[0],1.28-Math.abs(q[0])*0.22,q[1]);
      hs.rotation.y=(i-2)*0.35;
      P(hs,bx(0.62,0.5,0.55),0xffffff,0,0.25,0);
      if(i===0){var dm=P(hs,sp(0.34,lod===0?16:10,10),0x0a6b3c,0,0.62,0);
        dm.scale.y=0.9;P(hs,sp(0.07,8,6),GOLD,0,0.98,0);}
      else if(i===1){P(hs,bx(0.2,0.85,0.2),0xffffff,0,0.65,-0.3);
        P(hs,co(0.2,0.5,4),0x374151,0,1.3,-0.3).rotation.y=Math.PI/4;
        P(hs,bx(0.04,0.3,0.04),GOLD,0,1.68,-0.3);
        P(hs,bx(0.18,0.04,0.04),GOLD,0,1.72,-0.3);}
      else if(i===2){var rf=P(hs,co(0.52,0.42,4),0xc2272f,0,0.72,0);
        rf.rotation.y=Math.PI/4;
        var rf2=P(hs,co(0.34,0.34,4),0x9a3412,0,1.02,0);
        rf2.rotation.y=Math.PI/4;P(hs,sp(0.08,8,6),GOLD,0,1.26,0);}
      else if(i===3){var rf3=P(hs,co(0.55,0.5,4),0xb5532f,0,0.75,0);
        rf3.rotation.y=Math.PI/4;
        P(hs,cy(0.09,0.11,0.55,8),0xffffff,0.3,0.75,0.2);
        P(hs,co(0.14,0.3,8),0xffc531,0.3,1.15,0.2);}
      else{var tj=P(hs,co(0.5,0.55,4),0x5a5f66,0,0.78,0);
        tj.rotation.y=Math.PI/4;
        P(hs,cy(0.05,0.07,0.4,8),0xd9a441,0,1.2,0);}});
    /* tolerance monument pillar at the stair top */
    P(g,cy(0.14,0.2,0.95,10),0xe9e4d8,0,1.85,0.35);
    P(g,sp(0.2,lod===0?14:9,10),GOLD,0,2.45,0.35);
    K.trees(g,[[-2.35,0.9,0.88,1],[2.4,0.85,0.88,1],[-2.15,-1.7,0.82,0],
      [2.2,-1.65,0.82,0],[-1.15,1.95,0.78,0],[1.2,1.95,0.78,0]],lod);
    zStatue(g,-0.85,2.3,0.44,0x12b5a5).position.y=0.24;
    zStatue(g,0.85,2.3,0.44,0xff5a3c).position.y=0.24;
    return{g:g,h:3.15,r:2.95};};
  /* ===== city 21 Medan-Berastagi-Danau Toba, research 2026-12-24 ===== */
  function zBolon(g,x,z,s,ry,lod){var b=G(g);b.position.set(x,0.12,z);
    b.rotation.y=ry||0;b.scale.setScalar(s||1);
    for(var lx=-1;lx<=1;lx+=2)for(var lz=0;lz<3;lz++)
      P(b,cy(0.05,0.065,0.72,8),0x5b4630,lx*0.36,0.36,-0.58+lz*0.58);
    P(b,bx(0.98,0.12,1.5),0x6e5233,0,0.78,0);
    P(b,bx(0.84,0.6,1.32),0x2e2620,0,1.14,0);
    /* gorga gable: red/white/black carved front */
    P(b,bx(0.88,0.72,0.05),0x1d1712,0,1.2,-0.69);
    var gc=[0xc2272f,0xffffff,0xc2272f,0xffffff];
    for(var gi=0;gi<4;gi++){var dia=P(b,bx(0.16,0.16,0.03),gc[gi],
        -0.3+gi*0.2,1.36,-0.73);dia.rotation.z=Math.PI/4;
      P(b,bx(0.05,0.26,0.03),gc[(gi+1)%4],-0.3+gi*0.2,1.04,-0.73);}
    P(b,bx(0.28,0.42,0.04),0x120e0a,0,1.02,-0.74);
    /* saddle roof, upcurved ends, ~2/3 of total height, black ijuk */
    var segs=lod===0?11:7;
    for(var ri=0;ri<segs;ri++){var t=ri/(segs-1)*2-1;
      var ry2=1.58+Math.pow(Math.abs(t),2.2)*0.92;
      var slab=P(b,bx(1.34+Math.abs(t)*0.36,0.13,2.6/segs+0.05),
        ri%2?0x241a12:0x33241a,0,ry2,t*1.24);
      slab.rotation.x=-t*0.74;
      var ridge=P(b,bx(0.15,0.1,2.6/segs+0.05),0x1c130c,0,ry2+0.1,t*1.24);
      ridge.rotation.x=-t*0.74;}
    [-1,1].forEach(function(e){
      var tip=P(b,co(0.14,0.58,8),0x1c130c,0,2.68,e*1.44);tip.rotation.x=e*0.5;
      P(b,cy(0.04,0.05,0.9,7),0x4c3a26,0,1.9,e*1.2);});
    return b;}
  function zKaroHouse(g,x,z,s,ry,lod){var b=G(g);b.position.set(x,0.12,z);
    b.rotation.y=ry||0;b.scale.setScalar(s||1);
    for(var lx=-1;lx<=1;lx+=2)for(var lz=-1;lz<=1;lz+=2)
      P(b,cy(0.055,0.07,0.8,8),0x5b4630,lx*0.55,0.4,lz*0.42);
    P(b,bx(1.5,0.12,1.15),0x6e5233,0,0.86,0);
    P(b,bx(1.3,0.55,0.98),0x3a2c20,0,1.2,0);
    P(b,bx(0.3,0.42,0.04),0x120e0a,0,1.14,-0.52);
    [-0.42,0.42].forEach(function(wx){P(b,bx(0.2,0.2,0.03),0xffd76a,wx,1.28,-0.52);});
    /* tiered thatch roof >60% height, triangular gables, horn finials */
    var tiers=[[2.05,1.55,0.62],[1.62,1.22,0.55],[1.18,0.9,0.5],[0.72,0.58,0.46]],yy=1.5;
    tiers.forEach(function(tr,ti){
      var rf=P(b,co(tr[0]*0.72,tr[2],4),ti%2?0x2e2118:0x3d2c1e,0,yy+tr[2]/2,0);
      rf.rotation.y=Math.PI/4;rf.scale.set(1.18,1,tr[1]/tr[0]*1.18);
      P(b,bx(tr[0]*1.02,0.06,tr[1]*1.02),0x1c130c,0,yy+0.02,0);
      yy+=tr[2]*0.82;});
    [-1,1].forEach(function(e){
      var horn=P(b,tor(0.2,0.04,6,14,Math.PI),0xf2e8d5,e*0.34,yy+0.28,0);
      horn.rotation.z=e*0.5;
      P(b,cy(0.035,0.045,0.55,7),0x4c3a26,e*0.34,yy+0.05,0);});
    /* ladder to raised floor */
    for(var st=0;st<5;st++)P(b,bx(0.4,0.05,0.09),0x8a6a42,0,0.18+st*0.16,-0.95+st*0.09);
    return b;}
  /* Danau Toba: NW-SE diagonal caldera lake, Samosir dome inside, rim */
  B.toba=function(lod,seed){var g=G();pad(g,3.05,2.85,0x4f9e4a,seed);
    var c=G(g);c.rotation.y=-0.62; /* long axis NW-SE */
    var water=P(c,cy(2.35,2.45,0.14,lod===0?48:26),WATER(0x1177b8),0,0.2,0);
    water.scale.set(1.28,1,0.72);
    var water2=P(c,cy(2.15,2.25,0.1,lod===0?44:24),WATER(0x1d9fd1),0,0.28,0);
    water2.scale.set(1.28,1,0.7);
    /* Samosir resurgent dome: elongated, dry grass/pine interior */
    var sam=P(c,cy(1.35,1.5,0.42,lod===0?40:22),0x7cc96a,-0.25,0.42,0.08);
    sam.scale.set(1.55,1,0.72);
    hill(c,1.7,0.55,0.85,0x5da854,lod===0?32:17,seed+1,-0.35,0.05,0.14).position.y=0.55;
    hill(c,1.05,0.42,0.62,0x8fbf5a,lod===0?26:14,seed+2,0.45,0.18,0.14).position.y=0.62;
    var sid=P(c,cy(0.3,0.34,0.08,20),WATER(0x2fb9c9),-0.75,0.92,-0.1);
    sid.scale.set(1.35,1,0.8); /* Lake Sidihoni inset */
    /* caldera rim blobs: steep east, gentler west */
    for(var rm=0;rm<10;rm++){var a=rm/10*Math.PI*2;
      var rx=Math.cos(a)*2.85,rz=Math.sin(a)*1.78;
      hill(c,0.72,0.5+Math.max(0,Math.cos(a))*0.35,0.62,
        rm%2?0x3f8f46:0x4f9e4a,lod===0?20:12,seed+3+rm,rx,rz,0.16).position.y=0.12;}
    /* shore villages: tiny bolon roofs + boats */
    [[-1.9,0.55],[0.9,0.72],[1.55,0.35],[-0.4,-0.78],[1.2,-0.62]].forEach(function(q,i){
      zBolon(c,q[0],q[1],0.3,i*0.9,lod).position.y=0.55;});
    zBoats(c,lod,[[2.35,0.5,0.4,0.75],[-2.5,-0.35,-0.5,0.7],[0.4,1.15,1.2,0.65]]);
    K.trees(g,[[-2.55,-2.2,0.85,1],[2.6,-2.15,0.85,1],[-2.6,2.25,0.8,1],[2.55,2.3,0.8,1]],lod);
    return{g:g,h:1.75,r:3.1};};
  /* Istana Maimun: canary-yellow Deli palace, Moorish arches, grand stair */
  B.maimun=function(lod,seed){var g=G();pad(g,2.95,2.7,0x8fd46a,seed);
    P(g,bx(4.6,0.07,2.2),0xe9e4d8,0,0.15,1.15); /* forecourt */
    P(g,bx(4.9,0.35,2.5),0xf7d54d,0,0.32,-0.55); /* plinth */
    P(g,bx(4.5,1.05,2.1),0xffd83d,0,1.02,-0.55); /* yellow facade block */
    P(g,bx(1.7,1.55,2.25),0xffe14d,0,1.28,-0.55); /* central audience hall */
    [-1.85,1.85].forEach(function(x){P(g,bx(0.95,1.3,2.2),0xffd83d,x,1.15,-0.55);});
    /* Moorish arches row, white trim */
    for(var ar=0;ar<9;ar++){var ax=-1.95+ar*0.49;
      P(g,bx(0.3,0.72,0.05),0xffffff,ax,0.92,0.53);
      var arch=P(g,cy(0.15,0.15,0.05,14),0xffffff,ax,1.28,0.53);
      arch.rotation.x=Math.PI/2;
      P(g,bx(0.2,0.58,0.06),0x5b4630,ax,0.86,0.55);}
    for(var ar2=0;ar2<3;ar2++){var ax2=-0.5+ar2*0.5;
      P(g,bx(0.32,0.85,0.05),0xffffff,ax2,1.35,0.6);
      P(g,bx(0.22,0.7,0.06),0x3a2c20,ax2,1.26,0.62);}
    /* domes + turrets, dark green-black */
    [[0,2.35,0.62],[-1.85,2.05,0.42],[1.85,2.05,0.42]].forEach(function(q){
      var dm=P(g,sp(q[2],lod===0?22:13,13),0x14532d,q[0],q[1],-0.55);dm.scale.y=0.92;
      P(g,cy(0.035,0.05,0.42,8),GOLD,q[0],q[1]+q[2]+0.14,-0.55);
      P(g,sp(0.07,9,7),GOLD,q[0],q[1]+q[2]+0.38,-0.55);});
    [-2.45,2.45].forEach(function(x){
      P(g,cy(0.2,0.24,1.9,lod===0?14:9),0xffd83d,x,1.3,-0.55);
      P(g,co(0.3,0.55,12),0x14532d,x,2.52,-0.55);});
    P(g,bx(4.7,0.14,2.35),0xffffff,0,1.62,-0.55); /* cornice */
    /* grand front stair */
    for(var st=0;st<6;st++)P(g,bx(1.5-st*0.08,0.11,0.3),0xe9e4d8,0,0.2+st*0.1,1.55-st*0.22);
    zPalms(g,lod,[[-2.5,1.7,0.72],[2.55,1.65,0.72],[-2.6,-1.8,0.66],[2.65,-1.85,0.66]]);
    zStatue(g,-1.15,2.15,0.42,0x0e7c8c).position.y=0.18;
    zStatue(g,1.15,2.15,0.42,0xff5a3c).position.y=0.18;
    return{g:g,h:3.35,r:3.0};};
  /* Masjid Raya Al-Mashun: octagon, BLACK domes, cardinal wings */
  B.almashun=function(lod,seed){var g=G();pad(g,2.9,2.75,0xd9e8c8,seed);
    P(g,bx(4.4,0.07,4.2),0xe9e4d8,0,0.15,0);
    var drum=P(g,cy(1.55,1.65,1.15,lod===0?32:16),0xfff6e0,0,0.78,0);
    drum.rotation.y=Math.PI/8; /* octagonal plan */
    [[0,-1.85,0],[0,1.85,0],[-1.85,0,1],[1.85,0,1]].forEach(function(q){
      var wing=P(g,bx(q[2]?1.15:1.5,0.85,q[2]?1.5:1.15),0xfff6e0,q[0],0.62,q[1]);
      var wr=P(g,co(0.95,0.5,4),0x2b2b33,q[0],1.28,q[1]);wr.rotation.y=Math.PI/4;
      wr.scale.set(q[2]?0.85:1.05,1,q[2]?1.05:0.85);});
    /* arched windows around drum */
    for(var wn=0;wn<8;wn++){var a=wn/8*Math.PI*2+Math.PI/8;
      var win=P(g,bx(0.3,0.62,0.05),0x8a6a42,Math.sin(a)*1.58,0.82,Math.cos(a)*1.58);
      win.rotation.y=a;}
    P(g,cy(1.68,1.72,0.16,8),0xe5d9b8,0,1.42,0).rotation.y=Math.PI/8;
    var dome=P(g,sp(1.28,lod===0?30:17,16),0x1c1c22,0,1.95,0);dome.scale.y=0.95;
    P(g,cy(0.05,0.07,0.55,9),GOLD,0,3.35,0);
    P(g,sp(0.11,10,8),GOLD,0,3.68,0);
    [[-1.55,-1.55],[1.55,-1.55],[-1.55,1.55],[1.55,1.55]].forEach(function(q){
      P(g,cy(0.3,0.36,0.95,10),0xfff6e0,q[0],0.66,q[1]);
      var sd=P(g,sp(0.38,lod===0?16:10,11),0x1c1c22,q[0],1.32,q[1]);sd.scale.y=0.95;
      P(g,sp(0.055,8,6),GOLD,q[0],1.78,q[1]);});
    zMinaret(g,2.35,-1.9,2.3,0x1c1c22,lod);
    K.trees(g,[[-2.45,1.9,0.8,0],[2.5,2.0,0.8,0],[-2.5,-2.0,0.75,0]],lod);
    return{g:g,h:3.85,r:2.95};};
  /* Tjong A Fie mansion + Kesawan arcaded shophouses + Merdeka post office */
  B.tjongafie=function(lod,seed){var g=G();pad(g,2.95,2.7,0xd9d2c0,seed);
    P(g,bx(5.2,0.07,1.5),0x5a5f66,0,0.15,1.75); /* Kesawan street */
    /* mansion: 2 storeys, tiled roof, ceramic frieze, courtyard notch */
    P(g,bx(2.7,1.25,1.9),0xfff0c8,-0.85,0.82,-0.75);
    P(g,bx(2.85,0.16,2.05),0xc2272f,-0.85,1.5,-0.75); /* frieze band */
    for(var fr=0;fr<8;fr++)P(g,bx(0.2,0.12,0.04),
      [0x12b5a5,0xffc531,0xdb2777,0x2f7fe0][fr%4],-2.05+fr*0.34,1.5,0.3);
    var roof=P(g,co(2.05,0.85,4),0x374151,-0.85,2.0,-0.75);
    roof.rotation.y=Math.PI/4;roof.scale.set(1.12,1,0.82);
    P(g,bx(1.9,0.12,0.3),0x1f2937,-0.85,2.42,-0.75);
    for(var wn=0;wn<5;wn++){P(g,bx(0.3,0.5,0.04),0x5b4630,-1.95+wn*0.55,0.95,0.22);
      P(g,bx(0.3,0.36,0.04),0x9fd9f2,-1.95+wn*0.55,0.42,0.22);}
    P(g,bx(0.5,0.85,0.06),0x7c2d12,-0.85,0.62,0.23); /* main door */
    /* gate + granite Foo lions */
    [-1.75,0.05].forEach(function(x){P(g,bx(0.22,1.05,0.22),0xe5d9b8,x,0.7,0.95);
      P(g,sp(0.16,10,8),0x9aa0a3,x,1.36,0.95);});
    [-1.35,-0.35].forEach(function(x){
      P(g,bx(0.34,0.3,0.34),0x8d9499,x,0.32,1.25);
      P(g,sp(0.24,lod===0?13:9,10),0x9aa0a3,x,0.68,1.25);
      P(g,sp(0.17,11,8),0x7d8489,x,0.94,1.18);
      P(g,sp(0.07,8,6),0x6b7280,x-0.14,1.06,1.18);
      P(g,sp(0.07,8,6),0x6b7280,x+0.14,1.06,1.18);});
    /* Kesawan shophouse row + domed Post Office */
    for(var sh=0;sh<3;sh++){var sx=1.15+sh*0.78;
      P(g,bx(0.72,1.15,1.15),[0xfff3e0,0xffe0b2,0xf3e5cf][sh],sx,0.76,-0.85);
      var sr=P(g,co(0.62,0.42,4),0xb5532f,sx,1.54,-0.85);sr.rotation.y=Math.PI/4;
      for(var ac=0;ac<2;ac++)P(g,bx(0.22,0.5,0.04),0x5b4630,sx-0.18+ac*0.36,0.55,-0.26);}
    P(g,bx(0.95,1.35,1.1),0xffffff,2.35,0.86,0.75);
    var pd=P(g,sp(0.48,lod===0?18:11,12),0x0e7c8c,2.35,1.82,0.75);pd.scale.y=0.9;
    P(g,sp(0.07,8,6),GOLD,2.35,2.34,0.75);
    disc2m(g,0x8fd46a,0.7,-2.35,1.55);
    function disc2m(gg,c,r,x,z){var m=P(gg,cy(r,r*1.04,0.08,24),c,x,0.18,z);m.scale.z=0.75;return m;}
    K.trees(g,[[-2.55,-1.9,0.78,0],[2.6,-2.0,0.78,0]],lod);
    return{g:g,h:2.75,r:3.05};};
  /* Sri Mariamman: Dravidian gopuram, colourful figure tiers */
  B.srimariamman=function(lod,seed){var g=G();pad(g,2.8,2.65,0xe8dcc4,seed);
    P(g,bx(4.3,0.55,0.22),0xf3e5cf,0,0.42,1.95);
    P(g,bx(0.22,0.55,3.9),0xf3e5cf,-2.15,0.42,0);
    P(g,bx(0.22,0.55,3.9),0xf3e5cf,2.15,0.42,0);
    var cols=[0xdb2777,0x12b5a5,0xffc531,0x7c3aed,0xff5a3c,0x2f7fe0,0x12b76a];
    var yy=0.15;
    for(var ti=0;ti<7;ti++){var w=2.5-ti*0.3,th=0.42;
      P(g,bx(w,th,w*0.78),cols[ti%7],0,yy+th/2,-0.35);
      P(g,bx(w*1.06,0.09,w*0.84),0xfff3e0,0,yy+th+0.03,-0.35);
      /* dense deity figure bumps on front face */
      var nf=lod===0?7-ti:4;
      for(var fi=0;fi<nf;fi++){var fx=-w*0.38+fi*(w*0.76/Math.max(1,nf-1||1));
        P(g,cy(0.07,0.1,0.3,7),cols[(ti+fi+2)%7],fx,yy+th/2,-0.35-w*0.42);
        P(g,sp(0.075,8,6),0xd9a077,fx,yy+th/2+0.22,-0.35-w*0.42);}
      yy+=th+0.1;}
    [-0.32,0,0.32].forEach(function(x){P(g,co(0.14,0.5,8),GOLD,x,yy+0.3,-0.35);});
    P(g,bx(0.62,1.05,0.1),0x3a2c20,0,0.68,-1.62); /* gateway door */
    K.house(g,-1.6,1.25,0.85,0.7,0.55,0xfff3e0,0xc2272f,0.3,lod).position.y=0.14;
    K.house(g,1.65,1.25,0.85,0.7,0.55,0xffffff,0x0e7c8c,-0.3,lod).position.y=0.14;
    zPalms(g,lod,[[-2.35,-1.8,0.7],[2.4,-1.75,0.7]]);
    return{g:g,h:4.35,r:2.9};};
  /* Pelabuhan Belawan: quay, cranes, containers, ship, muddy strait */
  B.belawan=function(lod,seed){var g=G();pad(g,3.0,2.8,WATER(0x5f9ea0),seed);
    P(g,bx(5.6,0.1,2.5),WATER(0x7fb3b0),0,0.16,-1.55); /* muddy sea */
    P(g,bx(5.6,0.32,2.6),0x9aa0a3,0,0.3,1.15); /* quay */
    var contC=[0xd9534f,0x2f7fe0,0x2fbf71,0xff8a3c,0x7c5cd6,0xffc531];
    for(var ci=0;ci<(lod===0?24:14);ci++)
      P(g,bx(0.72,0.3,0.36),contC[ci%6],-2.2+(ci%6)*0.82,
        0.62+Math.floor(ci/6)*0.32,1.55+(ci%2)*0.45);
    [-1.7,0.1,1.9].forEach(function(cx,i){
      P(g,bx(0.13,2.3,0.13),i%2?0xc2272f:0x2456a6,cx,1.6,0.55);
      P(g,bx(0.13,2.3,0.13),i%2?0xc2272f:0x2456a6,cx+0.85,1.6,0.55);
      var boom=P(g,bx(0.14,0.14,2.6),i%2?0xc2272f:0x2456a6,cx+0.42,2.78,-0.35);
      P(g,bx(1.05,0.14,0.14),0xe8e8e8,cx+0.42,2.72,0.55);
      P(g,cy(0.025,0.025,0.95,5),0x374151,cx+0.42,2.25,-1.35);
      P(g,bx(0.66,0.28,0.34),contC[i%6],cx+0.42,1.68,-1.35);});
    /* container ship */
    var ship=G(g);ship.position.set(-0.6,0.22,-2.05);ship.rotation.y=0.08;
    P(ship,bx(3.6,0.5,0.95),0x374151,0,0.25,0);
    var bow=P(ship,co(0.48,1.0,4),0x374151,2.15,0.25,0);
    bow.rotation.z=-Math.PI/2;bow.rotation.y=Math.PI/4;bow.scale.z=1.4;
    for(var sc=0;sc<8;sc++)P(ship,bx(0.68,0.3,0.4),contC[sc%6],
      -1.35+(sc%4)*0.78,0.66+Math.floor(sc/4)*0.32,(sc%2)*0.42-0.21);
    P(ship,bx(0.55,0.85,0.8),0xffffff,-1.75,0.92,0);
    P(ship,cy(0.11,0.13,0.5,9),0xff5a3c,-1.95,1.55,0);
    P(g,bx(4.6,0.18,0.3),0x8d9499,0.4,0.24,-2.75); /* breakwater */
    zBoats(g,lod,[[2.45,-1.5,0.7,0.8],[2.1,-2.35,-0.4,0.7]]);
    return{g:g,h:3.1,r:3.1};};
  /* Bukit Lawang: Bahorok river, suspension bridge, rainforest, orangutan */
  B.bukitlawang=function(lod,seed){var g=G();pad(g,2.95,2.75,0x3f8f46,seed);
    hill(g,2.5,1.15,1.7,0x2f7d3e,lod===0?32:17,seed+1,-0.7,-1.25,0.18).position.y=0.08;
    hill(g,2.1,0.95,1.5,0x3a9e57,lod===0?28:15,seed+2,1.15,-1.35,0.18).position.y=0.08;
    hill(g,2.3,0.7,1.35,0x4f9e4a,lod===0?26:14,seed+3,0.2,1.75,0.16).position.y=0.06;
    var river=P(g,bx(5.4,0.09,1.05),WATER(0x2fb9c9),0,0.3,0.35);river.rotation.y=0.16;
    for(var rk=0;rk<8;rk++)P(g,dd(0.2+(rk%3)*0.07),0x8d9499,
      -2.3+rk*0.66,0.4,0.05+(rk%2)*0.62);
    /* suspension bridge */
    [-1.35,1.35].forEach(function(x){P(g,bx(0.14,1.35,0.14),0x8a5a34,x,0.95,0.35);
      P(g,bx(0.5,0.12,0.14),0x8a5a34,x,1.62,0.35);});
    for(var pl=0;pl<11;pl++){var px=-1.3+pl*0.26;
      P(g,bx(0.22,0.06,0.62),0xc9a86f,px,1.02-Math.cos(pl/10*Math.PI)*0.14+0.14,0.35);}
    [-0.28,0.28].forEach(function(dz){
      var cable=P(g,tor(1.42,0.03,6,26,Math.PI),0x5b4630,0,1.62,0.35+dz);
      cable.rotation.z=Math.PI;});
    K.house(g,-1.95,1.75,0.8,0.65,0.55,0xfff3e0,0x8a5a34,0.4,lod).position.y=0.42;
    K.house(g,2.0,1.7,0.8,0.65,0.55,0xffe0b2,0xb5532f,-0.35,lod).position.y=0.42;
    K.scatterTrees(g,lod===0?30:16,2.7,2.5,function(x,z){
      return Math.abs(z-0.35)<0.85;},seed+6,lod,0.15,0.55);
    /* orangutan in canopy */
    var org=G(g);org.position.set(1.55,1.85,-1.15);org.scale.setScalar(0.85);
    P(org,sp(0.3,lod===0?14:9,10),0xb5532f,0,0.3,0);
    P(org,sp(0.19,11,8),0x8a3d1e,0,0.72,0);
    P(org,sp(0.11,9,7),0xd9a077,0,0.68,-0.13);
    [-1,1].forEach(function(e){var arm=P(org,cy(0.07,0.09,0.85,7),0xb5532f,e*0.42,0.62,0);
      arm.rotation.z=e*2.25;});
    return{g:g,h:3.0,r:3.0};};
  /* Berastagi & Pasar Buah: market canopies, fruit piles, Gundaling */
  B.berastagi=function(lod,seed){var g=G();pad(g,2.95,2.75,0x7cc96a,seed);
    hill(g,2.2,0.75,1.6,0x5da854,lod===0?28:15,seed+1,-0.9,-1.5,0.15).position.y=0.08;
    P(g,bx(5.0,0.08,1.1),0xe8d9b0,0,0.2,1.35); /* main street */
    /* market hall */
    P(g,bx(2.6,0.95,1.5),0xfff3e0,-0.7,0.68,-0.35);
    var mh=P(g,co(2.0,0.8,4),0xc2272f,-0.7,1.56,-0.35);
    mh.rotation.y=Math.PI/4;mh.scale.set(1.15,1,0.72);
    /* stall rows with striped canopies + fruit piles */
    var canC=[0xff5a3c,0x2f7fe0,0xffc531,0x12b76a,0xdb2777];
    var fruitC=[0x7c3aed,0xff8a3c,0xff3b30,0x8ccf52,0xffc531]; /* markisa, orange, strawberry */
    for(var si=0;si<(lod===0?14:9);si++){
      var sx=-2.25+(si%7)*0.72,sz=si<7?0.85:1.95;
      P(g,bx(0.62,0.42,0.55),0xc9a86f,sx,0.42,sz);
      var can=P(g,co(0.52,0.34,4),canC[si%5],sx,0.92,sz);can.rotation.y=Math.PI/4;
      for(var fp=0;fp<4;fp++)P(g,sp(0.1,8,6),fruitC[(si+fp)%5],
        sx-0.18+(fp%2)*0.36,0.7,sz-0.13+Math.floor(fp/2)*0.26);}
    /* Gundaling viewpoint mound + ponies */
    hill(g,1.15,0.62,0.95,0x8fd46a,lod===0?24:13,seed+2,1.85,-1.55,0.12).position.y=0.1;
    P(g,cy(0.55,0.62,0.12,18),0xe9e4d8,1.85,0.78,-1.55);
    [[1.35,-0.75],[2.35,-0.85]].forEach(function(q,i){
      var pony=G(g);pony.position.set(q[0],0.42,q[1]);pony.rotation.y=i?2.6:0.5;
      P(pony,bx(0.55,0.32,0.26),i?0xffffff:0x8a5a34,0,0.42,0);
      P(pony,bx(0.3,0.2,0.2),i?0xf3e5cf:0x6e4423,0.38,0.66,0);
      [-0.2,0.2].forEach(function(lx){[-0.09,0.09].forEach(function(lz){
        P(pony,cy(0.035,0.045,0.42,6),0x5b4630,lx,0.2,lz);});});
      P(pony,bx(0.3,0.08,0.3),0xc2272f,0,0.62,0);});
    K.house(g,1.95,0.35,0.8,0.65,0.6,0xffffff,0xb5532f,-0.3,lod).position.y=0.18;
    K.trees(g,[[-2.5,-2.0,0.85,1],[2.55,-2.1,0.85,1],[-2.6,0.2,0.78,1]],lod);
    return{g:g,h:2.35,r:3.0};};
  /* Sibayak: broad green cone, 900 m crater, sulfur fumaroles, steam */
  B.sibayak=function(lod,seed){var g=G();pad(g,2.9,2.75,0x5da854,seed);
    hill(g,2.6,0.85,2.35,0x4f8f46,lod===0?32:17,seed+1,0,0.3,0.16).position.y=0.08;
    P(g,co(2.05,2.7,lod===0?44:24),0x5d9a52,0,1.72,0);
    P(g,co(1.45,1.85,lod===0?38:21),0x6fbf58,0,2.28,0);
    var bowl=P(g,cy(1.0,0.62,0.8,lod===0?34:19),0xd9d2b8,0,3.05,0);
    var brim=P(g,tor(1.0,0.18,lod===0?12:7,lod===0?34:19),0x7fbf5a,0,3.42,0);
    brim.rotation.x=Math.PI/2;brim.scale.z=0.82;
    P(g,cy(0.8,0.8,0.1,26),0xe8d44d,0,3.42,0); /* sulfur crater floor */
    P(g,sp(0.34,lod===0?16:10,11),0x8d7a68,0.25,3.55,-0.15); /* lava dome bump */
    /* fumarole vents SE flank: yellow-white + steam */
    [[0.95,0.95],[1.3,0.6],[0.7,1.3]].forEach(function(q){
      P(g,co(0.3,0.42,10),0xf2e28a,q[0],1.55,q[1]);
      zSmoke(g,q[0],1.85,q[1],0.62,lod);});
    zSmoke(g,0,3.7,0,0.9,lod);
    /* hot-spring pools at foot */
    [[-1.9,1.75],[-1.15,2.05]].forEach(function(q){
      var pool=P(g,cy(0.48,0.54,0.1,20),WATER(0x6fe3e8),q[0],0.24,q[1]);
      pool.scale.z=0.75;
      P(g,tor(0.48,0.07,6,20),0xffffff,q[0],0.3,q[1]).rotation.x=Math.PI/2;});
    zConeGullies(g,0,0,1.9,1.35,lod===0?9:5,0x4c7a42);
    K.scatterTrees(g,lod===0?24:13,2.6,2.4,function(x,z){
      return Math.hypot(x,z)<1.85;},seed+5,lod,0.55,0.28);
    return{g:g,h:4.35,r:2.95};};
  /* Sinabung: taller, sharper, greyer; elongated N-S summit, lahar gullies */
  B.sinabung=function(lod,seed){var g=G();pad(g,2.9,2.75,0x6fbf58,seed);
    hill(g,2.6,0.8,2.35,0x4f8f46,lod===0?32:17,seed+1,0,0.35,0.16).position.y=0.08;
    P(g,co(2.0,3.5,lod===0?46:25),0x5d8f52,0,2.05,0); /* green lower */
    P(g,co(1.42,2.6,lod===0?42:23),0x8a7a68,0,2.95,0); /* ash-grey upper */
    P(g,co(0.92,1.7,lod===0?36:20),0x6e5f4e,0,3.75,-0.12);
    /* elongated N-S summit complex + southern lava dome */
    var sum=P(g,cy(0.42,0.62,0.55,lod===0?22:13),0x5a4a3a,0,4.55,-0.35);
    sum.scale.z=1.9;
    P(g,sp(0.42,lod===0?18:11,12),0x4c4238,0,4.85,0.42); /* youngest dome S */
    P(g,sp(0.14,9,7),0xff8a3c,0,5.12,0.42); /* hot vent */
    zSmoke(g,0,5.25,0.42,1.0,lod); /* thin plume */
    /* bare lahar channels radiating */
    [-0.85,-0.3,0.35,0.9].forEach(function(x){
      var flow=P(g,bx(0.3,0.07,2.3),0x9a8a76,x,1.55,1.45);flow.rotation.x=0.78;});
    zConeGullies(g,0,0,1.85,1.7,lod===0?10:6,0x7a6a58);
    /* farm patchwork at foot */
    var patchC=[0x8ccf52,0xe6d98a,0xa8d86a,0xf2b84b];
    for(var pa=0;pa<8;pa++)P(g,bx(0.85,0.06,0.62),patchC[pa%4],
      -2.25+(pa%4)*1.5,0.2,2.15+Math.floor(pa/4)*0.55,(pa%2)*0.15);
    K.scatterTrees(g,lod===0?20:11,2.6,2.4,function(x,z){
      return Math.hypot(x,z)<1.9||z>1.7;},seed+5,lod,0.5,0.26);
    return{g:g,h:5.65,r:2.95};};
  /* Lumbini: gold Shwedagon bell stupa, 8 mini pagodas, Ashoka pillar */
  B.lumbini=function(lod,seed){var g=G();pad(g,2.9,2.75,0x8fd46a,seed);
    P(g,cy(2.05,2.2,0.28,lod===0?36:20),0xffffff,0,0.3,0);
    P(g,cy(1.65,1.8,0.28,lod===0?34:19),0xf7f1e1,0,0.56,0);
    P(g,cy(1.28,1.45,0.3,lod===0?32:18),GOLD,0,0.84,0);
    var bell=P(g,sp(1.12,lod===0?34:19,20),GOLD,0,1.72,0);bell.scale.y=1.18;
    P(g,cy(0.34,0.62,0.55,lod===0?22:13),GOLD,0,2.95,0);
    for(var rg=0;rg<5;rg++)P(g,tor(0.3-rg*0.045,0.045,7,20),GOLD,0,3.28+rg*0.17,0)
      .rotation.x=Math.PI/2;
    P(g,co(0.16,0.85,12),GOLD,0,4.45,0);
    P(g,sp(0.11,10,8),GOLD,0,4.95,0);
    for(var mp=0;mp<8;mp++){var a=mp/8*Math.PI*2+0.39;
      var mx=Math.cos(a)*2.25,mz=Math.sin(a)*2.25;
      P(g,cy(0.3,0.36,0.3,14),0xffffff,mx,0.3,mz);
      var mb=P(g,sp(0.3,lod===0?16:10,11),GOLD,mx,0.72,mz);mb.scale.y=1.15;
      P(g,co(0.11,0.5,9),GOLD,mx,1.28,mz);}
    /* Ashoka pillar */
    P(g,cy(0.09,0.13,2.1,lod===0?14:9),0xd9c9a8,2.35,1.2,1.55);
    P(g,sp(0.2,11,8),GOLD,2.35,2.42,1.55);
    P(g,bx(1.7,0.08,0.75),0xe9e4d8,0,0.2,2.35); /* bridge/path */
    K.trees(g,[[-2.5,1.9,0.82,0],[2.55,-1.95,0.82,0],[-2.55,-1.9,0.78,0]],lod);
    return{g:g,h:5.15,r:2.95};};
  /* Desa Lingga: tiered-roof Karo longhouses + rice barn */
  B.lingga=function(lod,seed){var g=G();pad(g,2.95,2.75,0x7cc96a,seed);
    hill(g,2.5,0.6,2.1,0x5da854,lod===0?28:15,seed+1,0,-0.7,0.14).position.y=0.06;
    zKaroHouse(g,-1.25,-0.85,1.02,0.28,lod);
    zKaroHouse(g,1.35,-0.65,0.92,-0.24,lod);
    zKaroHouse(g,0.05,1.15,0.78,0.06,lod);
    /* rice barn */
    var barn=G(g);barn.position.set(-2.05,0.14,1.35);barn.scale.setScalar(0.62);
    P(barn,bx(0.95,0.6,0.8),0x8a6a42,0,0.75,0);
    var br=P(barn,co(0.85,0.95,4),0x2e2118,0,1.52,0);br.rotation.y=Math.PI/4;
    [-0.35,0.35].forEach(function(x){P(barn,cy(0.05,0.06,0.5,7),0x5b4630,x,0.25,0);});
    K.trees(g,[[-2.55,-1.95,0.85,1],[2.6,-2.0,0.85,1],[2.55,1.9,0.8,0]],lod);
    zStatue(g,1.9,1.95,0.4,0xc2272f).position.y=0.16;
    return{g:g,h:4.15,r:3.0};};
  /* Sipiso-piso: knife-thin 120 m fall into gorge, lake behind */
  B.sipisopiso=function(lod,seed){var g=G();pad(g,2.95,2.8,0x4f9e4a,seed);
    hill(g,2.45,1.25,1.85,0x3f8f46,lod===0?32:17,seed+1,-0.65,-1.15,0.16).position.y=0.08;
    hill(g,1.9,1.0,1.55,0x5da854,lod===0?28:15,seed+2,1.45,-1.25,0.16).position.y=0.08;
    /* cliff face + V gorge */
    P(g,bx(2.3,1.9,0.55),0x9a8a76,0,1.15,-0.55);
    P(g,bx(0.85,1.7,0.6),0x6e5f4e,-0.95,1.0,-0.35).rotation.z=0.28;
    P(g,bx(0.85,1.7,0.6),0x6e5f4e,0.95,1.0,-0.35).rotation.z=-0.28;
    /* thin white ribbon fall */
    var fall=P(g,bx(0.3,2.35,0.1),
      new THREE.MeshStandardMaterial({color:0xeaf9ff,emissive:0x9fd9f2,
        emissiveIntensity:0.5,roughness:0.25}),0,1.45,-0.18);
    P(g,bx(0.14,2.35,0.12),WATER(0x6fe3e8),0.12,1.45,-0.16);
    /* mist pool + stream to lake glint */
    var pool=P(g,cy(0.72,0.82,0.12,24),WATER(0x2fb9c9),0,0.3,0.35);pool.scale.z=0.78;
    for(var ms=0;ms<4;ms++){var mist=P(g,sp(0.3+ms*0.07,11,8),
      new THREE.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:0.65-ms*0.1,roughness:1}),
      (ms-1.5)*0.22,0.55+ms*0.16,0.3);mist.scale.y=0.65;}
    var lake=P(g,bx(4.9,0.09,1.35),WATER(0x1177b8),0.3,0.2,2.05);lake.rotation.y=-0.2;
    segStream(g);
    function segStream(gg){var s=P(gg,bx(0.34,0.06,1.5),WATER(0x2fb9c9),0.08,0.24,1.2);
      s.rotation.y=0.12;}
    /* viewpoint platform on plateau lip */
    P(g,bx(1.15,0.12,0.75),0xc9a86f,1.55,2.02,-0.75);
    [-0.45,0.45].forEach(function(dx){P(g,cy(0.04,0.05,0.75,6),0x8a5a34,1.55+dx,1.62,-0.75);});
    zStatue(g,1.55,-0.75,0.4,0xffc531).position.y=2.08;
    K.scatterTrees(g,lod===0?26:14,2.7,2.5,function(x,z){
      return Math.abs(x)<0.85&&z>-1.2||z>1.35;},seed+6,lod,0.75,0.75);
    return{g:g,h:3.15,r:3.0};};
  /* Simanindo Huta Bolon: bolon row vs sopo barns, performance lawn */
  B.simanindo=function(lod,seed){var g=G();pad(g,2.95,2.75,0x7cc96a,seed);
    P(g,bx(3.6,0.07,2.0),0x9ad56b,0,0.16,0.55); /* lawn */
    for(var hi=0;hi<4;hi++)zBolon(g,-1.95+hi*1.3,-1.05,0.82,0.12,lod);
    for(var bi=0;bi<3;bi++){var barn=G(g);
      barn.position.set(-1.3+bi*1.3,0.14,1.85);barn.scale.setScalar(0.58);
      P(barn,bx(0.95,0.62,0.8),0x8a6a42,0,0.78,0);
      var br=P(barn,co(0.88,1.0,4),0x241a12,0,1.58,0);br.rotation.y=Math.PI/4;
      br.scale.set(1.15,1,0.85);
      [-0.35,0.35].forEach(function(x){P(barn,cy(0.05,0.06,0.52,7),0x5b4630,x,0.26,0);});}
    /* sigale-gale performer on lawn */
    var sg=G(g);sg.position.set(0,0.2,0.55);sg.scale.setScalar(0.72);
    P(sg,cy(0.13,0.17,0.75,9),0xc9a86f,0,0.55,0);
    P(sg,sp(0.2,11,8),0xd9a077,0,1.18,0);
    P(sg,bx(0.34,0.12,0.34),0xc2272f,0,1.38,0);
    [-1,1].forEach(function(e){var arm=P(sg,cy(0.05,0.06,0.72,7),0xc9a86f,e*0.38,0.85,0);
      arm.rotation.z=e*1.9;});
    K.trees(g,[[-2.6,0.4,0.82,0],[2.65,0.35,0.82,0]],lod);
    return{g:g,h:3.15,r:3.0};};
  /* Ambarita: walled Huta Siallagan, stone chairs under sacred tree */
  B.ambarita=function(lod,seed){var g=G();pad(g,2.95,2.75,0x7cc96a,seed);
    var wall=P(g,tor(2.15,0.22,lod===0?10:7,lod===0?40:24),0x8d9499,0,0.55,0);
    wall.rotation.x=Math.PI/2;wall.scale.set(1.08,0.88,1.6);
    var wall2=P(g,tor(2.15,0.2,lod===0?10:7,lod===0?40:24),0x7d8489,0,0.95,0);
    wall2.rotation.x=Math.PI/2;wall2.scale.set(1.08,0.88,1.2);
    zBolon(g,-1.45,-1.15,0.78,0.5,lod);
    zBolon(g,1.5,-1.1,0.78,-0.45,lod);
    zBolon(g,0,-1.55,0.7,0.05,lod);
    /* stone chairs + table ring under big tree */
    K.tree(g,0.15,0.75,1.55,0x2f7d3e,"round",rng(seed+3)).position.y=0.14;
    for(var ci=0;ci<9;ci++){var a=ci/9*Math.PI*2;
      var cx=Math.cos(a)*0.95,cz=0.75+Math.sin(a)*0.72;
      var chair=P(g,bx(0.3,0.5,0.3),0x9aa0a3,cx,0.42,cz);chair.rotation.y=-a;
      var back=P(g,bx(0.3,0.62,0.1),0x8d9499,
        cx+Math.cos(a)*0.18,0.72,cz+Math.sin(a)*0.18);back.rotation.y=-a;}
    P(g,bx(0.85,0.18,0.6),0xa8adb3,0.15,0.5,0.75);
    P(g,bx(0.6,0.4,0.42),0x8d9499,0.15,0.28,0.75);
    return{g:g,h:3.3,r:3.0};};
  /* Tuktuk: green peninsula, loop road, guesthouses, jetties, boats */
  B.tuktuk=function(lod,seed){var g=G();pad(g,3.0,2.85,WATER(0x1177b8),seed);
    var pen=P(g,cy(1.95,2.1,0.42,lod===0?40:22),0x6fbf58,-0.35,0.36,0);
    pen.scale.set(1.22,1,0.88);
    hill(g,1.7,0.55,1.25,0x5da854,lod===0?28:15,seed+1,-0.55,-0.25,0.13).position.y=0.5;
    var loop=P(g,tor(1.55,0.13,7,lod===0?42:24),0xe8d9b0,-0.35,0.66,0);
    loop.rotation.x=Math.PI/2;loop.scale.set(1.22,0.88,0.45);
    var roofs=[0xc2410c,0xb5532f,0x8a5a34,0xc2272f];
    for(var hi=0;hi<7;hi++){var a=hi/7*Math.PI*2+0.3;
      var hx=-0.35+Math.cos(a)*1.55,hz=Math.sin(a)*1.15;
      if(hi%3===0)zBolon(g,hx,hz,0.5,-a,lod).position.y=0.58;
      else K.house(g,hx,hz,0.62,0.52,0.48,0xffffff,roofs[hi%4],-a,lod).position.y=0.58;}
    /* jetties + moored wooden boats E/S */
    [[1.95,0.55,0.5],[1.75,1.35,0.95],[0.7,1.95,1.45],[-1.4,1.75,2.0]].forEach(function(q){
      var jet=P(g,bx(1.05,0.09,0.34),0x8a6a42,q[0],0.42,q[1]);jet.rotation.y=q[2];});
    zBoats(g,lod,[[2.55,0.15,0.5,0.85],[2.35,1.55,1.1,0.8],[0.95,2.45,1.6,0.75],
      [-1.85,2.2,2.2,0.7]]);
    zPalms(g,lod,[[-2.15,-0.9,0.68],[1.25,-1.45,0.66],[-0.4,1.15,0.62]]);
    return{g:g,h:2.15,r:3.05};};
  /* Tomok: bolon cluster, Sidabutar sarcophagus, sigale-gale, market lane */
  B.tomok=function(lod,seed){var g=G();pad(g,2.95,2.8,0x7cc96a,seed);
    var water=P(g,bx(5.4,0.09,1.5),WATER(0x1177b8),0,0.18,2.05);
    zBolon(g,-1.55,-1.0,0.95,0.3,lod);
    zBolon(g,0.15,-1.25,1.02,0.05,lod);
    zBolon(g,1.8,-0.95,0.88,-0.28,lod);
    /* stone sarcophagus with carved face lid */
    var sar=G(g);sar.position.set(-1.55,0.16,0.85);sar.rotation.y=0.35;
    P(sar,bx(1.35,0.55,0.72),0x8d9499,0,0.42,0);
    var lid=P(sar,cy(0.36,0.36,1.3,14),0x9aa0a3,0,0.78,0);
    lid.rotation.z=Math.PI/2;lid.scale.z=0.72;
    P(sar,sp(0.3,lod===0?15:9,11),0xa8adb3,0.72,0.78,0); /* carved head */
    [-0.11,0.11].forEach(function(dx){P(sar,sp(0.055,8,6),0x374151,0.72+dx,0.86,-0.26);});
    P(sar,bx(0.3,0.07,0.05),0x374151,0.72,0.64,-0.28);
    /* sigale-gale jointed puppet on platform */
    P(g,bx(0.95,0.16,0.95),0xc9a86f,1.15,0.24,0.8);
    var sg=G(g);sg.position.set(1.15,0.32,0.8);sg.scale.setScalar(0.95);
    P(sg,cy(0.15,0.2,0.85,10),0x8a5a34,0,0.62,0);
    P(sg,bx(0.42,0.5,0.3),0xc2272f,0,0.78,0);
    P(sg,sp(0.22,12,9),0xd9a077,0,1.42,0);
    P(sg,bx(0.4,0.14,0.4),0x1c1c22,0,1.64,0);
    [-1,1].forEach(function(e){
      var arm=P(sg,cy(0.055,0.065,0.85,7),0xc9a86f,e*0.45,1.0,0);arm.rotation.z=e*1.65;
      var leg=P(sg,cy(0.06,0.07,0.6,7),0x5b4630,e*0.16,0.18,0);leg.rotation.z=e*0.18;});
    /* souvenir lane stalls + ferry pier */
    for(var si=0;si<4;si++){var sx=-0.55+si*0.62;
      P(g,bx(0.52,0.4,0.45),0xc9a86f,sx,0.36,1.55);
      var can=P(g,co(0.44,0.3,4),[0xff5a3c,0xffc531,0x12b5a5,0xdb2777][si],sx,0.82,1.55);
      can.rotation.y=Math.PI/4;}
    P(g,bx(1.5,0.1,0.5),0x8a6a42,2.15,0.34,1.95).rotation.y=0.35;
    zFerry(g,2.35,2.5,-0.5,0.85,lod);
    K.trees(g,[[-2.6,0.1,0.82,0],[2.65,-1.85,0.82,0]],lod);
    return{g:g,h:3.45,r:3.0};};
  /* Parapat: terraced caldera-wall town, piers, RoRo ferry */
  B.parapat=function(lod,seed){var g=G();pad(g,3.0,2.85,WATER(0x1177b8),seed);
    P(g,bx(2.6,0.1,5.2),WATER(0x1d9fd1),-1.95,0.18,0); /* lake W */
    hill(g,2.15,1.5,2.5,0x4f9e4a,lod===0?32:17,seed+1,1.55,-0.3,0.15).position.y=0.06;
    hill(g,1.7,1.05,2.0,0x5da854,lod===0?28:15,seed+2,1.9,1.15,0.14).position.y=0.35;
    /* hotels stepped up the caldera wall */
    var hotelC=[0xffffff,0xfff3e0,0xffe0b2,0xf3e5cf];
    for(var hi=0;hi<9;hi++){var hx=0.55+(hi%3)*0.85,hz=-1.85+Math.floor(hi/3)*1.55+(hi%2)*0.3;
      var hh=0.65+((hi*7)%3)*0.32,hy=0.55+(hi%3)*0.42;
      P(g,bx(0.72,hh,0.85),hotelC[hi%4],hx,hy+hh/2,hz,(hi%2)*0.14);
      var hr=P(g,co(0.62,0.4,4),hi%3?0xb5532f:0x374151,hx,hy+hh+0.18,hz);
      hr.rotation.y=Math.PI/4;hr.scale.set(1,1,1.15);}
    /* piers + RoRo ferry + wooden passenger boats */
    P(g,bx(1.7,0.12,0.55),0x9aa0a3,-0.85,0.36,-1.15);
    P(g,bx(1.7,0.12,0.55),0x9aa0a3,-0.85,0.36,1.05);
    zFerry(g,-2.05,1.05,0.12,1.05,lod);
    zBoats(g,lod,[[-2.35,-1.5,0.4,0.85],[-1.85,-0.45,-0.3,0.78],[-2.5,0.25,0.9,0.72]]);
    K.trees(g,[[2.55,-2.1,0.85,1],[2.65,2.15,0.85,1]],lod);
    return{g:g,h:3.1,r:3.05};};
  /* Pusuk Buhit + Pangururan: sacred cone, hot springs, canal bridge */
  B.pusukbuhit=function(lod,seed){var g=G();pad(g,2.95,2.8,0x6fbf58,seed);
    P(g,co(2.05,2.55,lod===0?44:24),0x5da854,-0.65,1.55,-0.55);
    P(g,co(1.35,1.7,lod===0?38:21),0x7cc96a,-0.65,2.2,-0.55);
    P(g,sp(0.3,lod===0?16:10,11),0x8fd46a,-0.65,3.12,-0.55); /* smooth summit, no crater */
    zConeGullies(g,-0.65,-0.55,1.8,1.25,lod===0?8:5,0x4c7a42);
    /* Aek Rangat white mineral terraces + turquoise pools */
    for(var tr=0;tr<4;tr++){
      var terr=P(g,cy(0.85-tr*0.16,0.92-tr*0.16,0.16,24),0xffffff,
        1.35,0.3+tr*0.17,1.15-tr*0.12);terr.scale.z=0.78;
      var pool=P(g,cy(0.68-tr*0.15,0.68-tr*0.15,0.08,22),WATER(0x6fe3e8),
        1.35,0.4+tr*0.17,1.15-tr*0.12);pool.scale.z=0.78;}
    zSmoke(g,1.35,1.15,0.85,0.55,lod);
    /* Tano Ponggol canal + Pangururan bridge + market town */
    P(g,bx(1.05,0.09,4.6),WATER(0x1d9fd1),2.35,0.2,-0.9);
    var bridge=P(g,bx(1.7,0.14,0.55),0xd9d2c0,2.35,0.62,-0.9);
    [-0.24,0.24].forEach(function(dz){P(g,bx(1.7,0.3,0.07),0xff5a3c,2.35,0.85,-0.9+dz);});
    [-0.6,0.6].forEach(function(dx){P(g,cy(0.09,0.11,0.55,8),0x9aa0a3,2.35+dx,0.35,-0.9);});
    K.house(g,1.55,-2.0,0.8,0.65,0.58,0xffffff,0xb5532f,0.25,lod).position.y=0.16;
    zBolon(g,0.55,1.95,0.62,0.4,lod);
    K.trees(g,[[-2.55,1.55,0.85,1],[2.6,2.1,0.8,0]],lod);
    return{g:g,h:3.55,r:3.0};};
  /* Sibea-bea + Holbung + Tele: giant white statue on ridge, rolling hills */
  B.sibeabea=function(lod,seed){var g=G();pad(g,2.95,2.8,0x6fbf58,seed);
    hill(g,2.35,1.05,1.9,0x5da854,lod===0?32:17,seed+1,-0.45,-0.55,0.13).position.y=0.08;
    hill(g,1.55,0.72,1.3,0x7cc96a,lod===0?26:14,seed+2,1.55,1.15,0.12).position.y=0.06;
    hill(g,1.25,0.6,1.05,0x8fd46a,lod===0?24:13,seed+3,-1.75,1.45,0.12).position.y=0.06;
    hill(g,1.05,0.5,0.9,0x69a84f,lod===0?22:12,seed+4,0.35,1.85,0.12).position.y=0.06;
    /* switchback road loops up ridge */
    for(var sw=0;sw<5;sw++){var seg=P(g,bx(2.5-sw*0.32,0.07,0.34),0xe8d9b0,
        -0.45+(sw%2?0.28:-0.28),0.42+sw*0.24,1.15-sw*0.42);
      seg.rotation.y=(sw%2?1:-1)*0.16;}
    /* giant Jesus statue, arms outstretched, on plinth */
    var st=G(g);st.position.set(-0.45,1.28,-0.75);
    P(st,bx(0.95,0.5,0.95),0xd9d2c3,0,0.25,0);
    P(st,cy(0.34,0.52,1.55,lod===0?20:12),0xffffff,0,1.28,0); /* robe */
    P(st,cy(0.3,0.36,0.72,lod===0?18:11),0xffffff,0,2.32,0);
    [-1,1].forEach(function(e){var arm=P(st,cy(0.11,0.14,1.25,lod===0?12:8),
        0xffffff,e*0.78,2.62,0);arm.rotation.z=e*1.32;
      P(st,sp(0.14,10,8),0xffffff,e*1.38,2.82,0);});
    P(st,sp(0.27,lod===0?18:11,13),0xf3e5cf,0,2.98,0);
    P(st,cy(0.29,0.31,0.34,14),0x5b4630,0,3.18,-0.05); /* hair */
    /* Tele observation tower: multi-balcony */
    var tele=G(g);tele.position.set(2.05,0.16,-1.55);
    P(tele,cy(0.3,0.42,1.9,lod===0?18:11),0xffffff,0,0.95,0);
    [0.75,1.25,1.75].forEach(function(y,i){
      P(tele,cy(0.52-i*0.06,0.52-i*0.06,0.14,18),i%2?0xffffff:0xc2272f,0,y,0);});
    P(tele,co(0.42,0.55,12),0xc2272f,0,2.25,0);
    P(g,bx(4.7,0.09,1.15),WATER(0x1177b8),0.25,0.18,-2.35).rotation.y=0.18; /* lake below */
    K.trees(g,[[-2.55,-1.7,0.82,1],[2.6,0.55,0.8,1]],lod);
    return{g:g,h:4.85,r:3.0};};

  /* ===== city 22 Padang-Bukittinggi-Harau-Mentawai, research 2026-12-24 ===== */
  /* gonjong roof: long ridge, upswept multi-point horns like buffalo horns */
  function zGonjong(g,x,y,z,w,d,h,col,lod,peaks){
    var b=G(g);b.position.set(x,y,z);
    var segs=lod===0?15:9;
    for(var i=0;i<segs;i++){var t=i/(segs-1)*2-1;
      var lift=Math.pow(Math.abs(t),2.4)*h;
      if(peaks>2)lift+=Math.exp(-Math.pow(t*3.2,2))*h*0.55;
      var slab=P(b,bx(w/segs+0.06,0.11,d*(1-Math.abs(t)*0.18)),
        i%2?col:0x2b1d13,t*w/2,lift,0);
      slab.rotation.z=-t*0.85;
      var ridge=P(b,bx(w/segs+0.05,0.09,0.16),0x1c130c,t*w/2,lift+0.09,0);
      ridge.rotation.z=-t*0.85;}
    [-1,1].forEach(function(e){
      var tip=P(b,co(0.13,h*0.85+0.3,8),0x1c130c,e*(w/2+0.08),h+0.22,0);
      tip.rotation.z=-e*0.55;});
    if(peaks>2){var mt=P(b,co(0.12,h*0.7+0.25,8),0x1c130c,0,h*0.55+0.2,0);}
    /* sloped roof faces front/back */
    [-1,1].forEach(function(s){
      var face=P(b,bx(w*0.98,0.07,d*0.72),col,0,-h*0.18,s*d*0.3);
      face.rotation.x=s*0.62;});
    return b;}
  function zRumahGadang(g,x,z,s,ry,lod,wallC){
    var b=G(g);b.position.set(x,0.12,z);b.rotation.y=ry||0;b.scale.setScalar(s||1);
    for(var lx=-2;lx<=2;lx++)for(var lz=-1;lz<=1;lz+=2)
      P(b,cy(0.045,0.06,0.62,7),0x5b4630,lx*0.42,0.31,lz*0.34);
    P(b,bx(2.0,0.11,0.95),0x6e5233,0,0.66,0);
    P(b,bx(1.85,0.58,0.82),wallC||0x7c2d12,0,1.0,0);
    /* carved painted panels: red/black/gold diamonds */
    var pc=[0xc2272f,0xffc531,0x1d1712,0xffffff];
    for(var pi=0;pi<6;pi++){var dia=P(b,bx(0.17,0.17,0.03),pc[pi%4],
      -0.75+pi*0.3,1.08,0.43);dia.rotation.z=Math.PI/4;
      P(b,bx(0.05,0.3,0.03),pc[(pi+1)%4],-0.75+pi*0.3,0.82,0.43);}
    P(b,bx(0.3,0.44,0.04),0x2a1a12,0,0.94,0.44);
    zGonjong(b,0,1.42,0,2.35,1.25,0.72,0x241a12,lod,3);
    for(var st=0;st<4;st++)P(b,bx(0.42,0.05,0.1),0x8a6a42,0,0.14+st*0.15,0.72-st*0.1);
    return b;}
  function zUma(g,x,z,s,ry,lod){
    var b=G(g);b.position.set(x,0.12,z);b.rotation.y=ry||0;b.scale.setScalar(s||1);
    for(var lx=-2;lx<=2;lx++)for(var lz=-1;lz<=1;lz+=2)
      P(b,cy(0.05,0.065,0.7,7),0x6e5233,lx*0.5,0.35,lz*0.4);
    P(b,bx(2.5,0.11,1.05),0x8a6a42,0,0.75,0);
    P(b,bx(2.3,0.55,0.9),0x9a7b4f,0,1.08,0);
    /* long plain thatch roof, NOT gonjong */
    var rf=P(b,co(1.55,0.85,4),0x8a6a35,0,1.78,0);
    rf.rotation.y=Math.PI/4;rf.scale.set(1.25,1,0.62);
    P(b,bx(2.7,0.09,0.22),0x6e5233,0,2.18,0);
    for(var st=0;st<5;st++)P(b,bx(0.4,0.05,0.1),0x8a6a42,0.9,0.14+st*0.15,0.78-st*0.1);
    return b;}
  function zFalls(g,x,y,z,h,w,lod){
    var f=P(g,bx(w,h,0.07),0xeaf7ff,x,y-h/2,z);
    f.rotation.x=0.06;
    P(g,bx(w*0.55,h*0.92,0.05),0xffffff,x,y-h/2,z+0.05);
    var pool=P(g,cy(w*1.5,w*1.7,0.09,lod===0?22:13),WATER(0x2fb9c9),x,y-h+0.05,z+0.22);
    pool.scale.z=0.7;
    if(lod<2)for(var i=0;i<4;i++)
      P(g,sp(0.09,8,6),0xffffff,x+(i-1.5)*w*0.4,y-h+0.14,z+0.3);
    return f;}
  /* Jam Gadang: white 4-level shaft, 4 clock faces (IIII), gonjong roof */
  B.jamgadang=function(lod,seed){var g=G();pad(g,3.0,2.85,0xd9e8c8,seed);
    P(g,bx(4.9,0.07,4.5),0xe9e4d8,0,0.15,0.35); /* paved square */
    /* balustrade terrace */
    P(g,bx(2.3,0.22,2.3),0xf4efe3,0,0.28,-0.25);
    var posts=[];
    for(var bp=0;bp<10;bp++){var t=bp/9-0.5;
      posts.push([t*2.2,-1.35],[t*2.2,0.85],[-1.1,-0.25+t*2.2],[1.1,-0.25+t*2.2]);}
    posts.forEach(function(q){P(g,cy(0.035,0.045,0.34,7),0xffffff,q[0],0.55,q[1]);});
    P(g,bx(2.3,0.06,0.08),0xffffff,0,0.74,-1.35);P(g,bx(2.3,0.06,0.08),0xffffff,0,0.74,0.85);
    P(g,bx(0.08,0.06,2.3),0xffffff,-1.1,0.74,-0.25);P(g,bx(0.08,0.06,2.3),0xffffff,1.1,0.74,-0.25);
    for(var st=0;st<4;st++)P(g,bx(0.9-st*0.07,0.1,0.26),0xd9d2c3,0,0.2+st*0.09,1.25-st*0.2);
    /* tower shaft: 4 stacked levels, recessed openings all faces */
    P(g,bx(1.15,0.35,1.15),0xe5d9b8,0,0.55,-0.25);
    for(var lv=0;lv<4;lv++){var ly=0.95+lv*0.62,ww=0.92-lv*0.07;
      P(g,bx(ww,0.6,ww),0xffffff,0,ly,-0.25);
      P(g,bx(ww+0.14,0.09,ww+0.14),0xe5d9b8,0,ly+0.33,-0.25);
      for(var fd=0;fd<4;fd++){var a=fd*Math.PI/2;
        var op=P(g,bx(0.3,0.44,0.05),0x33565f,
          Math.sin(a)*(ww/2+0.01),ly,-0.25+Math.cos(a)*(ww/2+0.01));
        op.rotation.y=a;
        var arch=P(g,cy(0.15,0.15,0.05,12),0x33565f,
          Math.sin(a)*(ww/2+0.01),ly+0.22,-0.25+Math.cos(a)*(ww/2+0.01));
        arch.rotation.x=Math.PI/2;arch.rotation.y=a;}}
    /* clock stage: geometric face on all four sides, IIII for 4 */
    P(g,bx(1.02,0.78,1.02),0xffffff,0,3.62,-0.25);
    for(var cf=0;cf<4;cf++){var ca=cf*Math.PI/2;
      var cg=G(g);cg.position.set(Math.sin(ca)*0.53,3.66,-0.25+Math.cos(ca)*0.53);
      cg.rotation.y=ca;
      var bez=P(cg,tor(0.34,0.055,8,lod===0?28:16),0x2b2b33,0,0,0);
      var dial=P(cg,cy(0.33,0.33,0.05,lod===0?28:16),0xfff6e0,0,0,0);
      dial.rotation.x=Math.PI/2;
      for(var tk=0;tk<12;tk++){var ta=tk/12*Math.PI*2;
        var tick=P(cg,bx(0.035,tk%3?0.07:0.11,0.03),0x1d1712,
          Math.sin(ta)*0.26,Math.cos(ta)*0.26,0.04);tick.rotation.z=-ta;}
      /* IIII: four strokes at the 4 position */
      for(var i4=0;i4<4;i4++){var s4=P(cg,bx(0.025,0.09,0.035),0xc2272f,
        Math.sin(2.09)*0.26+(i4-1.5)*0.045,Math.cos(2.09)*0.26,0.05);
        s4.rotation.z=-2.09;}
      var hh=P(cg,bx(0.045,0.2,0.03),0x1d1712,0.05,0.07,0.05);hh.rotation.z=-0.9;
      var mh=P(cg,bx(0.035,0.28,0.03),0x1d1712,-0.03,0.11,0.05);mh.rotation.z=0.35;
      P(cg,sp(0.045,9,7),0xc2272f,0,0,0.06);}
    /* oversized dark gonjong roof, horns beyond shaft width */
    zGonjong(g,0,4.28,-0.25,2.15,1.55,0.85,0x241a12,lod,3);
    P(g,cy(0.03,0.045,0.5,8),GOLD,0,5.35,-0.25);
    P(g,sp(0.08,10,8),GOLD,0,5.66,-0.25);
    /* market + rumah gadang rooftops around square, no skyscrapers */
    zRumahGadang(g,-2.05,1.55,0.62,0.35,lod,0x7c2d12);
    zRumahGadang(g,2.1,1.5,0.58,-0.4,lod,0x9a3412);
    zRumahGadang(g,-2.2,-1.7,0.55,0.9,lod,0x6e2a10);
    K.house(g,2.25,-1.65,0.95,0.8,0.62,0xfff3e0,0xb5532f,-0.3,lod).position.y=0.16;
    zStatue(g,-1.35,2.15,0.5,0xff5a3c).position.y=0.18;
    zStatue(g,1.4,2.1,0.5,0x0e7c8c).position.y=0.18;
    K.trees(g,[[-2.6,0.3,0.8,0],[2.65,0.25,0.8,0]],lod);
    return{g:g,h:5.8,r:3.05};};
  /* Masjid Raya Sumatera Barat: NO dome, 4 gonjong roof corners, minaret */
  B.masjidrayasumbar=function(lod,seed){var g=G();
    pad(g,3.0,2.85,0xf6dc9f,seed);
    var sea=P(g,bx(6.0,0.1,1.7),WATER(0x1493b8),0,0.16,2.15);
    P(g,bx(6.0,0.06,0.5),0x6fd3e0,0,0.2,1.45);
    P(g,bx(4.6,0.07,3.6),0xd9e8c8,0,0.15,-0.45);
    /* raised prayer hall on four curving columns */
    P(g,bx(3.1,0.3,2.9),0xe9e4d8,-0.35,0.32,-0.55);
    [[-1.65,-1.7],[0.95,-1.7],[-1.65,0.6],[0.95,0.6]].forEach(function(q){
      for(var sg=0;sg<4;sg++){var lean=(sg/3-0.5)*0.22;
        P(g,cy(0.09,0.11,0.42,9),0xffffff,
          q[0]+(q[0]<-0.35?-lean:lean),0.62+sg*0.4,q[1]+(q[1]<-0.55?-lean:lean));}});
    P(g,bx(2.75,0.95,2.45),0xfff6e0,-0.35,1.55,-0.55);
    for(var wn=0;wn<5;wn++)P(g,bx(0.32,0.62,0.05),0x33565f,-1.45+wn*0.55,1.55,0.7);
    /* square roof sweeping up at four corners like gonjong */
    var roof=P(g,co(2.05,0.75,4),0x374151,-0.35,2.38,-0.55);
    roof.rotation.y=Math.PI/4;roof.scale.set(1.05,1,0.95);
    [[-1.85,-1.95],[1.15,-1.95],[-1.85,0.85],[1.15,0.85]].forEach(function(q){
      for(var sg2=0;sg2<3;sg2++){
        var horn=P(g,co(0.3-sg2*0.07,0.62,8),0x1f2937,
          q[0]+(q[0]<-0.35?-sg2*0.16:sg2*0.16),2.15+sg2*0.42,
          q[1]+(q[1]<-0.55?-sg2*0.14:sg2*0.14));
        horn.rotation.z=(q[0]<-0.35?1:-1)*(0.35+sg2*0.22);}});
    P(g,cy(0.035,0.05,0.45,8),GOLD,-0.35,2.95,-0.55);
    P(g,sp(0.08,10,8),GOLD,-0.35,3.22,-0.55);
    /* ramp up to hall */
    var ramp=P(g,bx(0.85,0.09,1.7),0xd9d2c3,-0.35,0.42,1.15);ramp.rotation.x=0.28;
    /* tall minaret with gonjong cap */
    var mn=G(g);mn.position.set(2.05,0.14,-1.55);
    P(mn,bx(0.62,0.5,0.62),0xe9e4d8,0,0.25,0);
    P(mn,cy(0.2,0.28,2.9,lod===0?16:10),0xffffff,0,1.9,0);
    [1.25,2.15,3.0].forEach(function(y){
      P(mn,cy(0.36,0.36,0.13,14),0x0e7c8c,0,y,0);});
    zGonjong(mn,0,3.55,0,0.95,0.8,0.42,0x241a12,lod,2);
    P(mn,sp(0.07,9,7),GOLD,0,4.35,0);
    /* Padang city blocks with gonjong roofs + beach palms */
    zRumahGadang(g,-2.35,-2.0,0.52,0.5,lod,0x9a3412);
    K.house(g,1.55,0.75,0.85,0.7,0.6,0xfff3e0,0xb5532f,0.3,lod).position.y=0.16;
    K.house(g,-2.45,0.55,0.8,0.65,0.55,0xffe0b2,0x7c2d12,-0.35,lod).position.y=0.16;
    zPalms(g,lod,[[-2.55,1.55,0.72],[2.6,1.5,0.72],[-1.4,1.75,0.62],[1.5,1.8,0.62]]);
    zBoats(g,lod,[[-1.9,2.35,0.4,0.65],[1.8,2.4,-0.5,0.6]]);
    return{g:g,h:4.6,r:3.05};};
  /* Ngarai Sianok: green slit canyon, rice floor, red bridge, Janjang stair */
  B.sianok=function(lod,seed){var g=G();pad(g,3.05,2.9,0x5da854,seed);
    var c=G(g);c.rotation.y=0.5; /* slit NW-SE */
    /* plateau rims */
    hill(c,1.5,0.75,2.7,0x4f9e4a,lod===0?26:15,seed+1,-1.85,0,0.13).position.y=0.1;
    hill(c,1.5,0.85,2.7,0x5da854,lod===0?26:15,seed+2,1.85,0,0.13).position.y=0.1;
    /* near-vertical striated tuff walls */
    [-1,1].forEach(function(s){
      for(var ly=0;ly<5;ly++){
        var wall=P(c,bx(0.55,0.34,4.9),ly%2?0xcbb894:0xbfa77e,s*(0.78+ly*0.13),0.32+ly*0.3,0);
        wall.rotation.z=s*0.18;}
      for(var vg=0;vg<(lod===0?9:5);vg++)
        P(c,ic(0.2,1),0x3f8f46,s*1.15,0.75+(vg%3)*0.42,-2.1+vg*0.52);});
    /* flat emerald rice-checker floor + silver river */
    for(var rx=0;rx<3;rx++)for(var rz=0;rz<8;rz++)
      P(c,bx(0.42,0.07,0.52),(rx+rz)%2?0x7fcd5e:0xa8d86a,
        -0.45+rx*0.45,0.18,-2.05+rz*0.58);
    var river=P(c,bx(0.3,0.06,4.9),WATER(0x9fd9f2),0.12,0.24,0);
    /* Janjang Koto Gadang: crenellated stair zigzag down west wall */
    for(var zs=0;zs<3;zs++){var dir=zs%2?1:-1;
      for(var stp=0;stp<6;stp++){
        var sx=-1.55+stp*0.17,sy=1.62-zs*0.48-stp*0.075,sz=-1.15+zs*0.85+dir*stp*0.13;
        P(c,bx(0.34,0.09,0.3),0xe9e4d8,sx,sy,sz);
        P(c,bx(0.09,0.16,0.09),0xd9d2c3,sx-0.14,sy+0.1,sz-0.1);
        P(c,bx(0.09,0.16,0.09),0xd9d2c3,sx-0.14,sy+0.1,sz+0.1);}}
    /* red suspension bridge across the slit */
    var br=G(c);br.position.set(0,0.95,0.55);
    P(br,bx(2.9,0.09,0.42),0xc2272f,0,0,0);
    [-1.25,1.25].forEach(function(x){
      P(br,bx(0.14,0.95,0.14),0xc2272f,x,0.42,-0.18);
      P(br,bx(0.14,0.95,0.14),0xc2272f,x,0.42,0.18);
      P(br,bx(0.14,0.12,0.5),0xa31e24,x,0.92,0);});
    [-0.2,0.2].forEach(function(z){
      for(var cb=0;cb<7;cb++){var t=cb/6-0.5;
        var cable=P(br,cy(0.022,0.022,0.46,6),0x7f1d1d,t*2.5,0.62-Math.cos(t*Math.PI)*0.34,z);
        cable.rotation.z=Math.PI/2-t*0.9;
        P(br,cy(0.015,0.015,0.5-Math.abs(t)*0.1,5),0x7f1d1d,t*2.5,0.32,z);}});
    /* rim villages + viewpoint */
    zRumahGadang(c,1.95,-1.75,0.5,0.7,lod,0x7c2d12).position.y=0.72;
    zRumahGadang(c,-2.0,1.8,0.48,-0.6,lod,0x9a3412).position.y=0.68;
    zStatue(c,1.75,1.55,0.48,0xffc531).position.y=0.78;
    K.trees(g,[[-2.6,-2.35,0.85,1],[2.65,-2.3,0.85,1],[-2.65,2.4,0.8,0],[2.6,2.45,0.8,0]],lod);
    return{g:g,h:2.6,r:3.1};};
  /* Lembah Harau: red-grey cliff amphitheatre, waterfalls, paddy floor */
  B.harau=function(lod,seed){var g=G();pad(g,3.05,2.9,0x8fd46a,seed);
    /* paddy floor checker */
    for(var px=0;px<6;px++)for(var pz=0;pz<4;pz++)
      P(g,bx(0.72,0.06,0.62),(px+pz)%2?0x7fcd5e:0xb9e36a,
        -1.85+px*0.74,0.16,0.35+pz*0.64);
    /* 4 sheer buttressed cliff slabs in a U (open south) */
    var cliffs=[[-2.35,-0.9,0.5,3.4],[2.35,-0.9,-0.5,3.4],
      [-0.85,-2.15,0.08,2.6],[0.95,-2.2,-0.08,2.7]];
    cliffs.forEach(function(q,ci){
      var cl=G(g);cl.position.set(q[0],0.12,q[1]);cl.rotation.y=q[2];
      for(var ly=0;ly<6;ly++){
        var slab=P(cl,bx(1.35-ly*0.06,0.52,q[3]-ly*0.1),
          [0xa8684f,0x9a7b63,0xb5795a,0x8d6e5a][(ly+ci)%4],
          (ly%2?0.06:-0.05),0.28+ly*0.5,0);
        slab.rotation.z=(ly%2?1:-1)*0.03;}
      /* buttresses + fractured ribs */
      [-0.45,0,0.45].forEach(function(off){
        var rib=P(cl,bx(0.3,2.9,0.42),0x8a5f4a,off,1.55,q[3]/2-0.15);
        rib.rotation.x=0.08;});
      hill(cl,0.85,0.42,q[3]/2,0x4f9e4a,lod===0?20:12,seed+ci,0,0,0.16).position.y=3.05;});
    /* full-height waterfalls into pools */
    zFalls(g,-1.55,3.15,-1.55,2.95,0.34,lod);
    zFalls(g,0.15,3.3,-1.95,3.1,0.42,lod);
    zFalls(g,1.75,3.15,-1.5,2.95,0.3,lod);
    if(lod<2)zFalls(g,-2.15,2.9,0.35,2.7,0.24,lod);
    /* cliff-foot homestays */
    zRumahGadang(g,-1.15,0.15,0.5,0.25,lod,0x7c2d12);
    zRumahGadang(g,1.25,0.1,0.46,-0.3,lod,0x9a3412);
    zRumahGadang(g,0.05,2.45,0.52,0,lod,0x6e2a10);
    K.trees(g,[[-2.65,2.35,0.85,0],[2.7,2.4,0.85,0],[-2.7,-2.45,0.8,1],[2.75,-2.5,0.8,1]],lod);
    return{g:g,h:3.9,r:3.1};};
  /* Danau Maninjau: crater bowl lake + Kelok 44 switchbacks + keramba */
  B.maninjau=function(lod,seed){var g=G();pad(g,3.05,2.9,0x3f8f46,seed);
    var c=G(g);c.rotation.y=-0.55; /* elongated NW-SE */
    /* complete caldera rim ring */
    for(var rm=0;rm<12;rm++){var a=rm/12*Math.PI*2;
      var rx2=Math.cos(a)*2.55,rz2=Math.sin(a)*1.72;
      if(rm===6)continue; /* west outlet notch */
      hill(c,0.78,0.95+((rm%3)*0.14),0.68,rm%2?0x2f7d4e:0x3f8f46,
        lod===0?20:12,seed+rm,rx2,rz2,0.15).position.y=0.1;}
    var lake=P(c,cy(2.15,2.25,0.16,lod===0?44:26),WATER(0x1177b8),0,0.34,0);
    lake.scale.set(1.18,1,0.72);
    var lake2=P(c,cy(1.95,2.05,0.1,lod===0?40:24),WATER(0x1d9fd1),0,0.44,0);
    lake2.scale.set(1.18,1,0.7);
    /* keramba floating cage grids near shore */
    [[-1.35,0.55],[1.15,-0.6],[0.35,0.85]].forEach(function(q){
      for(var kx=0;kx<3;kx++)for(var kz=0;kz<2;kz++){
        P(c,bx(0.3,0.05,0.3),0x8a6a42,q[0]+kx*0.34,0.52,q[1]+kz*0.34);
        P(c,bx(0.22,0.04,0.22),0x2fb9c9,q[0]+kx*0.34,0.55,q[1]+kz*0.34);}});
    /* Kelok 44: pale switchback ribbon, east inner wall */
    for(var sw=0;sw<13;sw++){var t=sw/12;
      var seg=P(c,bx(1.05-t*0.25,0.07,0.3),0xe8d9b0,
        2.05-t*0.55,1.95-t*1.25,-1.05+t*2.0);
      seg.rotation.y=(sw%2?1:-1)*0.42;
      if(sw%3===0)P(c,bx(0.09,0.2,0.09),0xff5a3c,
        2.45-t*0.55,2.02-t*1.25,-1.05+t*2.0);}
    /* shore terraces + villages */
    for(var tr=0;tr<4;tr++)
      P(c,bx(1.5-tr*0.18,0.08,0.34),tr%2?0x8ccf52:0xa8d86a,
        -1.55,0.42+tr*0.13,1.05+tr*0.16);
    zRumahGadang(c,-1.85,-0.95,0.46,0.8,lod,0x7c2d12).position.y=0.5;
    zRumahGadang(c,0.75,1.25,0.44,-0.4,lod,0x9a3412).position.y=0.48;
    zBoats(c,lod,[[-0.5,-0.45,0.5,0.62],[1.35,0.45,-0.7,0.58]]);
    K.trees(g,[[-2.7,-2.4,0.85,1],[2.75,-2.35,0.85,1],[-2.75,2.45,0.8,0],[2.7,2.5,0.8,0]],lod);
    return{g:g,h:2.5,r:3.1};};
  /* Danau Singkarak: long tectonic ribbon lake, NO crater rim */
  B.singkarak=function(lod,seed){var g=G();pad(g,3.05,2.9,0x5da854,seed);
    var c=G(g);c.rotation.y=-0.62; /* long axis NW-SE */
    var lake=P(c,cy(2.45,2.55,0.15,lod===0?46:26),WATER(0x0f6fb8),0,0.3,0);
    lake.scale.set(1.22,1,0.5);
    var lake2=P(c,cy(2.28,2.36,0.09,lod===0?42:24),WATER(0x1d9fd1),0,0.4,0);
    lake2.scale.set(1.22,1,0.48);
    /* steep forested west wall, gentle terraced east shore */
    for(var wm=0;wm<6;wm++)
      hill(c,0.85,1.05-(wm%2)*0.18,0.72,wm%2?0x2f7d4e:0x3f8f46,
        lod===0?20:12,seed+wm,-2.35+wm*0.95,-1.35,0.15).position.y=0.1;
    for(var tr=0;tr<4;tr++)
      P(c,bx(4.7-tr*0.35,0.09,0.36),tr%2?0x8ccf52:0xb9e36a,
        0,0.36+tr*0.14,1.18+tr*0.3);
    /* shore road + old railway hugging east bank */
    P(c,bx(5.1,0.06,0.34),0xe8d9b0,0,0.52,1.02);
    P(c,bx(5.1,0.05,0.07),0x5a5f66,0,0.56,0.82);
    P(c,bx(5.1,0.05,0.07),0x5a5f66,0,0.56,0.68);
    for(var sl=0;sl<(lod===0?16:9);sl++)
      P(c,bx(0.09,0.04,0.3),0x6e5233,-2.4+sl*0.32,0.54,0.75);
    /* Sumpur-style rumah gadang fishing village */
    zRumahGadang(c,-1.55,1.95,0.5,0.15,lod,0x7c2d12);
    zRumahGadang(c,-0.15,2.05,0.46,-0.1,lod,0x9a3412);
    zRumahGadang(c,1.3,1.95,0.5,0.2,lod,0x6e2a10);
    /* fish drying racks + boats */
    [-1.9,0.65,2.0].forEach(function(x){
      P(c,bx(0.62,0.05,0.4),0xd9c9a8,x,0.62,1.45);
      P(c,cy(0.03,0.03,0.45,6),0x6e5233,x-0.26,0.4,1.45);
      P(c,cy(0.03,0.03,0.45,6),0x6e5233,x+0.26,0.4,1.45);});
    zBoats(c,lod,[[-1.2,0.25,0.4,0.66],[0.9,-0.3,-0.6,0.62],[2.05,0.35,0.9,0.56]]);
    K.trees(g,[[-2.7,-2.45,0.85,1],[2.75,-2.4,0.85,1],[-2.75,2.5,0.8,0],[2.7,2.55,0.8,0]],lod);
    return{g:g,h:2.2,r:3.1};};
  /* Mentawai island: low rainforest, reef halo, surf arcs west */
  function zMentawai(lod,seed,kind){
    var g=G();pad(g,3.0,2.85,WATER(0x1493b8),seed);
    var reef=P(g,cy(2.35,2.45,0.1,lod===0?40:24),0x6fd3e0,0,0.18,0);
    reef.scale.set(1.05,1,0.88);
    var sand=P(g,cy(1.95,2.05,0.14,lod===0?36:22),0xf6dc9f,0,0.26,0);
    sand.scale.set(1.02,1,0.84);
    /* low dark-green rainforest mass, irregular */
    hill(g,1.85,0.95,1.45,0x1f6b3a,lod===0?30:17,seed+1,-0.15,-0.1,0.2).position.y=0.28;
    hill(g,1.25,0.72,1.0,0x2f7d4e,lod===0?24:14,seed+2,0.75,0.45,0.2).position.y=0.3;
    hill(g,1.0,0.58,0.85,0x256b3f,lod===0?22:13,seed+3,-1.0,0.65,0.2).position.y=0.3;
    /* winding river cut (Siberut) */
    if(kind==="siberut"){
      var rv=P(g,bx(0.3,0.06,2.6),WATER(0x2fb9c9),0.45,0.72,0.15);
      rv.rotation.y=0.45;
      var rv2=P(g,bx(0.24,0.06,1.7),WATER(0x2fb9c9),-0.35,0.8,-0.55);
      rv2.rotation.y=-0.6;}
    /* mangrove fringe east coast */
    for(var mg=0;mg<(lod===0?10:6);mg++){
      var ma=-0.9+mg*0.2;
      P(g,co(0.24,0.55,7),mg%2?0x2f7d4e:0x3a9e57,
        1.78+Math.sin(ma)*0.25,0.55,Math.sin(ma*1.6)*1.25);}
    /* white surf-break arcs on western Indian-Ocean side */
    for(var sf=0;sf<3;sf++){
      var arc=P(g,tor(2.15+sf*0.28,0.055,6,lod===0?30:18,1.7),0xffffff,-0.15,0.3+sf*0.03,0);
      arc.rotation.x=Math.PI/2;arc.rotation.z=2.25;arc.scale.set(1,0.88,1);}
    if(kind==="siberut"){
      zUma(g,-0.55,0.95,0.72,0.35,lod).position.y=0.62;
      zUma(g,0.85,-0.85,0.58,-0.5,lod).position.y=0.66;
      var canoe=P(g,cy(0.09,0.06,1.15,8),0x8a5a34,-2.15,0.34,1.15);
      canoe.rotation.z=Math.PI/2;canoe.rotation.y=0.6;}
    else{
      /* surf-camp roofs */
      K.house(g,-0.7,0.95,0.85,0.7,0.55,0xfff3e0,0x8a6a35,0.4,lod).position.y=0.72;
      K.house(g,0.75,-0.75,0.75,0.62,0.5,0xffe0b2,0x6e5233,-0.35,lod).position.y=0.76;
      if(kind==="sipora")K.house(g,0.15,1.35,0.7,0.58,0.48,0xffffff,0xb5532f,0.1,lod).position.y=0.62;
      zBoats(g,lod,[[-2.25,0.9,0.7,0.6]]);}
    zPalms(g,lod,[[-1.95,-1.35,0.66],[2.0,1.45,0.66],[-2.05,1.9,0.58]]);
    K.trees(g,[[-1.35,-1.15,0.85,0],[1.45,-1.25,0.8,0],[0.25,1.95,0.78,0]],lod);
    return{g:g,h:2.1,r:3.05};}
  B.siberut=function(lod,seed){return zMentawai(lod,seed,"siberut");};
  B.sipora=function(lod,seed){return zMentawai(lod,seed+11,"sipora");};
  B.pagaiutara=function(lod,seed){return zMentawai(lod,seed+23,"pagai");};
  B.pagaiselatan=function(lod,seed){return zMentawai(lod,seed+37,"pagai");};
  /* Marapi (active, bare summit) + Singgalang (forested) framing Bukittinggi */
  B.marapisinggalang=function(lod,seed){var g=G();pad(g,3.05,2.9,0x5da854,seed);
    /* Singgalang west: fully forested cone */
    var sg=P(g,co(1.65,2.7,lod===0?34:19),0x2f7d4e,-1.35,1.45,-0.35);
    var sg2=P(g,co(1.15,1.9,lod===0?28:16),0x3f8f46,-1.35,1.95,-0.35);
    /* Marapi east: taller, bare grey summit, crater, thin smoke */
    var mr=P(g,co(1.8,3.3,lod===0?36:20),0x4f8f46,1.3,1.75,0.25);
    var mr2=P(g,co(1.05,1.85,lod===0?30:17),0x8d8378,1.3,2.85,0.25);
    P(g,cy(0.42,0.55,0.28,lod===0?22:13),0x6e6259,1.3,3.72,0.25);
    P(g,cy(0.3,0.36,0.12,18),0x4a423c,1.3,3.88,0.25);
    zSmoke(g,1.3,4.15,0.25,0.85,lod);
    /* gullies + saddle farm patchwork */
    zConeGullies(g,1.3,0.25,1.55,0.55,7,0x7a6a58);
    zConeGullies(g,-1.35,-0.35,1.4,0.5,6,0x256b3f);
    var patchC=[0x8ccf52,0xa8d86a,0xe6d98a,0x7fbf5a];
    for(var pa=0;pa<8;pa++)
      P(g,bx(0.72,0.06,0.55),patchC[pa%4],-1.75+(pa%4)*1.05,0.18,1.75+Math.floor(pa/4)*0.68);
    zRumahGadang(g,-0.15,2.35,0.5,0.1,lod,0x7c2d12);
    K.trees(g,[[-2.65,-2.3,0.85,1],[2.7,-2.25,0.85,1],[-2.7,1.15,0.8,1],[2.75,1.6,0.8,0]],lod);
    return{g:g,h:4.9,r:3.1};};
  /* Istana Pagaruyung: grand multi-tier gonjong palace + rangkiang barns */
  B.pagaruyung=function(lod,seed){var g=G();pad(g,3.0,2.85,0x8fd46a,seed);
    P(g,bx(5.0,0.07,3.4),0xe9e4d8,0,0.15,0.55);
    var b=G(g);b.position.set(-0.3,0.14,-0.55);
    for(var lx=-3;lx<=3;lx++)for(var lz=-1;lz<=1;lz+=2)
      P(b,cy(0.055,0.07,0.85,8),0x5b4630,lx*0.52,0.42,lz*0.48);
    P(b,bx(3.9,0.13,1.35),0x6e5233,0,0.9,0);
    P(b,bx(3.65,0.85,1.15),0x7c2d12,0,1.38,0);
    P(b,bx(2.7,0.62,0.95),0x9a3412,0,2.05,-0.08);
    var pc=[0xc2272f,0xffc531,0x1d1712,0xffffff];
    for(var pi=0;pi<9;pi++){var dia=P(b,bx(0.2,0.2,0.03),pc[pi%4],
      -1.6+pi*0.4,1.5,0.6);dia.rotation.z=Math.PI/4;
      P(b,bx(0.06,0.36,0.03),pc[(pi+1)%4],-1.6+pi*0.4,1.18,0.6);}
    for(var pi2=0;pi2<7;pi2++){var dia2=P(b,bx(0.16,0.16,0.03),pc[(pi2+2)%4],
      -1.2+pi2*0.4,2.12,0.42);dia2.rotation.z=Math.PI/4;}
    P(b,bx(0.42,0.66,0.05),0x2a1a12,0,1.28,0.61);
    /* three stacked gonjong roof tiers, horns multiplying upward */
    zGonjong(b,0,1.98,0,4.35,1.8,0.85,0x241a12,lod,3);
    zGonjong(b,0,2.62,-0.08,3.25,1.45,0.75,0x2b1d13,lod,3);
    zGonjong(b,0,3.2,-0.12,2.15,1.1,0.65,0x241a12,lod,3);
    for(var st=0;st<5;st++)P(b,bx(0.6,0.06,0.12),0x8a6a42,0,0.16+st*0.17,1.05-st*0.12);
    /* rangkiang rice barns flanking courtyard */
    [[-2.35,1.55],[1.95,1.55]].forEach(function(q,i){
      var rb=G(g);rb.position.set(q[0],0.14,q[1]);rb.rotation.y=i? -0.35:0.35;
      for(var a=-1;a<=1;a+=2)for(var bb=-1;bb<=1;bb+=2)
        P(rb,cy(0.04,0.05,0.7,7),0x5b4630,a*0.32,0.35,bb*0.28);
      P(rb,bx(0.85,0.62,0.72),0x9a3412,0,1.0,0);
      zGonjong(rb,0,1.48,0,1.25,0.95,0.5,0x241a12,lod,3);});
    zStatue(g,-1.25,2.35,0.5,0xc2272f).position.y=0.18;
    zStatue(g,0.85,2.35,0.5,0xffc531).position.y=0.18;
    K.trees(g,[[-2.65,-2.25,0.85,0],[2.7,-2.2,0.85,0],[2.75,0.4,0.8,1]],lod);
    return{g:g,h:4.4,r:3.05};};


  /* ===== Palembang / South Sumatra, research 2026-12-24 =====
     Brown Musi (never blue), Ampera twin red lattice towers N-S deck,
     Kemaro 9-tier pagoda in the river, Jakabaring two blue sail roofs,
     Dempo green stratocone + turquoise crater lake, Pagar Alam east foot. */
  function zKetek(g,x,z,ry,s,lod){var b=G(g);b.position.set(x,0.16,z);b.rotation.y=ry||0;b.scale.setScalar(s||1);
    var hull=P(b,cy(0.11,0.07,0.95,lod===0?10:6),0x7a4a26,0,0.07,0,0,0,Math.PI/2);hull.scale.z=0.62;
    P(b,co(0.11,0.26,8),0x8a5a34,0.58,0.1,0,0,0,-Math.PI/2);
    P(b,co(0.11,0.26,8),0x8a5a34,-0.58,0.1,0,0,0,Math.PI/2);
    P(b,bx(0.42,0.05,0.3),0xc94f2e,0,0.24,0);
    if(lod<2){[-0.16,0.16].forEach(function(q){P(b,cy(0.015,0.015,0.2,5),0x5b3a1e,q,0.14,0.12);
      P(b,cy(0.015,0.015,0.2,5),0x5b3a1e,q,0.14,-0.12);});
      P(b,bx(0.3,0.04,0.2),0xf2e3b4,0.05,0.15,0);}
    return b;}
  function zStilt(g,x,z,s,ry,roofC,lod){var b=G(g);b.position.set(x,0,z);b.rotation.y=ry||0;b.scale.setScalar(s||1);
    [-0.28,0.28].forEach(function(px){[-0.22,0.22].forEach(function(pz){
      P(b,cy(0.03,0.035,0.55,5),0x6b4423,px,0.27,pz);});});
    P(b,bx(0.78,0.42,0.6),0xf3e5cf,0,0.76,0);
    var r=P(b,new THREE.ConeGeometry(0.62,0.42,4),roofC||0x9a4a26,0,1.18,0,Math.PI/4);r.scale.z=0.82;
    if(lod===0){P(b,bx(0.16,0.24,0.02),0x5b3a1e,0,0.72,0.31);
      P(b,bx(0.14,0.14,0.02),0x9fd9f2,0.24,0.82,0.31);}
    return b;}
  /* Ampera Bridge: TWO red lattice towers + machine-house caps, red deck
     running north-south across the brown Musi, grey piers, long ramps */
  B.ampera=function(lod,seed){var g=G();pad(g,3.05,2.95,WATER(0x8a6238),seed);
    /* tan banks north (Ilir) and south (Ulu), city edge blocks */
    P(g,bx(6.0,0.16,0.85),0xc9b18c,0,0.14,-2.55);
    P(g,bx(6.0,0.16,0.85),0xc9b18c,0,0.14,2.55);
    var bankC=[0xfff3e0,0xffe0b2,0xf3e5cf,0xf6cfa5];
    for(var bi=0;bi<(lod===2?6:12);bi++){var side=bi%2?1:-1;
      var bx3=-2.7+(bi>>1)*1.05+(bi%3)*0.14;
      if(Math.abs(bx3)<0.85)continue;
      P(g,bx(0.55,0.4+(bi%4)*0.14,0.45),bankC[bi%4],bx3,0.42,side*2.62);
      var rf=P(g,new THREE.ConeGeometry(0.42,0.26,4),bi%3?0x9a4a26:0x0e7c8c,bx3,0.78+(bi%4)*0.14,side*2.62,Math.PI/4);
      rf.scale.z=0.8;}
    /* flow stripes on the brown water, pointing east (downstream) */
    for(var fs=0;fs<(lod===2?4:9);fs++){
      var fx=-2.6+fs*0.65,fz=(fs%3-1)*1.15;
      if(Math.abs(fx)<0.6)continue;
      var st=P(g,bx(0.42,0.03,0.09),0x6e4e2a,fx,0.16,fz);st.rotation.y=0.12;}
    /* deck: red girder + dark roadway + white dashes + rails, along z */
    P(g,bx(0.92,0.22,5.9),0xb5341f,0,1.02,0);
    P(g,bx(0.8,0.07,5.9),0x3c4043,0,1.16,0);
    for(var ds=0;ds<(lod===2?6:13);ds++)
      P(g,bx(0.07,0.03,0.26),0xffffff,0,1.21,-2.7+ds*0.45);
    [-0.44,0.44].forEach(function(rx){
      P(g,bx(0.05,0.06,5.9),0xd94f30,rx,1.42,0);
      var np=lod===2?7:15;
      for(var rp=0;rp<np;rp++)P(g,bx(0.04,0.24,0.04),0xb5341f,rx,1.3,-2.8+rp*(5.6/(np-1)));});
    /* approach ramps sloping to both banks */
    [-1,1].forEach(function(sd){
      var ramp=P(g,bx(0.92,0.18,1.15),0xb5341f,0,0.72,sd*3.05);
      ramp.rotation.x=sd*0.42;
      P(g,bx(0.7,0.55,0.5),0x9aa0a3,0,0.42,sd*2.95);});
    /* twin lattice towers straddling the deck */
    [-1.08,1.08].forEach(function(tz){
      P(g,bx(1.5,0.5,0.72),0x9aa0a3,0,0.32,tz); /* grey pier in water */
      [-0.58,0.58].forEach(function(lx){
        P(g,bx(0.17,3.15,0.17),0xb5341f,lx,2.42,tz-0.24);
        P(g,bx(0.17,3.15,0.17),0xb5341f,lx,2.42,tz+0.24);
        var nb=lod===2?3:6;
        for(var lv=0;lv<nb;lv++){var ly=1.15+lv*(2.55/(nb-1));
          P(g,bx(0.09,0.09,0.62),0xc23c22,lx,ly,tz);
          if(lv<nb-1){var dg=P(g,bx(0.07,0.78,0.07),0xd94f30,lx,ly+0.26,tz);
            dg.rotation.x=(lv%2?1:-1)*0.62;}}});
      /* cross beams over the roadway + X bracing between legs */
      [1.75,2.6,3.45].forEach(function(cy2){
        P(g,bx(1.32,0.14,0.14),0xb5341f,0,cy2,tz-0.24);
        P(g,bx(1.32,0.14,0.14),0xb5341f,0,cy2,tz+0.24);});
      if(lod<2){[-0.24,0.24].forEach(function(zo){
        var x1=P(g,bx(0.07,1.55,0.07),0xd94f30,0,2.18,tz+zo);x1.rotation.z=0.72;
        var x2=P(g,bx(0.07,1.55,0.07),0xd94f30,0,2.18,tz+zo);x2.rotation.z=-0.72;});}
      /* machine-house cap, slightly wider than shaft, teal band */
      P(g,bx(1.55,0.16,0.85),0x1f6e6a,0,4.06,tz);
      P(g,bx(1.45,0.42,0.78),0xa52a12,0,4.34,tz);
      P(g,bx(1.58,0.12,0.9),0x8c2110,0,4.6,tz);});
    /* tiny cars + lamp posts on deck */
    var carC=[0xffc531,0x2f7fe0,0xffffff,0xff5a3c,0x2fbf71];
    for(var ci=0;ci<(lod===2?3:7);ci++){
      P(g,bx(0.3,0.14,0.52),carC[ci%5],ci%2?0.2:-0.2,1.28,-2.4+ci*0.78);
      P(g,bx(0.26,0.12,0.3),0x33565f,ci%2?0.2:-0.2,1.4,-2.4+ci*0.78);}
    if(lod<2)for(var lp=0;lp<6;lp++){var lg=G(g);lg.position.y=1.18;
      K.lamp(lg,lp%2?0.5:-0.5,-2.5+lp*1.0,0.55);}
    /* LRT viaduct strip parallel east, lower than the towers */
    P(g,bx(0.42,0.14,5.9),0xb9bdc2,1.55,0.92,0);
    for(var vp=0;vp<6;vp++)P(g,cy(0.09,0.11,0.9,7),0x9aa0a3,1.55,0.45,-2.5+vp*1.0);
    P(g,bx(0.36,0.3,1.7),0x12b5a5,1.55,1.16,-0.7);
    P(g,bx(0.38,0.1,1.72),0xffffff,1.55,1.34,-0.7);
    /* ketek under the bridge + stilt houses on the south bank */
    zKetek(g,-1.5,0.35,0.25,1.0,lod);
    zKetek(g,2.35,-1.15,-0.2,0.85,lod);
    zStilt(g,-2.35,2.35,0.85,0.2,0x9a4a26,lod);
    zStilt(g,2.5,2.3,0.75,-0.25,0x0e7c8c,lod);
    return{g:g,h:4.75,r:3.1};};
  /* Pulau Kemaro: elongated island in the Musi, 9-tier octagonal red
     pagoda (count the tiers), Hok Tjing Rio temple beside it, jetty */
  B.kemaro=function(lod,seed){var g=G();pad(g,3.05,2.95,WATER(0x8a6238),seed);
    var isl=P(g,ext(shp(blob(30,2.85,1.85,0.1,seed+5)),0.34,0.06,2),0x4e9a3d,0,0.1,0);
    P(g,ext(shp(blob(30,3.0,2.0,0.1,seed+5)),0.14,0.05,2),0xd9c28a,0,0.06,0);
    /* pagoda: exactly 9 shrinking octagonal tiers, upturned eaves */
    var pg=G(g);pg.position.set(-0.75,0.42,-0.15);
    P(pg,cy(1.0,1.12,0.22,8),0xe8dcc4,0,0.11,0);
    var py=0.22;
    for(var t=0;t<9;t++){var rr=0.82-t*0.062,th=0.3;
      P(pg,cy(rr,rr*1.04,th,8),t%2?0xc1272d:0xd0342c,0,py+th/2,0);
      if(lod<2)for(var wn=0;wn<8;wn++){var wa=wn/8*Math.PI*2+Math.PI/8;
        var win=P(pg,bx(0.13,0.18,0.03),0x5b1a12,
          Math.sin(wa)*(rr*0.96),py+th/2,Math.cos(wa)*(rr*0.96));
        win.rotation.y=wa;}
      var roof=P(pg,new THREE.ConeGeometry(rr*1.42,0.3,8),t%2?0x1e7a4f:0xe3a81c,0,py+th+0.13,0);
      roof.rotation.y=Math.PI/8;
      if(lod===0)for(var ec=0;ec<8;ec++){var ea=ec/8*Math.PI*2;
        var tip=P(pg,co(0.055,0.2,5),0xe3a81c,
          Math.sin(ea)*rr*1.34,py+th+0.1,Math.cos(ea)*rr*1.34);
        tip.rotation.z=Math.sin(ea)*0.7;tip.rotation.x=-Math.cos(ea)*0.7;}
      py+=th+0.13;}
    P(pg,cy(0.05,0.09,0.42,8),0xe3a81c,0,py+0.18,0);
    P(pg,sp(0.11,10,8),GOLD,0,py+0.46,0);
    /* temple hall east of pagoda: curved Chinese roof, red pillars */
    var tp=G(g);tp.position.set(1.45,0.42,0.25);tp.rotation.y=-0.18;
    P(tp,bx(1.9,0.16,1.35),0xe8dcc4,0,0.08,0);
    P(tp,bx(1.6,0.62,1.05),0xf7ead2,0,0.47,0);
    for(var pl=0;pl<5;pl++)P(tp,cy(0.05,0.05,0.66,7),0xc1272d,-0.72+pl*0.36,0.49,0.56);
    P(tp,bx(0.5,0.44,0.04),0x7a1a12,0,0.4,0.55);
    var tr1=P(tp,new THREE.ConeGeometry(1.35,0.55,4),0x1e7a4f,0,1.05,0,Math.PI/4);
    tr1.scale.set(1.25,1,0.85);
    var tr2=P(tp,new THREE.ConeGeometry(0.8,0.42,4),0x14663f,0,1.42,0,Math.PI/4);
    tr2.scale.set(1.25,1,0.85);
    P(tp,bx(1.15,0.1,0.16),0xe3a81c,0,1.62,0);
    [-0.62,0.62].forEach(function(qx){
      var orn=P(tp,co(0.09,0.34,6),0xe3a81c,qx,1.72,0);orn.rotation.z=qx>0?-0.5:0.5;});
    /* courtyard lanterns + love tree with red ribbons */
    if(lod<2)for(var ln=0;ln<6;ln++){
      P(g,cy(0.02,0.02,0.5,5),0x5b3a1e,0.35+ln*0.42,0.67,1.28);
      P(g,sp(0.1,9,7),0xd0342c,0.35+ln*0.42,0.98,1.28);}
    var lt=G(g);lt.position.set(0.35,0.42,-1.15);
    P(lt,cy(0.09,0.14,0.85,7),0x6b4423,0,0.42,0);
    P(lt,ic(0.62,1),0x2f8f4e,0,1.25,0);
    P(lt,ic(0.42,1),0x3a9e57,0.4,1.05,0.15);
    if(lod<2)for(var rb=0;rb<10;rb++){var ra=rb/10*Math.PI*2;
      P(lt,bx(0.05,0.2,0.02),0xd0342c,Math.sin(ra)*0.55,0.95,Math.cos(ra)*0.55);}
    /* jetty south + ketek boats (boat access only, no road bridge) */
    P(g,bx(0.5,0.08,1.1),0x8a5a34,-0.4,0.3,2.25);
    for(var jp=0;jp<4;jp++)P(g,cy(0.035,0.035,0.34,5),0x6b4423,
      -0.58+(jp%2)*0.36,0.15,1.9+Math.floor(jp/2)*0.7);
    zKetek(g,-1.15,2.55,0.5,0.95,lod);
    zKetek(g,0.55,2.6,-0.35,0.85,lod);
    zKetek(g,-2.55,-2.2,0.9,0.8,lod);
    /* dense trees around island edge */
    var tl=[];for(var ti=0;ti<(lod===2?8:16);ti++){var ta=ti/16*Math.PI*2;
      tl.push([Math.cos(ta)*2.45,Math.sin(ta)*1.45,0.75+(ti%3)*0.14,ti%5?0:1,0.42]);}
    K.trees(g,tl,lod);
    return{g:g,h:4.6,r:3.1};};
  /* Jakabaring: Gelora Sriwijaya open bowl, red track, TWO blue sail
     roofs west+east, songket wall band, rowing lake strip beside it */
  B.jakabaring=function(lod,seed){var g=G();pad(g,3.05,2.95,0x9fd48a,seed);
    P(g,bx(5.6,0.08,5.2),0xe9e4d8,-0.35,0.14,0); /* pale plaza apron */
    var st=G(g);st.position.set(-0.75,0.16,-0.25);
    /* outer wall + maroon/gold songket diamond band */
    var wall=P(st,cy(1,1.04,0.85,lod===0?44:28),0xf3e5cf,0,0.42,0);
    wall.scale.set(1.95,1,2.45);
    var band=P(st,cy(1.01,1.01,0.3,lod===0?44:28,true),0x7a1f2b,0,0.55,0);
    band.scale.set(1.97,1,2.47);
    if(lod<2){var nd=lod===0?36:20;
      for(var di=0;di<nd;di++){var da=di/nd*Math.PI*2;
        var dm=P(st,bx(0.13,0.13,0.04),0xe3a81c,
          Math.cos(da)*1.99,0.55,Math.sin(da)*2.49);
        dm.rotation.y=-da+Math.PI/2;dm.rotation.z=Math.PI/4;}}
    /* seating tiers + red track + green pitch, axis north-south */
    [0xd94f30,0x2f7fe0,0xffc531].forEach(function(sc,si){
      var ring=P(st,tor(0.92-si*0.1,0.09,6,lod===0?44:28),sc,0,0.92-si*0.13,0);
      ring.rotation.x=Math.PI/2;ring.scale.set(1.9,2.4,1);});
    var track=P(st,cy(1,1,0.08,lod===0?44:28),0xb4442f,0,0.52,0);
    track.scale.set(1.42,1,1.92);
    var pitch=P(st,cy(1,1,0.09,lod===0?40:24),0x3e9b4f,0,0.55,0);
    pitch.scale.set(1.02,1,1.5);
    P(st,bx(1.7,0.03,0.06),0xffffff,0,0.61,0);
    var circ=P(st,tor(0.34,0.025,5,24),0xffffff,0,0.61,0);
    circ.rotation.x=Math.PI/2;
    [-1.28,1.28].forEach(function(gz){
      P(st,bx(0.72,0.03,0.05),0xffffff,0,0.61,gz);
      P(st,bx(0.05,0.03,0.4),0xffffff,-0.36,0.61,gz+(gz>0?-0.2:0.2));
      P(st,bx(0.05,0.03,0.4),0xffffff,0.36,0.61,gz+(gz>0?-0.2:0.2));});
    /* two blue sail roofs over west and east stands only */
    [-1,1].forEach(function(sd){
      var sail=P(st,new THREE.CylinderGeometry(1.25,1.25,3.7,lod===0?22:14,1,true,
        sd>0?Math.PI*0.62:Math.PI*1.38,Math.PI*0.76),
        WATER(0x1d6fb8),sd*1.62,0.55,0);
      sail.rotation.x=Math.PI/2;sail.rotation.z=0;
      sail.material=cm(0x1d6fb8,0.55);
      if(lod<2)for(var rib=0;rib<5;rib++){
        var arch=P(st,tor(1.27,0.035,5,20,Math.PI*0.8),0xe8f2f8,
          sd*1.62,0.55,-1.7+rib*0.85);
        arch.rotation.z=sd>0?-0.35:Math.PI+0.35;}
      P(st,bx(0.12,0.85,3.9),0x9aa0a3,sd*2.02,0.42,0);});
    /* score screen + fire cauldron at south end */
    P(st,bx(0.12,0.9,0.12),0x5a5f66,-0.55,0.9,2.5);
    P(st,bx(0.12,0.9,0.12),0x5a5f66,0.55,0.9,2.5);
    P(st,bx(1.5,0.85,0.1),0x123a5c,0,1.55,2.5);
    P(st,bx(1.3,0.65,0.04),0x2fbf71,0,1.55,2.44);
    P(st,cy(0.07,0.12,1.15,8),0x8d9499,1.35,0.58,2.35);
    P(st,cy(0.3,0.16,0.24,12),0xe3a81c,1.35,1.28,2.35);
    P(st,co(0.16,0.4,9),0xff8a3c,1.35,1.58,2.35);
    /* rowing lake strip east of stadium, lane buoys */
    var lake=P(g,bx(0.95,0.1,4.9),WATER(0x1d9fd1),2.35,0.2,-0.25);
    P(g,bx(1.1,0.06,5.05),0xd9c28a,2.35,0.14,-0.25);
    for(var ln2=0;ln2<3;ln2++)P(g,bx(0.035,0.03,4.7),0xffffff,2.12+ln2*0.23,0.27,-0.25);
    if(lod<2)for(var by=0;by<12;by++)
      P(g,sp(0.05,7,5),by%2?0xff5a3c:0xffc531,2.0+(by%4)*0.23,0.29,-2.35+by*0.38);
    zKetek(g,2.35,1.55,Math.PI/2,0.62,lod).position.y=0.1;
    /* aquatic hall + sports hall blocks, palms, fountain plaza */
    var aq=G(g);aq.position.set(-2.35,0.16,2.15);aq.rotation.y=0.25;
    P(aq,bx(1.25,0.5,0.9),0xe8f2f8,0,0.25,0);
    var aqr=P(aq,new THREE.CylinderGeometry(0.62,0.62,1.3,14,1,false,0,Math.PI),
      cm(0x2f9fd1,0.5),0,0.5,0);aqr.rotation.z=Math.PI/2;aqr.rotation.y=Math.PI/2;
    P(g,bx(1.05,0.42,0.8),0xf3e5cf,1.15,0.37,2.35);
    var shr=P(g,new THREE.ConeGeometry(0.78,0.4,4),0x0e7c8c,1.15,0.78,2.35,Math.PI/4);
    shr.scale.z=0.8;
    var fount=P(g,cy(0.55,0.62,0.16,22),0xbfe3f2,-0.75,0.24,2.75);
    P(g,cy(0.06,0.09,0.5,8),0x9aa0a3,-0.75,0.5,2.75);
    P(g,sp(0.2,10,8),WATER(0x6fd3e0),-0.75,0.82,2.75);
    [[-2.7,-2.5],[1.5,-2.6],[-2.75,0.6],[1.55,1.2]].forEach(function(q,i){
      K.palm(g,q[0],q[1],0.62,lod,i%2?0.3:-0.2).position.y=0.16;});
    return{g:g,h:2.35,r:3.1};};
  /* Gunung Dempo + Pagar Alam: steep green stratocone, turquoise crater
     lake offset NW, tea terraces east flank, town at the EAST foot */
  B.dempo=function(lod,seed){var g=G();pad(g,3.05,2.95,0x7cc96a,seed);
    var coneGeo=new THREE.CylinderGeometry(0.62,2.55,4.35,lod===0?40:24,lod===0?7:4);
    var pos=coneGeo.attributes.position,r=rng(seed+31);
    for(var vi=0;vi<pos.count;vi++){var vx=pos.getX(vi),vy=pos.getY(vi),vz=pos.getZ(vi);
      var va=Math.atan2(vz,vx),vk=1+Math.sin(va*5+vy*1.4)*0.05+(r()-0.5)*0.045;
      if(vy>-2.1)pos.setXYZ(vi,vx*vk,vy,vz*vk);}
    coneGeo.computeVertexNormals();
    var cone=P(g,coneGeo,0x2f6b33,-0.55,2.32,-0.15);
    /* darker montane forest band above the tea */
    var band=P(g,new THREE.CylinderGeometry(0.66,1.45,1.9,lod===0?36:20,3,true),
      0x24522a,-0.55,3.62,-0.15);
    /* tea-garden contour hedges wrapping east / south-east flank */
    for(var tr=0;tr<(lod===2?4:7);tr++){var ty=0.55+tr*0.34,
        trad=2.42-tr*0.27;
      var hedge=P(g,tor(trad,0.11,6,lod===0?40:22,Math.PI*1.15),
        tr%2?0x7fbf57:0x5da244,-0.55,ty,-0.15);
      hedge.rotation.x=Math.PI/2;hedge.rotation.z=-0.55;}
    /* crater rim + turquoise lake offset to the NW of the summit */
    var rim=P(g,tor(0.62,0.17,8,lod===0?30:18),0x7a6a5c,-0.55,4.52,-0.15);
    rim.rotation.x=Math.PI/2;rim.scale.set(1.15,0.9,1);
    var clake=P(g,cy(0.42,0.42,0.09,24),WATER(0x35b5a5),-0.78,4.56,-0.38);
    clake.scale.set(1.15,1,0.85);
    P(g,ic(0.3,1),0x8d7a68,-0.18,4.58,0.12);
    /* small steam puff, kept clear of the lake */
    P(g,sp(0.3,12,9),0xffffff,0.05,4.95,0.28);
    P(g,sp(0.22,10,8),0xf2f8fb,0.38,5.12,0.4);
    /* switchback trail from town up through the tea */
    if(lod<2)for(var sw=0;sw<8;sw++){var sang=-0.5+sw*0.34,
        srad=2.35-sw*0.2;
      var seg=P(g,bx(0.5,0.05,0.13),0xe8d9b0,
        -0.55+Math.cos(sang)*srad,0.62+sw*0.34,-0.15+Math.sin(sang)*srad);
      seg.rotation.y=-sang+0.5;}
    /* Pagar Alam town at the east foot: main street + pitched roofs */
    P(g,bx(0.34,0.06,3.4),0x8a7f72,2.55,0.18,0.1);
    var townC=[0xfff3e0,0xffe0b2,0xf3e5cf,0xe8f2f8];
    for(var hi=0;hi<(lod===2?6:12);hi++){var hz=-1.55+hi*0.3,
        hx=hi%2?2.22:2.88;
      if(hi===5)continue;
      K.house(g,hx,hz,0.42,0.36,0.3,townC[hi%4],hi%3?0x9a4a26:0x0e7c8c,
        hi%2?Math.PI/2:-Math.PI/2,lod).position.y=0.16;}
    /* market green + megalith stones */
    P(g,bx(0.85,0.07,0.85),0x8fd46a,2.55,0.17,-0.05);
    [[2.3,-0.3],[2.8,0.18],[2.45,0.32]].forEach(function(q,i){
      var mg=P(g,bx(0.2,0.42+i*0.1,0.16),0x8d8378,q[0],0.38,q[1]);
      mg.rotation.z=(i-1)*0.14;});
    /* coffee / vegetable rows on the plateau south */
    for(var cr=0;cr<(lod===2?3:6);cr++)
      P(g,bx(1.7-cr*0.14,0.09,0.2),cr%2?0x5da244:0xa8d86a,
        0.9,0.2,2.05+cr*0.24);
    K.trees(g,[[-2.7,1.9,0.85,1],[-2.55,-2.2,0.9,1],[1.7,-2.45,0.8,0],
      [2.75,-2.2,0.75,0],[-1.2,2.6,0.8,0]],lod);
    return{g:g,h:5.35,r:3.1};};
  /* Benteng Kuto Besak: stone fort walls + bastions on the Musi bank */
  B.kutobesak=function(lod,seed){var g=G();pad(g,3.0,2.85,0x9fd48a,seed);
    P(g,bx(6.0,0.14,1.15),WATER(0x8a6238),0,0.13,2.35);
    P(g,bx(6.0,0.12,0.4),0xc9b18c,0,0.15,1.72);
    var ft=G(g);ft.position.set(0,0.14,-0.45);
    P(ft,bx(4.3,0.12,3.1),0xe9e4d8,0,0.06,0);
    var wallC=0xb8a888;
    [[0,-1.5,4.3,0.34],[0,1.5,4.3,0.34],[-2.05,0,0.34,2.7],[2.05,0,0.34,2.7]]
      .forEach(function(w){P(ft,bx(w[2],1.05,w[3]),wallC,w[0],0.58,w[1]);
        P(ft,bx(w[2]+0.08,0.14,w[3]+0.08),0x9a8a6c,w[0],1.16,w[1]);});
    /* crenellations */
    if(lod<2){for(var cn2=0;cn2<14;cn2++){
        P(ft,bx(0.2,0.22,0.36),wallC,-1.95+cn2*0.3,1.34,-1.5);
        if(cn2!==6&&cn2!==7)P(ft,bx(0.2,0.22,0.36),wallC,-1.95+cn2*0.3,1.34,1.5);}
      for(var cn3=0;cn3<9;cn3++){
        P(ft,bx(0.36,0.22,0.2),wallC,-2.05,1.34,-1.2+cn3*0.3);
        P(ft,bx(0.36,0.22,0.2),wallC,2.05,1.34,-1.2+cn3*0.3);}}
    /* corner bastions */
    [[-2.05,-1.5],[2.05,-1.5],[-2.05,1.5],[2.05,1.5]].forEach(function(q){
      P(ft,cy(0.42,0.5,1.3,12),0xa89878,q[0],0.65,q[1]);
      P(ft,cy(0.5,0.5,0.14,12),0x8a7a5c,q[0],1.36,q[1]);});
    /* river gate south + inner hall + courtyard trees */
    P(ft,bx(0.85,0.95,0.4),0x5b4630,0,0.55,1.5);
    var garch=P(ft,cy(0.42,0.42,0.42,14),0x3a2a1a,0,1.02,1.5);
    garch.rotation.x=Math.PI/2;
    K.house(ft,0,-0.55,1.7,1.1,0.75,0xfff3e0,0x7c2d12,0,lod).position.y=0.12;
    K.trees(ft,[[-1.45,0.75,0.8,0],[1.45,0.75,0.8,0],[-1.5,-1.0,0.7,0],[1.5,-1.0,0.7,0]],lod);
    K.flag(g,2.45,-1.9,1.7,0xff3b30);
    zKetek(g,-1.6,2.45,0.15,1.0,lod);
    zStilt(g,2.45,1.85,0.7,-0.3,0x9a4a26,lod);
    return{g:g,h:2.0,r:3.05};};
  /* Masjid Agung Palembang: tiered-roof great mosque + tall minaret */
  B.masjidagungpalembang=function(lod,seed){var g=G();pad(g,3.0,2.85,0xd9e8c8,seed);
    P(g,bx(5.2,0.1,4.4),0xe9e4d8,0,0.15,0.2);
    var ms=G(g);ms.position.set(-0.55,0.18,-0.5);
    P(ms,bx(3.1,0.22,2.6),0xd9c9a8,0,0.11,0);
    P(ms,bx(2.7,1.05,2.2),0xfff7ea,0,0.74,0);
    if(lod<2)for(var wn2=0;wn2<5;wn2++){
      P(ms,bx(0.3,0.62,0.04),0x33565f,-1.05+wn2*0.52,0.78,1.11);
      var wa2=P(ms,cy(0.15,0.15,0.04,10),0x33565f,-1.05+wn2*0.52,1.09,1.11);
      wa2.rotation.x=Math.PI/2;}
    P(ms,bx(0.55,0.85,0.05),0x5b3a1e,0,0.64,1.12);
    /* three stacked pyramidal roof tiers, dark green-grey */
    [[3.3,2.8,1.62],[2.45,2.05,2.18],[1.55,1.3,2.68]].forEach(function(tier,ti){
      var rf=P(ms,new THREE.ConeGeometry(1,0.72,4),ti%2?0x2f5d50:0x3a6b5c,
        0,tier[2],0,Math.PI/4);
      rf.scale.set(tier[0]*0.72,1,tier[1]*0.72);
      P(ms,bx(tier[0]*0.94,0.09,tier[1]*0.94),0xe3a81c,0,tier[2]-0.36,0);});
    P(ms,cy(0.04,0.07,0.4,8),GOLD,0,3.2,0);
    P(ms,sp(0.1,10,8),GOLD,0,3.48,0);
    /* minaret east: octagonal shaft, balcony, cap */
    var mn=G(g);mn.position.set(1.95,0.18,-0.85);
    P(mn,cy(0.42,0.52,0.5,8),0xd9c9a8,0,0.25,0);
    P(mn,cy(0.27,0.36,2.5,8),0xfff7ea,0,1.72,0);
    P(mn,cy(0.46,0.46,0.16,8),0xe3a81c,0,2.95,0);
    if(lod<2)for(var bl=0;bl<8;bl++){var ba=bl/8*Math.PI*2;
      P(mn,bx(0.05,0.3,0.05),0xffffff,Math.sin(ba)*0.42,3.18,Math.cos(ba)*0.42);}
    P(mn,cy(0.3,0.38,0.55,8),0xfff7ea,0,3.3,0);
    P(mn,new THREE.ConeGeometry(0.48,0.7,8),0x2f5d50,0,3.92,0);
    P(mn,sp(0.09,9,7),GOLD,0,4.36,0);
    /* courtyard pool, gate, palms */
    P(g,bx(1.7,0.1,0.85),WATER(0x2bb8d6),-0.55,0.22,1.85);
    P(g,bx(1.9,0.07,1.05),0xd9c9a8,-0.55,0.17,1.85);
    var gt=G(g);gt.position.set(1.7,0.18,1.9);
    P(gt,bx(0.22,1.0,0.22),0xfff7ea,-0.55,0.5,0);
    P(gt,bx(0.22,1.0,0.22),0xfff7ea,0.55,0.5,0);
    var grf=P(gt,new THREE.ConeGeometry(0.95,0.45,4),0x2f5d50,0,1.22,0,Math.PI/4);
    grf.scale.z=0.45;
    [[-2.55,1.6],[2.6,0.6],[-2.6,-1.9],[0.9,-2.3]].forEach(function(q,i){
      K.palm(g,q[0],q[1],0.7,lod,i%2?0.25:-0.2).position.y=0.18;});
    return{g:g,h:4.5,r:3.05};};
  /* Museum SMB II: colonial riverside building, colonnade, red tile roof */
  B.museumsmb=function(lod,seed){var g=G();pad(g,3.0,2.85,0x9fd48a,seed);
    P(g,bx(6.0,0.14,1.05),WATER(0x8a6238),0,0.13,2.42);
    P(g,bx(6.0,0.12,0.35),0xc9b18c,0,0.15,1.82);
    var mb=G(g);mb.position.set(0,0.16,-0.55);
    P(mb,bx(4.5,0.18,2.5),0xd9c9a8,0,0.09,0);
    P(mb,bx(3.9,1.35,1.9),0xfff7ea,0,0.85,0);
    P(mb,bx(4.0,0.14,2.0),0xe3a81c,0,1.56,0);
    /* colonnade veranda facing the river (south) */
    var nc=lod===2?5:9;
    for(var cl=0;cl<nc;cl++)
      P(mb,cy(0.07,0.08,1.3,8),0xffffff,-1.8+cl*(3.6/(nc-1)),0.83,1.12);
    P(mb,bx(4.2,0.16,0.55),0xf3e5cf,0,1.55,1.05);
    if(lod<2)for(var wn3=0;wn3<6;wn3++)
      P(mb,bx(0.36,0.72,0.04),0x33565f,-1.55+wn3*0.62,0.92,0.96);
    P(mb,bx(0.6,1.05,0.05),0x5b3a1e,0,0.7,0.97);
    /* pitched red-tile roof with dormers */
    var rf2=P(mb,new THREE.ConeGeometry(1,0.95,4),0xb5532f,0,2.1,0,Math.PI/4);
    rf2.scale.set(3.05,1,1.72);
    P(mb,bx(2.5,0.12,0.3),0x9a4023,0,2.58,0);
    if(lod===0)[-1.25,0,1.25].forEach(function(dx){
      P(mb,bx(0.42,0.4,0.3),0xfff7ea,dx,1.95,0.78);
      var dr=P(mb,new THREE.ConeGeometry(0.36,0.3,4),0x9a4023,dx,2.3,0.78,Math.PI/4);
      dr.scale.z=0.8;});
    /* steps to lawn, flag, garden rows, trees */
    for(var st2=0;st2<4;st2++)
      P(g,bx(1.15-st2*0.1,0.09,0.26),0xd9d2c3,0,0.2+st2*0.02,1.05+st2*0.2);
    K.flag(g,2.35,0.9,1.9,0xff3b30);
    for(var gr2=0;gr2<4;gr2++)
      P(g,bx(1.5,0.08,0.22),gr2%2?0xff8fab:0xffc531,-1.95,0.2,0.55+gr2*0.3);
    K.trees(g,[[-2.55,-1.95,0.95,0],[2.55,-1.95,0.95,0],[2.6,0.15,0.8,0]],lod);
    zKetek(g,1.55,2.5,-0.2,0.95,lod);
    zStilt(g,-2.45,2.0,0.68,0.3,0x0e7c8c,lod);
    return{g:g,h:2.75,r:3.05};};

  /* ===== city 24 Labuan Bajo-Komodo, research 2026-12-24 =====
     North up, dry-season gold savanna vs deep-blue/turquoise sea.
     Komodo west, Padar+Pink centre, Rinca south, harbour east on
     West Flores. No dragon on Padar; Pink Beach is Komodo's east
     coast, not Padar's pink bay. */
  function zLontar(g,x,z,s,lod){var b=G(g);b.position.set(x,0,z);
    b.scale.setScalar(s||1);
    var segs=lod===0?5:3;
    for(var i=0;i<segs;i++)P(b,cy(0.055,0.075,1.25/segs,7),
      i%2?0x6e6258:0x7d7062,0,(i+0.5)*1.25/segs,0); /* ringed trunk */
    var nf=lod===2?6:9;
    for(var k=0;k<nf;k++){var a=k/nf*Math.PI*2,f=G(b);
      f.position.set(0,1.28,0);f.rotation.y=a;
      var leaf=P(f,co(0.16,0.95,lod?4:5),k%2?0x3f7d5a:0x4c8a5e,
        0.34,0.22,0);leaf.rotation.z=0.85;leaf.scale.z=0.32;}
    /* stiff fan crown, never a coconut cluster */
    return b;}
  function zDragon(g,x,z,ry,s,lod){var b=G(g);b.position.set(x,0.1,z);
    b.rotation.y=ry||0;b.scale.setScalar(s||1);
    var C=0x6e6250,CD=0x574c3c,CL=0x85765c;
    var body=P(b,sp(0.42,lod===0?18:10,lod===0?12:7),C,0,0.42,0);
    body.scale.set(1.65,0.82,0.95); /* heavy low body */
    var chest=P(b,sp(0.34,lod===0?16:9,lod===0?11:6),CL,0.52,0.46,0);
    chest.scale.set(1.1,0.9,1.0);
    var hips=P(b,sp(0.33,lod===0?16:9,lod===0?11:6),CD,-0.5,0.44,0);
    hips.scale.set(1.05,0.88,0.98);
    /* tail about as long as the body, S-curved, tapering */
    var tn=lod===0?11:7;
    for(var i=0;i<tn;i++){var t=i/(tn-1),w=0.24*(1-t*0.82)+0.03;
      var seg=P(b,sp(w,lod===0?12:7,lod===0?9:5),i%2?CD:C,
        -0.78-t*1.55,0.34-t*0.16,Math.sin(t*2.6)*0.34*(0.3+t));
      seg.scale.set(1.35,0.8,0.9);}
    /* rounded snout head, forked yellow tongue out */
    var head=P(b,sp(0.27,lod===0?16:9,lod===0?11:6),C,0.98,0.5,0);
    head.scale.set(1.35,0.78,0.88);
    P(b,bx(0.34,0.16,0.3),CD,1.28,0.42,0);
    [-1,1].forEach(function(sd){
      P(b,sp(0.045,7,5),0x2b2118,1.08,0.62,sd*0.17); /* eyes */
      var tg=P(b,bx(0.34,0.018,0.035),0xf2c230,1.58,0.4,sd*0.07);
      tg.rotation.y=sd*0.22;}); /* forked tongue */
    /* bowed muscular legs + curved claws */
    [[0.48,0.34],[0.48,-0.34],[-0.52,0.36],[-0.52,-0.36]]
      .forEach(function(q){
        var leg=P(b,cy(0.09,0.065,0.52,lod===0?9:6),CD,
          q[0],0.26,q[1]);leg.rotation.x=q[1]>0?0.55:-0.55;
        leg.rotation.z=q[0]>0?-0.25:0.25;
        P(b,bx(0.24,0.07,0.17),CD,q[0]+0.08,0.05,
          q[1]+(q[1]>0?0.14:-0.14));
        if(lod<2)for(var c2=0;c2<3;c2++){
          var claw=P(b,co(0.022,0.11,5),0xe8dcc4,
            q[0]+0.22,0.04,q[1]+(q[1]>0?0.14:-0.14)+(c2-1)*0.055);
          claw.rotation.z=-1.35;}});
    /* armoured scale bumps along back and flanks */
    if(lod===0){var bumps=[];
      for(var r2=0;r2<4;r2++)for(var c3=0;c3<9;c3++)
        bumps.push(mtx(0.62-c3*0.17,0.72-Math.abs(r2-1.5)*0.09,
          (r2-1.5)*0.17,0,0.05+((r2+c3)%3)*0.014));
      inst(b,comp(function(n2){P(n2,sp(1,7,5),0x7d6c52,0,0,0);}),bumps);}
    return b;}
  function zPhinisi(g,x,z,ry,s,lod,sails){var b=G(g);
    b.position.set(x,0.08,z);b.rotation.y=ry||0;b.scale.setScalar(s||1);
    var hull=P(b,sp(0.5,lod===0?20:11,lod===0?12:7),0x7a4a26,0,0.22,0);
    hull.scale.set(2.5,0.62,0.78); /* wooden hull */
    var bow=P(b,co(0.24,0.85,lod===0?12:7),0x8a5a30,1.32,0.42,0);
    bow.rotation.z=-1.05;bow.scale.z=0.62; /* raked bow */
    P(b,bx(0.55,0.34,0.5),0x6b3f20,-1.02,0.52,0); /* raised stern */
    P(b,bx(1.7,0.07,0.62),0xa87848,0,0.5,0); /* teak deck */
    P(b,bx(0.72,0.34,0.5),0xf3e5cf,-0.28,0.7,0); /* deckhouse */
    P(b,bx(0.82,0.06,0.58),0x8a5a30,-0.28,0.9,0);
    /* two masts: taller fore mainmast, smaller aft mizzen */
    P(b,cy(0.035,0.05,2.25,7),0x5c3a1e,0.42,1.6,0);
    P(b,cy(0.03,0.045,1.75,7),0x5c3a1e,-0.62,1.35,0);
    var sprit=P(b,cy(0.025,0.04,1.25,6),0x5c3a1e,1.55,0.95,0);
    sprit.rotation.z=1.05; /* long bowsprit */
    if(sails){
      var ms=P(b,co(0.62,1.75,lod===0?14:8),0xfff6dd,0.18,1.72,0);
      ms.scale.set(1,1,0.1);ms.rotation.z=0.16; /* gaff mainsail */
      var mz=P(b,co(0.48,1.35,lod===0?12:7),0xf7ecd2,-0.82,1.42,0);
      mz.scale.set(1,1,0.1);mz.rotation.z=0.16;
      for(var j=0;j<3;j++){var jb=P(b,co(0.3-j*0.05,0.95-j*0.14,8),
        0xfff6dd,1.02+j*0.3,1.28-j*0.18,0);
        jb.scale.z=0.08;jb.rotation.z=-0.5+j*0.14;} /* three jibs */
    }else{
      [[0.42,2.0,1.15],[-0.62,1.62,0.9]].forEach(function(q){
        var boom=P(b,cy(0.045,0.045,q[2],6),0xe9dcc0,q[0]-0.18,q[1],0);
        boom.rotation.z=Math.PI/2-0.14;}); /* furled sails at anchor */
    }
    if(lod<2){[[0.42,2.68,1.95,0.72],[0.42,2.68,-1.15,0.62],
      [-0.62,2.18,-1.15,0.62]].forEach(function(q){
        var dx=q[2]-q[0],dy=q[3]-q[1],L=Math.hypot(dx,dy);
        var rig=P(b,cy(0.012,0.012,L,4),0x3a2c1c,
          (q[0]+q[2])/2,(q[1]+q[3])/2,0);
        rig.rotation.z=Math.atan2(dy,dx)-Math.PI/2;});} /* rigging */
    return b;}
  function zManta(g,x,z,ry,s,lod){var b=G(g);b.position.set(x,0.3,z);
    b.rotation.y=ry||0;b.scale.setScalar(s||1);
    var body=P(b,sp(0.34,lod===0?16:9,lod===0?11:6),0x24303c,0,0,0);
    body.scale.set(1.25,0.32,0.95);
    [-1,1].forEach(function(sd){
      var wing=P(b,co(0.62,1.25,lod===0?14:8),0x2c3a48,
        -0.08,0.02,sd*0.78);
      wing.rotation.x=sd>0?-Math.PI/2:Math.PI/2;
      wing.scale.set(1,1,0.16); /* triangular pectoral wings */
      var lobe=P(b,cy(0.05,0.07,0.3,6),0x3a4a5c,0.5,0.02,sd*0.16);
      lobe.rotation.z=Math.PI/2.4;}); /* cephalic lobes */
    var belly=P(b,sp(0.3,12,8),0xf3efe6,0.02,-0.07,0);
    belly.scale.set(1.2,0.22,0.9); /* white underside */
    for(var i=0;i<4;i++){var tail=P(b,cy(0.016,0.01,0.42,4),
      0x24303c,-0.55-i*0.36,-0.02,Math.sin(i*1.2)*0.09);
      tail.rotation.z=Math.PI/2+0.12*Math.sin(i);} /* whip tail */
    return b;}
  /* Rinca: open rolling gold savanna, lontar skyline, Loh Buaya
     mangrove boardwalk NE, dragon + deer + buffalo trio */
  B.rinca=function(lod,seed){var g=G();
    pad(g,3.0,2.85,WATER(0x0e7fa8),seed);
    var reef=P(g,cy(2.62,2.8,0.1,lod===0?44:24),WATER(0x54d8dc),0,0.13,0);
    reef.scale.set(1.1,1,0.9);
    hill(g,2.4,0.95,1.85,0xd9b45b,lod===0?40:20,seed+1,-0.25,0.35,0.2)
      .position.y=0.12; /* open golden bowls, lower than Komodo */
    hill(g,1.55,1.15,1.25,0xc9a84a,lod===0?34:17,seed+2,-1.0,-0.55,0.2)
      .position.y=0.26;
    hill(g,1.25,0.85,1.05,0xe0c068,lod===0?30:15,seed+3,0.95,0.95,0.2)
      .position.y=0.2;
    /* Loh Buaya mangrove inlet + stilt boardwalk, north-east */
    [[1.75,-1.55],[2.25,-1.05],[1.35,-1.95],[2.45,-1.8]]
      .forEach(function(q,i){
        var mg=P(g,ic(0.52,lod===0?1:0),i%2?0x1f5c3a:0x2a6b42,
          q[0],0.42,q[1]);mg.scale.y=0.62;
        P(g,cy(0.05,0.08,0.4,6),0x4a3826,q[0],0.18,q[1]);});
    var bw=P(g,bx(1.65,0.08,0.42),0xd9c9a8,1.72,0.52,-0.72);
    bw.rotation.y=-0.65; /* elevated boardwalk */
    for(var bp=0;bp<6;bp++)P(g,cy(0.035,0.035,0.52,6),0x6b4423,
      1.15+bp*0.24,0.26,-0.42-bp*0.13);
    K.house(g,0.85,-1.35,0.68,0.55,0.44,0xfff3e0,0x8a6a42,0.35,lod)
      .position.y=0.55; /* ranger post */
    var loop=P(g,tor(1.25,0.07,6,lod===0?40:22),0xe8d9b0,-0.55,0.62,0.55);
    loop.rotation.x=Math.PI/2;loop.scale.set(1.15,0.85,0.5);
    zDragon(g,-0.72,0.72,-0.35,0.95,lod);
    zDeer(g,0.72,1.35,2.6,0.85);zDeer(g,1.25,0.85,2.9,0.75);
    if(lod<2)zDeer(g,0.25,1.85,2.3,0.7);
    var mud=P(g,cy(0.55,0.62,0.07,22),0x6e5638,-1.85,0.42,1.55);
    mud.scale.z=0.8;
    zBanteng(g,-1.85,1.5,0.7,0.95,0x3a3230).position.y=0.42;
    zLontar(g,-1.9,-1.15,1.05,lod);zLontar(g,-0.35,-1.65,0.95,lod);
    zLontar(g,0.45,0.15,0.85,lod);
    if(lod<2){zLontar(g,-2.25,0.35,0.9,lod);
      zLontar(g,1.65,1.75,0.8,lod);}
    zBoats(g,lod,[[2.6,-0.15,0.5,0.74]]);
    return{g:g,h:2.7,r:3.05};};
  /* Labuan Bajo harbour: west-facing crescent, promenade, finger
     jetties, tiered phinisi fleet, town strip, hills behind */
  B.labuanbajo=function(lod,seed){var g=G();
    pad(g,3.0,2.85,0xe9e0b8,seed);
    P(g,bx(2.6,0.1,5.5),WATER(0x12809c),-1.85,0.14,0); /* harbour bay W */
    var bay=P(g,cy(2.05,2.15,0.09,lod===0?40:22),WATER(0x2ec4b6),
      -1.35,0.18,0);bay.scale.set(0.78,1,1.22);
    hill(g,1.55,1.5,2.5,0x4e7a3a,lod===0?36:18,seed+1,2.15,0,0.2)
      .position.y=0.1; /* green Flores hill wall behind town */
    /* promenade ribbon along the crescent */
    for(var pi=0;pi<9;pi++){var pa=-1.05+pi*0.26;
      var slab=P(g,bx(0.62,0.14,0.85),pi%2?0xe9e4d8:0xded5c2,
        -0.62+Math.cos(pa)*0.55,0.3,Math.sin(pa)*2.05);
      slab.rotation.y=-pa*0.55;}
    /* finger jetties into the bay */
    [-1.45,-0.5,0.45,1.4].forEach(function(jz,i){
      var jet=P(g,bx(1.35,0.08,0.34),0xa8843e,-1.35,0.34,jz);
      jet.rotation.y=(i-1.5)*0.12;
      for(var jp=0;jp<4;jp++)P(g,cy(0.035,0.035,0.36,6),0x6b4423,
        -1.85+jp*0.34,0.17,jz+(jp%2?0.14:-0.14));});
    /* tiered fleet: hero phinisi furled + smaller phinisi + speedboats */
    zPhinisi(g,-1.95,-0.95,0.35,0.92,lod,false);
    zPhinisi(g,-2.15,0.75,-0.25,0.68,lod,false);
    zBoats(g,lod,[[-1.55,1.75,0.4,0.8],[-2.35,-2.0,-0.5,0.72],
      [-1.25,-1.95,0.9,0.66]]);
    /* one waterfront street of shophouses, pastel + terracotta */
    var cols=[0xfff3e0,0xffe0b2,0xe0f2fe,0xfce7f3,0xffffff,0xf3e5cf];
    var hn=lod===0?11:8;
    for(var hi=0;hi<hn;hi++){var hz=-2.05+hi*(4.1/(hn-1));
      K.house(g,0.55+Math.sin(hi*1.3)*0.14,hz,0.62,0.5,
        0.46+(hi%3)*0.14,cols[hi%6],hi%3?0xb65c3d:0x0e7c8c,
        Math.PI/2+(hi%3-1)*0.08,lod).position.y=0.28;
      if(lod<2)P(g,bx(0.08,0.05,0.44),[0xff5a3c,0xffc531,0x12b5a5][hi%3],
        0.16,0.62+(hi%3)*0.14,hz);} /* awnings */
    /* Kampung Ujung night-market stalls, north waterfront end */
    for(var si=0;si<(lod===0?6:4);si++){
      K.house(g,0.95,-2.35+si*0.02,0.44,0.38,0.34,0xffe0b2,
        0xc94f2e,0.2,lod).position.set(0.75+ (si%3)*0.5,0.28,
        -2.45+Math.floor(si/3)*0.55);}
    if(lod<2)for(var li=0;li<10;li++)
      P(g,sp(0.045,7,5),0xffd76a,0.45+li*0.16,0.95,
        -2.5+Math.sin(li*1.1)*0.18); /* string lights */
    K.trees(g,[[1.75,-1.9,0.9,0],[1.9,1.75,0.85,0],[1.45,0.35,0.75,0]],
      lod);
    return{g:g,h:3.3,r:3.05};};
  /* Puncak Waringin: cone-roofed Manggarai lookout over the harbour */
  B.puncakwaringin=function(lod,seed){var g=G();
    pad(g,3.0,2.8,0x7cc96a,seed);
    P(g,bx(1.7,0.09,5.2),WATER(0x2ec4b6),-2.35,0.13,0); /* sea below W */
    hill(g,2.15,1.7,2.0,0x4e7a3a,lod===0?38:19,seed+1,0.45,0,0.18)
      .position.y=0.1; /* hill directly above the harbour */
    hill(g,1.4,1.15,1.3,0x5d8a44,lod===0?30:15,seed+2,0.75,-0.35,0.16)
      .position.y=0.75;
    var deck=P(g,cy(1.05,1.18,0.16,lod===0?32:18),0xd9c9a8,0.55,1.72,-0.2);
    /* tall conical thatch from near the deck to a pointed apex */
    P(g,co(0.92,1.85,lod===0?36:20),0x6e5638,0.55,2.72,-0.2);
    P(g,co(0.62,1.25,lod===0?30:16),0x7d6440,0.55,2.95,-0.2);
    P(g,sp(0.09,9,7),GOLD,0.55,3.78,-0.2);
    P(g,cy(0.78,0.85,0.42,lod===0?28:15),0xf3e5cf,0.55,1.98,-0.2);
    if(lod<2)for(var rp=0;rp<14;rp++){var ra=rp/14*Math.PI*2;
      P(g,cy(0.018,0.018,0.3,4),0x6b4423,
        0.55+Math.cos(ra)*1.02,1.94,-0.2+Math.sin(ra)*1.02);}
    /* banyan beside the deck, switchback path down */
    var ban=G(g);ban.position.set(1.85,0.55,0.95);
    P(ban,cy(0.14,0.22,1.0,9),0x6b4a30,0,0.5,0);
    [[0,1.35,0,0.85],[0.55,1.15,0.25,0.6],[-0.5,1.2,-0.2,0.62]]
      .forEach(function(q,i){var c=P(ban,ic(q[3],lod===0?1:0),
        i%2?0x3c7a3a:0x2f6b33,q[0],q[1],q[2]);c.scale.y=0.55;});
    var steps=lod===0?16:9,sm=[];
    for(var i=0;i<steps;i++){var t=i/(steps-1);
      sm.push(mtx(-0.15-t*1.15+Math.sin(t*8)*0.34,1.62-t*1.3,
        0.45+t*1.25,0.6,1));}
    inst(g,comp(function(n2){P(n2,bx(0.38,0.07,0.24),0xe8dcc0,0,0,0);}),sm);
    zPhinisi(g,-2.35,1.35,0.5,0.55,lod,true); /* fleet far below */
    K.trees(g,[[-0.95,-1.85,0.9,0],[2.15,-1.55,0.85,0],
      [2.3,0.15,0.75,0]],lod);
    return{g:g,h:3.95,r:3.05};};
  /* Kelor: steep mini-peak near town, white sand tail, ridge trail */
  B.kelor=function(lod,seed){var g=G();zReefBase(g,lod,seed,2.05,0.88);
    hill(g,1.65,0.85,1.45,0xc9a84a,lod===0?34:17,seed+1,0,-0.15,0.2)
      .position.y=0.24;
    P(g,co(1.18,2.15,lod===0?36:19),0xd9b45b,0,1.42,-0.2);
    P(g,co(0.72,1.45,lod===0?30:16),0xc9a84a,0.08,1.95,-0.22);
    zConeGullies(g,0,-0.2,1.05,1.15,lod===0?9:6,0xa8843e);
    var tail=P(g,cy(0.85,0.95,0.09,26),0xfff3d6,1.55,0.3,1.15);
    tail.scale.set(1.35,1,0.55);tail.rotation.y=-0.6; /* sand tail */
    var steps=lod===0?15:8,sm=[];
    for(var i=0;i<steps;i++){var t=i/(steps-1);
      sm.push(mtx(1.15-t*1.12,0.48+t*2.0,0.95-t*1.12,0.8,1));}
    inst(g,comp(function(n2){P(n2,bx(0.32,0.06,0.2),0xe8dcc0,0,0,0);}),sm);
    K.flag(g,0.05,-0.22,3.15,0xff5a3c);
    zLontar(g,-1.45,0.75,0.9,lod);zLontar(g,1.35,-1.05,0.85,lod);
    zBoats(g,lod,[[2.45,0.55,0.5,0.74],[-2.4,-0.85,-0.5,0.68]]);
    zCoral(g,lod,[[-1.9,1.55],[0.4,2.1],[2.1,-1.4]]);
    return{g:g,h:3.3,r:3.05};};
  /* Kanawa: low green islet, long jetty over the house reef */
  B.kanawa=function(lod,seed){var g=G();zReefBase(g,lod,seed,2.0,0.86);
    var green=P(g,cy(1.62,1.76,0.2,lod===0?38:20),0x7cc96a,-0.25,0.36,-0.1);
    green.scale.set(1.14,1,0.84);
    hill(g,1.15,0.55,0.9,0x5da854,lod===0?26:13,seed+1,-0.75,-0.45,0.16)
      .position.y=0.4;
    var jet=P(g,bx(2.15,0.08,0.4),0xa8843e,1.85,0.36,0.72);
    jet.rotation.y=-0.42; /* long wooden jetty over the reef */
    for(var jp=0;jp<7;jp++)P(g,cy(0.035,0.035,0.4,6),0x6b4423,
      1.05+jp*0.3,0.18,0.45+jp*0.13);
    [[-1.15,-0.55],[-0.25,-0.95],[0.55,-0.45],[-0.7,0.55]]
      .forEach(function(q,i){
        K.house(g,q[0],q[1],0.58,0.48,0.42,
          [0xfff3e0,0xffe0b2,0xffffff,0xfce7f3][i],0x8a6a42,
          (i-1.5)*0.3,lod).position.y=0.44;}); /* bungalows */
    zPalms(g,lod,[[-1.8,-0.95,0.88],[-0.15,-1.35,0.85],[1.15,-0.95,0.82],
      [-1.65,0.75,0.85],[0.35,1.05,0.8]]);
    zCoral(g,lod,[[1.9,-1.5],[0.2,2.0],[-2.15,0.9],[2.35,1.65]]);
    zBoats(g,lod,[[2.55,-0.35,0.5,0.74],[-2.45,1.35,-0.5,0.68]]);
    zTurtle(g,1.15,1.95,2.4,0.85).position.y=0.18;
    return{g:g,h:2.1,r:3.05};};
  /* Taka Makassar + Manta Point: white crescent sandbar on the
     reef flat, three mantas popping through the shallows */
  B.takamakassar=function(lod,seed){var g=G();
    pad(g,3.0,2.85,WATER(0x0b5e7a),seed);
    var reef=P(g,cy(2.65,2.85,0.1,lod===0?44:24),WATER(0x2ec4b6),0,0.14,0);
    reef.scale.set(1.1,1,0.9);
    var halo=P(g,cy(2.2,2.35,0.08,lod===0?40:22),WATER(0x9fe8d8),0,0.2,0);
    halo.scale.set(1.1,1,0.88);
    /* slender crescent: overlapping sand discs along an arc */
    for(var i=0;i<(lod===0?13:9);i++){var a=-1.15+i*((lod===0?13:9)-1>0?
        2.3/((lod===0?13:9)-1):0);
      var disc=P(g,cy(0.52,0.6,0.12,lod===0?24:14),
        i%3?0xffffff:0xf6d8e2,Math.sin(a)*1.85,0.3,
        -0.55+Math.cos(a)*1.05);
      disc.scale.set(1.25,1,0.72);disc.rotation.y=a;}
    zManta(g,-1.05,1.35,0.7,0.95,lod);
    zManta(g,0.75,1.7,-0.5,0.8,lod);
    if(lod<2)zManta(g,1.85,0.55,-1.1,0.66,lod);
    zCoral(g,lod,[[-2.05,-0.9],[-0.5,-1.75],[1.15,-1.6],[2.25,-0.35],
      [-1.85,0.75]]);
    if(lod<2){P(g,sp(0.09,8,6),0xd9a077,-0.25,0.44,1.15);
      P(g,bx(0.32,0.05,0.13),0xff5a3c,-0.25,0.38,1.15);} /* snorkeller */
    zBoats(g,lod,[[2.5,-1.55,0.5,0.74],[-2.55,-1.7,-0.5,0.68]]);
    return{g:g,h:1.5,r:3.05};};
  /* Kalong: flat dark mangrove islet, flying-foxes spiralling up */
  B.kalong=function(lod,seed){var g=G();
    pad(g,3.0,2.8,WATER(0x12809c),seed);
    var reef=P(g,cy(2.55,2.72,0.1,lod===0?42:23),WATER(0x54d8dc),0,0.13,0);
    reef.scale.set(1.1,1,0.88);
    var pan=P(g,cy(2.05,2.18,0.18,lod===0?40:22),0x1f5c3a,0,0.28,0);
    pan.scale.set(1.12,1,0.86); /* flat mangrove pancake */
    var mang=[];
    for(var mi=0;mi<(lod===0?30:16);mi++){var ma=mi*2.4,
        md=0.45+((mi*37)%10)/10*1.55;
      mang.push([Math.cos(ma)*md*1.1,Math.sin(ma)*md*0.82,
        0.6+((mi*29)%4)*0.12,0,0.36]);}
    K.trees(g,mang,lod); /* dense dark canopy */
    if(lod<2)for(var ri=0;ri<12;ri++){var ra2=ri/12*Math.PI*2;
      P(g,cy(0.03,0.05,0.42,5),0x4a3826,Math.cos(ra2)*2.05,0.24,
        Math.sin(ra2)*1.62);} /* stilt roots at the edge */
    /* flying-fox spiral leaving the mangroves */
    var foxN=lod===0?14:8;
    for(var fi=0;fi<foxN;fi++){var fa=fi*0.85,fr=0.45+fi*0.11,
        fx=Math.cos(fa)*fr,fz=Math.sin(fa)*fr*0.8,fy=1.05+fi*0.17;
      var fox=G(g);fox.position.set(fx,fy,fz);fox.rotation.y=-fa;
      P(fox,sp(0.09,8,6),0x3a2c22,0,0,0).scale.set(1.4,0.8,0.8);
      [-1,1].forEach(function(sd){
        var wing=P(fox,co(0.16,0.5,6),0x4a3826,0,0.03,sd*0.3);
        wing.rotation.x=sd>0?-1.25:1.25;wing.scale.z=0.25;});}
    zBoats(g,lod,[[2.5,1.15,0.5,0.78],[-2.45,1.45,-0.5,0.7],
      [0.35,2.35,0.1,0.72]]); /* boats gathered at dusk */
    return{g:g,h:3.4,r:3.05};};
  /* Siaba: low savanna islet, turtles over the seagrass */
  B.siaba=function(lod,seed){var g=G();zReefBase(g,lod,seed,2.0,0.86);
    hill(g,1.7,0.75,1.3,0xc9a84a,lod===0?32:16,seed+1,-0.2,-0.3,0.18)
      .position.y=0.3;
    hill(g,1.05,0.55,0.9,0x9aa84e,lod===0?26:13,seed+2,0.75,0.35,0.18)
      .position.y=0.32;
    [[-1.55,1.7],[0.15,2.05],[1.75,1.55]].forEach(function(q){
      var grass=P(g,cy(0.72,0.8,0.06,24),0x3f9e6e,q[0],0.26,q[1]);
      grass.scale.set(1.2,1,0.75);}); /* seagrass meadows */
    zTurtle(g,-0.85,1.9,0.7,1.0).position.y=0.22;
    zTurtle(g,1.15,1.95,2.7,0.85).position.y=0.22;
    if(lod<2)zTurtle(g,0.25,1.45,1.6,0.65).position.y=0.22;
    zLontar(g,-1.35,-0.95,0.95,lod);zLontar(g,0.95,-1.05,0.88,lod);
    zPalms(g,lod,[[-1.85,0.45,0.82],[1.75,-0.35,0.8]]);
    P(g,bx(0.95,0.08,0.32),0xa8843e,2.15,0.32,0.95).rotation.y=-0.55;
    zCoral(g,lod,[[-2.2,-0.85],[0.6,-1.9],[2.3,0.35]]);
    zBoats(g,lod,[[2.5,-0.95,0.5,0.72],[-2.5,1.15,-0.5,0.68]]);
    return{g:g,h:2.2,r:3.05};};
  /* Sebayur: low green dive islet NW, moorings + coral wall */
  B.sebayur=function(lod,seed){var g=G();zReefBase(g,lod,seed,2.05,0.88);
    var green=P(g,cy(1.7,1.85,0.22,lod===0?38:20),0x6fbf58,-0.15,0.38,-0.15);
    green.scale.set(1.14,1,0.84);
    hill(g,1.25,0.6,0.95,0x5da854,lod===0?28:14,seed+1,-0.55,-0.4,0.16)
      .position.y=0.44;
    K.house(g,0.65,-0.55,0.66,0.54,0.44,0xfff3e0,0x0e7c8c,0.3,lod)
      .position.y=0.48;
    K.house(g,-0.95,0.55,0.56,0.46,0.4,0xffe0b2,0x8a6a42,-0.25,lod)
      .position.y=0.48;
    zPalms(g,lod,[[-1.75,-0.85,0.88],[-0.1,-1.3,0.85],[1.35,-0.95,0.82],
      [-1.55,0.95,0.85],[0.85,0.95,0.8]]);
    /* coral wall dropping off the south reef edge */
    for(var wi=0;wi<(lod===0?11:7);wi++){
      var wa=-0.85+wi*((lod===0?11:7)-1>0?1.7/((lod===0?11:7)-1):0);
      var wall=P(g,bx(0.44,0.85,0.3),wi%3?0x8a6a8f:0x6e5a7d,
        Math.sin(wa)*2.3,0.3,0.75+Math.cos(wa)*1.25);
      wall.rotation.y=wa;}
    zCoral(g,lod,[[-1.95,1.75],[-0.7,2.1],[0.8,2.05],[1.95,1.65]]);
    [[-1.35,1.95],[0.95,2.2]].forEach(function(q){
      P(g,sp(0.13,9,7),0xff5a3c,q[0],0.36,q[1]);}); /* mooring buoys */
    zBoats(g,lod,[[2.5,0.75,0.5,0.78],[-2.45,-1.05,-0.5,0.7]]);
    zTurtle(g,-0.15,2.05,1.2,0.8).position.y=0.2;
    return{g:g,h:2.15,r:3.05};};
  /* Gili Lawa: golden ridge islet off Komodo's northern tip */
  B.gililawa=function(lod,seed){var g=G();zReefBase(g,lod,seed,2.0,0.86);
    hill(g,2.05,1.05,1.25,0xd9b45b,lod===0?36:18,seed+1,0,-0.25,0.22)
      .position.y=0.24; /* elongated golden ridge */
    hill(g,1.25,1.3,0.95,0xc9a84a,lod===0?32:16,seed+2,-0.45,-0.4,0.2)
      .position.y=0.42;
    hill(g,0.9,0.8,0.8,0xb98a2e,lod===0?26:13,seed+3,1.05,0.25,0.22)
      .position.y=0.3;
    var beach=P(g,cy(0.95,1.05,0.09,28),0xfff3d6,0.55,0.3,1.35);
    beach.scale.set(1.35,1,0.6); /* white pocket beach south */
    var steps=lod===0?16:9,sm=[];
    for(var i=0;i<steps;i++){var t=i/(steps-1);
      sm.push(mtx(0.95-t*1.45,0.5+t*1.55,1.05-t*1.4,0.7,1));}
    inst(g,comp(function(n2){P(n2,bx(0.34,0.07,0.22),0xe8dcc0,0,0,0);}),sm);
    K.flag(g,-0.5,-0.42,2.55,0xffc531);
    zLontar(g,-1.75,0.55,0.92,lod);zLontar(g,1.65,-0.85,0.88,lod);
    if(lod<2)zLontar(g,0.25,-1.45,0.82,lod);
    zCoral(g,lod,[[-2.15,-0.75],[0.35,2.1],[2.25,0.95]]);
    zBoats(g,lod,[[2.45,1.55,0.5,0.74],[-2.5,1.25,-0.5,0.68]]);
    return{g:g,h:2.85,r:3.05};};
  /* ---------- Raja Ampat heroes (city 25, research 2026-12-24) ---------- */
  /* mushroom karst islet geometry for instancing: pale undercut
     limestone stem, jungle cap, sand rim. Variants differ in cap. */
  function zKarstGeo(lod,variant){
    return comp(function(n){
      P(n,cy(0.62,0.34,0.95,lod===0?14:8),0xb8a88a,0,0.48,0);
      P(n,cy(0.5,0.62,0.3,lod===0?14:8),0xcabfa2,0,0.98,0);
      var cap=P(n,sp(0.68,lod===0?18:10,lod===0?12:7),
        variant%2?0x2f8f4e:0x3f9e4a,0,1.28,0);
      cap.scale.set(1,0.72,0.92);
      if(variant===2){var cap2=P(n,sp(0.42,lod===0?14:8,lod===0?10:6),
        0x4fb552,0.34,1.52,0.12);cap2.scale.y=0.7;}
      P(n,cy(0.78,0.88,0.09,lod===0?18:10),0xfff3d6,0,0.05,0);});}
  function zKarstField(g,lod,list){
    var buckets=[[],[],[]];
    list.forEach(function(q,i){
      buckets[i%3].push(mtx(q[0],q[3]||0.16,q[1],i*1.37,q[2]));});
    buckets.forEach(function(ms,v){
      if(ms.length)inst(g,zKarstGeo(lod,v),ms);});}
  function zStarLagoon(g,x,z,R,lod){
    var pts=[];
    for(var i=0;i<10;i++){var a=i/10*Math.PI*2-Math.PI/2,
      rr=i%2?R*0.48:R;pts.push([Math.cos(a)*rr,Math.sin(a)*rr]);}
    var rim=new THREE.ShapeGeometry(shp(pts.map(function(p){
      return[p[0]*1.22,p[1]*1.22];})),1);
    rim.rotateX(-Math.PI/2);P(g,rim,0xffffff,x,0.3,z);
    var star=new THREE.ShapeGeometry(shp(pts),1);
    star.rotateX(-Math.PI/2);
    var m=new THREE.Mesh(star,WATER(0x2ee6d6));
    m.position.set(x,0.34,z);g.add(m);return m;}
  function zHeartLagoon(g,x,z,R,lod){
    var pts=[];
    for(var i=0;i<28;i++){var t=i/28*Math.PI*2,
      hx=16*Math.pow(Math.sin(t),3),
      hz=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);
      pts.push([hx/17*R,-hz/17*R]);}
    var rim=new THREE.ShapeGeometry(shp(pts.map(function(p){
      return[p[0]*1.25,p[1]*1.25];})),1);
    rim.rotateX(-Math.PI/2);P(g,rim,0xffffff,x,0.3,z);
    var heart=new THREE.ShapeGeometry(shp(pts),1);
    heart.rotateX(-Math.PI/2);
    var m=new THREE.Mesh(heart,WATER(0x2ee6d6));
    m.position.set(x,0.34,z);g.add(m);return m;}
  /* Pianemo (Piaynemo): compact Fam cluster, long narrow ridge,
     wooden stairs jetty->railed deck, lagoon islets, star lagoon */
  B.pianemo=function(lod,seed){var g=G();
    pad(g,3.0,2.85,WATER(0x0e7fa8),seed);
    var reef=P(g,cy(2.62,2.8,0.1,lod===0?44:24),WATER(0x54d8dc),0,0.13,0);
    reef.scale.set(1.1,1,0.9);
    var lag=P(g,cy(2.15,2.3,0.08,lod===0?40:22),WATER(0x2ec4b6),
      0.35,0.19,0.55);lag.scale.set(1.12,1,0.85);
    /* long narrow limestone ridge island, NW-SE, jungle capped */
    var ridge=hill(g,2.15,1.55,0.95,0x3f8f46,lod===0?42:21,seed+1,-0.55,-1.15,0.24);
    ridge.position.y=0.14;ridge.rotation.y=0.5;
    var ridge2=hill(g,1.5,1.25,0.8,0x2f7d3e,lod===0?36:18,seed+2,-1.15,-0.75,0.22);
    ridge2.position.y=0.42;ridge2.rotation.y=0.5;
    var cliff=P(g,cy(1.55,1.15,0.85,lod===0?30:16),0xb8a88a,-0.55,0.5,-1.0);
    cliff.scale.set(1.35,1,0.62);cliff.rotation.y=0.5;
    /* viewing deck on the ridge crest, railed, small shelter */
    var deck=P(g,cy(0.72,0.8,0.14,lod===0?28:16),0xa8843e,-0.85,2.02,-1.25);
    if(lod<2)for(var rp=0;rp<14;rp++){var ra=rp/14*Math.PI*2;
      P(g,cy(0.018,0.018,0.34,4),0x6b4423,
        -0.85+Math.cos(ra)*0.68,2.26,-1.25+Math.sin(ra)*0.68);}
    var rail=new THREE.Mesh(tor(0.68,0.025,5,lod===0?32:18),cm(0x8a6a42));
    rail.rotation.x=Math.PI/2;rail.position.set(-0.85,2.43,-1.25);g.add(rail);
    P(g,co(0.52,0.42,lod===0?20:12),0x8a6a42,-1.25,2.62,-1.55);
    P(g,cy(0.035,0.045,0.55,6),0x6b4423,-1.25,2.3,-1.55);
    /* wooden staircase: jetty up the ridge to the deck */
    var steps=lod===0?26:14,sm=[];
    for(var i=0;i<steps;i++){var t=i/(steps-1);
      sm.push(mtx(0.95-t*1.75+Math.sin(t*7)*0.16,0.42+t*1.55,
        0.55-t*1.75,0.78,1));}
    inst(g,comp(function(n2){P(n2,bx(0.42,0.07,0.26),0xc9a86a,0,0,0);
      P(n2,bx(0.05,0.3,0.05),0x6b4423,0.18,0.16,0);}),sm);
    /* small jetty + tiny homestay roofs at its edge only */
    var jet=P(g,bx(1.15,0.08,0.4),0xa8843e,1.55,0.34,1.05);
    jet.rotation.y=-0.7;
    for(var jp=0;jp<5;jp++)P(g,cy(0.035,0.035,0.38,6),0x6b4423,
      1.15+jp*0.24,0.17,0.82+jp*0.16);
    K.house(g,0.75,1.55,0.56,0.46,0.4,0xfff3e0,0x0e7c8c,0.4,lod)
      .position.y=0.3;
    if(lod<2)K.house(g,1.35,1.95,0.5,0.42,0.36,0xffe0b2,0xb65c3d,-0.3,lod)
      .position.y=0.3;
    /* 7-12 mushroom islets in the lagoon in front of the deck */
    zKarstField(g,lod,[[-2.15,0.55,0.72],[ -1.15,1.35,0.6],
      [0.15,1.75,0.66],[2.25,0.15,0.58],[-2.45,-0.55,0.62],
      [1.75,-1.25,0.7],[0.65,-1.85,0.55],[-0.35,0.75,0.5],
      [2.45,1.35,0.48],[-1.85,1.95,0.52]].slice(0,lod===0?10:lod===1?8:5));
    /* Telaga Bintang: five-pointed star pool in karst walls */
    zStarLagoon(g,1.25,0.65,0.92,lod);
    zKarstField(g,lod,[[0.35,0.05,0.42],[1.95,0.1,0.44],
      [1.15,1.35,0.4]]);
    zCoral(g,lod,[[-2.3,1.7],[0.4,2.25],[2.35,-0.75]]);
    zBoats(g,lod,[[2.5,1.9,0.5,0.74],[-2.5,1.25,-0.5,0.66]]);
    return{g:g,h:3.5,r:3.05};};
  B.piaynemo=B.pianemo;
  /* Wayag: densest fragmented karst maze, NW-SE chain, bare scramble
     ridge, sand pockets, NO stairs/deck/village/jetty town */
  B.wayag=function(lod,seed){var g=G(),r=rng(seed||17);
    pad(g,3.0,2.85,WATER(0x0b6e96),seed);
    var reef=P(g,cy(2.62,2.8,0.1,lod===0?44:24),WATER(0x54d8dc),0,0.13,0);
    reef.scale.set(1.1,1,0.9);
    var lag=P(g,cy(2.2,2.35,0.08,lod===0?40:22),WATER(0x2ec4b6),0,0.19,0);
    lag.scale.set(1.12,1,0.88);
    var n=lod===0?56:lod===1?30:14,list=[];
    for(var i=0;i<n;i++){
      var t=i/(n-1),cx=-2.35+t*4.7,
          cz=-1.15+t*2.3+(r()-0.5)*1.7,
          spread=(r()-0.5)*(1.5-Math.abs(t-0.5)*1.1);
      list.push([cx+spread*0.45,cz+spread*0.8,0.48+r()*0.55]);}
    zKarstField(g,lod,list);
    /* bare sharp limestone scramble ridge, no built structure */
    var bare=hill(g,1.05,1.35,0.72,0xcabfa2,lod===0?36:18,seed+3,0.55,-0.35,0.3);
    bare.position.y=0.3;bare.rotation.y=-0.6;
    var bare2=hill(g,0.72,1.0,0.55,0xb8a88a,lod===0?30:15,seed+4,1.05,0.05,0.3);
    bare2.position.y=0.55;bare2.rotation.y=-0.6;
    [[-1.7,1.15],[0.2,1.75],[1.85,1.25],[-2.25,-0.35]].forEach(function(q){
      var pk=P(g,cy(0.5,0.58,0.08,lod===0?24:14),0xfff3d6,q[0],0.26,q[1]);
      pk.scale.set(1.25,1,0.7);}); /* white sand pockets */
    zCoral(g,lod,[[-2.2,1.85],[0.6,2.2],[2.35,0.65],[-0.9,-2.0]]);
    zBoats(g,lod,[[2.5,2.0,0.5,0.66]]);
    return{g:g,h:3.6,r:3.05};};
  /* Waigeo: biggest king, Mayalibit slit cleaving two jungle lobes,
     north isthmus, in-bay stacks, higher east massif */
  B.waigeo=function(lod,seed){var g=G();
    pad(g,3.0,2.85,WATER(0x0e7fa8),seed);
    var reef=P(g,cy(2.62,2.8,0.1,lod===0?44:24),WATER(0x54d8dc),0,0.13,0);
    reef.scale.set(1.12,1,0.9);
    var sand=P(g,cy(2.42,2.56,0.12,lod===0?42:23),0xfff3d6,0,0.2,0);
    sand.scale.set(1.14,1,0.88);
    /* west lobe lower karst, east lobe higher massif */
    hill(g,1.45,0.95,1.75,0x4f9e4a,lod===0?40:20,seed+1,-1.35,-0.15,0.22)
      .position.y=0.2;
    hill(g,1.05,0.8,1.3,0x3f8f46,lod===0?34:17,seed+2,-1.55,-0.75,0.22)
      .position.y=0.5;
    hill(g,1.6,1.35,1.9,0x2f7d3e,lod===0?42:21,seed+3,1.35,-0.25,0.22)
      .position.y=0.2;
    hill(g,1.15,1.25,1.35,0x3f8f46,lod===0?38:19,seed+4,1.65,-0.85,0.2)
      .position.y=0.62;
    hill(g,0.85,0.95,1.0,0x4f9e4a,lod===0?32:16,seed+5,1.05,0.55,0.2)
      .position.y=0.55;
    /* Mayalibit slit: dark teal NW-SE ribbon between the lobes */
    var slit=P(g,bx(0.8,0.16,3.9),WATER(0x0b6e7a),-0.12,0.52,0.15);
    slit.rotation.y=0.32;
    var slit2=P(g,bx(0.48,0.1,3.7),WATER(0x2ec4b6),-0.12,0.62,0.15);
    slit2.rotation.y=0.32;
    /* narrow northern isthmus joining the lobes */
    var ist=hill(g,1.25,0.55,0.62,0x4f9e4a,lod===0?30:15,seed+6,-0.15,-1.95,0.18);
    ist.position.y=0.42;
    /* sea stacks inside the bay */
    zKarstField(g,lod,[[-0.45,-1.15,0.34],[-0.05,-0.15,0.3],
      [0.3,0.95,0.36]]);
    /* limestone shore cliffs + jungle trees on both lobes */
    [[-2.35,0.9],[2.45,0.75],[-2.2,-1.35],[2.35,-1.5]].forEach(function(q){
      var cl=P(g,cy(0.42,0.55,0.62,lod===0?16:9),0xcabfa2,q[0],0.42,q[1]);
      cl.scale.z=0.75;});
    K.scatterTrees(g,lod===0?30:16,2.45,2.1,function(x,z){
      return Math.abs(x+0.12-z*0.32)<0.55;},seed+7,lod,0,0.75);
    zBoats(g,lod,[[2.5,1.95,0.5,0.7],[-2.5,1.7,-0.5,0.64]]);
    return{g:g,h:3.3,r:3.05};};
  /* Waisai: low spread port town on Waigeo south coast, ferry pier,
     WTC promenade, many-domed grand mosque, Marinda runway west */
  B.waisai=function(lod,seed){var g=G();
    pad(g,3.0,2.85,0x9ad56b,seed);
    P(g,bx(6.0,0.1,2.1),WATER(0x12809c),0,0.14,2.05); /* strait south */
    var bay=P(g,cy(2.5,2.65,0.09,lod===0?40:22),WATER(0x2ec4b6),0,0.18,1.75);
    bay.scale.set(1.14,1,0.62);
    var town=P(g,cy(2.35,2.48,0.16,lod===0?40:22),0xe9e0b8,0.25,0.24,-0.55);
    town.scale.set(1.14,1,0.82); /* pale flat town patch */
    hill(g,1.7,0.65,1.0,0x4f9e4a,lod===0?32:16,seed+1,-0.4,-2.05,0.2)
      .position.y=0.12; /* Waigeo jungle behind town */
    hill(g,1.25,0.5,0.85,0x5da854,lod===0?28:14,seed+2,1.85,-1.95,0.18)
      .position.y=0.12;
    /* Marinda runway, short strip inland west of town */
    var rw=P(g,bx(0.52,0.07,2.5),0x4a4f55,-2.25,0.3,-0.7);
    rw.rotation.y=0.18;
    for(var rd=0;rd<6;rd++){var dash=P(g,bx(0.09,0.03,0.26),0xffffff,
      -2.25+(rd-2.5)*0.09,0.35,-0.7+(rd-2.5)*0.42);dash.rotation.y=0.18;}
    /* low town grid: 1-3 storey blocks, coloured corrugated roofs */
    var cols=[0xfff3e0,0xffe0b2,0xe0f2fe,0xfce7f3,0xffffff,0xf3e5cf],
        roofs=[0xb65c3d,0x0e7c8c,0xc94f2e,0x5a6b7a];
    var hn=lod===0?16:10;
    for(var hi=0;hi<hn;hi++){
      var hx=-1.35+(hi%5)*0.68+((hi*37)%10)/38,
          hz=-1.45+Math.floor(hi/5)*0.72+((hi*29)%10)/42;
      if(Math.hypot(hx-1.55,hz+0.75)<0.95)continue; /* mosque clearing */
      K.house(g,hx,hz,0.52,0.44,0.4+(hi%3)*0.17,cols[hi%6],
        roofs[hi%4],(hi%3-1)*0.14,lod).position.y=0.3;}
    /* Masjid Agung: two-storey white block, one big dome + ring of
       small domes on pillars (17 domes simplified so it reads) */
    var mq=G(g);mq.position.set(1.55,0.3,-0.75);
    P(mq,bx(1.35,0.62,1.35),0xffffff,0,0.31,0);
    P(mq,bx(1.5,0.12,1.5),0xe9e4d8,0,0.68,0);
    P(mq,bx(1.05,0.42,1.05),0xfdfaf2,0,0.95,0);
    var dome=P(mq,sp(0.52,lod===0?24:14,lod===0?16:9),0x0a6b3c,0,1.32,0);
    dome.scale.y=0.95;
    P(mq,co(0.12,0.42,10),GOLD,0,1.98,0);
    for(var di=0;di<8;di++){var da=di/8*Math.PI*2,
        dx=Math.cos(da)*0.58,dz=Math.sin(da)*0.58;
      P(mq,cy(0.055,0.07,0.62,7),0xffffff,dx,0.95,dz);
      var sd=P(mq,sp(0.17,lod===0?14:8,lod===0?10:6),
        di%2?0x12b76a:0x0a6b3c,dx,1.36,dz);sd.scale.y=0.9;
      P(mq,co(0.045,0.16,7),GOLD,dx,1.58,dz);}
    if(lod<2)P(mq,bx(0.34,0.5,0.05),0x0e7c8c,0,0.28,0.69);
    /* ferry pier south + white fast ferry, WTC promenade east */
    var pier=P(g,bx(0.46,0.1,1.7),0x9aa0a3,-0.55,0.36,1.55);
    P(g,bx(0.85,0.34,0.62),0xe9e4d8,-0.55,0.48,0.82); /* terminal */
    P(g,bx(0.95,0.08,0.72),0x0e7c8c,-0.55,0.7,0.82);
    zFerry(g,-1.35,1.95,0.25,0.95,lod);
    var prom=P(g,bx(1.85,0.09,0.42),0xe9e4d8,1.45,0.34,1.25);
    prom.rotation.y=-0.14;
    for(var lp=0;lp<6;lp++){P(g,cy(0.025,0.035,0.5,6),0x334155,
      0.7+lp*0.32,0.6,1.32-lp*0.045);
      P(g,sp(0.055,8,6),0xffd76a,0.7+lp*0.32,0.9,1.32-lp*0.045);}
    zPalms(g,lod,[[-1.85,0.55,0.8],[2.35,0.45,0.78],[0.35,0.95,0.72]]);
    zBoats(g,lod,[[2.5,2.05,0.5,0.7],[0.65,2.3,-0.4,0.64]]);
    return{g:g,h:2.9,r:3.05};};
  /* Misool: lower second island, three bands, E/S karst fringe
     dissolving into lagoons, heart lagoon, jellyfish lake, cave */
  B.misool=function(lod,seed){var g=G(),r=rng(seed||23);
    pad(g,3.0,2.85,WATER(0x0e7fa8),seed);
    var reef=P(g,cy(2.62,2.8,0.1,lod===0?44:24),WATER(0x54d8dc),0,0.13,0);
    reef.scale.set(1.12,1,0.9);
    var sand=P(g,cy(2.42,2.56,0.12,lod===0?42:23),0xfff3d6,-0.35,0.2,-0.35);
    sand.scale.set(1.14,1,0.86);
    /* three bands: NE lowland, middle karst hills, south bund */
    hill(g,1.55,0.55,1.15,0x8fbc70,lod===0?36:18,seed+1,0.95,-1.05,0.18)
      .position.y=0.2;
    hill(g,1.95,1.0,1.35,0x3f8f46,lod===0?42:21,seed+2,-0.75,-0.55,0.22)
      .position.y=0.2;
    hill(g,1.35,0.9,1.05,0x2f7d3e,lod===0?36:18,seed+3,-1.35,-0.95,0.22)
      .position.y=0.48;
    var bund=hill(g,2.25,0.72,0.85,0x2f7d3e,lod===0?40:20,seed+4,-0.45,0.55,0.2);
    bund.position.y=0.28;bund.rotation.y=0.12;
    /* inland jellyfish-lake disc + cave notch in the south cliff */
    var lake=P(g,cy(0.42,0.46,0.08,lod===0?26:15),WATER(0x2ee6d6),
      -1.15,1.02,-0.35);lake.scale.z=0.82;
    var cave=P(g,sp(0.34,lod===0?16:9,lod===0?11:6),0x1f2937,
      0.55,0.52,1.02);cave.scale.set(1,1.15,0.5);
    P(g,cy(0.5,0.62,0.7,lod===0?18:10),0xcabfa2,0.55,0.42,0.82);
    /* dense mushroom fringe dissolving east + south */
    var fn=lod===0?26:lod===1?16:8,flist=[];
    for(var i=0;i<fn;i++){
      var t=i/(fn-1),a=-0.35+t*1.85;
      flist.push([Math.cos(a)*(2.15+r()*0.55)-0.25,
        Math.sin(a)*(1.75+r()*0.5)+0.35,0.3+r()*0.42]);}
    zKarstField(g,lod,flist);
    /* heart-shaped Love Lagoon inside the fringe, readable top-down */
    zHeartLagoon(g,1.55,1.15,0.85,lod);
    /* tiny village clusters NW (Waigama) and SE (Lilinta) */
    [[-2.25,-1.35],[-1.85,-1.65],[2.15,0.35]].forEach(function(q,i){
      K.house(g,q[0],q[1],0.5,0.42,0.38,0xfff3e0,
        i%2?0xb65c3d:0x0e7c8c,i*0.5,lod).position.y=0.3;});
    K.scatterTrees(g,lod===0?24:13,2.3,1.9,function(x,z){
      return z>0.9||Math.hypot(x+1.15,z+0.35)<0.6;},seed+8,lod,0,0.7);
    zCoral(g,lod,[[-2.35,1.55],[0.2,2.25],[2.4,1.85]]);
    zBoats(g,lod,[[2.5,2.05,0.5,0.7],[-2.5,1.15,-0.5,0.64]]);
    return{g:g,h:3.1,r:3.05};};
  /* ---------- Karimunjawa heroes (city 26, research 2026-12-24) ---------- */
  /* casuarina (cemara laut): feathery dark blue-green cone stack,
     visibly distinct from palms; instanced */
  function zCasuarinas(g,lod,list){
    var geo=comp(function(n){
      P(n,cy(0.045,0.07,0.62,6),0x6b4a30,0,0.31,0);
      P(n,co(0.27,1.0,lod===0?12:7),0x1f5c4a,0,0.95,0);
      P(n,co(0.2,0.85,lod===0?12:7),0x276b52,0,1.38,0);
      P(n,co(0.12,0.65,lod===0?10:6),0x2f7d5c,0,1.78,0);});
    inst(g,geo,list.map(function(q,i){
      return mtx(q[0],q[3]||0.3,q[1],i*1.37,q[2]||0.8);}));}
  function zMangroves(g,lod,list){
    var geo=comp(function(n){
      for(var i=0;i<5;i++){var a=i/5*Math.PI*2;
        var rt=P(n,cy(0.025,0.04,0.55,5),0x4a3826,
          Math.cos(a)*0.16,0.24,Math.sin(a)*0.16);
        rt.rotation.z=Math.cos(a)*0.5;rt.rotation.x=-Math.sin(a)*0.5;}
      P(n,cy(0.05,0.08,0.6,6),0x5c4630,0,0.62,0);
      var c1=P(n,ic(0.42,lod===0?1:0),0x1f6b3a,0,1.12,0);c1.scale.y=0.72;
      var c2=P(n,ic(0.3,lod===0?1:0),0x2f8f4e,0.26,0.95,0.14);c2.scale.y=0.7;
      var c3=P(n,ic(0.27,lod===0?1:0),0x276b3a,-0.25,0.98,-0.12);c3.scale.y=0.7;});
    inst(g,geo,list.map(function(q,i){
      return mtx(q[0],q[3]||0.18,q[1],i*1.71,q[2]||0.85);}));}
  /* blacktip reef shark: grey-brown above, white below, blunt snout,
     BLACK tips on dorsal + lower tail + pectorals (the ID mark) */
  function zShark(g,x,y,z,ry,s,lod){
    var b=G(g);b.position.set(x,y,z);b.rotation.y=ry||0;b.scale.setScalar(s||1);
    var body=P(b,sp(0.42,lod===0?20:12,lod===0?14:8),0x7a7f72,0,0,0);
    body.scale.set(1.55,0.52,0.62);
    var belly=P(b,sp(0.4,lod===0?18:10,lod===0?12:7),0xffffff,0.02,-0.09,0);
    belly.scale.set(1.45,0.42,0.55);
    var snout=P(b,sp(0.2,lod===0?14:8,lod===0?10:6),0x8a8f80,0.58,-0.02,0);
    snout.scale.set(1.1,0.62,0.85); /* short blunt snout */
    var dor=P(b,co(0.17,0.42,lod===0?12:7),0x6e7365,-0.05,0.3,0);
    dor.scale.z=0.32;dor.rotation.z=0.35; /* first dorsal */
    var dtip=P(b,co(0.085,0.2,lod===0?10:6),0x14181c,-0.16,0.47,0);
    dtip.scale.z=0.32;dtip.rotation.z=0.35; /* black dorsal tip */
    var tailU=P(b,co(0.16,0.52,lod===0?12:7),0x6e7365,-0.78,0.18,0);
    tailU.scale.z=0.3;tailU.rotation.z=0.7;
    var tailL=P(b,co(0.13,0.4,lod===0?12:7),0x6e7365,-0.76,-0.14,0);
    tailL.scale.z=0.3;tailL.rotation.z=2.35;
    var ltip=P(b,co(0.07,0.18,lod===0?10:6),0x14181c,-0.88,-0.3,0);
    ltip.scale.z=0.3;ltip.rotation.z=2.35; /* black lower-tail tip */
    [-1,1].forEach(function(sd){
      var fin=P(b,co(0.13,0.46,lod===0?10:6),0x6e7365,0.22,-0.14,sd*0.3);
      fin.scale.y=1;fin.rotation.x=sd>0?-1.15:1.15;fin.scale.z=0.35;
      var ft=P(b,co(0.06,0.16,lod===0?8:5),0x14181c,0.22,-0.2,sd*0.5);
      ft.rotation.x=sd>0?-1.15:1.15;ft.scale.z=0.35;});
    if(lod<2)[-1,1].forEach(function(sd){
      P(b,sp(0.035,7,5),0x14181c,0.62,0.05,sd*0.15);});
    return b;}
  function zClownfish(g,x,y,z,ry,s){
    var b=G(g);b.position.set(x,y,z);b.rotation.y=ry||0;b.scale.setScalar(s||1);
    var body=P(b,sp(0.16,12,9),0xff7a1a,0,0,0);body.scale.set(1.35,0.95,0.55);
    [-0.02,0.13].forEach(function(bx2){
      var band=P(b,sp(0.155,12,9),0xffffff,bx2,0,0);
      band.scale.set(0.32,0.98,0.58);});
    var tail=P(b,co(0.11,0.2,8),0xff7a1a,-0.26,0,0);
    tail.rotation.z=Math.PI/2;tail.scale.z=0.35;
    return b;}
  function zStarfish(g,x,y,z,s){
    var b=G(g);b.position.set(x,y,z);b.scale.setScalar(s||1);
    P(b,sp(0.11,10,7),0xe23b2e,0,0.04,0).scale.y=0.45;
    for(var i=0;i<5;i++){var a=i/5*Math.PI*2;
      var arm=P(b,co(0.07,0.34,7),0xe23b2e,
        Math.cos(a)*0.2,0.04,Math.sin(a)*0.2);
      arm.rotation.z=-Math.PI/2;arm.rotation.y=-a;arm.scale.y=1;
      arm.rotation.set(Math.sin(a)*1.35,0,-Math.cos(a)*1.35);}
    return b;}
  /* big free-standing LOVE letters, red->yellow, facing +z (sea/camera) */
  function zLoveLetters(g,x,y,z,s){
    var b=G(g);b.position.set(x,y,z);b.scale.setScalar(s||1);
    var cols=[0xff5a3c,0xff8a3c,0xffc531,0xff5a3c],st=0.17,H=0.95,W=0.62;
    function bar(li,bx2,by,w2,h2,rz){
      var m=P(b,bx(w2,h2,0.16),cols[li],li*0.78+bx2,by,0);
      if(rz)m.rotation.z=rz;return m;}
    /* L */ bar(0,-W/2+st/2,H/2,st,H);bar(0,0,st/2,W,st);
    /* O */ var o=new THREE.Mesh(tor(0.34,0.095,8,26),cm(cols[1]));
    o.position.set(0.78,H/2,0);o.scale.y=1.28;b.add(o);
    /* V */ bar(2,-0.19,H/2,st,H*1.04,0.36);bar(2,0.19,H/2,st,H*1.04,-0.36);
    /* E */ bar(3,-W/2+st/2,H/2,st,H);bar(3,0,H-st/2,W,st);
    bar(3,-0.04,H/2,W*0.82,st);bar(3,0,st/2,W,st);
    for(var i=0;i<4;i++)P(b,cy(0.035,0.045,0.3,6),0x6b4423,i*0.78,-0.12,0);
    b.position.x=x-1.17*(s||1);return b;}
  function zFastBoat(g,x,z,ry,s,lod){
    var b=G(g);b.position.set(x,0.16,z);b.rotation.y=ry||0;b.scale.setScalar(s||1);
    var hull=P(b,sp(0.5,lod===0?18:10,lod===0?12:7),0xffffff,0,0.16,0);
    hull.scale.set(2.3,0.5,0.72);
    P(b,bx(1.95,0.1,0.62),0x2456a6,0,0.3,0); /* blue stripe */
    P(b,bx(1.5,0.34,0.54),0xffffff,-0.1,0.5,0);
    P(b,bx(1.52,0.16,0.56),0x123a5e,-0.1,0.56,0); /* window band */
    P(b,bx(1.6,0.07,0.6),0xe9e4d8,-0.1,0.71,0);
    var bow=P(b,co(0.24,0.6,lod===0?12:7),0xffffff,1.2,0.22,0);
    bow.rotation.z=-Math.PI/2;bow.scale.z=0.7;
    P(b,cy(0.03,0.04,0.5,6),0x334155,-0.72,0.95,0);
    return b;}
  function zATR(g,x,z,ry,s,lod){
    var b=G(g);b.position.set(x,0.42,z);b.rotation.y=ry||0;b.scale.setScalar(s||1);
    var fus=P(b,cy(0.21,0.21,2.3,lod===0?18:10),0xffffff,0,0.12,0);
    fus.rotation.z=Math.PI/2;
    var nose=P(b,sp(0.21,lod===0?16:9,lod===0?12:7),0xffffff,1.15,0.12,0);
    nose.scale.set(1.25,0.95,0.95);
    var tail=P(b,co(0.19,0.7,lod===0?14:8),0xe9e4d8,-1.35,0.26,0);
    tail.rotation.z=Math.PI/2.4;
    P(b,bx(1.9,0.09,0.44),0x2456a6,0,0.2,0); /* cheatline */
    P(b,bx(0.62,0.07,2.5),0xe9e4d8,0.15,0.36,0); /* high wing */
    [-1,1].forEach(function(sd){
      P(b,cy(0.11,0.13,0.62,lod===0?12:7),0x334155,0.32,0.24,sd*0.72)
        .rotation.z=Math.PI/2; /* engine nacelle */
      for(var bl=0;bl<4;bl++){var blade=P(b,bx(0.03,0.62,0.09),
        0x1f2937,0.66,0.24,sd*0.72);blade.rotation.x=bl*Math.PI/2+0.4;}
      P(b,cy(0.035,0.035,0.34,6),0x5a6b7a,0.25,-0.22,sd*0.3);
      P(b,cy(0.09,0.09,0.07,10),0x1f2937,0.25,-0.4,sd*0.3)
        .rotation.x=Math.PI/2;});
    var fin=P(b,bx(0.5,0.62,0.07),0x2456a6,-1.5,0.62,0);fin.rotation.z=0.35;
    P(b,bx(0.42,0.06,1.05),0x2456a6,-1.62,0.94,0); /* T-tail */
    P(b,cy(0.035,0.035,0.3,6),0x5a6b7a,0.95,-0.2,0);
    P(b,cy(0.08,0.08,0.07,10),0x1f2937,0.95,-0.37,0).rotation.x=Math.PI/2;
    return b;}
  /* Penangkaran Hiu: two sea-pen enclosures + turtle pool on
     Menjangan Besar north shore, timber walkway, blacktips dorsal-up */
  B.sharkpool=function(lod,seed){var g=G();
    pad(g,3.0,2.85,WATER(0x12809c),seed);
    var reef=P(g,cy(2.6,2.78,0.1,lod===0?44:24),WATER(0x54d8dc),0,0.13,0);
    reef.scale.set(1.08,1,0.92);
    var sand=P(g,cy(1.85,2.0,0.16,lod===0?40:22),0xfff3d6,0.25,0.22,0.75);
    sand.scale.set(0.95,1,1.18); /* pale N-S island, forked south */
    var sand2=P(g,cy(0.95,1.05,0.14,lod===0?28:16),0xffffff,-0.55,0.2,1.95);
    sand2.scale.set(0.9,1,1.1);
    hill(g,1.35,0.85,1.5,0x6fbf58,lod===0?36:18,seed+1,0.35,0.95,0.2)
      .position.y=0.26; /* scrub cap */
    hill(g,0.9,0.6,1.0,0x5da854,lod===0?30:15,seed+2,-0.25,1.55,0.2)
      .position.y=0.3;
    K.trees(g,[[0.9,0.55,0.8,0,0.75],[-0.35,0.85,0.75,0,0.8],
      [0.55,1.7,0.85,0,0.7],[1.15,1.45,0.7,0,0.6]],lod);
    /* two pens side by side on the north shore, facing town */
    var penCols=[WATER(0x7fe8dc),WATER(0x54d8dc)];
    [-0.92,0.92].forEach(function(px,pi){
      P(g,bx(1.62,0.1,1.5),penCols[pi],px,0.3,-1.35); /* pen water */
      /* timber walkway frame + rails */
      [[0,-0.82,1.86,0.24],[0,0.82,1.86,0.24],
       [-0.93,0,0.24,1.42],[0.93,0,0.24,1.42]].forEach(function(q){
        P(g,bx(q[2],0.09,q[3]),0xa8843e,px+q[0],0.48,-1.35+q[1]);});
      var posts=[];
      for(var i=0;i<(lod===0?18:10);i++){
        var t=i/((lod===0?18:10)-1),a=t*Math.PI*2;
        posts.push(mtx(px+Math.cos(a)*0.95,0.3,-1.35+Math.sin(a)*0.85,
          0,1));}
      inst(g,comp(function(n2){P(n2,cy(0.04,0.05,0.62,6),0x6b4423,0,0,0);}),
        posts);
      if(lod<2)for(var r2=0;r2<12;r2++){var ra=r2/12*Math.PI*2;
        P(g,cy(0.02,0.02,0.34,4),0x8a6a42,
          px+Math.cos(ra)*0.95,0.68,-1.35+Math.sin(ra)*0.85);}
      /* netting lattice under the walkway edge */
      if(lod===0)for(var ni=0;ni<14;ni++){
        var nx=px-0.78+ni*0.12;
        P(g,bx(0.025,0.34,0.025),0x3a4a52,nx,0.3,-2.14);
        P(g,bx(0.025,0.34,0.025),0x3a4a52,nx,0.3,-0.56);}});
    /* sharks: smaller/younger west pen, larger east pen */
    zShark(g,-1.15,0.36,-1.55,0.5,0.62,lod);
    zShark(g,-0.62,0.36,-1.1,2.6,0.58,lod);
    if(lod<2)zShark(g,-0.95,0.34,-1.05,-1.2,0.5,lod);
    zShark(g,0.72,0.38,-1.6,0.9,0.88,lod);
    zShark(g,1.22,0.38,-1.05,2.9,0.8,lod);
    if(lod<2)zShark(g,0.95,0.36,-1.35,-2.2,0.72,lod);
    /* turtle pool west + turtle + red starfish on the sand */
    var tp=P(g,cy(0.52,0.56,0.12,lod===0?26:15),WATER(0x7fe8dc),
      -2.05,0.3,-0.35);
    var tpr=new THREE.Mesh(tor(0.54,0.055,6,lod===0?30:18),cm(0xa8843e));
    tpr.rotation.x=Math.PI/2;tpr.position.set(-2.05,0.42,-0.35);g.add(tpr);
    zTurtle(g,-2.05,-0.35,0.8,0.72).position.y=0.34;
    zStarfish(g,1.55,0.34,0.15,0.9);
    if(lod<2)zStarfish(g,-1.35,0.32,0.55,0.7);
    /* entrance hut + sign, jetty north to the tour boats */
    K.house(g,1.95,-0.55,0.72,0.6,0.5,0xfff3e0,0x0e7c8c,-0.3,lod)
      .position.y=0.3;
    P(g,bx(0.85,0.3,0.06),0xffc531,1.55,0.95,-1.05);
    P(g,cy(0.035,0.045,0.75,6),0x6b4423,1.55,0.55,-1.05);
    var jet=P(g,bx(0.44,0.08,1.25),0xa8843e,0,0.4,-2.65);
    for(var jp=0;jp<5;jp++)P(g,cy(0.04,0.05,0.42,6),0x6b4423,
      jp%2?0.18:-0.18,0.2,-2.25-Math.floor(jp/2)*0.42);
    zBoats(g,lod,[[1.35,-2.55,0.5,0.78],[-1.5,-2.5,-0.5,0.72],
      [2.5,1.15,0.4,0.68]]);
    zCoral(g,lod,[[-2.35,1.15],[0.3,2.55],[2.35,-1.7]]);
    return{g:g,h:2.0,r:3.05};};
  /* Pulau Karimunjawa town: alun-alun, mosque, harbour SW,
     Express Bahari + Ro-Ro ferry, hill spine behind */
  B.karimunmain=function(lod,seed){var g=G();
    pad(g,3.0,2.85,0x8fd46a,seed);
    var sea=P(g,bx(6.2,0.1,2.3),WATER(0x12809c),-0.7,0.14,2.15);
    sea.rotation.y=0.22; /* harbour water SW */
    var bay=P(g,cy(2.45,2.6,0.09,lod===0?40:22),WATER(0x54d8dc),
      -0.7,0.18,1.95);bay.scale.set(1.15,1,0.62);bay.rotation.y=0.22;
    var town=P(g,cy(2.3,2.45,0.16,lod===0?40:22),0xe9e0b8,0.35,0.24,-0.35);
    town.scale.set(1.14,1,0.9); /* pale town patch */
    hill(g,1.9,1.15,1.25,0x3f8f46,lod===0?40:20,seed+1,0.9,-2.0,0.22)
      .position.y=0.14; /* forested hill spine behind town */
    hill(g,1.3,0.85,0.95,0x2f7d3e,lod===0?34:17,seed+2,-1.35,-1.9,0.22)
      .position.y=0.2;
    hill(g,0.95,0.7,0.8,0x4f9e4a,lod===0?30:15,seed+3,2.15,-1.35,0.2)
      .position.y=0.24;
    /* alun-alun square with big banyan */
    P(g,bx(1.35,0.07,1.15),0x9ad56b,0.25,0.36,0.15);
    var ban=G(g);ban.position.set(0.25,0.38,0.15);
    P(ban,cy(0.11,0.18,0.7,9),0x6b4a30,0,0.35,0);
    [[0,1.0,0,0.62],[0.42,0.85,0.18,0.44],[-0.4,0.88,-0.14,0.46]]
      .forEach(function(q,i){var c=P(ban,ic(q[3],lod===0?1:0),
        i%2?0x3c7a3a:0x2f6b33,q[0],q[1],q[2]);c.scale.y=0.58;});
    /* dense houses around the square, terracotta/zinc roofs */
    var cols=[0xfff3e0,0xffe0b2,0xe0f2fe,0xfce7f3,0xffffff,0xf3e5cf],
        roofs=[0xb65c3d,0x8a8f96,0xc94f2e,0x0e7c8c];
    var hn=lod===0?16:10;
    for(var hi=0;hi<hn;hi++){
      var ha=hi/hn*Math.PI*2+0.35,
          hx=0.3+Math.cos(ha)*(1.35+((hi*37)%10)/22),
          hz=-0.25+Math.sin(ha)*(1.05+((hi*29)%10)/26);
      if(hz>1.05)continue; /* harbour clearing */
      if(Math.hypot(hx-1.75,hz+0.75)<0.85)continue; /* mosque clearing */
      K.house(g,hx,hz,0.52,0.44,0.4+(hi%3)*0.15,cols[hi%6],
        roofs[hi%4],-ha+Math.PI/2,lod).position.y=0.3;}
    /* mosque + minaret cue east of the square */
    var mq=G(g);mq.position.set(1.8,0.3,-0.8);
    P(mq,bx(0.95,0.55,0.95),0xffffff,0,0.28,0);
    P(mq,bx(1.08,0.1,1.08),0xe9e4d8,0,0.6,0);
    var dome=P(mq,sp(0.42,lod===0?22:13,lod===0?15:8),0x0a6b3c,0,0.82,0);
    dome.scale.y=0.95;
    P(mq,co(0.09,0.34,10),GOLD,0,1.38,0);
    P(mq,cy(0.09,0.12,1.5,9),0xffffff,0.68,0.75,-0.45);
    P(mq,cy(0.16,0.16,0.12,10),0x0a6b3c,0.68,1.32,-0.45);
    P(mq,co(0.15,0.42,10),0x0a6b3c,0.68,1.68,-0.45);
    /* concrete pier SW + fast boat + Ro-Ro ferry + tour boats */
    var pier=P(g,bx(0.5,0.1,1.9),0x9aa0a3,-1.15,0.34,1.65);
    pier.rotation.y=0.3;
    P(g,bx(0.95,0.36,0.66),0xe9e4d8,-0.75,0.48,0.95);
    P(g,bx(1.05,0.08,0.76),0x0e7c8c,-0.75,0.7,0.95);
    zFastBoat(g,-2.15,1.95,0.45,0.95,lod);
    zFerry(g,0.75,2.45,-0.25,1.05,lod);
    zBoats(g,lod,[[-2.55,0.9,0.5,0.7],[2.35,1.7,-0.4,0.66],
      [1.95,2.5,0.2,0.6]]);
    zPalms(g,lod,[[-2.3,-0.5,0.82],[2.45,0.35,0.8],[-1.15,0.85,0.72]]);
    K.scatterTrees(g,lod===0?20:11,2.5,1.15,function(x,z){
      return z>-1.15;},seed+4,lod,0,0.85);
    return{g:g,h:3.1,r:3.05};};
  /* Bukit Love: terraced viewpoint, LOVE letters to the sea,
     gazebo + swing; Joko Tuo whale skeleton + giant tasbih knoll */
  B.bukitlove=function(lod,seed){var g=G();
    pad(g,3.0,2.85,0x7cc96a,seed);
    P(g,bx(6.2,0.1,1.9),WATER(0x2ec4b6),0,0.13,2.35); /* sea south */
    hill(g,2.35,1.55,1.95,0x4f9e4a,lod===0?42:21,seed+1,-0.45,-0.55,0.2)
      .position.y=0.1;
    hill(g,1.6,1.15,1.35,0x3f8f46,lod===0?36:18,seed+2,-0.7,-0.85,0.2)
      .position.y=0.55;
    /* terraces stepping down toward the sea */
    [[1.75,0.72,0.35],[1.4,1.08,-0.05],[1.05,1.42,-0.45]].forEach(function(q){
      var t=P(g,cy(q[0],q[0]+0.12,0.14,lod===0?34:19),0xd9c9a8,
        -0.55,q[1],q[2]);t.scale.z=0.82;});
    zLoveLetters(g,-0.55,1.62,0.62,1.05);
    /* gazebo + photo swing on the top terrace */
    var gz=G(g);gz.position.set(-1.85,1.45,-0.75);
    [[-0.32,-0.32],[0.32,-0.32],[-0.32,0.32],[0.32,0.32]].forEach(function(q){
      P(gz,cy(0.04,0.05,0.62,6),0x6b4423,q[0],0.31,q[1]);});
    P(gz,bx(0.85,0.08,0.85),0xa8843e,0,0.05,0);
    P(gz,co(0.68,0.52,lod===0?20:12),0x8a6a42,0,0.92,0);
    var sw=G(g);sw.position.set(0.55,1.42,-0.7);sw.rotation.y=-0.4;
    [-0.42,0.42].forEach(function(sx){
      var leg=P(sw,cy(0.035,0.045,0.95,6),0x6b4423,sx,0.47,0);
      leg.rotation.z=sx>0?-0.18:0.18;});
    P(sw,cy(0.03,0.03,1.0,6),0x8a6a42,0,0.95,0).rotation.z=Math.PI/2;
    [-0.22,0.22].forEach(function(sx){
      P(sw,cy(0.015,0.015,0.55,4),0xe9e4d8,sx,0.66,0);});
    P(sw,bx(0.58,0.06,0.24),0xc94f2e,0,0.36,0);
    /* steps up from the south */
    var steps=lod===0?16:9,sm=[];
    for(var i=0;i<steps;i++){var t=i/(steps-1);
      sm.push(mtx(-0.55+Math.sin(t*6)*0.3,0.35+t*1.15,1.85-t*1.7,0.7,1));}
    inst(g,comp(function(n2){P(n2,bx(0.4,0.07,0.26),0xe8dcc0,0,0,0);}),sm);
    /* Joko Tuo knoll east: whale ribs + skull + giant tasbih ring */
    hill(g,1.05,0.85,0.95,0x5da854,lod===0?30:15,seed+3,1.95,-0.35,0.2)
      .position.y=0.15;
    var sk=G(g);sk.position.set(1.95,0.98,-0.35);sk.rotation.y=0.5;
    P(sk,bx(0.09,0.09,1.25),0xf3efe6,0,0.32,0); /* spine */
    for(var ri=0;ri<(lod===0?7:5);ri++){
      var rt2=ri/((lod===0?7:5)-1),rr2=0.42*(1-Math.abs(rt2-0.45)*0.9);
      var rib=new THREE.Mesh(tor(rr2,0.032,5,lod===0?22:13,Math.PI),
        cm(0xf3efe6));
      rib.position.set(0,0.05,-0.52+rt2*1.05);sk.add(rib);}
    var skull=P(sk,sp(0.24,lod===0?16:9,lod===0?12:7),0xf3efe6,0,0.22,0.78);
    skull.scale.set(0.85,0.75,1.5);
    var beads=[];
    for(var bi=0;bi<(lod===0?26:16);bi++){
      var ba=bi/(lod===0?26:16)*Math.PI*2;
      beads.push(mtx(2.55+Math.cos(ba)*0.42,1.55+Math.sin(ba)*0.42,
        0.72,0,1));}
    inst(g,comp(function(n2){P(n2,sp(0.075,10,8),0x8a5a35,0,0,0);}),beads);
    P(g,cy(0.035,0.045,1.15,6),0x6b4423,2.55,0.75,0.72);
    P(g,co(0.11,0.34,8),0xc94f2e,2.55,0.95,0.72); /* tassel */
    K.trees(g,[[-2.35,0.65,0.85,0,0.35],[1.25,0.95,0.8,0,0.4],
      [-1.7,-1.85,0.9,0,0.55],[0.85,-1.95,0.85,0,0.5]],lod);
    zBoats(g,lod,[[-2.35,2.35,0.5,0.7],[2.35,2.45,-0.4,0.66]]);
    return{g:g,h:3.3,r:3.05};};
  /* Tanjung Gelam: white spit, rocky cape, palms leaning hard
     over the water, sunset disc west */
  B.tanjunggelam=function(lod,seed){var g=G();
    pad(g,3.0,2.85,WATER(0x12809c),seed);
    var reef=P(g,cy(2.6,2.78,0.1,lod===0?44:24),WATER(0x54d8dc),0,0.13,0);
    reef.scale.set(1.1,1,0.9);
    var halo=P(g,cy(2.15,2.3,0.08,lod===0?40:22),WATER(0x9fe8d8),
      -0.3,0.19,0.25);halo.scale.set(1.12,1,0.88);
    /* sunset disc low in the west + glitter path */
    var sun=P(g,cy(0.62,0.62,0.06,lod===0?30:17),0xffb03a,-2.72,1.05,-0.9);
    sun.rotation.z=Math.PI/2;sun.rotation.y=0.5;
    var sun2=P(g,cy(0.44,0.44,0.07,lod===0?26:15),0xffd76a,-2.7,1.05,-0.88);
    sun2.rotation.z=Math.PI/2;sun2.rotation.y=0.5;
    /* white sand spit curving west, green backshore east */
    for(var i=0;i<(lod===0?11:8);i++){var t=i/((lod===0?11:8)-1);
      var disc=P(g,cy(0.72,0.82,0.13,lod===0?26:15),
        i%3?0xffffff:0xfff3d6,1.55-t*3.1,0.28,0.75-Math.sin(t*2.2)*0.85);
      disc.scale.set(1.3,1,0.78);disc.rotation.y=t*0.7;}
    hill(g,1.55,0.8,1.25,0x5da854,lod===0?34:17,seed+1,1.65,-0.75,0.2)
      .position.y=0.24;
    /* rocky cape tip */
    [[-1.95,-0.55,0.55],[-1.55,-0.95,0.42],[-2.3,-0.15,0.38],
     [-1.2,-0.6,0.3]].forEach(function(q,i){
      var rock=P(g,dd(q[2]),i%2?0x8a8f96:0x6e7a80,q[0],0.42,q[1]);
      rock.scale.y=0.75;rock.rotation.y=i*1.3;});
    /* the famous leaning palms over the water (lean west) */
    [[0.35,0.55,0.95,0.78],[-0.45,0.25,0.9,0.88],[-1.15,-0.05,0.82,0.95]]
      .forEach(function(q){
        var palm=K.palm(g,q[0],q[1],q[2],lod,q[3]);
        palm.rotation.y=Math.PI;palm.position.y=0.32;});
    zPalms(g,lod,[[1.25,0.75,0.85],[1.95,0.1,0.8],[0.95,-1.35,0.78]]);
    K.house(g,1.85,-1.15,0.66,0.54,0.44,0xfff3e0,0x8a6a42,0.4,lod)
      .position.y=0.42; /* beach warung */
    K.umbrella(g,-0.15,1.05,0xff5a3c);
    K.umbrella(g,0.75,1.25,0xffc531);
    if(lod<2){P(g,sp(0.09,8,6),0xd9a077,-1.35,0.42,1.35);
      P(g,bx(0.34,0.05,0.14),0x12b5a5,-1.35,0.36,1.35);} /* snorkeller */
    zCoral(g,lod,[[-2.3,1.35],[0.2,2.15],[2.3,1.45],[-0.9,-1.9]]);
    zBoats(g,lod,[[2.5,2.05,0.5,0.74],[-2.45,1.95,-0.5,0.68]]);
    return{g:g,h:2.6,r:3.05};};
  /* Menjangan Kecil: resort cottages, gazebos, swing, Nemo reef */
  B.menjankecil=function(lod,seed){var g=G();zReefBase(g,lod,seed,1.95,0.92);
    var sand=P(g,cy(1.55,1.68,0.16,lod===0?38:21),0xffffff,-0.15,0.3,-0.1);
    sand.scale.set(0.92,1,1.22); /* N-S white island */
    hill(g,1.15,0.62,1.45,0x5da854,lod===0?32:16,seed+1,-0.3,-0.35,0.18)
      .position.y=0.34;
    [[-0.85,-1.05],[0.35,-0.95],[-0.95,0.25],[0.3,0.55],[-0.45,1.15]]
      .forEach(function(q,i){
        K.house(g,q[0],q[1],0.58,0.48,0.42,
          [0xfff3e0,0xffe0b2,0xffffff,0xfce7f3,0xfff3e0][i],0x8a6a42,
          (i-2)*0.35,lod).position.y=0.44;}); /* thatch cottages */
    [[1.05,-0.35],[0.95,0.95]].forEach(function(q){
      var gz=G(g);gz.position.set(q[0],0.36,q[1]);
      [[-0.26,-0.26],[0.26,-0.26],[-0.26,0.26],[0.26,0.26]]
        .forEach(function(p2){P(gz,cy(0.035,0.045,0.55,6),0x6b4423,
          p2[0],0.27,p2[1]);});
      P(gz,co(0.58,0.46,lod===0?18:11),0x8a6a42,0,0.8,0);});
    /* swing over the shallows east */
    var sw=G(g);sw.position.set(1.75,0.3,0.25);sw.rotation.y=Math.PI/2;
    [-0.4,0.4].forEach(function(sx){
      P(sw,cy(0.035,0.045,1.0,6),0x6b4423,sx,0.5,0);});
    P(sw,cy(0.03,0.03,0.95,6),0x8a6a42,0,1.0,0).rotation.z=Math.PI/2;
    [-0.2,0.2].forEach(function(sx){
      P(sw,cy(0.015,0.015,0.55,4),0xe9e4d8,sx,0.7,0);});
    P(sw,bx(0.54,0.06,0.22),0xa8843e,0,0.4,0);
    zPalms(g,lod,[[-1.45,-1.25,0.88],[0.75,-1.55,0.85],[-1.55,0.95,0.85],
      [0.65,1.55,0.8]]);
    /* reef ring: table + brain coral, anemone with clownfish */
    [[-2.05,1.35],[0.1,2.2],[2.15,1.55],[-2.2,-0.85],[1.95,-1.65]]
      .forEach(function(q,i){
        var table=P(g,cy(0.34,0.16,0.22,lod===0?18:10),
          [0xa78bfa,0xff8a3c,0x8a6a8f,0xff4d6d,0xffc531][i],q[0],0.36,q[1]);
        P(g,ic(0.2,lod===0?1:0),0x9a7b4f,q[0]+0.42,0.32,q[1]+0.18);});
    var anem=P(g,sp(0.3,lod===0?16:9,lod===0?12:7),0xb565d8,1.35,0.34,1.95);
    anem.scale.y=0.55;
    if(lod<2)for(var ti=0;ti<10;ti++){var ta=ti/10*Math.PI*2;
      P(g,co(0.045,0.24,5),0xd8a7f0,1.35+Math.cos(ta)*0.2,0.52,
        1.95+Math.sin(ta)*0.2);}
    zClownfish(g,1.15,0.62,1.8,0.6,0.85);
    zClownfish(g,1.6,0.58,2.1,2.8,0.7);
    if(lod<2)zClownfish(g,1.35,0.72,1.95,-1.1,0.6);
    if(lod<2){P(g,sp(0.09,8,6),0xd9a077,-1.15,0.44,1.95);
      P(g,bx(0.34,0.05,0.14),0xff5a3c,-1.15,0.38,1.95);}
    zTurtle(g,-1.85,1.9,2.2,0.8).position.y=0.2;
    zBoats(g,lod,[[2.5,-0.65,0.5,0.74],[-2.45,-1.65,-0.5,0.68]]);
    return{g:g,h:2.2,r:3.05};};
  /* Cemara Besar: dense casuarina cap, huge white apron, no
     buildings, boat standing off in the shallows */
  B.cemarabesar=function(lod,seed){var g=G(),r=rng(seed||31);
    pad(g,3.0,2.85,WATER(0x12809c),seed);
    var reef=P(g,cy(2.65,2.82,0.1,lod===0?44:24),WATER(0x54d8dc),0,0.13,0);
    reef.scale.set(1.1,1,0.9);
    var apron=P(g,cy(2.3,2.45,0.14,lod===0?42:23),0xffffff,-0.25,0.24,-0.1);
    apron.scale.set(1.12,1,0.88); /* wide gosong apron */
    var inner=P(g,cy(1.55,1.68,0.16,lod===0?38:21),0xfff3d6,-0.35,0.32,-0.2);
    inner.scale.set(1.08,1,0.9);
    hill(g,1.25,0.5,1.05,0x3f7d52,lod===0?32:16,seed+1,-0.4,-0.25,0.16)
      .position.y=0.36;
    var trees=[],tn=lod===0?44:lod===1?26:12;
    for(var i=0;i<tn;i++){var a=r()*Math.PI*2,d=Math.sqrt(r())*1.15;
      trees.push([-0.4+Math.cos(a)*d*1.1,-0.25+Math.sin(a)*d*0.9,
        0.62+r()*0.4,0.42]);}
    zCasuarinas(g,lod,trees);
    /* sand spit trailing east, reef dots in the shallows */
    var spit=P(g,cy(0.85,0.95,0.1,26),0xffffff,2.05,0.26,0.75);
    spit.scale.set(1.4,1,0.55);spit.rotation.y=-0.5;
    zCoral(g,lod,[[-2.35,1.45],[0.5,2.25],[2.4,-1.35],[-1.9,-1.95]]);
    /* anchored boat standing off east: shallows keep it out */
    zBoats(g,lod,[[2.55,0.35,0.5,0.8],[-2.5,1.15,-0.5,0.66]]);
    P(g,sp(0.11,9,7),0xff5a3c,1.85,0.34,-0.55); /* mooring buoy */
    return{g:g,h:2.5,r:3.05};};
  /* Cemara Kecil + Gosong: smaller casuarina cap, picnic shelter,
     treeless low-tide crescent NE */
  B.cemarakecil=function(lod,seed){var g=G(),r=rng(seed||37);
    pad(g,3.0,2.85,WATER(0x12809c),seed);
    var reef=P(g,cy(2.6,2.78,0.1,lod===0?44:24),WATER(0x54d8dc),0,0.13,0);
    reef.scale.set(1.1,1,0.9);
    var apron=P(g,cy(1.9,2.05,0.14,lod===0?40:22),0xffffff,-0.65,0.24,0.25);
    apron.scale.set(1.1,1,0.9);
    var inner=P(g,cy(1.2,1.32,0.16,lod===0?36:20),0xfff3d6,-0.75,0.32,0.15);
    inner.scale.set(1.05,1,0.92);
    hill(g,0.95,0.42,0.85,0x3f7d52,lod===0?30:15,seed+1,-0.8,0.05,0.16)
      .position.y=0.36;
    var trees=[],tn=lod===0?28:lod===1?17:9;
    for(var i=0;i<tn;i++){var a=r()*Math.PI*2,d=Math.sqrt(r())*0.88;
      trees.push([-0.8+Math.cos(a)*d*1.05,0.05+Math.sin(a)*d*0.88,
        0.58+r()*0.36,0.42]);}
    zCasuarinas(g,lod,trees);
    /* picnic shelter + BBQ table on the south beach */
    var sh=G(g);sh.position.set(-0.35,0.38,1.35);sh.rotation.y=0.3;
    [[-0.34,-0.3],[0.34,-0.3],[-0.34,0.3],[0.34,0.3]].forEach(function(q){
      P(sh,cy(0.04,0.05,0.6,6),0x6b4423,q[0],0.3,q[1]);});
    P(sh,co(0.72,0.48,lod===0?18:11),0x8a6a42,0,0.84,0);
    P(sh,bx(0.62,0.07,0.4),0xa8843e,0,0.32,0);
    P(sh,bx(0.62,0.06,0.16),0xa8843e,0,0.18,0.34);
    P(sh,bx(0.3,0.16,0.24),0x334155,0.55,0.24,0.25); /* grill */
    K.umbrella(g,-1.55,1.25,0x12b5a5);
    /* Gosong Cemara: treeless white crescent, only at low tide */
    for(var gi=0;gi<(lod===0?10:7);gi++){
      var gt=gi/((lod===0?10:7)-1),ga=-1.15+gt*2.3;
      var disc=P(g,cy(0.5,0.58,0.11,lod===0?22:13),0xffffff,
        1.55+Math.sin(ga)*1.25,0.3,-1.05+Math.cos(ga)*0.72);
      disc.scale.set(1.3,1,0.7);disc.rotation.y=ga;}
    K.flag(g,1.55,-1.75,0.95,0xffc531);
    zCoral(g,lod,[[-2.35,-1.15],[0.35,2.3],[2.45,1.15]]);
    if(lod<2){P(g,sp(0.09,8,6),0xd9a077,0.85,0.42,1.75);
      P(g,bx(0.34,0.05,0.14),0xffc531,0.85,0.36,1.75);}
    zBoats(g,lod,[[2.5,0.55,0.5,0.76],[-2.5,1.85,-0.5,0.68]]);
    return{g:g,h:2.3,r:3.05};};
  /* Kemujan mangrove: sinuous boardwalk on stilts, shelters,
     multi-level viewing tower, mudflat channel */
  B.kemujanmangrove=function(lod,seed){var g=G(),r=rng(seed||41);
    pad(g,3.0,2.85,0x6b7a52,seed);
    var mud=P(g,cy(2.55,2.7,0.12,lod===0?42:23),0x8a7355,0,0.2,0);
    mud.scale.set(1.12,1,0.9); /* brown mudflat */
    var chan=P(g,bx(5.6,0.09,1.15),WATER(0x2ec4b6),0,0.28,1.55);
    chan.rotation.y=0.18; /* channel south */
    var trees=[],tn=lod===0?48:lod===1?28:13;
    for(var i=0;i<tn;i++){var a=r()*Math.PI*2,d=0.55+Math.sqrt(r())*1.95,
        tx=Math.cos(a)*d*1.12,tz=Math.sin(a)*d*0.88-0.25;
      if(Math.abs(tz-Math.sin(tx*1.15)*0.85+0.15)<0.5)continue;
      trees.push([tx,tz,0.7+r()*0.45,0.24]);}
    zMangroves(g,lod,trees);
    /* sinuous boardwalk: instanced planks + posts along an S */
    var planks=[],posts=[],pn=lod===0?42:26;
    for(var pi=0;pi<pn;pi++){var t=pi/(pn-1),
        px=-2.45+t*4.35,pz=Math.sin(t*Math.PI*2.1)*0.85-0.15;
      planks.push(mtx(px,0.78,pz,-Math.cos(t*Math.PI*2.1)*0.55,1));
      if(pi%3===0){posts.push(mtx(px-0.24,0.4,pz,0,1));
        posts.push(mtx(px+0.24,0.4,pz,0,1));}}
    inst(g,comp(function(n2){
      P(n2,bx(0.34,0.07,0.62),0xa8843e,0,0,0);
      P(n2,bx(0.34,0.05,0.08),0x8a6a42,0,0.3,-0.3);
      P(n2,cy(0.025,0.025,0.3,4),0x6b4423,-0.14,0.15,-0.3);
      P(n2,cy(0.025,0.025,0.3,4),0x6b4423,0.14,0.15,-0.3);}),planks);
    inst(g,comp(function(n2){P(n2,cy(0.04,0.05,0.8,6),0x5c4630,0,0,0);}),
      posts);
    /* two shelters along the walk */
    [[-1.35,0.62],[0.75,-0.95]].forEach(function(q){
      var sh=G(g);sh.position.set(q[0],0.82,q[1]);
      [[-0.34,-0.3],[0.34,-0.3],[-0.34,0.3],[0.34,0.3]].forEach(function(p2){
        P(sh,cy(0.04,0.05,0.62,6),0x6b4423,p2[0],0.31,p2[1]);});
      P(sh,co(0.72,0.5,lod===0?18:11),0x8a6a42,0,0.88,0);
      P(sh,bx(0.8,0.07,0.7),0xa8843e,0,0.04,0);});
    /* information hut at the west entrance */
    K.house(g,-2.45,0.95,0.72,0.6,0.5,0xfff3e0,0x0a6b3c,0.35,lod)
      .position.y=0.3;
    /* multi-level viewing tower at the east end */
    var tw=G(g);tw.position.set(2.15,0.24,-0.35);
    [[-0.42,-0.42],[0.42,-0.42],[-0.42,0.42],[0.42,0.42]].forEach(function(q){
      var leg=P(tw,cy(0.05,0.065,2.5,7),0x6b4423,q[0]*0.82,1.25,q[1]*0.82);
      leg.rotation.z=-q[0]*0.16;leg.rotation.x=q[1]*0.16;});
    [0.85,1.65,2.45].forEach(function(ly,li){
      var deckS=1.15-li*0.14;
      P(tw,bx(deckS,0.09,deckS),0xa8843e,0,ly,0);
      if(lod<2)for(var rp=0;rp<10;rp++){var ra=rp/10*Math.PI*2;
        P(tw,cy(0.02,0.02,0.34,4),0x8a6a42,
          Math.cos(ra)*deckS*0.48,ly+0.2,Math.sin(ra)*deckS*0.48);}});
    P(tw,co(0.78,0.62,lod===0?20:12),0x8a6a42,0,3.05,0);
    P(tw,sp(0.08,9,7),GOLD,0,3.44,0);
    var stair=[];
    for(var si=0;si<(lod===0?14:8);si++){var st2=si/((lod===0?14:8)-1);
      stair.push(mtx(1.35-st2*0.75,0.85+st2*1.55,0.35-st2*0.55,0.6,1));}
    inst(g,comp(function(n2){P(n2,bx(0.42,0.07,0.28),0xc9a86a,0,0,0);}),
      stair);
    zBoats(g,lod,[[-1.65,2.35,0.4,0.7],[1.85,2.45,-0.4,0.66]]);
    return{g:g,h:3.7,r:3.05};};
  /* Dewadaru Airport: NW-SE runway, terminal, ATR turboprop,
     windsock on flat Kemujan scrub */
  B.dewadaru=function(lod,seed){var g=G();
    pad(g,3.0,2.85,0xa8c66a,seed);
    var scrub=P(g,cy(2.55,2.7,0.14,lod===0?42:23),0x9fbf5e,0,0.22,0);
    scrub.scale.set(1.12,1,0.9); /* yellow-green scrub */
    P(g,bx(1.7,0.09,5.4),WATER(0x54d8dc),2.75,0.16,0); /* sea east */
    var rw=G(g);rw.rotation.y=0.62; /* runway NW-SE */
    P(rw,bx(4.9,0.09,0.78),0x4a4f55,0,0.34,0);
    P(rw,bx(4.9,0.1,0.07),0xffffff,0,0.35,-0.36);
    P(rw,bx(4.9,0.1,0.07),0xffffff,0,0.35,0.36);
    for(var di=0;di<8;di++)
      P(rw,bx(0.34,0.1,0.09),0xffffff,-2.05+di*0.59,0.36,0);
    [-2.28,2.28].forEach(function(tx){
      for(var ti=0;ti<4;ti++)
        P(rw,bx(0.3,0.1,0.09),0xffffff,tx,0.36,-0.24+ti*0.16);});
    P(rw,bx(1.5,0.08,0.95),0x9aa0a3,0.55,0.33,1.0); /* apron */
    /* small terminal + tower south of the strip */
    var tm=G(g);tm.position.set(-0.55,0.3,1.65);tm.rotation.y=0.62;
    P(tm,bx(1.5,0.52,0.72),0xffffff,0,0.26,0);
    P(tm,bx(1.66,0.09,0.88),0x0e7c8c,0,0.57,0);
    P(tm,bx(1.3,0.2,0.05),0x123a5e,0,0.34,-0.38);
    P(tm,cy(0.11,0.14,1.05,9),0xe9e4d8,0.95,0.52,0);
    P(tm,cy(0.24,0.24,0.3,lod===0?14:9),0x123a5e,0.95,1.18,0);
    P(tm,co(0.3,0.26,10),0x0e7c8c,0.95,1.46,0);
    /* parked ATR-type turboprop on the apron */
    var plane=zATR(g,0.95,0.95,0.62+0.35,0.92,lod);
    plane.position.y=0.72;
    /* windsock */
    P(g,cy(0.03,0.04,1.15,6),0xe9e4d8,-1.95,0.85,-1.15);
    var sock=P(g,co(0.14,0.62,lod===0?12:8),0xff8a3c,-1.68,1.38,-1.15);
    sock.rotation.z=Math.PI/2.25;
    var sock2=P(g,co(0.1,0.3,10),0xffffff,-1.42,1.3,-1.15);
    sock2.rotation.z=Math.PI/2.25;
    /* fence posts + scrub trees clear of the strip */
    var fence=[];
    for(var fi=0;fi<(lod===0?22:13);fi++){
      var ft=fi/((lod===0?22:13)-1);
      fence.push(mtx(-2.5+ft*5.0,0.45,-1.85+ft*1.1,0,1));}
    inst(g,comp(function(n2){P(n2,cy(0.03,0.04,0.5,5),0x8a8f96,0,0,0);}),
      fence);
    K.trees(g,[[-2.35,0.85,0.8,0,0.3],[2.05,-1.75,0.78,0,0.3],
      [-1.35,-2.05,0.72,0,0.3],[1.55,2.05,0.75,0,0.3]],lod);
    zPalms(g,lod,[[-2.5,-0.65,0.8],[2.35,1.35,0.76]]);
    return{g:g,h:2.6,r:3.05};};

  /* ---- Ziarah Wali Songo (Pantura research 2026-12-24): tomb+mosque pairs,
     tiered tajug, gapura, porcelain plates, NO onion domes on historic cores ---- */
  function porcelain(g,x,y,z,n,lod,ry){for(var i=0;i<n;i++){var d=P(g,cy(0.09,0.09,0.025,lod===0?14:8),
      i%2?0x2b5ea7:0xf4f8ff,x+(i-(n-1)/2)*0.24,y,z,ry||0,Math.PI/2);
    if(lod===0)P(g,cy(0.045,0.045,0.03,10),0x2b5ea7,x+(i-(n-1)/2)*0.24,y,z+0.005,ry||0,Math.PI/2);}}
  function kelambu(g,x,y,z,s){P(g,bx(0.85*s,0.5*s,0.85*s),0xfdfaf2,x,y+0.25*s,z);
    P(g,bx(0.9*s,0.09*s,0.9*s),0x0a6b3c,x,y+0.53*s,z);}
  /* 2 Malik Ibrahim: wooden-pillared cungkup, 2-tier terracotta roof upturned
     ends, cream vent-slit wall, white paduraksa, marble Gujarati headstones */
  B.malikibrahim=function(lod,seed){var g=G();
    pad(g,2.5,2.25,0xbfe3a8,seed);P(g,bx(4.3,0.06,3.8),0xe9e4d8,0,0.14,0);
    var gp=K.gapura(g,0.8,0xf4efe3,lod,false);gp.position.set(0,0.14,1.6);
    var cg=G(g);cg.position.set(-0.35,0.16,-0.45);
    P(cg,bx(1.9,0.14,1.9),0xffffff,0,0.07,0);
    var n=lod===0?4:3;for(var i=0;i<n;i++)for(var j=0;j<n;j++)
      if(i===0||j===0||i===n-1||j===n-1)
        P(cg,cy(0.045,0.045,0.85,7),0x6b4423,(i/(n-1)-0.5)*1.55,0.55,(j/(n-1)-0.5)*1.55);
    P(cg,bx(1.7,0.55,0.08),0xf6efdd,0,0.42,-0.82);
    if(lod<2)for(var v=0;v<7;v++)P(cg,bx(0.06,0.34,0.03),0x8a6a4a,-0.66+v*0.22,0.42,-0.77);
    /* two-tier terracotta roof, upturned corner ends */
    [[2.35,0.98],[1.55,1.42]].forEach(function(q,ti){
      var rf=P(cg,new THREE.ConeGeometry(q[0]*0.74,0.55,4),ti?0xc75b39:0xb84a2b,0,q[1]+0.27,0,Math.PI/4);
      rf.scale.z=0.92;P(cg,bx(q[0]*1.02,0.06,q[0]*0.94),0x8a3a2c,0,q[1],0);
      [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(c){
        var up=P(cg,co(0.09,0.34,6),0xd96b4a,c[0]*q[0]*0.5,q[1]+0.14,c[1]*q[0]*0.46);
        up.rotation.z=-c[0]*0.55;up.rotation.x=c[1]*0.55;});});
    P(cg,cy(0.04,0.07,0.3,8),0x1f6f50,0,2.15,0);P(cg,sp(0.07,8,6),GOLD,0,2.36,0);
    kelambu(cg,0,0.14,0,1);
    /* enlarged inset: white marble ship-keel headstones in a row */
    if(lod<2)for(var h2=0;h2<3;h2++){var hs=G(g);hs.position.set(1.35,0.16,-0.9+h2*0.75);
      P(hs,bx(0.55,0.1,0.4),0xe5e0d3,0,0.05,0);
      var st=P(hs,sp(0.3,lod===0?14:9,9),0xfdfdf8,0,0.42,0);st.scale.set(0.28,1.25,0.75);
      P(hs,bx(0.03,0.5,0.34),0xd9d2c3,0.07,0.42,0);
      if(lod===0)for(var ln=0;ln<4;ln++)P(hs,bx(0.02,0.035,0.22-ln*0.03),0x9aa3ad,0.09,0.62-ln*0.13,0);}
    [[-1.85,0.9],[1.85,1.15],[-1.9,-1.35]].forEach(function(q,qi){
      var t=G(g);t.position.set(q[0],0.14,q[1]);
      var tr=P(t,cy(0.04,0.06,0.55,7),0x8b6b4a,0,0.27,0);tr.rotation.z=0.22;
      P(t,ic(0.34,1),0x5cc45a,0.12,0.72,0);
      if(lod<2)for(var f=0;f<5;f++)P(t,sp(0.055,7,6),f%2?0xffffff:0xffd1dc,
        0.12+(f%3-1)*0.24,0.86,((f/3)|0)*0.24-0.12);});
    return{g:g,h:2.75,r:2.5};};
  /* 6 Kalijaga Kadilangu: winged-mustaka cungkup + small tiered mosque,
     tambak checkerboard plain */
  B.kalijaga=function(lod,seed){var g=G();
    pad(g,2.55,2.3,0xa8d88a,seed);
    if(lod<2)[[-1.9,1.35],[0.2,1.55],[1.95,1.3],[-2.0,-1.5],[2.0,-1.55]].forEach(function(q,i){
      P(g,bx(1.15,0.05,0.75),i%2?0x9fd8e8:0x7fc96a,q[0],0.15,q[1]);});
    P(g,bx(3.6,0.06,3.0),0xe9e4d8,0,0.16,-0.2);
    var gp=K.gapura(g,0.75,0xb84a2b,lod,true);gp.position.set(-0.5,0.16,1.3);
    var cg=G(g);cg.position.set(-0.65,0.18,-0.55);
    P(cg,bx(1.45,0.15,1.45),0xffffff,0,0.07,0);kelambu(cg,0,0.14,0,1.05);
    var nn=lod===0?4:2;for(var i=0;i<nn;i++)for(var j=0;j<nn;j++)
      if(i===0||j===0||i===nn-1||j===nn-1)
        P(cg,cy(0.04,0.04,0.8,6),0xf6f1e4,(i/(nn-1)-0.5)*1.25,0.54,(j/(nn-1)-0.5)*1.25);
    K.tajug(cg,1.6,3,0x2f2a26,0.92,lod);
    /* winged mustaka */
    [-1,1].forEach(function(sd){var w=P(cg,co(0.16,0.55,5),0xd9a441,sd*0.3,2.02,0);
      w.rotation.z=-sd*1.15;w.scale.z=0.35;});
    var mq=G(g);mq.position.set(1.35,0.18,-0.75);
    P(mq,bx(1.25,0.55,1.25),0xf3ecdf,0,0.27,0);
    if(lod<2)for(var d=0;d<3;d++)P(mq,bx(0.16,0.36,0.03),0x5b3a1e,-0.4+d*0.4,0.27,0.64);
    K.tajug(mq,1.7,3,0x4a3628,0.54,lod);
    porcelain(g,1.35,0.62,-0.1,lod===0?5:3,lod);
    if(lod<2)K.scatterTrees(g,lod===0?10:5,2.4,2.15,function(x,z){
      return Math.abs(x)<2.0&&Math.abs(z+0.2)<1.7;},seed,lod,0,0.12);
    return{g:g,h:2.9,r:2.55};};
  /* 8 Muria: big green cone back row, tomb on shoulder, 430-step stair ribbon */
  B.muria=function(lod,seed){var g=G();
    pad(g,2.65,2.4,0x8fd46a,seed);
    hill(g,2.5,2.6,2.1,0x3f9e4a,lod===0?36:18,seed,0,-0.85,0.12).position.y=0.08;
    hill(g,1.7,1.7,1.5,0x57b84a,lod===0?28:14,seed+2,-1.15,-0.35,0.16).position.y=0.08;
    if(lod<2){var cl=P(g,sp(0.85,12,8),0xffffff,0.55,2.75,-0.95);cl.scale.set(1.5,0.32,0.8);
      var cl2=P(g,sp(0.6,11,7),0xf4fbff,-0.75,2.45,-0.75);cl2.scale.set(1.4,0.3,0.75);}
    /* switchback stair ribbon Colo -> shoulder tomb */
    var steps=[],sn=lod===0?44:24;
    for(var i=0;i<sn;i++){var t=i/(sn-1);
      steps.push(mtx(Math.sin(t*Math.PI*3.2)*0.95*(1-t*0.55),0.22+t*1.55,1.95-t*2.35,
        Math.cos(t*Math.PI*3.2)*0.7,1));}
    inst(g,comp(function(n2){P(n2,bx(0.52,0.07,0.3),0xe8e1d3,0,0,0);}),steps);
    if(lod<2)for(var p2=0;p2<6;p2++){var tt=0.12+p2*0.15;
      P(g,sp(0.07,7,6),[0xff5a3c,0xffc531,0x12b5a5,0xffffff][p2%4],
        Math.sin(tt*Math.PI*3.2)*0.95*(1-tt*0.55),0.42+tt*1.55,1.95-tt*2.35);}
    var cg=G(g);cg.position.set(0.15,1.78,-0.55);
    P(cg,bx(1.3,0.14,1.3),0xffffff,0,0.07,0);kelambu(cg,0,0.13,0,0.95);
    K.tajug(cg,1.5,2,0x2f2a26,0.82,lod);
    var mq=G(g);mq.position.set(1.45,1.32,-0.95);
    P(mq,bx(1.0,0.48,1.0),0xf3ecdf,0,0.24,0);K.tajug(mq,1.3,2,0x4a3628,0.47,lod);
    /* gentong jar + village at foot */
    if(lod<2){P(g,cy(0.16,0.22,0.42,10),0x8a5a34,0.95,0.35,1.55);
      [[-1.8,1.7],[1.85,1.75],[-1.35,2.0]].forEach(function(q,i){
        K.house(g,q[0],q[1],0.8,0.65,0.5,0xfff3e0,[0xc2410c,0x0e7c8c,0xb84a2b][i],(i-1)*0.3,lod)
          .position.y=0.12;});
      K.scatterTrees(g,lod===0?26:12,2.5,2.25,function(x,z){
        return Math.abs(x)<0.75&&z>-0.6||Math.hypot(x-0.15,z+0.55)<1.0;},seed,lod,0.35,0.45);}
    return{g:g,h:3.6,r:2.65};};
  B.ampel=B.ampelmasjid;B.giri=B.sunangiri;B.bonang=B.sunanbonang;
  B.heha=B.viewpoint;B.obelix=B.viewpoint;B.seaview=B.beach2;B.ullen=B.museum;B.bhumi=B.flower;B.ibarbo=B.ferris;B.suraloka=B.flower;B.ledok=B.lake;
  B.indrayanti=B.beach;B.drini=B.island;B.wediombo=B.beach2;B.sadranan=B.snorkel;B.nglambor=B.snorkel;B.siung=B.beach2;B.ngobaran=B.beach2;
  /* ---------- build, bake, measure ---------- */
  function build(type,lod,seed){var f=B[type];if(!f)return null;HD=lod===0;TG={};var res;try{res=f(lod,seed||1);}finally{HD=false;}if(sfFlatten)sfFlatten(res.g);
    if(lod===2)res.g.traverse(function(o){if(o.isMesh&&!o.material.vertexColors&&!o.material.transparent){var c=o.material.color;o.material=cm(c?c.getHex():0xffffff);}});var obj=sfBake(res.g,{cast:!LOWFX&&lod<2});
    var tris=0,calls=0;obj.traverse(function(o){if(o.isMesh){calls++;var n=(o.geometry.index?o.geometry.index.count:o.geometry.attributes.position.count)/3;tris+=o.isInstancedMesh?n*o.count:n;}});
    obj.userData.h=res.h;obj.userData.r=res.r;obj.userData.tris=tris;obj.userData.calls=calls;return obj;}
  return{has:function(t){return !!B[t];},build:build,types:Object.keys(B),K:K,cm:cm};
};
