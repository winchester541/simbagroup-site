/* SimbaTourKit v1: shared detail kit for Simba Trip virtual tours.
   Loaded late (after tours.js) only by tours that use it. Global THREE (r186 IIFE).
   - Builder: merges parts into one vertex-coloured geometry (few draw calls)
   - trees: banyan (beringin), mango (pakel/kweni), ketapang, kelapa; 3 detail levels,
     close level built on demand; instanced; invisible low-poly shadow proxy
   - grass tufts: instanced, 3 levels by distance, placed only where the tour's mask says soil
   - fitted signs: text measured with the real font so it always fits the board; framed board,
     back side, posts; redrawn when the web font finishes loading
   - colliders: rect / circle / segment with one test function
   - mergeStatic: bakes static coloured meshes of a group into one mesh per shadow setting
   - ticker: per-frame hook without touching the shared tour engine
   Style: stylised, faceted (flatShading), bright flat colours, no photo textures. */
(function(){
"use strict";
var T=THREE,V=T.Vector3,PHONE=(window.innerWidth||1000)<760;
var K={version:1,phone:PHONE,stats:{built:{}},all:[]};
/* ---------- seeded random + value noise ---------- */
function rng(seed){var s=(typeof seed==="string"?hashStr(seed):seed)>>>0||1;
  return function(){s^=s<<13;s>>>=0;s^=s>>>17;s^=s<<5;s>>>=0;return (s>>>0)/4294967296;};}
function hashStr(t){var h=2166136261;for(var i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function h3(x,y,z){var n=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return n-Math.floor(n);}
function noise(x,y,z){var ix=Math.floor(x),iy=Math.floor(y),iz=Math.floor(z),fx=x-ix,fy=y-iy,fz=z-iz;
  fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);fz=fz*fz*(3-2*fz);
  function L(a,b,t){return a+(b-a)*t;}
  return L(L(L(h3(ix,iy,iz),h3(ix+1,iy,iz),fx),L(h3(ix,iy+1,iz),h3(ix+1,iy+1,iz),fx),fy),
           L(L(h3(ix,iy,iz+1),h3(ix+1,iy,iz+1),fx),L(h3(ix,iy+1,iz+1),h3(ix+1,iy+1,iz+1),fx),fy),fz);}
K.rng=rng;K.noise=noise;
/* ---------- builder: merged vertex-coloured geometry ---------- */
var _v=new V(),_n=new V(),_c=new T.Color(),_nm=new T.Matrix3();
function Builder(){this.p=[];this.n=[];this.c=[];this.i=[];this.v=0;}
Builder.prototype.add=function(geo,color,m,shade){
  var g=geo.index?geo:geo,P=g.attributes.position,N=g.attributes.normal,ix=g.index;
  if(!N){g.computeVertexNormals();N=g.attributes.normal;}
  m=m||new T.Matrix4();_nm.getNormalMatrix(m);
  var base=this.v;_c.set(color);
  for(var i=0;i<P.count;i++){
    _v.fromBufferAttribute(P,i);var ly=_v.y,lx=_v.x,lz=_v.z;_v.applyMatrix4(m);
    _n.fromBufferAttribute(N,i).applyMatrix3(_nm).normalize();
    this.p.push(_v.x,_v.y,_v.z);this.n.push(_n.x,_n.y,_n.z);
    var k=shade?shade(lx,ly,lz,_v):1;
    this.c.push(Math.min(1,_c.r*k),Math.min(1,_c.g*k),Math.min(1,_c.b*k));
  }
  if(ix){for(var j=0;j<ix.count;j++)this.i.push(base+ix.getX(j));}
  else for(var j2=0;j2<P.count;j2++)this.i.push(base+j2);
  this.v+=P.count;geo.dispose();return this;
};
Builder.prototype.tris=function(){return this.i.length/3;};
Builder.prototype.build=function(){
  var g=new T.BufferGeometry();
  g.setAttribute("position",new T.Float32BufferAttribute(this.p,3));
  g.setAttribute("normal",new T.Float32BufferAttribute(this.n,3));
  var cc=new Uint8Array(this.c.length);for(var i=0;i<cc.length;i++)cc[i]=Math.round(this.c[i]*255);
  g.setAttribute("color",new T.BufferAttribute(cc,3,true));
  g.setIndex(this.v>65535?new T.Uint32BufferAttribute(this.i,1):new T.Uint16BufferAttribute(this.i,1));
  g.computeBoundingBox();g.computeBoundingSphere();return g;
};
K.Builder=Builder;
var MAT={};
function mat(kind){
  if(MAT[kind])return MAT[kind];
  var m=new T.MeshStandardMaterial({vertexColors:true,roughness:kind.indexOf("leaf")===0?0.78:0.9,metalness:0,flatShading:true,
    side:kind==="leaf"?T.DoubleSide:T.FrontSide});
  if(kind==="shadow"){m=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false});}
  MAT[kind]=m;return m;}
K.mat=mat;
/* ---------- shape helpers (local space) ---------- */
function tubeGeo(pts,r0,r1,radial,bark,seedOff){
  /* pts: array of V3 along the axis, radius r0 at start to r1 at end; bark jitter */
  var n=pts.length,pos=[],idx=[],up=new V(0,1,0),t=new V(),b=new V(),nn=new V();
  for(var i=0;i<n;i++){
    var a=pts[Math.max(0,i-1)],c=pts[Math.min(n-1,i+1)];t.subVectors(c,a).normalize();
    nn.copy(Math.abs(t.y)>0.95?new V(1,0,0):up).cross(t).normalize();b.crossVectors(t,nn).normalize();
    var u=i/(n-1),r=r0+(r1-r0)*u;
    for(var k=0;k<radial;k++){
      var ang=k/radial*Math.PI*2,j=bark?1+(noise(k*0.9+seedOff,i*1.7,seedOff)-0.5)*bark:1;
      var ca=Math.cos(ang)*r*j,sa=Math.sin(ang)*r*j;
      pos.push(pts[i].x+nn.x*ca+b.x*sa,pts[i].y+nn.y*ca+b.y*sa,pts[i].z+nn.z*ca+b.z*sa);
    }
  }
  for(var i2=0;i2<n-1;i2++)for(var k2=0;k2<radial;k2++){
    var a0=i2*radial+k2,a1=i2*radial+(k2+1)%radial,b0=a0+radial,b1=a1+radial;idx.push(a0,b0,a1,a1,b0,b1);}
  var cap=pos.length/3;pos.push(pts[n-1].x,pts[n-1].y,pts[n-1].z);
  for(var k3=0;k3<radial;k3++)idx.push((n-1)*radial+k3,cap,(n-1)*radial+(k3+1)%radial);
  var cap0=pos.length/3;pos.push(pts[0].x,pts[0].y,pts[0].z);           /* start cap: closed tube */
  for(var k4=0;k4<radial;k4++)idx.push(k4,(k4+1)%radial,cap0);
  var g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g;
}
function curve(a,b,bend,segs,seed){
  var r=rng(seed||7),out=[],mid=new V().addVectors(a,b).multiplyScalar(0.5);
  mid.x+=(r()-0.5)*bend;mid.z+=(r()-0.5)*bend;mid.y+=bend*0.35;
  var q=new T.QuadraticBezierCurve3(a,mid,b);for(var i=0;i<=segs;i++)out.push(q.getPoint(i/segs));return out;
}
function blobGeo(detail,lumpy,seed){
  var g=new T.IcosahedronGeometry(1,detail),P=g.attributes.position;
  /* weld duplicated corners so lumps stay closed */
  var key={},pv=new V();
  for(var i=0;i<P.count;i++){pv.fromBufferAttribute(P,i);var kk=pv.x.toFixed(3)+","+pv.y.toFixed(3)+","+pv.z.toFixed(3);
    var d=key[kk];if(d==null){d=key[kk]=1+(noise(pv.x*1.9+seed,pv.y*1.9,pv.z*1.9)-0.5)*lumpy;}
    P.setXYZ(i,pv.x*d,pv.y*d,pv.z*d);}
  g.computeVertexNormals();return g;
}
K.tubeGeo=tubeGeo;K.blobGeo=blobGeo;
/* ---------- tree species ---------- */
/* lod: 0 close (high tris), 1 region/mid, 2 far.  returns {geo, leafGeo, tris, h, r} */
var SPEC={
  banyan:{trunk:0x5b4a3a,bark2:0x6f5d49,leaf:[0x1f5a2e,0x2b6e37,0x3d8443,0x184a26],root:0x6a5844},
  mango:{trunk:0x5a4632,bark2:0x6e5840,leaf:[0x1e5b30,0x2a6f38,0x3f8a45,0x174a27]},
  ketapang:{trunk:0x6a5a48,bark2:0x7d6c58,leaf:[0x2f7a3a,0x3f9245,0x57a84c,0xb5492c]},
  kelapa:{trunk:0x8a7458,bark2:0x9c8566,leaf:[0x3f8a3a,0x52a046,0x6db552,0x8a7a3a]}
};
function treeBuild(species,seed,lod){
  var S=SPEC[species],r=rng(species+":"+seed),wood=new Builder(),leaf=new Builder();
  var radial=[12,6,4][lod],along=[10,4,2][lod],blobDet=[2,1,0][lod];
  function shadeWood(lx,ly,lz){return 0.82+noise(lx*4,ly*2.5,lz*4)*0.36;}
  function leafShade(lx,ly,lz,w){return 0.78+ (ly+1)*0.14+noise(w.x*0.7,w.y*0.7,w.z*0.7)*0.22;}
  function branch(a,b,r0,r1,bend,s){wood.add(tubeGeo(curve(a,b,bend,along,s),r0,r1,radial,lod<2?0.16:0,s),r()<0.5?S.trunk:S.bark2,null,shadeWood);}
  function clump(p,sx,sy,sz,col,s){var m=new T.Matrix4().compose(p,new T.Quaternion().setFromEuler(new T.Euler(r()*0.6,r()*6.28,r()*0.6)),new V(sx,sy,sz));
    leaf.add(blobGeo(blobDet,lod<2?0.42:0.2,s),col,m,leafShade);}
  var H=0,R=0;
  if(species==="banyan"){
    H=12.5;R=8.2;
    /* buttress roots + fused stems */
    var nb=[9,5,3][lod];
    for(var i=0;i<nb;i++){var a=i/nb*6.283+r()*0.3,L=1.6+r()*1.4;
      branch(new V(Math.cos(a)*L,0.0,Math.sin(a)*L),new V(Math.cos(a)*0.55,1.2+r()*0.9,Math.sin(a)*0.55),0.34+r()*0.18,0.5,0.4,i*11);}
    var stems=[4,3,1][lod];
    for(var s2=0;s2<stems;s2++){var a2=s2/stems*6.283+0.4;
      branch(new V(Math.cos(a2)*0.45,0,Math.sin(a2)*0.45),new V(Math.cos(a2)*0.35,4.2,Math.sin(a2)*0.35),lod?1.0:0.62,lod?0.7:0.5,0.25,40+s2);}
    /* limbs */
    var limbs=[8,6,4][lod],tips=[];
    for(var l=0;l<limbs;l++){var a3=l/limbs*6.283+r()*0.5,out=4.2+r()*2.8,up=6.2+r()*2.4;
      var A=new V(Math.cos(a3)*0.4,3.8+r()*0.6,Math.sin(a3)*0.4),B=new V(Math.cos(a3)*out,up,Math.sin(a3)*out);
      branch(A,B,0.42,0.16,1.2,60+l);
      if(lod<2)for(var sb=0;sb<(lod?2:4);sb++){var t=0.45+r()*0.5,P=new V().lerpVectors(A,B,t),a4=a3+(r()-0.5)*1.6;
        var Q=P.clone().add(new V(Math.cos(a4)*(1.6+r()*1.8),1.2+r()*1.6,Math.sin(a4)*(1.6+r()*1.8)));
        branch(P,Q,0.16,0.06,0.6,80+l*7+sb);tips.push(Q);}
      tips.push(B);}
    /* dome crown: clumps over an ellipsoid shell (Ringin Kurung is pruned round) */
    var nc=[150,46,14][lod];
    for(var c=0;c<nc;c++){var u=r(),v=r(),th=u*6.283,ph=Math.acos(1-v*1.35);
      var px=Math.sin(ph)*Math.cos(th)*R*0.88,pz=Math.sin(ph)*Math.sin(th)*R*0.88,py=8.6+Math.cos(ph)*3.6;
      var sz=[1.5,2.4,3.6][lod]*(0.8+r()*0.5);
      clump(new V(px,py,pz),sz,sz*0.72,sz,S.leaf[(c*7+(py>10?2:0))%3],c);}
    /* inner dark mass so gaps never show sky */
    var core=new T.Matrix4().compose(new V(0,8.8,0),new T.Quaternion(),new V(R*0.85,3.4,R*0.85));
    leaf.add(blobGeo(Math.max(0,blobDet-1),0.25,3),S.leaf[3],core,leafShade);
    /* aerial roots (akar gantung) */
    var nr=[90,18,0][lod];
    for(var ar=0;ar<nr;ar++){var a5=r()*6.283,rr=2+r()*(R-2.5),y0=6.4+r()*1.6,len=r()<0.18?y0:1.5+r()*3.5;
      var top=new V(Math.cos(a5)*rr,y0,Math.sin(a5)*rr),bot=top.clone();bot.y=Math.max(0.02,y0-len);bot.x+=(r()-0.5)*0.4;bot.z+=(r()-0.5)*0.4;
      wood.add(tubeGeo(curve(top,bot,0.3,lod?2:5,ar),len>=y0-0.1?0.07:0.035,0.02,lod?3:5,0,ar),S.root,null,shadeWood);}
  }else if(species==="mango"){
    H=7.2;R=3.6;
    branch(new V(0,0,0),new V(0.2,1.9,0.1),0.32,0.24,0.2,1);
    wood.add(tubeGeo([new V(0,0,0),new V(0,0.25,0),new V(0,0.6,0)],0.5,0.3,radial,0.2,9),S.trunk,null,shadeWood);
    var lm=[4,3,3][lod];
    for(var m2=0;m2<lm;m2++){var a6=m2/lm*6.283+r()*0.6,B2=new V(Math.cos(a6)*(1.8+r()),3.6+r()*1.2,Math.sin(a6)*(1.8+r()));
      branch(new V(0.2,1.8,0.1),B2,0.2,0.08,0.7,10+m2);}
    var nc2=[60,22,8][lod];
    for(var c2=0;c2<nc2;c2++){var th2=r()*6.283,ph2=Math.acos(1-r()*1.5),rr2=R*(0.75+r()*0.25);
      var p2=new V(Math.sin(ph2)*Math.cos(th2)*rr2,4.4+Math.cos(ph2)*2.3,Math.sin(ph2)*Math.sin(th2)*rr2);
      var s3=[1.05,1.6,2.4][lod]*(0.8+r()*0.45);clump(p2,s3,s3*0.8,s3,S.leaf[c2%3],c2+100);}
    leaf.add(blobGeo(Math.max(0,blobDet-1),0.25,5),S.leaf[3],new T.Matrix4().compose(new V(0,4.5,0),new T.Quaternion(),new V(R*0.8,2.1,R*0.8)),leafShade);
    if(lod===0)for(var f=0;f<24;f++){var a7=r()*6.283,rr3=R*(0.6+r()*0.35);
      var fm=new T.Matrix4().compose(new V(Math.cos(a7)*rr3,3.0+r()*1.5,Math.sin(a7)*rr3),new T.Quaternion(),new V(0.09,0.13,0.09));
      wood.add(new T.SphereGeometry(1,6,5),r()<0.4?0xd8b13a:0x7fa64a,fm);}
  }else if(species==="ketapang"){
    H=10;R=4.6;
    branch(new V(0,0,0),new V(0,9.2,0),0.28,0.12,0.15,2);
    var tiers=[5,4,3][lod];
    for(var ti=0;ti<tiers;ti++){var y=3.4+ti*1.45,L2=R*(1.05-ti*0.16);
      for(var k=0;k<5;k++){var a8=k/5*6.283+ti*0.7;var B3=new V(Math.cos(a8)*L2,y+0.35,Math.sin(a8)*L2);
        branch(new V(0,y,0),B3,0.1,0.04,0.4,20+ti*5+k);
        var pads=[3,2,1][lod];
        for(var pd=0;pd<pads;pd++){var pp=new V().lerpVectors(new V(0,y,0),B3,0.5+pd*0.25+r()*0.1);pp.y+=0.25;
          var s4=[0.95,1.4,2.2][lod]*(0.8+r()*0.3);clump(pp,s4,s4*0.34,s4,r()<0.1?S.leaf[3]:S.leaf[(k+ti)%3],ti*40+k*5+pd);}}}
  }else{ /* kelapa */
    H=11;R=3.8;var la=r()*6.283,lean=0.8+r()*0.8,pts=[];
    for(var q=0;q<=[16,6,3][lod];q++){var tt=q/[16,6,3][lod];pts.push(new V(Math.cos(la)*lean*tt*tt,H*0.92*tt,Math.sin(la)*lean*tt*tt));}
    wood.add(tubeGeo(pts,0.24,0.15,radial,lod<2?0.12:0,4),S.trunk,null,function(lx,ly){return 0.8+((Math.floor(ly*4))%2)*0.12;});
    var topP=pts[pts.length-1],nf=[16,9,6][lod];
    for(var fr=0;fr<nf;fr++){var yaw=fr/nf*6.283*1.618,pitch=-0.2+r()*0.7,len2=3.6+r()*0.8,segs=[10,4,2][lod];
      var prev=topP.clone();
      for(var sg=1;sg<=segs;sg++){var u2=sg/segs,dx=Math.cos(yaw)*len2*u2,dz=Math.sin(yaw)*len2*u2,dy=Math.sin(pitch)*len2*u2-u2*u2*1.8;
        var cur=new V(topP.x+dx,topP.y+dy,topP.z+dz);
        var w=0.9*Math.sin(u2*Math.PI)*0.9+0.1,side=new V(-Math.sin(yaw),0,Math.cos(yaw)).multiplyScalar(w);
        var g=new T.BufferGeometry();
        g.setAttribute("position",new T.Float32BufferAttribute([prev.x,prev.y,prev.z,cur.x,cur.y,cur.z,cur.x+side.x,cur.y-0.25,cur.z+side.z,
          prev.x,prev.y,prev.z,cur.x-side.x,cur.y-0.25,cur.z-side.z,cur.x,cur.y,cur.z],3));g.computeVertexNormals();
        leaf.add(g,S.leaf[fr%3],null,null);prev=cur;}}
  }
  var out={wood:wood.tris()?wood.build():null,leaf:leaf.tris()?leaf.build():null,tris:wood.tris()+leaf.tris(),h:H,r:R};
  K.stats.built[species+lod]=(K.stats.built[species+lod]||0)+1;
  return out;
}
K.treeBuild=treeBuild;
var TREECACHE={};
function treeLod(species,variant,lod){var k=species+"/"+variant+"/"+lod;return TREECACHE[k]||(TREECACHE[k]=treeBuild(species,variant,lod));}
/* forest: instanced trees with 3 levels; close level only built when a tree first comes near */
function Forest(scene,list,opt){
  opt=opt||{};this.scene=scene;this.list=list;K.all.push(this);this.near=opt.near||(PHONE?16:24);this.mid=opt.mid||(PHONE?60:90);
  this.groups={};this.t=0;this.shadow=opt.shadow!==false;
  var self=this,dummy=new T.Object3D();
  list.forEach(function(tr,i){
    tr.variant=tr.variant||0;var key=tr.species+"/"+tr.variant;
    var g=self.groups[key]||(self.groups[key]={species:tr.species,variant:tr.variant,items:[],lods:[null,null,null]});
    dummy.position.set(tr.x,tr.y||0,tr.z);dummy.rotation.set(0,tr.ry||0,0);dummy.scale.setScalar(tr.s||1);dummy.updateMatrix();
    tr.m=dummy.matrix.clone();tr.lod=-1;g.items.push(tr);
  });
  Object.keys(this.groups).forEach(function(k){var g=self.groups[k];
    for(var l=1;l<=2;l++)self.ensure(g,l);
    if(self.shadow){var sp=treeLod(g.species,g.variant,2),geo=sp.leaf;
      var sm=new T.InstancedMesh(geo,mat("shadow"),g.items.length);sm.castShadow=true;sm.receiveShadow=false;
      g.items.forEach(function(it,i){sm.setMatrixAt(i,it.m);});sm.frustumCulled=false;sm.userData.kitShadow=1;scene.add(sm);g.shadowMesh=sm;
      if(sp.wood){var sw=new T.InstancedMesh(sp.wood,mat("shadow"),g.items.length);sw.castShadow=true;g.items.forEach(function(it,i){sw.setMatrixAt(i,it.m);});sw.frustumCulled=false;sw.userData.kitShadow=1;scene.add(sw);}}
  });
}
Forest.prototype.ensure=function(g,l){
  if(g.lods[l])return g.lods[l];
  var d=treeLod(g.species,g.variant,l),n=g.items.length,meshes=[];
  [["wood",d.wood],["leaf",d.leaf]].forEach(function(p){if(!p[1])return;
    var im=new T.InstancedMesh(p[1],mat(p[0]==="leaf"?(g.species==="kelapa"?"leaf":"leafF"):"solid"),n);im.count=0;im.castShadow=false;im.receiveShadow=true;
    im.frustumCulled=false;im.userData.kitTree=g.species;im.userData.kitPart=p[0];im.userData.veg=1;meshes.push(im);});
  meshes.forEach(function(m){this.scene.add(m);},this);
  g.lods[l]={meshes:meshes,tris:d.tris};return g.lods[l];
};
Forest.prototype.update=function(cam,force){
  var now=performance.now();if(!force&&now-this.t<180)return;this.t=now;
  var cx=cam.position.x,cz=cam.position.z,self=this;
  Object.keys(this.groups).forEach(function(k){var g=self.groups[k],cnt=[0,0,0],need0=false;
    g.items.forEach(function(it){var d=Math.hypot(it.x-cx,it.z-cz)-(it.s||1)*3;it.lod=d<self.near?0:d<self.mid?1:2;if(it.lod===0)need0=true;});
    if(need0)self.ensure(g,0);
    var lists=[[],[],[]];g.items.forEach(function(it){lists[it.lod].push(it);});
    for(var l=0;l<3;l++){var L=g.lods[l];if(!L)continue;
      L.meshes.forEach(function(m){lists[l].forEach(function(it,i){m.setMatrixAt(i,it.m);});m.count=lists[l].length;m.instanceMatrix.needsUpdate=true;
        if(m.count){if(!m.boundingSphere)m.computeBoundingSphere();}});}
  });
};
Forest.prototype.tris=function(){var s=0,self=this;Object.keys(this.groups).forEach(function(k){var g=self.groups[k];
  g.items.forEach(function(it){var L=g.lods[it.lod<0?2:it.lod];if(L)s+=L.tris;});});return s;};
Forest.prototype.scanAll=function(on,cam){if(on){this._n=[this.near,this.mid];this.near=-1;this.mid=1e9;}else if(this._n){this.near=this._n[0];this.mid=this._n[1];}this.update(cam,true);};
K.Forest=Forest;
/* ---------- grass tufts ---------- */
function tuftGeo(lod,seed){
  var r=rng("tuft"+seed),b=new Builder(),n=[9,4,2][lod],segs=[4,2,1][lod];
  for(var i=0;i<n;i++){var a=r()*6.283,h=0.22+r()*0.28,lean=0.25+r()*0.5,w=0.035+r()*0.02,ox=(r()-0.5)*0.18,oz=(r()-0.5)*0.18;
    var pos=[],idx=[],dir=new V(Math.cos(a),0,Math.sin(a)),side=new V(-dir.z,0,dir.x);
    for(var s=0;s<=segs;s++){var u=s/segs,ww=w*(1-u*0.92),x=ox+dir.x*lean*h*u*u,z=oz+dir.z*lean*h*u*u,y=h*u;
      pos.push(x-side.x*ww,y,z-side.z*ww,x+side.x*ww,y,z+side.z*ww);}
    for(var s2=0;s2<segs;s2++){var q=s2*2;idx.push(q,q+1,q+2,q+1,q+3,q+2);}
    var g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();
    b.add(g,0xffffff,null,function(lx,ly){return 0.55+ly*1.6;});}
  return b.build();
}
function Grass(scene,pts,opt){
  /* pts: [[x,z,scale,colorHex]] already filtered by the tour's soil mask */
  opt=opt||{};this.scene=scene;K.all.push(this);this.pts=pts;this.near=opt.near||(PHONE?9:14);this.mid=opt.mid||(PHONE?26:42);this.t=0;
  var lm=new T.MeshStandardMaterial({vertexColors:true,roughness:0.9,side:T.DoubleSide,flatShading:true});
  this.meshes=[0,1,2].map(function(l){var im=new T.InstancedMesh(tuftGeo(l,1),lm,pts.length);im.count=0;im.frustumCulled=false;
    im.castShadow=false;im.receiveShadow=true;im.userData.kitGrass=l;im.userData.veg=1;scene.add(im);return im;});
  var d=new T.Object3D(),c=new T.Color();this.mats=pts.map(function(p,i){d.position.set(p[0],p[4]||0,p[1]);d.rotation.set(0,(i*2.399)%6.283,0);
    d.scale.setScalar(p[2]||1);d.updateMatrix();return d.matrix.clone();});
  var self=this;this.meshes.forEach(function(m){pts.forEach(function(p,i){c.set(p[3]||0x6f9a3e);m.setColorAt(i,c);});});
}
Grass.prototype.update=function(cam,force){
  var now=performance.now();if(!force&&now-this.t<220)return;this.t=now;
  var cx=cam.position.x,cz=cam.position.z,n=[0,0,0],self=this,c=new T.Color();
  this.pts.forEach(function(p,i){var d=Math.hypot(p[0]-cx,p[1]-cz),l=d<self.near?0:d<self.mid?1:(d<self.mid*1.8?2:-1);
    if(l<0)return;var m=self.meshes[l],k=n[l]++;m.setMatrixAt(k,self.mats[i]);c.set(p[3]||0x6f9a3e);m.setColorAt(k,c);});
  this.meshes.forEach(function(m,l){m.count=n[l];m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;});
};
Grass.prototype.tris=function(){var s=0;this.meshes.forEach(function(m){s+=m.count*(m.geometry.index.count/3);});return s;};
Grass.prototype.scanAll=function(on,cam){if(on){this._n=[this.near,this.mid];this.near=-1;this.mid=1e9;}else if(this._n){this.near=this._n[0];this.mid=this._n[1];}this.update(cam,true);};
K.Grass=Grass;
/* ---------- fitted signs ---------- */
var FONT="'Plus Jakarta Sans',sans-serif",SIGNS=[];
function paintSign(cv,lines,o){
  var g=cv.getContext("2d"),W=cv.width,H=cv.height,pad=Math.round(Math.min(W,H)*0.09),bar=o.accent?Math.max(6,Math.round(H*0.07)):0;
  g.fillStyle=o.bg;g.fillRect(0,0,W,H);
  if(o.accent){g.fillStyle=o.accent;g.fillRect(0,0,W,bar);g.fillRect(0,H-bar,W,bar);}
  g.strokeStyle="rgba(255,255,255,.18)";g.lineWidth=Math.max(2,H*0.012);g.strokeRect(pad*0.45,bar+pad*0.35,W-pad*0.9,H-2*bar-pad*0.7);
  var n=lines.length,availW=W-2*pad,availH=H-2*bar-2*pad,lineH=availH/n;
  g.fillStyle=o.fg;g.textAlign="center";g.textBaseline="alphabetic";
  lines.forEach(function(ln,i){
    var w0=i===0?900:800,size=Math.floor(lineH*(i===0?0.78:0.66));
    g.font=w0+" "+size+"px "+FONT;var m=g.measureText(ln);
    var fit=Math.min(1,availW/Math.max(1,m.width));size=Math.max(8,Math.floor(size*fit));g.font=w0+" "+size+"px "+FONT;m=g.measureText(ln);
    var asc=m.actualBoundingBoxAscent||size*0.72,dsc=m.actualBoundingBoxDescent||size*0.2;
    var cy=bar+pad+lineH*(i+0.5),y=cy+(asc-dsc)/2;
    g.fillText(ln,W/2,y,availW);
  });
}
function sign(lines,w,h,o){
  o=o||{};o.bg=o.bg||"#063b4d";o.fg=o.fg||"#ffffff";if(o.accent===undefined)o.accent="#ffc531";
  var grp=new T.Group(),th=o.thick||0.08,res=o.res||(PHONE?512:1024);
  var cv=document.createElement("canvas");cv.width=res;cv.height=Math.max(64,Math.round(res*h/w));
  paintSign(cv,lines,o);
  var tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;
  var face=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:tx,roughness:0.7,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));
  face.position.z=th/2+0.012;face.receiveShadow=true;grp.add(face);
  var frameC=o.frame||0x2d2a26;
  var board=new T.Mesh(new T.BoxGeometry(w+0.12,h+0.12,th),new T.MeshStandardMaterial({color:frameC,roughness:0.8}));
  board.castShadow=true;board.receiveShadow=true;grp.add(board);
  var back=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({color:new T.Color(o.bg).multiplyScalar(0.8),roughness:0.85}));
  back.rotation.y=Math.PI;back.position.z=-th/2-0.012;grp.add(back);
  var cols=[];
  if(o.posts){var ph=o.posts,px=w/2-Math.min(0.35,w*0.12),pm=new T.MeshStandardMaterial({color:o.postColor||0x4a4a4a,roughness:0.6,metalness:0.2});
    [-px,px].forEach(function(x){var p=new T.Mesh(new T.CylinderGeometry(0.055,0.065,ph+h/2,10),pm);
      p.position.set(x,-(ph+h/2)/2,-th/2-0.07);p.castShadow=true;grp.add(p);cols.push(x);});}
  grp.userData.sign={lines:lines,canvas:cv,tex:tx,opts:o,postX:cols,w:w,h:h};if(!o.posts)grp.userData.mounted=1;
  SIGNS.push(grp.userData.sign);return grp;
}
K.sign=sign;
K.signCollidersWorld=function(grp){var s=grp.userData.sign,out=[];grp.updateMatrixWorld(true);
  s.postX.forEach(function(x){var p=new V(x,0,-0.1).applyMatrix4(grp.matrixWorld);out.push({x:p.x,z:p.z,r:0.18});});return out;};
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){
  SIGNS.forEach(function(s){paintSign(s.canvas,s.lines,s.opts);s.tex.needsUpdate=true;});K.fontsReady=true;});
