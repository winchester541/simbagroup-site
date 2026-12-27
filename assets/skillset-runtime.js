/* Simba Trip skillset v2 runtime (R1-R53 + R51b), rollout Jogja-first.
   One tour at a time: a tour gets the runtime only when its id is in
   DONE below (DONE = skillset applied/enabled, NOT gate pass: every
   tour so far is gate PARTIAL until Fariz phone-checks it; added one
   by one, scan before/after, gate honest). Every other tour is
   untouched: apply() returns immediately and nothing is loaded for it.
   Model tours: Alun-alun Kidul v5 + Parangtritis r3 (their own blocks).
   This runtime applies the same kit upgrades generically to a built tour:
   Project100 people + Fariz chibi, faint sparkle path, layered backdrop,
   spotBuild tagging of the real built thing, every parked vehicle drivable
   anywhere (joystick/WASD, footprint collision, total exit R51b), micro
   motion (wheels roll v/r, horse 4-beat gait), auto-path re-plan watchdog,
   zoned static merge (draw calls down). Per-tour config in CONFIG. */
(function(){
"use strict";
var DONE={borobudur:1,prambanan:1,keraton:1,tamansari:1,malioboro:1,merapi:1,breksi:1,heha:1,obelix:1,seaview:1,pengger:1,mangunan:1,timang:1,jomblang:1,pindul:1,bintang:1,beringharjo:1,ullen:1,bhumi:1,ibarbo:1,suraloka:1,ledok:1,ratuboko:1,candiijo:1,indrayanti:1,drini:1,wediombo:1,sadranan:1,nglambor:1,siung:1,ngobaran:1,srigethuk:1,puncaksegoro:1,kalibiru:1,pulepayung:1,waduksermo:1,kiskendo:1,sonobudoyo:1,vredeburg:1,tamanpintar:1,jogjabay:1,sambisari:1,kalasan:1,sari:1,hehaocean:1,dieng:1,nepal:1,menjer:1,silancur:1,lawangsewu:1,kotalama:1,sampookong:1,dusunsemilir:1,saloka:1,gedongsongo:1,elingbening:1,rawapening:1,ambarawa:1,majt:1,keratonsolo:1,mangkunegaran:1,tjolomadoe:1,zayed:1,pasargede:1,laweyan:1,balekambangsolo:1,sukuh:1,cetho:1,grojogansewu:1,kemuning:1,jumog:1,ponggok:1,plaosan:1,sewu:1,rawajombor:1,baturraden:1,jenggala:1,menarateratai:1};
var CONFIG={
  borobudur:{
    bounds:[-72,142,-68,72],
    backdrop:{palette:[0x4a7d5a,0x6b9a7d,0x9fc3b4],seed:7},
    /* andong at (40,-30) horse +X; buses/EVs auto-detected, front -X */
    vehicles:[{at:[40,-30],kind:"andong",label:"Andong",forward:"+x",seat:[-0.6,1.95,0],horse:true}],
    /* temple balustrade colliders (walk-through fix): same halves as builder */
    extraColliders:function(){
      var halves=[30.5,27.5,24.5,21.5,18.5,15.5],out=[];
      halves.forEach(function(half){
        var segLen=half-3.4;
        [-1,1].forEach(function(sgn){
          var c=sgn*(3.4+segLen/2),e=half-0.28;
          out.push({x:c,z:e,hw:segLen/2,hd:0.45});
          out.push({x:c,z:-e,hw:segLen/2,hd:0.45});
          out.push({x:e,z:c,hw:0.45,hd:segLen/2});
          out.push({x:-e,z:c,hw:0.45,hd:segLen/2});
        });
      });
      return out;
    }
  },
  breksi:{
    /* GATE REPORT 2026-12-27 (9/359, headless scan before->after, phone
       check PENDING Fariz): visible meshes 1353->1298 (merge), visible
       tris 126980->269661 (32 p100 people 131k + 15 pavilions; phone
       perf NOT proven), spotBuild 0/22->22/22 (7 real tagged + 15
       pavilions beside road/temple/summit), parked drivable 3 bus +
       4 mobil + 2 jeep Shiva (player/convoy jeep excluded), drive
       proven bus 9 m/s 54.7m, mobil 11 m/s 65.1m, jeep 10 m/s 47.3m,
       Turun total exit moved 0.000m, graph nodes + spots 0 blocked,
       cliff walls/Pos/Banyunibo/Ijo walk-through fixed; still open:
       Arca Gupolo (graph node on it), amphitheatre seating (walkable),
       summit gazebo (breksiBlocked exempts curH>=7). People 32 +
       near-chibi avatar headless-verified. Gate: PARTIAL, not pass. */
    /* same limits as breksiBlocked */
    bounds:[-122,132,-104,96],
    backdrop:{palette:[0x3d7a44,0x6b9a7d,0x9fc3b4],seed:13},
    /* buildJeep front is +X; rotated parked jeeps auto-detect as mobil/-x,
       and the rotated SIMBA bus (ry .55) misses auto-detection entirely
       (world bbox W 8.1 > 4.4), so all three are listed and override.
       Player jeep (extras.jeep) + convoy jeep excluded generically. */
    vehicles:[{at:[-93,57],kind:"bus",label:"Bus",forward:"-x",
        seat:[-4.18,1.38,0.55]},
      /* jeep1 rear overlapped the warung collider: footprint blocked at
         spawn, drive stuck at 0 m/s; spawn 2 m clear of it */
      {at:[-40,47],spawn:[-41,45,0.2],kind:"jeep",
        label:"Jeep Shiva Plateau",forward:"+x",seat:[0.45,1.56,-0.42]},
      {at:[-31,47],kind:"jeep",label:"Jeep Shiva Plateau",
        forward:"+x",seat:[0.45,1.56,-0.42]}],
    /* journey/road/temple spots with little built mass: pavilion beside
       the road / off the temple terrace, never on the spot point itself
       (summit pavilions off the stair exit and sunset edge) */
    pavilionAt:{brkApproach:[-90,46],brkLoket:[-72,44],brkParking:[-48,34],
      brkPlaza:[-20,8],brkAmphi:[15,12],brkPond:[10,-21],brkProps:[62,2],
      brkSunset:[52,24],brkKuliner:[-14,36],brkMasjid:[-20,52],
      brkJeep:[-28,41],brkBanyu:[28,-59],brkSelo:[75,-63],brkIjo:[99,-42],
      brkReturn:[-78,52]},
    /* cliff wall boxes had no colliders: ground() is 0 inside them until
       x=44, so the whole 30 m wall was walk-through from the plaza.
       Summit spots (curH 14) are exempt in breksiBlocked, so the top
       stays walkable; stair corridor z 2..14 sits between the walls. */
    extraColliders:function(){return[
      {x:36,z:-24,hw:10,hd:24},{x:36,z:32,hw:10,hd:16},
      {x:52,z:-44,hw:13,hd:7.5},{x:52,z:52,hw:13,hd:7.5},
      {x:-34,z:15,hw:3.4,hd:2.6},          /* Pos Informasi (jeepN1 stays open) */
      {x:36,z:-72,hw:3.2,hd:3.2},          /* Candi Banyunibo */
      {x:106,z:-48,hw:3.2,hd:3.2}];}       /* Candi Ijo (spot stays open) */
  },
  heha:{
    /* GATE REPORT 2026-12-27 (10/359, headless scan before->after, phone
       check PENDING Fariz): visible meshes 1269->1392, visible tris
       115066->316108 (31 p100 people + 17 pavilions + backdrop; phone
       perf NOT proven), spotBuild 0/25->25/25 (7 real tagged + ATV quad
       + 17 pavilions beside spot; hhMushola tag landed on tree beside
       mushola), parked drivable 2 bus + 4 mobil + 3 ATV (bumper cars =
       moving ride, left), drive proven bus 9 m/s 16.7m (stopped by
       parked bus), mobil 11 m/s 39.3m, ATV 9 m/s 40.8m, Turun total
       exit moved 0.000m, graph 38 nodes + 25 spots 0 blocked. Runtime
       fixes this tour: apply() resolved stale tour.spots (previous
       tour's spots at loadTourPlace time), cloud groups excluded from
       spotBuild, rotated-vehicle collider orientation/ghost. Still
       open: bumper arena + slide chute walk-through, avatar not
       headless-verified. Gate: PARTIAL, not pass. */
    /* same limits as hehaBlocked; terraces y0..14, kota/sunset barat */
    bounds:[-95,125,-105,132],
    backdrop:{palette:[0x3d7a44,0x6b9a7d,0x9fc3b4],seed:17},
    /* parked vehicles sit on terraces (bus/car y=10, ATV y=2) so generic
       auto-detection (bb.min.y<=0.8) misses every one: list them all.
       Buses rotated PI/2 in kantong parkir, front -X local. Cars front
       +X. ATV quads front +X (handlebar). Bumper cars are a moving ride
       (extras.bumperCars), not parked: left as ride. */
    vehicles:[
      {at:[100,2],kind:"bus",label:"Bus",forward:"-x",seat:[-4.18,1.38,0.55]},
      {at:[100,30],kind:"bus",label:"Bus",forward:"-x",seat:[-4.18,1.38,0.55]},
      {at:[84,44],kind:"mobil",label:"Mobil",forward:"+x",seat:[0,1.05,0.4]},
      {at:[78,44],kind:"mobil",label:"Mobil",forward:"+x",seat:[0,1.05,0.4]},
      {at:[84,-34],kind:"mobil",label:"Mobil",forward:"+x",seat:[0,1.05,0.4]},
      {at:[78,-34],kind:"mobil",label:"Mobil",forward:"+x",seat:[0,1.05,0.4]},
      {at:[-8,95],kind:"atv",label:"ATV",forward:"+x",seat:[-0.25,1.25,0]},
      {at:[3,101],kind:"atv",label:"ATV",forward:"+x",seat:[-0.25,1.25,0]},
      {at:[-4,102],kind:"atv",label:"ATV",forward:"+x",seat:[-0.25,1.25,0]}],
    /* 16 spots have <300 tris of built mass within 7 m (big low-tri
       terrace buildings), so a visitor pavilion is built BESIDE the
       spot, off the graph path, on the same terrace. Low-terrace
       pavilions (Zona Aksi/Lagoon) get the generic collider; high
       terraces need explicit colliders below or they are walk-through. */
    pavilionAt:{hhBus:[86,12],hhFront:[74,16],hhLoket:[72,-12],
      hhLock:[44,-5],hhBalloon:[16,-3],hhSkybar:[27,-32],
      hhBridge:[26,22],hhFood:[-14,44],hhCinema:[-19,79],
      hhSlide:[8,76],hhGoa:[-25,90],hhMirror:[-52,84],
      hhLagoon:[-38,119],hhPillar:[-18,100],hhCamp:[52,-62],hhSouvenir:[60,26],
      hhReturn:[83,35]},
    extraColliders:function(){
      return [[86,12,10],[74,16,10],[72,-12,10],[44,-5,8],[16,-3,8],
        [27,-32,11],[26,22,8],[-14,44,5],[52,-62,10],[60,26,10],
        [83,35,10]].map(function(q){
          return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2]};});}
  },
  obelix:{
    /* GATE REPORT 2026-12-27 (11/359, headless scan before->after, phone
       check PENDING Fariz): visible meshes 1073->1224, visible tris
       90238->249341 (26 p100 people + 14 pavilions + backdrop; phone
       perf NOT proven), spotBuild 0/21->21/21 (7 real tagged + 14
       pavilions beside spot), parked drivable 2 bus + 4 mobil (animated
       shuttle excluded), drive proven bus 9 m/s 15.7m, mobil 11 m/s
       40.3m, Turun total exit moved 0.000m, graph 26 nodes + 21 spots
       0 blocked (resto spot/node was blocked by its own collider,
       hd 5.9->5.4). Runtime fixes this tour: extras.shuttle excluded
       from parked, wheel detection relative to vehicle base (terrace
       cars y=10 now roll). Still open: amphitheatre seating + beanbags
       walk-through, avatar not headless-verified. Gate: PARTIAL. */
    /* same limits as obelixBlocked; terraces y0 bus bawah, y5 plaza
       selatan, y8 taman batu, y10 parkir atas/loket, y12 Casa/mushola;
       sunset + lampu kota Jogja di barat */
    bounds:[-95,130,-95,115],
    backdrop:{palette:[0x3d7a44,0x6b9a7d,0x9fc3b4],seed:19},
    /* buses rotated PI/2 di parkir bawah (front -X local, seperti HeHa);
       4 mobil parkir atas y=10 missed by auto-detection (bb.min.y>0.8),
       front +X. Shuttle = animated ride (extras.shuttle), excluded
       generically from parked/drivable. */
    vehicles:[
      {at:[104,78],kind:"bus",label:"Bus",forward:"-x",seat:[-4.18,1.38,0.55]},
      {at:[104,94],kind:"bus",label:"Bus",forward:"-x",seat:[-4.18,1.38,0.55]},
      {at:[84,18],kind:"mobil",label:"Mobil",forward:"+x",seat:[0,1.05,0.4]},
      {at:[92,18],kind:"mobil",label:"Mobil",forward:"+x",seat:[0,1.05,0.4]},
      {at:[100,30],kind:"mobil",label:"Mobil",forward:"+x",seat:[0,1.05,0.4]},
      {at:[84,32],kind:"mobil",label:"Mobil",forward:"+x",seat:[0,1.05,0.4]}],
    /* 14 spots have <300 tris of built mass within 7 m (arches/bottle/
       tent/edge/swing are low-tri), so a visitor pavilion is built
       BESIDE the spot, off the graph path, on the same terrace.
       y0 pavilions get the generic collider; terraces need explicit
       colliders below or they are walk-through. */
    pavilionAt:{obBus:[84,92],obReturn:[106,68],obRoad:[76,30],
      obLoket:[80,2],obStamp:[64,14],obWest:[34,-6],obRock:[24,-12],
      obTent:[20,-30],obEdge:[-50,-36],obSwing:[-30,22],obAmphi:[14,70],
      obStage:[8,46],obSunset:[-48,60],obOther:[8,26]},
    extraColliders:function(){
      return [[76,30,10],[80,2,10],[64,14,10],[34,-6,8],[24,-12,8],
        [20,-30,8],[-50,-36,8],[-30,22,8],[14,70,5],[8,46,5],
        [-48,60,5],[8,26,8]].map(function(q){
          return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2]};});}
  },
  seaview:{
    /* GATE REPORT 2026-12-27 (12/359, headless scan before->after, phone
       check PENDING Fariz): visible meshes 1234->1182 (merge), visible
       tris 122646->259895 (27 p100 people + 18 pavilions + backdrop;
       phone perf NOT proven), spotBuild 0/25->25/25 (7 real tagged +
       18 pavilions beside spot), parked drivable 2 bus + 3 mobil
       (animated shuttle excluded), drive proven bus 7.4 m/s 8.7m
       (stopped by parked bus), mobil 11 m/s 20.3m, Turun total exit
       moved 0.000m, graph 38 nodes + 25 spots 0 blocked (Nest spot/
       node was blocked by its own collider, hd 6.7->3.4). Runtime
       fix this tour: backdrop openSouth (no hill cones in the sea).
       Still open: bus2 forward blocked by steep shuttle-ramp terrace
       step (0.7m; reverse into parking works, bus besar memang tidak
       naik), amphitheatre mosaic seating + Nest net edge walkable,
       avatar not headless-verified. Gate: PARTIAL, not pass. */
    /* same limits as seaviewBlocked; terraces y0 bus bawah, y10 plaza
       masuk/loket/gift, y8 taman berteras, y12 Element/pool/Goa,
       y5 amphitheatre & tepi tebing; laut + sunset di selatan/barat */
    bounds:[-112,132,-108,70],
    backdrop:{palette:[0x3d7a44,0x6b9a7d,0x9fc3b4],seed:23,openSouth:true},
    /* buses rotated PI/2 di parkir bawah (front -X local, seperti
       HeHa/Obelix); 3 mobil parkir atas y=10 missed by auto-detection
       (bb.min.y>0.8), front +X. Shuttle Elf = animated ride
       (extras.shuttle), excluded generically from parked/drivable. */
    vehicles:[
      {at:[114,-88],kind:"bus",label:"Bus",forward:"-x",seat:[-4.18,1.38,0.55]},
      {at:[114,-68],kind:"bus",label:"Bus",forward:"-x",seat:[-4.18,1.38,0.55]},
      {at:[106,-32],kind:"mobil",label:"Mobil",forward:"+x",seat:[0,1.05,0.4]},
      {at:[114,-32],kind:"mobil",label:"Mobil",forward:"+x",seat:[0,1.05,0.4]},
      {at:[110,-19],kind:"mobil",label:"Mobil",forward:"+x",seat:[0,1.05,0.4]}],
    /* 18 spots have <300 tris of built mass within 7 m (signs/rails/
       decks/edge are low-tri), so a visitor pavilion is built BESIDE
       the spot, off the graph path, on the same terrace. y0 pavilions
       get the generic collider; terraces need explicit colliders
       below or they are walk-through. */
    pavilionAt:{svBus:[82,-84],svReturn:[74,-80],svRoad:[82,-46],
      svSignpost:[48,8],svGarden:[26,-12],svDelLuna:[-50,-50],
      svPool:[-48,-2],svBridge:[14,16],svAmphi:[-22,14],
      svSkyDeck:[-40,52],svStairs:[-24,50],svSea:[-38,24],
      svNest:[6,44],svSwing:[37,25],svFood:[36,-4],
      svMushola:[-34,-38],svLight:[-4,-20],svGift:[88,16]},
    extraColliders:function(){
      return [[82,-46,8],[48,8,10],[26,-12,8],[-50,-50,12],[-48,-2,12],
        [14,16,8],[-22,14,8],[-40,52,5],[-24,50,5],[-38,24,5],[6,44,5],
        [37,25,5],[36,-4,8],[-34,-38,8],[-4,-20,8],[88,16,10]].map(function(q){
          return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2]};});}
  },
  pengger:{
    /* GATE REPORT 2026-12-27 (13/359 applied/partial, headless scan before->after,
       phone check PENDING Fariz): visible meshes 819->1127, visible
       tris 56044->174889 (22 p100 people + 18 pavilions + backdrop;
       phone perf NOT proven), spotBuild 0/21->21/21 (3 real tagged
       hand/warung/bridge + 18 pavilions beside spot), parked drivable
       2 bus + 3 mobil + 4 jeep Dlingo (animated jeepMove excluded),
       drive proven bus 9 m/s 36.6-50.7m, mobil 11 m/s, jeep 10 m/s
       34.3-45.8m, Turun total exit moved 0.000m all 9, graph 43 nodes
       + 21 spots 0 blocked (triA node was inside Sabrang hut collider,
       moved), people 22, avatar not headless-verified. Runtime fixes
       this tour: spotsVar (PENGER_SPOTS one G), extras.jeepMove
       excluded from parked, backdrop openWest (lampu kota/sunset).
       Still open: hammock + bridge rails + hand/thumb decks walkable,
       pine trunks (instanced) walk-through. Gate: PARTIAL, not pass. */
    spotsVar:"PENGER_SPOTS",
    /* same limits as penggerBlocked; terraces y0 jalan/parkir timur,
       y7 hutan bawah, y10 hutan tengah, y13 teras tangan tepi lembah;
       dataran + lampu kota Jogja + sunset di barat */
    bounds:[-88,118,-62,62],
    backdrop:{palette:[0x2e6b3e,0x4a7d5a,0x9fc3b4],seed:29,openWest:true},
    /* buses front -X (windshield -5.53); cars hood +X; parked jeeps
       under canopy front -Z (grille z-1.98). Animated jeepMove on the
       road (extras.jeepMove) excluded generically from parked. */
    vehicles:[
      {at:[102,24],kind:"bus",label:"Bus",forward:"-x",seat:[-4.18,1.38,0.55]},
      {at:[102,-24],kind:"bus",label:"Bus",forward:"-x",seat:[-4.18,1.38,0.55]},
      {at:[92,40],kind:"mobil",label:"Mobil",forward:"+x",seat:[-0.2,1.05,0.4]},
      {at:[92,-40],kind:"mobil",label:"Mobil",forward:"+x",seat:[-0.2,1.05,0.4]},
      {at:[110,42],kind:"mobil",label:"Mobil",forward:"+x",seat:[-0.2,1.05,0.4]},
      {at:[77,-26],kind:"jeep",label:"Jeep Dlingo",forward:"-z",seat:[0.42,1.35,0.55]},
      {at:[77,-18],kind:"jeep",label:"Jeep Dlingo",forward:"-z",seat:[0.42,1.35,0.55]},
      {at:[77,-10],kind:"jeep",label:"Jeep Dlingo",forward:"-z",seat:[0.42,1.35,0.55]},
      {at:[77,-2],kind:"jeep",label:"Jeep Dlingo",forward:"-z",seat:[0.42,1.35,0.55]}],
    /* spots with <300 tris built mass within 7 m (signs/stairs/trail/
       edge are low-tri, pines are instanced): visitor pavilion BESIDE
       the spot, off the graph path, on the same terrace. y0 pavilions
       get the generic collider; terraces need explicit colliders. */
    pavilionAt:{pgBus:[86,32],pgRoad:[65,-8],pgLoket:[50,20],
      pgStairs:[48,13],pgSign:[40,8],pgTrail:[28,2],pgMap:[22,14],
      pgGate2:[10,-8],pgFork:[-14,8],pgSabrang:[-10,-38],
      pgHand:[-54,-24],pgThumb:[-82,-18],pgWarung:[-8,20],
      pgMusola:[-36,18],pgSwings:[-38,24],pgBridge:[-8,52],
      pgTriangle:[-26,-50],pgView:[-56,2],pgNight:[-78,-20],
      pgExit:[52,-20],pgReturn:[82,-14]},
    extraColliders:function(){
      var pav=[[48,13,0],[40,8,7],[28,2,7],[22,14,7],[10,-8,7],
        [-14,8,10],[-10,-38,10],[-54,-24,13],[-82,-18,13],[-8,20,10],
        [-36,18,10],[-38,24,10],[-8,52,10],[-26,-50,10],[-56,2,13],
        [-78,-20,13]].map(function(q){
          return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2]};});
      /* parking sign wall + viewpoint rocks had no colliders */
      pav.push({x:88,z:8,hw:0.6,hd:6,y:0});
      pav.push({x:-64,z:6,hw:1.7,hd:1.3,y:13});
      return pav;}
  },
  mangunan:{
    /* GATE REPORT 2026-12-27 (14/359 applied/partial, headless scan
       before->after, phone check PENDING Fariz): visible meshes
       1082->1295, visible tris 78090->183950 (21 p100 people + 18
       pavilions + backdrop; phone perf NOT proven), spotBuild
       0/22->22/22 (4 real tagged deck/susp-bridge/carousel/gardu +
       18 pavilions beside spot), parked drivable 3 bus + 3 mobil +
       6 motor (y12 terrace: auto-detection misses, all config-listed;
       motor builder has no wheel meshes, micro-motion n/a), drive
       proven bus 9 m/s 12.6-26.6m (stopped by pavilion/sign-wall
       colliders), mobil 11 m/s 28.2-34.2m, motor 12 m/s 23.3-39.4m,
       Turun total exit moved 0.000m all 12, graph 33 nodes + 22 spots
       0 blocked, gejog lesung + garden deck walk-through fixed,
       people 21, avatar not headless-verified. Still open: net/susp
       bridge rails + hammocks + amphitheatre benches/stage walkable,
       pine trunks (instanced) walk-through. Gate: PARTIAL, not pass. */
    /* same limits as mangunanBlocked; terraces y12 jalan/parkir/warung/
       loket timur, y9 hutan atas, y6 hutan tengah, y3 amphitheatre/
       lapangan, y8 teras gardu; kabut pagi antar-batang pinus */
    bounds:[-100,122,-62,62],
    backdrop:{palette:[0x224a28,0x2e5d33,0x9fc3b4],seed:31},
    /* parking terrace y12: auto-detection needs bb.min.y<0.8, so every
       parked vehicle is listed. Buses front -X (buildBus windshield),
       cars hood +X, motorbikes body long X seat rear (no wheel meshes
       in builder: micro-motion wheels n/a for motor). */
    vehicles:[
      {at:[100,30],kind:"bus",label:"Bus",forward:"-x",seat:[-4.18,1.38,0.55]},
      {at:[100,8],kind:"bus",label:"Bus",forward:"-x",seat:[-4.18,1.38,0.55]},
      {at:[100,-16],kind:"bus",label:"Bus",forward:"-x",seat:[-4.18,1.38,0.55]},
      {at:[86,44],kind:"mobil",label:"Mobil",forward:"+x",seat:[-0.2,1.05,0.4]},
      {at:[86,-34],kind:"mobil",label:"Mobil",forward:"+x",seat:[-0.2,1.05,0.4]},
      {at:[92,-44],kind:"mobil",label:"Mobil",forward:"+x",seat:[-0.2,1.05,0.4]}]
      .concat([-6,-3.8,-1.6,0.6,2.8,5].map(function(z){
        return{at:[82,z],kind:"motor",label:"Motor",forward:"+x",
          seat:[-0.2,1.15,0]};})),
    /* spots with <300 tris built mass within 7 m (signs/boardwalk/
       benches are low-tri, pines instanced): visitor pavilion BESIDE
       the spot, off the graph path, on the same terrace; explicit
       colliders (generic pavilion collider only fires below y3). */
    pavilionAt:{mgBus:[108,24],mgSign:[80,-14],mgWarung:[70,30],
      mgLoket:[66,8],mgInfo:[66,-8],mgBoardwalk:[46,10],
      mgGejog:[38,16],mgPhoto:[30,-12],mgFog:[14,9],mgNet:[-26,-28],
      mgHammock:[-30,22],mgAmphiTop:[-28,-10],mgBenches:[-46,-26],
      mgStage:[-86,16],mgField:[-66,46],mgGazebo:[-28,42],
      mgExit:[62,-30],mgReturn:[108,-4]},
    extraColliders:function(){
      var pav=[[108,24,12],[80,-14,12],[70,30,12],[66,8,12],[66,-8,12],
        [46,10,9],[38,16,9],[30,-12,9],[14,9,9],[-26,-28,6],
        [-30,22,6],[-28,-10,6],[-46,-26,3],[-86,16,3],[-66,46,3],
        [-28,42,6],[62,-30,12],[108,-4,12]].map(function(q){
          return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2]};});
      /* gejog lesung rows + garden deck had no colliders (walk-through);
         deck hw trimmed so graph node netA (-8,-28) stays open */
      pav.push({x:28,z:20,hw:5.6,hd:0.8,y:9});
      pav.push({x:-2,z:-30,hw:5.4,hd:4.4,y:6});
      return pav;}
  },
  timang:{
    /* GATE REPORT 2026-12-27 (15/359 applied/partial, headless scan
       before->after, phone check PENDING Fariz): visible meshes
       1826->1412 (merge), visible tris 220468->328603 (28 p100 people
       + 15 pavilions + backdrop; phone perf NOT proven), spotBuild
       0/21->21/21 (6 real tagged bus/jeep/photo-bridge/gondola-car/
       bridge/platter-table + 15 pavilions beside spot; 6 tags first
       landed on scrub/lobster/gondola-frame, pavilionForce added),
       parked drivable 2 bus + 3 mobil + 4 jeep Timang + 6 motor
       (auto-path jeep + moving track jeep excluded), drive proven
       bus 9 m/s 19.7m, mobil 11 m/s 106.7m, jeep 7.4-9.2m forward
       (jeep1 reverse-out up track 49.8m), motor 12 m/s 15.7m
       (3 reverse-out, stall/bus sandwich), Turun total exit moved
       0.000m all 15, graph 30 nodes + 21 spots 0 blocked (tank
       spot/node was inside its own collider, moved beside tank;
       car2 + motor row parking moved clear of jeep/stall colliders),
       gondola frame legs + lobster traps walk-through fixed,
       people 28, avatar not headless-verified. Still open: photo
       bridge + suspension bridge rails/decks walkable (intended
       crossing), table sets + trees/scrub/rocks walk-through.
       Gate: PARTIAL, not pass. */
    /* same limits as timangBlocked; basecamp y0 darat, jalur jeep
       menanjak y0->5.5, Bukit y5.8, platform tebing y4, dua
       penyeberangan di atas selat (gondola x-6, jembatan x14),
       Pulau Panjang y5, pasir timur y0.4; laut + ombak di selatan */
    bounds:[-88,104,-80,112],
    backdrop:{palette:[0x3d7a44,0x6b9a7d,0x9fc3b4],seed:37,openSouth:true},
    /* buses auto-detected (front -X). Cars hood +X but auto-detection
       says mobil/-x; parked jeeps rotated PI/2 auto-detect as mobil/-x
       (real front +X, grill); motors L1.7 miss detection entirely.
       Auto-path jeep (extras.jeep) + moving jeep jalur berbatu
       (extras.jeepMove) excluded generically: not parked. */
    vehicles:[
      {at:[-70,-38],kind:"mobil",label:"Mobil",forward:"+x",seat:[-0.2,1.05,0.4]},
      /* car2 parked 3 m clear of jeep1 (builder moved: footprint
         overlapped jeep1 collider, both stuck at 0 m/s) */
      {at:[-64,-39],kind:"mobil",label:"Mobil",forward:"+x",seat:[-0.2,1.05,0.4]},
      {at:[-58,-66],kind:"mobil",label:"Mobil",forward:"+x",seat:[-0.2,1.05,0.4]}]
      .concat([-63,-58.4,-53.8,-49.2].map(function(x){
        return{at:[x,-33.5],kind:"jeep",label:"Jeep Timang",forward:"+x",
          seat:[0.45,1.56,-0.42]};}))
      /* motor row parked 2.5 m clear of the warung stall (builder
         moved: footprint overlapped its collider, 3 of 6 stuck) */
      .concat([-72,-70.85,-69.7,-68.55,-67.4,-66.25].map(function(x){
        return{at:[x,-63.5],kind:"motor",label:"Motor",forward:"+x",
          seat:[-0.2,1.15,0]};})),
    /* journey/cliff/island spots with little built mass: visitor
       pavilion BESIDE the spot, off the graph path, never in the sea
       or on a crossing corridor (gondola/jembatan spots tag the real
       car/bridge). Explicit colliders added only where a pavilion
       actually lands (see extraColliders). */
    pavilionAt:{tmTrack:[-34,-20],tmJeepRide:[-27,-13],tmBukit:[-31,7],
      tmDescent:[-22,15],tmCliff:[-2,22],tmSafety:[42,33],
      tmIsland:[-2,94],tmIslandRock:[13,100],tmWaves:[-19,90],
      tmEastBeach:[72,47],tmReturn:[-46,-64],
      tmEntry:[-52,-45],tmLobsterTank:[-33.5,-44],
      tmLoketGondola:[-23,30],tmLoketBridge:[30,29]},
    /* scan: these tags landed on scrub (Bukit/JeepRide/LoketGondola),
       a lobster inside the tank (Entry/Tank) or the gondola frame
       (Waves), not the real built thing: pavilion beside instead */
    pavilionForce:{tmBukit:1,tmJeepRide:1,tmEntry:1,tmLobsterTank:1,
      tmWaves:1,tmLoketGondola:1},
    extraColliders:function(){
      /* pavilions on terraces y>=3 get no generic collider */
      var pav=[[-34,-20,3.1],[-27,-13,4.3],[-31,7,5.8],[-22,15,5],
        [-2,22,4.4],[-23,30,4],[30,29,4],[42,33,4],[-2,94,5],
        [13,100,5],[-19,90,5]].map(function(q){
          return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2]};});
      /* gondola frame legs + lobster traps had no colliders;
         leg colliders keep the crossing corridor centre open */
      [[-7.7,42,4],[-4.3,42,4],[-7.7,82,5],[-4.3,82,5]].forEach(
        function(q){pav.push({x:q[0],z:q[1],hw:0.5,hd:1.4,y:q[2]});});
      [[12,88],[16,86],[-8,88]].forEach(function(q){
        pav.push({x:q[0],z:q[1],hw:0.9,hd:0.65,y:5});});
      return pav;}
  },
  jomblang:{
    /* GATE REPORT 2026-12-27 (16/359 applied/partial, headless scan
       before->after, phone check PENDING Fariz): visible meshes
       1554->1107 (merge), visible tris 233788->359442 (41 p100 people
       + 14 pavilions + backdrop; phone perf NOT proven), spotBuild
       0/21->21/21 (7 real tagged gear/rinse/rim/wait/doline/2 bus +
       14 pavilions beside spot; descent/ascent pavilions on rim
       surface, tunnel pavilions against wall), parked drivable
       2 bus + 3 mobil, drive proven bus 9 m/s 32.7m, mobil 11 m/s
       54.6-60.6m (1 reverse-out 50.1m, parked row), Turun total exit
       moved 0.000m all 5, graph 24 nodes + 21 spots 0 blocked
       (jmLight spot/node was inside stalagmite collider, moved beside
       flowstone; toilet node was inside car collider, moved),
       people 41, avatar not headless-verified. Runtime fix this tour:
       pavilion collider carries ground y (underground pavilion no
       longer blocks surface above). Still open: pendopo posts + rim
       fence + trees/rocks/tables walk-through, cave pavilions are
       visitor shelters beside route (no real structure there).
       Gate: PARTIAL, not pass. */
    /* same limits as jomblangBlocked; permukaan y0, shaft turun ke
       dasar doline/lorong/Grubug y-34 (cutaway) */
    bounds:[-132,170,-52,52],
    backdrop:{palette:[0x3d6b3a,0x6b8f5a,0x9fc3b4],seed:41},
    /* buses auto-detected (front -X). Cars cabin -0.2 = hood +X but
       auto-detection says mobil/-x: config-list all 3. */
    vehicles:[[-74,-14],[-68,-14],[-74,17]].map(function(q){
      return{at:q,kind:"mobil",label:"Mobil",forward:"+x",
        seat:[-0.2,1.05,0.4]};}),
    /* pavilions BESIDE the spot, off the graph path; descent/ascent
       pavilions on the rim surface (never floating in the shaft),
       tunnel pavilions against the tunnel wall (floor |z|<7) */
    pavilionAt:{jmPendopo:[-58,12],jmPath:[-36,7],jmBriefing:[-24,-7],
      jmDescent:[-14,7],jmAscent:[-14,-7],jmForest:[16,-8],
      jmTunnelMouth:[48,4.5],jmTunnel:[72,-4.5],jmLight:[132,13],jmReturn:[84,4.5],
      jmRiver:[104,-4.5],jmGrubug:[126,10],jmLightTime:[154,-4],
      jmLunch:[-66,24]}
  },
  pindul:{
    /* GATE REPORT 2026-12-27 (17/359 applied/partial, headless scan
       before->after, phone check PENDING Fariz): visible meshes
       1278->1080 (merge), visible tris 199088->290732 (28 p100 people
       + 14 pavilions + backdrop; phone perf NOT proven), spotBuild
       0/21->21/21 (7 real tagged briefing-rack/Soko Guru/tube stacks/
       return bus + 14 pavilions beside spot on banks/road side;
       gelap/safety/warung/cahaya tags first landed on huge groups,
       pavilionForce added), parked drivable 2 bus only (no cars/
       motors built; shuttle van moving + player tube excluded),
       drive proven bus 9 m/s 16.7m (bounds), Turun total exit moved
       0.000m both, graph 26 nodes + 21 spots 0 blocked (ret2 return
       road z28 was blocked by cave-wall rule, wall now |z|<20),
       people 28, avatar not headless-verified. Still open: basecamp
       buildings/trees/rocks/tube stacks walk-through, Oyo pavilions
       sit beyond cliff on return-road side. Gate: PARTIAL. */
    /* same limits as pindulBlocked; basecamp y0, saluran goa/Oyo
       y-0.7, tebing Oyo utara/selatan, jalan pulang z28 */
    bounds:[-130,230,-56,56],
    backdrop:{palette:[0x3d6b3a,0x6b8f5a,0x9fc3b4],seed:43},
    /* parked: only 2 buses built (front -X, auto-detected);
       shuttle van is moving (extras.shuttle, excluded), player
       tube chain is extras.jeep (excluded) */
    /* scan: these tags landed on huge/wrong groups (gelap = whole
       cave group sz328, safety/warung/cahaya groups), not the real
       built thing: pavilion beside instead */
    pavilionForce:{pdSafety:1,pdWarung:1,pdGelap:1,pdCahaya:1},
    pavilionAt:{pdBus:[-86,12],pdLoket:[-80,7],pdSafety:[-72,-13],
      pdGelap:[44,4.8],pdCahaya:[68,7],pdExitPool:[78,12],
      pdShuttle:[94,15],pdOyoGorge:[136,24],pdOyoSawah:[154,24],
      pdPengantin:[176,-14],pdJump:[186,-14],pdOyoFinish:[204,12],
      pdBilas:[-58,16],pdWarung:[-74,18]}
  },
  bintang:{
    /* GATE REPORT 2026-12-27 (18/359 applied/partial, headless scan
       before->after, phone check PENDING Fariz): visible meshes
       1452->1021 (merge), visible tris 145232->221171 (23 p100 people
       + 8 pavilions + backdrop openNorth; phone perf NOT proven),
       spotBuild 0/21->21/21 (13 real tagged bench/cart/sign/road
       groups + 8 pavilions beside spot), parked drivable bus
       skematik + 5 mobil + 19 motor, drive proven bus 9 m/s 20.6m,
       mobil 11 m/s up to 97.4m, motor 12 m/s 2.8-23.7m (some stopped
       by parked mobil row), Turun total exit moved 0.000m all 25,
       graph 24 nodes + 21 spots 0 blocked (bbBus spot/node was inside
       bus collider, moved beside bus; terrace car moved clear of
       wall/bench colliders; motor rows rotated side-by-side facing
       road, nose-to-tail row blocked every motor), people 23,
       avatar not headless-verified. Runtime fixes this tour: moving
       traffic extras.cars/bikes excluded from parked, backdrop
       openNorth. Still open: warung terraces/tables/trees
       walk-through, traffic cars pass through driven vehicle lane.
       Gate: PARTIAL, not pass. */
    /* same limits as bintangBlocked; strip jalan y0, teras warung
       y-2.2, teras bawah y-4.6, dataran lampu kota di -z */
    bounds:[-110,105,-60,45],
    backdrop:{palette:[0x3a5a6b,0x5a7a8a,0x9fb4c3],seed:47,openNorth:true},
    /* bus skematik auto-detected (front -X). Parked cars cabin -0.15
       = hood +X; motors handlebar +X, L1.7 miss detection: config-
       list 5 mobil + 19 motor. Moving traffic extras.cars/bikes
       excluded generically. */
    vehicles:[[-58,8.5],[-46,8.5],[56,8],[66,8],[55,-9.8]].map(function(q){
        return{at:q,kind:"mobil",label:"Mobil",forward:"+x",
          seat:[-0.15,1.05,0.4]};})
      .concat([0,1,2,3,4,5,6,7,8,9,10,11].map(function(i){
        return{at:[-72+i*2.1,13.5],kind:"motor",label:"Motor",
          forward:"+x",seat:[-0.25,1.15,0]};}))
      .concat([0,1,2,3,4,5,6].map(function(i){
        return{at:[48+i*2.1,13],kind:"motor",label:"Motor",
          forward:"+x",seat:[-0.25,1.15,0]};})),
    pavilionAt:{bbBus:[-76,12],bbMenu:[-21,-16],bbWarung:[-10,-16],
      bbRooftop:[39,-16],bbLower:[29,-25],bbClear:[-2,-13],
      bbPhoto:[38,-13],bbHeHa:[78,10]}
  },
  beringharjo:{
    /* GATE REPORT 2026-12-27 (19/359 applied/partial, headless scan
       before->after, phone check PENDING Fariz): visible meshes
       1925->1197 (merge), visible tris 150532->226799 (26 p100 people
       + 9 pavilions + backdrop; phone perf NOT proven), spotBuild
       0/25->25/25 (16 real tagged gerobak/los/stall groups + 9
       pavilions beside spot), parked drivable 3 mobil rooftop L3
       only (Trans Jogja bus moving excluded, gerobak stalls excluded
       via excludeVehiclesAt, rooftop motors are loose boxes not
       drivable), drive proven mobil 11 m/s 3.8-16.8m on rooftop,
       Turun total exit moved 0.000m all 3, graph 50 nodes (checked
       at node floor y) + 25 spots 0 blocked (halte/return spots were
       inside halte collider, ketandan inside building collider,
       pecel between gerobak colliders: all moved beside), people 26,
       avatar not headless-verified. Runtime fixes this tour:
       extras.bus moving exclusion, cfg.excludeVehiclesAt. Still
       open: los stalls/tables/trees walk-through on some floors,
       rooftop car colliders carry no floor f (drive-through each
       other possible), pavilions inside market aisles. Gate:
       PARTIAL, not pass. */
    /* same limits as beringharjoBlocked; 3 lantai y0/4.2/8.4,
       Malioboro barat, parkir rooftop timur L3 */
    bounds:[-105,120,-55,45],
    backdrop:{palette:[0x6b7a5a,0x8a9a7a,0xb4c3a8],seed:53},
    /* Trans Jogja bus is moving (extras.bus, excluded); gerobak
       pecel/gudeg/dawet stalls have wheels but are not vehicles;
       rooftop motors are loose boxes (no group/wheels, not drivable).
       Parked drivable: 3 rooftop mobil y8.4 (auto-detection misses
       bb.min.y>0.8), cabin -0.2 = hood +X. */
    excludeVehiclesAt:[[-35,10.5],[-35,4.5],[-35,-11],[-35,-17]],
    vehicles:[[84,11],[90,15.5],[97,11]].map(function(q){
      return{at:q,kind:"mobil",label:"Mobil Rooftop",forward:"+x",
        seat:[-0.2,1.05,0.4]};}),
    pavilionAt:{pbHalte:[-56,14],pbFacade:[-29,-7],pbBargain:[0,5],
      pbBakpiaWall:[34,5],pbLane:[43,-6],pbTeras:[-44,-20],
      pbKetandan:[-64,-24],pbPlaza:[-74,-18],pbReturn:[-56,24]}
  },
  ullen:{
    /* GATE REPORT 2026-12-27 (20/359 applied/partial, headless scan
       before->after, phone check PENDING Fariz): visible meshes
       1129->957 (merge), visible tris 127220->202694 (15 p100 people
       + 13 pavilions + backdrop openNorth; phone perf NOT proven),
       spotBuild 0/24->24/24 (11 real tagged sign/house/lobby/
       gamelan/statue groups + 13 pavilions beside spot), parked
       drivable bus drop-off + 6 mobil (motor shelter excluded via
       excludeVehiclesAt, loose motors not drivable), drive proven
       bus 9 m/s 20.7m, mobil 11 m/s 3.8-31.7m, Turun total exit
       moved 0.000m all 7, graph 35 nodes + 24 spots 0 blocked
       (on-spot pavilions first blocked 8+8, moved beside), people
       15, avatar not headless-verified. Loader gate in tours.js was
       stale at timang: jomblang/pindul/bintang/beringharjo DONE
       here but never loaded in the page; fixed with this tour.
       Still open: hedges/retaining walls/gamelan/terrace tables
       walk-through, pavilions in garden labyrinth. Gate: PARTIAL,
       not pass. */
    /* same limits as ullenBlocked; taman berteras y0..4.1, Guwa
       y-2.6, Djagad y0.2, Merapi silhouette north = openNorth */
    bounds:[-84,84,-74,62],
    backdrop:{palette:[0x2e5d33,0x4a7d5a,0x9fc3b4],seed:59,openNorth:true},
    /* bus drop-off Jl. Boyong auto-detected (front -X). Parked cars
       cabin -0.15 = hood +X: config-list 6 mobil. Motor shelter
       group (11.5x4.4, loose motor boxes) would auto-detect as a
       vehicle: excluded, motors not drivable. */
    excludeVehiclesAt:[[-48,44]],
    vehicles:[[-38,46],[-30,46],[-6,46],[8,46],[44,46],[54,46]]
      .map(function(q){return{at:q,kind:"mobil",label:"Mobil",
        forward:"+x",seat:[-0.15,1.05,0.4]};}),
    /* journey/garden spots with little built mass: pavilion beside
       the spot, off graph lines and gang/pond (on-spot pavilions
       blocked 8 spots + 8 graph nodes in first scan) */
    pavilionAt:{usBus:[-62,40],usReturn:[-70,50],usTours:[-12,20],
      usNoPhoto:[-19,10],usGuwaEntry:[-17,-1],usKaswargan:[-26,-31],
      usKampung:[12,-27],usGarden:[2,-12],usDjagad:[58,-14],
      usStatues:[34,-49],usEsther:[21,-49],usBoutique:[-51,-21],
      usFacilities:[-25,-20]},
    /* Djagad south wall segments + arca relief wall had no colliders */
    extraColliders:function(){return[
      {x:46,z:-25.6,hw:4.5,hd:0.6,y:0.2},
      {x:60,z:-25.6,hw:4.5,hd:0.6,y:0.2},
      {x:42,z:-20.5,hw:5.5,hd:0.6,y:3.2}];}
  },
  bhumi:{
    /* GATE REPORT 2026-12-27 (21/359 applied/partial, headless scan
       before->after, phone check PENDING Fariz): visible meshes
       1605->1179 (merge), visible tris 150914->202642 (11 p100 people
       + player + 13 pavilions + backdrop openNorth; phone perf NOT
       proven), spotBuild 0/24->24/24 (11 real tagged farm/feed/
       signpost/hobbit/London/Cinta/Germany/Egypt/Alpen/cats/horse +
       13 pavilions beside spot), parked drivable 2 bus + 5 mobil +
       3 kuda berkuda (ring horses auto-detected as mobil, config-
       listed kuda with gait; motor shelter excluded, mini train +
       bom-bom moving rides excluded), drive proven bus 9 m/s
       20.7-39.8m, mobil 6.8-11 m/s 4.7-22.2m (parked row), kuda
       6 m/s 29.1-53m, Turun total exit moved 0.000m all 10, graph
       35 nodes + 24 spots 0 blocked (on-spot pavilions first blocked
       12+12, moved beside), people 11 ambient + Project100 player
       body headless-verified; near-chibi avatar swap NOT verified
       in harness (avatar:null). Runtime fixes this tour:
       extras.train/bumperCars excluded from parked, kuda legs are
       not wheel pivots. Still open: enclosure fences/hedges/animals/
       swing walk-through (fences by builder design, graph crosses
       gaps). Gate: PARTIAL, not pass. */
    /* same limits as bhumiBlocked; Santorini dek y3, Merapi silhouette
       north (-z) = openNorth */
    bounds:[-84,84,-76,76],
    backdrop:{palette:[0x2e5d33,0x4a7d5a,0x9fc3b4],seed:61,openNorth:true},
    /* buses auto-detected (front -X). Cars cabin -0.15 = hood +X.
       Motor shelter group (11.5x4.4, loose motor boxes) would
       auto-detect as a vehicle: excluded, motors not drivable.
       Mini train + bom-bom cars are moving rides (extras.train /
       extras.bumperCars), excluded generically from parked. */
    excludeVehiclesAt:[[70,54]],
    /* ring horses auto-detect as mobil (legs read as wheels): they are
       the berkuda ride, so config-list as kuda with 4-beat gait */
    vehicles:[18,27,38,49,60].map(function(x){
      return{at:[x,62],kind:"mobil",label:"Mobil",forward:"+x",
        seat:[-0.15,1.05,0.4]};})
      .concat([[48,-8],[56,1],[60,-10]].map(function(q){
        return{at:q,kind:"kuda",label:"Kuda Berkuda",forward:"+x",
          seat:[0,2.1,0],horse:true};})),
    /* 12 spots + Santorini deck have <300 tris built mass within 7 m:
       visitor pavilion BESIDE the spot, off graph lines and drive
       lanes (on-spot pavilions first blocked 12 spots + 12 nodes) */
    pavilionAt:{bmBus:[-18,58],bmTicket:[10,34],bmLove:[26,35],
      bmBirds:[64,26],bmReptiles:[-66,-2],bmPonds:[-16,-13.5],
      bmKamala:[-46,-11],bmKampung:[-28,-48],bmLanglang:[-20,-21],
      bmSantorini:[34,-56.5],bmVenice:[44,-71],bmBombom:[-38,-62],
      bmReturn:[-76,52]},
    /* Santorini deck pavilion y3 gets no generic collider */
    extraColliders:function(){return[
      {x:34,z:-56.5,hw:1.7,hd:1.7,y:3}];}
  },
  ibarbo:{
    /* GATE REPORT 2026-12-27 (22/359 applied/partial, headless scan
       before->after, phone check PENDING Fariz): visible meshes
       1759->1481 (merge), visible tris 211380->269578 (15 p100 people
       + 16 pavilions + backdrop openNorth; phone perf NOT proven),
       spotBuild 0/27->27/27 (11 real tagged + 16 pavilions beside
       spot; ibLondon tagged Big Car display car, pavilionForce),
       parked drivable 4 bus + 6 mobil + 2 Big Car + poni tunggang
       (motor shelter excluded; London Bus/Donut/Dino trains, bumper,
       carousel, disko, swinger, crazy ride, parade = moving rides,
       excluded generically after first scan read the origin-group
       trains as parked mobil at 0,0), drive proven bus 9 m/s
       12.7-77.4m, mobil 6-11 m/s 3.7-65m (parked row stops at
       neighbour), Big Car 11 m/s 27.7-60.4m, poni 6 m/s 43.5m,
       Turun total exit moved 0.000m all, graph 37 nodes + 27 spots
       0 blocked (on-spot pavilions first blocked 15+15, moved
       beside), people 15, avatar not headless-verified. Still open:
       enclosure fences/aviary mesh/animal pens walk-through.
       Gate: PARTIAL, not pass. */
    bounds:[-88,88,-80,80],
    backdrop:{palette:[0x2e5d33,0x4a7d5a,0x9fc3b4],seed:67,openNorth:true},
    excludeVehiclesAt:[[66,52]],
    vehicles:[[-62,62],[-38,62],[38,62],[-62,66]].map(function(q){
      return{at:q,kind:"bus",label:"Bus",forward:"+x",
        seat:[4.18,1.38,0.55]};})
      .concat([[-14,61],[-6,61],[2,61],[10,61],[18,53],[26,53]].map(function(q){
        return{at:q,kind:"mobil",label:"Mobil",forward:"+x",
          seat:[-0.15,1.05,0.4]};}))
      .concat([{at:[-24,-6],kind:"kuda",label:"Poni Tunggang",forward:"+x",
        seat:[0,1.9,0],horse:true}]),
    /* London spot tagged the Big Car display car, not the bus: pavilion */
    pavilionForce:{ibLondon:1},
    pavilionAt:{ibBus:[-52,47.5],ibTicket:[8,52],ibResto:[-52,37],
      ibIndoor:[-8,34],ibDino:[57,30],ibPony:[-17,-3],ibSwan:[-24,-38],
      ibFuntown:[2,-10],ibBumper:[60,-36],ibDuck:[48,-60],
      ibSplash:[-56,-57],ibPlayground:[-14,-59],ibParade:[28,-31],
      ibOleh:[57,37],ibReturn:[-76,47],ibLondon:[49,4],
      ibDonutTrain:[41,-33]}
  },
  suraloka:{
    /* GATE REPORT 2026-12-27 (23/359 applied/partial, headless scan
       before->after, phone check PENDING Fariz): visible meshes
       2081->1451 (merge), visible tris 209806->266459 (10 p100 people
       + 19 pavilions + backdrop openNorth; phone perf NOT proven),
       spotBuild 0/31->31/31 (12 real tagged + 19 pavilions beside
       spot), parked drivable 4 bus + 6 mobil + 2 kuda berkuda
       (Thomas train + carousel moving rides excluded; buaya
       quadruped at 48,1 auto-detected as mobil, excluded),
       drive proven bus 8.1-9 m/s 10.3-41.4m, mobil 6-11 m/s
       3.7-30.5m (parked row), kuda 6 m/s 10.8-17.3m, Turun total
       exit moved 0.000m all, graph 40 nodes + 31 spots blocked
       only pre-existing suNocturnal/suDino/suPrimate (building
       colliders on spot, before scan too; on-spot pavilions first
       blocked 16 more, moved beside), people 10, avatar not
       headless-verified. Still open: cage/enclosure fences
       walk-through. Gate: PARTIAL, not pass. */
    bounds:[-88,88,-80,80],
    excludeVehiclesAt:[[48,1]],
    backdrop:{palette:[0x2e5d33,0x4a7d5a,0x9fc3b4],seed:71,openNorth:true},
    vehicles:[[-62,68],[-38,68],[38,68],[-62,60.5]].map(function(q){
      return{at:q,kind:"bus",label:"Bus",forward:"+x",
        seat:[4.18,1.38,0.55]};})
      .concat([[-14,67],[-6,67],[2,67],[10,67],[18,60.5],[26,60.5]]
        .map(function(q){return{at:q,kind:"mobil",label:"Mobil",
          forward:"+x",seat:[-0.15,1.05,0.4]};}))
      .concat([[37,-40],[44,-42]].map(function(q){
        return{at:q,kind:"kuda",label:"Kuda Berkuda",forward:"+x",
          seat:[0,2.0,0],horse:true};})),
    pavilionAt:{suBus:[-52,57],suResto:[42,47],suOwl:[-36,20],
      suAquatic:[-12,24],suTouch:[13,36],suField:[21,36],
      suMeerkat:[53,34],suReptile:[53,2],suSnake:[35,3],
      suThomas:[-51,-19],suHorse:[33,-24],suAviary:[-39,-34],
      suCapybara:[-5,-37],suExotic:[7,-52],suInsect:[41,-65],
      suOtter:[-35,-66]}
  },
  ledok:{
    /* GATE REPORT 2026-12-27 (24/359 applied/partial, headless scan
       before->after, phone check PENDING Fariz): visible meshes
       1308->1177 (merge), visible tris 132826->202878 (18 p100 people
       + 15 pavilions + backdrop openNorth; phone perf NOT proven),
       spotBuild 0/26->26/26 (11 real tagged + 15 pavilions beside
       spot), parked drivable bus sedang + elf + 7 mobil on the rim
       (y14, config-listed: auto-detect rejects bb.min.y>0.8) + 3
       rental e-scooters in the valley (spawn staggered south of the
       stand: footprint blocked 0-0.8 m at facade/neighbour colliders
       in first scans; loop scooter + flying-fox rider moving,
       excluded; kayaks bob with rider, left), drive proven bus
       8.4-9 m/s 11.2-22m, mobil 6.8-11 m/s 4.7-54m, skuter 12 m/s
       23.1-47.5m, Turun total exit moved 0.000m all, graph 34 nodes
       + 26 spots 0 blocked (on-spot pavilions first blocked 12+12,
       moved beside), people 18, avatar not headless-verified.
       Still open: tents/gazebo decks/fences walk-through, scooter
       rider figure stays aboard while driving. Gate: PARTIAL. */
    /* rim parking y14, stair slope z30..46, valley floor y0 */
    bounds:[-92,92,-82,82],
    backdrop:{palette:[0x2e5d33,0x4a7d5a,0x9fc3b4],seed:73,openNorth:true},
    /* rim vehicles sit at y14: auto-detect rejects bb.min.y>0.8,
       so every parked rim vehicle is config-listed */
    vehicles:[{at:[46,68],kind:"bus",label:"Bus Sedang",forward:"+x",
        seat:[3.2,1.38,0.55]},
      {at:[66,68],kind:"bus",label:"Elf / Minibus",forward:"+x",
        seat:[3.2,1.38,0.55]}]
      .concat([[-34,70],[-25,70],[-16,70],[-34,61],[-25,61],[2,70],
        [11,61]].map(function(q){return{at:q,kind:"mobil",label:"Mobil",
          forward:"+x",seat:[-0.15,1.05,0.4]};}))
      /* rental e-scooters in the valley (loop scooter is the moving
         one, excluded generically; kayaks bob with rider aboard) */
      /* rental scooters spawn 2.5 m south of the stand: footprint
         blocked at the facade collider in first drive scan (0-0.8 m) */
      .concat([[[33,21],[33,18.5]],[[36,21],[36,15]],[[30,21],[30,15]]]
        .map(function(q){return{at:q[0],spawn:q[1],kind:"motor",
          label:"Skuter Listrik",forward:"+x",seat:[-0.1,1.3,0]};})),
    pavilionAt:{lsMat:[16,7],lsRiver:[-21,-3],lsLoop:[52,-20],
      lsArchery:[75,2],lsOutbound:[33,-43],lsHall:[73,-48],
      lsToilet:[15,-55],lsBridge:[3,-30],lsCamp2:[-49,-28],
      lsRock:[-55,13],lsRice:[-69,-51],lsWarungRow:[53,-69]}
  },
  ratuboko:{
    /* GATE REPORT 2026-12-27 (25/359 applied/partial, headless scan
       before->after, phone check PENDING Fariz): visible meshes
       1035->1202, visible tris 90636->173885 (10 p100 people + 21
       pavilions + backdrop openWest; phone perf NOT proven),
       spotBuild 0/26->26/26 (5 real tagged incl. shuttle bus + 21
       pavilions beside spot; hilltop pavilions y>=11 get no generic
       collider), parked drivable 2 bus + shuttle terusan + 4 mobil
       in lowland parking, drive proven bus 7.2-9 m/s 8.2-14.7m,
       shuttle reverse-out 20.7m (slope blocks forward), mobil
       5-11 m/s reverse-out 23.4-26.1m (one mobil 0m in scan
       sequence, blocked by the bus driven before it), Turun total
       exit moved 0.000m all, graph 31 nodes + 26 spots blocked
       only pre-existing 11 spots/12 nodes (gate/temple/pool
       colliders on spot, before scan too), people 10, avatar not
       headless-verified. Still open: kaputren pool rims, umpak
       rows, cave mouths walk-through. Gate: PARTIAL, not pass. */
    /* hilltop y12 (pendopo terrace 13.2, kaputren 11), parking y0;
       west is the open sunset plain over Prambanan */
    bounds:[-92,88,-62,62],
    backdrop:{palette:[0x3d6b3a,0x6b9a7d,0x9fc3b4],seed:79,openWest:true},
    vehicles:[[-78,24],[-78,12]].map(function(q){
      return{at:q,kind:"bus",label:"Bus",forward:"+x",
        seat:[4.18,1.38,0.55]};})
      .concat([{at:[-66,-24],kind:"bus",label:"Shuttle Terusan",
        forward:"+x",seat:[3.2,1.38,0.55]}])
      .concat([[-62,26],[-62,18],[-62,2],[-84,-6]].map(function(q){
        return{at:q,kind:"mobil",label:"Mobil",forward:"+x",
          seat:[-0.15,1.05,0.4]};})),
    pavilionAt:{rbPark:[-72,32],rbReturn:[-72,-9]}
  },
  candiijo:{
    /* GATE REPORT 2026-12-27 (26/359 applied/partial, headless scan
       before->after, phone check PENDING Fariz): visible meshes
       1092->1265, visible tris 90692->153709 (7 p100 people + 20
       pavilions + backdrop openWest; phone perf NOT proven),
       spotBuild 0/26->26/26 (6 real tagged incl. 2 parked cars at
       park/canteen spots + 20 pavilions beside spot), parked
       drivable 2 jeep Breksi + minibus/elf + 3 mobil below the
       terraces, drive proven jeep 8.2-10 m/s 7.6-25.5m, minibus
       9 m/s 13.7m, mobil reverse-out 18.2m (2 mobil 0m in scan
       sequence: view-park pavilion overlapped one footprint, moved;
       other blocked by jeep driven before it), Turun total exit
       moved 0.000m all, graph 45 nodes + 26 spots 0 blocked
       (on-spot pavilions first blocked 5+5, moved beside), people
       7, avatar not headless-verified. Still open: rubble fields,
       perwara plinths, basin fence walk-through. Gate: PARTIAL. */
    /* 11 terraces rising west->east to y17.6, parking y0 below;
       west is the open panorama over Jogja */
    bounds:[-96,90,-56,56],
    backdrop:{palette:[0x3d6b3a,0x6b9a7d,0x9fc3b4],seed:83,openWest:true},
    vehicles:[[-88,24],[-88,17.5]].map(function(q){
      return{at:q,kind:"jeep",label:"Jeep Breksi",forward:"+x",
        seat:[0.45,1.56,-0.42]};})
      .concat([{at:[-84,-14],kind:"bus",label:"Minibus / Elf",
        forward:"+x",seat:[3.0,1.38,0.55]}])
      .concat([[-76,20],[-76,26],[-70,-30]].map(function(q){
        return{at:q,kind:"mobil",label:"Mobil",forward:"+x",
          seat:[-0.15,1.05,0.4]};})),
    pavilionAt:{ciViewPark:[-79,-31],ciLoket:[-61,-18],
      ciTerasWatu:[-77,48],ciStairs:[-55,7.5],ciLower1:[-55,-25]}
  },
  indrayanti:{
    /* GATE REPORT 2026-12-27 (27/359 applied/partial, headless scan
       before->after, phone check PENDING Fariz): visible meshes
       887->1085, visible tris 84882->184729 (24 p100 people + 17
       pavilions + backdrop openSouth; phone perf NOT proven),
       spotBuild 0/26->26/26 (9 real tagged incl. bus at return spot
       + 17 pavilions beside spot), parked drivable 2 bus + 3 mobil
       (jetski ghost unverified, never drivable; two cars parked
       inside building colliders, spawn 4 m south), drive proven bus
       8.8-9 m/s 12.2-30.9m, mobil 5-11 m/s 25.6-46.2m, Turun total
       exit moved 0.000m all, graph 34 nodes + 26 spots 0 blocked
       (on-spot pavilions first blocked 16+16, moved beside),
       people 24, avatar not headless-verified. Still open: resto
       canopies/tents/gazebos walk-through (few builder colliders).
       Gate: PARTIAL, not pass. */
    /* south-coast bay: sea is +z (openSouth), karst hills flank x */
    bounds:[-88,88,-56,34],
    backdrop:{palette:[0x3d7a44,0x6b9a7d,0x9fc3b4],seed:89,openSouth:true},
    /* buildBus front -X auto-detected; cars cabin -0.2 = hood +X.
       Jetski is a transparent unverified ghost, never drivable. */
    /* two cars parked inside terracotta building colliders: spawn
       4 m south in the apron or footprint is blocked at 0 m/s */
    vehicles:[[[-34,-24],[-34,-28]],[[34,-24],[34,-28]],
      [[40,-30],null]].map(function(q){
      var v={at:q[0],kind:"mobil",label:"Mobil",forward:"+x",
        seat:[-0.15,1.05,0.4]};if(q[1])v.spawn=q[1];return v;}),
    pavilionAt:{inTpr:[-51,-42],inRoad:[-27,-46],inPark:[7,-21],
      inEnter:[-7,-20],inCentre:[-6,18],inSafety:[23,18],
      inMats:[-20,0],inPhoto:[19,0],inFacilities:[53,-13],
      inEastPools:[41,18],inFishing:[65,20],inWestShade:[-38,8],
      inDanger:[-46,29],inSunset:[-32,2],inQuiet:[-2,-8],
      inJetski:[23,30]}
  },
  drini:{
    /* GATE REPORT 2026-12-27 (28/359 applied/partial, headless scan
       before->after, phone check PENDING Fariz): visible meshes
       1099->1326, visible tris 103880->230410 (33 p100 people + 15
       pavilions + backdrop openSouth; phone perf NOT proven),
       spotBuild 0/30->30/30 (15 real tagged + 15 pavilions beside
       spot; drOnCorridor tagged origin group, pavilionForce),
       parked drivable 2 bus + 4 mobil (lagoon canoes + fishing
       boats animated extras, excluded generically), drive proven
       bus 4.1-9 m/s 19.1-41.4m, mobil 5.4-11 m/s 3-41m, Turun
       total exit moved 0.000m all, graph 42 nodes + 30 spots
       blocked only pre-existing drWarung/drRip/drSunset + hillMid
       (before scan too; on-spot pavilions first blocked 13 more,
       moved beside), people 33, avatar not headless-verified.
       Still open: warung/gazebo/umbrella rows walk-through.
       Gate: PARTIAL, not pass. */
    /* island + bridge south (+z sea, openSouth), cliff venues east,
       Drini Park hill north */
    bounds:[-92,122,-80,66],
    backdrop:{palette:[0x3d7a44,0x6b9a7d,0x9fc3b4],seed:97,openSouth:true},
    vehicles:[[-38,-30],[42,-32],[50,-38],[-48,-38]].map(function(q){
      return{at:q,kind:"mobil",label:"Mobil",forward:"+x",
        seat:[-0.15,1.05,0.4]};}),
    pavilionForce:{drOnCorridor:1},
    pavilionAt:{drTpr:[-65,-52],drRoad:[-41,-40],drPark:[7,-28],
      drUmbrella:[18,1],drEastLagoon:[27,24],drCanoe:[53,18],
      drPhoto:[27,11],drBridgeGate:[-7,6],drBridge:[8,23],
      drWestFish:[-55,8],drSar:[-23,-4],drRainbow:[59,12],
      drReturn:[8,-41],drOnCorridor:[83,10]}
  },
  wediombo:{
    /* GATE REPORT 2026-12-27 (29/359 applied/partial, headless scan
       before->after, phone check PENDING Fariz): visible meshes
       815->998, visible tris 100690->200343 (29 p100 people + 12
       pavilions + backdrop openWest; phone perf NOT proven),
       spotBuild 0/26->26/26 (14 real tagged incl. bus/car at park/
       hours spots + 12 pavilions beside spot), parked drivable
       2 bus + 3 mobil on upper parking y6.2 (config-listed),
       drive proven bus 7.4-8.8 m/s 8.7-12.2m, mobil 5-11 m/s
       4.2-30.2m, Turun total exit moved 0.000m all, graph 34 nodes
       + 26 spots blocked only pre-existing wdWarung/wdHomestay
       (before scan too; on-spot pavilions first blocked 12 more,
       moved beside), people 29, avatar not headless-verified.
       Still open: warung/gazebo/umbrella rows, surfboards
       walk-through. Gate: PARTIAL, not pass. */
    /* west-facing bay: sea is -x (openWest), upper parking y6.2 */
    bounds:[-98,118,-90,90],
    backdrop:{palette:[0x3d7a44,0x6b9a7d,0x9fc3b4],seed:101,openWest:true},
    /* upper-parking vehicles at y6.2: auto-detect rejects
       bb.min.y>0.8, config-listed (buildBus front -X) */
    vehicles:[[64,-28],[76,-40]].map(function(q){
      return{at:q,kind:"bus",label:"Bus",forward:"-x",
        seat:[-4.18,1.38,0.55]};})
      .concat([[56,-42],[86,-28],[88,-44]].map(function(q){
        return{at:q,kind:"mobil",label:"Mobil",forward:"+x",
          seat:[-0.15,1.05,0.4]};})),
    pavilionAt:{wdBeach:[0,-13],wdUmbrella:[2,-4],wdSurf:[-6,13],
      wdNoSwim:[-5,-24],wdNorthRock:[-17,-58],wdFishing:[-11,-46],
      wdHighTide:[3,42],wdLaguna:[26,63],wdLagunaSafety:[0,65],
      wdSnorkel:[37,58],wdCamp:[41,34],wdSunset:[-3,26]}
  },
  sadranan:{
    /* GATE REPORT 2026-12-27 (30/359 applied/partial, headless scan
       before->after, phone check PENDING Fariz): visible meshes
       1194->1193, visible tris 134276->271934 (48 p100 people +
       14 pavilions + backdrop openSouth; phone perf NOT proven,
       heaviest beach so far), spotBuild 0/25->25/25 (11 real
       tagged incl. bus/car at park spots + 14 pavilions beside
       spot), parked drivable 4 jeep + 2 bus + 4 mobil (stationary
       rental canoes auto-detected as mobil, excluded; moving
       canoes in extras), drive proven jeep 4.7-10 m/s 4.5-49m,
       bus 6.5-9 m/s 6.6-34.7m, mobil 5-11 m/s 26.2-54m (one
       mobil 0m in scan sequence), Turun total exit moved 0.000m
       all, graph 32 nodes + 25 spots blocked only pre-existing
       7 spots + backW (before scan too; on-spot pavilions first
       blocked 14 more, moved beside), people 48, avatar not
       headless-verified. Still open: warung/gazebo/umbrella rows
       walk-through. Gate: PARTIAL, not pass. */
    bounds:[-108,108,-80,84],
    backdrop:{palette:[0x3d7a44,0x6b9a7d,0x9fc3b4],seed:103,openSouth:true},
    /* stationary rental canoes auto-detect as mobil (hull + rider
       legs): excluded, moving canoes already in extras.canoes */
    excludeVehiclesAt:[[10,10],[20,9],[-24,14]],
    vehicles:[[-81,-64],[-74,-64],[-67,-64],[-60,-64]].map(function(q){
      return{at:q,kind:"jeep",label:"Jeep",forward:"+x",
        seat:[0.45,1.56,-0.42]};})
      .concat([[-50,-34],[-44,-28],[52,-40],[62,-34]].map(function(q){
        return{at:q,kind:"mobil",label:"Mobil",forward:"+x",
          seat:[-0.15,1.05,0.4]};})),
    pavilionAt:{sdTpr:[-95,-56],sdRoad:[-70,-49],sdEnter:[-47,-18],
      sdUmbrella:[-15,-10],sdShallows:[-8,12],sdCanoe:[23,6],
      sdSnorkel:[9,28],sdIslet:[19,40],sdSafety:[-37,16],
      sdCamp:[-45,-32],sdEast:[55,-13],sdSunset:[-51,-2],
      sdHours:[-87,-42],sdReturn:[-51,-40]}
  },
  nglambor:{
    /* GATE REPORT 2026-12-27 (31/359 applied/partial, headless scan
       before->after, phone check PENDING Fariz): visible meshes
       865->1045, visible tris 99532->213170 (31 p100 people + 13
       pavilions + backdrop openSouth; phone perf NOT proven),
       spotBuild 0/25->25/25 (12 real tagged incl. bus/car at park/
       return/ojek spots + 13 pavilions beside spot), parked
       drivable bus + 3 mobil on upper parking y9 (config-listed;
       ojek animated extra, left), drive proven bus 9 m/s 41.4m,
       mobil 11 m/s 54m, Turun total exit moved 0.000m all, graph
       29 nodes + 25 spots blocked only pre-existing 6 (before scan
       too; on-spot pavilions first blocked 12 more, moved beside),
       people 31, avatar not headless-verified. Still open: warung
       terrace/gazebos/pandan stairs walk-through, derelict bridge
       pavilion beside closed span. Gate: PARTIAL, not pass. */
    /* terraced cove y9 parking -> y0.4 sand, sea south */
    bounds:[-100,100,-84,86],
    backdrop:{palette:[0x3d7a44,0x6b9a7d,0x9fc3b4],seed:107,openSouth:true},
    vehicles:[{at:[-34,-54],kind:"bus",label:"Bus",forward:"-x",
        seat:[-4.18,1.38,0.55]}]
      .concat([[-18,-54],[-12,-48],[-44,-46]].map(function(q){
        return{at:q,kind:"mobil",label:"Mobil",forward:"+x",
          seat:[-0.15,1.05,0.4]};})),
    pavilionAt:{ngStairs:[9,-5],ngCove:[-13,6],ngGazebo:[-31,0],
      ngReef:[-21,30],ngLagoon:[11,36],ngSnorkel:[21,20],
      ngCanoe:[-9,44],ngBridge:[31,14],ngGondola:[37,-12],
      ngSafety:[-39,24],ngLocal:[23,2],ngCliffView:[51,0]}
  },
  siung:{
    /* GATE REPORT 2026-12-27 (32/359 applied/partial, headless scan
       before->after, phone check PENDING Fariz): visible meshes
       663->1147, visible tris 87158->193364 (15 p100 people + 17
       pavilions + backdrop openSouth; phone perf NOT proven),
       spotBuild 0/26->26/26 (9 real tagged + 17 pavilions beside
       spot), parked drivable minibus + 2 mobil on upper parking
       (config-listed; one mobil spawn shifted north, footprint
       blocked 0 m/s in row), drive proven minibus 9 m/s 41.4m,
       mobil 10.7-11 m/s 12.3-19.7m, Turun total exit moved
       0.000m all, graph 33 nodes + 26 spots 0 blocked (on-spot
       pavilions first blocked 8+8, moved beside), people 15,
       avatar not headless-verified. Builder had ZERO colliders
       and siungBlocked ignored them: collider loop added in
       tour-c02 so pavilion/vehicle colliders block; warung row,
       climb walls, gazebo strip still walk-through (no builder
       colliders to enable). Gate: PARTIAL, not pass. */
    bounds:[-108,124,-92,92],
    backdrop:{palette:[0x3d7a44,0x6b9a7d,0x9fc3b4],seed:109,openSouth:true},
    vehicles:[{at:[-48,-56],kind:"bus",label:"Minibus",forward:"+x",
        seat:[3.4,1.9,0.5]}]
      .concat([[[-34,-58],[-34,-63]],[[-26,-54],null]].map(function(q){
        var v={at:q[0],kind:"mobil",label:"Mobil",forward:"+x",
          seat:[1.2,1.9,0.4]};if(q[1])v.spawn=q[1];return v;})),
    pavilionAt:{siMats:[-13,2],siCove:[-3,26],siWaves:[21,26],
      siWestCliff:[-49,16],siClimbRoutes:[-41,2],siCampEast:[51,-14],
      siEastRock:[63,18],siWatuTogok:[73,30]}
  },
  ngobaran:{
    /* GATE REPORT 2026-12-27 (33/359 applied/partial, headless scan
       before->after, phone check PENDING Fariz): visible meshes
       711->1237, visible tris 82504->190330 (13 p100 people + 23
       pavilions + backdrop openSouth; phone perf NOT proven),
       spotBuild 0/27->27/27 (4 real tagged + 23 pavilions beside
       spot), parked drivable 2 bus + 2 mobil at upper terminal
       (config-listed), drive proven bus 7.5-9 m/s 8.9-41.4m,
       mobil 11 m/s 19.1-54m, Turun total exit moved 0.000m all,
       graph 31 nodes + 27 spots 0 blocked (on-spot pavilions first
       blocked 4+4, moved beside), people 13, avatar not
       headless-verified. Builder had ZERO colliders and
       ngobaranBlocked ignored them: collider loop added in
       tour-c02; pura/prasasti/warung strip still walk-through
       (no builder colliders to enable). Gate: PARTIAL, not pass. */
    bounds:[-108,108,-92,72],
    backdrop:{palette:[0x3d7a44,0x6b9a7d,0x9fc3b4],seed:113,openSouth:true},
    vehicles:[[-52,-62],[-30,-66]].map(function(q){
      return{at:q,kind:"bus",label:"Bus",forward:"+x",
        seat:[5.2,2.2,0.6]};})
      .concat([[-16,-56],[-60,-52]].map(function(q){
        return{at:q,kind:"mobil",label:"Mobil",forward:"+x",
          seat:[1.2,1.6,0.4]};})),
    pavilionAt:{obSand:[-7,36],obReef:[5,52],obSafety:[23,46],
      obMasjid:[-27,30]}
  },
  srigethuk:{
    /* GATE REPORT 2026-12-27 (34/359 applied/partial, headless scan
       before->after, phone check PENDING Fariz): visible meshes
       666->1360, visible tris 66576->224881 (17 p100 people +
       near-chibi avatar headless-verified + 27 pavilions + backdrop;
       phone perf NOT proven), spotBuild 0/27->27/27 (builder is
       loose meshes, density <300 everywhere: 27 pavilions beside
       spot), parked drivable 2 bus + 2 mobil + 5 motor plateau
       (config-listed, motors grouped in builder; gethek = ride,
       not drivable), drive proven bus 9 m/s 31.9-38.7m, mobil
       11 m/s 48-76.2m, motor 12 m/s 15-41.1m, Turun total exit
       moved 0.000m all, graph 31 nodes + 27 spots 0 blocked (on-spot
       pavilions first blocked 10+10, moved beside; sgPark pavilion
       clipped mobil footprint, shifted north). Builder had ZERO
       colliders and srigethukBlocked ignored them: collider loop
       added in tour-c02 + loket/warung/mushola/toilet/goa/gate
       colliders in extraColliders; pohon/batu/tangga/dermaga
       still walk-through. Gate: PARTIAL, not pass. */
    bounds:[-108,108,-92,84],
    backdrop:{palette:[0x3d7a44,0x6b9a7d,0x9fc3b4],seed:127},
    /* plateau parkir y=12: auto-detection (bb.min.y<=0.8) misses all;
       2 bus + 2 mobil config-listed, front +X (symmetric builder).
       Motors are loose boxes, gethek rafts are the ride (raftMove
       animated, dermaga raft boarding): not parked/drivable. */
    vehicles:[[-58,-66],[-38,-68]].map(function(q){
      return{at:q,kind:"bus",label:"Bus",forward:"+x",
        seat:[5.2,2.2,0.6]};})
      .concat([[-62,-54],[-20,-64]].map(function(q){
        return{at:q,kind:"mobil",label:"Mobil",forward:"+x",
          seat:[1.2,1.6,0.4]};}))
      .concat([0,1,2,3,4].map(function(i){
        return{at:[-52+i*3.4,-50+(i%2)*2.4],kind:"motor",
          label:"Motor",forward:"+x",seat:[-0.25,1.15,0]};})),
    /* builder is loose meshes (no groups): every spot density <300,
       so a pavilion is built BESIDE each spot, off graph lines, same
       terrace (on-spot pavilions first blocked 10 spots + 10 nodes) */
    pavilionAt:{sgRoad:[-92,-63],sgBus:[-70,-55],sgPark:[-56,-60],
      sgTicket:[-24,-48],sgQuiet:[-70,-38],sgReturn:[-48,-44],
      sgCave:[-10,-56],sgFacilities:[30,-45],sgWarung:[-24,-29],
      sgFood:[-4,-27],sgPicnic:[22,-40],sgDescent:[-27,-14],
      sgBrickPath:[-7,-8],sgWalkAlt:[15,4],sgUnverified:[38,-13],
      sgLanding:[-15,18],sgRaftBuild:[-25,30],sgRaft:[17,28],
      sgRiver:[21,34],sgRain:[44,65],sgSprings:[43,16],
      sgLeanTree:[49,-4],sgFallsView:[55,10],sgFalls:[74,-7],
      sgTravertine:[53,24],sgPool:[78,17],sgSwim:[97,36]},
    /* plateau/descent pavilions (gy>=3) get no generic collider */
    extraColliders:function(){
      return [[-92,-63,12],[-70,-55,12],[-56,-60,12],[-24,-48,12],
        [-70,-38,11.25],[-48,-44,12],[-10,-56,12],[30,-45,12],
        [-24,-29,10.4],[-4,-27,10.1],[22,-40,12],[-27,-14,8.1],
        [-7,-8,7.2],[15,4,5.4],[38,-13,8],[44,65,3.8],[49,-4,4.4],
        [55,10,3.8],[74,-7,3.1]].map(function(q){
          return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2]};})
        /* builder solids had no colliders: loket, warung row (hd
           shrunk so sgFood spot stays open), mushola north half
           (spot sits in its footprint), toilet, cave mouth, gate */
        .concat([{x:-34,z:-58,hw:3.5,hd:2.5,y:12},
          {x:30,z:-58,hw:4.5,hd:1.2,y:12},
          {x:40,z:-54,hw:3,hd:2.5,y:12},
          {x:1,z:-66.5,hw:3.5,hd:0.6,y:12},
          {x:-30.6,z:-52,hw:0.4,hd:0.4,y:12},
          {x:-21.4,z:-52,hw:0.4,hd:0.4,y:12}])
        .concat([0,1,2,3,4,5].map(function(i){
          return{x:-34+i*10.5,z:-44+(i%2)*11,hw:4,hd:2.4,
            y:i%2?10.6:12};}));}
  },
  /* GATE REPORT 2026-12-27 (35/359 applied/partial, headless scan before->after, phone check PENDING Fariz): vis meshes 484->1220, tris 46618->171442 (people+pavilions+backdrop; phone perf NOT proven), spotBuild 26/26 (all pavilions, loose-mesh builder), parked drivable 10 (bus+Elf+3 mobil+5 motor; bus only 2.3m jalan sempit), Turun total exit moved 0.000m all, blocked spots/nodes none. Gate: PARTIAL, not pass. */
  puncaksegoro:{bounds:[-108,108,-92,60],
    backdrop:{palette:[0x3d7a44,0x6b9a7d,0x9fc3b4],seed:131,openSouth:true},
    vehicles:[{at:[88,-48],spawn:[82,-56,0.5],kind:"bus",label:"Bus",forward:"+x",seat:[5.2,2.2,0.6]},{at:[76,-38],kind:"bus",label:"Elf Shuttle",forward:"+x",seat:[3.0,1.9,0.5]}].concat([[56,-12],[68,2],[34,-36]].map(function(q){return{at:q,kind:"mobil",label:"Mobil",forward:"+x",seat:[1.2,1.6,0.4]};})).concat([0,1,2,3,4].map(function(i){return{at:[52+i*3.4,4+(i%2)*2.4],kind:"motor",label:"Motor",forward:"+x",seat:[-0.25,1.15,0]};})),
    pavilionAt:{psRoad:[92,-58],psBus:[74,-48],psLowerPark:[67.5,-6],psLowerWarung:[75.5,8],psLip:[59.5,22],psUpperPark:[41.5,-30],psWelcome:[49.5,-21.5],psTicket:[-1.5,-17.5],psPackages:[-13.5,-6],psLobby:[6.5,-10.5],psMushola:[25.5,-24],psVilla:[35.5,-6],psGlamping:[-39,-29],psStairs:[-6.5,10],psCliffBar:[-26.5,43.5],psCliffFood:[-37,47],psCliffHeat:[-8.5,46],psInclinator:[-21,-23],psHinggil:[-52,-53.5],psHinggilMenu:[-69,-40.5],psPhotographer:[-39,-53],psHorse:[12.5,10],psSwing:[-49.5,16],psBench:[37.5,16],psSea:[-33.5,52],psReturn:[44.5,-14]},
    extraColliders:function(){return [[92,-58,18],[74,-48,18],[67.5,-6,12.8],[75.5,8,10.8],[59.5,22,8.6],[41.5,-30,15.5],[49.5,-21.5,14.2],[-1.5,-17.5,13.8],[-13.5,-6,12.9],[6.5,-10.5,13.2],[25.5,-24,14.4],[35.5,-6,12.8],[-39,-29,19.5],[-6.5,10,10.5],[-26.5,43.5,6.5],[-37,47,6.5],[-8.5,46,6.5],[-21,-23,16.5],[-52,-53.5,24.3],[-69,-40.5,22.1],[-39,-53,23.3],[12.5,10,10.5],[-49.5,16,9.6],[37.5,16,9.6],[44.5,-14,13.5]].map(function(q){
      return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2]};});}},
  /* GATE REPORT 2026-12-27 (36/359 applied/partial, headless, phone PENDING): vis 457->1257, tris 38748->158908, spotBuild 27/27 (26 pavilion + kbRoad tags bus), parked 5 (bus+mobil+3 motor, drive 2.9-50m), Turun exit 0.000m, blocked none, phone perf NOT proven. Gate: PARTIAL, not pass. */
  kalibiru:{bounds:[-108,108,-92,58],
    backdrop:{palette:[0x3d7a44,0x6b9a7d,0x9fc3b4],seed:137},
    vehicles:[{at:[98,-60],kind:"bus",label:"Bus",forward:"+x",seat:[5.2,2.2,0.6]},{at:[56,-18],kind:"mobil",label:"Mobil",forward:"+x",seat:[1.2,1.6,0.4]}].concat([0,1,2].map(function(i){return{at:[64+i*3.4,-6+(i%2)*2.4],kind:"motor",label:"Motor",forward:"+x",seat:[-0.25,1.15,0]};})),
    pavilionAt:{kbRoad:[88.5,-54],kbBus:[89.5,-44],kbGate:[66.5,-34],kbParking:[65.5,-14],kbWarungClosed:[73.5,2],kbTicket:[51,-23],kbHours:[43.5,-30],kbEntry:[37.5,-8.5],kbStairs:[14.5,-1.5],kbViralLocked:[11.5,-16],kbTerrace:[1.5,-6],kbPendopo:[-21,-17],kbBridge:[-31,-29],kbGarduGate:[-41,-37],kbGardu:[-57,-45],kbSermo:[-49,-27],kbRest:[-35,-11],kbChair:[-13,5],kbChained:[3.5,13.5],kbSignJunction:[6.5,2.5],kbPohon:[29.5,20],kbSofa:[-12.5,35],kbPhotographer:[7.5,30],kbTwoLevel:[-29,35],kbOutbound:[13.5,-42],kbAbandoned:[34.5,20],kbReturn:[59.5,-6]},
    extraColliders:function(){return [[89.5, -44, 14], [66.5, -34, 13.1], [65.5, -14, 11.4], [73.5, 2, 10.1], [51, -23, 12.2], [43.5, -30, 12.8], [37.5, -8.5, 11], [14.5, -1.5, 10.4], [11.5, -16, 11.6], [1.5, -6, 10.8], [-21, -17, 12.2], [-31, -29, 13.8], [-41, -37, 14.9], [-57, -45, 16.4], [-49, -27, 14.5], [-35, -11, 12.4], [-13, 5, 10], [3.5, 13.5, 9.1], [6.5, 2.5, 10], [29.5, 20, 8.6], [-12.5, 35, 7.4], [7.5, 30, 7.7], [-29, 35, 8.2], [13.5, -42, 13.8], [34.5, 20, 8.6], [59.5, -6, 10.8]].map(function(q){
      return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2]};});}},
  /* GATE REPORT 2026-12-27 (37/359 applied/partial, headless, phone PENDING): vis 448->1236, tris 46446->161476, spotBuild 27/27 (real ppSwing/ppSkyBike), parked 6 (2 mobil+4 motor, no bus bay real, drive 7.2-40.1m), Turun exit 0.000m, blocked none, phone perf NOT proven. Gate: PARTIAL, not pass. */
  pulepayung:{bounds:[-108,108,-92,52],
    backdrop:{palette:[0x3d7a44,0x6b9a7d,0x9fc3b4],seed:139},
    vehicles:[[66,-30],[78,-20]].map(function(q){return{at:q,kind:"mobil",label:"Mobil",forward:"+x",seat:[1.2,1.6,0.4]};}).concat([0,1,2,3].map(function(i){return{at:[62+i*3.4,-38+(i%2)*2.4],kind:"motor",label:"Motor",forward:"+x",seat:[-0.25,1.15,0]};})),
    pavilionAt:{ppRoad:[101.5,-56],ppBus:[91.5,-46],ppParking:[77.5,-32.5],ppTicket:[63.5,-24],ppIncluded:[40.5,-33.5],ppKeret:[53.5,-12],ppMain:[24,-20.5],ppWolu:[8.5,-32.5],ppLollipop:[7.5,-41.5],ppJembatan:[-17.5,-38],ppKursi:[23.5,-4.5],ppAngkasaSpot:[-7.5,-15.5],ppCafe:[-23.5,-2.5],ppUpper:[-35.5,-16.5],ppHighest:[-43,-36.5],ppSwing:[-67,-17],ppSkyBike:[-63,5],ppFlyingFox:[-49,19],ppSafety:[-25,5],ppGazebo:[-19.5,19.5],ppCircular:[-3.5,29.5],ppCliffPath:[27,39],ppSermo:[35,27.5],ppQuiet:[59.5,14],ppPhoto:[28.5,0.5],ppSunset:[67.5,28],ppReturn:[71.5,-10]},
    extraColliders:function(){return [[101.5, -56, 15.7], [91.5, -46, 14.8], [77.5, -32.5, 13.6], [63.5, -24, 12.8], [40.5, -33.5, 13.7], [53.5, -12, 11.8], [24, -20.5, 12.5], [8.5, -32.5, 13.6], [7.5, -41.5, 14.4], [-17.5, -38, 14.1], [23.5, -4.5, 11.1], [-7.5, -15.5, 12.1], [-23.5, -2.5, 11], [-35.5, -16.5, 12.8], [-43, -36.5, 14.9], [-49, 19, 10.1], [-25, 5, 10.4], [-19.5, 19.5, 8.9], [-3.5, 29.5, 8], [27, 39, 7.2], [35, 27.5, 8.2], [59.5, 14, 9.4], [28.5, 0.5, 10.6], [67.5, 28, 8.2], [71.5, -10, 11.6]].map(function(q){
      return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2]};});}},
  /* GATE REPORT 2026-12-27 (38/359 applied/partial, headless, phone PENDING): vis 412->1362, tris 44358->177048, spotBuild 29/29, parked 3 (bus + 2 perahu drivable on water 31.4m; moving boatMove excluded), Turun exit 0.000m, blocked pre-existing wsIntake/wsPrasasti/wsDermaga/wsBoat (water spots, pavilions on dermaga deck), phone perf NOT proven. Gate: PARTIAL, not pass. */
  waduksermo:{bounds:[-108,108,-92,88],
    backdrop:{palette:[0x3d7a44,0x6b9a7d,0x9fc3b4],seed:149},
    vehicles:[{at:[88,-40],spawn:[92,-36,0.5],kind:"bus",label:"Bus",forward:"+x",seat:[5.2,2.4,0.6]}].concat([[-46,16],[34,20]].map(function(q){return{at:q,kind:"perahu",label:"Perahu Wisata",forward:"+x",seat:[0,1.7,0]};})),
    pavilionAt:{wsRoad:[103.5,-56],wsBus:[82,-48],wsTicket:[79.5,-32],wsHistory:[67.5,-22.5],wsPanorama:[52,-54],wsAccess:[39.5,-43],wsCrest:[51.5,51.5],wsDam:[39.5,43.5],wsIntake:[29,39],wsPrasasti:[41.5,-19],wsDermaga:[24,-2],wsBoat:[12,4],wsAerial:[13.5,-28],wsWater:[29.5,44],wsInflow:[-12.5,-52],wsNorth:[-32.5,-40.5],wsTaman:[-66.5,-16.5],wsGraves:[-52.5,8],wsCampNggudang:[-78,23.5],wsMunggur:[-60.5,31.5],wsMooring:[-53.5,27.5],wsFishing:[-42.5,39.5],wsBukitSemar:[-25,57],wsSunrise:[-7,61],wsFacilities:[-32.5,59.5],wsWarung:[17.5,52],wsPrices:[23,49],wsSafety:[5,45],wsReturn:[85.5,-18]},
    extraColliders:function(){return [[52, -54, 5.4]].map(function(q){
      return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2]};});}},
  /* GATE REPORT 2026-12-27 (39/359 applied/partial, headless, phone PENDING): vis 536->1294, tris 68332->190760, spotBuild 28/28 (real gkGarden/gkAmphi), parked 3 (mobil+2 motor, drive 13.8-25.1m), Turun exit 0.000m, blocked none, phone perf NOT proven. Gate: PARTIAL, not pass. */
  kiskendo:{bounds:[-104,108,-88,82],
    backdrop:{palette:[0x3d7a44,0x6b9a7d,0x9fc3b4],seed:151},
    vehicles:[{at:[92,-34],kind:"mobil",label:"Mobil",forward:"+x",seat:[1.2,1.6,0.4]}].concat([[82,-40],[86,-37]].map(function(q){return{at:q,kind:"motor",label:"Motor",forward:"+x",seat:[-0.25,1.15,0]};})),
    pavilionAt:{gkRoad:[103.5,-56],gkBus:[91.5,-44],gkTicket:[79.5,-32],gkGuide:[71.5,-24],gkSign:[63.5,-16],gkGarden:[53.5,-6.5],gkAmphi:[43.5,4],gkBoards:[32,-2],gkLegend:[25.5,-14],gkGeology:[12,-14.5],gkMouth:[4,-23.5],gkGate:[-4,-16.5],gkStairs:[-14.5,-20.5],gkChamber:[-27,-25],gkRiver:[-39,-29],gkClimb:[-54,-22.5],gkJunction:[-66,-14.5],gkAlcove:[-72.5,-12.5],gkStalactite:[-58,-43.5],gkSafety:[-33,-11],gkExit:[8.5,-2.5],gkWash:[33.5,14],gkSumitro:[21.5,23.5],gkStage:[9.5,33.5],gkPendopo:[-2.5,41.5],gkDawet:[67.5,35.5],gkPrices:[77.5,26],gkReturn:[85.5,-18]},
    extraColliders:function(){return [[103.5, -56, 0], [91.5, -44, 0], [79.5, -32, 0], [71.5, -24, 0], [63.5, -16, 0], [32, -2, 0], [25.5, -14, 0], [12, -14.5, 0], [4, -23.5, 0], [-4, -16.5, -2.2], [-14.5, -20.5, -5], [-27, -25, -5], [-39, -29, -5], [-54, -22.5, -3.6], [-66, -14.5, -2], [-72.5, -12.5, -2], [-58, -43.5, -3.1], [-33, -11, -5], [8.5, -2.5, 0], [33.5, 14, 0], [21.5, 23.5, 0], [9.5, 33.5, 0], [-2.5, 41.5, 0], [67.5, 35.5, 0], [77.5, 26, 0], [85.5, -18, 0]].map(function(q){
      return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2]};});}},
  /* GATE REPORT 2026-12-27 (40/359 applied/partial, headless, phone PENDING): vis 1282->1362, tris 179744->251161, spotBuild 30/30 (13 real tags; sbL5/sbL6 pavilions at ground south Hasta, deck loose meshes), parked 7 (shuttle+3 mobil+3 motor, drive 26-60.1m; false gallery-wing vehicle excluded), Turun exit 0.000m, blocked none, phone perf NOT proven. Gate: PARTIAL, not pass. */
  sonobudoyo:{bounds:[-102,108,-92,92],
    backdrop:{palette:[0x3d7a44,0x6b9a7d,0x9fc3b4],seed:157},
    excludeVehiclesAt:[[-44,4]],tagAnyway:{sbL5:1,sbL6:1},
    vehicles:[{at:[74,58],kind:"bus",label:"Shuttle Kecil",forward:"+x",seat:[2.6,1.9,0.5]}].concat([[52,44],[58,44],[52,38]].map(function(q){return{at:q,kind:"mobil",label:"Mobil",forward:"+x",seat:[-0.3,1.4,0.4]};})).concat([[36,40],[39,40],[36,37]].map(function(q){return{at:q,kind:"motor",label:"Motor",forward:"+x",seat:[-0.25,1.15,0]};})),
    pavilionAt:{sbTitik:[101.5,70],sbBus:[81.5,65.5],sbGate:[45,57],sbTicket:[29,51],sbGuide:[13,45],sbPendopo:[5.5,28],sbPengenalan:[-18.5,25.5],sbPrasejarah:[-34.5,17.5],sbHindu:[-42.5,0],sbIslam:[-42.5,-14.5],sbWayang:[-30,-22],sbPermainan:[-14,-24],sbUkir:[3,-23],sbTutur:[19.5,-18.5],sbTopeng:[39,-11],sbBali:[-58.5,-2.5],sbHastaGate:[-5,-33],sbL1:[-35.5,-70],sbL2:[-12.5,-79.5],sbL3:[2,-61.5],sbL4:[12.5,-80.5],sbLift:[30,-30.5],sbMembatik:[44.5,31.5],sbSaraswati:[75.5,4],sbPerformance:[75.5,28],sbCollections:[57.5,-18],sbUnit2:[95.5,-26],sbReturn:[62,48],sbL5:[-14,-52],sbL6:[6,-52]},
    extraColliders:function(){return [[101.5, 70, 0], [81.5, 65.5, 0], [45, 57, 0], [29, 51, 0], [13, 45, 0], [5.5, 28, 0], [-14, -24, 0], [-58.5, -2.5, 0], [-5, -33, 0], [30, -30.5, 0], [44.5, 31.5, 0], [75.5, 4, 0], [75.5, 28, 0], [95.5, -26, 0], [62, 48, 0]].map(function(q){
      return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2]};});}},
  /* GATE REPORT 2026-12-27 (41/359 applied/partial, headless, phone PENDING): vis 1642->1484, tris 170252->284385, spotBuild 30/30 (6 real tags), parked 5 (2 mobil reverse-out 4.3-5.6m + 3 foodtruck 15.4-24.4m), Turun exit 0.000m, blocked vrBastionSW/NW+wallSW/NW only at ground-height check (wall-top open, pre-existing), phone perf NOT proven. Gate: PARTIAL, not pass. */
  vredeburg:{bounds:[-108,104,-92,92],
    backdrop:{palette:[0x3d7a44,0x6b9a7d,0x9fc3b4],seed:163},
    vehicles:[[-70,66],[-64,66]].map(function(q){return{at:q,kind:"mobil",label:"Mobil",forward:"+x",seat:[-0.3,1.4,0.4]};}).concat([[76,-8],[82,4],[76,16]].map(function(q){var v={at:q,kind:"bus",label:"Foodtruck",forward:"+x",seat:[2.8,2.0,0.5]};if(q[0]===82)v.spawn=[85,0];return v;})),
    pavilionAt:{vrTitik:[-78.5,64],vrBus:[-83.5,55.5],vrHalte:[-80.5,-46],vrGedungAgung:[-82.5,-6],vrPlaza:[-66.5,11.5],vrFountain:[-63,35],vrTicket:[-62.5,-14],vrBridge:[-50,4],vrGate:[-39.5,-5.5],vrCafe:[-26.5,21.5],vrShop:[-26.5,-10.5],vrCourtyard:[5.5,0],vrRevitalisasi:[15.5,18],vrDiorama1:[-0.5,42],vrDiorama2:[-4.5,-36.5],vrDiorama3:[47.5,-42],vrDigital:[18,-16],vrDiorama4:[54.5,-11],vrVredemart:[17.5,-21],vrLibrary:[44,40],vrTamanPatriot:[54.5,44],vrEdupark:[34,48],vrBastionSW:[-44,66.5],vrBastionNW:[-44,-66.5],vrBastionEast:[54,17.5],vrFoodtruck:[81,11],vrGedungD:[87.5,-26],vrSouthGarden:[-12,74],vrSouthParking:[39.5,72],vrReturn:[-66.5,44]},
    extraColliders:function(){return [[-78.5, 64, 0], [-83.5, 55.5, 0], [-80.5, -46, 0], [-82.5, -6, 0], [-66.5, 11.5, 0], [-63, 35, 0], [-62.5, -14, 0], [-50, 4, 0], [-39.5, -5.5, 0], [5.5, 0, 0], [15.5, 18, 0], [18, -16, 0], [17.5, -21, 0], [44, 40, 0], [54.5, 44, 0], [34, 48, 0], [-44, 66.5, 0], [-44, -66.5, 0], [54, 17.5, 0], [81, 11, 0], [87.5, -26, 0], [-12, 74, 0], [39.5, 72, 0], [-66.5, 44, 0]].map(function(q){
      return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2]};});}},
  /* GATE REPORT 2026-12-27 (42/359 applied/partial, headless, phone PENDING): vis 981->1526, tris 140736->258677, spotBuild 30/30 (real tpFosil/tpDino4D/tpIlusiTekno), parked 3 (2 bus+shuttle; bus1 0m in scan sequence, shuttle parked in path), Turun exit 0.000m, blocked none, boatGroup ride excluded, phone perf NOT proven. Gate: PARTIAL, not pass. */
  tamanpintar:{bounds:[-104,106,-84,96],
    backdrop:{palette:[0x3d7a44,0x6b9a7d,0x9fc3b4],seed:167},
    vehicles:[[100,58],[100,76]].map(function(q){return{at:q,kind:"bus",label:"Bus",forward:"+z",seat:[0.5,2.2,4.2]};}).concat([{at:[100,40],kind:"bus",label:"Shuttle Rombongan",forward:"+z",seat:[0.5,1.8,2.2]}]),
    pavilionAt:{tpDrop:[97,67],tpEntrance:[-20,84],tpKoridor:[-18.5,56],tpGong:[-16,37],tpTicket:[1.5,44],tpPlanetarium:[-62.5,30],tpPaud:[-72,26.5],tpKampung:[36,44.5],tpSampah:[41.5,14],tpPerpus:[-75,-3.5],tpBahari:[49.5,69.5],tpLalu:[73.5,41.5],tpAirMenari:[23,71],tpPlayground:[-50.5,45.5],tpOval:[-18.5,2],tpAkuarium:[-42.5,-14.5],tpPaleozoic:[-34.5,-36.5],tpFosil:[-20,-46],tpCuaca:[-0.5,-50],tpTataSurya:[-48,-46],tpBiologi:[-47.5,-22.5],tpFisikaListrik:[-4.5,-24],tpJembatan:[20,-32],tpKotak:[41.5,-36],tpGeothermalSea:[56,-48],tpIlusiTekno:[79.5,-50],tpBudayaAir:[62,-18],tpDuniaTerbalik:[40,-46],tpDino4D:[71.5,-28.5],tpReturn:[63.5,-10]},
    extraColliders:function(){return [[97, 67, 0], [-20, 84, 0], [-18.5, 56, 0], [-16, 37, 0], [1.5, 44, 0], [-62.5, 30, 0], [-72, 26.5, 0], [36, 44.5, 0], [41.5, 14, 0], [-75, -3.5, 0], [49.5, 69.5, 0], [73.5, 41.5, 0], [23, 71, 0], [-50.5, 45.5, 0], [-18.5, 2, 0], [-42.5, -14.5, 0], [-34.5, -36.5, 0], [-0.5, -50, 0], [-48, -46, 0], [-47.5, -22.5, 0], [-4.5, -24, 0], [20, -32, 0], [41.5, -36, 0], [56, -48, 0], [62, -18, 0], [40, -46, 0], [63.5, -10, 0]].map(function(q){
      return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2]};});}},
  /* GATE REPORT 2026-12-27 (43/359 applied/partial, headless, phone PENDING): vis 1371->1712, tris 124022->253225, spotBuild 30/30 (real jbShip/jbTube/jbZiggy/jbJoli), parked 19 (8 bus 2.6-21.1m + shuttle 9.9m + 10 mobil row boxed 2.2m by buses/bounds, spawn z92), Turun exit 0.000m, blocked none, keretaCars ride excluded, phone perf NOT proven. Gate: PARTIAL, not pass. */
  jogjabay:{bounds:[-104,104,-88,96],
    backdrop:{palette:[0x3d7a44,0x6b9a7d,0x9fc3b4],seed:173},
    vehicles:[[-42,86],[-28,86],[-14,86],[14,86],[28,86],[42,86],[-70,84],[70,84]].map(function(q){return{at:q,kind:"bus",label:"Bus",forward:"+z",seat:[0.5,2.2,4.2]};}).concat([{at:[7,72],kind:"bus",label:"Shuttle Gratis",forward:"+z",seat:[0.5,1.9,2.2]}]).concat([0,1,2,3,4,5,6,7,8,9].map(function(i){return -84+i*6.2;}).filter(function(x){return Math.abs(x)>=10;}).map(function(x){return{at:[x,95],spawn:[x,92],kind:"mobil",label:"Mobil",forward:"+z",seat:[0.4,1.3,0.6]};})),
    pavilionAt:{jbBus:[5,87],jbEntrance:[5.5,62],jbTicket:[-12.5,55.5],jbShip:[-31,49],jbLocker:[-19,39],jbFork:[1.5,41.5],jbTube:[20,34],jbZiggy:[-17,19],jbHip:[-39,13],jbMimi:[-36.5,-16],jbGazebo:[-32.5,-30],jbSouth:[52,19.5],jbDonte:[23.5,-32.5],jbMemo:[-46.5,-44],jbBrando:[-72.5,-34],jbJoli:[-76.5,-56.5],jbTimo:[-42,-60],jbBekti:[-12.5,-60.5],jbVolcano:[21,-63],jbKula:[41.5,-42.5],jbKereta:[83.5,-28],jbHarbour:[-50,34],jbMuseum:[5.5,18],jbFood:[30,20],jbKids:[71.5,30],jbSchedule:[15.5,42],jbRepair:[49.5,-70],jbShower:[-4,28],jbSouvenir:[-44,57.5],jbReturn:[-17,75]},
    extraColliders:function(){return [[5, 87, 0], [5.5, 62, 0], [-12.5, 55.5, 0], [-19, 39, 0], [1.5, 41.5, 0], [-39, 13, 0], [-36.5, -16, 0], [-32.5, -30, 0], [52, 19.5, 0], [23.5, -32.5, 0], [-46.5, -44, 0], [-72.5, -34, 0], [-42, -60, 0], [-12.5, -60.5, 0], [21, -63, 0], [41.5, -42.5, 0], [83.5, -28, 0], [-50, 34, 0], [5.5, 18, 0], [30, 20, 0], [71.5, 30, 0], [15.5, 42, 0], [49.5, -70, 0], [-4, 28, 0], [-44, 57.5, 0], [-17, 75, 0]].map(function(q){
      return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2]};});}},
  /* GATE REPORT 2026-12-27 (44/359 applied/partial, headless, phone PENDING): vis 927->1408, tris 77262->208127, spotBuild 30/30 (chamber/statue real tags), parked 13 (6 bus + 7 mobil; some 0m in scan sequence, mobil parked in bus lanes), Turun exit 0.000m, blocked none, phone perf NOT proven. Gate: PARTIAL, not pass. */
  sambisari:{bounds:[-78,78,-60,100],
    backdrop:{palette:[0x3d7a44,0x6b9a7d,0x9fc3b4],seed:179},
    vehicles:[[-34,88],[-20,88],[20,88],[34,88],[-52,88],[52,88]].map(function(q){return{at:q,kind:"bus",label:"Bus",forward:"+z",seat:[0.5,2.2,4.2]};}).concat([0,1,2,3,4,5,6,7].map(function(i){return -56+i*7;}).filter(function(x){return Math.abs(x)>=9;}).map(function(x){return{at:[x,96],kind:"mobil",label:"Mobil",forward:"-z",seat:[0.4,1.3,-0.6]};})),
    pavilionAt:{sbBus:[5.5,84],sbTicket:[-9,53],sbTerusan:[6.5,59.5],sbMapDrone:[1.5,61.5],sbRim:[4,52],sbLettering:[-20,52],sbDescend:[5.5,38],sbTerrace:[-24.5,34],sbLinggaSemu:[35.5,34],sbWall:[-32,4],sbNorthDoor:[5.5,-30],sbPerwaraSouth:[-11,10.5],sbPerwaraCentre:[-7,4],sbPerwaraNorth:[-5.5,-14.5],sbLooseStones:[-36,28],sbMainFront:[4,5.5],sbGuardians:[9,-4.5],sbSelasar:[24.5,10.5],sbDurga:[13.5,-9.5],sbGanesha:[29.5,5.5],sbAgastya:[10.5,10.5],sbRoof:[24,-11],sbHistory:[-22.5,-18.5],sbHours:[-16,60],sbRain:[-4,28],sbEastWall:[44,-5.5],sbPhoto:[29.5,48],sbMuseum:[31.5,56],sbReturn:[13.5,72]},
    extraColliders:function(){return [[5.5, 84, 0], [-9, 53, 0], [6.5, 59.5, 0], [1.5, 61.5, 0], [4, 52, 0], [-20, 52, 0], [5.5, 38, -2.2], [-24.5, 34, -4.4], [35.5, 34, -4.4], [-32, 4, -6.5], [5.5, -30, -6.5], [-11, 10.5, -6.5], [-7, 4, -6.5], [-5.5, -14.5, -6.5], [-36, 28, -6.5], [4, 5.5, -6.5], [9, -4.5, -3.3], [24, -11, -6.5], [-22.5, -18.5, -6.5], [-16, 60, 0], [-4, 28, -6.5], [44, -5.5, -4.4], [29.5, 48, 0], [31.5, 56, 0], [13.5, 72, 0]].map(function(q){
      return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2]};});}},
  /* GATE REPORT 2026-12-27 (45/359 applied/partial, headless, phone PENDING): vis 1623->1553, tris 187084->387739 (54 people; phone perf NOT proven, heaviest Jogja), spotBuild 30/30 (cella closed, pavilions beside), parked 20 (4 bus incl 2 Jl Solo road buses via driveOpen + 7 mobil + 9 motor; 2 motor 0m scan sequence), Turun exit 0.000m, blocked none. Gate: PARTIAL, not pass. */
  kalasan:{bounds:[-88,102,-82,64],
    backdrop:{palette:[0x3d7a44,0x6b9a7d,0x9fc3b4],seed:181},
    driveOpen:function(x,z){return z<-56;},
    vehicles:[[88,-64],[-52,-72],[84,30],[72,36]].map(function(q){return{at:q,kind:"bus",label:"Bus",forward:"+z",seat:[0.5,2.2,4.2]};}).concat([0,1,2,3,4,5,6].map(function(i){var v={at:[60+i*6.4,14],kind:"mobil",label:"Mobil",forward:"+z",seat:[0.4,1.3,0.6]};if(i===2)v.spawn=[72.8,9];return v;})).concat([0,1,2,3,4,5,6,7,8].map(function(i){return{at:[58+i*3.4,44],kind:"motor",label:"Motor",forward:"+z",seat:[0,1.15,-0.25]};})),
    pavilionAt:{klBus:[73.5,26.5],klTicket:[59.5,-6],klParking:[73,45],klHours:[61.5,-15.5],klTransJogja:[75.5,-52],klEntranceStupa:[38.5,7.5],klLooseTicket:[55.5,10],klInfo:[45.5,-4.5],klScaffold:[45.5,-24],klNoClimb:[40,-2],klStairs:[47,13],klMoonstone:[34.5,-9],klEastChamber:[45.5,-18],klCella:[44.5,1],klNorthChamber:[5,-37],klWestChamber:[-34.5,0],klSouthChamber:[-4,36],klNiches:[32,44],klRoof:[-34.5,-28],klStupas:[-24,-36],klBajralepa:[45.5,22],klHistory:[46.5,-35.5],klSize:[-38.5,28],klTerrace:[52,-32],klArtefactRows:[5.5,56],klTent:[-47.5,31.5],klSettlement:[-46.5,-18.5],klConservation:[27,-41],klNo3D:[63.5,26],klReturn:[69.5,6]},
    extraColliders:function(){return [[73.5, 26.5, 0], [59.5, -6, 0], [73, 45, 0], [61.5, -15.5, 0], [75.5, -52, 0], [55.5, 10, 0], [45.5, -4.5, 0], [45.5, -24, 0], [47, 13, 0], [34.5, -9, 0], [45.5, -18, 0], [5, -37, 0], [-34.5, 0, 0], [-4, 36, 0], [32, 44, 0], [-34.5, -28, 0], [-24, -36, 0], [45.5, 22, 0], [46.5, -35.5, 0], [-38.5, 28, 0], [52, -32, 0], [5.5, 56, 0], [-47.5, 31.5, 0], [-46.5, -18.5, 0], [27, -41, 0], [63.5, 26, 0], [69.5, 6, 0]].map(function(q){
      return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2]};});}},
  /* GATE REPORT 2026-12-27 (46/359 applied/partial, headless, phone PENDING): vis 1496->1724, tris 158304->307148, spotBuild 30/30 (11 real tags interior), parked 16 (2 minibus + 6 mobil + 8 motor; 3x 0m scan sequence), Turun exit 0.000m, blocked none, phone perf NOT proven. Gate: PARTIAL, not pass. */
  sari:{bounds:[-78,78,-58,60],
    backdrop:{palette:[0x3d7a44,0x6b9a7d,0x9fc3b4],seed:191},
    vehicles:[[56,40],[44,44]].map(function(q){return{at:q,kind:"bus",label:"Minibus",forward:"+z",seat:[0.5,2.0,3.2]};}).concat([0,1,2,3,4,5].map(function(i){var v={at:[38+i*6.2,28],kind:"mobil",label:"Mobil",forward:"+z",seat:[0.4,1.3,0.6]};if(i===3)v.spawn=[56.6,22];return v;})).concat([0,1,2,3,4,5,6,7].map(function(i){return{at:[38+i*3.4,50],kind:"motor",label:"Motor",forward:"+z",seat:[0,1.15,-0.25]};})),
    pavilionAt:{srBus:[43,35.5],srTicket:[41.5,16],srPass:[35.5,21.5],srHours:[47.5,2],srParkingFees:[61.5,28],srRoad:[63.5,52],srMosque:[-45,-1],srArtefacts:[22,-28],srEastFront:[29.5,5.5],srStairs:[14,5],srInscription:[12,-11],srDwarapala:[23.5,7],srEnter:[8,4],srCentral:[-4.5,4.5],srNorth:[-4,-8],srBamboo:[8.5,-15],srSouth:[5.5,12],srWindow:[-8.5,15.5],srUpper:[5.5,-4.5],srNiches:[-8,-4],srReliefs:[29.5,-12.5],srVajralepa:[25.5,14],srRoof:[39.5,-34],srScaffold:[-18.5,0],srBats:[-3.5,-14.5],srHistory:[35.5,-18],srRediscovery:[-18.5,18],srSize:[4,-26],srNo3D:[47,29],srReturn:[50.5,49.5]},
    extraColliders:function(){return [[43, 35.5, 0], [41.5, 16, 0], [35.5, 21.5, 0], [47.5, 2, 0], [61.5, 28, 0], [63.5, 52, 0], [-45, -1, 0], [22, -28, 0], [29.5, 5.5, 0], [23.5, 7, 0], [29.5, -12.5, 0], [25.5, 14, 0], [39.5, -34, 0], [-18.5, 0, 0], [35.5, -18, 0], [-18.5, 18, 0], [4, -26, 0], [47, 29, 0], [50.5, 49.5, 0]].map(function(q){
      return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2]};});}},
  /* GATE REPORT 2026-12-27 (47/359 applied/partial, headless, phone PENDING): vis 828->1509, tris 84546->220118, spotBuild 30/30 (all pavilions beside), parked 14 (bus medium+shuttle+4 mobil+7 motor+jeep 43.2m), Turun exit 0.000m, blocked hoCabin+parkMid pre-existing, phone perf NOT proven. JOGJA FINISHED 47/359, Central next. Gate: PARTIAL, not pass. */
  hehaocean:{bounds:[-100,100,-78,58],
    backdrop:{palette:[0x3d7a44,0x6b9a7d,0x9fc3b4],seed:193,openSouth:true},
    vehicles:[{at:[-60,-68],kind:"bus",label:"Bus Medium",forward:"+x",seat:[3.4,2.0,0.6]},{at:[34,-66],kind:"bus",label:"Shuttle Gratis",forward:"+x",seat:[3.4,2.0,0.6]}].concat([[-34,-70],[-26,-70],[-18,-70],[-10,-70]].map(function(q){return{at:q,kind:"mobil",label:"Mobil",forward:"+x",seat:[0.6,1.5,0.4]};})).concat([0,1,2,3,4,5,6].map(function(i){return{at:[2+i*2.4,-71],kind:"motor",label:"Motor",forward:"+x",seat:[-0.25,1.15,0]};})).concat([{at:[44,-53],spawn:[44,-48],kind:"jeep",label:"Jeep Adventure",forward:"+x",seat:[0.6,1.9,0.5]}]),
    pavilionAt:{hoBus:[-36.5,-52.5],hoParking:[-12.5,-62],hoTicket:[4,-42],hoHours:[19.5,-46],hoShuttle:[29.5,-34.5],hoJeep:[48,-42],hoLegacy:[91.5,-46],hoSouvenir:[-34.5,-18],hoPlayground:[-60,-16],hoEscape:[-85,-9],hoFood:[-38.5,6],hoOceanBar:[-59,13],hoCliff:[-85,28],hoAmphi:[-1.5,-8.5],hoCulture:[17.5,2],hoSantorini:[-83,37],hoTrinity:[-54,40],hoPink:[-44,30],hoRainbow:[-30,30],hoTerra:[-16,30],hoWaterfall:[5,29],hoCasa:[21,37],hoBalloon:[33,37],hoMiddle:[39,37],hoVanJava:[54,30],hoSoul:[77,37],hoMusala:[91.5,30],hoGlamping:[71.5,-18],hoCabin:[73.5,12],hoReturn:[-46.5,-48.5]},
    extraColliders:function(){return [[-36.5, -52.5, 0], [-12.5, -62, 0], [4, -42, 0], [19.5, -46, 0], [29.5, -34.5, 0], [48, -42, 0], [91.5, -46, 0], [-34.5, -18, 0], [-60, -16, 0], [-85, -9, 0], [-38.5, 6, 0], [-59, 13, 0], [-85, 28, 0], [-1.5, -8.5, 0], [17.5, 2, 0], [-83, 37, 0], [-54, 40, 0], [-44, 30, 0], [-30, 30, 0], [-16, 30, 0], [5, 29, 0], [21, 37, 0], [33, 37, 0], [39, 37, 0], [54, 30, 0], [77, 37, 0], [91.5, 30, 0], [71.5, -18, 0], [73.5, 12, 0], [-46.5, -48.5, 0]].map(function(q){
      return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2]};});}},
  /* GATE REPORT 2026-12-27 (48/359 applied/partial, headless, phone PENDING): vis 1590->1454, tris 220685->302615, spotBuild 30/30 pavilions, people 17 + near-chibi avatar, parked 7 (bus besar + 6 minibus; animated shuttle excluded), drive 1.5-14.5m (1 minibus boxed by neighbour/pavilion, pavilion moved clear after scan), Turun exit 0.000m all, blocked spots dgBus/dgBoardwalk/dgReturn + nodes wEast1/wTheatrePath/wRatStair/wMidS pre-existing, summit pavilions walk-through (diengBlocked colliders curH<6), phone perf NOT proven. Gate: PARTIAL, not pass. */
  dieng:{bounds:[-112,112,-92,96],
    backdrop:{palette:[0x2e4a34,0x4a7d5a,0x9fc3b4],seed:197},
    /* Sikunir hill ground() slope reaches under the south road + Arjuna
       parking: footprint ground-diff blocked bus/minibus at spawn.
       Road/parking strips open to driving, colliders still checked. */
    driveOpen:function(x,z){return z>82||(x<-44&&z>8&&z<40);},
    /* vehicle() length local +z, sign/front +z; buildBus front -x.
       extras.shuttle is the animated shuttle, excluded generically. */
    vehicles:[{at:[-82,86],kind:"bus",label:"Bus Besar",forward:"-x",seat:[-4.18,1.38,0.55]}]
      .concat([[-44,76],[-54,18],[-54,30],[24,76],[46,77]].map(function(q){
        return{at:q,kind:"bus",label:"Minibus",forward:"+z",seat:[0.5,2.0,3.2]};}))
      .concat([{at:[-33,77],spawn:[-33,74],kind:"bus",label:"Minibus",
        forward:"+z",seat:[0.5,2.0,3.2]}]),
    pavilionAt:{dgBus:[-34.5,69.5],dgSikunirTicket:[-40.5,63.5],dgCebong:[-13.5,55.5],dgStairs:[-48.5,59.5],dgPos2:[-60.5,55.5],dgSunrise:[-65.5,46.5],dgDown:[-30.5,63.5],dgRoad:[-3.5,75.5],dgRatapanTicket:[29.5,-40.5],dgTheatre:[35.5,-48.5],dgRatapan:[52.5,-67.5],dgWarnaTicket:[46.5,-18.5],dgWarna:[51.5,-23.5],dgDeck:[71.5,-21.5],dgPengilon:[84.5,-24.5],dgCaves:[43.5,-37.5],dgArjunaPark:[-38.5,7.5],dgJarik:[-26.5,-7.5],dgArjuna:[-6.9,-12.5],dgRow:[4.5,-19.5],dgArjunaHistory:[-16.5,1.5],dgSikidangGate:[39.5,58.5],dgBoardwalk:[10,43],dgVent:[39.5,16.5],dgPools:[63.5,31.5],dgSouvenir:[30.5,61.5],dgPass6:[49.5,61.5],dgGeopark:[8.5,76.5],dgPrices:[-16.5,76.5],dgReturn:[-39.5,71.5]},
    /* summit pavilions gy>=3 get no generic collider; diengBlocked only
       checks colliders at curH<6, so summit pavilions stay walk-through
       (gate partial, noted) */
    extraColliders:function(){return [[-60.5,55.5,8.4],[-65.5,46.5,10.4],
      [52.5,-67.5,8.8]].map(function(q){
      return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2],f:q[2]};});}},
  /* GATE REPORT 2026-12-27 (49/359 applied/partial, headless, phone PENDING): vis 1932->1612, tris 251623->333707, spotBuild 30/30 pavilions, people 21 + near-chibi avatar, parked 9 (2 bus + shuttle + jeep + 5 ojek; animated ojekMove excluded), drive 0.5-24.2m (jeep boxed 0m at spawn), Turun exit 0.000m all, spots 0 blocked, nodes wMidW/wMosqueS/wShakilaS/wPunthukS/wGateS blocked pre-existing, ojek rider overlaps player seat, phone perf NOT proven. Gate: PARTIAL, not pass. */
  nepal:{bounds:[-112,112,-92,98],
    backdrop:{palette:[0x2e4a34,0x5f9e38,0x9fc3b4],seed:199},
    tagAnyway:{nvTowerTop:1},
    /* buildBus front -x; vehicle()/ojekBike() front local +z (ojek rider
       stays seated, player overlaps rider: gate partial). ojekMove is
       the animated ojek, excluded via moving list. */
    vehicles:[[-74,90],[-56,92]].map(function(q){
        return{at:q,kind:"bus",label:"Bus Besar",forward:"-x",seat:[-4.18,1.38,0.55]};})
      .concat([{at:[-62,80],kind:"bus",label:"Shuttle ke Dusun",forward:"+z",seat:[0.5,2.0,3.2]},
        {at:[-86,56],kind:"jeep",label:"Jeep Wisata",forward:"+z",seat:[0.5,1.9,2.2]}])
      .concat([[-50,57],[-57,63],[-46,62],[66,26],[70,52]].map(function(q){
        return{at:q,kind:"motor",label:"Ojek",forward:"+z",seat:[0,1.15,-0.25]};})),
    pavilionAt:{nvBus:[-77.5,79.5],nvRoad:[-82.5,69.5],nvTicket:[-53.5,67.5],nvOjek:[-59.5,55.5],nvLetter:[-24.5,55.5],nvGateStatue:[-57,46],nvPesona:[-44.5,33.5],nvCafes:[-85.5,29.5],nvCrops:[49.5,55.5],nvLanes:[-2.5,45.5],nvOmpingai:[-28.5,18.5],nvTamanDepok:[0.5,29.5],nvMosque:[24.5,22.5],nvNaga:[40.5,27.5],nvTower:[23.5,-10.5],nvShakila:[59.5,-8.5],nvUpper:[-4.5,-46.5],nvPunthuk:[29.5,-44.5],nvClimbGate:[5.5,-64.5],nvAltitude:[-27.5,-58.5],nvJeep:[-80.5,57.5],nvSitegongTicket:[77.5,37.5],nvSitegong1:[85.5,11.5],nvSitegong2:[91.5,-24.5],nvSukomakmur:[77.5,-56.5],nvViews:[61.5,-68.5],nvSunrise:[-8.5,72.5],nvPrices:[-32.5,71.5],nvReturn:[-57,88]},
    /* slope pavilions gy>=3: generic collider only below y3, and
       nepalBlocked reads c.f (not c.y): carry both */
    extraColliders:function(){return [[-59.5, 55.5, 3.26], [-24.5, 55.5, 3.26], [-57, 46, 4.64], [-44.5, 33.5, 6.45], [-85.5, 29.5, 7.03], [49.5, 55.5, 3.26], [-2.5, 45.5, 4.71], [-28.5, 18.5, 8.63], [0.5, 29.5, 7.03], [24.5, 22.5, 8.05], [40.5, 27.5, 7.32], [23.5, -10.5, 12.83], [59.5, -8.5, 12.54], [-4.5, -46.5, 18.05], [29.5, -44.5, 17.76], [5.5, -64.5, 20.66], [-27.5, -58.5, 19.79], [77.5, 37.5, 5.87], [85.5, 11.5, 9.64], [91.5, -24.5, 14.86], [77.5, -56.5, 19.5], [61.5, -68.5, 21.24]].map(function(q){
      return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2],f:q[2]};});}},
  /* GATE REPORT 2026-12-27 (50/359 applied/partial, headless, phone PENDING): vis 1070->1445, tris 149199->219767, spotBuild 30/30 pavilions (dock spots pavilion on dermaga), people 11 + near-chibi avatar, parked 25 (bus+micro+5 mobil+11 motor+7 perahu; boatMove/shuttle excluded), drive subset proven bus 14.5m mobil 21.1m motor 24.2m perahu 0.6/10.5m (full 25-vehicle drive probe timed out 20min headless), Turun exit 0.000m subset, spots 0 blocked, nodes wNorth1/wNorth2 blocked pre-existing, phone perf NOT proven. Gate: PARTIAL, not pass. */
  menjer:{bounds:[-122,122,-108,108],
    backdrop:{palette:[0x2e4a34,0x4a7d5a,0x9fc3b4],seed:211},
    /* dermaga spots over water: no land pavilion candidate, tag the
       real dock/boat group instead */
    tagAnyway:{tmDermaga:1,tmBoat:1,tmBoatLoop:1},
    /* vehicle()/bike()/boat() front local +z, bow +z; terrain miny>0.8
       so auto-detection misses all: config-listed. boatMove + shuttle
       animated, excluded generically. */
    vehicles:[{at:[-110,90],kind:"bus",label:"Bus Besar",forward:"+z",seat:[0.5,2.2,5.2]},
        {at:[-96,84],kind:"bus",label:"Micro-Bus",forward:"+z",seat:[0.5,2.0,3.2]}]
      .concat([[-86,50],[-72,60],[-68,50],[50,-94],[62,-90]].map(function(q){
        return{at:q,kind:"mobil",label:"Mobil",forward:"+z",seat:[0.4,1.6,1.8]};}))
      .concat([0,1,2,3,4,5].map(function(i){
        return{at:[-84+i*2.2,62],kind:"motor",label:"Motor",forward:"+z",seat:[0,1.15,-0.25]};}))
      .concat([0,1,2,3,4].map(function(i){
        return{at:[-2+i*2.1,-79],kind:"motor",label:"Motor",forward:"+z",seat:[0,1.15,-0.25]};}))
      .concat([[-38,12],[-30,22],[-74,-6],[14,44],[58,-30],[14,-38],[26,-36]].map(function(q){
        return{at:q,kind:"perahu",label:"Perahu Wisata",forward:"+z",seat:[0,1.7,0]};})),
    pavilionAt:{tmTransit:[-111.5,83.5],tmMicro:[-99.5,71.5],tmPlta:[-80.5,61.5],tmPark:[-72.5,51.5],tmTicket:[-75.5,43.5],tmSign:[-69.5,35.5],tmTerrace:[-68.5,31.5],tmStage:[-76.5,25.5],tmReveal:[-52.5,38.5],tmPrivate:[-53.5,34.5],tmRanukamba:[-82.5,-8.5],tmKarang:[21.5,53.5],tmTlogo:[64.5,-44.5],tmGang:[3.5,-102.5],tmPandTicket:[7.5,-90.5],tmPath:[11.5,-78.5],tmLawn:[19.5,-64.5],tmPandBoat:[29,-50],tmPortal:[33.5,-66.5],tmStairs:[39.5,-78.5],tmBukitCinta:[-38.5,-80.5],tmKahyAccess:[49.5,-75.5],tmKahyTicket:[59.5,-92.5],tmKahyTerrace:[69.5,-98.5],tmKahyView:[57.5,-77.5],tmPrices:[-54.5,47.5],tmPulang:[-94.5,98.5]},
    /* hill pavilions gy>=3: generic collider only below y3, and
       menjerBlocked reads c.f (not c.y): carry both */
    extraColliders:function(){return [[64.5, -44.5, 3.63], [3.5, -102.5, 6.22], [7.5, -90.5, 8.45], [11.5, -78.5, 9.73], [19.5, -64.5, 9.03], [33.5, -66.5, 9.88], [39.5, -78.5, 12.1], [-38.5, -80.5, 9.83], [49.5, -75.5, 12.21], [59.5, -92.5, 13.47], [69.5, -98.5, 12.87], [57.5, -77.5, 12.55]].map(function(q){
      return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2],f:q[2]};});}},
  /* GATE REPORT 2026-12-27 (51/359 applied/partial, headless, phone PENDING): vis 1816->1359, tris 354199->446327 (people+pavilions+backdrop; heaviest yet, phone perf NOT proven), spotBuild 30/30, people 11 + near-chibi avatar, parked 12 (4 mobil+jeep spawn shifted clear of slJeep spot+7 motor; animated minibus excluded), drive subset mobil 9.5-23.7m jeep 31.2m motor 30.3m, Turun exit 0.000m input cleared, blocked spots/nodes slMusholla/slTicket/slCafeDeck/slCafeLevels/slGlassCafe pre-existing (inside buildings). Runtime fixes: bbox/tris caches in apply (heavy-tour main-thread block), pavilion+vehicle colliders carry f, animated minibus excluded, pavilion collider skipped when real thing tagged. Gate: PARTIAL, not pass. */
  silancur:{bounds:[-112,112,-92,100],
    backdrop:{palette:[0x2e4a34,0x4a7d5a,0x9fc3b4],seed:223},
    /* vehicle()/bike()/jeep front local +z (sign +z); terrain miny~1 so
       auto-detection misses all: config-listed. Animated extras.minibus
       excluded via moving list. silancurBlocked reads c.f: pavilion
       colliders carry y+f (generic gy<3 + extraColliders gy>=3). */
    vehicles:[[-26,74],[-20,82],[-30,84],[-14,76]].map(function(q){
        return{at:q,kind:"mobil",label:"Mobil",forward:"+z",seat:[0.5,2.0,1.6]};})
      .concat([{at:[-66,50],spawn:[-61,45,0.7],kind:"jeep",label:"Jeep Wisata",forward:"+z",seat:[0.5,1.9,1.2]}])
      .concat([0,1,2,3,4,5,6].map(function(i){
        return{at:[-50+i*2.2,72],kind:"motor",label:"Motor",forward:"+z",seat:[0,1.15,-0.25]};})),
    pavilionAt:{slAccess:[-73.9,91.9],slParking:[-35.9,85.1],slMusholla:[-61.9,69.9],slSellers:[-18.1,71.9],slTicket:[-11.9,54.1],slHours:[4,65.5],slTurfStairs:[5.5,46],slFlowerGate:[-5.1,36.1],slTerraces:[-17.9,27.9],slPhotoSpots:[17.9,29.9],slLawnTables:[-22.1,8.1],slSwing:[-43.9,5.9],slWoodBridge:[-55.9,-4.1],slGardu:[-67.1,-17.9],slGlassBridge:[-73.9,-36.9],slTurquoiseWall:[-46.1,-35.1],slCafeLower:[10.9,5.9],slCafeDeck:[18.9,-16.1],slCafeLevels:[39.9,-24.1],slMenu:[31.9,-43.9],slGlassCafe:[8,-46.5],slCottages:[54.1,-2.1],slGlampingCyl:[71.1,-36.1],slGlampingPrices:[57.9,-51.9],slCamping:[81.9,10.1],slJeep:[-71.5,52],slVegTerraces:[-86.1,12.9],slSumbing:[-23.9,-54.1],slVisitors:[37.9,55.9],slReturn:[-52,93.5]},
    extraColliders:function(){return [[5.5,46,4.01],[-5.1,36.1,5.15],[-17.9,27.9,6.02],[17.9,29.9,5.83],[-22.1,8.1,8.28],[-43.9,5.9,8.54],[-55.9,-4.1,9.82],[-67.1,-17.9,8.87],[-73.9,-36.9,11.2],[-46.1,-35.1,13.26],[10.9,5.9,8.68],[18.9,-16.1,11.54],[39.9,-24.1,13.33],[31.9,-43.9,15.27],[8,-46.5,14.87],[54.1,-2.1,10.74],[71.1,-36.1,15.56],[57.9,-51.9,16.84],[81.9,10.1,8.83],[-71.5,52,3.23],[-23.9,-54.1,15.53]].map(function(q){
      return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2],f:q[2]};});}},
  /* GATE REPORT 2026-12-27 (52/359 applied/partial, headless, phone PENDING): vis 796->1031, tris 81013->146818, spotBuild 16/16, people 6 + near-chibi avatar, parked 8 (bus+2 mobil+5 motor, loose meshes grouped in builder; bus sign width -44 builder bug fixed, was inflating bbox/footprint), drive subset bus 38.3m mobil 2.4m boxed by neighbour/100.6m motor 22.8-24m rev, Turun exit 0.000m, blocked spots/nodes lsCourtyard/lsBuildingC/lsImmersive/lsLibrary/lsLoco pre-existing. Gate: PARTIAL, not pass. */
  lawangsewu:{bounds:[-90,90,-98,126],
    backdrop:{palette:[0x5b6b5d,0x7d8f7a,0xa8b8a4],seed:227},
    /* loose-mesh vehicles grouped in builder (skillset rollout);
       bus/mobil/motor long axis x, mobil cabin -x = hood +x */
    vehicles:[{at:[-44,108],kind:"bus",label:"Bus Simba Trip",forward:"-x",seat:[-6,2.6,0]}]
      .concat([[-24,104],[-14,104]].map(function(q){
        return{at:q,kind:"mobil",label:"Mobil",forward:"+x",seat:[1.8,2.4,0]};}))
      .concat([0,1,2,3,4].map(function(i){
        return{at:[-66+i*4.4,96],kind:"motor",label:"Motor",forward:"+x",seat:[0,1.35,0]};})),
    pavilionAt:{lsArrival:[-47.9,92.1],lsTicket:[-20.1,68.9],lsFacade:[0,77.5],lsStair:[3.9,49.9],lsCorridor:[37.9,47.9],lsMuseum:[-37.9,47.9],lsLegend:[-53.1,16.1],lsCourtyard:[-5.1,6.1],lsBuildingB:[-23.9,-20.1],lsBasement:[20,-29.5],lsBuildingC:[50.1,-33.9],lsImmersive:[47.5,22.7],lsLibrary:[-69.9,-24.1],lsLoco:[48.1,89.1],lsNight:[14,82.5],lsFinish:[-65.9,115.9]}},
  /* GATE REPORT 2026-12-27 (53/359 applied/partial, headless, phone PENDING): vis 786->1014, tris 85203->154514, spotBuild 17/17 (klMuseum/klGallery pavilion at spot inside building collider, no clear beside-spot), people 6 + near-chibi avatar, parked 3 (bus+2 mobil grouped in builder, bus sign width bug fixed), drive bus 30m mobil 2.4m boxed/38.9m, Turun exit 0.000m, blocked spots klMuseum/klPulpit/klOrgan/klSpiegel/klGallery/klSemawis + nodes cA/cE/cF pre-existing. Gate: PARTIAL, not pass. */
  kotalama:{bounds:[-96,96,-98,128],
    backdrop:{palette:[0x5b6b5d,0x7d8f7a,0xa8b8a4],seed:229},
    vehicles:[{at:[-44,114],kind:"bus",label:"Bus Simba Trip",forward:"-x",seat:[-6,2.6,0]}]
      .concat([[-24,112],[-14,112]].map(function(q){
        return{at:q,kind:"mobil",label:"Mobil",forward:"+x",seat:[1.8,2.4,0]};})),
    pavilionAt:{klArrival:[-55.9,109.1],klPolder:[-87.9,60.1],klMarba:[-16.1,55.9],klSrigunting:[3.9,29.9],klBlendukFront:[5.1,0.1],klDome:[-3.9,-33.9],klPulpit:[-24,-24.5],klOrgan:[-3.9,-59.9],klBalcony:[29.1,-32.1],klSuprapto:[44,23.5],klSpiegel:[61.9,-9.9],klKlitikan:[40.1,-47.9],klBerok:[-73.9,-55.9],klSemawis:[73.9,-66.1],klFinish:[-83.9,115.9]}},
  /* GATE REPORT 2026-12-27 (54/359 applied/partial, headless, phone PENDING): vis 1079->1153, tris 98370->194948, spotBuild 17/17, people 6 + near-chibi avatar, parked 3 (bus spawn shifted clear of gate pillar+2 mobil, grouped in builder, bus sign width 56 bug fixed), drive bus 10.2m mobil 22.6-27m, Turun exit 0.000m, blocked spStage/spHarmony/spPohonRantai pre-existing. Runtime fix: spawn-shifted vehicle static collider dropped within 9m size-match. Gate: PARTIAL, not pass. */
  sampookong:{bounds:[-92,92,-122,122],
    backdrop:{palette:[0x4a5d3a,0x6b8a5a,0xa8b8a4],seed:233},
    vehicles:[{at:[66,-100],spawn:[66,-94,0],kind:"bus",label:"Bus Simba Trip",forward:"-x",seat:[-6,2.6,0]}]
      .concat([[66,-88],[54,-88]].map(function(q){
        return{at:q,kind:"mobil",label:"Mobil",forward:"+x",seat:[1.8,2.4,0]};})),
    pavilionAt:{spArrival:[52.1,-95.9],spStatue:[21.9,5.1],spCostume:[44.1,-46.1],spStage:[44.9,50.1],spHarmony:[63.3,-21.5],spThoTee:[-33.9,-75.9],spJuruMudi:[-24.5,-36],spMainHall:[-33.9,3.9],spGuaBatu:[-53.9,3.9],spRelief:[-22.5,22],spJangkar:[-35.1,35.9],spPohonRantai:[-8.9,51.9],spCundrik:[-33.9,77.9],spFushimi:[24,87.5],spSouvenir:[59.1,71.9],spSunset:[69.9,10.9],spFinish:[61.9,103.9]}},
  /* GATE REPORT 2026-12-27 (55/359 applied/partial, headless, phone PENDING): vis 1535->1340, tris 156771->237336, spotBuild 20/20, people 6 + near-chibi avatar, parked 4 (bus+3 mobil grouped, bus/mobil spawn shifted clear of tree colliders, bus sign width 42 bug fixed), drive subset bus 12.5m mobil 8.4-13.5m, Turun exit 0.000m, blocked 9 spots pre-existing (dsSepoi cleared), nodes cB/cF pre-existing, headless scan slow/timeouts on this heavy tour. Gate: PARTIAL, not pass. */
  dusunsemilir:{bounds:[-92,92,-114,122],
    backdrop:{palette:[0x2e4a34,0x4a7d5a,0x9fc3b4],seed:239},
    vehicles:[{at:[30,112],spawn:[28,112,0],kind:"bus",label:"Bus Simba Trip",forward:"-x",seat:[-6,2.8,0]}]
      .concat([[-30,112],[-14,112],[52,108]].map(function(q,i){
        return{at:q,spawn:i===0?[-30,115,0]:null,kind:"mobil",label:"Mobil",forward:"+x",seat:[1.8,2.4,0]};})),
    pavilionAt:{dsArrival:[5.1,110.1],dsTicket:[-18.5,92],dsStupa:[3.9,77.9],dsGunungan:[18,51],dsSenggol:[-33.9,59.9],dsAlasTirta:[-46.9,31.9],dsProsotan:[-60.7,-8.5],dsSepoi:[-33.9,-19.9],dsKenangan:[-0.1,-2.9],dsEropa:[46.1,21.1],dsBanyuBiru:[58.7,-27.5],dsAlasAngon:[18.9,-50.1],dsKidz:[-0.9,-54.1],dsSalju:[-47.9,-48.1],dsDino:[-65.9,-80.1],dsSuwung:[-29.1,-83.9],dsGokart:[21.9,-91.9],dsBale:[59.9,-74.1],dsVillas:[38.9,-101.9],dsExit:[-67.9,87.9]},
    extraColliders:function(){return[{x:-65.9,z:-80.1,hw:1.7,hd:1.7,y:3.13,f:3.13}];}},
  /* GATE REPORT 2026-12-27 (56/359 applied/partial, headless, phone PENDING): vis 1097->1325, tris 101834->217234, spotBuild 20/20 (salJejogedan pavilion at spot), people 6 + near-chibi avatar, parked 5 (bus+4 mobil grouped, bus sign width 42 bug fixed; rides salWheel/salCarousel etc untouched), drive subset bus 19.7m mobil 8.4-34.3m, Turun exit 0.000m, blocked 7 spots pre-existing. Gate: PARTIAL, not pass. */
  saloka:{bounds:[-92,92,-114,122],
    backdrop:{palette:[0x2e4a34,0x4a7d5a,0x9fc3b4],seed:241},
    vehicles:[{at:[34,112],kind:"bus",label:"Bus Simba Trip",forward:"-x",seat:[-6,2.8,0]}]
      .concat([[-52,110],[-36,112],[60,108],[72,112]].map(function(q){
        return{at:q,kind:"mobil",label:"Mobil",forward:"+x",seat:[1.8,2.4,0]};})),
    pavilionAt:{salArrival:[3.9,111.9],salTicket:[-24,97.5],salCakrawala:[-57.1,64.1],salJenju:[34.9,61.9],salGalileo:[-36.1,28.1],salPasar:[49.1,38.1],salResi:[-60.1,-1.1],salAngon:[-29.9,-4.9],salKumbang:[-65.9,-28.1],salAduNyali:[-54.1,-54.1],salIjo:[-26,-58.5],salKamayayi:[13.5,-8],salKomidi:[22.1,-30.9],salPakuBumi:[61.9,9.9],salLikaLiku:[57.5,-26],salBengak:[66.1,-48.9],salSenggal:[36.1,-60.9],salGonjang:[2,-95.5],salDaimami:[-48.1,-84.9]}},
  /* GATE REPORT 2026-12-27 (57/359 applied/partial, headless, phone PENDING): vis 1538->1231, tris 82112->152769, spotBuild 17/17, people 6 (near-chibi avatar async not captured this scan), parked 9 (bus+2 mobil+6 motor grouped, bus sign width 40 bug fixed), drive subset bus 86.4m mobil 5.5-64.6m motor 61.3m rev, Turun exit 0.000m, blocked spots none, nodes cF/cG/cH pre-existing. Gate: PARTIAL, not pass. */
  gedongsongo:{bounds:[-92,92,-112,122],
    backdrop:{palette:[0x2e4a34,0x4a7d5a,0x9fc3b4],seed:251},
    vehicles:[{at:[62,110],kind:"bus",label:"Bus Simba Trip",forward:"-x",seat:[-6,2.6,0]}]
      .concat([[24,110],[24,100]].map(function(q){
        return{at:q,kind:"mobil",label:"Mobil",forward:"+x",seat:[1.8,2.4,0]};}))
      .concat([0,1,2,3,4,5].map(function(i){
        return{at:[32+i*4.2,116],kind:"motor",label:"Motor",forward:"+x",seat:[0,1.35,0]};})),
    pavilionAt:{gsArrival:[47.9,107.9],gsTicket:[28.9,90.1],gsHorse:[63.1,79.9],gsAyanaz:[65.9,55.9],gsGedong1:[28.9,60.1],gsPath12:[33.1,29.9],gsGedong2:[27.1,7.9],gsGedong3Approach:[21.5,-12],gsGedong3:[-3.9,-18.1],gsSulfur:[-13.9,-32.9],gsHotSpring:[-26.5,-34],gsGedong4:[-38.1,-65.9],gsGedong5:[-59.1,-81.9],gsSummitView:[-40.1,-97.1],gsLegend:[-27.9,-72.1],gsReturn:[13.1,-64.1],gsExit:[12.9,98.1]},
    extraColliders:function(){return [[63.1,79.9,3.37],[65.9,55.9,5.89],[28.9,60.1,5.45],[33.1,29.9,8.62],[27.1,7.9,10.93],[21.5,-12,13.02],[-3.9,-18.1,13.66],[-13.9,-32.9,15.41],[-26.5,-34,16.16],[-38.1,-65.9,20.08],[-59.1,-81.9,22.81],[-40.1,-97.1,23.46],[-27.9,-72.1,20.23],[13.1,-64.1,18.49]].map(function(q){
      return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2],f:q[2]};});}},
  /* GATE REPORT 2026-12-27 (58/359 applied/partial, headless, phone PENDING): vis 1135->1165, tris 154331->220152, spotBuild 15/15, people 6 + near-chibi avatar, parked 4 (bus+3 mobil grouped, bus sign width 42 bug fixed), drive subset bus 16.5m mobil 8.4-17.5m, Turun exit 0.000m, blocked spots/nodes none. Gate: PARTIAL, not pass. */
  elingbening:{bounds:[-92,92,-114,122],
    backdrop:{palette:[0x2e4a34,0x4a7d5a,0x9fc3b4],seed:257},
    vehicles:[{at:[32,112],kind:"bus",label:"Bus Simba Trip",forward:"-x",seat:[-6,2.8,0]}]
      .concat([[-34,112],[-18,112],[56,108]].map(function(q){
        return{at:q,kind:"mobil",label:"Mobil",forward:"+x",seat:[1.8,2.4,0]};})),
    pavilionAt:{ebArrival:[5.1,110.1],ebTicket:[-22,86.5],ebMainHall:[-5.5,74],ebGardenResto:[31.1,53.9],ebSignDeck:[2.1,34.9],ebDragon:[-37.9,25.9],ebSwings:[-55.9,-5.9],ebFlowerGarden:[-27.9,-27.9],ebAngelWings:[6.1,-12.9],ebLoveBridge:[33.9,-26.1],ebPool:[39.1,-52.1],ebPlayground:[0.1,-61.1],ebOutbound:[-43.9,-62.1],ebCamping:[-55.9,-95.9],ebSunsetDeck:[29.1,-94.1]},
    extraColliders:function(){return [[5.1,110.1,17.5],[-22,86.5,15.51],[-5.5,74,14.45],[31.1,53.9,12.74],[2.1,34.9,11.13],[-37.9,25.9,10.36],[-55.9,-5.9,7.66],[-27.9,-27.9,5.79],[6.1,-12.9,7.06],[33.9,-26.1,5.94],[39.1,-52.1,3.73]].map(function(q){
      return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2],f:q[2]};});}},
  /* GATE REPORT 2026-12-27 (59/359 applied/partial, headless, phone PENDING): vis 941->1129, tris 105400->176289, spotBuild 16/16, people 6 (avatar async not captured), parked 11 (bus+3 mobil grouped + 7 perahu bow +x; rpJetski animated excluded, bus sign width 42 bug fixed), drive subset bus 18.5m mobil 8.4-35.5m perahu 12.6-33.4m, Turun exit 0.000m, blocked spots/nodes none. Gate: PARTIAL, not pass. */
  rawapening:{bounds:[-92,92,-114,122],
    backdrop:{palette:[0x2e5a6b,0x4a7d8a,0x9fc3b4],seed:263},
    /* boat() bow +x, bobbing only; rpJetski circles (moving list) */
    vehicles:[{at:[34,112],kind:"bus",label:"Bus Simba Trip",forward:"-x",seat:[-6,2.8,0]}]
      .concat([[-52,110],[-36,112],[60,108]].map(function(q){
        return{at:q,kind:"mobil",label:"Mobil",forward:"+x",seat:[1.8,2.4,0]};}))
      .concat([[-40,48],[-30,66],[-52,4],[18,8],[-6,-18],[28,-34],[-18,16]].map(function(q){
        return{at:q,kind:"perahu",label:"Perahu Wisata",forward:"+x",seat:[0,2.2,0]};})),
    pavilionAt:{rpArrival:[5.1,110.1],rpEling:[-41.9,91.9],rpSumurup:[-77.5,48],rpTuntang:[-77.5,10],rpRadesa:[-61.9,-45.9],rpBukitGate:[-17.9,-72.9],rpBukitDeck:[21.9,-91.9],rpBukitLand:[63.1,-68.1],rpBukitWater:[77.5,-28],rpMidLake:[63.1,20.1],rpKampoeng:[28.9,55.9],rpKampoengRides:[67.9,87.9],rpHeritage:[26.1,93.1],rpLegend:[-13.1,55.9],rpTicket:[-22.1,86.1],rpSunset:[-3.9,30.1]}},
  /* GATE REPORT 2026-12-27 (60/359 applied/partial, headless, phone PENDING): vis 1023->1143, tris 115385->166127, spotBuild 18/18, people 6 (avatar async not captured), parked 4 (bus+3 mobil grouped, bus sign width 42 bug fixed; museum locos exhibits, heritage train animated untouched), drive subset bus 21.5m mobil 8.4-32.5m, Turun exit 0.000m, blocked spots/nodes none. SEMARANG BATCH DONE 60/359, sync/deploy point. Gate: PARTIAL, not pass. */
  ambarawa:{bounds:[-92,92,-114,122],
    backdrop:{palette:[0x3d5a44,0x5f7d5a,0xa8b8a4],seed:271},
    /* museum locos are exhibits; heritage train animated (kaTrain) */
    vehicles:[{at:[34,112],kind:"bus",label:"Bus Simba Trip",forward:"-x",seat:[-6,2.8,0]}]
      .concat([[-52,110],[-36,112],[60,108]].map(function(q){
        return{at:q,kind:"mobil",label:"Mobil",forward:"+x",seat:[1.8,2.4,0]};})),
    pavilionAt:{kaArrival:[2.1,113.1],kaTicket:[-28.1,78.9],kaAmenities:[31.1,86.1],kaHall:[-3.9,77.9],kaCanopy:[3.9,39.9],kaSteamRow:[-43.9,39.9],kaCC50:[45.1,33.9],kaB25:[-61.9,11.9],kaDiesel:[61.9,11.9],kaB5112:[-43.1,-15.9],kaCoaches:[43.1,-20.1],kaArtefact:[-26.1,-49.1],kaHalte:[26.1,-38.9],kaTurntable:[-51.9,-66.1],kaBoarding:[0,-64.5],kaWaterTower:[51.9,-66.1],kaTuntang:[-33.1,-93.9],kaBedono:[33.1,-93.9]}},
  /* GATE REPORT 2026-12-27 (61/359 applied/partial, headless, phone PENDING): vis 778->1091, tris 110273->160042, spotBuild 16/16, people 8 + near-chibi avatar, parked 23 (9 mobil grouped + 14 motor grouped in builder; no bus in scene), drive subset mobil 6.2m motor 24.2/18.7m, Turun exit 0.000m input cleared, blocked spots/nodes none. Gate: PARTIAL, not pass. */
  majt:{bounds:[-138,138,-96,120],
    backdrop:{palette:[0x2e5a44,0x4a7d5a,0x9fc3b4],seed:277},
    /* car() cabin -x = hood +x; motor() grouped in builder, long axis z */
    vehicles:[[-78,84],[-64,84],[-50,84],[-78,94],[-62,94],[56,84],[70,84],
      [84,94],[58,94]].map(function(q){
        return{at:q,kind:"mobil",label:"Mobil",forward:"+x",seat:[1.8,2.4,0]};})
      .concat([0,1,2,3,4,5,6,7,8].map(function(i){
        return{at:[-34+i*2.6,94],kind:"motor",label:"Motor",forward:"+z",
          seat:[0,1.5,-0.3]};}))
      .concat([0,1,2,3,4].map(function(i){
        return{at:[88+i*3,72],kind:"motor",label:"Motor",forward:"+z",
          seat:[0,1.5,-0.3]};})),
    pavilionAt:{mjArrival:[5.5,91.5],mjHistory:[-32.5,61.5],
      mjQanathir:[5.5,58.5],mjPlaza:[5.5,13.5],mjRules:[31.5,-18.5],
      mjSerambi:[5.5,-24.5],mjHall:[15.5,-50.5],mjQuran:[-10.5,-38.5],
      mjBedug:[15.5,-59.5],mjMihrab:[-18.5,-52.5],mjLibrary:[-48.5,-24.5],
      mjAuditorium:[59.5,-24.5],mjTowerBase:[97.5,37.5],
      mjMuseum:[109.5,53.5],mjDeck:[125.5,37.5],mjPujasera:[-82.5,64.5]}},
  /* GATE REPORT 2026-12-27 (62/359 applied/partial, headless, phone PENDING): vis 1037->1152, tris 150325->204366, spotBuild 18/18, people 6 + near-chibi avatar, parked 4 (bus+3 mobil grouped, bus sign width 42 bug fixed; Pagelaran cannons excluded), drive subset bus 14.5m mobil 8.4m, Turun exit 0.000m, blocked 5 spots/nodes pre-existing. Gate: PARTIAL, not pass. */
  keratonsolo:{bounds:[-92,92,-122,128],
    backdrop:{palette:[0x5b6b5d,0x7d8f7a,0xa8b8a4],seed:281},
    /* cannons at Pagelaran are exhibits, not vehicles */
    excludeVehiclesAt:[[-15,62],[15,62]],
    vehicles:[{at:[34,112],kind:"bus",label:"Bus Simba Trip",forward:"-x",seat:[-6,2.8,0]}]
      .concat([[-52,110],[-36,112],[60,108]].map(function(q){
        return{at:q,kind:"mobil",label:"Mobil",forward:"+x",seat:[1.8,2.4,0]};})),
    pavilionAt:{ksArrival:[5.5,103.5],ksAlunLor:[5.5,79.5],
      ksMasjid:[-38.5,73.5],ksPagelaran:[0,59],ksSitiHinggil:[5.5,25.5],
      ksLoket:[-20.5,9.5],ksKamandungan:[5.5,12.5],ksSriManganti:[5.5,-16.5],
      ksMuseum:[-38.5,-38.5],ksCarriages:[-44,-59],
      ksCollections:[-38.5,-74.5],ksSewaka:[-8.5,-31.5],
      ksNdalem:[21.5,-42.5],ksHandrawina:[38.5,-34.5],
      ksSanggaBuwana:[41.5,-53.5],ksMagangan:[5.5,-86.5],
      ksKidul:[5.5,-100.5],ksAlunKidul:[5.5,-112.5]}},
  /* GATE REPORT 2026-12-27 (63/359 applied/partial, headless, phone PENDING): vis 871->1124, tris 156117->203644, spotBuild 18/18, people 6 + near-chibi avatar, parked 4 (bus+3 mobil grouped, bus sign width 42 bug fixed), drive subset bus 14.5m mobil 8.4m, Turun exit 0.000m, blocked mgTicket/mgRules/mgPracimasana pre-existing. Gate: PARTIAL, not pass. */
  mangkunegaran:{bounds:[-92,92,-114,122],
    backdrop:{palette:[0x5b6b5d,0x7d8f7a,0xa8b8a4],seed:283},
    vehicles:[{at:[34,112],kind:"bus",label:"Bus Simba Trip",forward:"-x",seat:[-6,2.8,0]}]
      .concat([[-52,110],[-36,112],[60,108]].map(function(q){
        return{at:q,kind:"mobil",label:"Mobil",forward:"+x",seat:[1.8,2.4,0]};})),
    pavilionAt:{mgArrival:[5.5,103.5],mgPamedan:[5.5,83.5],
      mgTicket:[-30.5,69.5],mgRules:[41.5,69.5],mgRekso:[49.5,47.5],
      mgCourtyard:[5.5,59.5],mgPendhapa:[5.5,44.5],mgGamelan:[-30.5,29.5],
      mgCeiling:[35.5,29.5],mgPringgitan:[5.5,7.5],mgDalem:[5.5,-9.5],
      mgCollection:[-34.5,-24.5],mgPetanen:[32.5,-24.5],
      mgKeputren:[5.5,-50.5],mgPracima:[-50.5,-0.5],
      mgPracimasana:[-72,-18],mgPracimaloka:[-58.5,-56.5],
      mgFinish:[-52.5,39.5]}},
  /* GATE REPORT 2026-12-27 (64/359 applied/partial, headless, phone PENDING): vis 842->1106, tris 132677->182092, spotBuild 18/18, people 6 + near-chibi avatar, parked 4 (bus+3 mobil grouped, bus sign width 42 bug fixed), drive subset bus 14.5m mobil 8.4m, Turun exit 0.000m, blocked 5 spots/nodes pre-existing. Gate: PARTIAL, not pass. */
  tjolomadoe:{bounds:[-92,92,-114,122],
    backdrop:{palette:[0x5b6b5d,0x7d8f7a,0xa8b8a4],seed:293},
    vehicles:[{at:[34,112],kind:"bus",label:"Bus Simba Trip",forward:"-x",seat:[-6,2.8,0]}]
      .concat([[-52,110],[-36,112],[62,108]].map(function(q){
        return{at:q,kind:"mobil",label:"Mobil",forward:"+x",seat:[1.8,2.4,0]};})),
    pavilionAt:{dtArrival:[5.5,103.5],dtFacade:[5.5,83.5],
      dtChimney:[51.5,79.5],dtTicket:[-32.5,82.5],dtHistory:[-50.5,51.5],
      dtGilingan:[-22.5,35.5],dtKarbonatasi:[7.5,25.5],
      dtDigital:[28.5,33.5],dtPenguapan:[52,17],dtKetelan:[57.5,-28.5],
      dtBesali:[-48.5,0.5],dtRetail:[-24.5,-34.5],dtSarkara:[7.5,-42.5],
      dtHall:[31,-56],dtRevitalisasi:[-34.5,-62.5],
      dtAmphitheatre:[-71.5,-81.5],dtEvent:[73.5,-38.5],
      dtFinish:[67.5,57.5]}},
  /* GATE REPORT 2026-12-27 (65/359 applied/partial, headless, phone PENDING): vis 1025->1131, tris 171161->216676, spotBuild 18/18 (mzPool pool tagged), people 6 + near-chibi avatar, parked 5 (bus+4 mobil grouped, bus sign width 44 bug fixed), drive subset bus 14.5m mobil 8.4m, Turun exit 0.000m, blocked mzPool/mzMushaf pre-existing. Gate: PARTIAL, not pass. */
  zayed:{bounds:[-92,92,-114,122],
    backdrop:{palette:[0x3d5a44,0x5f7d5a,0xa8b8a4],seed:307},
    /* mzPool spot is inside the reflection-pool collider: tag the pool */
    tagAnyway:{mzPool:1},
    vehicles:[{at:[36,112],kind:"bus",label:"Bus Simba Trip",forward:"-x",seat:[-6,2.8,0]}]
      .concat([[-58,110],[-42,112],[-26,110],[62,108]].map(function(q){
        return{at:q,kind:"mobil",label:"Mobil",forward:"+x",seat:[1.8,2.4,0]};})),
    pavilionAt:{mzArrival:[5.5,103.5],mzParking:[-38.5,87.5],
      mzGate:[5.5,83.5],mzCourtyard:[5.5,53.5],mzArcade:[-32.5,35.5],
      mzMinaret:[57.5,35.5],mzHistory:[-46.5,9.5],mzBuilder:[46.5,5.5],
      mzHall:[5.5,13.5],mzMihrab:[5.5,2.5],mzMushaf:[-40,-23],
      mzWudhu:[-42.5,-48.5],mzLibrary:[49.5,-34.5],mzRules:[39.5,-62.5],
      mzLighting:[-28.5,-66.5],mzVirtual:[5.5,-88.5],
      mzFinish:[67.5,57.5]}},
  /* GATE REPORT 2026-12-27 (66/359 applied/partial, headless, phone PENDING): vis 990->1171, tris 188789->236744, spotBuild 18/18, people 6 + near-chibi avatar, parked 5 (bus z-axis + 4 mobil grouped, bus sign width 30 bug fixed), drive subset mobil 6.4/13.6m (bus not subset-driven), Turun exit 0.000m, blocked pgKlenteng pre-existing. Gate: PARTIAL, not pass. */
  pasargede:{bounds:[-92,92,-114,122],
    backdrop:{palette:[0x5b6b5d,0x7d8f7a,0xa8b8a4],seed:311},
    /* bus long axis z at arrival; mobil in Gedung Parkir Ketandan */
    vehicles:[{at:[-15,112],kind:"bus",label:"Bus Simba Trip",forward:"-z",seat:[0,2.8,-6]}]
      .concat([[64,96],[76,96],[64,106],[80,106]].map(function(q){
        return{at:q,kind:"mobil",label:"Mobil",forward:"+x",seat:[1.4,2.2,0]};})),
    pavilionAt:{pgArrival:[5.5,103.5],pgParking:[63.5,87.5],
      pgEastAisle:[43.5,59.5],pgDawet:[63.5,39.5],pgLenjongan:[25.5,35.5],
      pgTahok:[63.5,13.5],pgTimlo:[79.5,-10.5],pgSpice:[21.5,-16.5],
      pgMeat:[43.5,-38.5],pgHistory:[75.5,-56.5],pgKarsten:[43.5,-66.5],
      pgKopi:[32.5,-92.5],pgFruit:[-32.5,39.5],pgWestUp:[-32.5,3.5],
      pgPanorama:[-52.5,-28.5],pgKlenteng:[-46.5,79.5],
      pgKalipepe:[-66.5,99.5],pgFinish:[-10.5,59.5]}},
  /* GATE REPORT 2026-12-27 (67/359 applied/partial, headless, phone PENDING): vis 731->1116, tris 113103->164690, spotBuild 18/18, people 6 + near-chibi avatar, parked 5 (bus+4 mobil grouped, bus sign width 34 bug fixed; mobil spawn shifted clear of TIC collider), drive subset bus 14.5m mobil 6.4m, 1 mobil boxed 0m at spawn, Turun exit 0.000m, blocked lwFinish pre-existing. Gate: PARTIAL, not pass. */
  laweyan:{bounds:[-92,92,-114,122],
    backdrop:{palette:[0x5b6b5d,0x7d8f7a,0xa8b8a4],seed:313},
    vehicles:[{at:[-16,112],kind:"bus",label:"Bus Simba Trip",forward:"-x",seat:[-6,2.8,0]}]
      /* mobil row overlaps TIC hall collider edge: spawn clear north */
      .concat([[-66,96],[-54,96],[-66,86],[-42,96]].map(function(q){
        return{at:q,spawn:[q[0],102,0],kind:"mobil",label:"Mobil",
          forward:"+x",seat:[1.4,2.2,0]};})),
    pavilionAt:{lwArrival:[5.5,103.5],lwTic:[-36.5,83.5],
      lwSidoluhur:[5.5,67.5],lwWorkshop:[47.5,53.5],lwShowroom:[47.5,29.5],
      lwMural:[19.5,17.5],lwTigaNegeri:[5.5,1.5],lwNdalem:[-36.5,-6.5],
      lwBunker:[-52.5,-32.5],lwMakamDowo:[-22.5,-46.5],
      lwLanggar:[2.5,-38.5],lwMasjid:[47.5,-56.5],
      lwMakamHenis:[69.5,-76.5],lwBandar:[33.5,-90.5],
      lwNitik:[-12.5,-82.5],lwFood:[-46.5,-66.5],lwLodging:[-62.5,9.5],
      lwFinish:[-62,98]}},
  /* GATE REPORT 2026-12-27 (68/359 applied/partial, headless, phone PENDING): vis 910->1179, tris 138163->194302, spotBuild 18/18 (bkKolamPartini pond tagged), people 6 + near-chibi avatar, parked 5 (bus+4 mobil grouped, bus sign width 34 bug fixed), drive subset bus 14.5m mobil 6.4m, Turun exit 0.000m, blocked 5 spots/nodes pre-existing. Gate: PARTIAL, not pass. */
  balekambangsolo:{bounds:[-96,96,-118,124],
    backdrop:{palette:[0x2e5a44,0x4a7d5a,0x9fc3b4],seed:317},
    tagAnyway:{bkKolamPartini:1},
    vehicles:[{at:[-20,114],kind:"bus",label:"Bus Simba Trip",forward:"-x",seat:[-6,2.8,0]}]
      .concat([[52,112],[64,112],[76,112],[-52,112]].map(function(q){
        return{at:q,kind:"mobil",label:"Mobil",forward:"+x",seat:[1.4,2.2,0]};})),
    pavilionAt:{bkArrival:[5.5,103.5],bkPiniji:[-24.5,79.5],
      bkAmphitheatre:[-50.5,51.5],bkPangenggar:[-70.5,25.5],
      bkIndoor:[-78.5,6.5],bkPartinah:[-28.5,23.5],bkSkywalk:[5.5,1.5],
      bkBaleApung:[-74.5,-66.5],bkTirtayasa:[-38.5,-76.5],
      bkParametrik:[-2.5,-48.5],bkHeritage:[27.5,-34.5],
      bkBojana:[52.5,-38.5],bkMinapadi:[67.5,13.5],bkDeer:[49.5,47.5],
      bkSeasonal:[23.5,73.5],bkPalereman:[-58.5,85.5],
      bkFinish:[35.5,99.5]}},
  /* GATE REPORT 2026-12-27 (69/359 applied/partial, headless, phone PENDING): vis 819->916, tris 132467->173022, spotBuild 16/16, people 5 + near-chibi avatar, parked 4 (bus+3 mobil grouped, bus sign width 34 bug fixed; bus spawn shifted clear of arrival colliders), drive subset mobil 20.1m bus 5.0m, Turun exit 0.000m, blocked spots/nodes none. Gate: PARTIAL, not pass. */
  sukuh:{bounds:[-104,92,-58,58],
    backdrop:{palette:[0x2e4a34,0x4a7d5a,0x9fc3b4],seed:331},
    vehicles:[{at:[-94,18],spawn:[-84,36,0],kind:"bus",label:"Bus Simba Trip",forward:"+x",seat:[6,2.8,0]}]
      .concat([[-92,-16],[-92,-26],[-80,-34]].map(function(q){
        return{at:q,kind:"mobil",label:"Mobil",forward:"+x",seat:[1.4,2.2,0]};})),
    pavilionAt:{skArrival:[-82.5,-4.5],skGate:[-46.5,10.5],
      skLinggaYoni:[-52.5,-4.5],skCourt1:[-45.5,-18.5],
      skGate2:[-12.5,-4.5],skCourt2:[-0.5,11.5],skCourt3:[21.5,-4.5],
      skSudamala:[35.5,-28.5],skGarudeya:[39,24],skPewara:[47.5,6.5],
      skPyramid:[49.5,-4.5],skSummit:[73.5,-4.5],skView:[25.5,-40.5],
      skBuilder:[10.5,31.5],skEvents:[-74.5,-20.5],skFinish:[-78.5,11.5]},
    /* terrace pavilions gy>=3: generic collider only below y3 */
    extraColliders:function(){return [[21.5,-4.5,4.8],[35.5,-28.5,4.8],
      [39,24,4.8],[47.5,6.5,4.8],[49.5,-4.5,4.8],[73.5,-4.5,13.2],
      [25.5,-40.5,4.8],[10.5,31.5,4.8]].map(function(q){
      return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2],f:q[2]};});}},
  /* GATE REPORT 2026-12-27 (70/359 applied/partial, headless, phone PENDING): vis 1062->1037, tris 139783->193444, spotBuild 18/18, people 6 + near-chibi avatar, parked 4 (bus+3 mobil grouped, bus sign width 34 bug fixed), drive subset mobil 20.7m bus 3.0m, Turun exit 0.000m, blocked ctSaraswati pre-existing. SOLO BATCH DONE 70/359, sync/deploy point. Gate: PARTIAL, not pass. */
  cetho:{bounds:[-122,124,-84,62],
    backdrop:{palette:[0x2e4a34,0x4a7d5a,0x9fc3b4],seed:337},
    vehicles:[{at:[-110,20],kind:"bus",label:"Bus Simba Trip",forward:"+x",seat:[6,2.8,0]}]
      .concat([[-108,-16],[-98,32],[-84,34]].map(function(q){
        return{at:q,kind:"mobil",label:"Mobil",forward:"+x",seat:[1.4,2.2,0]};})),
    pavilionAt:{ctArrival:[-98.5,-4.5],ctTicket:[-84.5,5.5],
      ctGate:[-60.5,-4.5],ctCourt:[-44.5,-5.5],ctPetilasan:[-36.5,4.5],
      ctInscription:[-35.5,-4.5],ctPavement:[-15.5,-4.5],
      ctSudamala:[7.5,-8.5],ctPendapaLuar:[17.5,-4.5],
      ctGuardians:[32.5,-4.5],ctPendapaDalam:[50.5,-4.5],
      ctSabda:[65.5,-4.5],ctKuntobimo:[71.5,-4.5],ctSummit:[76.5,-4.5],
      ctSaraswati:[89.5,33.5],ctKethek:[89.5,-66.5],ctLawu:[-90.5,-22.5],
      ctFinish:[-82.5,-18.5]},
    extraColliders:function(){return [[-15.5,-4.5,3.94],[7.5,-8.5,6],
      [17.5,-4.5,6],[32.5,-4.5,7.5],[50.5,-4.5,9],[65.5,-4.5,10.5],
      [71.5,-4.5,10.5],[76.5,-4.5,12],[89.5,33.5,12.88],
      [89.5,-66.5,9]].map(function(q){
      return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2],f:q[2]};});}},
  /* GATE REPORT 2026-12-28 (71/359 applied/partial, headless, phone PENDING): vis 1079->1030, tris 102072->174612, spotBuild 14/14, people 7 + near-chibi avatar, parked 5 (bus+4 mobil grouped, bus sign width 34 bug fixed; 1 mobil spawn-shifted clear of bus), drive bus 6.4m mobil 6.4-46.5m, Turun exit 0.000m, blocked gsPool/gsFinish pre-existing. Gate: PARTIAL, not pass. */
  grojogansewu:{bounds:[-124,104,-64,62],
    backdrop:{palette:[0x2e4a34,0x4a7d5a,0x9fc3b4],seed:347},
    spotsVar:"GROJOGAN_SPOTS",
    vehicles:[{at:[-112,-34],kind:"bus",label:"Bus Simba Trip",forward:"+x",seat:[6,2.8,0]}]
      .concat([[-102,-32],[-94,-34],[-116,-14],[-104,-12]].map(function(q,i){
        var v={at:q,kind:"mobil",label:"Mobil",forward:"+x",seat:[1.4,2.2,0]};
        /* mobil -102,-32 footprint overlaps bus: spawn clear on parking */
        if(i===0)v.spawn=[-100,-24,0];return v;})),
    pavilionAt:{gsArrival:[-102.5,-20.5],gsTicket:[-86.5,-10.5],
      gsUpperStair:[-75.5,-14.5],gsSwitchback:[-44.5,-2.5],
      gsMacaque:[-24.5,-14.5],gsStalls:[-2.5,11.5],gsBridge:[27.5,-2.5],
      gsBase:[57.5,-20.5],gsPool:[53.5,27.5],gsFlyingFox:[8,32],
      gsLoket2:[-90,38],gsExitStair:[-52.5,13.5],gsViewpoint:[-82.5,-34.5],
      gsFinish:[-92.5,1.5]},
    extraColliders:function(){return [[-102.5,-20.5,24],[-86.5,-10.5,24],
      [-75.5,-14.5,20.85],[-44.5,-2.5,13.35],[-24.5,-14.5,8.13],
      [-2.5,11.5,3.47],[-90,38,3],[-52.5,13.5,13.89],[-82.5,-34.5,24],
      [-92.5,1.5,24]].map(function(q){
      return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2],f:q[2]};});}},
  /* GATE REPORT 2026-12-28 (72/359 applied/partial, headless, phone PENDING): vis 838->1020, tris 68346->142152, spotBuild 15/15 (bridge decks tagged real), people 6 + near-chibi avatar, parked 3 (bus+2 jeep already grouped; train/bikes animated excluded), drive bus 10.4m jeep 40.9-48.8m, Turun exit 0.000m, blocked kmCafe/kmPhoto pre-existing. Gate: PARTIAL, not pass. */
  kemuning:{bounds:[-124,116,-64,62],
    backdrop:{palette:[0x2e5a34,0x4a7d4a,0x9fc3a4],seed:349},
    /* glass/suspension bridge deck spots: tag the real bridge, no
       pavilion on the ground far below the deck */
    tagAnyway:{kmBridgeEntry:1,kmBridgeMid:1,kmSuspension:1},
    vehicles:[{at:[-112,-10],kind:"bus",label:"Bus Simba Trip",forward:"+x",seat:[4.8,2.8,0]}]
      .concat([[-100,14],[-94,18]].map(function(q){
        return{at:q,kind:"jeep",label:"Jeep Offroad",forward:"+x",seat:[0.2,1.9,0]};})),
    pavilionAt:{kmArrival:[-102.5,-4.5],kmTicket:[-86.5,-4.5],
      kmCafe:[-64,-14],kmBridgeEntry:[-58.5,-4.5],kmBridgeMid:[-24.5,-4.5],
      kmTeletubbies:[15.5,-20.5],kmSlide:[31.5,11.5],kmSkyView:[47.5,25.5],
      kmSuspension:[63.5,5.5],kmTower:[81.5,-18.5],kmSwing:[95.5,13.5],
      kmBike:[105.5,-22.5],kmPhoto:[52,-34],kmSunset:[23.5,-48.5],
      kmFinish:[-86.5,21.5]},
    extraColliders:function(){return [[-102.5,-4.5,8.5],[-86.5,-4.5,8.5],
      [-64,-14,7.9],[15.5,-20.5,14.03],[31.5,11.5,11.79],[47.5,25.5,11.94],
      [81.5,-18.5,13.86],[95.5,13.5,12.32],[105.5,-22.5,12.38],
      [52,-34,11.5],[23.5,-48.5,10.68],[-86.5,21.5,8.5]].map(function(q){
      return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2],f:q[2]};});}},
  /* GATE REPORT 2026-12-28 (73/359 applied/partial, headless, phone PENDING): vis 1131->1038, tris 106368->176656, spotBuild 15/15, people 7 + near-chibi avatar, parked 6 (bus+elf+4 mobil grouped, sign widths 34/40 bug fixed; elf+mobil spawn-shifted), drive bus 6.9m elf 2.0m mobil 1.0-53.7m, Turun exit 0.000m, blocked spots/nodes none. Gate: PARTIAL, not pass. */
  jumog:{bounds:[-124,104,-64,62],
    backdrop:{palette:[0x2e4a34,0x4a7d5a,0x9fc3b4],seed:353},
    vehicles:[{at:[-112,-34],kind:"bus",label:"Bus Simba Trip",forward:"+x",seat:[5.6,2.8,0]},
      {at:[-118,-16],spawn:[-108,-18,0],kind:"bus",label:"Bus / Elf",forward:"+x",seat:[3.8,2.4,0]}]
      .concat([[-102,-30],[-94,-32],[-116,-13],[-104,-11]].map(function(q,i){
        var v={at:q,kind:"mobil",label:"Mobil",forward:"+x",seat:[1.4,2.2,0]};
        if(i===0)v.spawn=[-100,-22,0];
        return v;})),
    pavilionAt:{jmArrival:[-102.5,-4.5],jmTicket:[-86.5,-4.5],
      jmSteps:[-64.5,-10.5],jmPool:[-44.5,21.5],jmStream:[-14.5,-18.5],
      jmDining:[-6.5,11.5],jmBridge:[35.5,-4.5],jmBase:[61.5,-20.5],
      jmGazebo:[57.5,23.5],jmMushola:[19.5,33.5],jmTubingStart:[-24.5,39.5],
      jmTubingFinish:[35.5,15.5],jmSouvenir:[-86.5,19.5],jmCombo:[-114,-26],
      jmFinish:[-92.5,5.5]},
    extraColliders:function(){return [[-102.5,-4.5,16],[-86.5,-4.5,16],
      [-64.5,-10.5,11.66],[-44.5,21.5,4.13],[-86.5,19.5,16],[-114,-26,16],
      [-92.5,5.5,16]].map(function(q){
      return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2],f:q[2]};});}},
  /* GATE REPORT 2026-12-28 (74/359 applied/partial, headless, phone PENDING): vis 792->1064, tris 113614->188818, spotBuild 17/17, people 7 + near-chibi avatar, parked 6 (bus+elf+4 mobil grouped, sign widths 34/40 bug fixed; elf+mobil spawn-shifted), drive bus 6.9m elf 2.0m mobil 1.0-7.7m, Turun exit 0.000m, blocked spots/nodes none. Gate: PARTIAL, not pass. */
  ponggok:{bounds:[-124,104,-64,62],
    backdrop:{palette:[0x2e5a6b,0x4a7d8a,0x9fc3b4],seed:359},
    vehicles:[{at:[-112,-34],kind:"bus",label:"Bus Simba Trip",forward:"+x",seat:[5.6,2.8,0]},
      {at:[-118,-16],spawn:[-108,-18,0],kind:"bus",label:"Bus / Elf",forward:"+x",seat:[3.8,2.4,0]}]
      .concat([[-102,-30],[-94,-32],[-116,-13],[-104,-11]].map(function(q,i){
        var v={at:q,kind:"mobil",label:"Mobil",forward:"+x",seat:[1.4,2.2,0]};
        if(i===0)v.spawn=[-100,-22,0];return v;})),
    pavilionAt:{upArrival:[-102.5,-4.5],upTicket:[-86.5,-4.5],
      upRental:[-68,-16],upOverview:[-52.5,-4.5],upShallow:[-28.5,29.5],
      upSnorkel:[-0.5,33.5],upMotorbike:[23.5,33.5],upBicycle:[47.5,33.5],
      upDeskTv:[67.5,15.5],upTentSwing:[67.5,-24.5],upWalker:[39.5,-42.5],
      upDiving:[11.5,-42.5],upPhoto:[-14.5,-42.5],upFood:[-52.5,-44.5],
      upRinse:[-78.5,25.5],upCombo:[-114,-26],upFinish:[-92.5,7.5]}},
  /* GATE REPORT 2026-12-28 (75/359 applied/partial, headless, phone PENDING): vis 1385->1746, tris 124114->202596, spotBuild 17/17, people 6 + near-chibi avatar, parked 5 (bus/elf+4 mobil grouped, sign width 44 bug fixed; 1 mobil spawn-shifted), drive bus 1.4m mobil 12.4-54.1m, Turun exit 0.000m, blocked plKidulSouth pre-existing (plPerwara/plLorNorth cleared by spot collider filter). Gate: PARTIAL, not pass. */
  plaosan:{bounds:[-124,118,-68,66],
    backdrop:{palette:[0x4a6b4a,0x7d9a6b,0xa8c3a4],seed:367},
    tagAnyway:{plInterior:1},
    vehicles:[{at:[-112,-8],kind:"bus",label:"Bus / Elf",forward:"+x",seat:[4.2,2.6,0]}]
      .concat([[-114,-30],[-104,-32],[-96,-28],[-118,-16]].map(function(q,i){
        var v={at:q,kind:"mobil",label:"Mobil",forward:"+x",seat:[1.4,2.2,0]};
        if(i===1)v.spawn=[-100,-38,0];return v;})),
    pavilionAt:{plArrival:[-102.5,-4.5],plTicket:[-92,-12],
      plKidulGate:[-54.5,29.5],plKidulWest:[-32.5,29.5],
      plKidulSouth:[-4.5,47.5],plKidulEast:[57.5,29.5],
      plKidulMandapa:[18,24],plSeparation:[-24.5,3.5],plLorSouth:[-10.5,-12.5],
      plTwinSouth:[5.5,-20.5],plTwinNorth:[5.5,-46.5],plInterior:[25.5,-33.5],
      plPerwara:[67.5,-33.5],plLorNorth:[15.5,-62.5],plLorWest:[-32.5,-33.5],
      plOutside:[93.5,9.5],plFinish:[-92,26]}},
  /* GATE REPORT 2026-12-28 (76/359 applied/partial, headless, phone PENDING): vis 1475->1843, tris 125322->210836, spotBuild 17/17, people 6 + near-chibi avatar, parked 3 (no parked vehicle before: Simba drop-off bus+2 mobil added at south approach, grouped), drive bus 3.4m mobil 28.5-36.4m, Turun exit 0.000m, blocked swEastApit/swMainPorch/swChamber pre-existing. Gate: PARTIAL, not pass. */
  sewu:{bounds:[-124,118,-68,80],
    backdrop:{palette:[0x4a6b4a,0x7d9a6b,0xa8c3a4],seed:373},
    tagAnyway:{swChamber:1},
    vehicles:[{at:[-38,70],kind:"bus",label:"Bus Simba Trip",forward:"+x",seat:[4.8,2.8,0]}]
      .concat([[-18,70],[24,70]].map(function(q){
        return{at:q,kind:"mobil",label:"Mobil",forward:"+x",seat:[1.4,2.2,0]};})),
    pavilionAt:{swArrival:[5.5,63.5],swTicket:[-46.5,57.5],
      swLumbung:[-44,56],swBubrah:[-16,56],swSouthGate:[5.5,39.5],
      swOuterSE:[58,38],swEastGate:[75.5,-4.5],swEastApit:[49.5,5.5],
      swInnerEast:[33.5,-4.5],swMainPorch:[20.5,-4.5],swChamber:[16.5,4.5],
      swNorthGallery:[0,-30],swWestGolden:[-58,-8],swNorthGate:[5.5,-50.5],
      swRestoreNW:[-58,-38],swLookback:[-24.5,53.5],swFinish:[39.5,55.5]}},
  /* GATE REPORT 2026-12-28 (77/359 applied/partial, headless, phone PENDING): vis 1608->1395, tris 111421->186673, spotBuild 16/16, people 6 + near-chibi avatar, parked 11 (bus+5 mobil grouped, sign widths 26/30/20 bug fixed; 4 perahu + speedboat drivable, boat+mobil spawn-shifted), drive bus 17.9m mobil 15.7-37.7m perahu 14.1-31.5m, Turun exit 0.000m, blocked rjPatrum pre-existing. Gate: PARTIAL, not pass. */
  rawajombor:{bounds:[-152,152,-128,92],
    backdrop:{palette:[0x2e5a6b,0x4a7d8a,0x9fc3b4],seed:379},
    /* boat() bow +x, bobbing only; speedboat bow +x */
    vehicles:[{at:[128,54],kind:"bus",label:"Bus Simba Trip",forward:"+x",seat:[4.8,2.8,0]}]
      .concat([[112,58],[120,60],[104,58],[134,42],[126,36]].map(function(q,i){
        var v={at:q,kind:"mobil",label:"Mobil",forward:"+x",seat:[1.4,2.2,0]};
        if(i===2)v.spawn=[112,66,0];return v;}))
      .concat([[62,0],[62,26],[-34,-24],[-58,18]].map(function(q,i){
        var v={at:q,kind:"perahu",label:"Perahu Wisata",forward:"+x",seat:[0,2.2,0]};
        /* boat hull collider sat on rjBoat spot: spawn west on water */
        if(i===0)v.spawn=[46,-8,0];return v;}))
      .concat([{at:[34,20],kind:"perahu",label:"Speedboat",forward:"+x",seat:[0,1.8,0]}]),
    pavilionAt:{rjArrival:[123.5,41.5],rjTicket:[111.5,33.5],
      rjTaman:[105.5,19.5],rjAmphi:[99.5,3.5],rjPlaza:[117.5,-20.5],
      rjDermaga:[93.5,-6.5],rjBoat:[67.5,-4.5],rjKaramba:[13.5,-18.5],
      rjSpeedboat:[39.5,7.5],rjNorthVendors:[-30.5,-72.5],
      rjSidoguroBase:[-56.5,-72.5],rjSidoguroSummit:[-56.5,-104.5],
      rjPatrum:[-102.5,-76.5],rjDam:[-116,16],rjSouthRing:[-18.5,63.5],
      rjFinish:[78,50]},
    extraColliders:function(){return [[-56.5,-104.5,10.38],
      [-102.5,-76.5,6.62]].map(function(q){
      return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2],f:q[2]};});}},
  /* GATE REPORT 2026-12-28 (78/359 applied/partial, headless, phone PENDING): vis 854->1050, tris 67066->152726, spotBuild 16/16, people 6 + near-chibi avatar, parked 4 (bus+3 mobil already grouped), drive bus 11.7m mobil 13.1-24.7m, Turun exit 0.000m, blocked btCommunal/btPrivate pre-existing. Gate: PARTIAL, not pass. */
  baturraden:{bounds:[-78,78,-72,116],
    backdrop:{palette:[0x2e4a34,0x4a7d5a,0x9fc3b4],seed:383},
    /* vehicle() long axis local z, ry 0.4, already grouped+wheels */
    vehicles:[{at:[-24,100],kind:"bus",label:"Bus",forward:"+z",seat:[0,2.8,3.6]}]
      .concat([[24,102],[32,94],[-34,90]].map(function(q){
        return{at:q,kind:"mobil",label:"Mobil",forward:"+z",seat:[0,2.2,1.4]};})),
    pavilionAt:{btArrival:[5.5,91.5],btTicket:[16,88],btDescentTop:[1.5,63.5],
      btLanding:[13.5,43.5],btTerrace:[5.5,21.5],btSpouts:[5.5,3.5],
      btPetilasan:[-22,-6],btMassage:[21.5,9.5],btTsuyuraGate:[35.5,-2.5],
      btCommunal:[48,-4],btPrivate:[35.5,-28.5],btTebing:[-24.5,-18.5],
      btGuaSelirang:[-36.5,-32.5],btSarabadak:[-20.5,-40.5],
      btBranches:[-2.5,-52.5],btFinish:[-8.5,83.5]},
    extraColliders:function(){return [[5.5,91.5,24],[16,88,24],[1.5,63.5,20],
      [13.5,43.5,15],[5.5,21.5,10],[5.5,3.5,8],[-22,-6,8],[21.5,9.5,8],
      [35.5,-2.5,8],[48,-4,7],[35.5,-28.5,7],[-24.5,-18.5,5],
      [-36.5,-32.5,3],[-20.5,-40.5,3],[-8.5,83.5,24]].map(function(q){
      return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2],f:q[2]};});}},
  /* GATE REPORT 2026-12-28 (79/359 applied/partial, headless, phone PENDING): vis 1382->1170, tris 147636->225354, spotBuild 17/17, people 6 + near-chibi avatar, parked 4 (bus+3 mobil already grouped), drive bus 24.9m mobil 39.8-54.1m, Turun exit 0.000m, blocked spots/nodes none. Gate: PARTIAL, not pass. */
  jenggala:{bounds:[-82,82,-106,118],
    backdrop:{palette:[0x2e4a34,0x4a7d5a,0x9fc3b4],seed:389},
    tagAnyway:{jgBridge:1},
    vehicles:[{at:[-26,106],kind:"bus",label:"Bus",forward:"+z",seat:[0,2.8,3.6]}]
      .concat([[26,106],[34,98],[-34,96]].map(function(q){
        return{at:q,kind:"mobil",label:"Mobil",forward:"+z",seat:[0,2.2,1.4]};})),
    pavilionAt:{jgArrival:[5.5,99.5],jgTicket:[16.5,87.5],
      jgStonePath:[-1.5,67.5],jgPlta:[22.5,49.5],jgForest:[-3.5,31.5],
      jgGapura:[5.5,12.5],jgSendang:[-13.5,3.5],jgDamDeck:[24.5,2.5],
      jgLoveDeck:[5.5,-11.5],jgStairs:[18.5,-23.5],jgBridge:[5.5,-37.5],
      jgRiverbank:[-9.5,-47.5],jgPengantin:[-40.5,-70.5],
      jgMertelu:[41.5,-56.5],jgBengang:[59.5,-84.5],jgRambat:[-48.5,-94.5],
      jgFinish:[-8.5,99.5]},
    extraColliders:function(){return [[5.5,99.5,20],[16.5,87.5,20],
      [-1.5,67.5,21],[22.5,49.5,22],[-3.5,31.5,24],[5.5,12.5,26],
      [-13.5,3.5,25],[24.5,2.5,26],[5.5,-11.5,30],[18.5,-23.5,24],
      [-9.5,-47.5,17],[-40.5,-70.5,16],[41.5,-56.5,19],[59.5,-84.5,17],
      [-48.5,-94.5,16],[-8.5,99.5,20]].map(function(q){
      return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2],f:q[2]};});}},
  /* GATE REPORT 2026-12-28 (80/359 applied/partial, headless, phone PENDING): vis 834->1040, tris 76446->159850, spotBuild 17/17, people 6 + near-chibi avatar, parked 4 (bus+3 mobil already grouped), drive bus 41.5m mobil 34-54.1m, Turun exit 0.000m, blocked node wRoof pre-existing. CENTRAL BATCH DONE 80/359, sync/deploy point. Gate: PARTIAL, not pass. */
  menarateratai:{bounds:[-84,84,-84,118],
    backdrop:{palette:[0x5b6b5d,0x7d8f7a,0xa8b8a4],seed:397},
    /* lift/ramp/stair spots: pavilion would land on ground floor below */
    tagAnyway:{mtLift:1,mtFloor2:1,mtStairs4:1,mtSlamet:1,mtStairs5:1},
    vehicles:[{at:[-34,104],kind:"bus",label:"Bus",forward:"+z",seat:[0,2.8,3.6]}]
      .concat([[30,112],[48,104],[-52,112]].map(function(q){
        return{at:q,kind:"mobil",label:"Mobil",forward:"+z",seat:[0,2.2,1.4]};})),
    pavilionAt:{mtArrival:[5.5,99.5],mtEvent:[-24.5,79.5],
      mtStatue:[29.5,61.5],mtGarden:[-22.5,53.5],mtTicket:[5.5,39.5],
      mtLobby:[-12.5,31.5],mtLift:[23.5,25.5],mtFloor2:[23.5,13.5],
      mtGlass:[-8.5,-6.5],mtDeck3:[21.5,-8.5],mtStairs4:[-12.5,-20.5],
      mtMesh:[-10.5,-40.5],mtSlamet:[13.5,-42.5],mtStairs5:[23.5,-48.5],
      mtCafe:[-8.5,-66.5],mtCrown:[19.5,-68.5],mtFinish:[5.5,87.5]},
    extraColliders:function(){return [[-8.5,-6.5,30],[21.5,-8.5,30],
      [-10.5,-40.5,42],[-8.5,-66.5,54],[19.5,-68.5,54]].map(function(q){
      return{x:q[0],z:q[1],hw:1.7,hd:1.7,y:q[2],f:q[2]};});}},
  merapi:{
    /* GATE REPORT 2026-12-27 (8/359, headless scan before->after, phone
       check PENDING Fariz): meshes 1395->1426, tris 150812->186963
       (backdrop+pavilions; phone perf NOT proven), spotBuild 15/19->19/19,
       parked drivable bus+8 jeeps (convoy/auto-path jeep excluded),
       drive proven 10 m/s over 18.1m, Turun total exit jeep moved 0.000m,
       graph nodes blocked only kaliSouth (jeep river route, pre-existing),
       people/avatar async not headless-verified. Gate: PARTIAL, not pass. */
    /* same limits as merapiBlocked; Merapi cone itself is the north backdrop */
    bounds:[-112,128,-98,96],
    backdrop:{palette:[0x3d6b3a,0x6f7d5a,0x9fc3b4],seed:11},
    /* buildJeep front is +X (kap mesin); rotated parked jeeps (Batu/Bunker)
       miss auto-detection, basecamp row is detected as mobil/-x, so every
       parked jeep is listed and overrides detection. The auto-path jeep
       (extras.jeep) and ambient convoy/truck are excluded generically. */
    vehicles:[[-64,86],[-56,86],[-48,86],[-40,86],[-32,86],[68,-2],[18,-50],[14,-43]]
      .map(function(at){return{at:at,kind:"jeep",label:"Jeep Lava Tour",
        forward:"+x",seat:[0.45,1.56,-0.42]};}),
    /* journey/landmark spots with little built mass: visitor pavilion goes
       beside the road / outside the stone circle, never on the jeep route */
    pavilionAt:{mrpVillage:[-14,58.5],mrpSand:[19,21.5],
      mrpStonehenge:[52.5,-19.5],mrpKlangon:[96.5,-32.5]},
    /* Kali Gendol cliff behind Batu Alien had no collider (walk-through) */
    extraColliders:function(){return[{x:80,z:-9,hw:13,hd:2.6}];}
  }
};
function withKit(fn){
  if(window.SimbaTourKit)return fn(window.SimbaTourKit);
  if(window.__simbaKitFailed)return fn(null);
  if(!window.__simbaKitLoading){
    window.__simbaKitLoading=true;window.__simbaKitWaiters=window.__simbaKitWaiters||[];
    var el=document.createElement("script");el.src="assets/tour-kit.js";
    el.onerror=function(){window.__simbaKitFailed=true;
      (window.__simbaKitWaiters||[]).forEach(function(f){try{f(null);}catch(e){}});
      window.__simbaKitWaiters=[];};
    (document.body||document.documentElement).appendChild(el);
  }
  var done=false;function once(k){if(done)return;done=true;fn(k);}
  (window.__simbaKitWaiters=window.__simbaKitWaiters||[]).push(once);
  setTimeout(function(){once(window.SimbaTourKit||null);},60000);
}
function trisOf(o){var n=0;o.traverse(function(m){
  if(m.isMesh&&m.geometry&&!(m.material&&m.material.map)){var g=m.geometry;
    n+=Math.round((g.index?g.index.count:g.attributes.position.count)/3);}});
  return n;}
