/* Keycap labels that sit 2 cm above the controller buttons for the current screen. */
(function(root){
  var ctx=null,entries=[],shown='',fade=0;
  var _eye=new THREE.Vector3(),_pos=new THREE.Vector3(),_up=new THREE.Vector3(),_to=new THREE.Vector3();

  function handsOn(){return !!(root.hands&&root.hands.using&&root.hands.using());}
  function pinchWord(){
    var I=globalThis.CorhavenI18n;
    return I&&I.t?I.t('xrPinch'):'Pinch';
  }
  function mark(action,left){
    if(handsOn()){
      if(action==='select'||action==='grab'||action==='settings')return pinchWord();
      return '';
    }
    if(action==='confirm')return left?'X':'A';
    if(action==='back')return left?'Y':'B';
    if(action==='select')return 'Trig';
    if(action==='grab')return 'Grip';
    if(action==='navigate')return 'Stick';
    if(action==='settings')return '☰';
    if(action==='secondary')return left?'A':'X';
    return '';
  }
  function hostHand(action,left){
    if(handsOn()&&action==='settings')return left?'right':'left';
    if(action==='settings')return 'left';
    if(action==='secondary')return left?'right':'left';
    return left?'left':'right';
  }
  function localOffset(action,hand){
    var sign=hand==='left'?-1:1;
    var spot={
      select:[0,0.012,-0.02],
      grab:[0,-0.004,0.03],
      confirm:[0.018*sign,0.02,0.028],
      back:[0.018*sign,0.036,0.042],
      navigate:[-0.016*sign,0.026,0.018],
      settings:[0,0.03,0.05],
      secondary:[0.018*sign,0.02,0.028]
    }[action]||[0,0.02,0];
    return new THREE.Vector3(spot[0],spot[1]+0.02,spot[2]);
  }
  function roundRect(g,x,y,w,h,r){
    g.beginPath();
    g.moveTo(x+r,y);
    g.arcTo(x+w,y,x+w,y+h,r);
    g.arcTo(x+w,y+h,x,y+h,r);
    g.arcTo(x,y+h,x,y,r);
    g.arcTo(x,y,x+w,y,r);
    g.closePath();
  }
  function makeLabel(letter,word){
    var canvas=document.createElement('canvas');
    canvas.width=640;canvas.height=160;
    var g=canvas.getContext('2d');
    g.clearRect(0,0,640,160);
    g.fillStyle='#E6EDF4';
    roundRect(g,16,28,132,104,18);
    g.fill();
    g.fillStyle='#14181E';
    g.font='700 '+(letter.length>5?28:letter.length>3?36:52)+'px "Libertinus Sans",sans-serif';
    g.textAlign='center';g.textBaseline='middle';
    g.fillText(letter,82,80);
    g.fillStyle='#F4F7FA';
    g.font='600 46px "Libertinus Sans",sans-serif';
    g.textAlign='left';
    g.fillText(word,176,80);
    var tex=new THREE.CanvasTexture(canvas);
    tex.needsUpdate=true;
    var mesh=new THREE.Mesh(
      new THREE.PlaneGeometry(0.16,0.04),
      new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,side:THREE.DoubleSide})
    );
    mesh.visible=false;
    ctx.scene.add(mesh);
    return {mesh:mesh,link:new root.ControllerAttached(mesh),action:''};
  }
  function clear(){
    entries.forEach(function(entry){
      entry.link.setHost(null);
      if(entry.mesh.parent)entry.mesh.parent.remove(entry.mesh);
      if(entry.mesh.material.map)entry.mesh.material.map.dispose();
      entry.mesh.material.dispose();
      entry.mesh.geometry.dispose();
    });
    entries=[];
  }
  function leftHanded(){
    try{return localStorage.getItem('corhaven-xr-hand')==='left';}catch(e){return false;}
  }
  function gripFor(hand){
    var list=ctx.getControllers?ctx.getControllers()||[]:[];
    var found=null;
    list.forEach(function(controller){
      var input=controller.userData&&controller.userData.inputSource;
      if(input&&input.handedness===hand)found=controller.userData.grip||controller;
    });
    return found;
  }

  root.hints={
    attach:function(next){ctx=next;},
    show:function(set){
      if(!ctx)return;
      var key=JSON.stringify(set||{})+'|'+(handsOn()?'hand':'pad');
      if(key===shown)return;
      shown=key;
      clear();
      if(!set)return;
      var left=leftHanded();
      Object.keys(set).forEach(function(action){
        if(!set[action])return;
        var letter=mark(action,left);
        if(!letter)return;
        var entry=makeLabel(letter,set[action]);
        entry.action=action;
        entry.hand=hostHand(action,left);
        entries.push(entry);
      });
    },
    tick:function(camera){
      if(!ctx||!entries.length||!camera)return;
      var grip=gripFor('right')||gripFor('left');
      var target=1;
      if(grip){
        grip.getWorldPosition(_pos);
        camera.getWorldPosition(_eye);
        _to.copy(_eye).sub(_pos);
        var dist=_to.length();
        _up.set(0,1,0).transformDirection(grip.matrixWorld);
        if(handsOn())target=dist<0.8?1:0;
        else{
          var raised=_up.angleTo(_to)<0.95&&dist<0.75&&_pos.y<_eye.y-0.02;
          target=raised?1:0;
        }
      }else target=0;
      fade+=(target-fade)*0.18;
      entries.forEach(function(entry){
        var host=gripFor(entry.hand);
        entry.link.setHost(host,localOffset(entry.action,entry.hand));
        entry.mesh.material.opacity=fade;
        entry.mesh.visible=fade>0.04&&!!host;
        if(entry.mesh.visible)entry.link.face(_eye);
      });
    }
  };
})(globalThis.CorhavenXR=globalThis.CorhavenXR||{});
