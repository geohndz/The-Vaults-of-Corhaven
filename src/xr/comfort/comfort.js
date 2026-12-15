/* Seated drop and the Quest performance choices that do not need a new library.
   KTX2 is not vendored, and the board meshes are shared with flat play, so neither
   is used here. three r128 cannot change the framebuffer scale once a session is presenting. */
(function(root){
  var DROP=0.35;
  var tuned=false;

  function seated(){
    return !!(root.settings&&root.settings.get&&root.settings.get().seated);
  }
  function drop(){return seated()?DROP:0;}

  root.comfort={
    drop:drop,
    scale:1,
    foveation:null,
    prepare:function(renderer){
      var quest=/Quest|OculusBrowser/i.test(navigator.userAgent||'');
      root.comfort.scale=quest?0.85:1;
      if(!quest||!renderer||!renderer.xr||!renderer.xr.setFramebufferScaleFactor)return;
      try{renderer.xr.setFramebufferScaleFactor(0.85);}catch(e){}
    },
    tune:function(session){
      if(tuned||!session)return;
      var layer=null;
      try{layer=session.renderState&&session.renderState.baseLayer;}catch(e){}
      if(!layer)return;
      tuned=true;
      try{
        if('fixedFoveation' in layer)layer.fixedFoveation=1;
      }catch(e){}
      root.comfort.foveation=('fixedFoveation' in layer)?layer.fixedFoveation:null;
    }
  };
})(globalThis.CorhavenXR=globalThis.CorhavenXR||{});
