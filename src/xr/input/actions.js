/* One map from controller buttons to named actions. Other XR code listens here. */
(function(root){
  var ctx=null,listening=false;
  var listeners={},held={},just={},axis={x:0,y:0};
  var triggerWas=false,confirmWas=false,secondaryWas=false,settingsWas=false;
  var backHeld=0,backFired=false,selectQueued=false;
  var navDir=0,navHeld=0;
  var dominantInput=null,dominantController=null;
  var bound=[];

  function leftHanded(){
    try{return localStorage.getItem('corhaven-xr-hand')==='left';}catch(e){return false;}
  }
  /* Which named action a physical button produces. Primary is A on the right and X on the left. */
  function face(hand,button,left){
    var dominant=left?'left':'right';
    if(button==='squeeze')return 'grab';
    if(button==='menu'&&hand==='left')return 'settings';
    if(button==='trigger')return hand===dominant?'select':null;
    if(button==='stick')return hand===dominant?'navigate':null;
    if(button==='primary')return hand===dominant?'confirm':'secondary';
    if(button==='secondary')return hand===dominant?'back':'secondary';
    return null;
  }
  function controllers(){
    return ctx&&ctx.getControllers?ctx.getControllers()||[]:[];
  }
  function inputOf(controller){
    return controller&&controller.userData&&controller.userData.inputSource;
  }
  function emit(name,detail){
    just[name]=detail||true;
    var list=listeners[name]||[];
    list.forEach(function(fn){fn({name:name,detail:detail||null});});
  }
  function pressed(gp,index){
    return !!(gp&&gp.buttons&&gp.buttons[index]&&gp.buttons[index].pressed);
  }
  function onSelectStart(ev){
    var input=ev&&ev.target&&ev.target.userData&&ev.target.userData.inputSource;
    if(input&&input.handedness){
      var left=leftHanded();
      var dominant=left?'left':'right';
      var hand=input.handedness==='left'?'left':'right';
      if(hand!==dominant)return;
    }
    selectQueued=true;
  }

  root.actions={
    face:face,
    on:function(name,fn){
      listeners[name]=listeners[name]||[];
      listeners[name].push(fn);
      return function(){
        var list=listeners[name];
        var i=list.indexOf(fn);
        if(i>=0)list.splice(i,1);
      };
    },
    down:function(name){return !!held[name];},
    just:function(name){return !!just[name];},
    axis:function(){return {x:axis.x,y:axis.y};},
    controller:function(){return dominantController;},
    input:function(){return dominantInput;},
    setHand:function(hand){
      try{localStorage.setItem('corhaven-xr-hand',hand==='left'?'left':'right');}catch(e){}
    },
    pulse:function(strength,ms){
      if(root.settings&&root.settings.get&&root.settings.get().haptics===false)return;
      var gp=dominantInput&&dominantInput.gamepad;
      var haptic=gp&&gp.hapticActuators&&gp.hapticActuators[0];
      if(haptic&&haptic.pulse){haptic.pulse(strength,ms);return;}
      if(gp&&gp.vibrationActuator&&gp.vibrationActuator.playEffect){
        gp.vibrationActuator.playEffect('dual-rumble',{duration:ms,strongMagnitude:strength,weakMagnitude:strength*0.6});
      }
    },
    begin:function(){
      if(listening)return;
      listening=true;
      bound=[];
      controllers().forEach(function(controller){
        controller.addEventListener('selectstart',onSelectStart);
        bound.push(controller);
      });
    },
    end:function(){
      bound.forEach(function(controller){controller.removeEventListener('selectstart',onSelectStart);});
      bound=[];
      listening=false;
      held={};just={};
      triggerWas=confirmWas=secondaryWas=settingsWas=false;
      backHeld=0;backFired=false;selectQueued=false;
      dominantInput=null;dominantController=null;
      axis.x=axis.y=0;
    },
    tick:function(dt){
      just={};
      if(!ctx)return;
      dt=dt||0.016;
      var left=leftHanded();
      var dominant=left?'left':'right';
      held={};
      dominantInput=null;dominantController=null;
      var stickGp=null,sawBack=false,sawSecondary=false,sawSettings=false,sawConfirm=false,sawTrigger=false;
      controllers().forEach(function(controller){
        var input=inputOf(controller);
        if(!input)return;
        var hand=input.handedness==='left'?'left':'right';
        var gp=input.gamepad;
        var isHand=!!input.hand;
        var pinch=!!(root.hands&&root.hands.pinching&&root.hands.pinching(hand));
        if(!gp&&!pinch&&!isHand)return;
        if(hand===dominant){
          dominantInput=input;
          dominantController=controller;
          if(gp&&!isHand)stickGp=gp;
        }
        if(gp&&!isHand){
          if(pressed(gp,0)&&face(hand,'trigger',left)==='select'){held.select=true;sawTrigger=true;}
          if(pressed(gp,1))held.grab=true;
          if(pressed(gp,4)){
            var primary=face(hand,'primary',left);
            if(primary==='confirm')sawConfirm=true;
            if(primary==='secondary')sawSecondary=true;
          }
          if(pressed(gp,5)){
            var second=face(hand,'secondary',left);
            if(second==='back')sawBack=true;
            if(second==='secondary')sawSecondary=true;
          }
          if(hand==='left'&&pressed(gp,6))sawSettings=true;
        }
        if(isHand&&(pinch||(gp&&pressed(gp,0)))){
          if(hand===dominant){
            held.select=true;
            sawTrigger=true;
            if(pinch&&!(root.pointer&&root.pointer.hover))held.grab=true;
          }else if(pinch)sawSettings=true;
        }
      });
      held.confirm=sawConfirm;
      held.back=sawBack;
      held.secondary=sawSecondary;
      held.settings=sawSettings;
      if((sawTrigger&&!triggerWas)||selectQueued)emit('select');
      triggerWas=sawTrigger;
      selectQueued=false;
      if(sawConfirm&&!confirmWas)emit('confirm');
      confirmWas=sawConfirm;
      if(sawSecondary&&!secondaryWas)emit('secondary');
      secondaryWas=sawSecondary;
      if(sawSettings&&!settingsWas)emit('settings');
      settingsWas=sawSettings;
      if(sawBack){
        backHeld+=dt;
        if(!backFired&&backHeld>=1){emit('recenter');backFired=true;}
      }else{
        if(backHeld>0.05&&!backFired)emit('back');
        backHeld=0;backFired=false;
      }
      axis.x=axis.y=0;
      if(stickGp&&stickGp.axes&&stickGp.axes.length){
        if(stickGp.axes.length>2){axis.x=stickGp.axes[2]||0;axis.y=stickGp.axes[3]||0;}
        else{axis.x=stickGp.axes[0]||0;axis.y=stickGp.axes[1]||0;}
      }
      var dir=0;
      if(Math.abs(axis.x)>Math.abs(axis.y)){if(axis.x>0.55)dir=1;else if(axis.x<-0.55)dir=-1;}
      else if(axis.y>0.55)dir=2;else if(axis.y<-0.55)dir=-2;
      if(dir!==navDir){navDir=dir;navHeld=0;if(dir)emit('navigate',{dir:dir});}
      else if(dir){
        navHeld+=dt;
        if(navHeld>0.28){emit('navigate',{dir:dir});navHeld-=0.16;}
      }
    }
  };

  root.actions.attach=function(next){ctx=next;};
})(globalThis.CorhavenXR=globalThis.CorhavenXR||{});