/* ---------- colliders ---------- */
K.hit=function(cols,x,z,pad){
  for(var i=0;i<cols.length;i++){var c=cols[i];
    if(c.r!=null&&c.x1==null){var dx=x-c.x,dz=z-c.z,rr=c.r+pad;if(dx*dx+dz*dz<rr*rr)return true;}
    else if(c.x1!=null){var ax=c.x2-c.x1,az=c.z2-c.z1,L=ax*ax+az*az,t=L?((x-c.x1)*ax+(z-c.z1)*az)/L:0;t=t<0?0:t>1?1:t;
      var qx=c.x1+ax*t-x,qz=c.z1+az*t-z,rr2=c.r+pad;if(qx*qx+qz*qz<rr2*rr2)return true;}
    else if(Math.abs(x-c.x)<c.hw+pad&&Math.abs(z-c.z)<c.hd+pad)return true;}
  return false;};
/* ---------- merge static coloured meshes ---------- */
K.mergeStatic=function(root,opt){
  opt=opt||{};root.updateMatrixWorld(true);var inv=new T.Matrix4().copy(root.matrixWorld).invert();
  var buckets={},rm=[];
  root.traverse(function(o){
    if(!o.isMesh||o.isInstancedMesh||o.userData.keep)return;var m=o.material;
    if(Array.isArray(m)||!m.isMeshStandardMaterial||m.map||m.transparent||m.vertexColors||m.emissiveMap)return;
    if(opt.skip&&opt.skip(o))return;
    if(!opt.persons)for(var a=o.parent;a&&a!==root;a=a.parent){if(a.userData&&a.userData.legL)return;}
    var key=(o.castShadow?1:0)+":"+(o.receiveShadow?1:0)+":"+(m.side)+":"+(m.roughness>0.75?"r":"s");
    var b=buckets[key]||(buckets[key]={b:new Builder(),cast:o.castShadow,recv:o.receiveShadow,side:m.side,rough:m.roughness});
    var mm=new T.Matrix4().multiplyMatrices(inv,o.matrixWorld);
    b.b.add(o.geometry.clone(),m.color.getHex(),mm,null);rm.push(o);
  });
  rm.forEach(function(o){o.parent.remove(o);o.geometry.dispose();});
  var made=[];
  Object.keys(buckets).forEach(function(k){var b=buckets[k];if(!b.b.tris())return;
    var mesh=new T.Mesh(b.b.build(),new T.MeshStandardMaterial({vertexColors:true,roughness:b.rough,metalness:0,side:b.side}));
    mesh.castShadow=b.cast;mesh.receiveShadow=b.recv;mesh.userData.kitMerged=1;root.add(mesh);made.push(mesh);});
  return {removed:rm.length,made:made.length};
};
/* merge unlit (MeshBasic) parts by colour; keeps tour.floodlights in step (day/night switch) */
K.mergeBasic=function(root,lights){
  root.updateMatrixWorld(true);var inv=new T.Matrix4().copy(root.matrixWorld).invert(),buckets={},rm=[],ls=lights?new Set(lights):null;
  root.traverse(function(o){if(!o.isMesh||o.isInstancedMesh||o.userData.keep)return;var m=o.material;
    if(Array.isArray(m)||!m.isMeshBasicMaterial||m.map||m.transparent||!m.colorWrite)return;
    var lit=ls?ls.has(o):false,key=m.color.getHexString()+(lit?"L":"");
    var b=buckets[key]||(buckets[key]={b:new Builder(),mat:m,lit:lit});
    b.b.add(o.geometry.clone(),0xffffff,new T.Matrix4().multiplyMatrices(inv,o.matrixWorld),null);rm.push(o);});
  rm.forEach(function(o){o.parent.remove(o);if(lights){var i=lights.indexOf(o);if(i>=0)lights.splice(i,1);}});
  var made=0;Object.keys(buckets).forEach(function(k){var b=buckets[k];if(b.b.v<1)return;
    var mesh=new T.Mesh(b.b.build(),b.mat);mesh.castShadow=false;mesh.userData.kitMerged=1;root.add(mesh);made++;
    if(lights&&b.lit)lights.push(mesh);});
  return {removed:rm.length,made:made};
};
/* ---------- ground texture ---------- */
K.groundTexture=function(px,paint){var cv=document.createElement("canvas");cv.width=cv.height=px;paint(cv.getContext("2d"),px);
  var t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;};
