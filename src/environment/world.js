import * as THREE from 'three';
export function buildWorld(scene,quality='medium'){
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(1200,1200),new THREE.MeshStandardMaterial({color:0x263b32,roughness:1}));ground.rotation.x=-Math.PI/2;ground.position.y=-.12;ground.receiveShadow=true;scene.add(ground);
  const roadMat=new THREE.MeshStandardMaterial({color:0x252a30,roughness:.88,metalness:.02});
  const road=new THREE.Mesh(new THREE.PlaneGeometry(22,1200),roadMat);road.rotation.x=-Math.PI/2;road.position.y=-.04;road.receiveShadow=true;scene.add(road);
  const lineMat=new THREE.MeshStandardMaterial({color:0xd9d8c8,roughness:.8});
  for(let z=-580;z<600;z+=13){const dash=new THREE.Mesh(new THREE.BoxGeometry(.22,.025,6),lineMat);dash.position.set(0,.01,z);scene.add(dash)}
  for(const x of [-10.65,10.65]){const edge=new THREE.Mesh(new THREE.BoxGeometry(.18,.04,1200),new THREE.MeshStandardMaterial({color:0xe8e5d7}));edge.position.set(x,.015,0);scene.add(edge)}
  const treeMat=new THREE.MeshStandardMaterial({color:0x244a36,roughness:1}),trunkMat=new THREE.MeshStandardMaterial({color:0x493729});
  const count=quality==='low'?65:quality==='medium'?130:210;
  for(let i=0;i<count;i++){
    const side=i%2?1:-1,z=-560+((i*47)%1120),x=side*(19+(i%5)*5);
    const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.22,.35,2.4,6),trunkMat);trunk.position.set(x,1.1,z);scene.add(trunk);
    const crown=new THREE.Mesh(new THREE.ConeGeometry(2.2+(i%3)*.45,5.5+(i%4),7),treeMat);crown.position.set(x,4.2,z);scene.add(crown);
  }
  const mountainMat=new THREE.MeshStandardMaterial({color:0x344c50,roughness:1});
  for(let i=0;i<24;i++){const m=new THREE.Mesh(new THREE.ConeGeometry(22+(i%4)*8,38+(i%5)*12,6),mountainMat);m.position.set((i%2?1:-1)*(100+(i%4)*30),12,-500+i*43);scene.add(m)}
  const station=new THREE.Group();const base=new THREE.Mesh(new THREE.BoxGeometry(13,4,9),new THREE.MeshStandardMaterial({color:0x8b9696,roughness:.8}));base.position.y=2;station.add(base);const roof=new THREE.Mesh(new THREE.BoxGeometry(15,.6,11),new THREE.MeshStandardMaterial({color:0x147da5,metalness:.25,roughness:.4}));roof.position.y=4.3;station.add(roof);station.position.set(29,0,-55);scene.add(station);
  return {ground,road};
}