/* Steel panel. Text is a canvas on the fill. Signed-distance text waits on a library approval. */
(function(root){
  var DISPLAY='"Libertinus Serif Display","Libertinus Serif",Georgia,serif';
  var SANS='"Libertinus Sans",system-ui,sans-serif';
  var SCREEN='#050608',STEEL='#9AABBC',BRIGHT='#E6EDF4',PARCH='#E8EEF4',LEATHER='#2C333C';

  function roundedRect(w,h,r){
    var s=new THREE.Shape();
    var x=-w/2,y=-h/2;
    s.moveTo(x+r,y);
    s.lineTo(x+w-r,y);
    s.absarc(x+w-r,y+r,r,-Math.PI/2,0,false);
    s.lineTo(x+w,y+h-r);
    s.absarc(x+w-r,y+h-r,r,0,Math.PI/2,false);
    s.lineTo(x+r,y+h);
    s.absarc(x+r,y+h-r,r,Math.PI/2,Math.PI,false);
    s.lineTo(x,y+r);
    s.absarc(x+r,y+r,r,Math.PI,Math.PI*3/2,false);
    return s;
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

  function makePanel(opts){
    opts=opts||{};
    var w=opts.width||0.96;
    var h=opts.height||0.32;
    var rim=0.004;
    var radius=Math.min(0.02,h*0.16);
    var group=new THREE.Group();
    group.name=opts.name||'xr-panel';
    var rimMesh=new THREE.Mesh(
      new THREE.ShapeGeometry(roundedRect(w,h,radius)),
      new THREE.MeshBasicMaterial({color:0x9AABBC,side:THREE.DoubleSide,fog:false})
    );
    var cw=2048,ch=Math.max(256,Math.round(2048*(h/w)));
    var canvas=document.createElement('canvas');
    canvas.width=cw;canvas.height=ch;
    var tex=new THREE.CanvasTexture(canvas);
    tex.anisotropy=4;
    var fill=new THREE.Mesh(
      new THREE.ShapeGeometry(roundedRect(w-rim*2,h-rim*2,Math.max(0.004,radius-rim))),
      new THREE.MeshBasicMaterial({map:tex,transparent:true,opacity:0.92,depthWrite:false,side:THREE.DoubleSide,fog:false})
    );
    fill.position.z=0.001;
    fill.name='fill';
    group.add(rimMesh,fill);
    group.visible=false;
    var panel={
      group:group,fill:fill,width:w,height:h,
      button:null,hot:false,pressed:false,_copy:null,
      setCopy:function(copy){panel._copy=copy;paint(canvas,tex,cw,ch,copy,panel);},
      setHot:function(hot,pressed){
        hot=!!hot;pressed=!!pressed;
        if(panel.hot===hot&&panel.pressed===pressed)return;
        panel.hot=hot;panel.pressed=pressed;
        if(panel._copy)paint(canvas,tex,cw,ch,panel._copy,panel);
      }
    };
    panel.setCopy(opts);
    root.uiPanels=root.uiPanels||[];
    root.uiPanels.push(panel);
    return panel;
  }

  function paint(canvas,tex,cw,ch,copy,panel){
    var g=canvas.getContext('2d');
    g.clearRect(0,0,cw,ch);
    g.fillStyle=SCREEN;
    g.fillRect(0,0,cw,ch);
    var title=copy.title||'';
    var body=copy.body||'';
    var button=copy.button||'';
    var y=body||button?ch*0.36:ch*0.5;
    g.fillStyle=BRIGHT;
    g.font='400 '+Math.round(ch*(body||button?0.22:0.28))+'px '+DISPLAY;
    g.textAlign='center';
    g.textBaseline='middle';
    g.fillText(title,cw/2,title&&!body&&!button?ch*0.5:ch*0.28);
    if(body){
      g.fillStyle=PARCH;
      g.font='400 '+Math.round(ch*0.11)+'px '+SANS;
      wrap(g,body,cw/2,ch*0.48,cw*0.84,Math.round(ch*0.14),3);
    }
    panel.button=null;
    if(button){
      var bw=cw*0.62,bh=Math.round(ch*0.2),bx=(cw-bw)/2,by=ch*0.7;
      g.fillStyle=panel.pressed?BRIGHT:panel.hot?'#4E5966':LEATHER;
      g.strokeStyle=STEEL;
      g.lineWidth=Math.max(2,ch*0.012);
      roundPath(g,bx,by,bw,bh,bh*0.22);
      g.fill();g.stroke();
      g.fillStyle=panel.pressed?'#14181E':BRIGHT;
      g.font='700 '+Math.round(bh*0.42)+'px '+SANS;
      g.textBaseline='middle';
      g.fillText(button,cw/2,by+bh/2);
      /* Shape uvs in this three.js build are not 0–1, so the hit test uses local meters. */
      panel.button={
        x0:(bx/cw-0.5)*panel.width,
        x1:((bx+bw)/cw-0.5)*panel.width,
        y0:(0.5-(by+bh)/ch)*panel.height,
        y1:(0.5-by/ch)*panel.height
      };
    }
    tex.needsUpdate=true;
  }

  function wrap(g,text,x,y,maxW,lineH,maxLines){
    var words=String(text).split(/\s+/),line='',n=0;
    g.textAlign='center';
    g.textBaseline='middle';
    for(var i=0;i<words.length;i++){
      var test=line?line+' '+words[i]:words[i];
      if(g.measureText(test).width>maxW&&line){
        g.fillText(line,x,y+n*lineH);
        line=words[i];n++;
        if(n>=maxLines-1)break;
      }else line=test;
    }
    if(n<maxLines)g.fillText(line,x,y+n*lineH);
  }

  function hitTarget(panel,hit){
    if(!panel||!hit||!hit.point)return null;
    var mesh=panel.fill||panel.group;
    if(!mesh||!mesh.worldToLocal)return null;
    var local=hit.point.clone();
    mesh.worldToLocal(local);
    var list=panel.hits;
    if(list&&list.length){
      for(var i=0;i<list.length;i++){
        var area=list[i];
        if(local.x>=area.x0&&local.x<=area.x1&&local.y>=area.y0&&local.y<=area.y1&&Math.abs(local.z)<0.05)return area;
      }
      return null;
    }
    var b=panel.button;
    if(!b)return null;
    if(local.x>=b.x0&&local.x<=b.x1&&local.y>=b.y0&&local.y<=b.y1&&Math.abs(local.z)<0.03)return {id:'button'};
    return null;
  }
  function hitButton(panel,hit){return !!hitTarget(panel,hit);}

  root.makePanel=makePanel;
  root.hitButton=hitButton;
  root.hitTarget=hitTarget;
})(globalThis.CorhavenXR=globalThis.CorhavenXR||{});