/* ---------- per-frame ticker (no change to the shared engine) ---------- */
K.ticker=function(scene,fn){
  var g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute([0,-50,0,0.001,-50,0,0,-50,0.001],3));
  var m=new T.Mesh(g,new T.MeshBasicMaterial({colorWrite:false,depthWrite:false,depthTest:false}));
  m.frustumCulled=false;m.renderOrder=-999;m.userData.kitTicker=1;
  m.onBeforeRender=function(r,s,cam){if(cam&&cam.isPerspectiveCamera)fn(cam);};scene.add(m);return m;};

/* ======================= v2: people, interactions, path, sparkles ======================= */
/* ---------- people: Project100 C04 chibi (front-v3-traveller.js, 62 KB, already in the site) ----------
   recoloured per person (palette slots), poses by bone rotation, idle/walk clips only near the camera */
var PSLOT={shirt:11,pants:12,hijab:9,accent:14,belt:15,collar:10};
var palIdx=null,palDone=false;
function withTraveller(cb){
  if(window.SimbaTraveller)return cb(window.SimbaTraveller);
  var w=window.__simbaTravWait||(window.__simbaTravWait=[]);w.push(cb);if(w.length>1)return;
  var el=document.createElement("script");el.src="assets/front-v3-traveller.js";
  el.onload=function(){var f=window.SimbaTraveller;(window.__simbaTravWait||[]).forEach(function(c){c(f);});window.__simbaTravWait=[];};
  el.onerror=function(){(window.__simbaTravWait||[]).forEach(function(c){c(null);});window.__simbaTravWait=[];};
  document.head.appendChild(el);
}
K.withTraveller=withTraveller;
var PEOPLE=[];
K.person=function(F,o){
  o=o||{};var tv=F(T),mesh=tv.mesh,sc=o.scale||1.62;
  var col=mesh.geometry.attributes.color,D=window.SimbaTravellerData.h;
  if(!palDone){palIdx=new Uint8Array(col.count);for(var i=0;i<col.count;i++){var best=0,bd=9;
    for(var k=0;k<D.pal.length;k++){var q=D.pal[k],d=Math.abs(q[0]-col.getX(i))+Math.abs(q[1]-col.getY(i))+Math.abs(q[2]-col.getZ(i));if(d<bd){bd=d;best=k;}}palIdx[i]=best;}palDone=true;}
  var c=new T.Color();
  Object.keys(PSLOT).forEach(function(key){if(o[key]==null)return;c.set(o[key]).convertSRGBToLinear();
    for(var i=0;i<col.count;i++)if(palIdx[i]===PSLOT[key])col.setXYZ(i,c.r,c.g,c.b);});
  col.needsUpdate=true;
  var root=new T.Group();root.add(mesh);mesh.scale.setScalar(sc);root.userData.person=1;root.userData.kitPerson=1;
  var B={};mesh.skeleton.bones.forEach(function(b){B[b.name.slice(3)]=b;});
  var rest={};Object.keys(B).forEach(function(n){rest[n]=B[n].quaternion.clone();});
  var P={root:root,mesh:mesh,tv:tv,bones:B,pose:o.pose||"stand",t:Math.random()*5,still:!!o.still,walking:false,rate:1,hipY:0.345*sc,scale:sc,pedProbe:null,legT:0};
  P.applyPose=function(){
    var p=P.pose,s=Math.sin(P.t*5.2);
    function rx(n,a){var q=new T.Quaternion().setFromAxisAngle(new V(1,0,0),a);B[n].quaternion.copy(rest[n]).multiply(q);}
    function rz(n,a){var q=new T.Quaternion().setFromAxisAngle(new V(0,0,1),a);B[n].quaternion.multiply(q);}
    var lt=P.legT||0;
    if(p==="sit"||p==="pedal"||p==="ride"){var ped=p==="pedal"?(P.pedProbe!=null?P.pedProbe:s*0.32):0;rx("thigh_L",-1.5+ped+lt);rx("thigh_R",-1.5-ped+lt);rx("shin_L",1.45-ped*0.6-lt);rx("shin_R",1.45+ped*0.6-lt);
      if(p==="ride"){rz("thigh_L",P.spread||0.3);rz("thigh_R",-(P.spread||0.3));}}
    else if(p==="floor"){rx("thigh_L",-1.52+lt);rx("thigh_R",-1.52+lt);rx("shin_L",0.2-lt);rx("shin_R",0.2-lt);}
    if(p==="pedal"||p==="ride"){rx("upperArm_L",-0.9);rx("upperArm_R",-0.9);}
    if(p==="wave"){rz("upperArm_R",-2.3+Math.sin(P.t*6)*0.3);}
    if(p==="blind"){rx("upperArm_L",-1.1);rx("upperArm_R",-1.1);}
  };
  P.update=function(dt,camPos){
    P.t+=dt;var near=!camPos||camPos.distanceTo(root.getWorldPosition(_v))<(PHONE?22:32);
    var fixed=P.pose==="sit"||P.pose==="floor"||P.pose==="ride";
    if((near&&!(fixed&&P._first))||P._first!==true){
      if(P.pose==="stand"||P.pose==="walk"||P.pose==="wave"||P.pose==="blind")tv.tick(dt,P.walking,P.rate,P.still);
      else{Object.keys(B).forEach(function(n){B[n].quaternion.copy(rest[n]);});}
      P.applyPose();mesh.updateMatrixWorld(true);P._first=true;}
  };
  P.setPose=function(p){P.pose=p;P._first=false;P.update(0.016,null);};
  P.update(0.016,null);PEOPLE.push(P);
  /* head attachment helper (hats, blindfolds) */
  P.onHead=function(obj){B.head.add(obj);return obj;};
  return P;
};
K.people=PEOPLE;
/* ---------- interaction pop-up ("Duduk?", "Ikut naik?") ---------- */
function Interact(opt){
  opt=opt||{};this.items=[];this.cur=null;this.busy=null;this.place=opt.place;var self=this;
  var el=document.createElement("button");el.type="button";el.id="kitInteract";
  el.style.cssText="position:fixed;left:50%;bottom:calc(150px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:80;display:none;"+
    "border:0;border-radius:999px;padding:12px 20px;font:800 15px 'Plus Jakarta Sans',sans-serif;color:#063b4d;background:rgba(255,255,255,.95);"+
    "box-shadow:0 8px 24px rgba(6,59,77,.3);pointer-events:auto;max-width:86vw;white-space:normal;text-align:center";
  el.addEventListener("click",function(e){e.stopPropagation();if(self.busy){self.busy.end();}else if(self.cur)self.cur.act();});
  document.body.appendChild(el);this.el=el;
  this.watch=setInterval(function(){if(!(tour.active&&tour.place===self.place))el.style.display="none";},400);
}
Interact.prototype.add=function(it){this.items.push(it);return it;};
Interact.prototype.update=function(){
  var el=this.el;
  if(!(tour.active&&tour.place===this.place)){el.style.display="none";return;}
  if(this.busy){el.textContent=this.busy.label;el.style.display="block";return;}
  if(tour.autoPath||tour.intro){el.style.display="none";this.cur=null;return;}
  var px=tour.pos.x,pz=tour.pos.z,best=null,bd=1e9;
  this.items.forEach(function(it){if(it.when&&!it.when())return;var p=it.pos?it.pos():[it.x,it.z],d=Math.hypot(p[0]-px,p[1]-pz);
    if(d<(it.r||2.2)&&d<bd){bd=d;best=it;}});
  this.cur=best;
  if(best){el.textContent=best.label;el.style.display="block";}else el.style.display="none";
};
K.Interact=Interact;
/* ---------- grid A* path planner (replaces straight auto-path legs that cross fences) ---------- */
K.planPath=function(blocked,from,to,o){
  /* grid A* (binary heap) + line-of-sight smoothing. o.cache: Map kept across calls (static colliders only) */
  o=o||{};var S=o.step||1,b=o.bounds,W=Math.round((b[1]-b[0])/S),Hh=Math.round((b[3]-b[2])/S);
  function cx(x){return Math.max(0,Math.min(W,Math.round((x-b[0])/S)));}function cz(z){return Math.max(0,Math.min(Hh,Math.round((z-b[2])/S)));}
  function wx(i){return b[0]+i*S;}function wz(j){return b[2]+j*S;}
  var cache=o.cache||new Map();function key(i,j){return i*100000+j;}
  function free(i,j){var k=key(i,j),v=cache.get(k);if(v===undefined){v=!blocked(wx(i),wz(j));cache.set(k,v);}return v;}
  /* edge midpoint test: a thin wall (fence segment) can sit between two free grid points */
  function mid(i,j,ni,nj){var k=-1-((i+ni)*100000+(j+nj)),v=cache.get(k);if(v===undefined){v=!blocked(b[0]+(i+ni)*S/2,b[2]+(j+nj)*S/2);cache.set(k,v);}return v;}
  var si=cx(from[0]),sj=cz(from[1]),ti=cx(to[0]),tj=cz(to[1]),moved=false;
  if(!free(ti,tj)){var bt=null,bd=1e9;for(var r=1;r<7&&!bt;r++)for(var di=-r;di<=r;di++)for(var dj=-r;dj<=r;dj++){if(free(ti+di,tj+dj)){var d=di*di+dj*dj;if(d<bd){bd=d;bt=[ti+di,tj+dj];}}}if(bt){ti=bt[0];tj=bt[1];moved=true;}}
  var heap=[];function push(f,i,j){heap.push([f,i,j]);var n=heap.length-1;while(n>0){var pa=(n-1)>>1;if(heap[pa][0]<=heap[n][0])break;var t=heap[pa];heap[pa]=heap[n];heap[n]=t;n=pa;}}
  function pop(){var top=heap[0],last=heap.pop();if(heap.length){heap[0]=last;var n=0;for(;;){var l=2*n+1,r2=l+1,m=n;if(l<heap.length&&heap[l][0]<heap[m][0])m=l;if(r2<heap.length&&heap[r2][0]<heap[m][0])m=r2;if(m===n)break;var t=heap[m];heap[m]=heap[n];heap[n]=t;n=m;}}return top;}
  var g=new Map(),prev=new Map(),closed=new Set();g.set(key(si,sj),0);push(0,si,sj);
  var N=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]],found=false,it=0;
  while(heap.length&&it++<80000){
    var c=pop(),i=c[1],j=c[2],kc=key(i,j);if(closed.has(kc))continue;closed.add(kc);
    if(i===ti&&j===tj){found=true;break;}
    var gc=g.get(kc);
    for(var n=0;n<8;n++){var ni=i+N[n][0],nj=j+N[n][1];if(ni<0||nj<0||ni>W||nj>Hh||!free(ni,nj))continue;
      if(N[n][2]>1&&(!free(i+N[n][0],j)||!free(i,j+N[n][1])))continue;
      if(!mid(i,j,ni,nj))continue;
      var ng=gc+N[n][2],k2=key(ni,nj);if(g.has(k2)&&g.get(k2)<=ng)continue;g.set(k2,ng);prev.set(k2,[i,j]);
      push(ng+Math.hypot(ti-ni,tj-nj)*1.001,ni,nj);}
  }
  if(!found)return null;
  var end=moved?[wx(ti),wz(tj)]:[to[0],to[1]];
  var pts=[end],cur=prev.get(key(ti,tj));
  while(cur&&!(cur[0]===si&&cur[1]===sj)){pts.unshift([wx(cur[0]),wz(cur[1])]);cur=prev.get(key(cur[0],cur[1]));}
  pts.unshift([from[0],from[1]]);
  function los(a,c2){var d=Math.hypot(c2[0]-a[0],c2[1]-a[1]),n2=Math.ceil(d/0.2);for(var k=1;k<n2;k++){var t=k/n2;if(blocked(a[0]+(c2[0]-a[0])*t,a[1]+(c2[1]-a[1])*t))return false;}return true;}
  var out=[pts[0]],a2=0;
  while(a2<pts.length-1){var bstep=a2+1;for(var k3=pts.length-1;k3>a2+1;k3--){if(los(pts[a2],pts[k3])){bstep=k3;break;}}out.push(pts[bstep]);a2=bstep;}
  return out;
};
/* ---------- soft sparkle path (replaces solid yellow discs and arrow cones) ---------- */
var STAR=null;
function starTex(){if(STAR)return STAR;var cv=document.createElement("canvas");cv.width=cv.height=64;var g=cv.getContext("2d");
  var rg=g.createRadialGradient(32,32,0,32,32,30);rg.addColorStop(0,"rgba(255,255,255,1)");rg.addColorStop(0.18,"rgba(255,244,200,.85)");rg.addColorStop(1,"rgba(255,220,120,0)");
  g.fillStyle=rg;g.fillRect(0,0,64,64);g.fillStyle="rgba(255,250,225,.95)";
  g.beginPath();g.moveTo(32,2);g.quadraticCurveTo(35,29,62,32);g.quadraticCurveTo(35,35,32,62);g.quadraticCurveTo(29,35,2,32);g.quadraticCurveTo(29,29,32,2);g.fill();
  STAR=new T.CanvasTexture(cv);STAR.colorSpace=T.SRGBColorSpace;return STAR;}
