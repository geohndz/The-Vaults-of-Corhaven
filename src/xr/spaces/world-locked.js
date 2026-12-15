/* WorldLocked: place once in front of the viewer, then leave it until recenter(). */
(function(root){
  function WorldLocked(object){
    this.object=object;
    this.opts=null;
  }
  WorldLocked.prototype.placeInFrontOfViewer=function(cam,opts){
    opts=opts||{};
    this.opts=opts;
    var distance=opts.distance!=null?opts.distance:1.6;
    var heightOffset=opts.heightOffset!=null?opts.heightOffset:-0.1;
    var pitch=opts.pitch!=null?opts.pitch:5*Math.PI/180;
    var eye=new THREE.Vector3();
    var q=new THREE.Quaternion();
    cam.getWorldPosition(eye);
    cam.getWorldQuaternion(q);
    var fwd=new THREE.Vector3(0,0,-1).applyQuaternion(q);
    fwd.y=0;
    if(fwd.lengthSq()<1e-8)fwd.set(0,0,-1);
    fwd.normalize();
    var drop=root.comfort&&root.comfort.drop?root.comfort.drop():0;
    var obj=this.object;
    if(opts.atViewer){
      obj.position.copy(eye);
      obj.position.y=eye.y+heightOffset-drop;
      var euler=new THREE.Euler().setFromQuaternion(q,'YXZ');
      obj.quaternion.setFromAxisAngle(new THREE.Vector3(0,1,0),euler.y);
      obj.updateMatrixWorld(true);
      return;
    }
    obj.position.copy(eye).addScaledVector(fwd,distance);
    obj.position.y=eye.y+heightOffset-drop;
    obj.up.set(0,1,0);
    obj.lookAt(eye);
    /* three.js points a mesh's +Z at the target, which is the face of the panel.
       Tip the top away so a panel hung below the eyes leans toward the viewer. */
    obj.rotateX(-pitch);
    obj.updateMatrixWorld(true);
  };
  WorldLocked.prototype.recenter=function(cam){
    this.placeInFrontOfViewer(cam,this.opts||{});
  };
  root.WorldLocked=WorldLocked;
})(globalThis.CorhavenXR=globalThis.CorhavenXR||{});
