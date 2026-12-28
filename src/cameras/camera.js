import * as THREE from 'three';
const modes=['chase','close','hood','cockpit','free'];
export class CameraRig{
 constructor(camera){this.camera=camera;this.mode='chase';this.look=new THREE.Vector3()}
 setMode(mode){if(modes.includes(mode))this.mode=mode}
 update(car,dt){const p=car.position,forward=new THREE.Vector3(Math.sin(car.rotation.y),0,Math.cos(car.rotation.y));let offset;
  if(this.mode==='hood')offset=new THREE.Vector3(0,1.65,1.1).applyAxisAngle(new THREE.Vector3(0,1,0),car.rotation.y);
  else if(this.mode==='cockpit')offset=new THREE.Vector3(0,1.5,.1).applyAxisAngle(new THREE.Vector3(0,1,0),car.rotation.y);
  else if(this.mode==='close')offset=new THREE.Vector3(0,3.2,-6.2).applyAxisAngle(new THREE.Vector3(0,1,0),car.rotation.y);
  else if(this.mode==='free')offset=new THREE.Vector3(7,5,-10).applyAxisAngle(new THREE.Vector3(0,1,0),car.rotation.y);
  else offset=new THREE.Vector3(0,5.1,-10.5).applyAxisAngle(new THREE.Vector3(0,1,0),car.rotation.y);
  const target=p.clone().add(offset);this.camera.position.lerp(target,1-Math.exp(-dt*4.5));const look=p.clone().add(new THREE.Vector3(0,this.mode==='cockpit'?1.25:1,0)).add(forward.multiplyScalar(this.mode==='hood'?15:5));this.camera.lookAt(look);
 }
}