function Sparkles(scene,pts,o){
  /* pts: [[x,y,z,phase]] ; o.opacity base brightness; flow along phase */
  o=o||{};var g=new T.BufferGeometry(),pos=[],ph=[];
  pts.forEach(function(p){pos.push(p[0],p[1],p[2]);ph.push(p[3]||0);});
  g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setAttribute("phase",new T.Float32BufferAttribute(ph,1));
  var m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    uniforms:{map:{value:starTex()},time:{value:0},op:{value:o.opacity||0.3},size:{value:(o.size||0.55)*(window.innerHeight||800)*0.5},tint:{value:new T.Color(o.color||0xffe6a0)}},
    vertexShader:"attribute float phase;uniform float time,size;varying float vA;void main(){vec3 p=position;p.y+=sin(time*1.7+phase*3.1)*0.08;"+
      "vec4 mv=modelViewMatrix*vec4(p,1.0);gl_Position=projectionMatrix*mv;float tw=0.5+0.5*sin(time*3.3+phase*7.0);float flow=0.5+0.5*sin(phase*1.2-time*2.4);"+
      "vA=0.25+0.75*tw*tw*(0.45+0.55*flow);gl_PointSize=size*(0.55+0.45*tw)/max(0.5,-mv.z);}",
    fragmentShader:"uniform sampler2D map;uniform float op;uniform vec3 tint;varying float vA;void main(){vec4 c=texture2D(map,gl_PointCoord);gl_FragColor=vec4(tint*c.rgb,c.a*op*vA);}"});
  var P=new T.Points(g,m);P.frustumCulled=false;P.renderOrder=5;P.userData.kitSparkle=1;P.userData.__sys=1;scene.add(P);this.points=P;this.mat=m;
}
Sparkles.prototype.update=function(t){this.mat.uniforms.time.value=t;};
Sparkles.prototype.dispose=function(){this.points.parent&&this.points.parent.remove(this.points);this.points.geometry.dispose();};
K.Sparkles=Sparkles;
K.sparkleLine=function(list,y,gap){var out=[],acc=0;for(var i=0;i<list.length-1;i++){var a=list[i],b=list[i+1],d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.floor(d/(gap||1.7)));
  for(var k=0;k<n;k++){var t=k/n,j=((k*37+i*11)%7-3)*0.07;out.push([a[0]+(b[0]-a[0])*t+j,(y||0.32)+((k*13)%5)*0.03,a[1]+(b[1]-a[1])*t-j,acc+d*t]);}acc+=d;}return out;};
