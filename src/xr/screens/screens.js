/* World-locked pre-match screens. The match still owns the actions. */
(function(root){
  var SANS='"Libertinus Sans",sans-serif';
  var SERIF='"Libertinus Serif",Georgia,serif';
  var CINDER='cinder,sans-serif';
  var ctx=null, flow=null;
  var screen='none', view=null, settingsOpen=false;
  var skinOpen=false, skinShown=0, skinKey='classic', skinArmed='classic';
  var aboutScroll=0, focus=0, openedAt=0, minText=99, live=[];
  var lastPickAt=0, lastPickId='', lastSig='', dt=0.016, shownFade=1;
  var plates=[], images={};
  var title, tabs, modes=[], kingdoms=[], foot, settingsPlate, leavePlate, aboutPlate, joinPlate, winPlate, loadMove;
  var arc, loadRoot, loadMesh, loadCanvas, loadTex;
  var locks={};

  function t(key){
    var I=globalThis.CorhavenI18n;
    return I&&I.t?I.t(key):key;
  }
  function reduced(){
    if(root.settings&&root.settings.get&&root.settings.get().reduced)return true;
    return !!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function ease(u){u=Math.max(0,Math.min(1,u));return 1-Math.pow(1-u,3);}
  function img(url){
    if(images[url])return images[url];
    var el=new Image();
    el.onload=function(){el._ok=true;lastSig='';};
    el.src=url;
    images[url]=el;
    return el;
  }

  function roundPath(g,x,y,w,h,r){
    g.beginPath();
    g.moveTo(x+r,y);
    g.arcTo(x+w,y,x+w,y+h,r);
    g.arcTo(x+w,y+h,x,y+h,r);
    g.arcTo(x,y+h,x,y,r);
    g.arcTo(x,y,x+w,y,r);
    g.closePath();
  }
  function canvasFor(w,h){
    var cw=Math.max(640,Math.min(2048,Math.round(w*1300)));
    var ch=Math.max(280,Math.round(cw*(h/w)));
    var canvas=document.createElement('canvas');
    canvas.width=cw;canvas.height=ch;
    var tex=new THREE.CanvasTexture(canvas);
    tex.anisotropy=8;
    return {canvas:canvas,tex:tex,cw:cw,ch:ch};
  }
  function makeMesh(w,h,tex){
    var mesh=new THREE.Mesh(
      new THREE.PlaneGeometry(w,h),
      new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,side:THREE.DoubleSide,fog:false})
    );
    mesh.renderOrder=8;
    return mesh;
  }
  function plate(name,w,h,withBack){
    var face=canvasFor(w,h);
    var group=new THREE.Group();
    group.name=name;
    group.visible=false;
    var mesh=makeMesh(w,h,face.tex);
    mesh.name=name+'-face';
    group.add(mesh);
    var item={
      group:group, fill:mesh, mesh:mesh, width:w, height:h,
      canvas:face.canvas, tex:face.tex, cw:face.cw, ch:face.ch,
      hits:[], hotId:null, pressed:false, house:-1,
      setHot:function(hot,pressed,id){
        var next=hot?(id||''):'';
        var down=!!(hot&&pressed);
        if(item.hotId===next&&item.pressed===down)return;
        item.hotId=next;item.pressed=down;lastSig='';
      },
      onPick:function(id){route(id);}
    };
    if(withBack){
      var back=canvasFor(w,h);
      var backMesh=makeMesh(w,h,back.tex);
      backMesh.rotation.y=Math.PI;
      backMesh.name=name+'-back';
      group.add(backMesh);
      item.back=backMesh;
      item.backCanvas=back.canvas;
      item.backTex=back.tex;
      item.backCw=back.cw;
      item.backCh=back.ch;
    }
    ctx.scene.add(group);
    root.uiPanels=root.uiPanels||[];
    root.uiPanels.push(item);
    plates.push(item);
    return item;
  }

  function fontPx(p,metersTall){
    if(metersTall*100<minText)minText=metersTall*100;
    return Math.max(20,Math.round(metersTall/p.width*p.cw));
  }
  function bodyM(distance){return 0.02*distance;}
  function titleM(distance){return 0.04*distance;}
  function rectPx(p,x,y,w,h){
    var pw=w/p.width*p.cw, ph=h/p.height*p.ch;
    return {
      px:(x/p.width+0.5)*p.cw-pw/2,
      py:(0.5-y/p.height)*p.ch-ph/2,
      pw:pw, ph:ph
    };
  }
  function pushHit(p,id,x,y,w,h){
    var hit={id:id,x0:x-w/2,x1:x+w/2,y0:y-h/2,y1:y+h/2,w:w,h:h};
    p.hits.push(hit);
    live.push(hit);
  }
  function button(p,g,id,label,x,y,w,h,primary){
    var r=rectPx(p,x,y,w,h);
    var hot=p.hotId===id||live.length===focus;
    var down=p.hotId===id&&p.pressed;
    g.fillStyle=down?'#E6EDF4':hot?'#3E4854':primary?'#2C333C':'rgba(20,24,30,0.35)';
    g.strokeStyle=hot?'#E6EDF4':'#9AABBC';
    g.lineWidth=Math.max(2,r.ph*0.045);
    roundPath(g,r.px,r.py,r.pw,r.ph,Math.min(22,r.ph*0.28));
    g.fill();g.stroke();
    g.fillStyle=down?'#14181E':'#E6EDF4';
    g.font='700 '+fontPx(p,bodyM(p.distance))+'px '+SANS;
    g.textAlign='center';g.textBaseline='middle';
    g.fillText(label,r.px+r.pw/2,r.py+r.ph/2);
    pushHit(p,id,x,y,w,h);
  }
  function wrap(g,text,x,y,maxW,lineH,maxLines){
    var words=String(text||'').split(/\s+/), line='', n=0, lines=[];
    for(var i=0;i<words.length;i++){
      var test=line?line+' '+words[i]:words[i];
      if(g.measureText(test).width>maxW&&line){lines.push(line);line=words[i];}
      else line=test;
    }
    if(line)lines.push(line);
    var shown=lines.slice(0,maxLines);
    if(lines.length>maxLines&&shown.length){
      var last=shown[shown.length-1];
      shown[shown.length-1]=last.length>3?last.slice(0,-1)+'…':last+'…';
    }
    g.textAlign='center';g.textBaseline='middle';
    shown.forEach(function(row,i){g.fillText(row,x,y+i*lineH);});
    return shown.length;
  }
  function slate(g,p){
    g.clearRect(0,0,p.cw,p.ch);
    g.fillStyle='rgba(5,6,8,0.92)';
    roundPath(g,6,6,p.cw-12,p.ch-12,Math.min(36,p.ch*0.06));
    g.fill();
    g.strokeStyle='#9AABBC';
    g.lineWidth=Math.max(2,p.ch*0.008);
    g.stroke();
  }
  function beginPaint(p){p.hits=[];p.distance=p.distance||1.6;}
  function finish(p){p.tex.needsUpdate=true;}

  function pose(obj,key,cam,opts){
    if(!locks[key])locks[key]=new root.WorldLocked(obj);
    if(!obj.userData.posed){
      locks[key].placeInFrontOfViewer(cam,opts);
      obj.userData.posed=true;
    }
  }
  function faceEye(obj,eye){
    var wp=new THREE.Vector3();
    obj.getWorldPosition(wp);
    obj.lookAt(eye.x,wp.y,eye.z);
  }
  function fan(list,cam,radius){
    var eye=new THREE.Vector3();
    arc.getWorldPosition(eye);
    var n=list.length, step=n>1?Math.min(0.34,1.15/(n-1)):0;
    arc.updateMatrixWorld(true);
    list.forEach(function(p,i){
      var a=(i-(n-1)/2)*step;
      p.group.visible=true;
      p.group.position.set(Math.sin(a)*radius,-0.04,-Math.cos(a)*radius);
      var lift=p.hotId?0.028:0;
      if(!reduced())lift*=0.5+0.5*Math.min(1,(performance.now()-openedAt)/200);
      p.group.position.y+=lift;
      arc.updateMatrixWorld(true);
      faceEye(p.group,eye);
      var spin=0;
      if(p.house===3)spin=ease(skinShown)*Math.PI;
      if(spin)p.group.rotateY(spin);
      p.fill=p.back&&spin>Math.PI/2?p.back:p.mesh;
    });
  }

  function paintTitle(){
    var p=title, g=p.canvas.getContext('2d');
    p.distance=1.6;beginPaint(p);slate(g,p);
    var logo=img('assets/main-logo.svg?v=3');
    if(logo._ok){
      var lw=p.cw*0.62, lh=lw*(logo.height/logo.width||0.9);
      g.drawImage(logo,(p.cw-lw)/2,p.ch*0.06,lw,Math.min(lh,p.ch*0.58));
    }else{
      g.fillStyle='#E6EDF4';
      g.font='400 '+fontPx(p,titleM(1.6))+'px '+CINDER;
      g.textAlign='center';g.textBaseline='middle';
      g.fillText('Corhaven',p.cw/2,p.ch*0.36);
    }
    ['emberhold','thornwald','solmere','tidereach'].forEach(function(name,i){
      var art=img('assets/title-banners/'+name+'.svg');
      if(!art._ok)return;
      var bw=p.cw*0.09, bh=bw*(art.height/art.width||1.6);
      var x=p.cw*0.5+(i-1.5)*bw*1.15-bw/2;
      g.drawImage(art,x,p.ch*0.02,bw,bh);
    });
    g.fillStyle='#A9B6C4';
    g.font='400 '+fontPx(p,bodyM(1.6))+'px '+SANS;
    g.textAlign='center';
    g.fillText(view.version||'',p.cw/2,p.ch*0.93);
    if(view.note){
      g.fillStyle='#E8EEF4';
      wrap(g,view.note,p.cw/2,p.ch*0.7,p.cw*0.8,fontPx(p,bodyM(1.6))*1.25,2);
    }
    button(p,g,'play',t('play'),-0.28,-0.36,0.46,0.08,true);
    button(p,g,'about',t('aboutCorhaven'),0.28,-0.36,0.52,0.08,false);
    finish(p);
  }
  function paintTabs(){
    var p=tabs, g=p.canvas.getContext('2d');
    p.distance=1.7;beginPaint(p);slate(g,p);
    var items=[
      ['tab:online',t('online'),view.playMode==='online'],
      ['tab:local',t('localGame'),view.playMode==='local'],
      ['tab:join',t('joinRoomTab'),view.playMode==='join'],
      ['tab:settings',t('settings'),!!view.settingsTab]
    ];
    var w=0.28, gap=0.3, y=0.01;
    var sweep=reduced()?1:Math.min(1,(performance.now()-openedAt)/380);
    items.forEach(function(item,i){
      var x=(i-1.5)*gap;
      var r=rectPx(p,x,y,w,0.09);
      var on=item[2];
      g.fillStyle=on?'rgba(44,51,60,'+(0.35+0.65*sweep)+')':'rgba(20,24,30,0.2)';
      g.fillRect(r.px,r.py,on?r.pw*sweep:r.pw,r.ph);
      g.strokeStyle=on?'#E6EDF4':'#9AABBC';
      g.strokeRect(r.px,r.py,r.pw,r.ph);
      if(on){
        g.save();
        g.translate(r.px+r.pw/2,r.py+r.ph-6);
        g.rotate(Math.PI/4);
        g.fillStyle='#E6EDF4';
        var s=8+6*ease(Math.min(1,(performance.now()-openedAt)/280));
        g.fillRect(-s/2,-s/2,s,s);
        g.restore();
      }
      g.fillStyle='#E6EDF4';
      g.font='700 '+fontPx(p,bodyM(1.7))+'px '+SANS;
      g.textAlign='center';g.textBaseline='middle';
      g.fillText(item[1],r.px+r.pw/2,r.py+r.ph/2);
      pushHit(p,item[0],x,y,w,0.09);
    });
    button(p,g,'back',t('back'),-0.62,-0.01,0.22,0.09,false);
    finish(p);
  }
  function paintMode(p,mode){
    var g=p.canvas.getContext('2d');
    p.distance=1.8;beginPaint(p);slate(g,p);
    var top=rectPx(p,0,0.24,p.width-0.04,0.22);
    g.fillStyle=mode.color||'#9AABBC';
    g.fillRect(top.px,top.py,top.pw,top.ph);
    g.fillStyle='#E6EDF4';
    g.font='400 '+fontPx(p,titleM(1.8))+'px '+CINDER;
    g.textAlign='center';g.textBaseline='middle';
    g.fillText(mode.label,p.cw/2,p.ch*0.22);
    g.font='400 '+fontPx(p,bodyM(1.8))+'px '+SANS;
    g.fillStyle='#E8EEF4';
    g.fillText(mode.tagline||'',p.cw/2,p.ch*0.4);
    g.fillStyle='#A9B6C4';
    wrap(g,mode.desc||'',p.cw/2,p.ch*0.52,p.cw*0.82,fontPx(p,bodyM(1.8))*1.2,4);
    if(!mode.locked){
      var label=view.localAction||t('createRoom');
      var y=p.hotId==='mode:'+mode.id?-0.22:-0.3;
      if(reduced())y=-0.22;
      button(p,g,'mode:'+mode.id,label,0,y,0.38,0.08,true);
    }
    finish(p);
  }
  function paintKingdom(p,seat,online){
    var front=p.mesh===p.fill||!p.back;
    var useBack=p.back&&p.fill===p.back;
    var canvas=useBack?p.backCanvas:p.canvas;
    var g=canvas.getContext('2d');
    var savedW=p.width, savedCw=p.cw, savedCh=p.ch;
    if(useBack){p.cw=p.backCw;p.ch=p.backCh;}
    p.distance=1.8;beginPaint(p);
    slate(g,p);
    if(useBack){
      g.fillStyle='#E6EDF4';
      g.font='400 '+fontPx(p,titleM(1.8))+'px '+CINDER;
      g.textAlign='center';g.textBaseline='middle';
      g.fillText(t('xrSkins'),p.cw/2,p.ch*0.12);
      var skins=[
        ['classic','Classic',true],
        ['wrath','Wrath of the Deep',true],
        ['locked-1',t('xrLocked'),false],
        ['locked-2',t('xrLocked'),false]
      ];
      skins.forEach(function(skin,i){
        var col=i%2, row=(i/2)|0;
        var x=col?-0.1:0.1, y=0.12-row*0.18;
        var on=skinKey===skin[0];
        var r=rectPx(p,x,y,0.18,0.14);
        g.fillStyle=skin[0]==='wrath'?'#508FC7':skin[0]==='classic'?'#356590':'#14181E';
        g.fillRect(r.px,r.py,r.pw,r.ph);
        g.strokeStyle=on?'#E6EDF4':'#9AABBC';
        g.lineWidth=on?6:2;
        g.strokeRect(r.px,r.py,r.pw,r.ph);
        g.fillStyle='#E6EDF4';
        g.font='700 '+fontPx(p,bodyM(1.8)*0.85)+'px '+SANS;
        wrap(g,skin[1],r.px+r.pw/2,r.py+r.ph/2,r.pw*0.9,fontPx(p,bodyM(1.8)),2);
        if(skin[2])pushHit(p,'skin:'+skin[0],x,y,0.18,0.14);
      });
      button(p,g,'skin-done',t('done'),0,-0.28,0.32,0.07,true);
      p.backTex.needsUpdate=true;
    }else{
      var top=rectPx(p,0,0.22,p.width-0.04,0.2);
      g.fillStyle=seat.cloth||'#9AABBC';
      g.fillRect(top.px,top.py,top.pw,top.ph);
      var art=img('assets/banners/'+['emberhold','thornwald','solmere','tidereach'][seat.h]+'.svg');
      if(art._ok){
        var bh=top.ph*0.9, bw=bh*(art.width/art.height||0.6);
        g.drawImage(art,top.px+top.pw/2-bw/2,top.py+4,bw,bh);
      }
      g.fillStyle='#E6EDF4';
      g.font='400 '+fontPx(p,titleM(1.8))+'px '+CINDER;
      g.textAlign='center';g.textBaseline='middle';
      g.fillText(seat.name,p.cw/2,p.ch*0.42);
      if(online){
        var who=seat.who||(seat.taken?'':t('chooseKingdom'));
        g.font='400 '+fontPx(p,bodyM(1.8))+'px '+SANS;
        g.fillStyle='#E8EEF4';
        g.fillText(who,p.cw/2,p.ch*0.56);
        if(seat.host)g.fillText(t('host'),p.cw/2,p.ch*0.68);
        if(!seat.taken)button(p,g,'pick:'+seat.h,t('chooseKingdom'),0,-0.24,0.36,0.08,true);
      }else{
        button(p,g,'seat:'+seat.h+':0',t('human'),-0.1,-0.08,0.16,0.07,seat.human);
        button(p,g,'seat:'+seat.h+':1',t('computer'),0.1,-0.08,0.16,0.07,!seat.human);
      }
      if(seat.h===3&&(!online||!seat.taken||seat.yours)){
        var y=p.hotId==='skin-open'?-0.24:-0.3;
        if(reduced())y=-0.24;
        button(p,g,'skin-open',t('xrChangeSkin'),0,y,0.32,0.07,false);
      }
      finish(p);
    }
    p.cw=savedCw;p.ch=savedCh;p.width=savedW;
  }
  function paintFoot(){
    var p=foot, g=p.canvas.getContext('2d');
    p.distance=1.55;beginPaint(p);slate(g,p);
    if(screen==='kingdom'){
      [2,3,4].forEach(function(n,i){
        button(p,g,'count:'+n,t('players'+n),(i-1)*0.28,0.02,0.24,0.08,view.count===n);
      });
      button(p,g,'start',t('startMatch'),0.34,-0.1,0.36,0.08,true);
      button(p,g,'back',t('backToModes'),-0.34,-0.1,0.4,0.08,false);
    }else{
      g.fillStyle='#E6EDF4';
      g.font='400 '+fontPx(p,titleM(1.55))+'px '+CINDER;
      g.textAlign='center';g.textBaseline='middle';
      g.fillText(view.code||'',p.cw/2,p.ch*0.28);
      g.font='400 '+fontPx(p,bodyM(1.55))+'px '+SANS;
      g.fillStyle='#A9B6C4';
      wrap(g,view.status||'',p.cw/2,p.ch*0.48,p.cw*0.86,fontPx(p,bodyM(1.55))*1.2,2);
      if(view.canStart)button(p,g,'start',t('startMatch'),0.22,-0.05,0.4,0.08,!!view.startOn);
      button(p,g,'back',t('back'),view.canStart?-0.28:-0.0,-0.05,0.32,0.08,false);
    }
    if(view.note){
      g.fillStyle='#E8EEF4';
      g.font='400 '+fontPx(p,bodyM(1.55))+'px '+SANS;
      wrap(g,view.note,p.cw/2,p.ch*0.82,p.cw*0.86,fontPx(p,bodyM(1.55))*1.15,2);
    }
    finish(p);
  }
  function paintSettings(){
    var p=settingsPlate, g=p.canvas.getContext('2d'), s=root.settings.get();
    p.distance=1.45;beginPaint(p);slate(g,p);
    g.fillStyle='#E6EDF4';
    g.font='400 '+fontPx(p,titleM(1.45))+'px '+CINDER;
    g.textAlign='center';g.textBaseline='middle';
    g.fillText(t('settings'),p.cw/2,p.ch*0.06);
    var rows=[
      ['xr:hand',t('xrHand'),s.hand==='left'?t('xrLeft'):t('xrRight')],
      ['xr:seated',t('xrSeated'),s.seated?t('xrOn'):t('xrOff')],
      ['xr:follow',t('xrFollowSpeed'),s.follow===0.2?t('xrQuick'):s.follow===0.6?t('xrSlow'):t('xrSteady')],
      ['xr:track',t('xrTrack'),s.track==='board'?t('xrAboveBoard'):t('xrFollowSpeed')],
      ['xr:scale',t('xrSize').replace('{n}',s.scale===0?'70':s.scale===2?'130':'100'),''],
      ['xr:motion',t('xrMotion'),s.reduced?t('xrReduced'):t('xrFull')],
      ['xr:haptics',t('xrHaptics'),s.haptics?t('xrOn'):t('xrOff')],
      ['xr:chime',t('xrChime'),s.chime===0?t('xrOff'):s.chime>0.2?t('xrLoud'):t('xrSoft')],
      ['music',t('music'),view.music?t('xrOn'):t('xrOff')],
      ['effects',t('soundEffects'),view.effects?t('xrOn'):t('xrOff')],
      ['contrast',t('contrast'),view.contrast?t('xrOn'):t('xrOff')],
      ['lang',t('language'),view.lang||'']
    ];
    rows.forEach(function(row,i){
      var y=0.48-i*0.072;
      button(p,g,row[0],row[1]+(row[2]?'   '+row[2]:''),0,y,1.08,0.064,false);
    });
    button(p,g,'settings-done',t('done'),view.match?-0.24:0,-0.5,0.36,0.07,true);
    if(view.match)button(p,g,'leave-open',t('leaveMatch'),0.28,-0.5,0.46,0.07,false);
    finish(p);
  }
  function paintLeave(){
    var p=leavePlate, g=p.canvas.getContext('2d'), L=view.leave||{};
    p.distance=1.8;beginPaint(p);
    g.clearRect(0,0,p.cw,p.ch);
    g.fillStyle='rgba(5,6,8,0.78)';
    g.fillRect(0,p.ch*0.18,p.cw,p.ch*0.64);
    g.strokeStyle='#9AABBC';
    g.lineWidth=3;
    g.beginPath();g.moveTo(40,p.ch*0.18);g.lineTo(p.cw-40,p.ch*0.18);g.stroke();
    g.beginPath();g.moveTo(40,p.ch*0.82);g.lineTo(p.cw-40,p.ch*0.82);g.stroke();
    g.save();
    g.translate(p.cw/2,p.ch*0.18);
    g.rotate(Math.PI/4);
    g.fillStyle='#E6EDF4';
    g.fillRect(-10,-10,20,20);
    g.restore();
    g.fillStyle='#A9B6C4';
    g.font='700 '+fontPx(p,bodyM(1.8))+'px '+SANS;
    g.textAlign='center';g.textBaseline='middle';
    g.fillText(L.eye||'',p.cw/2,p.ch*0.3);
    g.fillStyle='#E6EDF4';
    g.font='400 '+fontPx(p,titleM(1.8))+'px '+CINDER;
    g.fillText(L.title||'',p.cw/2,p.ch*0.46);
    g.fillStyle='#E8EEF4';
    g.font='400 '+fontPx(p,bodyM(1.8))+'px '+SERIF;
    wrap(g,L.text||'',p.cw/2,p.ch*0.6,p.cw*0.8,fontPx(p,bodyM(1.8))*1.25,2);
    button(p,g,'leave-stay',L.stay||t('stay'),-0.28,-0.22,0.42,0.08,true);
    button(p,g,'leave-yes',L.yes||t('leaveTheMatch'),0.32,-0.22,0.5,0.08,false);
    finish(p);
  }
  function paintAbout(){
    var p=aboutPlate, g=p.canvas.getContext('2d');
    p.distance=1.6;beginPaint(p);slate(g,p);
    g.fillStyle='#E6EDF4';
    g.font='400 '+fontPx(p,titleM(1.6))+'px '+CINDER;
    g.textAlign='center';g.textBaseline='middle';
    g.fillText(view.aboutTitle||t('aboutTitle'),p.cw/2,p.ch*0.07);
    g.fillStyle='#A9B6C4';
    g.font='400 '+fontPx(p,bodyM(1.6))+'px '+SERIF;
    wrap(g,view.aboutLead||'',p.cw/2,p.ch*0.14,p.cw*0.86,fontPx(p,bodyM(1.6))*1.2,2);
    (view.sections||[]).forEach(function(sec,i){
      var x=(i-2.5)*0.24;
      button(p,g,'about-section:'+sec.id,sec.label,x,0.28,0.22,0.06,!!sec.on);
    });
    var entry=(view.entries||[]).filter(function(e){return e.on;})[0];
    g.fillStyle='#E8EEF4';
    g.font='700 '+fontPx(p,bodyM(1.6))+'px '+SANS;
    g.fillText(entry?entry.label:'',p.cw/2,p.ch*0.42);
    g.font='400 '+fontPx(p,bodyM(1.6))+'px '+SERIF;
    g.fillStyle='#E8EEF4';
    var lines=String(view.aboutBody||'').split(/\n+/).filter(Boolean);
    var start=Math.max(0,Math.min(aboutScroll,Math.max(0,lines.length-4)));
    aboutScroll=start;
    lines.slice(start,start+4).forEach(function(line,i){
      wrap(g,line,p.cw/2,p.ch*(0.5+i*0.08),p.cw*0.86,fontPx(p,bodyM(1.6))*1.15,1);
    });
    button(p,g,'about-back',t('back'),0,-0.42,0.32,0.07,false);
    finish(p);
  }
  function paintJoin(){
    var p=joinPlate, g=p.canvas.getContext('2d');
    p.distance=1.6;beginPaint(p);slate(g,p);
    g.fillStyle='#E6EDF4';
    g.font='400 '+fontPx(p,titleM(1.6))+'px '+CINDER;
    g.textAlign='center';g.textBaseline='middle';
    g.fillText(t('joinRoomTab'),p.cw/2,p.ch*0.08);
    var rooms=view.rooms||[];
    if(!rooms.length){
      g.fillStyle='#A9B6C4';
      g.font='400 '+fontPx(p,bodyM(1.6))+'px '+SANS;
      wrap(g,view.roomEmpty||'',p.cw/2,p.ch*0.4,p.cw*0.8,fontPx(p,bodyM(1.6))*1.25,3);
    }
    rooms.forEach(function(room,i){
      var y=0.28-i*0.1;
      button(p,g,'join:'+room.code,(room.label||room.code)+(room.who?'  '+room.who:''),0,y,1.05,0.08,true);
    });
    button(p,g,'back',t('back'),0,-0.42,0.32,0.08,false);
    finish(p);
  }
  function paintWin(){
    var p=winPlate, g=p.canvas.getContext('2d'), W=view.win||{};
    p.distance=1.6;beginPaint(p);slate(g,p);
    g.fillStyle='#E6EDF4';
    g.font='400 '+fontPx(p,titleM(1.6))+'px '+CINDER;
    g.textAlign='center';g.textBaseline='middle';
    g.fillText(W.title||'',p.cw/2,p.ch*0.22);
    g.fillStyle='#E8EEF4';
    g.font='400 '+fontPx(p,bodyM(1.6))+'px '+SERIF;
    wrap(g,W.text||'',p.cw/2,p.ch*0.42,p.cw*0.84,fontPx(p,bodyM(1.6))*1.25,3);
    button(p,g,'again',W.again||t('playAgain'),-0.26,-0.28,0.42,0.08,true);
    button(p,g,'change',W.change||t('changeSetup'),0.26,-0.28,0.42,0.08,false);
    finish(p);
  }
  function paintLoad(need){
    var g=loadCanvas.getContext('2d');
    var L=view.loading||{};
    g.clearRect(0,0,loadCanvas.width,loadCanvas.height);
    g.fillStyle='rgba(5,6,8,0.9)';
    roundPath(g,12,12,loadCanvas.width-24,loadCanvas.height-24,36);
    g.fill();
    g.strokeStyle=L.cloth||'#9AABBC';
    g.lineWidth=6;g.stroke();
    g.fillStyle='#E6EDF4';
    g.font='400 92px '+CINDER;
    g.textAlign='center';g.textBaseline='middle';
    g.fillText(L.name||'',loadCanvas.width/2,150);
    g.font='400 42px '+SANS;
    g.fillStyle='#E8EEF4';
    g.fillText((L.mode||'')+(L.kind?'   '+L.kind:''),loadCanvas.width/2,230);
    var progress=Math.max(0,Math.min(1,L.progress||0));
    g.fillStyle='#14181E';
    g.fillRect(180,300,loadCanvas.width-360,18);
    g.fillStyle=L.cloth||'#E6EDF4';
    g.fillRect(180,300,(loadCanvas.width-360)*progress,18);
    g.font='400 36px '+SANS;
    g.fillStyle='#A9B6C4';
    g.fillText(need?t('xrPlaceBoard'):(L.status||''),loadCanvas.width/2,370);
    (L.players||[]).forEach(function(pl,i){
      g.fillStyle=pl.in?'#E6EDF4':'#3E4854';
      g.fillText(pl.name,loadCanvas.width/2,450+i*48);
    });
    loadTex.needsUpdate=true;
    if(!need){
      var mp=loadMove, mg=mp.canvas.getContext('2d');
      mp.distance=1.7;beginPaint(mp);slate(mg,mp);
      button(mp,mg,'move-board',t('xrMove'),0,0,0.4,0.08,true);
      finish(mp);
    }
  }

  function decide(next){
    if(next.leave)return 'leave';
    if(settingsOpen||next.settingsTab)return 'settings';
    if(next.win)return 'win';
    if(next.gate)return 'loading';
    if(next.about)return 'about';
    if(next.online)return 'online';
    if(next.kingdom)return 'kingdom';
    if(next.join)return 'join';
    if(next.play)return 'play';
    if(next.title)return 'title';
    if(next.match)return 'match';
    return 'none';
  }
  function hideAll(){
    plates.forEach(function(p){p.group.visible=false;});
    arc.visible=false;
    loadRoot.visible=false;
  }
  function ready(){return !!(root.placement&&root.placement.ready);}
  function route(id){
    if(!id)return;
    var now=performance.now();
    if(id===lastPickId&&now-lastPickAt<220)return;
    lastPickAt=now;lastPickId=id;
    if(id==='settings-done'){
      settingsOpen=false;
      if(flow)flow.act(id);
      lastSig='';
      return;
    }
    if(id.indexOf('xr:')===0){
      cycle(id.slice(3));
      return;
    }
    if(id==='skin-open'){skinOpen=true;skinKey=equipped();skinArmed=skinKey;lastSig='';return;}
    if(id.indexOf('skin:')===0){skinKey=id.slice(5);lastSig='';return;}
    if(id==='skin-done'){
      if(flow&&skinKey!==skinArmed)flow.act('skin:'+skinKey);
      skinOpen=false;lastSig='';return;
    }
    if(flow)flow.act(id);
  }
  function equipped(){
    try{return localStorage.getItem('corhaven-tidereach-skin')==='wrath'?'wrath':'classic';}catch(e){return 'classic';}
  }
  function cycle(key){
    var s=root.settings.get(), patch={};
    if(key==='hand')patch.hand=s.hand==='left'?'right':'left';
    else if(key==='seated')patch.seated=!s.seated;
    else if(key==='follow')patch.follow=s.follow===0.2?0.35:s.follow===0.35?0.6:0.2;
    else if(key==='track')patch.track=s.track==='board'?'follow':'board';
    else if(key==='scale')patch.scale=(s.scale+1)%3;
    else if(key==='motion')patch.reduced=!s.reduced;
    else if(key==='haptics')patch.haptics=!s.haptics;
    else if(key==='chime')patch.chime=!s.chime?0.12:s.chime<0.2?0.28:0;
    root.settings.set(patch);
    if(patch.hand&&root.hints)root.hints.show(null);
    lastSig='';
  }
  function onBack(){
    if(!root.screens.claims('back'))return;
    if(screen==='settings'){route('settings-done');return;}
    if(skinOpen){skinOpen=false;lastSig='';return;}
    if(screen==='leave'){route('leave-stay');return;}
    if(screen==='about'){route('about-back');return;}
    if(screen==='win'){route('change');return;}
    if(screen==='match'){route('leave-open');return;}
    if(screen==='kingdom'||screen==='online'||screen==='join'||screen==='play')route('back');
  }
  function onConfirm(){
    if(!root.screens.claims('confirm'))return;
    var hit=live[focus];
    if(hit)route(hit.id);
    else if(screen==='kingdom'||screen==='online')route('start');
  }
  function onNavigate(ev){
    if(!root.screens.claims('navigate'))return;
    var dir=ev&&ev.detail?ev.detail.dir:0;
      if(screen==='about'&&(dir===2||dir===-2)){
      aboutScroll+=dir===2?1:-1;
      if(aboutScroll<0)aboutScroll=0;
      lastSig='';
      return;
    }
    if(screen==='about'&&(dir===1||dir===-1)){
      var entries=(view&&view.entries)||[];
      if(!entries.length)return;
      var at=0;
      entries.forEach(function(entry,i){if(entry.on)at=i;});
      var pick=entries[(at+(dir===1?1:-1)+entries.length)%entries.length];
      if(pick&&pick.id)route('about-entry:'+pick.id);
      return;
    }
    if(!live.length)return;
    if(dir===1||dir===-2)focus=(focus+1)%live.length;
    else if(dir===-1||dir===2)focus=(focus-1+live.length)%live.length;
    lastSig='';
  }
  function fadeGroup(group){
    if(!group)return;
    group.traverse(function(o){
      var m=o.material;
      if(!m||!m.transparent)return;
      if(o.userData.fadeBase==null)o.userData.fadeBase=m.opacity==null?1:m.opacity;
      m.opacity=o.userData.fadeBase*shownFade;
    });
  }
  function applyFade(){
    if(reduced())shownFade=1;
    else shownFade=Math.min(1, shownFade+(dt||0.016)/0.2);
    [title,tabs,foot,settingsPlate,leavePlate,aboutPlate,joinPlate,winPlate,loadMove].forEach(function(p){
      if(p&&p.group&&p.group.visible)fadeGroup(p.group);
    });
    modes.forEach(function(p){if(p.group&&p.group.visible)fadeGroup(p.group);});
    kingdoms.forEach(function(p){if(p.group&&p.group.visible)fadeGroup(p.group);});
    if(loadRoot&&loadRoot.visible)fadeGroup(loadRoot);
  }
  function hint(){
    if(!root.hints)return;
    if((screen==='loading'||screen==='match')&&!ready())return;
    var set=null;
    if(screen==='title'||screen==='play'||screen==='join'||screen==='about'||screen==='settings'||screen==='kingdom'||screen==='online'||screen==='win'||screen==='leave'){
      set={select:t('xrHintSelect'),back:t('back'),settings:t('settings')};
    }else if(screen==='match')set={settings:t('settings'),back:t('leaveMatch')};
    else if(screen==='loading')set={select:t('xrHintSelect'),settings:t('settings')};
    root.hints.show(set);
  }

  root.screens={
    attach:function(next){
      if(ctx||!root.ENABLED)return;
      ctx=next;
      flow=next.flow||null;
      arc=new THREE.Group();
      arc.name='xr-arc';
      arc.visible=false;
      ctx.scene.add(arc);
      title=plate('xr-title',1.7,1.12);
      tabs=plate('xr-tabs',1.55,0.2);
      foot=plate('xr-foot',1.35,0.28);
      for(var i=0;i<3;i++)modes.push(plate('xr-mode-'+i,0.5,0.78));
      for(var k=0;k<4;k++)kingdoms.push(plate('xr-king-'+k,0.46,0.74,true));
      settingsPlate=plate('xr-settings',1.24,1.32);
      leavePlate=plate('xr-leave',2.2,0.7);
      aboutPlate=plate('xr-about',1.6,1.05);
      joinPlate=plate('xr-join',1.35,0.95);
      winPlate=plate('xr-win',1.45,0.62);
      loadMove=plate('xr-load-move',0.55,0.16);
      [tabs,foot].concat(modes,kingdoms).forEach(function(p){
        if(p.group.parent)p.group.parent.remove(p.group);
        arc.add(p.group);
      });
      loadRoot=new THREE.Group();
      loadRoot.name='xr-loading';
      loadRoot.visible=false;
      var made=canvasFor(2.4,1.02);
      loadCanvas=made.canvas;loadTex=made.tex;
      loadTex.wrapS=THREE.RepeatWrapping;
      loadTex.repeat.x=-1;
      loadTex.offset.x=1;
      loadMesh=new THREE.Mesh(
        new THREE.CylinderGeometry(2,2,1.02,28,1,true,Math.PI-0.6,1.2),
        new THREE.MeshBasicMaterial({map:loadTex,transparent:true,depthWrite:false,side:THREE.BackSide,fog:false})
      );
      loadMesh.name='xr-loading-band';
      loadMesh.renderOrder=8;
      loadRoot.add(loadMesh);
      if(loadMove.group.parent)loadMove.group.parent.remove(loadMove.group);
      loadMove.group.position.set(0,-0.72,-1.65);
      loadRoot.add(loadMove.group);
      ctx.scene.add(loadRoot);
      ['emberhold','thornwald','solmere','tidereach'].forEach(function(name){
        img('assets/title-banners/'+name+'.svg');
        img('assets/banners/'+name+'.svg');
      });
      img('assets/main-logo.svg?v=3');
      if(root.actions){
        root.actions.on('back',onBack);
        root.actions.on('confirm',onConfirm);
        root.actions.on('navigate',onNavigate);
        root.actions.on('settings',function(){
          if(!root.ownsSession)return;
          if(screen==='settings')route('settings-done');
          else{settingsOpen=true;lastSig='';}
        });
      }
    },
    tick:function(cam,step){
      if(!root.ownsSession||!ctx||!flow||!cam)return;
      dt=step||0.016;
      var goal=skinOpen?1:0;
      if(reduced())skinShown=goal;
      else skinShown=skinShown<goal?Math.min(goal,skinShown+dt/0.76):Math.max(goal,skinShown-dt/0.76);
      var next=view||{};
      try{next=flow.view()||{};}catch(e){}
      var mode=decide(next);
      if(mode!==screen){
        screen=mode;
        openedAt=performance.now();
        focus=0;
        aboutScroll=0;
        shownFade=reduced()?1:0;
        if(mode!=='kingdom'&&mode!=='online')skinOpen=false;
      }
      view=next;
      var sig=screen+'|'+focus+'|'+skinShown.toFixed(2)+'|'+JSON.stringify(next);
      var paint=sig!==lastSig||(!reduced()&&performance.now()-openedAt<900)||(skinShown>0&&skinShown<1);
      if(paint){live=[];minText=99;}
      hideAll();
      if(screen==='title'){
        title.group.visible=true;
        pose(title.group,'title',cam,{distance:1.6,heightOffset:-0.1,pitch:5*Math.PI/180});
        if(paint)paintTitle();
      }else if(screen==='play'||screen==='kingdom'||screen==='online'){
        arc.visible=true;
        pose(arc,'arc',cam,{atViewer:true,heightOffset:0});
        if(screen==='play'){
          var shown=(view.modes||[]).slice(0,3);
          var list=[];
          shown.forEach(function(modeCard,i){
            modes[i].group.visible=true;
            list.push(modes[i]);
            if(paint)paintMode(modes[i],modeCard);
          });
          fan(list,cam,1.8);
          tabs.group.visible=true;
          tabs.group.position.set(0,0.62,-1.62);
          arc.updateMatrixWorld(true);
          faceEye(tabs.group,arc.position);
          if(paint)paintTabs();
        }else{
          var seats=screen==='kingdom'?view.localSeats||[]:view.seats||[];
          var kings=[];
          seats.forEach(function(seat,i){
            var card=kingdoms[i];
            if(!card)return;
            card.house=seat.h;
            card.fill=card.back&&ease(skinShown)*Math.PI>Math.PI/2?card.back:card.mesh;
            card.group.visible=true;
            kings.push(card);
            if(paint)paintKingdom(card,seat,screen==='online');
          });
          fan(kings,cam,1.8);
          foot.group.visible=true;
          foot.group.position.set(0,-0.74,-1.48);
          arc.updateMatrixWorld(true);
          faceEye(foot.group,arc.position);
          if(paint)paintFoot();
        }
      }else if(screen==='join'){
        joinPlate.group.visible=true;
        pose(joinPlate.group,'join',cam,{distance:1.6,heightOffset:-0.1,pitch:5*Math.PI/180});
        if(paint)paintJoin();
      }else if(screen==='about'){
        aboutPlate.group.visible=true;
        pose(aboutPlate.group,'about',cam,{distance:1.6,heightOffset:-0.1,pitch:5*Math.PI/180});
        if(paint)paintAbout();
      }else if(screen==='settings'){
        settingsPlate.group.visible=true;
        pose(settingsPlate.group,'settings',cam,{distance:1.45,heightOffset:-0.08,pitch:5*Math.PI/180});
        if(paint)paintSettings();
      }else if(screen==='leave'){
        leavePlate.group.visible=true;
        pose(leavePlate.group,'leave',cam,{distance:1.8,heightOffset:0,pitch:0});
        if(paint)paintLeave();
      }else if(screen==='win'){
        winPlate.group.visible=true;
        pose(winPlate.group,'win',cam,{distance:1.6,heightOffset:-0.1,pitch:5*Math.PI/180});
        if(paint)paintWin();
      }else if(screen==='loading'){
        loadRoot.visible=true;
        pose(loadRoot,'load',cam,{atViewer:true,heightOffset:0});
        var need=!ready();
        loadMove.group.visible=!need;
        if(paint)paintLoad(need);
      }
      if(focus>=live.length)focus=0;
      if(paint)lastSig=sig;
      if(screen!=='none')applyFade();
      hint();
    },
    end:function(){
      settingsOpen=false;skinOpen=false;skinShown=0;screen='none';
      hideAll();
      if(root.hints)root.hints.show(null);
    },
    recenter:function(){
      Object.keys(locks).forEach(function(key){
        if(locks[key].object)locks[key].object.userData.posed=false;
      });
    },
    holding:function(){
      if(!root.ownsSession)return false;
      return !root.screens.needsTable();
    },
    covering:function(){return screen!=='none'&&screen!=='match';},
    needsTable:function(){
      return (screen==='loading'||screen==='match')&&!(root.placement&&root.placement.ready);
    },
    claims:function(name){
      if(!root.ownsSession)return false;
      if(name==='settings')return true;
      if(name==='recenter')return false;
      if((screen==='loading')&&!ready())return false;
      if(screen==='match'&&!settingsOpen)return name==='back';
      if(screen==='none'||screen==='match')return false;
      return name==='back'||name==='select'||name==='confirm'||name==='navigate';
    },
    inspect:function(){
      var min=null;
      plates.forEach(function(p){
        (p.hits||[]).forEach(function(h){
          var size=Math.min(h.w,h.h);
          if(min==null||size<min)min=size;
        });
      });
      return {screen:screen,holding:root.screens.holding(),minHit:min,textCm:minText===99?null:minText};
    }
  };
})(globalThis.CorhavenXR=globalThis.CorhavenXR||{});
