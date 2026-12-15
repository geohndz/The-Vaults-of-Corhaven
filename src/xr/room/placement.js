/* Phase 2: put the board on a real surface. Flat-screen play never calls begin().
   The match loading screen (Phase 6) should wait on placement.ready before Begin. */
(function(root){
  var KEY='corhaven-xr-board';
  var SIZES=[0.49,0.7,0.91];
  var PERCENT=[70,100,130];
  var ctx=null,session=null,mode=null,refSpace=null;
  var active=false,driving=false,ready=false,stage='scan';
  var panel=null,panelLock=null,panelPlaced=false,buttonRole='size';
  var ghost=null,reticle=null,planes=null,catcher=null,contact=null;
  var ray=null,cam=null;
  var hitSources=[],lastHit=null,anchor=null,scaleIndex=1,seated=false;
  var lockedPos=null,lockedQuat=null;
  var startedAt=0,planeStamp='',tableHit=false;
  var aWas=false,bWas=false,stickWas=false;
  var selectBound=false,hitTries=0,copyKey='',planeAt=0;
  var savedGravity=-30;
  var _up=new THREE.Vector3(),_e=new THREE.Euler();

  function t(key,vars){
    var I=globalThis.CorhavenI18n;
    return I&&I.t?I.t(key,vars):key;
  }
  function metersAt(index){
    var i=index==null?1:index;
    if(i<0||i>2)i=1;
    return SIZES[i];
  }
  function meters(){return metersAt(scaleIndex);}
  function scaleOf(){
    var span=ctx&&ctx.boardSpan?ctx.boardSpan:15.6;
    return meters()/span;
  }

  root.placement={
    get driving(){return driving;},
    get ready(){return ready;},
    boardMeters:metersAt,
    setScale:function(index){
      var next=index===0||index===2?index:1;
      if(next===scaleIndex)return;
      scaleIndex=next;
      if(!ctx)return;
      fitGhost();
      if(stage==='locked'&&!anchor&&lockedPos)applyBoard(lockedPos,lockedQuat);
      refreshCopy();
    },
    setSeated:function(on){seated=!!on;},
    move:function(){if(stage==='locked')beginMove();}
  };

  root.placement.attach=function(next){
    if(!root.ENABLED||ctx)return;
    ctx=next;
    ray=new THREE.Raycaster();
    ray.far=8;
    ghost=buildGhost();
    reticle=buildReticle();
    planes=new THREE.Group();
    planes.name='xr-planes';
    catcher=new THREE.Mesh(
      new THREE.PlaneGeometry(1,1),
      new THREE.ShadowMaterial({opacity:0.32})
    );
    catcher.rotation.x=-Math.PI/2;
    catcher.receiveShadow=true;
    catcher.name='xr-shadow';
    contact=new THREE.Mesh(
      new THREE.CircleGeometry(0.58,40),
      new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:0.14,depthWrite:false,side:THREE.DoubleSide})
    );
    contact.rotation.x=-Math.PI/2;
    contact.name='xr-contact';
    panel=root.makePanel({name:'xr-place',width:1.05,height:0.42,title:'Corhaven',body:t('xrPoint'),button:t('xrSize',{n:100})});
    panelLock=new root.WorldLocked(panel.group);
    ctx.scene.add(ghost,reticle,planes,panel.group);
  };

  function buildGhost(){
    var g=new THREE.Group();
    g.name='xr-ghost';
    g.visible=false;
    var rim=new THREE.Mesh(
      new THREE.BoxGeometry(1.04,0.012,1.04),
      new THREE.MeshBasicMaterial({color:0x9AABBC,transparent:true,opacity:0.9,depthWrite:false})
    );
    rim.position.y=-0.002;
    var fill=new THREE.Mesh(
      new THREE.BoxGeometry(1,0.01,1),
      new THREE.MeshBasicMaterial({color:0x050608,transparent:true,opacity:0.28,depthWrite:false})
    );
    g.add(rim,fill);
    return g;
  }
  function buildReticle(){
    var g=new THREE.Group();
    g.name='xr-reticle';
    g.visible=false;
    var mat=new THREE.MeshBasicMaterial({color:0x9AABBC,side:THREE.DoubleSide,depthWrite:false});
    var ring=new THREE.Mesh(new THREE.RingGeometry(0.034,0.048,40),mat);
    ring.rotation.x=-Math.PI/2;
    var notch=new THREE.Mesh(new THREE.BoxGeometry(0.012,0.004,0.018),mat);
    notch.position.set(0,0.002,-0.052);
    g.add(ring,notch);
    return g;
  }

  function fitGhost(){
    var m=meters();
    ghost.scale.set(m,1,m);
  }
  function flatYaw(q){
    _e.setFromQuaternion(q,'YXZ');
    return new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),_e.y);
  }
  function applyBoard(pos,quat){
    var s=scaleOf();
    var lift=0.56*s;
    ctx.tableRoot.scale.setScalar(s);
    ctx.tableRoot.quaternion.copy(quat);
    _up.set(0,1,0).applyQuaternion(quat);
    ctx.tableRoot.position.copy(pos).addScaledVector(_up,lift);
    ctx.tableRoot.visible=true;
    if(!catcher.parent){
      catcher.scale.set(ctx.boardSpan*1.12,ctx.boardSpan*1.12,1);
      catcher.position.y=-0.56;
      ctx.tableRoot.add(catcher);
    }
    if(!contact.parent){
      contact.scale.set(ctx.boardSpan,ctx.boardSpan,1);
      contact.position.y=-0.55;
      ctx.tableRoot.add(contact);
    }
    if(ctx.world)ctx.world.gravity.set(0,-9.8/s,0);
  }
  function hideBoard(){
    ctx.tableRoot.visible=false;
    if(catcher.parent)catcher.parent.remove(catcher);
    if(contact.parent)contact.parent.remove(contact);
  }

  function showPanel(role,body){
    var key=role+'|'+body+'|'+scaleIndex;
    if(key===copyKey&&panel.group.visible){buttonRole=role;return;}
    copyKey=key;
    buttonRole=role;
    var button=role==='move'?t('xrMove'):role==='pedestal'?t('xrPedestal'):t('xrSize',{n:PERCENT[scaleIndex]});
    panel.setCopy({title:'Corhaven',body:body,button:button});
    panel.group.visible=true;
  }
  function refreshCopy(){
    if(root.screens&&root.screens.holding()){
      panel.group.visible=false;
      return;
    }
    if(stage==='locked')showPanel('move',t('xrPlaced'));
    else if(stage==='ghost')showPanel('size',t('xrGhost'));
    else if(!tableHit&&performance.now()-startedAt>3000)showPanel('pedestal',t('xrNoTable'));
    else showPanel('size',t('xrPoint'));
    syncHints();
  }
  function syncHints(){
    if(!root.hints)return;
    if(stage==='locked')root.hints.show({select:t('xrHintSelect'),back:t('xrHintMove')});
    else if(stage==='ghost')root.hints.show({confirm:t('xrHintSet'),grab:t('xrHintSlide'),navigate:t('xrHintTurn'),back:t('xrHintPedestal')});
    else root.hints.show({select:t('xrHintPlace'),back:t('xrHintPedestal')});
  }

  root.placement.begin=function(xrSession,xrMode){
    if(!ctx||active)return;
    active=true;driving=true;ready=false;stage='scan';
    session=xrSession;mode=xrMode;
    refSpace=ctx.renderer.xr.getReferenceSpace();
    startedAt=performance.now();
    panelPlaced=false;
    var pref=root.settings&&root.settings.get?root.settings.get().scale:1;
    scaleIndex=pref===0||pref===2?pref:1;
    savedGravity=ctx.world?ctx.world.gravity.y:-30;
    hideBoard();
    ghost.visible=false;reticle.visible=false;
    fitGhost();
    listen();
    requestHits();
    tryRestore();
  };

  var stops=[];
  function listen(){
    if(!root.actions||stops.length)return;
    ['select','confirm','back'].forEach(function(name){
      stops.push(root.actions.on(name,function(){onAction(name);}));
    });
  }
  function silence(){
    stops.forEach(function(fn){fn();});
    stops=[];
    if(root.hints)root.hints.show(null);
  }
  function onAction(name){
    if(!active)return;
    if(root.screens&&root.screens.claims(name))return;
    if(name==='confirm'&&stage==='ghost'){confirm();return;}
    if(name==='back'){
      if(stage==='locked')beginMove();
      else dropPedestal();
      return;
    }
    if(name==='select')pressSelect();
  }
  function pressSelect(){
    var hover=root.pointer&&root.pointer.hover;
    if(hover&&hover.panel===panel&&root.hitButton(panel,hover.intersection)){
      if(buttonRole==='move')beginMove();
      else if(buttonRole==='pedestal')dropPedestal();
      else cycleSize();
      return;
    }
    if(hover&&hover.panel)return;
    if(stage==='scan'&&reticle.visible)dropGhost();
  }

  function requestHits(){
    hitSources.forEach(function(src){try{src.cancel();}catch(e){}});
    hitSources=[];
    if(!session.requestHitTestSource)return;
    var spaces=[];
    var list=ctx.getControllers?ctx.getControllers()||[]:[];
    list.forEach(function(controller){
      var input=controller.userData&&controller.userData.inputSource;
      if(input&&input.targetRaySpace)spaces.push(input.targetRaySpace);
    });
    session.requestReferenceSpace('viewer').then(function(viewer){
      if(active)spaces.push(viewer);
      spaces.forEach(function(space){
        session.requestHitTestSource({space:space}).then(function(src){
          if(active)hitSources.push(src);
          else try{src.cancel();}catch(e){}
        }).catch(function(){});
      });
    }).catch(function(){});
  }

  function stored(){
    try{return JSON.parse(localStorage.getItem(KEY)||'null');}catch(e){return null;}
  }
  function tryRestore(){
    var saved=stored();
    if(mode==='vr'&&!(saved&&saved.uuid)){dropPedestal();return;}
    if(!saved||!saved.uuid||!session.restorePersistentAnchor){
      if(mode==='vr')dropPedestal();
      return;
    }
    session.restorePersistentAnchor(saved.uuid).then(function(restored){
      if(!active||stage!=='scan')return;
      scaleIndex=saved.scaleIndex==null?1:saved.scaleIndex;
      anchor=restored;
      stage='locked';
      ready=true;
      ghost.visible=false;reticle.visible=false;
      refreshCopy();
    }).catch(function(){
      if(active&&mode==='vr')dropPedestal();
    });
  }

  function rayFrom(obj){
    obj.updateWorldMatrix(true,false);
    var origin=new THREE.Vector3().setFromMatrixPosition(obj.matrixWorld);
    var dir=new THREE.Vector3(0,0,-1).transformDirection(obj.matrixWorld);
    ray.set(origin,dir);
    return ray;
  }

  function dropGhost(){
    ghost.position.copy(reticle.position);
    ghost.quaternion.copy(flatYaw(reticle.quaternion));
    fitGhost();
    ghost.visible=true;
    stage='ghost';
    refreshCopy();
  }
  function dropPedestal(){
    if(!cam)return;
    var eye=new THREE.Vector3(),q=new THREE.Quaternion();
    cam.getWorldPosition(eye);
    cam.getWorldQuaternion(q);
    var fwd=new THREE.Vector3(0,0,-1).applyQuaternion(q);
    fwd.y=0;
    if(fwd.lengthSq()<1e-8)fwd.set(0,0,-1);
    fwd.normalize();
    ghost.position.copy(eye).addScaledVector(fwd,0.6);
    var drop=0;
    if(root.comfort&&root.comfort.drop)drop=root.comfort.drop();
    else if(seated)drop=0.28;
    ghost.position.y=0.9-drop;
    ghost.quaternion.copy(flatYaw(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,0,1),fwd.clone().negate())));
    fitGhost();
    ghost.visible=true;
    stage='ghost';
    refreshCopy();
  }
  function cycleSize(){
    scaleIndex=(scaleIndex+1)%SIZES.length;
    fitGhost();
    if(stage==='locked'&&!anchor)applyBoard(ghost.position,ghost.quaternion);
    refreshCopy();
  }
  function beginMove(){
    stage='scan';ready=false;
    ghost.visible=false;
    hideBoard();
    if(ctx.world)ctx.world.gravity.set(0,savedGravity,0);
    refreshCopy();
  }

  var pendingFrame=null;
  function confirm(){
    var pos=ghost.position.clone();
    var quat=ghost.quaternion.clone();
    lockAt(pos,quat);
    /* createAnchor has to be called in this frame. The promise may resolve later. */
    var made=null;
    try{
      if(lastHit&&typeof lastHit.createAnchor==='function')made=lastHit.createAnchor();
    }catch(e){made=null;}
    if(!made&&pendingFrame&&typeof pendingFrame.createAnchor==='function'){
      try{
        made=pendingFrame.createAnchor(new XRRigidTransform(
          {x:pos.x,y:pos.y,z:pos.z},
          {x:quat.x,y:quat.y,z:quat.z,w:quat.w}
        ),refSpace);
      }catch(e){made=null;}
    }
    if(made&&typeof made.then==='function')made.then(function(next){if(active&&next)remember(next);}).catch(function(){});
    else if(made)remember(made);
  }
  function remember(made){
    var prev=stored();
    if(prev&&prev.uuid&&session.deletePersistentAnchor){
      session.deletePersistentAnchor(prev.uuid).catch(function(){});
    }
    anchor=made;
    var print=lastPrint||{count:0,sizes:[]};
    var save=function(uuid){
      try{
        localStorage.setItem(KEY,JSON.stringify({uuid:uuid,scaleIndex:scaleIndex,fingerprint:print}));
      }catch(e){}
    };
    if(typeof made.requestPersistentHandle==='function'){
      made.requestPersistentHandle().then(save).catch(function(){});
    }
  }

  function lockAt(pos,quat){
    lockedPos=pos.clone();
    lockedQuat=quat.clone();
    stage='locked';
    ready=true;
    ghost.visible=false;
    reticle.visible=false;
    applyBoard(pos,quat);
    refreshCopy();
  }

  function poll(dt){
    if(!root.actions||stage!=='ghost')return;
    var stick=root.actions.axis();
    if(Math.abs(stick.x)>0.25)ghost.rotateY(-stick.x*dt*1.6);
    if(root.actions.down('grab')&&reticle.visible){
      var yaw=ghost.rotation.y;
      ghost.position.copy(reticle.position);
      ghost.rotation.set(0,yaw,0);
    }
  }

  function pointsOf(plane){
    var poly=plane.polygon,out=[];
    if(!poly||!poly.length)return out;
    if(typeof poly[0]==='object'&&poly[0]&&typeof poly[0].x==='number'){
      for(var i=0;i<poly.length;i++)out.push(poly[i].x,poly[i].z);
    }else{
      for(var j=0;j+1<poly.length;j+=2)out.push(poly[j],poly[j+1]);
    }
    return out;
  }
  function planeSet(frame){
    if(frame&&frame.detectedPlanes)return frame.detectedPlanes;
    if(session&&session.detectedPlanes)return session.detectedPlanes;
    return null;
  }
  function tableHeights(frame){
    var meshes=frame.detectedMeshes||(session&&session.detectedMeshes);
    var ys=[];
    if(!meshes||typeof meshes.forEach!=='function')return ys;
    try{
      meshes.forEach(function(mesh){
        var label=String(mesh.semanticLabel||mesh.label||'').toLowerCase();
        if(label.indexOf('table')<0&&label.indexOf('desk')<0)return;
        var space=mesh.meshSpace||mesh.planeSpace;
        if(!space||!refSpace)return;
        var pose=frame.getPose(space,refSpace);
        if(pose)ys.push(pose.transform.position.y);
      });
    }catch(e){}
    return ys;
  }
  var lastPrint=null;
  function drawPlanes(frame){
    var set=planeSet(frame);
    var heights=tableHeights(frame);
    var stamp=String(set&&set.size||0)+':'+heights.length;
    if(stamp===planeStamp&&performance.now()-planeAt<800)return;
    planeStamp=stamp;
    planeAt=performance.now();
    while(planes.children.length){
      var old=planes.children.pop();
      if(old.geometry)old.geometry.dispose();
      if(old.material)old.material.dispose();
    }
    if(!set||!set.forEach||!refSpace)return;
    var sizes=[];
    set.forEach(function(plane){
      if(plane.orientation&&plane.orientation!=='horizontal')return;
      var pose=frame.getPose(plane.planeSpace,refSpace);
      if(!pose)return;
      var y=pose.transform.position.y;
      if(y<0.5||y>1.2)return;
      var pts=pointsOf(plane);
      if(pts.length<6)return;
      var minX=Infinity,maxX=-Infinity;
      var geo=new THREE.BufferGeometry();
      var arr=new Float32Array((pts.length/2)*3);
      for(var i=0,v=0;i<pts.length;i+=2,v++){
        arr[v*3]=pts[i];arr[v*3+1]=0;arr[v*3+2]=pts[i+1];
        if(pts[i]<minX)minX=pts[i];if(pts[i]>maxX)maxX=pts[i];
      }
      geo.setAttribute('position',new THREE.BufferAttribute(arr,3));
      var near=false;
      for(var h=0;h<heights.length;h++)if(Math.abs(heights[h]-y)<0.15)near=true;
      var line=new THREE.LineLoop(geo,new THREE.LineBasicMaterial({
        color:near?0xE6EDF4:0x9AABBC,transparent:true,opacity:near?0.95:0.45
      }));
      var p=pose.transform.position,o=pose.transform.orientation;
      line.position.set(p.x,p.y+0.004,p.z);
      line.quaternion.set(o.x,o.y,o.z,o.w);
      planes.add(line);
      sizes.push(Math.round((maxX-minX)*10)/10);
    });
    sizes.sort(function(a,b){return a-b;});
    lastPrint={count:set.size||sizes.length,sizes:sizes.slice(0,8)};
    tableHit=planes.children.length>0||heights.length>0;
  }

  function aim(frame){
    reticle.visible=false;
    if(stage==='locked'||!refSpace)return;
    var found=null,hit=null;
    for(var i=0;i<hitSources.length;i++){
      var results=frame.getHitTestResults?frame.getHitTestResults(hitSources[i]):null;
      if(!results||!results.length)continue;
      var pose=results[0].getPose(refSpace);
      if(!pose)continue;
      var o=pose.transform.orientation;
      var q=new THREE.Quaternion(o.x,o.y,o.z,o.w);
      _up.set(0,1,0).applyQuaternion(q);
      var p=pose.transform.position;
      if(_up.y<0.85||p.y<0.5||p.y>1.2)continue;
      found=pose;hit=results[0];
      break;
    }
    if(!found)return;
    lastHit=hit;
    var p2=found.transform.position,o2=found.transform.orientation;
    reticle.position.set(p2.x,p2.y+0.004,p2.z);
    reticle.quaternion.set(o2.x,o2.y,o2.z,o2.w);
    reticle.visible=true;
    tableHit=true;
  }

  function follow(frame){
    if(stage!=='locked'||!anchor||!anchor.anchorSpace||!refSpace)return;
    var pose=frame.getPose(anchor.anchorSpace,refSpace);
    if(!pose)return;
    var p=pose.transform.position,o=pose.transform.orientation;
    applyBoard(
      new THREE.Vector3(p.x,p.y,p.z),
      new THREE.Quaternion(o.x,o.y,o.z,o.w)
    );
  }

  root.placement.recenter=function(camera){
    if(!active||!panelLock||!camera)return;
    panelLock.placeInFrontOfViewer(camera,{distance:1.2,heightOffset:-0.08,pitch:8*Math.PI/180});
  };

  root.placement.tick=function(frame,dt,camera){
    if(!active||!ctx||!frame)return;
    cam=camera;
    if(!panelPlaced&&cam){
      panelLock.placeInFrontOfViewer(cam,{distance:1.2,heightOffset:-0.08,pitch:8*Math.PI/180});
      panelPlaced=true;
      refreshCopy();
    }
    if(!hitSources.length&&hitTries<4&&performance.now()-startedAt>400*(hitTries+1)){hitTries++;requestHits();}
    drawPlanes(frame);
    aim(frame);
    pendingFrame=frame;
    poll(dt||0.016);
    follow(frame);
    if(stage==='scan')refreshCopy();
    if(root.screens&&root.screens.holding()){
      panel.group.visible=false;
      reticle.visible=false;
      planes.visible=false;
      if(stage!=='locked')ghost.visible=false;
    }else if(planes)planes.visible=true;
  };

  root.placement.end=function(){
    if(!ctx)return;
    active=false;driving=false;ready=false;stage='scan';
    silence();
    hitSources.forEach(function(src){try{src.cancel();}catch(e){}});
    hitSources=[];
    if(anchor&&anchor.delete){try{anchor.delete();}catch(e){}}
    anchor=null;lastHit=null;pendingFrame=null;
    ghost.visible=false;reticle.visible=false;panel.group.visible=false;
    while(planes.children.length){
      var old=planes.children.pop();
      if(old.geometry)old.geometry.dispose();
      if(old.material)old.material.dispose();
    }
    planeStamp='';
    hideBoard();
    ctx.tableRoot.position.set(0,0,0);
    ctx.tableRoot.quaternion.identity();
    ctx.tableRoot.scale.set(1,1,1);
    if(ctx.world)ctx.world.gravity.set(0,savedGravity|| -30,0);
    session=null;mode=null;refSpace=null;cam=null;
    aWas=bWas=stickWas=false;
    hitTries=0;copyKey='';planeAt=0;
  };
})(globalThis.CorhavenXR=globalThis.CorhavenXR||{});
