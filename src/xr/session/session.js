/* Phase 1 session: passthrough when the browser allows it, otherwise a dark stand-in room.
   Does nothing until attach() and enter(). Flat-screen play never calls enter(). */
(function(root){
  var ctx=null,session=null,mode=null;
  var welcome=null,prompt=null,welcomeLock=null,promptLock=null;
  var fallback=null,placed=false,startedAt=0,promptShown=false,promptAnswered=false;
  var selectBound=false;
  var saved=null;
  var ray=null;
  root.ownsSession=false;

  function t(key){
    var I=globalThis.CorhavenI18n;
    return I&&I.t?I.t(key):key;
  }

  function optional(){
    return ['local-floor','hit-test','plane-detection','anchors','hand-tracking'];
  }

  root.attach=function(next){
    if(!root.ENABLED||ctx)return;
    ctx=next;
    welcome=root.makePanel({name:'xr-welcome',width:1.05,height:0.46,title:'Corhaven'});
    prompt=root.makePanel({
      name:'xr-setup',width:1.12,height:0.5,
      title:'Corhaven',
      body:t('xrNeedSpace'),
      button:t('xrSetupSpace')
    });
    welcomeLock=new root.WorldLocked(welcome.group);
    promptLock=new root.WorldLocked(prompt.group);
    ctx.scene.add(welcome.group);
    ctx.scene.add(prompt.group);
    fallback=buildFallback();
    ctx.scene.add(fallback);
    if(root.hands)root.hands.attach(ctx);
    if(root.actions)root.actions.attach(ctx);
    if(root.pointer)root.pointer.attach(ctx);
    if(root.hints)root.hints.attach(ctx);
    if(root.placement)root.placement.attach(ctx);
    if(root.dice)root.dice.attach(ctx);
    if(root.hud)root.hud.attach(ctx);
    if(root.screens)root.screens.attach(ctx);
    ray=new THREE.Raycaster();
    ray.far=8;
  };

  function buildFallback(){
    var g=new THREE.Group();
    g.name='xr-fallback';
    g.visible=false;
    var shell=new THREE.Mesh(
      new THREE.SphereGeometry(8,28,18),
      new THREE.MeshBasicMaterial({color:0x14181E,side:THREE.BackSide,fog:false})
    );
    shell.name='shell';
    var top=new THREE.Mesh(
      new THREE.BoxGeometry(1.05,0.035,0.62),
      new THREE.MeshStandardMaterial({color:0x2C333C,metalness:0.45,roughness:0.42})
    );
    var edge=new THREE.Mesh(
      new THREE.BoxGeometry(1.07,0.012,0.64),
      new THREE.MeshStandardMaterial({color:0x9AABBC,metalness:0.7,roughness:0.35})
    );
    edge.position.y=-0.02;
    var table=new THREE.Group();
    table.name='table';
    table.add(edge,top);
    g.add(shell,table);
    g.userData.shell=shell;
    g.userData.table=table;
    return g;
  }

  function suspend(){
    var c=ctx;
    saved={
      sky:c.sky.visible,stars:c.stars.visible,fog:c.scene.fog,
      tableMesh:c.tableMesh.visible,tableRoot:c.tableRoot.visible
    };
    c.sky.visible=false;
    c.stars.visible=false;
    c.scene.fog=null;
    c.tableMesh.visible=false;
    c.tableRoot.visible=false;
    c.renderer.setClearColor(0x000000,0);
  }

  function restore(){
    var c=ctx;
    if(!c||!saved)return;
    c.sky.visible=saved.sky;
    c.stars.visible=saved.stars;
    c.scene.fog=saved.fog;
    c.tableMesh.visible=saved.tableMesh;
    c.tableRoot.visible=saved.tableRoot;
    saved=null;
    welcome.group.visible=false;
    prompt.group.visible=false;
    fallback.visible=false;
    promptShown=false;
    promptAnswered=false;
    placed=false;
  }

  function planeCount(frame){
    var n=0;
    if(frame&&frame.detectedPlanes&&typeof frame.detectedPlanes.size==='number')n=frame.detectedPlanes.size;
    else if(session&&session.detectedPlanes&&typeof session.detectedPlanes.size==='number')n=session.detectedPlanes.size;
    return n;
  }

  function placeOnce(cam){
    welcome.setCopy({title:'Corhaven',body:mode==='vr'?t('xrNoRoom'):''});
    welcomeLock.placeInFrontOfViewer(cam,{distance:1.6,heightOffset:-0.1,pitch:5*Math.PI/180});
    welcome.group.visible=true;
    if(mode==='vr'){
      var eye=new THREE.Vector3(),q=new THREE.Quaternion();
      cam.getWorldPosition(eye);
      cam.getWorldQuaternion(q);
      var fwd=new THREE.Vector3(0,0,-1).applyQuaternion(q);
      fwd.y=0;
      if(fwd.lengthSq()<1e-8)fwd.set(0,0,-1);
      fwd.normalize();
      fallback.userData.shell.position.set(eye.x,eye.y,eye.z);
      var table=fallback.userData.table;
      table.position.copy(eye).addScaledVector(fwd,0.9);
      table.position.y=0.74-(root.comfort&&root.comfort.drop?root.comfort.drop():0);
      table.lookAt(eye.x,table.position.y,eye.z);
      fallback.visible=true;
    }
    placed=true;
    startedAt=performance.now();
  }

  function showPrompt(cam){
    var label=session&&typeof session.initiateRoomCapture==='function'?t('xrSetupSpace'):'';
    prompt.setCopy({title:'Corhaven',body:t('xrNeedSpace'),button:label});
    promptLock.placeInFrontOfViewer(cam,{distance:1.45,heightOffset:-0.52,pitch:8*Math.PI/180});
    prompt.group.visible=true;
    promptShown=true;
    bindSelect();
  }

  function bindSelect(){
    if(selectBound||!ctx.getControllers)return;
    var list=ctx.getControllers();
    if(!list)return;
    list.forEach(function(controller){
      controller.addEventListener('selectstart',onSelect);
    });
    selectBound=true;
  }

  function onSelect(ev){
    if(!root.ownsSession||!promptShown||!prompt.button)return;
    var hits=rayFrom(ev.target).intersectObject(prompt.fill,false);
    if(!hits.length||!root.hitButton(prompt,hits[0]))return;
    if(!session||typeof session.initiateRoomCapture!=='function')return;
    promptAnswered=true;
    session.initiateRoomCapture().catch(function(){});
  }

  function rayFrom(obj){
    obj.updateWorldMatrix(true,false);
    var origin=new THREE.Vector3().setFromMatrixPosition(obj.matrixWorld);
    var dir=new THREE.Vector3(0,0,-1).transformDirection(obj.matrixWorld);
    ray.set(origin,dir);
    return ray;
  }

  root.tick=function(frame,dt){
    if(!root.ownsSession||!ctx)return;
    try{tickFrame(frame,dt);}catch(err){if(!root._tickErr){root._tickErr=true;console.error(err);}}
  };
  function tickFrame(frame,dt){
    if(!root.ownsSession||!ctx)return;
    if(root.comfort&&root.comfort.tune)root.comfort.tune(session);
    var cam=ctx.renderer.xr.getCamera(ctx.camera);
    if(!placed)placeOnce(cam);
    if(root.screens)root.screens.tick(cam,dt||0.016);
    if(root.screens&&root.screens.covering())welcome.group.visible=false;
    if(root.pointer)root.pointer.tick(cam);
    if(root.actions)root.actions.tick(dt||0.016);
    if(root.placement)root.placement.tick(frame,dt||0.016,cam);
    if(root.dice)root.dice.tick(dt||0.016);
    if(root.hud)root.hud.tick(cam,dt||0.016);
    if(root.hints)root.hints.tick(cam);
    if(root.placement&&root.placement.driving)welcome.group.visible=false;
    if(root.placement&&root.placement.ready&&prompt)prompt.group.visible=false;
    if(root.screens&&root.screens.covering()&&!root.screens.needsTable()){
      if(prompt)prompt.group.visible=false;
      return;
    }
    if(mode!=='ar'||promptAnswered)return;
    if(!promptShown){
      if(performance.now()-startedAt<3000)return;
      if(planeCount(frame)===0)showPrompt(cam);
      else promptAnswered=true;
      return;
    }
    if(planeCount(frame)>0){
      prompt.group.visible=false;
      promptShown=false;
      promptAnswered=true;
    }
  };

  async function adopt(xrSession){
    ctx.renderer.xr.enabled=true;
    if(root.comfort&&root.comfort.prepare)root.comfort.prepare(ctx.renderer);
    var spaces=['local-floor','local'];
    for(var i=0;i<spaces.length;i++){
      ctx.renderer.xr.setReferenceSpaceType(spaces[i]);
      try{
        await ctx.renderer.xr.setSession(xrSession);
        return true;
      }catch(e){}
    }
    return false;
  }

  root.enter=async function(){
    if(!root.ENABLED||!ctx||root.ownsSession||!navigator.xr)return;
    if(ctx.releaseGl)ctx.releaseGl();
    var xrSession=null,xrMode=null;
    try{
      xrSession=await navigator.xr.requestSession('immersive-ar',{optionalFeatures:optional()});
      xrMode='ar';
    }catch(e){}
    if(!xrSession){
      try{
        xrSession=await navigator.xr.requestSession('immersive-vr',{optionalFeatures:optional()});
        xrMode='vr';
      }catch(e){}
    }
    if(!xrSession){
      if(ctx.restoreGl)ctx.restoreGl();
      if(ctx.onFail)ctx.onFail();
      return;
    }
    session=xrSession;
    mode=xrMode;
    root.ownsSession=true;
    suspend();
    var adopted=await adopt(session);
    if(!adopted){
      root.ownsSession=false;
      restore();
      session=null;
      if(ctx.restoreGl)ctx.restoreGl();
      if(ctx.onFail)ctx.onFail();
      try{xrSession.end();}catch(e){}
      return;
    }
    session.addEventListener('end',onEnd);
    if(root.actions){
      root.actions.begin();
      if(!root._recenterBound){
        root._recenterBound=true;
        root.actions.on('recenter',function(){
          var cam=ctx.renderer.xr.getCamera(ctx.camera);
          if(welcomeLock)welcomeLock.recenter(cam);
          if(promptLock)promptLock.recenter(cam);
          if(root.placement&&root.placement.recenter)root.placement.recenter(cam);
          if(root.hud&&root.hud.snap)root.hud.snap();
          if(root.screens&&root.screens.recenter)root.screens.recenter(cam);
        });
      }
    }
    if(root.placement)root.placement.begin(session,mode);
    if(root.settings&&root.settings.apply)root.settings.apply();
  };

  function onEnd(){
    root.ownsSession=false;
    if(root.screens)root.screens.end();
    if(root.hud)root.hud.end();
    if(root.dice)root.dice.end();
    if(root.placement)root.placement.end();
    if(root.hints)root.hints.show(null);
    if(root.pointer)root.pointer.end();
    if(root.actions)root.actions.end();
    session=null;
    mode=null;
    restore();
    if(ctx&&ctx.restoreGl)ctx.restoreGl();
  }
})(globalThis.CorhavenXR=globalThis.CorhavenXR||{});
