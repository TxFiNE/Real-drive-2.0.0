import * as THREE from 'three';
export function createCar(scene){
 const car=new THREE.Group();const paint=new THREE.MeshStandardMaterial({color:0x087fb8,metalness:.78,roughness:.24});const dark=new THREE.MeshStandardMaterial({color:0x101820,metalness:.35,roughness:.32});const glass=new THREE.MeshPhysicalMaterial({color:0x102b3b,metalness:.25,roughness:.12,transparent:true,opacity:.82});
 const body=new THREE.Mesh(new THREE.BoxGeometry(2.05,.62,4.25),paint);body.position.y=.78;body.castShadow=true;car.add(body);
 const cabin=new THREE.Mesh(new THREE.BoxGeometry(1.62,.68,1.95),glass);cabin.position.set(0,1.36,-.18);cabin.castShadow=true;car.add(cabin);
 const hood=new THREE.Mesh(new THREE.BoxGeometry(1.92,.16,1.12),paint);hood.position.set(0,1.02,1.28);car.add(hood);
 const bumper=new THREE.Mesh(new THREE.BoxGeometry(2.02,.22,.28),dark);bumper.position.set(0,.52,2.12);car.add(bumper);
 const wheels=[];const wheelGeo=new THREE.CylinderGeometry(.43,.43,.28,20);wheelGeo.rotateZ(Math.PI/2);
 for(const x of [-1.05,1.05])for(const z of [-1.35,1.42]){const w=new THREE.Mesh(wheelGeo,dark);w.position.set(x,.48,z);w.castShadow=true;car.add(w);wheels.push(w)}
 const headMat=new THREE.MeshStandardMaterial({color:0xe9f8ff,emissive:0x8acfff,emissiveIntensity:1.5});for(const x of [-.68,.68]){const h=new THREE.Mesh(new THREE.BoxGeometry(.42,.14,.08),headMat);h.position.set(x,.86,2.16);car.add(h)}
 const tailMat=new THREE.MeshStandardMaterial({color:0xff3434,emissive:0xff1111,emissiveIntensity:1.2});for(const x of [-.7,.7]){const t=new THREE.Mesh(new THREE.BoxGeometry(.42,.13,.08),tailMat);t.position.set(x,.87,-2.16);car.add(t)}
 scene.add(car);return {group:car,wheels};
}