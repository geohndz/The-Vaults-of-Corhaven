/* Phase 5: turn track, herald band, and tab toasts. They follow the head lazily.
   The match still owns the queues. This layer only draws what the game is showing. */
(function(root){
  var SANS='"Libertinus Sans",sans-serif';
  var SERIF='"Libertinus Serif",Georgia,serif';
  var CINDER='cinder,sans-serif';
  var settings={
    deadzoneYaw:25,
    deadzonePitch:15,
    followSeconds:0.35,
    heraldDistance:2,
    toastDistance:1.6,
    toastYaw:28,
    toastPitch:8,
    toastYawDice:48,
    trackDistance:1.6,
    trackYaw:0,
    trackPitch:18,
    trackPlace:'follow',
    chime:0.12,
    dim:0.35
  };
  var ctx=null, game=null, audio=null, lastCam=null;
  var track=null, herald=null, toasts=null, dim=null;
  var trackFollow=null, heraldFollow=null, toastFollow=null;
  var trackPlate=null, heraldPlate=null;
  var toastPlates=[];
  var shown=null, arrive=0, trackSig='', heraldItem=null, heraldAt=0, heraldLeave=0;
  var toastItems=[];
  var portraits={};
  var _local=new THREE.Vector3(), _world=new THREE.Vector3(), _eye=new THREE.Vector3();

  function reduced(){
    if(root.ownsSession&&root.settings&&root.settings.get&&root.settings.get().reduced)return true;
    return !!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function plate(w,h,pw,ph,name){
    var canvas=document.createElement('canvas');
    canvas.width=w; canvas.height=h;
    var tex=new THREE.CanvasTexture(canvas);
    tex.anisotropy=4;
    var mat=new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,fog:false});
    var mesh=new THREE.Mesh(new THREE.PlaneGeometry(pw,ph), mat);
    mesh.name=name;
    mesh.frustumCulled=false;
    mesh.renderOrder=12;
    return {mesh:mesh, canvas:canvas, g:canvas.getContext('2d'), tex:tex};
  }
  function diamond(g,x,y,r){
    g.beginPath();
    g.moveTo(x,y-r);
    g.lineTo(x+r,y);
    g.lineTo(x,y+r);
    g.lineTo(x-r,y);
    g.closePath();
  }
  function portrait(src){
    if(!src)return null;
    if(portraits[src])return portraits[src].complete?portraits[src]:null;
    var img=new Image();
    img.onload=function(){trackSig='';if(track)track.userData.drew='';};
    img.src=src;
    portraits[src]=img;
    return null;
  }
  function ease(k){return 1-Math.pow(1-Math.max(0,Math.min(1,k)),3);}

  function drawTrack(view, spin){
    var p=trackPlate, g=p.g, w=p.canvas.width, h=p.canvas.height;
    g.clearRect(0,0,w,h);
    if(!view||!view.rows||!view.rows.length){p.tex.needsUpdate=true;return;}
    var rows=view.rows, n=rows.length;
    var y=148;
    g.strokeStyle='rgba(154,171,188,.7)';
    g.lineWidth=3;
    g.beginPath();
    g.moveTo(70,y); g.lineTo(w-70,y); g.stroke();
    var span=w-220, step=n>1?span/(n-1):0, x0=n>1?110:w/2;
    rows.forEach(function(row,i){
      var x=x0+step*i;
      var r=row.active?86:46;
      if(row.active){
        var glow=g.createRadialGradient(x,y,10,x,y,150);
        glow.addColorStop(0, row.cloth||'#9AABBC');
        glow.addColorStop(1,'rgba(0,0,0,0)');
        g.globalAlpha=0.35;
        g.fillStyle=glow;
        g.beginPath(); g.arc(x,y,150,0,Math.PI*2); g.fill();
        g.globalAlpha=1;
      }
      g.save();
      g.translate(x,y);
      var turn=row.active?spin:0;
      g.rotate(turn);
      diamond(g,0,0,r);
      g.fillStyle=row.finished?'#2C333C':(row.cloth||'#9AABBC');
      g.fill();
      g.lineWidth=row.you||row.active?6:3;
      g.strokeStyle=row.active||row.you?'#E6EDF4':'#9AABBC';
      g.stroke();
      var img=portrait(row.portrait);
      if(img){
        g.save();
        g.clip();
        g.rotate(-turn);
        g.drawImage(img,-r,-r,r*2,r*2);
        g.restore();
      }
      g.save();
      g.rotate(-turn);
      if(img){
        g.fillStyle='rgba(20,24,30,0.82)';
        g.beginPath();
        g.arc(0, r*0.55, Math.max(10, r*0.26), 0, Math.PI*2);
        g.fill();
        g.fillStyle='#F4F7FA';
        g.font='700 '+(row.active?22:16)+'px '+SANS;
      }else{
        g.fillStyle='#F4F7FA';
        g.font=(row.active?'700 42px ':'700 28px ')+SANS;
      }
      g.textAlign='center'; g.textBaseline='middle';
      g.fillText(row.letter||'', 0, img?r*0.55:2);
      g.restore();
      g.restore();
      if(row.next){
        g.fillStyle='#9AABBC';
        g.font='600 22px '+SANS;
        g.textAlign='center'; g.textBaseline='bottom';
        g.fillText(view.next||'Next', x, y-r-10);
      }
      if(row.you){
        g.fillStyle='#E6EDF4';
        var tag=view.you||'You';
        g.font='700 20px '+SANS;
        var tw=g.measureText(tag).width+28;
        g.beginPath();
        g.moveTo(x-tw/2+8, y+r+16);
        g.lineTo(x+tw/2-8, y+r+16);
        g.lineTo(x+tw/2, y+r+30);
        g.lineTo(x+tw/2-8, y+r+44);
        g.lineTo(x-tw/2+8, y+r+44);
        g.lineTo(x-tw/2, y+r+30);
        g.closePath();
        g.fill();
        g.fillStyle='#14181E';
        g.textAlign='center'; g.textBaseline='middle';
        g.fillText(tag, x, y+r+30);
      }
      if(row.active){
        g.fillStyle='#E6EDF4';
        g.font='600 32px '+SANS;
        g.textAlign='center'; g.textBaseline='top';
        g.fillText(row.name||'', x, 268);
        var meta=[row.detail||'', row.place||''].filter(Boolean).join('  ·  ');
        if(meta){
          g.fillStyle='#E8EEF4';
          g.font='400 22px '+SANS;
          g.fillText(meta, x, 312);
        }
      }
    });
    if(spin>0){
      var active=rows.filter(function(row){return row.active;})[0];
      var ai=rows.indexOf(active);
      if(ai>=0){
        var ax=x0+step*ai;
        var k=spin/ (Math.PI*2);
        g.globalAlpha=Math.max(0,1-k);
        g.strokeStyle='#E6EDF4';
        g.lineWidth=3;
        g.save(); g.translate(ax,y); g.rotate(Math.PI/4);
        g.strokeRect(-40-k*70,-40-k*70,80+k*140,80+k*140);
        g.strokeStyle=active.cloth||'#9AABBC';
        g.strokeRect(-24-k*100,-24-k*100,48+k*200,48+k*200);
        g.restore();
        for(var s=0;s<8;s++){
          var ang=s/8*Math.PI*2;
          var dist=30+k*90;
          diamond(g, ax+Math.cos(ang)*dist, y+Math.sin(ang)*dist, 5);
          g.fillStyle='#E6EDF4';
          g.fill();
        }
        g.globalAlpha=1;
      }
    }
    p.tex.needsUpdate=true;
  }

  function drawHerald(item, age, leaving){
    var p=heraldPlate, g=p.g, w=p.canvas.width, h=p.canvas.height;
    g.clearRect(0,0,w,h);
    if(!item){p.tex.needsUpdate=true;return;}
    var open=reduced()?1:ease(Math.min(1,(age-120)/420));
    var line=reduced()?1:ease(Math.min(1,age/450));
    var leave=leaving?ease(Math.min(1,leaving/560)):0;
    var alpha=1-leave;
    g.globalAlpha=alpha;
    var bandH=(h*0.72)*open;
    var grad=g.createLinearGradient(0,0,w,0);
    grad.addColorStop(0,'rgba(5,6,8,0)');
    grad.addColorStop(0.18,'rgba(5,6,8,.9)');
    grad.addColorStop(0.82,'rgba(5,6,8,.9)');
    grad.addColorStop(1,'rgba(5,6,8,0)');
    g.fillStyle=grad;
    g.fillRect(0,(h-bandH)/2,w,bandH);
    if(item.cloth){
      g.globalAlpha=alpha*0.22;
      var wash=g.createRadialGradient(w/2,h/2,10,w/2,h/2,w*0.28);
      wash.addColorStop(0,item.cloth);
      wash.addColorStop(1,'rgba(0,0,0,0)');
      g.fillStyle=wash;
      g.fillRect(0,0,w,h);
      g.globalAlpha=alpha;
    }
    g.strokeStyle='#E6EDF4';
    g.lineWidth=2;
    g.globalAlpha=alpha*line;
    g.beginPath();
    g.moveTo(w*(0.5-0.44*line),(h-bandH)/2);
    g.lineTo(w*(0.5+0.44*line),(h-bandH)/2);
    g.moveTo(w*(0.5-0.44*line),(h+bandH)/2);
    g.lineTo(w*(0.5+0.44*line),(h+bandH)/2);
    g.stroke();
    g.globalAlpha=alpha;
    var notch=reduced()?1:ease(Math.min(1,Math.max(0,(age-300)/400)));
    g.save();
    g.translate(w/2,(h-bandH)/2);
    g.rotate(Math.PI/4);
    g.scale(notch,notch);
    g.fillStyle='#14181E';
    g.fillRect(-14,-14,28,28);
    g.strokeStyle='#E6EDF4';
    g.lineWidth=3;
    g.strokeRect(-14,-14,28,28);
    g.fillStyle='#E6EDF4';
    g.fillRect(-6,-6,12,12);
    g.restore();
    var title=String(item.title||'');
    var letters=!item.num&&title.length&&title.length<=16;
    var titleY=h*0.46;
    g.textAlign='center'; g.textBaseline='middle';
    if(item.eyebrow){
      var eyeK=reduced()?1:ease(Math.min(1,Math.max(0,(age-380)/380)));
      g.globalAlpha=alpha*eyeK;
      g.fillStyle=item.cloth||'#9AABBC';
      g.font='600 22px '+SANS;
      g.fillText(item.eyebrow.toUpperCase(), w/2, h*0.28+(1-eyeK)*24);
      g.globalAlpha=alpha;
    }
    g.fillStyle='#E6EDF4';
    if(item.num){
      g.font='700 84px '+SANS;
      var nk=reduced()?1:ease(Math.min(1,Math.max(0,(age-430)/380)));
      g.globalAlpha=alpha*nk;
      g.fillText(title, w/2, titleY+(1-nk)*28);
    }else if(letters){
      g.font='400 64px '+CINDER;
      var total=g.measureText(title).width;
      var pen=w/2-total/2;
      for(var i=0;i<title.length;i++){
        var ch=title[i];
        var cw=g.measureText(ch).width;
        var lk=reduced()?1:ease(Math.min(1,Math.max(0,(age-430-i*45)/520)));
        g.globalAlpha=alpha*lk;
        g.fillText(ch, pen+cw/2, titleY+(1-lk)*36);
        pen+=cw;
      }
    }else{
      g.font='400 64px '+CINDER;
      var tk=reduced()?1:ease(Math.min(1,Math.max(0,(age-430)/380)));
      g.globalAlpha=alpha*tk;
      g.fillText(title, w/2, titleY+(1-tk)*28);
    }
    if(item.sub){
      var mk=reduced()?1:ease(Math.min(1,Math.max(0,(age-700)/380)));
      g.globalAlpha=alpha*mk;
      g.fillStyle='#E8EEF4';
      g.font='400 28px '+SERIF;
      g.fillText(item.sub, w/2, h*0.7+(1-mk)*24);
    }
    g.globalAlpha=1;
    p.tex.needsUpdate=true;
  }

  function drawToast(plateMesh, item, age, leaving){
    var g=plateMesh.g, w=plateMesh.canvas.width, h=plateMesh.canvas.height;
    g.clearRect(0,0,w,h);
    if(!item){plateMesh.tex.needsUpdate=true;return;}
    var slide=reduced()?1:ease(Math.min(1,age/300));
    var leave=leaving?ease(Math.min(1,leaving/300)):0;
    g.globalAlpha=(1-leave)*slide;
    g.fillStyle='rgba(5,6,8,.88)';
    g.fillRect(36,18,w-52,h-36);
    g.strokeStyle='rgba(154,171,188,.45)';
    g.lineWidth=2;
    g.strokeRect(36,18,w-52,h-36);
    var sweep=reduced()?1:ease(Math.min(1,Math.max(0,(age-80)/420)));
    g.strokeStyle='#E6EDF4';
    g.beginPath();
    g.moveTo(36,18);
    g.lineTo(36+(w-52)*sweep,18);
    g.stroke();
    g.save();
    g.translate(78,h/2);
    g.rotate(Math.PI/4 + (reduced()?0:(1-ease(Math.min(1,age/400)))*Math.PI));
    g.fillStyle=item.cloth||'#9AABBC';
    g.fillRect(-16,-16,32,32);
    g.strokeStyle='#E6EDF4';
    g.lineWidth=3;
    g.strokeRect(-16,-16,32,32);
    g.restore();
    g.fillStyle='#E6EDF4';
    g.font='600 28px '+SANS;
    g.textAlign='left'; g.textBaseline='middle';
    g.fillText(item.title||'', 118, item.sub?h*0.4:h/2);
    if(item.sub){
      g.fillStyle='#A9B6C4';
      g.font='400 20px '+SANS;
      g.fillText(item.sub, 118, h*0.68);
    }
    var hold=item.hold||5000;
    var left=Math.max(0,1-age/hold);
    g.globalAlpha=(1-leave);
    g.fillStyle=item.cloth||'#9AABBC';
    g.fillRect(36,h-16,(w-52)*left,3);
    g.globalAlpha=1;
    plateMesh.tex.needsUpdate=true;
  }

  function chime(object){
    if(!game||!game.hear||!game.hear())return;
    if(!(settings.chime>0)||!object)return;
    try{chimeAt(object);}catch(e){}
  }
  function chimeAt(object){
    var Ctx=window.AudioContext||window.webkitAudioContext;
    if(!Ctx)return;
    if(!audio)audio=new Ctx();
    if(audio.state==='suspended')audio.resume();
    var t=audio.currentTime;
    var o=audio.createOscillator(), gain=audio.createGain(), panner=audio.createPanner();
    panner.panningModel='HRTF';
    panner.distanceModel='inverse';
    panner.refDistance=1.2;
    object.getWorldPosition(_world);
    if(panner.positionX){
      panner.positionX.value=_world.x;
      panner.positionY.value=_world.y;
      panner.positionZ.value=_world.z;
    }else panner.setPosition(_world.x,_world.y,_world.z);
    if(lastCam){
      lastCam.getWorldPosition(_eye);
      lastCam.getWorldQuaternion(_inv);
      _fwd.set(0,0,-1).applyQuaternion(_inv);
      _up.set(0,1,0).applyQuaternion(_inv);
      var L=audio.listener;
      if(L.positionX){
        L.positionX.value=_eye.x; L.positionY.value=_eye.y; L.positionZ.value=_eye.z;
        L.forwardX.value=_fwd.x; L.forwardY.value=_fwd.y; L.forwardZ.value=_fwd.z;
        L.upX.value=_up.x; L.upY.value=_up.y; L.upZ.value=_up.z;
      }else{
        L.setPosition(_eye.x,_eye.y,_eye.z);
        L.setOrientation(_fwd.x,_fwd.y,_fwd.z,_up.x,_up.y,_up.z);
      }
    }
    o.type='triangle';
    o.frequency.setValueAtTime(494,t);
    o.frequency.exponentialRampToValueAtTime(740,t+0.09);
    gain.gain.setValueAtTime(0.0001,t);
    gain.gain.exponentialRampToValueAtTime(settings.chime,t+0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001,t+0.28);
    o.connect(gain); gain.connect(panner); panner.connect(audio.destination);
    o.start(t); o.stop(t+0.3);
  }
  var _inv=new THREE.Quaternion(), _fwd=new THREE.Vector3(), _up=new THREE.Vector3();

  function placeTrack(cam){
    var board=settings.trackPlace==='board'&&root.placement&&root.placement.ready&&ctx&&ctx.tableRoot;
    track.visible=!!(shown&&shown.rows&&shown.rows.length);
    if(!track.visible)return;
    if(!board)return;
    var root3=ctx.tableRoot;
    var half=(ctx.boardSpan||15.6)/2;
    cam.getWorldPosition(_eye);
    _local.copy(_eye);
    root3.worldToLocal(_local);
    _local.y=0;
    if(_local.lengthSq()<1e-6)_local.set(0,0,1);
    _local.normalize().multiplyScalar(-half);
    var s=root3.scale.x||1;
    _local.y=0.42/s;
    root3.localToWorld(_world.copy(_local));
    track.position.copy(_world);
    trackFollow.face(cam);
  }

  root.hud={
    settings:settings,
    blocksDice:function(){
      if(root.pointer&&root.pointer.holdingDice)return true;
      return !!(game&&game.diceBusy&&game.diceBusy());
    },
    showHerald:function(item){
      if(item&&game&&game.cloth&&item.h!=null)item.cloth=game.cloth(item.h);
      heraldItem=item;
      heraldAt=performance.now();
      heraldLeave=0;
      herald.group.visible=true;
      if(!item||!item.quiet)chime(herald.group);
      drawHerald(item,0,0);
    },
    showToast:function(item){
      if(item&&game&&game.cloth&&item.h!=null)item.cloth=game.cloth(item.h);
      toastItems.unshift({item:item, at:performance.now(), leave:0});
      toastItems=toastItems.slice(0,3);
      toasts.visible=true;
      if(!item||!item.quiet)chime(toasts);
    },
    leave:function(channel, item){
      if(channel==='herald'){if(heraldItem)heraldLeave=performance.now();return;}
      toastItems.forEach(function(entry){
        if(!entry.leave&&(!item||entry.item===item))entry.leave=performance.now();
      });
    },
    clear:function(){
      heraldItem=null; heraldLeave=0; toastItems=[];
      if(herald&&herald.group)herald.group.visible=false;
      if(toasts)toasts.visible=false;
      if(dim)dim.visible=false;
    },
    snap:function(){
      if(trackFollow)trackFollow.snap();
      if(heraldFollow)heraldFollow.snap();
      if(toastFollow)toastFollow.snap();
    }
  };

  root.hud.attach=function(next){
    if(ctx||!next)return;
    ctx=next;
    game=next.hud||null;
    track=new THREE.Group(); track.name='xr-track';
    herald={group:new THREE.Group()}; herald.group.name='xr-herald';
    toasts=new THREE.Group(); toasts.name='xr-toasts';
    trackPlate=plate(1500,420,1.5,0.42,'xr-track-plate');
    heraldPlate=plate(1680,420,2.1,0.52,'xr-herald-plate');
    track.add(trackPlate.mesh);
    herald.group.add(heraldPlate.mesh);
    for(var i=0;i<3;i++){
      var tp=plate(760,200,0.76,0.2,'xr-toast-'+i);
      tp.mesh.position.y=-i*0.18;
      tp.mesh.visible=false;
      toasts.add(tp.mesh);
      toastPlates.push(tp);
    }
    dim=new THREE.Mesh(
      new THREE.SphereGeometry(8,12,8),
      new THREE.MeshBasicMaterial({color:0x050608,transparent:true,opacity:settings.dim,side:THREE.BackSide,depthWrite:false,fog:false})
    );
    dim.name='xr-dim';
    dim.visible=false;
    dim.renderOrder=1;
    trackFollow=new root.LazyFollow(track, function(){
      return {distance:settings.trackDistance, yaw:settings.trackYaw, pitch:settings.trackPitch,
        deadzoneYaw:settings.deadzoneYaw, deadzonePitch:settings.deadzonePitch, followSeconds:settings.followSeconds};
    });
    heraldFollow=new root.LazyFollow(herald.group, function(){
      return {distance:settings.heraldDistance, yaw:0, pitch:0,
        deadzoneYaw:settings.deadzoneYaw, deadzonePitch:settings.deadzonePitch, followSeconds:settings.followSeconds};
    });
    toastFollow=new root.LazyFollow(toasts, function(){
      return {distance:settings.toastDistance, yaw:root.hud.blocksDice()?settings.toastYawDice:settings.toastYaw, pitch:settings.toastPitch,
        deadzoneYaw:settings.deadzoneYaw, deadzonePitch:settings.deadzonePitch, followSeconds:settings.followSeconds};
    });
    track.visible=herald.group.visible=toasts.visible=false;
    ctx.scene.add(track, herald.group, toasts, dim);
  };

  root.hud.end=function(){
    root.hud.clear();
    if(track)track.visible=false;
    trackSig=''; shown=null; arrive=0;
  };

  root.hud.tick=function(cam, dt){
    if(!root.ownsSession||!ctx||!cam)return;
    lastCam=cam;
    dt=dt||0.016;
    var view=game&&game.track?game.track():null;
    var sig=view?JSON.stringify(view):'';
    var active=view&&view.rows?view.rows.filter(function(row){return row.active;})[0]:null;
    var activeH=active?active.h:null;
    if(sig!==trackSig){
      if(shown&&activeH!==(shown._active))arrive=reduced()?0:780;
      trackSig=sig;
      if(view)view._active=activeH;
      shown=view;
    }
    if(arrive>0)arrive=Math.max(0,arrive-dt*1000);
    var spin=arrive>0?(1-arrive/780)*Math.PI*2:0;
    if(trackSig&&(arrive>0||trackPlate.tex&&track.userData.drew!==trackSig)){
      drawTrack(shown, spin);
      track.userData.drew=arrive>0?'':trackSig;
    }
    var onBoard=settings.trackPlace==='board'&&root.placement&&root.placement.ready;
    track.scale.setScalar(onBoard?0.5:1);
    if(!onBoard&&trackFollow)trackFollow.tick(cam, dt);
    placeTrack(cam);
    var now=performance.now();
    var cover=root.hud.blocksDice();
    if(heraldItem){
      var age=now-heraldAt;
      var leaving=heraldLeave?now-heraldLeave:0;
      if(leaving>560){heraldItem=null;heraldLeave=0;herald.group.visible=false;}
      else{
        herald.group.visible=!cover;
        if(age<1200||leaving)drawHerald(heraldItem, age, leaving);
      }
    }
    if(dim){
      dim.visible=!!(heraldItem&&herald.group.visible);
      if(dim.visible){
        cam.getWorldPosition(dim.position);
        dim.material.opacity=settings.dim;
      }
    }
    if(heraldFollow)heraldFollow.tick(cam, dt);
    toastItems=toastItems.filter(function(entry){return !(entry.leave&&now-entry.leave>300);});
    toasts.visible=toastItems.length>0;
    toastPlates.forEach(function(tp,i){
      var entry=toastItems[i];
      tp.mesh.visible=!!entry;
      tp.mesh.position.y=-i*0.18;
      if(!entry)return;
      var age=now-entry.at;
      var slide=reduced()?0:(1-ease(Math.min(1,age/300)))*0.16;
      tp.mesh.position.x=slide;
      if(age<700||entry.leave||Math.floor(age/100)!==tp.mesh.userData.tick){
        drawToast(tp, entry.item, age, entry.leave?now-entry.leave:0);
        tp.mesh.userData.tick=Math.floor(age/100);
      }
    });
    if(toastFollow)toastFollow.tick(cam, dt);
  };
})(globalThis.CorhavenXR=globalThis.CorhavenXR||{});
