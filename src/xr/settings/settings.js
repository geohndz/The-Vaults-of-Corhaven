/* Comfort choices for the headset. Flat play does not read these. */
(function(root){
  var KEY='corhaven-xr-comfort';
  var defaults={
    seated:false, hand:'right', follow:0.35, track:'follow',
    scale:1, reduced:false, haptics:true, chime:0.12
  };

  function load(){
    var saved={};
    try{saved=JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch(e){}
    var out={};
    Object.keys(defaults).forEach(function(k){out[k]=defaults[k];});
    Object.keys(defaults).forEach(function(k){if(saved[k]!=null)out[k]=saved[k];});
    try{if(localStorage.getItem('corhaven-xr-hand')==='left')out.hand='left';}catch(e){}
    if(out.hand!=='left')out.hand='right';
    if(out.follow!==0.2&&out.follow!==0.35&&out.follow!==0.6)out.follow=0.35;
    if(out.track!=='board')out.track='follow';
    if(out.scale!==0&&out.scale!==1&&out.scale!==2)out.scale=1;
    if(out.chime!==0&&out.chime!==0.12&&out.chime!==0.28)out.chime=0.12;
    out.seated=!!out.seated;
    out.reduced=!!out.reduced;
    out.haptics=out.haptics!==false;
    return out;
  }

  var current=load();

  function save(){
    try{
      localStorage.setItem(KEY,JSON.stringify(current));
      localStorage.setItem('corhaven-xr-hand',current.hand==='left'?'left':'right');
    }catch(e){}
  }

  function apply(){
    if(root.hud&&root.hud.settings){
      root.hud.settings.followSeconds=current.follow;
      root.hud.settings.trackPlace=current.track;
      root.hud.settings.chime=current.chime;
    }
    if(root.actions&&root.actions.setHand)root.actions.setHand(current.hand);
    if(root.placement&&root.placement.setSeated)root.placement.setSeated(current.seated);
    if(root.placement&&root.placement.setScale)root.placement.setScale(current.scale);
  }

  root.settings={
    get:function(){return current;},
    set:function(patch){
      var wasSeated=current.seated;
      Object.keys(patch||{}).forEach(function(k){
        if(Object.prototype.hasOwnProperty.call(defaults,k))current[k]=patch[k];
      });
      save();
      apply();
      if(current.seated!==wasSeated){
        if(root.hud&&root.hud.snap)root.hud.snap();
        if(root.screens&&root.screens.recenter)root.screens.recenter();
      }
    },
    apply:apply
  };
})(globalThis.CorhavenXR=globalThis.CorhavenXR||{});
