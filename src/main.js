import * as THREE from 'three';
import {VehicleController} from './physics/vehicle.js';
import {buildWorld} from './environment/world.js';
import {createCar} from './vehicles/car.js';
import {CameraRig} from './cameras/camera.js';

const mount=document.querySelector('#game');
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;mount.appendChild(renderer.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color(0x91b6c8);scene.fog=new THREE.Fog(0x91b6c8,90,430);
const camera=new THREE.PerspectiveCamera(65,innerWidth/innerHeight,.1,1400);camera.position.set(0,5,-10);
scene.add(new THREE.HemisphereLight(0xc9eaff,0x35402f,1.65));const sun=new THREE.DirectionalLight(0xffe4bd,3.1);sun.position.set(-45,85,35);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-55;sun.shadow.camera.right=55;sun.shadow.camera.top=55;sun.shadow.camera.bottom=-55;scene.add(sun);
let quality=localStorage.getItem('rd-quality')||'medium';buildWorld(scene,quality);const {group:car,wheels}=createCar(scene);const rig=new CameraRig(camera);const physics=new VehicleController();
const keys={gas:false,brake:false,left:false,right:false,handbrake:false};const keyMap={KeyW:'gas',ArrowUp:'gas',KeyS:'brake',ArrowDown:'brake',KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right',Space:'handbrake'};
addEventListener('keydown',e=>{if(keyMap[e.code]){keys[keyMap[e.code]]=true;e.preventDefault()}if(e.code==='KeyC')cycleCamera();if(e.code==='KeyR')resetCar();if(e.code==='Escape')toggleSettings(true)});addEventListener('keyup',e=>{if(keyMap[e.code])keys[keyMap[e.code]]=false});
function cycleCamera(){const list=['chase','close','hood','cockpit','free'];rig.setMode(list[(list.indexOf(rig.mode)+1)%list.length]);document.querySelector('#camera').value=rig.mode;toast('CAMERA · '+rig.mode.toUpperCase())}
function resetCar(){physics.reset();car.position.set(0,0,0);car.rotation.set(0,0,0);toast('VEHICLE RESET')}
const $=s=>document.querySelector(s);function toast(t){$('#toast').textContent=t;$('#toast').classList.add('show');setTimeout(()=>$('#toast').classList.remove('show'),1700)}
function toggleSettings(open){$('#settings').classList.toggle('open',open)}$('#settings-open').onclick=()=>toggleSettings(true);$('#settings-close').onclick=$('#resume').onclick=()=>toggleSettings(false);
$('#camera').onchange=e=>{rig.setMode(e.target.value);toast('CAMERA UPDATED')};
function applyQuality(q){quality=q;localStorage.setItem('rd-quality',q);renderer.setPixelRatio(Math.min(devicePixelRatio,q==='low'?1:q==='medium'?1.4:2));renderer.shadowMap.enabled=q!=='low'&&$('#shadows').value!=='off';sun.shadow.mapSize.set(q==='high'?2048:1024, q==='high'?2048:1024);toast('GRAPHICS · '+q.toUpperCase())}
$('#quality').value=quality;$('#quality').onchange=e=>applyQuality(e.target.value);$('#shadows').onchange=e=>{renderer.shadowMap.enabled=e.target.value!=='off'&&quality!=='low';sun.shadow.mapSize.set(e.target.value==='high'?2048:1024,e.target.value==='high'?2048:1024)};
let wet=false;$('#weather').onchange=e=>{wet=e.target.value==='rain';scene.fog.color.set(e.target.value==='mist'?0x9caeb2:wet?0x536a78:0x91b6c8);scene.fog.near=e.target.value==='mist'?35:90;scene.fog.far=e.target.value==='mist'?230:430;renderer.toneMappingExposure=wet?.85:1.12;toast('WEATHER · '+e.target.value.toUpperCase())};
document.querySelectorAll('[data-control]').forEach(btn=>{const k=btn.dataset.control;const prop=k==='gas'?'gas':k==='brake'?'brake':k;btn.addEventListener('pointerdown',e=>{e.preventDefault();keys[prop]=true;btn.setPointerCapture(e.pointerId)});['pointerup','pointercancel','lostpointercapture'].forEach(ev=>btn.addEventListener(ev,()=>keys[prop]=false))});
let last=performance.now();function animate(now){requestAnimationFrame(animate);const dt=Math.min((now-last)/1000,.04);last=now;physics.update(dt,keys,wet);car.position.set(physics.x,0,physics.z);car.rotation.y=physics.heading;wheels.forEach((w,i)=>{w.rotation.x+=physics.speed*dt/0.43;if(i<2)w.rotation.y=physics.steer*.42});rig.update(car,dt);
 $('#speed').textContent=String(Math.round(Math.abs(physics.speed)*3.6)).padStart(3,'0');$('#gear').textContent=physics.gear;$('#rpm').textContent='ENGINE · '+Math.round(physics.rpm)+' RPM';$('#rpm-bar').style.width=Math.min(100,physics.rpm/7000*100)+'%';$('#drive-label').textContent=physics.slip>.35?'DRIFT ACTIVE':'ENGINE ON';$('#mode-label').textContent='FREE ROAM';renderer.render(scene,camera)}requestAnimationFrame(animate);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
setTimeout(()=>{const l=$('#loading');l.style.opacity='0';setTimeout(()=>l.remove(),650)},900);