/* restyle the shared yellow route markers + beacon of the current scene into faint sparkles */
K.softenRoute=function(scene,graphEdgesList){
  var hid=0;scene.children.forEach(function(o){if(!o.isInstancedMesh||!o.material||!o.material.isMeshBasicMaterial)return;
    var t=o.geometry.type,h=o.material.color.getHex();
    if((t==="CylinderGeometry"&&h===0xffc531)||(t==="ConeGeometry"&&h===0xff5a3c)){o.visible=false;hid++;}});
  var pts=[];graphEdgesList.forEach(function(e){pts=pts.concat(K.sparkleLine([e[0],e[1]],0.3,2.2));});
  return {hidden:hid,net:new Sparkles(scene,pts,{opacity:0.16,size:0.42})};
};

/* ======================= v3: Project100 people (100 combinations) + Fariz's own chibi ======================= */
/* lazy shared files: assets/p100-people.js (window.SimbaP100Kit, the Project100 C04 parts kit, 54 KB)
   and assets/near-avatar.js (window.SimbaNearAvatarPack, Fariz's own chibi, 725 KB). Both load after the tour opens. */
var WAIT={};
function lazy(src,key,cb){
  if(window[key])return cb(window[key]);
  var w=WAIT[key]||(WAIT[key]=[]);w.push(cb);if(w.length>1)return;
  var el=document.createElement("script");el.src=src;
  var done=function(){var v=window[key]||null,l=WAIT[key]||[];WAIT[key]=[];l.forEach(function(c){try{c(v);}catch(e){console.error(e);}});};
  el.onload=done;el.onerror=done;document.head.appendChild(el);
}
K.withP100=function(cb){lazy("assets/p100-people.js","SimbaP100Kit",cb);};
K.withNearAvatar=function(cb){lazy("assets/near-avatar.js","SimbaNearAvatarPack",cb);};
var PK=null;
function p100Init(KT){
  if(PK&&PK.KT===KT)return PK;
  var parts=KT.buildParts(T,0.22),by={},base=[];
  parts.forEach(function(p){if(p.slot==="base")base.push(p);else by[p.slot+":"+p.variant]=p;});
  var clips={};KT.buildClips(T).clips.forEach(function(c){clips[c.name]=c;});
  PK={KT:KT,by:by,base:base,clips:clips,roster:KT.buildRoster(),used:{},n:0,
    mat:new T.MeshStandardMaterial({vertexColors:true,roughness:0.8,metalness:0})};
  return PK;
}
K.p100Init=p100Init;
/* street look: office-only extras (lanyard, headset) are taken off for a public square */
function streetCfg(c){c=JSON.parse(JSON.stringify(c));if(c.neck==="lanyard")c.neck="none";if(c.acc==="headset")c.acc="none";return PK.KT.fixConfig(c);}
function cfgKey(c){var o={};Object.keys(c).sort().forEach(function(k){o[k]=c[k];});return JSON.stringify(o);}
/* next unused combination: roster order spread with a stride so neighbours differ; random configs only after all 100 are used */
K.p100Pick=function(place){
  var R=PK.roster,used=PK.used[place||"_"]||(PK.used[place||"_"]={});
  for(var k=0;k<R.length;k++){var i=(PK.n*37+k*37)%R.length;var c=streetCfg(R[i].config),key=cfgKey(c);
    if(!used[key]){used[key]=1;PK.n++;return {cfg:c,key:key,id:R[i].id};}}
  for(var s=1;s<5000;s++){var c2=streetCfg(PK.KT.randomConfig(s*7919+PK.n)),k2=cfgKey(c2);if(!used[k2]){used[k2]=1;PK.n++;return {cfg:c2,key:k2,id:"R"+s};}}
  return {cfg:streetCfg(R[0].config),key:"dup",id:"dup"};
};
K.p100Reset=function(place){if(PK)PK.used[place||"_"]={};};
function cp(a,dst,vo,k){for(var i=0;i<a.count;i++)for(var j=0;j<k;j++)dst[(vo+i)*k+j]=a.getComponent(i,j);}
function p100Geo(c){
  var KT=PK.KT,list=PK.base.slice();
  Object.keys(KT.SLOTS).forEach(function(s){var p=PK.by[s+":"+c[s]];if(p)list.push(p);});
  var nv=0,ni=0;list.forEach(function(p){var g=p.geometry;nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count;});
  var pos=new Float32Array(nv*3),nor=new Float32Array(nv*3),col=new Float32Array(nv*3),si=new Uint16Array(nv*4),sw=new Float32Array(nv*4),
    idx=nv<65536?new Uint16Array(ni):new Uint32Array(ni),vo=0,io=0;
  list.forEach(function(p){var g=p.geometry;KT.paint(T,g,c);var A=g.attributes,n=A.position.count,i;
    cp(A.position,pos,vo,3);cp(A.normal,nor,vo,3);cp(A.color,col,vo,3);cp(A.skinIndex,si,vo,4);cp(A.skinWeight,sw,vo,4);
    if(g.index){for(i=0;i<g.index.count;i++)idx[io++]=g.index.getX(i)+vo;}else{for(i=0;i<n;i++)idx[io++]=vo+i;}
    vo+=n;});
  var geo=new T.BufferGeometry();
  geo.setAttribute("position",new T.BufferAttribute(pos,3));geo.setAttribute("normal",new T.BufferAttribute(nor,3));
  geo.setAttribute("color",new T.BufferAttribute(col,3));geo.setAttribute("skinIndex",new T.Uint16BufferAttribute(si,4));
  geo.setAttribute("skinWeight",new T.BufferAttribute(sw,4));geo.setIndex(new T.BufferAttribute(idx,1));
  geo.computeBoundingSphere();geo.boundingSphere.radius*=1.6;
  return geo;
}
/* same interface as K.person (root, mesh, bones, pose, update, setPose, onHead, hipY), so tours can swap it in */
K.p100Person=function(o){
  o=o||{};var sc=o.scale||1.62,pick=o.pick||K.p100Pick(o.place);
  var geo=p100Geo(pick.cfg),sk=PK.KT.makeSkeleton(T),bones=sk.bones;
  bones[0].updateMatrixWorld(true);var skel=new T.Skeleton(bones);
  var mesh=new T.SkinnedMesh(geo,PK.mat);mesh.add(bones[0]);mesh.bind(skel,new T.Matrix4());mesh.scale.setScalar(sc);
  var root=new T.Group();root.add(mesh);root.userData.person=1;root.userData.kitPerson=1;root.userData.p100=pick.key;root.userData.p100Id=pick.id;
  var B={};bones.forEach(function(b){B[b.name]=b;});
  var rest={};Object.keys(B).forEach(function(n){rest[n]=B[n].quaternion.clone();});
  var restP=B.hips.position.clone();
  var mx=new T.AnimationMixer(mesh),A={idle:mx.clipAction(PK.clips.idle),walk:mx.clipAction(PK.clips.walk)},cur=null;
  function play(n){if(cur===n)return;var a=A[n];if(cur){A[cur].fadeOut(0.18);a.reset().fadeIn(0.18);}a.play();cur=n;}
  var P={root:root,mesh:mesh,bones:B,pose:o.pose||"stand",t:Math.random()*5,still:!!o.still,walking:false,rate:1,hipY:0.345*sc,scale:sc,p100:pick,pedProbe:null,legT:0};
  A.idle.time=Math.random()*3;
  function reset(){Object.keys(B).forEach(function(n){B[n].quaternion.copy(rest[n]);});B.hips.position.copy(restP);}
  P.applyPose=function(){
    var p=P.pose,s=Math.sin(P.t*5.2);
    function rx(n,a){var q=new T.Quaternion().setFromAxisAngle(new V(1,0,0),a);B[n].quaternion.copy(rest[n]).multiply(q);}
    function rz(n,a){var q=new T.Quaternion().setFromAxisAngle(new V(0,0,1),a);B[n].quaternion.multiply(q);}
    var lt=P.legT||0;
    if(p==="sit"||p==="pedal"||p==="ride"){var ped=p==="pedal"?(P.pedProbe!=null?P.pedProbe:s*0.32):0;rx("thigh_L",-1.5+ped+lt);rx("thigh_R",-1.5-ped+lt);rx("shin_L",1.45-ped*0.6-lt);rx("shin_R",1.45+ped*0.6-lt);
      if(p==="ride"){rz("thigh_L",P.spread||0.3);rz("thigh_R",-(P.spread||0.3));}}
    else if(p==="floor"){rx("thigh_L",-1.52+lt);rx("thigh_R",-1.52+lt);rx("shin_L",0.2-lt);rx("shin_R",0.2-lt);}
    if(p==="pedal"||p==="ride"){rx("upperArm_L",-0.9);rx("upperArm_R",-0.9);}
    if(p==="wave"){rz("upperArm_R",-2.3+Math.sin(P.t*6)*0.3);}
    if(p==="blind"){rx("upperArm_L",-1.1);rx("upperArm_R",-1.1);}
  };
  P.update=function(dt,camPos){
    P.t+=dt;var p=P.pose,anim=p==="stand"||p==="walk"||p==="wave"||p==="blind",fixed=p==="sit"||p==="floor"||p==="ride";
    if(P._first&&fixed)return;
    var near=!camPos||camPos.distanceTo(root.getWorldPosition(_v))<(PHONE?22:32);
    if(P._first&&!near)return;
    reset();
    if(anim){play(P.walking||p==="walk"?"walk":"idle");A.walk.timeScale=P.rate||1;mx.update(P.still?0:dt);}
    P.applyPose();mesh.updateMatrixWorld(true);P._first=true;
  };
  P.setPose=function(p){P.pose=p;P._first=false;P.update(0.016,null);};
  P.onHead=function(obj){B.head.add(obj);return obj;};
  P.dispose=function(){mx.stopAllAction();geo.dispose();};
  P.update(0.016,null);PEOPLE.push(P);
  return P;
};
/* ---------- Fariz's own chibi as the player (new-character channel, light look "current") ---------- */
var NA=null;
function naDecode(pack){
  if(NA&&NA.pack===pack)return NA;
  var bin=atob(pack.bin),u8=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i);
  var ab=u8.buffer;
  function s2l(c){c/=255;return c<=0.04045?c/12.92:Math.pow((c+0.055)/1.055,2.4);}
  var parts=pack.parts.map(function(p){var n=p.n,g=new T.BufferGeometry(),q=new Uint16Array(ab,p.pos,n*3),mn=p.box[0],mxx=p.box[1];
    var pos=new Float32Array(n*3);for(var i=0;i<n*3;i++){var k=i%3;pos[i]=mn[k]+q[i]/65535*(mxx[k]-mn[k]);}
    var nr=new Int8Array(ab,p.nor,n*3),nor=new Float32Array(n*3);for(i=0;i<n*3;i++)nor[i]=nr[i]/127;
    var cl=new Uint8Array(ab,p.col,n*3),col=new Float32Array(n*3),lut=new Float32Array(256);for(i=0;i<256;i++)lut[i]=s2l(i);for(i=0;i<n*3;i++)col[i]=lut[cl[i]];
    g.setAttribute("position",new T.BufferAttribute(pos,3));g.setAttribute("normal",new T.BufferAttribute(nor,3));g.setAttribute("color",new T.BufferAttribute(col,3));
    g.setAttribute("skinIndex",new T.Uint16BufferAttribute(new Uint8Array(ab,p.si,n*4),4));
    g.setAttribute("skinWeight",new T.BufferAttribute(new Uint8Array(ab,p.sw,n*4),4,true));
    if(p.uv!=null){var uq=new Uint16Array(ab,p.uv,n*2),uv=new Float32Array(n*2);for(i=0;i<n*2;i++)uv[i]=uq[i]/65535;g.setAttribute("uv",new T.BufferAttribute(uv,2));}
    g.setIndex(new T.BufferAttribute(p.i32?new Uint32Array(ab,p.idx,p.ni):new Uint16Array(ab,p.idx,p.ni),1));
    g.computeBoundingSphere();g.boundingSphere.radius*=1.5;
    return {p:p,g:g};});
  var clips=Object.keys(pack.clips).map(function(name){var c=pack.clips[name],tr=c.tracks.map(function(t){
      var k=t.p==="q"?4:3,raw=new Int16Array(ab,t.o,t.nf*k),v=new Float32Array(t.nf*k),sc=t.p==="q"?32767:8000,times=new Float32Array(t.nf);
      for(var i=0;i<v.length;i++)v[i]=raw[i]/sc;for(i=0;i<t.nf;i++)times[i]=Math.min(c.d,i/c.fps);
      var nm=pack.bones[t.b].n;
      return t.p==="q"?new T.QuaternionKeyframeTrack(nm+".quaternion",times,v):new T.VectorKeyframeTrack(nm+".position",times,v);});
    return new T.AnimationClip(name,c.d,tr);});
  NA={pack:pack,parts:parts,clips:clips};return NA;
}
K.nearAvatar=function(pack,o){
  o=o||{};var D=naDecode(pack),H=o.height||1.63,sc=H/pack.h;
  var rig=new T.Group();rig.name="Chibi_rig";
  var bones=pack.bones.map(function(b){var x=new T.Bone();x.name=b.n;x.position.fromArray(b.t);x.quaternion.fromArray(b.q);x.scale.fromArray(b.s);return x;});
  pack.bones.forEach(function(b,i){(b.p<0?rig:bones[b.p]).add(bones[i]);});
  rig.updateMatrixWorld(true);var skel=new T.Skeleton(bones);
  var hw=bones[pack.bones.findIndex(function(b){return b.n==="hips";})].getWorldPosition(new V()).y;
  var eyeY=(function(){var a=new V(),b=new V();bones.forEach(function(x){if(x.name==="eye_L")x.getWorldPosition(a);if(x.name==="eye_R")x.getWorldPosition(b);});return (a.y+b.y)/2;})();
  var skin=new T.MeshStandardMaterial({vertexColors:true,roughness:0.62,metalness:0,emissive:0x4b3429,emissiveIntensity:0.35});
  var body=new T.MeshStandardMaterial({vertexColors:true,roughness:0.72,metalness:0});
  var meshes=[],main=null;
  D.parts.forEach(function(x){var p=x.p,m;
    if(p.tex){var tex=new T.TextureLoader().load(p.tex);tex.flipY=false;tex.colorSpace=T.SRGBColorSpace;
      m=new T.SkinnedMesh(x.g,new T.MeshStandardMaterial({map:tex,roughness:0.8,metalness:0}));}
    else{var g=x.g;g.clearGroups();var gs=[];p.groups.forEach(function(q){var mi=p.mats[q[2]]==="skin"?0:1;
        if(gs.length&&gs[gs.length-1][2]===mi)gs[gs.length-1][1]+=q[1];else gs.push([q[0],q[1],mi]);});
      gs.forEach(function(q){g.addGroup(q[0],q[1],q[2]);});m=new T.SkinnedMesh(g,[skin,body]);main=m;}
    m.bind(skel,new T.Matrix4());rig.add(m);meshes.push(m);});
  var root=new T.Group(),holder=new T.Group();holder.add(rig);holder.scale.setScalar(sc);root.add(holder);
  root.userData.person=1;root.userData.kitPerson=1;root.userData.nearAvatar=1;
  var B={};bones.forEach(function(b){B[b.name]=b;});
  var rest={};bones.forEach(function(b){rest[b.name]=b.quaternion.clone();});var restHips=B.hips.position.clone();
  var mx=new T.AnimationMixer(rig),A={},cur=null;D.clips.forEach(function(c){A[c.name]=mx.clipAction(c);});
  function play(n){if(cur===n||!A[n])return;var a=A[n];if(cur){A[cur].fadeOut(0.2);a.reset().fadeIn(0.2);}a.play();cur=n;}
  /* head size for things worn on the head (masangin blindfold): from vertices tied to the head bone */
  var hb=bones.indexOf(B.head),box=new T.Box3(),pa=main.geometry.attributes.position,si=main.geometry.attributes.skinIndex,swt=main.geometry.attributes.skinWeight;
  for(var i=0;i<pa.count;i++)if(si.getX(i)===hb&&swt.getX(i)>0.9)box.expandByPoint(new V().fromBufferAttribute(pa,i));
  var P={root:root,mesh:main,meshes:meshes,bones:B,pose:o.pose||"stand",t:0,walking:false,rate:1,hipY:hw*sc,scale:sc,avatar:true,height:H,pedProbe:null,legT:0};
  function mq(b){var ch=[];for(var x=b;x&&x.isBone;x=x.parent)ch.unshift(x);var q=new T.Quaternion();ch.forEach(function(x){q.multiply(x.quaternion);});return q;}
  function rotM(n,axis,a){var b=B[n];if(!b)return;var qp=b.parent&&b.parent.isBone?mq(b.parent):new T.Quaternion();
    var qa=new T.Quaternion().setFromAxisAngle(axis,a);b.quaternion.premultiply(qp.clone().invert().multiply(qa).multiply(qp));}
  var X=new V(1,0,0),Z=new V(0,0,1);
  P.applyPose=function(){var p=P.pose,s=Math.sin(P.t*5.2);
    var lt=P.legT||0;
    if(p==="sit"||p==="pedal"||p==="ride"){var ped=p==="pedal"?(P.pedProbe!=null?P.pedProbe:s*0.32):0;rotM("thigh_L",X,-1.5+ped+lt);rotM("thigh_R",X,-1.5-ped+lt);rotM("shin_L",X,1.45-ped*0.6-lt);rotM("shin_R",X,1.45+ped*0.6-lt);
      if(p==="ride"){rotM("thigh_L",Z,P.spread||0.3);rotM("thigh_R",Z,-(P.spread||0.3));}}
    else if(p==="floor"){rotM("thigh_L",X,-1.52+lt);rotM("thigh_R",X,-1.52+lt);rotM("shin_L",X,0.2-lt);rotM("shin_R",X,0.2-lt);}
    if(p==="pedal"||p==="ride"){rotM("upperarm_L",X,-0.9);rotM("upperarm_R",X,-0.9);}
    if(p==="blind"){rotM("upperarm_L",X,-1.1);rotM("upperarm_R",X,-1.1);}
    if(p==="wave"){rotM("upperarm_R",Z,-2.3+Math.sin(P.t*6)*0.3);}
  };
  P.update=function(dt){P.t+=dt;var p=P.pose,anim=p==="stand"||p==="walk"||p==="wave"||p==="blind";
    bones.forEach(function(b){b.quaternion.copy(rest[b.name]);});B.hips.position.copy(restHips);
    if(anim){play(P.walking||p==="walk"?"walk":"idle");if(A.walk)A.walk.timeScale=(P.rate||1)*0.95;mx.update(dt);}
    else{mx.update(0);bones.forEach(function(b){b.quaternion.copy(rest[b.name]);});B.hips.position.copy(restHips);}
    P.applyPose();rig.updateMatrixWorld(true);};
  P.setPose=function(p){P.pose=p;if(p!=="stand"&&p!=="walk"&&p!=="wave"&&p!=="blind"){mx.stopAllAction();cur=null;}P.update(0.016);};
  /* things made for the C04 head (band of radius 0.215 at 0.172 above its head bone) are re-fitted to this head */
  P.onHead=function(obj){var w=new T.Group(),hbw=new T.Matrix4().copy(B.head.matrixWorld),hold=holder.matrixWorld.clone().invert();
    var inHolder=hold.multiply(hbw);  /* head bone in holder space (holder = model space, unscaled) */
    var r=Math.max(box.max.x-box.min.x,box.max.z-box.min.z)*0.53,c=new V((box.min.x+box.max.x)/2,eyeY,(box.min.z+box.max.z)/2);
    var want=new T.Matrix4().compose(c,new T.Quaternion(),new V(1,1,1).multiplyScalar(r/0.215));
    w.matrixAutoUpdate=false;w.matrix.copy(inHolder.invert().multiply(want));B.head.add(w);obj.position.set(0,0,0);w.add(obj);return obj;};
  P.update(0.016);
  return P;
};

