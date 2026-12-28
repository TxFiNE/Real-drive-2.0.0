export class VehicleController {
  constructor(){this.speed=0;this.heading=0;this.steer=0;this.x=0;this.z=0;this.yawVelocity=0;this.rpm=900;this.gear=1;this.slip=0;}
  update(dt,input,wet=false){
    const throttle=input.gas?1:0, brake=input.brake?1:0, hand=input.handbrake?1:0;
    const maxForward=wet?39:48, accel=throttle?15:0, drag=0.8+(wet?0.25:0);
    this.speed+=accel*dt; this.speed-=Math.sign(this.speed)*drag*dt;
    if(brake)this.speed-=Math.sign(this.speed)*26*dt;
    if(hand)this.speed-=Math.sign(this.speed)*8*dt;
    this.speed=Math.max(-12,Math.min(maxForward,this.speed));
    const targetSteer=(input.left?-1:0)+(input.right?1:0);
    this.steer+=(targetSteer-this.steer)*Math.min(1,dt*7);
    const speedFactor=Math.min(1,Math.abs(this.speed)/8);
    const grip=hand?0.48:(wet?0.76:1);
    this.yawVelocity+=(this.steer*this.speed*0.026*grip-this.yawVelocity)*Math.min(1,dt*3.5);
    this.heading+=this.yawVelocity*dt;
    this.x+=Math.sin(this.heading)*this.speed*dt;
    this.z+=Math.cos(this.heading)*this.speed*dt;
    this.slip=Math.min(1,Math.abs(this.yawVelocity)*0.45+(hand?0.35:0));
    this.rpm=900+Math.abs(this.speed)*105+(throttle?500:0);
    this.gear=this.speed<1?1:Math.min(6,Math.max(1,Math.floor(Math.abs(this.speed)/8)+1));
  }
  reset(){this.speed=0;this.heading=0;this.steer=0;this.x=0;this.z=0;this.yawVelocity=0;this.slip=0;}
}