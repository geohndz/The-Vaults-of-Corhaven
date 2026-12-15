/* Steel laser from the dominant controller. The notch sits on whatever it hits. */
(function(root){
  var ctx=null,line=null,notch=null,ray=null,lastHot=null;
  var hover=null;
  var _o=new THREE.Vector3(),_d=new THREE.Vector3(),_end=new THREE.Vector3();

  root.pointer={
    get hover(){return hover;},
    holdingDice:false,
    attach:function(next){
      if(ctx)return;
      ctx=next;
      ray=new THREE.Raycaster();
      ray.far=8;
      var geo=new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(),new THREE.Vector3(0,0,-1)
      ]);
      line=new THREE.Line(geo,new THREE.LineBasicMaterial({color:0x9AABBC,transparent:true,opacity:0.9}));
      line.name='xr-laser';
      line.visible=false;
      line.frustumCulled=false;
      notch=new THREE.Mesh(
        new THREE.RingGeometry(0.007,0.011,28,1,0.45,Math.PI*1.65),
        new THREE.MeshBasicMaterial({color:0x9AABBC,side:THREE.DoubleSide,depthWrite:false})
      );
      notch.name='xr-notch';
      notch.visible=false;
      ctx.scene.add(line,notch);
    },
    end:function(){
      hover=null;lastHot=null;
      if(line)line.visible=false;
      if(notch)notch.visible=false;
      clearHot();
    },
    tick:function(){
      if(!ctx||!root.actions)return;
      var list=ctx.getControllers?ctx.getControllers()||[]:[];
      list.forEach(function(controller){
        var old=controller.getObjectByName('ray');
        if(old)old.visible=false;
      });
      var controller=root.actions.controller();
      if(!controller||root.pointer.holdingDice){
        line.visible=false;notch.visible=false;hover=null;clearHot();return;
      }
      controller.updateWorldMatrix(true,false);
      _o.setFromMatrixPosition(controller.matrixWorld);
      _d.set(0,0,-1).transformDirection(controller.matrixWorld);
      ray.set(_o,_d);
      var panels=(root.uiPanels||[]).filter(function(panel){return panel.group.visible;});
      var meshes=panels.map(function(panel){return panel.fill;});
      var hits=meshes.length?ray.intersectObjects(meshes,false):[];
      var hit=hits.length?hits[0]:null;
      var panel=null;
      if(hit){
        panels.forEach(function(item){if(item.fill===hit.object)panel=item;});
      }
      var target=root.hitTarget?root.hitTarget(panel,hit):null;
      var onButton=!!target;
      hover=onButton?{panel:panel,intersection:hit,id:target.id}:null;
      var selectDown=root.actions.down('select');
      clearHot(onButton?panel:null);
      if(onButton)panel.setHot(true,selectDown,target.id);
      if(onButton&&panel!==lastHot)root.actions.pulse(0.18,16);
      if(onButton&&root.actions.just('select')){
        root.actions.pulse(0.55,36);
        if(panel.onPick)panel.onPick(target.id);
      }
      lastHot=onButton?panel:null;
      var dist=hit?hit.distance:2;
      _end.copy(_o).addScaledVector(_d,dist);
      line.geometry.setFromPoints([_o.clone(),_end.clone()]);
      line.geometry.computeBoundingSphere();
      line.visible=true;
      if(hit){
        notch.visible=true;
        notch.position.copy(hit.point);
        notch.lookAt(_o);
      }else notch.visible=false;
    }
  };

  function clearHot(keep){
    (root.uiPanels||[]).forEach(function(panel){
      if(panel!==keep)panel.setHot(false,false);
    });
  }
})(globalThis.CorhavenXR=globalThis.CorhavenXR||{});