function bboxOf(o){o.updateWorldMatrix(true,true);
  return new THREE.Box3().setFromObject(o);}
function apply(placeId){
  if(!DONE[placeId])return;
  var cfg=CONFIG[placeId]||{};
  var sc=tour.scene;if(!sc)return;
  if(!tour.extras)tour.extras={};
  var ex=tour.extras;
  if(ex.skillset)return;ex.skillset={place:placeId};
  /* apply() runs inside loadTourPlace, BEFORE enterVirtualTour sets
     tour.spots: tour.spots here is the previous tour's (or Borobudur
     default). Resolve this place's own spots or spotBuild tagging and
     pavilions land on the wrong tour's coordinates. */
  var spots=(cfg.spotsVar&&window[cfg.spotsVar])||
    window[placeId.toUpperCase()+"_SPOTS"]||
    (placeId==="borobudur"?window.TOUR_SPOTS:null)||tour.spots||[];
  var bounds=cfg.bounds;
  if(!bounds){
    var xs=[tour.pos.x],zs=[tour.pos.z];
    spots.forEach(function(sp){xs.push(sp.x);zs.push(sp.z);});
    var gr=window[TOUR_GRAPH_VARS[placeId]];
    if(gr&&gr.nodes)Object.keys(gr.nodes).forEach(function(k){
      xs.push(gr.nodes[k][0]);zs.push(gr.nodes[k][1]);});
    bounds=[Math.min.apply(null,xs)-45,Math.max.apply(null,xs)+45,
            Math.min.apply(null,zs)-45,Math.max.apply(null,zs)+45];
  }

  /* bbox/tris caches: findBest + detection recomputed subtree bboxes
     per candidate (O(n^2)); heavy tours (Silancur 1816 meshes) blocked
     the main thread for minutes headless and would jank phones. */
  var bbCache=new WeakMap(),trisCache=new WeakMap();
  function bboxC(o){var b=bbCache.get(o);if(!b){b=new THREE.Box3().setFromObject(o);bbCache.set(o,b);}return b;}
  sc.updateMatrixWorld(true);
  function trisC(o){var t=trisCache.get(o);if(t==null){t=trisOf(o);trisCache.set(o,t);}return t;}

  /* ---------- parked vehicles: detect + config (R48/R51) ---------- */
  var vehicles=[];
  function isPerson(o){return o.userData&&o.userData.legL;}
  function wheelMeshes(g){
    var out=[],baseY=0;
    try{baseY=bboxC(g).min.y;}catch(e){}
    g.traverse(function(m){
      if(!m.isMesh||!m.geometry||m.geometry.type!=="CylinderGeometry")return;
      var bb=bboxC(m),size=new THREE.Vector3();bb.getSize(size);
      var ctr=new THREE.Vector3();bb.getCenter(ctr);
      if(size.y>0.45&&size.y<1.5&&Math.min(size.x,size.z)<0.55&&ctr.y-baseY<1.1)out.push(m);
    });
    return out;
  }
  var seenVeh=[];
  /* moving/auto-path vehicles are not parked: never make them drivable
     (drive would fight the convoy/auto-path animation) */
  var movingVeh=[];
  if(tour.extras){
    if(tour.extras.jeep)movingVeh.push(tour.extras.jeep);
    if(tour.extras.shuttle)movingVeh.push(tour.extras.shuttle);
    if(tour.extras.jeepMove)movingVeh.push(tour.extras.jeepMove);
    if(tour.extras.bus&&tour.extras.bus.isObject3D)movingVeh.push(tour.extras.bus);
    if(tour.extras.train&&tour.extras.train.isObject3D)movingVeh.push(tour.extras.train);
    /* named moving rides (Ibarbo: London Bus/Donut/Dino trains are groups
       at origin with absolute-positioned children: auto-detect read them
       as parked mobil at 0,0, one stuck at 0 m/s) */
    ["boatMove","boatGroup","minibus","rpJetski","donutTrain","londonBus","dinoTrain","carousel","disko","swinger",
     "crazyRide","parade","ojekMove","bucketGroup","swans","thomas","loopScooter","foxRider"].forEach(function(k){
      var v=tour.extras[k];
      if(v&&v.isObject3D)movingVeh.push(v);});
    (tour.extras.bumperCars||[]).forEach(function(cv){if(cv&&cv.g)movingVeh.push(cv.g);});
    (tour.extras.convoy||[]).forEach(function(cv){if(cv&&cv.g)movingVeh.push(cv.g);});
    (tour.extras.cars||[]).forEach(function(cv){if(cv&&cv.g)movingVeh.push(cv.g);});
    (tour.extras.bikes||[]).forEach(function(cv){if(cv&&cv.g)movingVeh.push(cv.g);});
    (tour.extras.canoes||[]).forEach(function(cv){if(cv&&cv.g)movingVeh.push(cv.g);});
    (tour.extras.boats2||[]).forEach(function(cv){if(cv&&cv.g)movingVeh.push(cv.g);});
    (tour.extras.keretaCars||[]).forEach(function(cv){if(cv&&cv.g)movingVeh.push(cv);else if(cv&&cv.isObject3D)movingVeh.push(cv);});
  }
  sc.traverse(function(o){
    if(o===sc||isPerson(o)||!o.children||o.children.length<4)return;
    for(var mv=0;mv<movingVeh.length;mv++){
      for(var mp=o;mp;mp=mp.parent)if(mp===movingVeh[mv])return;
    }
    if(o.userData&&o.userData.spotBuild)return;
    if(cfg.excludeVehiclesAt){var wp0=new THREE.Vector3();
      o.getWorldPosition(wp0);var excl=false;
      cfg.excludeVehiclesAt.forEach(function(q){
        if(Math.hypot(wp0.x-q[0],wp0.z-q[1])<1.2)excl=true;});
      if(excl)return;}
    var bb;try{bb=bboxC(o);}catch(e){return;}
    if(bb.isEmpty())return;
    var size=new THREE.Vector3();bb.getSize(size);
    var ctr=new THREE.Vector3();bb.getCenter(ctr);
    var L=Math.max(size.x,size.z),W=Math.min(size.x,size.z);
    if(L<3.4||L>13||W<1.3||W>4.4||size.y<1.3||size.y>3.9)return;
    if(bb.min.y<-0.4||bb.min.y>0.8)return;
    if(wheelMeshes(o).length<2)return;
    /* prefer the outermost matching group */
    for(var i=0;i<seenVeh.length;i++){
      var a=seenVeh[i];for(var p=o.parent;p;p=p.parent)if(p===a)return;
    }
    seenVeh.push(o);
    var kind=L>8?"bus":"mobil",label=L>8?"Bus":"Mobil / EV";
    o.traverse(function(m){
      if(m.userData&&m.userData.signFit){
        var t=(m.userData.signFit.lines||[]).join(" ");
        if(/WIRA-WIRI|EV/.test(t)){kind="ev";label="EV Wira-Wiri";}
        if(/SIMBA|PARIWISATA/.test(t)){kind="bus";label="Bus";}
      }
    });
    vehicles.push({g:o,kind:kind,label:label,forward:"-x",
      seat:kind==="ev"?[-0.9,1.27,0]:[-L*0.38,1.38,Math.min(0.55,W*0.22)],
      L:L,W:W});
  });
  (cfg.vehicles||[]).forEach(function(vc){
    var best=null,bd=1e9;
    sc.traverse(function(o){
      if(o===sc||!o.children||!o.children.length)return;
      var w=new THREE.Vector3();o.getWorldPosition(w);
      var d=Math.hypot(w.x-vc.at[0],w.z-vc.at[1]);
      if(d<bd&&Math.abs(w.x-vc.at[0])<0.6&&Math.abs(w.z-vc.at[1])<0.6){bd=d;best=o;}
    });
    var existing=null;
    vehicles.forEach(function(v){if(v.g===best)existing=v;});
    if(best){
      if(vc.spawn){best.position.set(vc.spawn[0],best.position.y,vc.spawn[1]);
        if(vc.spawn[2]!=null)best.rotation.y=vc.spawn[2];
        best.updateWorldMatrix(true,true);}
      /* L/W in local space: a rotated parked vehicle's world bbox inflates
         W toward L (jeep at ry .9 measured 4.4x4.0, real 4.4x2.0) and the
         square footprint then blocks driving everywhere */
      var saveRy=best.rotation.y;best.rotation.y=0;
      var bb=bboxOf(best),size=new THREE.Vector3();bb.getSize(size);
      best.rotation.y=saveRy;best.updateWorldMatrix(true,true);
      var Lloc=Math.max(size.x,size.z),Wloc=Math.min(size.x,size.z);
      if(existing){
        /* config wins over auto-detection (kind/label/forward/seat) */
        existing.kind=vc.kind;existing.label=vc.label;
        existing.forward=vc.forward||existing.forward;
        if(vc.seat)existing.seat=vc.seat;
        existing.horse=!!vc.horse;
        existing.L=Lloc;existing.W=Wloc;
      }else{
        vehicles.push({g:best,kind:vc.kind,label:vc.label,forward:vc.forward||"+x",
          seat:vc.seat||[0,1.1,0],horse:!!vc.horse,L:Lloc,W:Wloc});
      }
    }
  });


  /* ---------- R52: tag the real built thing at every spot ---------- */
  var spotGroups=[];
  var densBuckets={};
  sc.traverse(function(m){
    if(!m.isMesh||m.isInstancedMesh||m.isSkinnedMesh)return;
    if(m.material&&(m.material.map||m.material.colorWrite===false))return;
    for(var pa3=m;pa3;pa3=pa3.parent){
      var u3=pa3.userData||{};
      if(u3.legL||u3.kitPerson||u3.backdropLayer)return;
    }
    var bb3;try{bb3=bboxC(m);}catch(e){return;}
    if(bb3.isEmpty())return;
    var sz3=new THREE.Vector3();bb3.getSize(sz3);
    if(sz3.x>90&&sz3.z>60)return;
    var g3=m.geometry,P3=g3.attributes.position;if(!P3)return;
    var I3=g3.index,n3=I3?I3.count:P3.count,v3=new THREE.Vector3();
    m.updateMatrixWorld(true);
    for(var i3=0;i3<n3;i3+=3){
      var cx3=0,cy3=0,cz3=0;
      for(var k3=0;k3<3;k3++){
        v3.fromBufferAttribute(P3,I3?I3.getX(i3+k3):i3+k3)
          .applyMatrix4(m.matrixWorld);
        cx3+=v3.x/3;cy3+=v3.y/3;cz3+=v3.z/3;
      }
      if(cy3>26)continue;
      var key3=Math.floor(cx3/7)+","+Math.floor(cz3/7);
      (densBuckets[key3]=densBuckets[key3]||[]).push([cx3,cy3,cz3]);
    }
  });
  function spotDensity(sp){
    var n=0,gy=tourGround(sp.x,sp.z);
    for(var ix=Math.floor((sp.x-7)/7);ix<=Math.floor((sp.x+7)/7);ix++)
    for(var iz=Math.floor((sp.z-7)/7);iz<=Math.floor((sp.z+7)/7);iz++){
      var list=densBuckets[ix+","+iz]||[];
      for(var i=0;i<list.length;i++){
        var q=list[i];
        if(Math.hypot(q[0]-sp.x,q[2]-sp.z)<=7&&q[1]>gy+0.32)n++;
      }
    }
    return n;
  }
  spots.forEach(function(sp){
    function findBest(minTris,allowVehicles,allowHigh){
      var best=null,bestScore=1e18;
      sc.traverse(function(o){
        if(o===sc||o===tour.player||o===tour.beacon)return;
        if(o.userData&&o.userData.spotBuild)return;
        if(!allowVehicles)for(var vi2=0;vi2<vehicles.length;vi2++){
          var vg=vehicles[vi2].g;
          for(var pa=o;pa;pa=pa.parent)if(pa===vg)return;
        }
        for(var mv2=0;mv2<movingVeh.length;mv2++){
          for(var pa3=o;pa3;pa3=pa3.parent)if(pa3===movingVeh[mv2])return;
        }
        for(var pa2=o;pa2;pa2=pa2.parent)
          if(pa2.userData&&(pa2.userData.legL||pa2.userData.kitPerson))return;
        if(!o.children||!o.children.length)return;
        var bb;try{bb=bboxC(o);}catch(e){return;}
        if(bb.isEmpty())return;
        /* floating scenery (clouds y~80) is not the built thing at a spot */
        if(!allowHigh&&bb.min.y>tourGround(sp.x,sp.z)+14)return;
        var size=new THREE.Vector3();bb.getSize(size);
        var ctr=new THREE.Vector3();bb.getCenter(ctr);
        var axes=[size.x,size.y,size.z].filter(function(v){return v>=1.2;}).length;
        if(axes<2)return;
        var dist=Math.hypot(ctr.x-sp.x,ctr.z-sp.z);
        if(dist>9)return;
        var tr=trisC(o);if(tr<minTris)return;
        var score=dist*10+Math.max(size.x,size.z);
        if(score<bestScore){bestScore=score;best=o;}
      });
      return best;
    }
    var density=spotDensity(sp);
    /* fallback: low-tri built thing (museum walls) or the vehicle itself
       (bus-arrival spot) still counts as the real built thing */
    /* cfg.pavilionForce: spot where the nearest taggable group is
       vegetation/a subgroup (scrub, lobster in tank), not the real
       built thing: build the pavilion beside it instead */
    var best=(cfg.pavilionForce&&cfg.pavilionForce[sp.id])?null:
      (findBest(120,false)||(density>=300?findBest(40,true):null));
    /* cfg.tagAnyway: multi-floor spot (deck L5/L6) where a pavilion
       would land on the ground floor under the deck: tag the real
       deck group instead of building a pavilion */
    if(!best&&cfg.tagAnyway&&cfg.tagAnyway[sp.id])best=findBest(40,true,true);
    if(best&&(density>=300||(cfg.tagAnyway&&cfg.tagAnyway[sp.id]))){
      best.userData.spotBuild=sp.id;spotGroups.push(best);}
    else{
      /* nothing built there: build a recognisable visitor structure
         (shade pavilion + bench + sign with the spot name), tagged. */
      var pavAt=(cfg.pavilionAt&&cfg.pavilionAt[sp.id])||[sp.x,sp.z];
      /* sp.y is beacon height (ground+~3.2), never pavilion ground:
         using it floated summit pavilions 3.2 m in the air (Breksi) */
      var gy2=tourGround(pavAt[0],pavAt[1]);
      var g=new THREE.Group();g.position.set(pavAt[0],gy2,pavAt[1]);
      g.userData.spotBuild=sp.id;
      var roof=tCone(g,2.6,1.1,0xa8552e,0,3.1,0,4);roof.rotation.y=Math.PI/4;
      [[-1.4,-1.4],[1.4,-1.4],[-1.4,1.4],[1.4,1.4]].forEach(function(q){
        tCyl(g,0.09,0.11,2.6,0x6b4a2c,q[0],1.3,q[1],7);});
      tBox(g,2.2,0.14,0.6,0x8a5a34,0,0.55,0.9);
      tBox(g,2.2,0.5,0.12,0x8a5a34,0,0.95,1.18);
      tBox(g,0.14,0.55,0.55,0x6b4a2c,-0.95,0.28,0.9);
      tBox(g,0.14,0.55,0.55,0x6b4a2c,0.95,0.28,0.9);
      placeSign(g,[sp.title.toUpperCase().slice(0,34)],3.4,0.62,0,2.35,-1.45,Math.PI,
        "#063b4d","#ffffff","#ffc531");
      /* planters + low fence + stone base: recognisable, dense detail */
      tBox(g,4.4,0.32,4.4,0xd9c9a8,0,0.16,0);
      [[-1.9,-1.9],[1.9,-1.9],[-1.9,1.9],[1.9,1.9]].forEach(function(q){
        tCyl(g,0.42,0.5,0.62,0xa8552e,q[0],0.62,q[1],10);
        var bush=tSph(g,0.52,0x2da35e,q[0],1.25,q[1]);bush.scale.y=0.8;
        tSph(g,0.3,0x35b567,q[0]+0.3,1.5,q[1]-0.2);
      });
      for(var fi=0;fi<8;fi++){
        var fa=fi/8*Math.PI*2;
        tCyl(g,0.05,0.05,0.85,0x6b4a2c,Math.cos(fa)*2.35,0.75,Math.sin(fa)*2.35,6);
      }
      var rail=tAdd(g,new THREE.TorusGeometry(2.35,0.045,6,28),
        tMat(0x8a5a34),0,1.15,0);
      rail.rotation.x=Math.PI/2;rail.castShadow=false;
      sc.add(g);spotGroups.push(g);
      if(gy2<3)tour.colliders.push({x:pavAt[0],z:pavAt[1],hw:1.7,hd:1.7,y:gy2,f:gy2});
    }
  });

  /* ---------- extra colliders (per-tour, visible solids) ---------- */
  if(cfg.extraColliders){
    cfg.extraColliders().forEach(function(c){
      /* skip pavilion collider when the spot tagged its real built
         thing instead (no pavilion there = invisible wall) */
      if(cfg.pavilionAt){
        var skip=false;
        spots.forEach(function(sp,i){
          var pa=cfg.pavilionAt[sp.id];
          if(pa&&Math.abs(c.x-pa[0])<0.01&&Math.abs(c.z-pa[1])<0.01){
            var g=spotGroups[i],gp=new THREE.Vector3();
            if(g)g.getWorldPosition(gp);
            if(!g||Math.hypot(gp.x-pa[0],gp.z-pa[1])>0.6)skip=true;
          }});
        if(skip)return;
      }
      tour.colliders.push(c);});
  }

  /* ---------- R50: layered backdrop depth (>=3 layers/bands) ---------- */
  var backdropGroups=[];
  (function(){
    var pal=(cfg.backdrop&&cfg.backdrop.palette)||[0x4a7d5a,0x6b9a7d,0x9fc3b4];
    var seed=(cfg.backdrop&&cfg.backdrop.seed)||3;
    function rnd(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646;}
    var cx=(bounds[0]+bounds[1])/2,cz=(bounds[2]+bounds[3])/2;
    var R=Math.max(bounds[1]-bounds[0],bounds[3]-bounds[2])/2;
    for(var layer=1;layer<=3;layer++){
      var g=new THREE.Group();g.userData.backdropLayer=layer;
      var dist=R+95+layer*75,hBase=18+layer*15;
      var n=26;
      for(var i=0;i<n;i++){
        var a=i/n*Math.PI*2+rnd()*0.12;
        /* coastal tour: south is open sea, no backdrop cones in it */
        if(cfg.backdrop&&cfg.backdrop.openSouth&&Math.sin(a)>0.30)continue;
        /* hilltop tour: west is open city plain, no cones in it */
        if(cfg.backdrop&&cfg.backdrop.openWest&&Math.cos(a)<-0.30)continue;
        if(cfg.backdrop&&cfg.backdrop.openNorth&&Math.sin(a)<-0.30)continue;
        var h=hBase*(0.65+rnd()*0.7),r=26+rnd()*22;
        var cone=new THREE.Mesh(new THREE.ConeGeometry(r,h,7),
          new THREE.MeshStandardMaterial({color:pal[layer-1],roughness:1,flatShading:true}));
        cone.position.set(cx+Math.cos(a)*dist,h/2-3,cz+Math.sin(a)*dist);
        cone.rotation.y=rnd()*3;cone.castShadow=false;cone.receiveShadow=false;
        cone.userData.backdropLayer=layer;cone.userData.__sys=1;g.add(cone);
        if(layer===1){ /* near layer speckle: tree cones */
          for(var s=0;s<5;s++){
            var t=new THREE.Mesh(new THREE.ConeGeometry(2.2,6,6),
              new THREE.MeshStandardMaterial({color:0x2e6b3e,roughness:1,flatShading:true}));
            var ta=a+(rnd()-0.5)*0.16,td=dist-r*0.55;
            t.position.set(cx+Math.cos(ta)*td,h*0.32,cz+Math.sin(ta)*td);
            t.castShadow=false;t.userData.backdropLayer=1;t.userData.__sys=1;g.add(t);
          }
        }
      }
      sc.add(g);backdropGroups.push(g);
    }
  })();

  withKit(function(K){
    if(!K){ex.kitDone=true;return;}
    if(tour.scene!==sc&&!(tourCache[placeId]&&tourCache[placeId].scene===sc))return;

    /* ---------- zoned static merge: draw calls down (R15) ---------- */
    var keep=new Set();
    function keepTree(o){if(o)keep.add(o);}
    keepTree(tour.player);keepTree(tour.beacon);
    (tour.clouds||[]).forEach(keepTree);
    (tour.ambient||[]).forEach(function(a){keepTree(a.g);});
    vehicles.forEach(function(v){keepTree(v.g);});
    spotGroups.forEach(keepTree);
    backdropGroups.forEach(keepTree);
    if(tour.ev)keepTree(tour.ev);
    (function collect(o){
      if(!o||typeof o!=="object")return;
      if(o.isObject3D){keep.add(o);return;}
      if(Array.isArray(o)){o.forEach(collect);return;}
      Object.keys(o).forEach(function(k){
        if(k==="skillset")return;collect(o[k]);});
    })(ex);
    function inKeep(o){for(var a=o;a;a=a.parent)if(keep.has(a))return true;return false;}
    try{
      /* merge each group into itself (bbox locality kept for scanner +
         frustum culling); only loose scene meshes are zoned together */
      var zones={},merged=[];
      sc.children.slice().forEach(function(c){
        if(inKeep(c)||c.isLight)return;
        if(c.isGroup){
          merged.push(K.mergeStatic(c,{skip:function(o){return inKeep(o);}}),
                      K.mergeBasic(c,tour.floodlights));
        }else if(c.isMesh){
          var zx=Math.floor((c.position?c.position.x:0)/14),
              zz=Math.floor((c.position?c.position.z:0)/14);
          var key=zx+","+zz;(zones[key]=zones[key]||[]).push(c);
        }
      });
      Object.keys(zones).forEach(function(key){
        var zg=new THREE.Group();sc.add(zg);
        zones[key].forEach(function(c){zg.add(c);});
        merged.push(K.mergeStatic(zg,{skip:function(o){return inKeep(o);}}),
                    K.mergeBasic(zg,tour.floodlights));
      });
      ex.merged=merged;
    }catch(e){console.error("skillset merge",e);}

    /* ---------- R23 sparkle path ---------- */
    try{
      var graph=window[TOUR_GRAPH_VARS[placeId]]||null;
      var edges=[];
      if(graph&&graph.nodes){
        graphEdges(graph).forEach(function(e){
          var A=graph.nodes[e[0]],B=graph.nodes[e[1]];
          if(A&&B)edges.push([[A[0],A[1]],[B[0],B[1]]]);
        });
      }
      if(edges.length)ex.route=K.softenRoute(sc,edges);
      sc.traverse(function(o){
        if(o.isInstancedMesh&&o.material&&o.material.isMeshBasicMaterial){
          var t=o.geometry.type,h=o.material.color.getHex();
          if((t==="CylinderGeometry"&&h===0xffc531)||
             (t==="ConeGeometry"&&h===0xff5a3c))o.visible=false;
        }});
    }catch(e){console.error("skillset sparkles",e);}

    /* ---------- people: Project100 + Fariz chibi (R17-R20) ---------- */
    var people=[],me=null,KT=null;
    function alive(){return tour.scene===sc||
      (tourCache[placeId]&&tourCache[placeId].scene===sc);}
    function wearPlayer(P){
      if(!alive())return;
      if(me&&me.root.parent)me.root.parent.remove(me.root);
      me=P;
      tour.player.children.slice().forEach(function(c){
        if((c.isGroup||c.isMesh)&&!c.userData.kitPerson)c.visible=false;});
      tour.player.add(me.root);
      (me.meshes||[me.mesh]).forEach(function(m){if(m)m.castShadow=true;});
      ex.me=me;
      if(ex.seat&&ex.seat.get)seatPlayer(ex.seat,true);
    }
    function startPeople(F){
      if(!alive())return;
      /* ambient walkers/sitters */
      (tour.ambient||[]).forEach(function(a){
        if(!a.g||a.g.userData.kitChibi)return;
        a.g.children.forEach(function(c){c.visible=false;});
        var pose=a.type==="sit"?"sit":(a.type==="pose"||a.type==="selfie")?"wave":"stand";
        var P=KT?K.p100Person({place:placeId,pose:pose,still:pose==="sit"})
                :K.person(F,{pose:pose,still:pose==="sit"});
        P.mesh.castShadow=false;a.g.add(P.root);
        if(pose==="sit"&&K.seatFit){
          try{
            var gy3=tourGround(a.x,a.z);
            a.g.position.y=gy3;
            P.root.position.y=0.52-P.hipY+0.04;
            P.setPose("sit");a.g.updateWorldMatrix(true,true);
            P.fit=K.seatFit(P,gy3+0.54,
              K.localTris([sc],new THREE.Vector3(a.x,gy3+0.54,a.z),2.5),a.g);
          }catch(e){}
        }
        a.g.userData.kitChibi=P;a.P=P;
        if(pose==="sit"){P.spec={seat:true,pose:"sit",parent:a.g,x:a.x,z:a.z};}
        people.push(P);
      });
      /* static NPCs (basic-shape groups with legL) */
      var npcs=[];
      sc.traverse(function(o){
        if(o.userData&&o.userData.legL&&o!==tour.player&&
           !(o.parent&&o.parent.userData&&o.parent.userData.legL)&&
           !o.userData.kitChibi)npcs.push(o);
      });
      npcs.forEach(function(o){
        var hasKit=false;
        o.children.forEach(function(c){if(c.userData&&c.userData.kitPerson)hasKit=true;});
        if(hasKit)return;
        o.children.forEach(function(c){c.visible=false;});
        var P=KT?K.p100Person({place:placeId,pose:"stand",still:true})
                :K.person(F,{pose:"stand",still:true});
        P.mesh.castShadow=false;o.add(P.root);o.userData.kitChibi=P;
        people.push(P);
      });
      ex.people=people;
      wearPlayer(KT?K.p100Person({place:placeId+"-player",
        pick:{cfg:KT.fixConfig(KT.DEFAULT_CONFIG),key:"player",id:"player"}})
        :K.person(F,{}));
      K.withNearAvatar(function(pack){
        if(!pack||!alive())return;
        try{
          var A=K.nearAvatar(pack,{});
          A.root.userData.playerAvatar="near-chibi";
          wearPlayer(A);ex.avatar="near-chibi";
        }catch(e){console.error("avatar",e);}
      });
    }
    K.withP100(function(kt){
      if(!alive())return;
      if(kt&&K.p100Init){
        try{K.p100Init(kt);K.p100Reset(placeId);KT=kt;}
        catch(e){console.error("p100",e);KT=null;}
      }
      if(KT)startPeople(null);else K.withTraveller(startPeople);
    });

    /* ---------- interactions + drive (R22/R48/R51/R51b/R53) ---------- */
    var IA=new K.Interact({place:placeId});
    ex.interact=IA;
    var rideCam=K.RideCam?new K.RideCam():null;
    var DRIVE={bus:{max:9,acc:3.2,turn:0.55,cam:17},
      mobil:{max:11,acc:5,turn:1.0,cam:12},ev:{max:8,acc:4.5,turn:1.1,cam:11},
      motor:{max:12,acc:6,turn:1.5,cam:10},
      andong:{max:4.5,acc:1.7,turn:0.7,cam:13,horse:true},
      kuda:{max:6,acc:2.6,turn:1.1,cam:10,horse:true},
      atv:{max:9,acc:5,turn:1.3,cam:10},jeep:{max:10,acc:4.5,turn:1.0,cam:12},
      perahu:{max:7,acc:2.3,turn:0.6,cam:15,boat:true}};
    var driveInput=window.__skDriveInput||
      (window.__skDriveInput={x:0,y:0,keys:{},test:null});
    if(!window.__skDriveBound){
      window.__skDriveBound=1;
      addEventListener("keydown",function(e){driveInput.keys[e.key.toLowerCase()]=1;});
      addEventListener("keyup",function(e){driveInput.keys[e.key.toLowerCase()]=0;});
      var joyEl=document.getElementById("joy");
      if(joyEl){
        var joyId=null;
        function joyVec(e){
          var r=joyEl.getBoundingClientRect();
          var dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);
          var max=r.width/2-8,m=Math.hypot(dx,dy);
          if(m>max){dx*=max/m;dy*=max/m;}
          driveInput.x=dx/max;driveInput.y=-dy/max;
        }
        joyEl.addEventListener("pointerdown",function(e){joyId=e.pointerId;joyVec(e);});
        joyEl.addEventListener("pointermove",function(e){
          if(e.pointerId===joyId)joyVec(e);});
        function joyEnd(e){if(e.pointerId!==joyId)return;joyId=null;
          driveInput.x=0;driveInput.y=0;}
        joyEl.addEventListener("pointerup",joyEnd);
        joyEl.addEventListener("pointercancel",joyEnd);
      }
    }
    var chip=document.getElementById("skDriveChip");
    if(!chip){
      chip=document.createElement("div");chip.id="skDriveChip";
      chip.style.cssText="position:fixed;right:14px;bottom:calc(218px + "+
        "max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px)));"+
        "z-index:85;display:none;background:rgba(6,59,77,.92);color:#fff;"+
        "border-radius:16px;padding:10px 14px;font:800 13px 'Plus Jakarta Sans',"+
        "sans-serif;text-align:center;box-shadow:0 10px 26px rgba(6,59,77,.35);"+
        "pointer-events:none;max-width:62vw";
      document.body.appendChild(chip);
    }
    function fwdOf(v){
      var ry=v.g.rotation.y;
      if(v.forward==="-x")return[-Math.cos(ry),Math.sin(ry)];
      if(v.forward==="+x")return[Math.cos(ry),-Math.sin(ry)];
      if(v.forward==="-z")return[-Math.sin(ry),-Math.cos(ry)];
      return[Math.sin(ry),Math.cos(ry)];
    }
    function seatWorld(v){
      v.g.updateWorldMatrix(true,true);
      var p=new THREE.Vector3(v.seat[0],v.seat[1],v.seat[2]);
      return v.g.localToWorld(p);
    }
    function seatPlayer(seat,refit){
      var g0=seat.get();
      var slide=me&&me.fit&&me.fit.slide||0;
      tour.pos.x=g0[0]+Math.sin(g0[3])*slide;
      tour.pos.z=g0[2]+Math.cos(g0[3])*slide;
      tour.groundY=g0[1]+(seat.lift!=null?seat.lift:-0.45);
      tour.player.position.set(tour.pos.x,tour.groundY,tour.pos.z);
      tour.player.rotation.y=g0[3];tour.player.updateMatrixWorld(true);
      if(me&&K.seatFit&&(refit||!seat.fitted)){
        try{
          me.fit=K.seatFit(me,g0[1],
            K.localTris(seat.vehicle?[seat.vehicle]:[sc],
              new THREE.Vector3(g0[0],g0[1],g0[2]),2.5),
            tour.player);
          seat.lift=tour.player.position.y-g0[1];
          seat.fitted=true;
          var sl2=me.fit&&me.fit.slide||0;
          tour.pos.x=g0[0]+Math.sin(g0[3])*sl2;
          tour.pos.z=g0[2]+Math.cos(g0[3])*sl2;
          tour.groundY=tour.player.position.y;
        }catch(e){}
      }
      if(me)(me.meshes||[me.mesh]).forEach(function(m){
        if(m&&m.skeleton)m.skeleton.update();});
    }
    var micro={wheels:[],legs:[],steers:[],props:[]};
    ex.micro=micro;
    var parkedReg=[];
    vehicles.forEach(function(v,vi){
      /* reparent to scene so it can drive anywhere */
      sc.attach(v.g);
      v.g.userData.vehicle=1;v.g.userData.forward=v.forward;
      v.ry=v.g.rotation.y;v.speed=0;v.steer=0;v.driving=false;
      /* dynamic collider following the vehicle (rotated footprint:
         a PI/2-parked bus occupies hw=W/2, hd=L/2, not hw=L/2) */
      var wp=new THREE.Vector3();v.g.getWorldPosition(wp);
      var ca0=Math.abs(Math.cos(v.g.rotation.y)),
          sa0=Math.abs(Math.sin(v.g.rotation.y));
      var alongX0=(v.forward==="+x"||v.forward==="-x");
      var hl0=alongX0?v.L/2:v.W/2,hd0=alongX0?v.W/2:v.L/2;
      v.col={x:wp.x,z:wp.z,hw:hl0*ca0+hd0*sa0,hd:hl0*sa0+hd0*ca0,y:wp.y,f:wp.y};
      /* drop the builder's static collider for this vehicle: the dynamic
         one follows it now (otherwise it blocks its own footprint and
         stays behind as a ghost after driving away). Rotated vehicles
         have the long half on hd, so check both axes. */
      tour.colliders=tour.colliders.filter(function(c){
        /* spawn-shifted vehicle: static collider sits at builder pos,
           up to ~9 m away, still size-matched (Sam Poo Kong bus) */
        return !(Math.abs(c.x-wp.x)<9&&Math.abs(c.z-wp.z)<9&&
          ((c.hw>v.L*0.32&&c.hd>0.7&&c.hw<v.L*0.75)||
           (c.hd>v.L*0.32&&c.hw>0.7&&c.hd<v.L*0.75)));
      });
      tour.colliders.push(v.col);
      /* wheels -> pivots that roll v/r (R53) */
      v.wheels=[];
      (v.kind==="kuda"?[]:wheelMeshes(v.g)).forEach(function(wm){
        var bb=bboxOf(wm),size=new THREE.Vector3();bb.getSize(size);
        var r=Math.max(size.x,size.y,size.z)/2;
        var pivot=new THREE.Group();
        wm.parent.add(pivot);
        pivot.position.copy(wm.position);
        pivot.attach(wm);
        /* hub at same centre rolls with it */
        var hubs=[];
        v.g.traverse(function(m){
          if(m!==wm&&m.isMesh&&m.geometry&&
             m.geometry.type==="CylinderGeometry"&&
             m.position.distanceTo(pivot.position)<0.05&&m.parent===pivot.parent)
            hubs.push(m);
        });
        hubs.forEach(function(m){pivot.attach(m);});
        var front=(v.forward==="-x"&&pivot.position.x<-v.L*0.15)||
                  (v.forward==="+x"&&pivot.position.x>v.L*0.15);
        var rec={g:pivot,r:r,veh:v.g,front:front,spare:false};
        v.wheels.push(rec);micro.wheels.push(rec);
      });
      /* horse legs: 4-beat gait pivots (R53) */
      v.legs=[];
      if(v.horse){
        var legs=[];
        v.g.traverse(function(m){
          if(m.isMesh&&m.geometry&&m.geometry.type==="CylinderGeometry"){
            var bb=bboxOf(m),size=new THREE.Vector3();bb.getSize(size);
            var ctr=new THREE.Vector3();bb.getCenter(ctr);
            if(size.y>0.7&&size.y<1.6&&Math.max(size.x,size.z)<0.4&&ctr.y<1.2)
              legs.push(m);
          }
        });
        legs.slice(0,4).forEach(function(lm,i){
          var pivot=new THREE.Group();
          lm.parent.add(pivot);
          pivot.position.set(lm.position.x,lm.position.y+0.55,lm.position.z);
          pivot.attach(lm);
          var rec={g:pivot,phase:[0,0.5,0.25,0.75][i%4],veh:v.g};
          v.legs.push(rec);micro.legs.push(rec);
        });
      }
      /* real driver seat + footrest so seatFit rests body/feet (R38/R39) */
      (function(){
        var alongX=(v.forward==="+x"||v.forward==="-x");
        var fsign=(v.forward[0]==="-")?-1:1;
        var sx=v.seat[0],sy=v.seat[1],sz=v.seat[2];
        var bench=alongX?tBox(v.g,0.58,0.18,1.15,0x334155,sx,sy-0.09,sz)
                        :tBox(v.g,1.15,0.18,0.58,0x334155,sx,sy-0.09,sz);
        bench.castShadow=false;
        var bx=alongX?sx-fsign*0.34:sx,bz=alongX?sz:sz-fsign*0.34;
        var back=alongX?tBox(v.g,0.14,0.85,1.15,0x475569,bx,sy+0.32,sz)
                       :tBox(v.g,1.15,0.85,0.14,0x475569,sx,sy+0.32,bz);
        back.castShadow=false;
        var fx=alongX?sx+fsign*0.55:sx,fz=alongX?sz:sz+fsign*0.55;
        var foot=alongX?tBox(v.g,0.5,0.1,1.0,0x64748b,fx,Math.max(0.18,sy-0.62),sz)
                       :tBox(v.g,1.0,0.1,0.5,0x64748b,sx,Math.max(0.18,sy-0.62),fz);
        foot.castShadow=false;
        /* glass transparent so rider is visible (R41) */
        v.g.traverse(function(m){
          if(m.isMesh&&m.material&&m.material.color){
            var c=m.material.color.getHex();
            if(c===0x1d3a4a||c===0x9fd8ef||c===0x274b5c){
              m.material=m.material.clone();
              m.material.transparent=true;m.material.opacity=0.42;
            }
          }});
      })();
      parkedReg.push({kind:v.kind,label:"Kendarai "+v.label+"?"});
      IA.add({
        label:"Kendarai "+v.label+"?",
        parkedKind:v.kind,driveKind:v.kind,
        r:Math.max(3.2,v.L*0.62),
        pos:function(){var p=new THREE.Vector3();
          v.g.getWorldPosition(p);return[p.x,p.z];},
        act:function(){startDrive(v);}
      });
    });
    ex.parkedVehicles=parkedReg;
    ex.driveInfo={steerJoystick:true,collision:true,
      getOffFreeGround:true,anywhere:true};
    ex.autoPathInfo={dynamic:true,replanOnStuck:true,unreachableStops:true};
    ex.autoPathReplans=0;

    var driveState=null;
    function syncCol(v){
      var p=new THREE.Vector3();v.g.getWorldPosition(p);
      var ca=Math.abs(Math.cos(v.g.rotation.y)),
          sa=Math.abs(Math.sin(v.g.rotation.y));
      var alongX=(v.forward==="+x"||v.forward==="-x");
      var hl=alongX?v.L/2:v.W/2,hd=alongX?v.W/2:v.L/2;
      v.col.x=p.x;v.col.z=p.z;
      v.col.hw=hl*ca+hd*sa;v.col.hd=hl*sa+hd*ca;
      v.col.y=tourGround(p.x,p.z);v.col.f=v.col.y;
      tour._colGridLen=-1;
    }
    function footprintBlocked(v,nx,nz,nry){
      var saveRy=v.g.rotation.y;
      var f=(function(){var ry=nry;
        if(v.forward==="-x")return[-Math.cos(ry),Math.sin(ry)];
        if(v.forward==="+x")return[Math.cos(ry),-Math.sin(ry)];
        if(v.forward==="-z")return[-Math.sin(ry),-Math.cos(ry)];
        return[Math.sin(ry),Math.cos(ry)];})();
      var side=[f[1],-f[0]];
      var curH=tourGround(nx,nz);
      for(var a=-1;a<=1;a++)for(var b=-1;b<=1;b++){
        var px=nx+f[0]*a*(v.L/2-0.3)+side[0]*b*(v.W/2-0.2);
        var pz=nz+f[1]*a*(v.L/2-0.3)+side[1]*b*(v.W/2-0.2);
        if(px<bounds[0]||px>bounds[1]||pz<bounds[2]||pz>bounds[3])return true;
        if(cfg.driveOpen&&cfg.driveOpen(px,pz)){
          /* road strip closed to walking but open to driving
             (Kalasan Jl. Solo buses) */
          for(var ci2=0;ci2<tour.colliders.length;ci2++){
            var cc2=tour.colliders[ci2];if(cc2===v.col)continue;
            if(Math.abs(px-cc2.x)<cc2.hw+0.3&&Math.abs(pz-cc2.z)<cc2.hd+0.3)
              return true;}
          continue;
        }
        if(v.kind==="perahu"){
          /* water is the road: tourBlocked marks it solid for walking,
             so a boat only respects bounds + solid colliders */
          for(var ci=0;ci<tour.colliders.length;ci++){
            var cc=tour.colliders[ci];if(cc===v.col)continue;
            if(Math.abs(px-cc.x)<cc.hw+0.3&&Math.abs(pz-cc.z)<cc.hd+0.3)
              return true;}
          continue;
        }
        /* ignore own collider */
        var own=v.col,ox=own.x,oz=own.z;own.x=1e9;own.z=1e9;
        var hit=tourBlocked(px,pz,curH);
        own.x=ox;own.z=oz;
        if(hit)return true;
      }
      return false;
    }
    function freeExit(v){
      var p=new THREE.Vector3();v.g.getWorldPosition(p);
      var f=fwdOf(v),side=[f[1],-f[0]];
      var cands=[];
      [1,-1].forEach(function(s){
        cands.push([p.x+side[0]*s*(v.W/2+1.6),p.z+side[1]*s*(v.W/2+1.6)]);
        cands.push([p.x+side[0]*s*(v.W/2+2.6),p.z+side[1]*s*(v.W/2+2.6)]);
      });
      cands.push([p.x-f[0]*(v.L/2+1.8),p.z-f[1]*(v.L/2+1.8)]);
      cands.push([p.x+f[0]*(v.L/2+1.8),p.z+f[1]*(v.L/2+1.8)]);
      for(var i=0;i<cands.length;i++){
        var c=cands[i];
        if(c[0]<bounds[0]||c[0]>bounds[1]||c[1]<bounds[2]||c[1]>bounds[3])continue;
        if(!tourBlocked(c[0],c[1],tourGround(c[0],c[1])))return c;
      }
      return cands[0];
    }
    function startDrive(v){
      tour.autoPath=null;
      var spec=DRIVE[v.kind]||DRIVE.mobil;
      v.driving=true;v.speed=0;v.steer=0;
      driveState={v:v,spec:spec};
      ex.driveState=driveState;
      var seat={
        pose:"sit",busy:"Turun",vehicle:v.g,drive:v,
        get:function(){
          var s=seatWorld(v),f=fwdOf(v);
          return[s.x,s.y,s.z,Math.atan2(f[0],f[1])];
        },
        exit:function(){return freeExit(v);}
      };
      ex.seat=seat;
      IA.busy={label:"Turun",end:function(){finishDrive();}};
      if(me)me.setPose("sit");
      seatPlayer(seat,true);
      if(rideCam&&me)rideCam.start(tour,{rider:me,
        seatYaw:seat.get()[3],seatY:seat.get()[1],
        dist:innerWidth<760?11:9.5,blockers:[v.g],moving:true,
        center:function(){return v.g.getWorldPosition(new THREE.Vector3());}});
      chip.style.display="block";
      chip.textContent=v.label.toUpperCase()+" · 0 km/jam — joystick "+
        "gas/rem & setir, Turun untuk berhenti";
      if(typeof toast==="function")
        toast("Kamu mengendarai "+v.label+" — joystick untuk gas & setir");
    }
    function finishDrive(){
      if(!driveState)return;
      var v=driveState.v;
      /* R51b: total exit — stop, clear ALL input, joystick back to walking */
      v.speed=0;v.steer=0;v.driving=false;
      driveInput.x=0;driveInput.y=0;driveInput.keys={};driveInput.test=null;
      tour.joyX=0;tour.joyY=0;tour.keys={};
      driveState=null;ex.driveState=null;
      chip.style.display="none";
      if(rideCam)rideCam.stop(tour);
      var e=freeExit(v);
      ex.seat=null;IA.busy=null;
      tour.pos.x=e[0];tour.pos.z=e[1];
      tour.groundY=tourGround(e[0],e[1]);
      tour.player.position.set(e[0],tour.groundY,e[1]);
      if(me){me.legT=0;me.root.position.set(0,0,0);me.setPose("stand");}
      syncCol(v);
      if(typeof toast==="function")toast("Turun dari "+v.label);
    }
    ex.finishDrive=finishDrive;
    ex.startDrive=startDrive;

    function driveStep(dt){
    if(!driveState)return;
    var v=driveState.v,spec=driveState.spec;
    var gas=driveInput.y,steerIn=driveInput.x;
    var kk=driveInput.keys;
    if(kk.w||kk.arrowup)gas=1;if(kk.s||kk.arrowdown)gas=-1;
    if(kk.a||kk.arrowleft)steerIn=-1;if(kk.d||kk.arrowright)steerIn=1;
    if(driveInput.test){gas=driveInput.test.gas;steerIn=driveInput.test.steer;}
    tour.joyX=0;tour.joyY=0; /* engine must not walk while driving */
    var target=gas>=0?gas*spec.max:gas*spec.max*0.45;
    var rate=(Math.abs(target)>Math.abs(v.speed)?spec.acc:spec.acc*2.2)*dt;
    v.speed+=Math.max(-rate,Math.min(rate,target-v.speed));
    if(Math.abs(v.speed)<0.02&&gas===0)v.speed=0;
    v.steer+= (steerIn-v.steer)*Math.min(1,dt*7);
    var p=new THREE.Vector3();v.g.getWorldPosition(p);
    var nry=v.g.rotation.y;
    if(Math.abs(v.speed)>0.05)
      nry-=v.steer*spec.turn*dt*Math.sign(v.speed)*
           Math.min(1,Math.abs(v.speed)/3);
    var f=(function(){var ry=nry;
      if(v.forward==="-x")return[-Math.cos(ry),Math.sin(ry)];
      if(v.forward==="+x")return[Math.cos(ry),-Math.sin(ry)];
      if(v.forward==="-z")return[-Math.sin(ry),-Math.cos(ry)];
      return[Math.sin(ry),Math.cos(ry)];})();
    var nx=p.x+f[0]*v.speed*dt,nz=p.z+f[1]*v.speed*dt;
    if(!footprintBlocked(v,nx,nz,nry)){
      v.g.position.x=nx;v.g.position.z=nz;v.g.rotation.y=nry;
    }else if(!footprintBlocked(v,nx,p.z,v.g.rotation.y)){
      v.g.position.x=nx;v.speed*=0.4;
    }else if(!footprintBlocked(v,p.x,nz,v.g.rotation.y)){
      v.g.position.z=nz;v.speed*=0.4;
    }else{
      v.speed=0;
    }
    v.g.position.y=tourGround(v.g.position.x,v.g.position.z);
    v.g.updateMatrixWorld(true);
    syncCol(v);
    /* micro motion (R53) */
    var dist=v.speed*dt;
    v.wheels.forEach(function(w){
      w.g.rotation.z-=(v.forward==="-x"?-1:1)*dist/w.r;
      if(w.front)w.g.rotation.y=v.steer*0.45;
    });
    if(v.legs&&v.legs.length){
      v.phase=(v.phase||0)+Math.abs(dist)*0.55;
      v.legs.forEach(function(l){
        l.g.rotation.z=Math.sin((v.phase+l.phase)*Math.PI*2)*
          Math.min(0.55,Math.abs(v.speed)*0.16);
      });
    }
    if(rideCam&&me&&ex.seat)
      rideCam.update(tour,ex.seat.get()[3],ex.seat.get()[1]);
    /* R51b: player seated AT the moving vehicle every frame */
    if(ex.seat)seatPlayer(ex.seat,false);
    chip.textContent=v.label.toUpperCase()+" · "+
      Math.round(Math.abs(v.speed)*3.6)+" km/jam — joystick "+
      "gas/rem & setir, Turun untuk berhenti";

    }
    ex.driveStep=driveStep;
    /* ---------- ticker: drive, micro, interact, auto-path watchdog ---------- */
    var lastT=performance.now(),apWatch={x:0,z:0,t:0};
    K.ticker(sc,function(cam){
      var now=performance.now();
      var dt=Math.min(0.05,(now-lastT)/1000);lastT=now;
      if(tour.place!==placeId||!tour.active)return;
      IA.update();
      /* auto-path re-plan watchdog (R47) */
      if(tour.autoPath&&!driveState){
        var moved=Math.hypot(tour.pos.x-apWatch.x,tour.pos.z-apWatch.z);
        if(moved>0.4){apWatch.x=tour.pos.x;apWatch.z=tour.pos.z;apWatch.t=now;}
        else if(now-apWatch.t>1600){
          apWatch.t=now;
          var ap=tour.autoPath,spot=ap.spot;
          if(spot){
            var blockedFn=function(x,z){
              return tourBlocked(x,z,tourGround(x,z));};
            var path=null;
            try{path=K.planPath(blockedFn,[tour.pos.x,tour.pos.z],
              [spot.x,spot.z],{step:1,bounds:bounds});}catch(e){}
            if(path&&path.length>1){
              ap.points=path.map(function(p){
                return new THREE.Vector3(p[0],0,p[1]);});
              ap.i=1;ex.autoPathReplans++;
            }else{
              tour.autoPath=null;ex.autoPathReplans++;
              if(typeof toast==="function")
                toast("Jalan ke "+spot.title+" terhalang — berhenti di sini");
              if(typeof tourObjective==="function")tourObjective();
            }
          }
        }
      }else{apWatch.x=tour.pos.x;apWatch.z=tour.pos.z;apWatch.t=now;}
      if(driveState)driveStep(dt);
    });
    /* start + spot points must be standable (R2/R3) */
  tour.colliders=tour.colliders.filter(function(c){
    if(c.hw>3.2||c.hd>3.2)return true;
    return !spots.some(function(sp){
      return Math.abs(c.x-sp.x)<1.6&&Math.abs(c.z-sp.z)<1.6&&
        (sp.y||0)<3;});
  });
  if(tourBlocked(tour.pos.x,tour.pos.z,tourGround(tour.pos.x,tour.pos.z))){
    outer:
    for(var rr=1;rr<14;rr+=0.7)
      for(var aa=0;aa<16;aa++){
        var nx=tour.pos.x+Math.cos(aa/16*6.283)*rr,
            nz=tour.pos.z+Math.sin(aa/16*6.283)*rr;
        if(!tourBlocked(nx,nz,tourGround(nx,nz))){
          tour.pos.x=nx;tour.pos.z=nz;break outer;}
      }
  }
  ex.kitDone=true;
  });
}
window.SimbaSkillset={apply:apply,DONE:DONE,CONFIG:CONFIG};
})();
