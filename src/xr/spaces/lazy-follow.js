/* LazyFollow: a panel stays put until the head turns past a deadzone, then glides.
   It always turns to face the viewer around the vertical axis. Settings are degrees. */
(function(root){
  var DEG=Math.PI/180;
  var _eye=new THREE.Vector3(),_q=new THREE.Quaternion(),_local=new THREE.Vector3();
  var _target=new THREE.Vector3(),_to=new THREE.Vector3(),_inv=new THREE.Quaternion();
  var _flat=new THREE.Vector3(),_ahead=new THREE.Vector3();

  function wrap(a){
    while(a>Math.PI)a-=Math.PI*2;
    while(a<-Math.PI)a+=Math.PI*2;
    return a;
  }
  function angles(v){
    var yaw=Math.atan2(v.x,-v.z);
    var pitch=Math.asin(Math.max(-1,Math.min(1,v.y)));
    return {yaw:yaw,pitch:pitch};
  }

  function LazyFollow(object, read){
    this.object=object;
    this.read=read;
    this.placed=false;
    this.force=false;
    this.sig='';
  }
  LazyFollow.prototype.tick=function(cam, dt){
    if(!cam||!this.object)return;
    dt=dt||0.016;
    var opt=this.read?this.read():{};
    var distance=opt.distance!=null?opt.distance:1.6;
    var yaw=(opt.yaw||0)*DEG;
    var pitch=(opt.pitch||0)*DEG;
    var deadYaw=(opt.deadzoneYaw!=null?opt.deadzoneYaw:25)*DEG;
    var deadPitch=(opt.deadzonePitch!=null?opt.deadzonePitch:15)*DEG;
    var tau=opt.followSeconds!=null?opt.followSeconds:0.35;
    var drop=root.comfort&&root.comfort.drop?root.comfort.drop():0;
    var sig=distance+'|'+yaw+'|'+pitch+'|'+drop;
    if(sig!==this.sig){this.sig=sig;if(this.placed)this.force=true;}
    cam.getWorldPosition(_eye);
    cam.getWorldQuaternion(_q);
    _local.set(Math.sin(yaw)*Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw)*Math.cos(pitch)).multiplyScalar(distance);
    _target.copy(_eye).add(_local.applyQuaternion(_q));
    _target.y-=drop;
    if(!this.placed){
      this.object.position.copy(_target);
      this.placed=true;
      this.force=false;
      this.face(cam);
      return;
    }
    _to.copy(this.object.position).sub(_eye);
    if(_to.lengthSq()<1e-8)_to.set(0,0,-1);
    _to.normalize();
    _inv.copy(_q).invert();
    _to.applyQuaternion(_inv);
    var here=angles(_to);
    var want=angles(_local.set(Math.sin(yaw)*Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw)*Math.cos(pitch)));
    var dYaw=Math.abs(wrap(here.yaw-want.yaw));
    var dPitch=Math.abs(here.pitch-want.pitch);
    if(this.force||dYaw>deadYaw||dPitch>deadPitch){
      var a=1-Math.exp(-dt/Math.max(0.05,tau));
      this.object.position.lerp(_target,a);
      if(dYaw<DEG&&dPitch<DEG)this.force=false;
    }
    this.face(cam);
  };
  LazyFollow.prototype.face=function(cam){
    cam.getWorldPosition(_eye);
    _flat.set(_eye.x, this.object.position.y, _eye.z);
    if(_flat.distanceToSquared(this.object.position)<1e-8){
      cam.getWorldQuaternion(_q);
      _ahead.set(0,0,-1).applyQuaternion(_q);
      _flat.copy(this.object.position).add(_ahead);
    }
    this.object.up.set(0,1,0);
    this.object.lookAt(_flat);
  };
  LazyFollow.prototype.snap=function(){this.placed=false;};

  root.LazyFollow=LazyFollow;
})(globalThis.CorhavenXR=globalThis.CorhavenXR||{});