/* ======================= v4: rides look seated (camera that shows the rider) ======================= */
/* Lowest skin point near a bone, measured on the posed skinned meshes (world y). Used to sit the body ON a seat:
   the hips bone is a joint inside the body, so the seat must meet the skin under it, not the joint. */
function legMask(m){if(m.userData._legMask)return m.userData._legMask;var g=m.geometry,si=g.attributes.skinIndex,sw=g.attributes.skinWeight,n=g.attributes.position.count,mask=new Uint8Array(n),bs=m.skeleton.bones;
  var isLeg=bs.map(function(b){return /thigh|shin|calf|knee|foot|toe|leg/i.test(b.name)?1:0;});
  if(si&&sw)for(var i=0;i<n;i++){var best=0,bw=-1;for(var j=0;j<4;j++){var w=sw.getComponent(i,j);if(w>bw){bw=w;best=si.getComponent(i,j);}}mask[i]=isLeg[best]||0;}
  m.userData._legMask=mask;return mask;}
K.skinLow=function(P,boneName,r,fwd,noLegs){var b=P.bones[boneName];if(!b)return null;P.root.updateMatrixWorld(true);var c=b.getWorldPosition(new V()),v=new V(),low=Infinity,r2=r*r,F=new V(0,0,1).transformDirection(P.root.matrixWorld);F.y=0;F.normalize();
  (P.meshes||[P.mesh]).forEach(function(m){if(!m||!m.isSkinnedMesh||!m.visible)return;var pos=m.geometry.attributes.position,n=pos.count,st=n>12000?2:1,lm=noLegs?legMask(m):null;
    for(var i=0;i<n;i+=st){if(lm&&lm[i])continue;m.getVertexPosition(i,v);v.applyMatrix4(m.matrixWorld);var dx=v.x-c.x,dz=v.z-c.z;if(dx*dx+dz*dz>r2||v.y>c.y+0.02)continue;if(fwd){var f=dx*F.x+dz*F.z;if(f<fwd[0]||f>fwd[1])continue;}if(v.y<low)low=v.y;}});
  return low===Infinity?null:{bone:c.y,low:low,drop:c.y-low};};
