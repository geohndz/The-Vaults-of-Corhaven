/* Optional hand tracking for the new session. Pinch is select. A pinch away from a
   button is also the dice grab. The older hand outlines stay on the previous path. */
(function(root){
  var ctx=null;

  function controllers(){
    return ctx&&ctx.getControllers?ctx.getControllers()||[]:[];
  }
  function space(which){
    var xr=ctx&&ctx.renderer&&ctx.renderer.xr;
    if(!xr||!xr.getHand)return null;
    var list=controllers();
    for(var i=0;i<list.length;i++){
      var input=list[i].userData&&list[i].userData.inputSource;
      if(!input||!input.hand)continue;
      var hand=input.handedness==='left'?'left':'right';
      if(which&&hand!==which)continue;
      return xr.getHand(i);
    }
    return null;
  }
  function pinching(which){
    var hand=space(which);
    return !!(hand&&hand.inputState&&hand.inputState.pinching);
  }

  root.hands={
    attach:function(next){ctx=next;},
    space:space,
    pinching:pinching,
    using:function(){return !!(space('left')||space('right'));}
  };
})(globalThis.CorhavenXR=globalThis.CorhavenXR||{});
