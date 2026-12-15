/* Phase 4: grab the dice and throw them. Uses the cannon world already in the page.
   Online throws still ask the server for the faces. The release velocity is played
   back on this headset only. Sending that recording to other players is a protocol
   change and is not done here. Flat-screen dice are untouched unless a session is open. */
(function(root){
  var UP_LIMIT=Math.cos(20*Math.PI/180);
  var LINEAR=2.2, ANGULAR=12;
  var ctx=null, game=null, world=null, ground=null, rails=[], meshes=[], bodies=[];
  var installed=false, extras=[], heard=false;
  var holding=false, hold=null, floated=false, offerFrom=null, offerAt=0;
  var throwing=false, throwT=0, throwStill=0, throwTries=0, throwGid=0, throwPl=null, throwOrder=false, throwInput=null;
  var pending=null, awaiting=false, hintMode='', glows=null, glowMat=null;
  var _lin=new THREE.Vector3(), _ang=new THREE.Vector3();

  function t(key){
    var I=globalThis.CorhavenI18n;
    return I&&I.t?I.t(key):key;
  }
  function reduced(){
    if(root.ownsSession&&root.settings&&root.settings.get&&root.settings.get().reduced)return true;
    return !!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function scale(){
    var s=ctx&&ctx.tableRoot&&ctx.tableRoot.scale.x;
    return s>1e-6?s:1;
  }
  function nudgeScale(){
    var g=world?Math.abs(world.gravity.y):30;
    if(!(g>0))g=30;
    return Math.sqrt(g/30);
  }
  function ease(k){return 1-Math.pow(1-k,3);}
  function layout(boardScale, span, tileTop){
    var half=(span||15.6)/2;
    var gap=0.10/boardScale;
    var thick=0.03/boardScale;
    var rimT=0.02/boardScale;
    var rimH=0.02/boardScale;
    var top=tileTop+0.25/boardScale;
    var bottom=-0.56;
    return {
      gap:gap,
      clearance:gap*boardScale,
      inner:half+gap,
      slab:{hx:half, hy:0.25, hz:half, y:tileTop-0.25},
      tableY:-0.56,
      rim:{t:rimT, h:rimH, y:tileTop+rimH/2, edge:half-rimT/2, half:half},
      wall:{
        thick:thick,
        hy:(top-bottom)/2,
        y:(top+bottom)/2,
        center:half+gap+thick/2,
        len:half+gap+thick
      }
    };
  }
  function hasBody(b){return !!(b&&world&&world.bodies.indexOf(b)>=0);}
  function addBox(x,y,z,hx,hy,hz){
    var b=new CANNON.Body({mass:0});
    b.addShape(new CANNON.Box(new CANNON.Vec3(hx,hy,hz)));
    b.position.set(x,y,z);
    extras.push(b);
    world.addBody(b);
    return b;
  }
  function install(){
    if(installed||!world||!window.CANNON||!ground||!game)return;
    installed=true;
    if(hasBody(ground))world.removeBody(ground);
    rails.forEach(function(b){if(hasBody(b))world.removeBody(b);});
    var L=layout(scale(), ctx.boardSpan||15.6, game.tileTop);
    var slab=L.slab, rim=L.rim, wall=L.wall;
    addBox(0, slab.y, 0, slab.hx, slab.hy, slab.hz);
    var table=new CANNON.Body({mass:0});
    table.addShape(new CANNON.Plane());
    table.quaternion.setFromAxisAngle(new CANNON.Vec3(1,0,0), -Math.PI/2);
    table.position.set(0, L.tableY, 0);
    extras.push(table);
    world.addBody(table);
    addBox(0, rim.y, rim.edge, rim.half, rim.h/2, rim.t/2);
    addBox(0, rim.y, -rim.edge, rim.half, rim.h/2, rim.t/2);
    addBox(rim.edge, rim.y, 0, rim.t/2, rim.h/2, rim.half);
    addBox(-rim.edge, rim.y, 0, rim.t/2, rim.h/2, rim.half);
    addBox(0, wall.y, wall.center, wall.len, wall.hy, wall.thick/2);
    addBox(0, wall.y, -wall.center, wall.len, wall.hy, wall.thick/2);
    addBox(wall.center, wall.y, 0, wall.thick/2, wall.hy, wall.len);
    addBox(-wall.center, wall.y, 0, wall.thick/2, wall.hy, wall.len);
  }
  function clearWalls(){
    if(!installed||!world)return;
    extras.forEach(function(b){if(hasBody(b))world.removeBody(b);});
    extras=[];
    if(ground&&!hasBody(ground))world.addBody(ground);
    rails.forEach(function(b){if(b&&!hasBody(b))world.addBody(b);});
    installed=false;
  }
  function listen(){
    if(heard)return;
    heard=true;
    bodies.forEach(function(b){b.addEventListener('collide', onHit);});
  }
  function pulse(input, strength, ms){
    var gp=input&&input.gamepad;
    var haptic=gp&&gp.hapticActuators&&gp.hapticActuators[0];
    if(haptic&&haptic.pulse){haptic.pulse(strength, ms);return;}
    if(gp&&gp.vibrationActuator&&gp.vibrationActuator.playEffect){
      gp.vibrationActuator.playEffect('dual-rumble',{duration:ms, strongMagnitude:strength, weakMagnitude:strength*0.6});
      return;
    }
    if(root.actions)root.actions.pulse(strength, ms);
  }
  function onHit(e){
    if(!throwing||(game&&game.simming&&game.simming()))return;
    if(!e.contact)return;
    var impact=Math.abs(e.contact.getImpactVelocityAlongNormal());
    var k=nudgeScale();
    if(impact<0.5*k)return;
    pulse(throwInput, Math.max(0.12, Math.min(0.4, impact/(50*k))), 18);
  }
  function showGlow(pl){
    if(!glows||!pl)return;
    glowMat.color.setHex(game.color(pl.h)||0xffffff);
    glows.forEach(function(g,i){
      if(g.parent!==meshes[i])meshes[i].add(g);
      g.visible=true;
    });
  }
  function hideGlow(){
    if(!glows)return;
    glows.forEach(function(g){g.visible=false;if(g.parent)g.parent.remove(g);});
  }
  function glowPulse(){
    if(!glowMat||reduced())return;
    glowMat.opacity=0.34+0.16*Math.sin(performance.now()*0.004);
  }
  function spot(pl, i, hover, now){
    var yc=game.yard(pl.h).clone();
    var inward=new THREE.Vector3(-yc.x,0,-yc.z);
    if(inward.lengthSq()<1e-6)inward.set(0,0,1);
    inward.normalize();
    var perp=new THREE.Vector3(-inward.z,0,inward.x);
    var p=yc.multiplyScalar(0.58).addScaledVector(perp, i?-0.62:0.62);
    p.y=game.tileTop+game.die+(hover/scale());
    if(now&&!reduced())p.y+=Math.sin(now*0.0021+i)*(0.012/scale());
    return p;
  }
  function park(){
    bodies.forEach(function(b){
      b.velocity.set(0,0,0);
      b.angularVelocity.set(0,0,0);
      b.position.set(0,-80,0);
      b.sleep();
    });
  }
  function hintsFor(mode){
    if(!root.hints||mode===hintMode)return;
    hintMode=mode;
    if(mode==='throw')root.hints.show({grab:t('xrHintThrow')});
    else if(mode==='locked')root.hints.show({select:t('xrHintSelect'),back:t('xrHintMove')});
  }
  function squeezed(controller){
    var input=controller&&controller.userData&&controller.userData.inputSource;
    var hand=input&&input.handedness==='left'?'left':'right';
    if(input&&input.hand&&root.hands&&root.hands.pinching&&root.hands.pinching(hand))return true;
    var gp=input&&input.gamepad;
    return !!(gp&&gp.buttons&&gp.buttons[1]&&gp.buttons[1].pressed);
  }
  function grabber(){
    if(!root.actions||!root.actions.down('grab'))return null;
    var list=ctx.getControllers?ctx.getControllers()||[]:[];
    for(var i=0;i<list.length;i++)if(squeezed(list[i]))return list[i];
    return null;
  }
  function beginHold(controller, pl){
    var grip=controller.userData.grip||controller;
    var dieW=2*game.die*scale();
    var gap=Math.max(0.04, dieW*0.85);
    holding=true;
    floated=false;
    if(root.pointer)root.pointer.holdingDice=true;
    hold={
      controller:controller,
      input:controller.userData.inputSource||null,
      at:performance.now(),
      from:meshes.map(function(d){
        d.userData.held=true;
        grip.attach(d);
        return {p:d.position.clone(), q:d.quaternion.clone()};
      }),
      offsets:[new THREE.Vector3(-gap,0.02,-0.04), new THREE.Vector3(gap,0.02,-0.04)],
      toQ:[
        new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.4,-0.2,0.2)),
        new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.4,0.3,-0.2))
      ]
    };
    park();
    showGlow(pl);
    hintsFor('throw');
  }
  function followHold(){
    var k=reduced()?1:Math.min(1,(performance.now()-hold.at)/180);
    var e=ease(k);
    meshes.forEach(function(d,i){
      d.position.lerpVectors(hold.from[i].p, hold.offsets[i], e);
      d.quaternion.copy(hold.from[i].q).slerp(hold.toQ[i], e);
    });
    glowPulse();
  }
  function boardVelocity(input){
    var empty={lin:new THREE.Vector3(0,-0.4/scale(),0), ang:new THREE.Vector3()};
    var frame=game.frame&&game.frame();
    var ref=ctx.renderer&&ctx.renderer.xr&&ctx.renderer.xr.getReferenceSpace();
    if(!frame||!input||!input.gripSpace||!ref)return empty;
    var pose=frame.getPose(input.gripSpace, ref);
    if(!pose||!pose.linearVelocity)return empty;
    _lin.set(pose.linearVelocity.x, pose.linearVelocity.y, pose.linearVelocity.z);
    _ang.set(0,0,0);
    if(pose.angularVelocity)_ang.set(pose.angularVelocity.x, pose.angularVelocity.y, pose.angularVelocity.z);
    var linLen=_lin.length(), angLen=_ang.length();
    if(linLen>LINEAR)_lin.multiplyScalar(LINEAR/linLen);
    if(angLen>ANGULAR)_ang.multiplyScalar(ANGULAR/angLen);
    var inv=ctx.tableRoot.quaternion.clone().invert();
    _lin.applyQuaternion(inv).divideScalar(scale());
    _ang.applyQuaternion(inv);
    return {lin:_lin.clone(), ang:_ang.clone()};
  }
  function dropVelocity(){
    return {lin:new THREE.Vector3(0,-0.55/scale(),0), ang:new THREE.Vector3()};
  }
  function reparent(){
    meshes.forEach(function(d){
      ctx.tableRoot.attach(d);
      d.scale.set(1,1,1);
      d.userData.held=false;
    });
  }
  function queueLaunch(vel, soft){
    var poses=meshes.map(function(d){
      return {x:d.position.x,y:d.position.y,z:d.position.z,qx:d.quaternion.x,qy:d.quaternion.y,qz:d.quaternion.z,qw:d.quaternion.w};
    });
    var k=nudgeScale();
    pending=function(){
      poses.forEach(function(p,i){
        var b=bodies[i];if(!b)return;
        b.position.set(p.x,p.y,p.z);
        b.quaternion.set(p.qx,p.qy,p.qz,p.qw);
        var lin=vel.lin.clone();
        if(!soft)lin.x+=(i?1:-1)*1.4*k;
        b.velocity.set(lin.x,lin.y,lin.z);
        b.angularVelocity.set(vel.ang.x,vel.ang.y,vel.ang.z);
        b.wakeUp();
      });
    };
  }
  function release(throwIt){
    var input=hold&&hold.input;
    var pl=game.roller();
    var soft=reduced();
    var vel=throwIt?(soft?dropVelocity():boardVelocity(input)):null;
    reparent();
    holding=false;
    hold=null;
    if(root.pointer)root.pointer.holdingDice=false;
    hideGlow();
    if(!throwIt||!vel){
      meshes.forEach(function(d,i){
        if(d.position.y<game.tileTop+game.die)d.position.y=game.tileTop+game.die;
        game.sync(i, null);
      });
      floated=false;
      return;
    }
    if(soft&&pl){
      meshes.forEach(function(d,i){d.position.copy(spot(pl, i, 0.08, 0));});
    }
    if(game.online()){
      queueLaunch(vel, soft);
      game.requestRoll();
      awaiting=game.phase()==='rolling';
      if(!awaiting){
        pending=null;
        floated=true;
        showGlow(game.roller());
      }else{
        floated=false;
        pulse(input, 0.55, 36);
      }
      return;
    }
    var k=nudgeScale();
    if(game.arm)game.arm();
    meshes.forEach(function(d,i){
      var lin=vel.lin.clone();
      if(!soft)lin.x+=(i?1:-1)*1.4*k;
      game.sync(i, {lin:lin, ang:vel.ang});
    });
    throwing=true;
    throwT=0;throwStill=0;throwTries=0;
    throwGid=game.gid();
    throwPl=pl||game.current();
    throwOrder=game.phase()==='orderRoll';
    throwInput=input;
    floated=false;
    game.markRolling();
    pulse(input, 0.6, 40);
  }
  function nudge(body){
    var k=nudgeScale();
    body.wakeUp();
    body.velocity.set((Math.random()-0.5)*2*k, 3.2*k, (Math.random()-0.5)*2*k);
    body.angularVelocity.set((Math.random()-0.5)*10*k, (Math.random()-0.5)*10*k, (Math.random()-0.5)*10*k);
  }
  function stepThrow(dt){
    if(game.gid()!==throwGid){throwing=false;return;}
    world.step(1/120, dt, 10);
    meshes.forEach(function(d,i){
      var b=bodies[i];if(!b)return;
      d.position.set(b.position.x,b.position.y,b.position.z);
      d.quaternion.set(b.quaternion.x,b.quaternion.y,b.quaternion.z,b.quaternion.w);
    });
    throwT+=dt;
    var calm=bodies.every(function(b){return game.settled(b);});
    throwStill=calm?throwStill+dt:0;
    if(throwStill<=0.3&&throwT<8)return;
    var faces=meshes.map(function(d){return game.topFace(d);});
    var cocked=faces.findIndex(function(f){return f.dot<UP_LIMIT;});
    if(cocked>=0&&throwTries<4&&throwT<8){
      throwTries++;throwStill=0;
      nudge(bodies[cocked]);
      return;
    }
    throwing=false;
    var vals=faces.map(function(f){return f.val;});
    var done=throwOrder?game.finishOrder(throwPl, vals[0], vals[1], throwGid):game.finishRoll(throwPl, vals[0], vals[1], throwGid);
    if(done&&done.catch)done.catch(function(err){console.error(err);});
  }
  function abortThrow(){
    var order=throwOrder;
    throwing=false;
    throwInput=null;
    meshes.forEach(function(d,i){
      if(d.parent!==ctx.tableRoot)ctx.tableRoot.attach(d);
      d.scale.set(1,1,1);
      d.userData.held=false;
      d.position.y=game.tileTop+game.die;
      game.sync(i, null);
    });
    if(game.abort)game.abort(order);
  }
  function endOffer(){
    floated=false;
    offerFrom=null;
    hideGlow();
    if(holding||throwing||awaiting||(game.busy&&game.busy()))return;
    meshes.forEach(function(d,i){
      if(d.parent!==ctx.tableRoot)ctx.tableRoot.attach(d);
      d.scale.set(1,1,1);
      d.userData.held=false;
      d.position.y=game.tileTop+game.die;
      game.sync(i, null);
    });
  }
  function floatDice(pl){
    if(!floated){
      floated=true;
      offerFrom=meshes.map(function(d){return d.position.clone();});
      offerAt=performance.now();
      park();
      showGlow(pl);
    }
    var now=performance.now();
    var k=reduced()?1:Math.min(1,(now-offerAt)/400);
    var e=ease(k);
    meshes.forEach(function(d,i){
      var to=spot(pl, i, 0.16, now);
      if(k<1)d.position.lerpVectors(offerFrom[i], to, e);
      else d.position.copy(to);
    });
    glowPulse();
  }

  root.dice={
    LINEAR:LINEAR,
    ANGULAR:ANGULAR,
    cocked:function(dot){return dot<UP_LIMIT;},
    audit:function(boardScale, span){
      var L=layout(boardScale||1, span||15.6, 0.12);
      return {gap:L.gap, inner:L.inner, clearance:L.clearance};
    },
    hasLaunch:function(){return !!pending;},
    takeLaunch:function(){
      var fn=pending;
      pending=null;
      awaiting=false;
      return fn;
    },
    selfCheck:function(){
      if(!world||!ground)return {ok:false, reason:'no world'};
      if(throwing||installed||holding)return {ok:false, reason:'busy'};
      var before=world.bodies.length, mid=0, groundGone=false, railsGone=false;
      try{
        install();
        mid=world.bodies.length;
        groundGone=!hasBody(ground);
        railsGone=rails.length===4&&rails.every(function(b){return !hasBody(b);});
      }finally{
        clearWalls();
      }
      var after=world.bodies.length;
      return {
        ok:groundGone&&railsGone&&mid>before&&after===before&&hasBody(ground)&&rails.every(hasBody),
        before:before, mid:mid, after:after
      };
    }
  };

  root.dice.attach=function(next){
    if(ctx||!next||!next.dice)return;
    ctx=next;
    game=next.dice;
    world=next.world;
    ground=game.ground;
    rails=game.rails||[];
    meshes=game.meshes||[];
    bodies=game.bodies||[];
    if(!world||!meshes.length)return;
    var geo=new THREE.BoxGeometry(game.die*2*1.22, game.die*2*1.22, game.die*2*1.22);
    glowMat=new THREE.MeshBasicMaterial({
      color:0xffffff, transparent:true, opacity:0.42,
      depthWrite:false, blending:THREE.AdditiveBlending
    });
    glows=meshes.map(function(){
      var m=new THREE.Mesh(geo, glowMat);
      m.name='xr-die-glow';
      m.visible=false;
      return m;
    });
    listen();
  };

  root.dice.end=function(){
    var wasThrow=throwing, order=throwOrder;
    if(holding)release(false);
    throwing=false;
    awaiting=false;
    pending=null;
    floated=false;
    offerFrom=null;
    hideGlow();
    hintMode='';
    if(root.pointer)root.pointer.holdingDice=false;
    clearWalls();
    if(wasThrow&&game&&game.abort)game.abort(order);
  };

  root.dice.tick=function(dt){
    if(!root.ownsSession||!game||!world)return;
    dt=dt||0.016;
    var ready=root.placement&&root.placement.ready;
    if(throwing&&!ready)abortThrow();
    if(ready||throwing)install();
    else if(!game.busy||!game.busy())clearWalls();
    if(!ready){
      hintMode='';
      if(holding)release(false);
      return;
    }
    if(awaiting&&game.phase()!=='rolling'&&!(game.busy&&game.busy()))awaiting=false;
    if(throwing){stepThrow(dt);return;}
    if(holding){
      if(!squeezed(hold.controller)||!game.roller())release(!!game.roller());
      else followHold();
      return;
    }
    var pl=game.roller();
    if(!pl){
      if(floated&&!awaiting)endOffer();
      if(!awaiting)hintsFor('locked');
      return;
    }
    var hand=grabber();
    if(hand){beginHold(hand, pl);return;}
    floatDice(pl);
    hintsFor('throw');
  };
})(globalThis.CorhavenXR=globalThis.CorhavenXR||{});