/* How far the hips bone sits above the skin under it (seat and back of the thighs, not the legs in front), in the current pose (cached per pose). */
K.seatDrop=function(P){P._drop=P._drop||{};if(P._drop[P.pose]!=null)return P._drop[P.pose];
  var k=(P.height||P.scale||1.62)/1.62,r=K.skinLow(P,"hips",0.2*k,[-0.16*k,0.06*k]);var d=r?Math.max(0,Math.min(0.25,r.drop)):0.04;P._drop[P.pose]=d;return d;};
/* Root height that puts the skin under the hips on a seat surface at seatY (+1 cm so nothing sinks). */
K.seatRootY=function(P,seatY){return seatY-P.hipY+K.seatDrop(P)+0.01;};
/* Points on a seated person (both rigs share these bone names). */
K.riderPoints=function(P){var out=[],v=new V();P.root.updateMatrixWorld(true);
  ["head","chest","hips","thigh_L","thigh_R","shin_L","shin_R"].forEach(function(n){var b=P.bones[n];if(!b)return;b.getWorldPosition(v);out.push(v.clone());});
  if(P.bones.head){var h=P.bones.head.getWorldPosition(new V());h.y+=0.22*(P.avatar?1:P.scale/1.62);out.push(h);}
  return out;};
/* Triangles of solid things within r of the rider (world space). Built once per sit: a merged park mesh is scanned
   triangle by triangle but only the few near the seat are kept, so the visibility test stays cheap on phones. */
var _kt=new T.Triangle(),_kp=new V();
K.localTris=function(roots,center,r){var out=[],a=new V(),b=new V(),c=new V(),r2=r*r,sp=new T.Sphere();
  roots.forEach(function(root){root&&root.traverse(function(o){if(!o.isMesh||o.isSkinnedMesh||o.isInstancedMesh||!o.geometry||!o.geometry.attributes.position)return;
    for(var x=o;x;x=x.parent){if(!x.visible)return;if(x.userData&&(x.userData.kitPerson||x.userData.person||x.userData.__sys||x.userData.kitSparkle||x.userData.kitTicker))return;}
    if(o.material&&(o.material.colorWrite===false||o.material.transparent&&o.material.opacity<0.5))return;
    var g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();sp.copy(g.boundingSphere).applyMatrix4(o.matrixWorld);if(sp.center.distanceTo(center)>sp.radius+r)return;
    var P=g.attributes.position,I=g.index,n=I?I.count:P.count,m=o.matrixWorld;
    for(var i=0;i<n;i+=3){var i0=I?I.getX(i):i,i1=I?I.getX(i+1):i+1,i2=I?I.getX(i+2):i+2;
      a.fromBufferAttribute(P,i0).applyMatrix4(m);if(a.distanceToSquared(center)>r2){b.fromBufferAttribute(P,i1).applyMatrix4(m);if(b.distanceToSquared(center)>r2){c.fromBufferAttribute(P,i2).applyMatrix4(m);if(c.distanceToSquared(center)>r2){_kt.set(a,b,c);_kt.closestPointToPoint(center,_kp);if(_kp.distanceToSquared(center)>r2)continue;}}}
      b.fromBufferAttribute(P,i1).applyMatrix4(m);c.fromBufferAttribute(P,i2).applyMatrix4(m);out.push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z);}});});
  return new Float32Array(out);};
var _ray=new T.Ray(),_ta=new V(),_tb=new V(),_tc=new V(),_th=new V();
function blockedBy(tris,from,to){var d=to.clone().sub(from),L=d.length();_ray.set(from,d.multiplyScalar(1/L));
  for(var i=0;i<tris.length;i+=9){_ta.set(tris[i],tris[i+1],tris[i+2]);_tb.set(tris[i+3],tris[i+4],tris[i+5]);_tc.set(tris[i+6],tris[i+7],tris[i+8]);
    if(_ray.intersectTriangle(_ta,_tb,_tc,false,_th)&&_th.distanceTo(from)<L-0.06)return true;}return false;}
