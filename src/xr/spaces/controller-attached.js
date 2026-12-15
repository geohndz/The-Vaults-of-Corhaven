/* Parents an object to a controller and keeps a local offset. Hides when the controller is gone. */
(function(root){
  function ControllerAttached(object){
    this.object=object;
    this.offset=new THREE.Vector3();
    this.host=null;
  }
  ControllerAttached.prototype.setHost=function(host,offset){
    if(this.host===host){
      if(offset&&!this.offset.equals(offset)){
        this.offset.copy(offset);
        this.object.position.copy(this.offset);
      }
      this.object.visible=!!host;
      return;
    }
    if(this.object.parent)this.object.parent.remove(this.object);
    this.host=host||null;
    if(!host){this.object.visible=false;return;}
    if(offset)this.offset.copy(offset);
    this.object.position.copy(this.offset);
    host.add(this.object);
    this.object.visible=true;
  };
  ControllerAttached.prototype.face=function(point){
    if(!this.object.visible||!this.host)return;
    this.object.lookAt(point);
  };
  root.ControllerAttached=ControllerAttached;
})(globalThis.CorhavenXR=globalThis.CorhavenXR||{});