/* Seat fit (all rigs): sit the skin under the hips on the seat top, then tilt the legs (legT) until the soles reach the
   floor or footrest found under the feet. Pedal riders are fitted at the bottom of the pedal stroke. Returns
   {rootY, legT, reach} where reach=false means the feet cannot reach: the seat then needs a footrest. */
K.seatFit=function(P,seatY,tris,holder,opt){opt=opt||{};var pose=P.pose,root=holder||P.root,k=(P.height||P.scale||1.62)/1.62;
  /* the seat top is measured, not assumed: first upward face under the hips (within 15 cm of the given height) */
  if(tris){root.updateMatrixWorld(true);var hp=P.bones.hips.getWorldPosition(new V()),o0=new V(hp.x,seatY+0.15,hp.z),ds=faceDist(tris,o0,new V(0,-1,0),0.32,1);if(ds!=null)seatY=o0.y-ds;}
  /* skin under the hips, measured once with level thighs (the legs must not count as the seat contact) */
  P.legT=0;P.pedProbe=null;P.setPose(pose);root.updateMatrixWorld(true);var r0=K.skinLow(P,"hips",0.2*k,[-0.16*k,0.12*k],true),d=r0?Math.max(0,Math.min(0.45*k,r0.drop)):0.04;
  function place(t){P.legT=t;P.pedProbe=pose==="pedal"?0.32:null;P.setPose(pose);root.updateMatrixWorld(true);
    var hipW=P.bones.hips.getWorldPosition(new V()).y;root.position.y+=(seatY+0.01+d)-hipW;root.updateMatrixWorld(true);var f=K.skinLow(P,"foot_L",0.13*k);return {sole:f?f.low:null,foot:P.bones.foot_L.getWorldPosition(new V())};}
  var slide=0,F=new V(0,0,1).transformDirection(P.root.matrixWorld),DN=new V(0,-1,0);F.y=0;F.normalize();
  /* floor or footrest under the foot: first upward face below the seat top (a footrest above a hanging foot counts) */
  function floorAt(b){var o=new V(b.foot.x,pose==='floor'?b.foot.y+0.15:seatY-0.06,b.foot.z),d0=faceDist(tris,o,DN,3,1);return d0==null?null:o.y-d0;}
  /* foot tucked under the seat itself (legs would pass through it): an underside right below the seat top, above the floor */
  function under(b,fy){if(fy==null||seatY-fy<0.15)return false;var o=new V(b.foot.x,seatY-0.03,b.foot.z);return faceDist(tris,o,DN,0.16,-1)!=null;}
  function fitLegs(){var a=place(0),fy=floorAt(a);if(fy==null||a.sole==null)return null;
    if(Math.abs(a.sole-(fy+0.01))<=0.015)return {t:0,b:a,fy:fy};
    var lo=pose==='floor'?-0.55:-0.6,hi=pose==='floor'?0.3:0.95,best=a,bt=0,bf=fy;
    for(var i=0;i<10;i++){var t=(lo+hi)/2,b=place(t),f=floorAt(b);if(b.sole==null||f==null)break;
      if(b.sole>f+0.01)lo=t;else hi=t;best=b;bt=t;bf=f;}
    return {t:bt,b:best,fy:bf};}
  var res=null,lp=root.parent,step=new V();
  for(var it=0;it<8&&tris;it++){res=fitLegs();if(opt.noSlide||!res||!under(res.b,res.fy)||slide>=0.3)break;
    /* deep bench, short legs: slide toward the front edge so the legs hang over it */
    slide+=0.04;step.copy(F).multiplyScalar(0.04);
    if(lp){var w0=root.getWorldPosition(new V()),w1=w0.clone().add(step);lp.worldToLocal(w0);lp.worldToLocal(w1);root.position.add(w1.sub(w0));}else root.position.add(step);
    root.updateMatrixWorld(true);}
  if(!res){place(0);P.pedProbe=null;P.setPose(pose);return {rootY:root.position.y,legT:0,slide:slide,reach:null};}
  place(res.t);P.pedProbe=null;P.setPose(pose);
  return {rootY:root.position.y,seatY:seatY,legT:res.t,floorY:res.fy,sole:res.b.sole,slide:slide,under:under(res.b,res.fy),reach:Math.abs(res.b.sole-(res.fy+0.01))<=0.05};};
/* nearest hit along dir whose face points up (side>0: floors, footrests, seat tops) or down (side<0: undersides) */
var _e1=new V(),_e2=new V(),_n=new V();
function faceDist(tris,from,dir,far,side){_ray.set(from,dir);var best=far;
  for(var i=0;i<tris.length;i+=9){_ta.set(tris[i],tris[i+1],tris[i+2]);_tb.set(tris[i+3],tris[i+4],tris[i+5]);_tc.set(tris[i+6],tris[i+7],tris[i+8]);
    if(!_ray.intersectTriangle(_ta,_tb,_tc,false,_th))continue;_n.crossVectors(_e1.subVectors(_tb,_ta),_e2.subVectors(_tc,_ta)).normalize();
    if(side>0?_n.y<0.5:_n.y>-0.5)continue;var d=_th.distanceTo(from);if(d<best)best=d;}return best<far?best:null;}
function blockedDist(tris,from,dir,far){_ray.set(from,dir);var best=far;
  for(var i=0;i<tris.length;i+=9){_ta.set(tris[i],tris[i+1],tris[i+2]);_tb.set(tris[i+3],tris[i+4],tris[i+5]);_tc.set(tris[i+6],tris[i+7],tris[i+8]);
    if(_ray.intersectTriangle(_ta,_tb,_tc,false,_th)){var d=_th.distanceTo(from);if(d<best)best=d;}}return best<far?best:null;}
/* share of the rider's points the camera can see past nearby solids (people never block) */
K.riderVisible=function(camPos,P,roots,tris){tris=tris||K.localTris(roots,P.bones.hips.getWorldPosition(new V()),3.5);var pts=K.riderPoints(P),ok=0;
  pts.forEach(function(p){if(!blockedBy(tris,camPos,p))ok++;});return pts.length?ok/pts.length:0;};
/* Engine camera (behind tour.yaw at distance dist): pick the yaw offset, relative to the seat's facing, that shows the rider
   best, so a seat back or roof never hides them. Returns {off, vis}. */
/* Ride camera. The engine camera sits cos(pitch)*dist behind tour.pos along yaw, at groundY+2.1+sin(pitch)*dist, and looks at
   tour.pos+3.2 ahead at groundY+2.15. While seated we move only those inputs (no engine change): the camera lands D metres from
   the rider at chest height, on the side where no seat back, wall or roof hides the body, and the rider stays in the middle. */
K.rideCamPos=function(hips,yaw,pitch,D,dist){var f=new V(Math.sin(yaw),0,Math.cos(yaw)),lookY=hips.y+0.25;
  return new V(hips.x-f.x*D,lookY-0.05+Math.sin(pitch)*dist,hips.z-f.z*D);};
K.rideBestOffset=function(o){var P=o.rider,hips=P.bones.hips.getWorldPosition(new V()),list=K.localTris(o.blockers,hips,Math.max(3.5,o.D+0.5)),best={off:0.65,pitch:0.06,vis:-1};
  var base=o.seatYaw+Math.PI,cands=o.cands||[0.65,-0.65,1.1,-1.1,0.35,-0.35,1.57,-1.57,2.3,-2.3],pitches=o.pitches||[0.05,0.12];
  /* low camera first (under roofs and awnings); on a vehicle, the side of the rider away from the vehicle's middle wins a tie */
  pitches.forEach(function(pt,j){cands.forEach(function(c,i){var cp=K.rideCamPos(hips,base+c,pt,o.D,o.dist);
    var v=K.riderVisible(cp,P,null,list)-i*0.003-j*0.006;if(o.center){var a=new V(cp.x-o.center.x,0,cp.z-o.center.z).length(),b2=new V(hips.x-o.center.x,0,hips.z-o.center.z).length();v+=Math.max(-0.05,Math.min(0.05,(a-b2-o.D)*0.05));}
    if(v>best.vis){best={off:c,pitch:pt,vis:v};}});});
  return best;};
/* Per frame while seated: keep the camera on that side of the rider; the user's drag still turns it (yaw and pitch). */
K.RideCam=function(){this.on=false;};
K.RideCam.prototype.start=function(tour,o){this.dist=o.dist;this.D=o.D||(o.dist>10?5:4.2);
  this.o=o;var b=o.blockers?K.rideBestOffset({rider:o.rider,blockers:o.blockers,seatYaw:o.seatYaw,seatY:o.seatY,dist:o.dist,D:this.D,center:o.center&&o.center()}):{off:o.off!=null?o.off:0.65,pitch:0.06,vis:null};
  this.prevGround=tour.groundY;this.on=true;this.off=b.off;this.vis=b.vis;this.drag=0;this.seatY=o.seatY;this.rider=o.rider;
  tour.pitch=b.pitch;tour.yaw=o.seatYaw+Math.PI+b.off;this.last=tour.yaw;tour.snapCam=true;return b;};
K.RideCam.prototype.update=function(tour,seatYaw,seatY){if(!this.on)return;
  /* on a moving vehicle the view is checked again every 0.7 s; if the rider got hidden the camera moves to a clear side */
  var now=performance.now();if(this.o.moving&&this.o.blockers&&(!this.tc||now-this.tc>700)){this.tc=now;
    var cp=K.rideCamPos(this.rider.bones.hips.getWorldPosition(new V()),tour.yaw,tour.pitch,this.D,this.dist),
      list=K.localTris(this.o.blockers,this.rider.bones.hips.getWorldPosition(new V()),this.D+0.5);
    if(K.riderVisible(cp,this.rider,null,list)<0.75){var nb=K.rideBestOffset({rider:this.rider,blockers:this.o.blockers,seatYaw:seatYaw,dist:this.dist,D:this.D,center:this.o.center&&this.o.center()});
      if(nb.vis>0.75){this.off=nb.off;this.drag=0;tour.pitch=nb.pitch;this.last=tour.yaw=seatYaw+Math.PI+nb.off;}}}
  var d=tour.yaw-this.last;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;this.drag+=d;
  tour.yaw=seatYaw+Math.PI+this.off+this.drag;this.last=tour.yaw;tour.pitch=Math.min(tour.pitch,0.6);
  var hips=this.rider.bones.hips.getWorldPosition(new V()),f=new V(Math.sin(tour.yaw),0,Math.cos(tour.yaw)),k=Math.cos(tour.pitch)*this.dist-this.D;
  tour.pos.x=hips.x+f.x*k;tour.pos.z=hips.z+f.z*k;tour.groundY=hips.y+0.25-2.15;};
K.RideCam.prototype.stop=function(tour){if(!this.on)return;this.on=false;tour.groundY=this.prevGround||0;tour.snapCam=true;};

K.version=4;
window.SimbaTourKit=K;
(window.__simbaKitWaiters||[]).forEach(function(f){try{f(K);}catch(e){console.error(e);}});window.__simbaKitWaiters=[];
})();
