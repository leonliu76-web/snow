'use strict'
const $=s=>document.querySelector(s), canvas=$('canvas'), ctx=canvas.getContext('2d',{alpha:false}),play=$('#play'),music=$('#music'),file=$('#file'),msg=$('#message'),audio=$('audio'),notice=$('#notice')
const {PI,sin,cos,min,max,floor,abs}=Math, lerp=(x,y,a)=>x+(y-x)*a
function smooth(x){x=min(1,max(0,x));return x*x*(3-2*x)}
let ox,oy,w,h
function size(){
 const budget=/Tesla/i.test(navigator.userAgent)?1920:3200
 const scale=min(devicePixelRatio,budget/innerWidth,(budget*.625)/innerHeight)
 const W=canvas.width=Math.round(innerWidth*scale), H=canvas.height=Math.round(innerHeight*scale)
 w=min(W,H*16/9);h=w*9/16;ox=(W-w)/2;oy=(H-h)/2
 msg.style.top=(oy+h*.108)*100/H+'%'
 play.style.top=(oy+h*(play.dataset.gift ? .92 : .883))*100/H+'%'
 ctx.imageSmoothingQuality='high'
}
size();window.addEventListener('resize',size)
const sprites={},grids={"stage": 1, "twirl": 1, "curtsy": 1, "craft8": 1, "inspect": 1, "dancers": 1, "table": 1, "craft3": 1, "pilot": 1, "deer": 1, "boogie": 1, "craft1": 1, "jeweler": 1, "point3": 1, "glide": 1, "sled": 1, "b90": 1, "embrace10": 1, "lake9": 1, "straight9": 1, "g9Room": 1, "s9body": 1, "b91": 1, "catsSit9": 1, "g9Paws": 1, "g9Girl": 1, "d9Bao": 1, "p9base": 1, "noSpecs9": 1, "sleep9": 1, "hall9": 1, "g9GirlMotion": 1, "d9Tea": 1, "tug9": 1, "blanket9": 1, "g9Cats": 1, "g9CatsMotion": 1, "bed9": 1, "frames9": 1, "s9legs": 1, "roll9": 1, "l9Bounds": 1}
function draw(name,index=0,z=1,fx=.5,fy=.5,alpha=1){
 const pic=sprites[name],n=grids[name],pw=pic.width/n,ph=pic.height/n
 const pad=n===1?0:Math.ceil(pw*.012),sw=(pw-2*pad)/z,sh=(ph-2*pad)/z
 const sx=index%n*pw+pad+(pw-2*pad-sw)*fx,sy=floor(index/n)*ph+pad+(ph-2*pad-sh)*fy
 ctx.globalAlpha=alpha
 ctx.drawImage(pic,sx,sy,sw,sh,0,0,1280,720)
 ctx.globalAlpha=1
}
let seed=137
function random(){seed=(seed*16807)%2147483647;return seed/2147483647}
const snow=Array.from({length:171},()=>[random()*1500,random()*820,random(),random()*7])
function flakes(t,wind){
 ctx.fillStyle='#fff9e5'
 for(const [a,b,d,r] of snow){
 const x=(a+1500*60- t*wind*(d+.2)+27*cos(t+r))%1500-100
 const y=(b+t*(26+d*75))%820-65
 ctx.globalAlpha=.21+d*.54;ctx.beginPath();ctx.ellipse(x,y,1+2.6*d,1+d*2+wind*.006,-.6,0,2*PI);ctx.fill()
 }
 ctx.globalAlpha=1
}
function shine(x,y,r){
 ctx.save();ctx.translate(x,y);ctx.globalCompositeOperation='lighter'
 let a=ctx.createRadialGradient(0,0,0,0,0,r)
 a.addColorStop(0,'#fff9bcee');a.addColorStop(.24,'#ffa22d64');a.addColorStop(1,'#ff952200')
 ctx.fillStyle=a;ctx.fillRect(-r,-r,r*2,r*2)
 ctx.fillStyle='#fffbe6';ctx.beginPath()
 for(let k=0;k<8;k++){const b=(k%2?.055:.76)*r;ctx.lineTo(b*cos(k*PI/4),b*sin(k*PI/4))}
 ctx.fill();ctx.restore()
}
function fade(amount,color='#fff1cc'){
 if(amount>0){ctx.globalAlpha=min(amount,1);ctx.fillStyle=color;ctx.fillRect(0,0,1280,720);ctx.globalAlpha=1}
}
function shadow(x,y,r,amount){
 ctx.save();ctx.translate(x,y);ctx.scale(r,r*.134)
 const c=ctx.createRadialGradient(0,0,0,0,0,1)
 c.addColorStop(0,'rgba(42,24,54,'+amount+')');c.addColorStop(1,'rgba(35,15,29,0)')
 ctx.fillStyle=c;ctx.fillRect(-1,-1,2,2);ctx.restore()
}
// Tracking shot, sledge jump, heel spray, then matching cat silhouettes
// land on the first downbeat of performanceCats.
// Tracking shot, sledge jump, heel spray, then matching cat silhouettes
// land on the first downbeat of performanceCats.
function intro(t){
 const ramp=(lo,hi)=>smooth((t-lo)/(hi-lo))
 const q=ramp(0,3.42),rush=ramp(2.92,3.53)
 const z=1.35-.27*q
 draw('stage',0,z,.03+.68*q-.21*ramp(2.96,3.9),.52)
 const progress=1-(1-Math.min(1,t/2.78))**2
 const x=-338+953*progress+85*ramp(2.38,3.45)
 const floorY=448+179*ramp(.05,2.59)
 const flight=Math.max(0,1-((t-1.55)/.53)**2)
 const bounce=Math.max(0,1-((t-2.225)/.145)**2)
 const y=floorY-flight*98-bounce*18+3*Math.sin(15*t)
 const w=552+445*ramp(.15,2.68)+33*rush
 const h=w*sprites.glide.height/sprites.glide.width
 function spray(cx,cy,n,power,offset){
  ctx.save()
  for(let j=0;j<n;j++){
   const p=(t*1.65+j*.683)%1
   const up=power*(.3+.7*Math.sin(j*12.71)**2)
   const px=cx+p*(offset+167*Math.sin(j*76.8))
   const py=cy-4*up*p*(1-p)+32*p
   ctx.globalAlpha=(1-p)*.86
   ctx.fillStyle=j%3?'#ffefda':'#c8e8ff'
   ctx.beginPath();ctx.arc(px,py,1+(j%7)*.94,0,6.29);ctx.fill()
  }
  ctx.restore()
 }
 if(t<3.52){
  ctx.save()
  ctx.globalAlpha=1-ramp(3.36,3.52)
  shadow(x,floorY,w*.49,.59-.4*flight)
  if(flight<.025)spray(x-.35*w,floorY-24,96,103+116*rush,-260)
  ctx.save()
  ctx.translate(x,y);ctx.rotate(.022*Math.sin(7*t)+flight*(t-1.55)*.41-.07*rush)
  ctx.drawImage(sprites.glide,-w/2,-h,w,h)
  ctx.restore()
  if(t>2.08){
   const burst=1-ramp(2.08,2.49)
   for(let j of [-1,1])spray(x+j*w*.35,y-16,75,130*burst+42+145*rush,j*227)
  }
  ctx.restore()
 }
 if(t>=3.45)performanceCats(t-3.9,true)
 // Snow churns up from the runners during braking, hiding the pose change.
 if(t>=2.91){
  ctx.save()
  const a=ramp(2.91,3.47),f=a*(1-ramp(3.47,3.84))
  for(let i=0;i<25;i++){
   const cx=640+Math.sin(i*14.72)*a*735
   const cy=723-a*(180+553*Math.sin(i*42.2)**2)-270*ramp(3.47,3.84)
   const radius=85+251*a
   let g=ctx.createRadialGradient(cx,cy,0,cx,cy,radius)
   g.addColorStop(0,'#fff9ef');g.addColorStop(1,'#e6f3ff00')
   ctx.fillStyle=g;ctx.globalAlpha=.79*f
   ctx.fillRect(cx-radius,cy-radius,radius*2,radius*2)
  }
  ctx.restore()
  fade(.85*smooth(1-Math.abs(t-3.47)/.23),'#fffaf1')
  
 }
 flakes(t,145-127*q)
 fade(1-ramp(0,.38),'#071521')
}

// All tracks share the music clock. Beat zero lands at 4.111 seconds.
function performanceCats(t,arriving=false){
 const beat=(t-.211)/.334
 const bell=(a,w)=>smooth(1-Math.abs(beat-a)/w)
 const push=.085*bell(3,3.2)+.048*bell(11,2.2)+.12*bell(22,2.15)
 if(t>=9.7)flightPan9(t-9.7);else if(!arriving)draw('stage',0,1.08+push,.5-.22*bell(1.5,1.8)+.22*bell(4.6,1.8),.52+.11*push)
 // Atlas, column, horizontal pivot (pelvis), floor, pixels to stage units.
 const frames=[
  [['dancers',0,245,415,.87],['dancers',1,233,414,.87],['dancers',2,239,415,.87],['dancers',3,220,337,.99],
   ['boogie',0,333,602,.65],['boogie',1,340,514,.69],
   ['twirl',0,367,596,.61],['twirl',1,337,597,.61],
   ['curtsy',0,312,596,.55],['curtsy',1,338,595,.59]],
  [['dancers',0,201,416,.82],['dancers',1,206,411,.82],['dancers',2,207,415,.82],['dancers',3,216,331,.99],
   ['boogie',0,294,588,.64],['boogie',1,331,502,.66],
   ['twirl',0,343,585,.6],['twirl',1,293,584,.6],
   ['curtsy',0,302,605,.53],['curtsy',1,336,598,.57]]
 ]
 const TAU=Math.PI*2
 function movement(k,t){
  const beat=(t-.211)/.334
  const ramp=(a,b)=>smooth((beat-a)/(b-a))
  const bell=(a,w)=>smooth(1-Math.abs(beat-a)/w)
  const jump=(a,w)=>Math.max(0,1-((beat-a)/w)**2)
  const turn=ramp(5.7,9.8)-ramp(13.3,17.6)
  const meet=bell(22,1.88), clap=jump(22,.94)
  const last=ramp(27,28.32)
  const d=k?-1:1, side=1-2*turn
  const b=beat-k*.23*(1-ramp(18,20))
  const groove=Math.sin(Math.PI*b/2), skip=Math.sin(Math.PI*b)**2
  const intro=1-ramp(-.65,.03)
  const solo=k?bell(4.6,1.85):bell(1.5,1.82)
  const cross=Math.sin(turn*Math.PI)
  const depth=d*cross*(beat<11?1:-1)
  // The rear dancer vaults over the partner; depth alone must not halve the silhouette.
  const behind=Math.max(0,-depth)
  const scale=1-.035*Math.max(0,depth)-.176*behind+solo*.11-.06*last
  let x=640-d*side*(265-78*solo)+d*(33*groove+16*Math.sin(b*Math.PI))*(1-last)
  let y=605+depth*77-60*behind+solo*22+9*k+528*smooth((t-10.05)/.55)
  let rot=d*(.11*groove+.038*Math.sin(b*Math.PI))
  let lift=skip*(11+solo*31)+intro*109
  const local=b-(k?3:0)
  if(b<5.7){
   if(local>=-.2&&local<2.74){
    rot+=d*.11*Math.sin(local*Math.PI)
   }
  }else if(b<9.8||b>=13.35&&b<17.7){
   const travel=b<11?d:-d
   lift=18*Math.abs(Math.sin((b-(b<11?5.7:13.35))*Math.PI/2.06))+behind**1.05*174
   rot=travel*(.055+.14*Math.sin(b*Math.PI))
  }else if(b<13.35){
   const spin=b-9.8
   rot=.11*Math.sin(spin*TAU/3.55)*d
   lift=28*Math.sin(spin*Math.PI/3.55)
  }else if(b<20.12){
   lift+=jump(19.6,.5)*25
  }else if(b<23.88){
   x=lerp(x,640-d*(k?137:141),meet)
   rot=lerp(rot,d*.13*Math.sin((b-24.5)*Math.PI),ramp(22.98,23.62))*(1-meet)
   const leap=jump(24.5,.89)
   lift=clap*130-11*bell(21,.29)+leap*(k?117:142)
   x+=d*44*leap
   y=lerp(y,k?594:608,meet)
  }else if(b<25.64){
   const leap=jump(24.5,.89)
   lift=leap*(k?117:142)
   x+=d*44*leap
   rot=d*.13*Math.sin((b-24.5)*Math.PI)*(1-ramp(25.12,25.64))
  }else if(b<27.7){
   rot=d*.04*Math.sin((b-25.64)*Math.PI)
   lift=5*skip
  }else{
   rot=.06*Math.sin((b-27.7)*1.2);lift=2*skip
  }
  return {x,y,lift,rot,scale}
 }
 // The atlas has four unique, shutter-integrated inbetweens per gesture.
 // Sample one silhouette per cat. The last pose holds as the camera rises.
 const cells=[[0,1],[1,4],[4,2],[2,1],[1,6],[6,7],[7,-6],[-6,-1],[2,0],[0,3],[0,5],[0,10],[10,8],[10,9],[9,0]]
 function gesture(k){
  const q=t+3.9, delay=k*.077
  const track=k?
   [[0,0],[5.124,1],[5.374,4],[5.665,2],[5.94,1]]:
   [[0,0],[4.045,1],[4.295,4],[4.586,2],[4.87,1],[5.06,0],[5.631,1]]
  track.push([6.015+delay,6],[7.385+delay,1],[7.558+delay,6],
   [7.755+delay,7],[8.043+delay,-6],[8.233+delay,-1],[8.57+delay,-6],
   [9.68+delay,7],[9.856+delay,6],[10.023+delay,1],[10.27+.06*k,4],
   [10.558+.018*k,2],[10.758,0],[11.146,3],[11.773,0],[11.997,5],
   [12.53,0],[12.697,10],[12.907,8],[13.20,10],[13.402,9])
  let pose=track[0][1]
  for(let i=1;i<track.length;i++){
   const [at,next]=track[i],delta=q-at
   if(delta<-.083333)break
   if(delta<.083333){
    const cell=cells.findIndex(([a,b])=>(a===pose&&b===next)||(a===next&&b===pose))
    const phase=Math.max(0,Math.min(3,Math.floor(delta*24+2)))
    return {cell,phase:cells[cell][0]===pose?phase:3-phase}
   }
   pose=next
  }
  if(k&&[6,7,8,9].includes(Math.abs(pose)))pose=-pose
  return {pose}
 }
 function model(k){
  const g=gesture(k), m=movement(k,t)
  // Centered exposure softens jumps between separate choreographic phrases.
  const a=movement(k,t-.057), b=movement(k,t+.057)
  const weight=.265*(1-bell(22,.6))
  const avg=n=>m[n]+weight*(a[n]+b[n]-2*m[n])
  let x=avg('x'), y=avg('y'), lift=avg('lift'), scale=avg('scale'), rot=avg('rot')
  if(arriving){
   const f=smooth((t+.45)/.45),d=k?-1:1
   const airborne=4*f*(1-f),land=smooth((t+.205)/.205)
   x=lerp(640-d*(152+117*f),x,land)
   const base=lerp(471+19*f-airborne*(k?74:103),y-lift,land)
   y=lerp(605+k*9,y,land);lift=y-base
   scale=lerp(.89+.11*f,scale,land)
   rot=lerp(-d*(.14*airborne+.082),rot,land)
   ctx.save();ctx.globalAlpha=smooth((t+.45)/.13)
  }
  shadow(x,y,182*scale,.55-lift*.0022)
  ctx.save()
  ctx.translate(x,y-lift);ctx.rotate(rot)
  ctx.scale(scale,scale)
  if(g.cell!==undefined){
   const sx=(g.phase+(g.cell>=8?4:0))*320,sy=(g.cell%8)*304
   ctx.scale(1/.72,1/.72)
   ctx.drawImage(sprites['b9'+k],sx+.5,sy+.5,319,303,-159.5,-289.5,319,303)
  }else if(g.pose===10){
   const pic=sprites.catsSit9
   ctx.scale(.43,.43)
   ctx.drawImage(pic,k*627,0,627,627,k?-293:-331,-619,627,627)
  }else{
   const [name,col,cx,cy,ratio]=frames[k][Math.abs(g.pose)]
   const image=sprites[name],cw=image.width/(name==='dancers'?4:2),ch=image.height/2
   ctx.scale(g.pose<0?-ratio:ratio,ratio)
   ctx.drawImage(image,col*cw,k*ch,cw,ch,-cx,-cy,cw,ch)
  }
  ctx.restore()
  if(arriving)ctx.restore()
 }
 const front=beat<11?0:1
 model(1-front);model(front)
 // Sparkler burst at the instant the two paws touch.
 const a=beat-21.87
 if(a>=0&&a<1.62){
  shine(640,202,64*Math.max(.002,1-a*1.8))
  for(let i=0;i<23;i++){
   const angle=TAU*i/23,r=(1-Math.exp(-2*a))*(86+38*Math.sin(i*33))
   shine(640+r*Math.cos(angle),202+r*Math.sin(angle)+51*a*a,12*(1-a/1.63))
  }
 }
 if(!arriving)flakes(t+3.9,18)
}

// At the end of the dance, tilt up past the cats to follow the pilot.
// Shared with performanceCats for the last .9 s so both use one sky.
function flightPan9(t){
 const rise=smooth((t-.35)/.55)
 const pull=smooth((t-.9)/1.52)
 const pan=smooth((t-.9)/3.22)
 const close=smooth((t-3.7)/1.42)
 draw('stage',0,1.08+.62*rise-.22*pull+.07*close,
  .5-.16*rise-.29*smooth((t-.9)/1.12)+.95*smooth((t-2.02)/2.92),
  .52*(1-rise)+.87*pan)
}
// Unbroken fly-in: the first 900 ms share the dancers' sky.
// Local (0,0) is the centre of the runners at snow contact.
function flight(t){
 const ramp=(a,b)=>smooth((t-a)/(b-a))
 const near=ramp(.49,3.33),touch=3.55,after=t-touch
 const close=ramp(3.7,5.12),height=604
 const arc=t<touch?0:Math.max(0,1-((after-.16)/.16)**2)
 const rumble=after<0?0:Math.exp(-8*after)*Math.sin(35*after)
 const size=.178+.814*near+.74*close
 const x=-176+653*ramp(-.2,1.89)-180*ramp(1.75,3.42)+78*ramp(3.42,4.53)+220*close
 const y=t<touch?
  151+36*ramp(0,1.5)+47*Math.sin(Math.PI*ramp(.9,3.35))**2+417*Math.pow((t/touch),2.25)+14*Math.sin(5*t)*(1-ramp(2.8,touch)):
  height+70*close-26*arc+8*rumble
 const bank=-.15*Math.cos(3*t)*(1-ramp(.88,2.5))+.127*ramp(1.7,2.91)*(1-ramp(2.95,touch))-.046*arc
 if(t>=.9){
  flightPan9(t)
  const dark=ctx.createLinearGradient(0,0,0,720)
  dark.addColorStop(0,'rgba(4,11,43,'+.29*near*ramp(.9,1.18)+')')
  dark.addColorStop(1,'rgba(7,21,51,0)')
  ctx.fillStyle=dark;ctx.fillRect(0,0,1280,720)
  shadow(x,height+70*close,315*size,.53*ramp(2.52,3.66))
  shadow(x+size*550,height+70*close,217*size,.39*ramp(2.7,3.5))
 }
 ctx.save()
 ctx.translate(x,y);ctx.scale(size,size);ctx.rotate(bank)
 // Tapered golden wake flowing from the sleigh lantern.
 if(t<3.7){
  ctx.save();ctx.globalCompositeOperation='lighter'
  ctx.globalAlpha=1-ramp(2.91,3.69)
  for(let i=0;i<54;i++){
   let p=(i*.618034+t*1.34)%1
   shine(-217-840*p,-113+120*p*p+sin(p*11+i*9)*60*p,(1-p)*(6+10*sin(i)**2))
  }
  ctx.restore()
 }
 // Joint positions in the extended pose. Animate shoulder, knee, hip
 // and hock separately so the torso and antlers never change drawings.
 const cycle=2*PI*(t*1.78+.28+.21*ramp(2.8,3.5))
 const hoof=cos(cycle)
 const dx=563+7*hoof-50*ramp(3.45,4.76)
 const dy=-239-48*cos(3.43*t)*(1-ramp(2.4,3.4))+14*hoof+62*ramp(2.91,3.83)
 const rot=.045*sin(cycle)-.12+.13*ramp(2.6,3.68)
 ctx.save();ctx.translate(dx,dy);ctx.rotate(rot);ctx.scale(.68,.68)
 ctx.translate(-446,-283)
 const deer=sprites.deer
 function patch(x,y,w,h){
  ctx.drawImage(deer,x,y,w,h,x,y,w,h)
 }
 function pivot(X,Y,a){ctx.translate(X,Y);ctx.rotate(a);ctx.translate(-X,-Y)}
 const rear=.5-.5*cos(cycle-.57)
 const fore=.5-.5*cos(cycle+.57)
 ctx.save()
 pivot(307,343,.18-1.34*rear)
 ctx.save()
 ctx.beginPath();ctx.moveTo(186,323);ctx.lineTo(240,330);ctx.lineTo(255,343)
 ctx.lineTo(340,321);ctx.lineTo(340,400);ctx.lineTo(205,400);ctx.closePath();ctx.clip()
 patch(183,321,157,79)
 ctx.restore()
 pivot(203,357,-.06+.98*(.5-.5*cos(cycle-1.51)))
 patch(43,313,183,163)
 ctx.restore()
 ctx.save()
 pivot(535,300,-.16+1.17*fore)
 ctx.save()
 ctx.beginPath();ctx.moveTo(508,275);ctx.lineTo(564,275);ctx.lineTo(597,302)
 ctx.lineTo(658,296);ctx.lineTo(658,337);ctx.lineTo(508,337);ctx.closePath();ctx.clip()
 patch(506,275,155,62)
 ctx.restore()
 pivot(645,312,.01+1.41*(.5-.5*cos(cycle+.13)))
 patch(637,296,159,108)
 ctx.restore()
 ctx.beginPath()
 ctx.moveTo(167,0);ctx.lineTo(800,0);ctx.lineTo(800,290);ctx.lineTo(600,290)
 ctx.quadraticCurveTo(595,331,550,341);ctx.lineTo(479,380);ctx.lineTo(293,380)
 ctx.quadraticCurveTo(240,388,250,330);ctx.lineTo(168,310);ctx.closePath();ctx.clip()
 patch(160,0,637,380)
 ctx.restore()
 ctx.drawImage(sprites.pilot,-300,-343.125,626.625,352.875)
 // Continue the painted traces from the reins to the buckle.
 ctx.lineCap='round'
 for(const j of [0,1]){
  const sy=-194+j*7,ey=dy+5*j
  ctx.beginPath();ctx.moveTo(304,sy)
  ctx.bezierCurveTo(368,sy+6-j*3,dx-112,ey+23+12*j+12*hoof+44*close,dx,ey)
  for(const [color,width] of [['#461d1b',8],['#9f4d24',5],['#ffc25a',1]]){
   ctx.lineWidth=width;ctx.strokeStyle=color;ctx.stroke()
  }
 }
 shine(dx,dy,14+4*sin(18*t))
 shine(-217,-110,57+10*cos(11*t))
 ctx.restore()
 if(t<.9)return
 flakes(t+13.6,18+10*ramp(.9,2.85))
 // Snow thrown up by both runners follows ballistic arcs.
 if(after>0){
  ctx.save()
  for(let i=0;i<240;i++){
   const delay=(i*.61803%1)**2*.86,a=after-delay
   if(a<0||a>1.15)continue
   const v=175+625*(sin(i*813)**2)
   const X=x+size*(i%3===0?225:-208)+(i%3===0?1:-1)*a*(125+437*sin(i*38)**2)
   const Y=height+close*70-a*v+735*a*a
   if(Y>727)continue
   ctx.globalAlpha=.71*(1-a/1.15)
   ctx.fillStyle=i%3?'#f9fbff':'#cee2ff'
   ctx.beginPath();ctx.arc(X,Y,1.6+sin(i)**2*7.3,0,2*PI);ctx.fill()
  }
  ctx.restore()
 }
 if(t>4.35){
  const p=ramp(4.35,5.1)
  for(let i=0;i<8;i++){
   const cx=i*194-36,cy=955-505*p+82*sin(i*4)
   const mist=ctx.createRadialGradient(cx,cy,0,cx,cy,375)
   mist.addColorStop(0,'rgba(251,251,255,.6)')
   mist.addColorStop(1,'rgba(255,248,230,0)')
   ctx.fillStyle=mist;ctx.fillRect(cx-375,cy-375,750,750)
  }
  // Match the opening plate and exact star at the head of starHarvest.
  const reveal=ramp(4.80,5.1)
  if(reveal>0){
   draw('craft1',0,1,.46,.29,reveal)
   const gain=.45+.55*reveal
   ctx.fillStyle='#fff9e5'
   for(const [a,b,d,r] of snow){
    const x=(a+90000-(13.6+t)*10*(d+.2)+27*cos(13.6+t+r))%1500-100
    const y=(b+(13.6+t)*(26+d*75))%820-65
    ctx.globalAlpha=reveal*(.21+d*.54)
    ctx.beginPath();ctx.ellipse(x,y,1+2.6*d,1.06+d*2,-.6,0,2*PI);ctx.fill()
   }
   ctx.globalAlpha=reveal;shine(593,187,16*gain);ctx.globalAlpha=1
  }
  fade(.45*ramp(4.55,5.1))
 }
}

// Match the two tree toppers precisely across the change of lens. Positions
// below are landmarks in the unzoomed 1280 x 720 paintings.
function starHarvest9(t){
 const a=t-18.7, first=t<20.45
 const z=first?1+.18*smooth(a/1.75):1+.065*smooth((a-1.75)/1.9)
 const fx=first?.72:.64,fy=first?.986:.73
 draw(first?'craft1':'craft3',0,z,fx,fy)
 flakes(t,10)
 ctx.save()
 ctx.translate((1-z)*1280*fx,(1-z)*720*fy);ctx.scale(z,z)
 const star=first?[595,197]:[536,104]
 const gem=(x,y,r)=>{
  shine(x,y,r)
  ctx.fillStyle='#fff8d7'
  ctx.beginPath();ctx.arc(x,y,r*.085,0,2*PI);ctx.fill()
 }
 if(first){
  // The light bridges the small gap between the star and the bent paw.
  const reach=smooth((a-.31)/.63),power=smooth((a-.86)/.51)
  shine(...star,16+44*reach+53*power)
  if(reach>0){
   for(let i=0;i<15;i++){
    const q=reach*i/14
    shine(595-56*q,197+16*q-6*sin(q*PI),2+5*sin(PI*q))
   }
   gem(595-56*reach,197+16*reach-6*sin(reach*PI),32*reach+21*power)
  }
  for(let j=0;j<32;j++){
   const u=(j*.141+a*.76)%1
   shine(567+u*104*cos(j*8),201+u*90*sin(j*8),1+8*(1-u)*power)
  }
 }else{
  // The pulse runs along the actual gold beads to Bao's paw, then down
  // the free end of the chain, resolving at the jeweller's work surface.
  const beads=[[536,104],[536,158],[517,231],[458,273],[420,290],[461,317],
    [518,321],[581,351],[608,385],[649,423],[716,458],[692,486],[626,451],
    [539,430],[431,429],[497,440],[559,483],[620,521],[687,538],[738,538],
    [788,524],[820,510],[866,495],[862,538],[872,600],[902,628],[949,643],[979,642]]
  const p=smooth((a-1.75)/1.92)
  shine(...star,14+97*(1-smooth((a-1.75)/.47)))
  for(let i=0;i<32;i++){
   const q=max(0,(beads.length-1)*p-i*.18)
   const j=min(beads.length-2,floor(q)),u=q-j
   const [x,y]=beads[j], [X,Y]=beads[j+1]
   const r=i?10*(1-i/32):39
   if(q>0)gem(lerp(x,X,u),lerp(y,Y,u),r)
  }
  shine(866,495,1+55*smooth(1-abs(a-3.14)/.31))
 }
 ctx.restore()
 fade(.45*(1-smooth(a/.35)))
 fade(.61*smooth(1-abs(a-1.75)/.25))
 fade(.86*smooth((a-3.52)/.28),'#ffdb90')
}

// Top-down jewelry bench, t in seconds relative to the workbench cut.
function workshop(t){
 const c=ctx,PI=Math.PI,{sin,cos,max,min,abs}=Math
 const mix=(a,b,v)=>a+(b-a)*v
 const go=(a,b)=>smooth((t-a)/(b-a))
 const lift=go(6.32,7.26),zoom=1+.126*go(.1,3.8)+.045*lift
 c.save()
 c.translate(640,360);c.scale(zoom,zoom);c.translate(-640,-360)
 draw('table')
 // Replace the fixed stock on the plate with three movable beads.
 const plate=sprites.table
 for(let k=0;k<9;k++){
  c.save();c.beginPath();c.ellipse(1115,484,67+k*4,57+k*4,0,0,2*PI);c.clip()
  c.globalAlpha=k?1/(k+1):1
  c.drawImage(plate,1012*plate.width/1280,393*plate.height/720+161,206*plate.width/1280,182*plate.height/720,1012,393,206,182)
  c.restore()
 }
 c.lineJoin=c.lineCap='round'
 const gradient=(x,y,X,Y,cols)=>{
  const g=c.createLinearGradient(x,y,X,Y)
  cols.forEach((v,i)=>g.addColorStop(i/(cols.length-1),v));return g
 }
 const hues=['#a34105','#ffc839','#fffab3','#e17706','#ffdc54','#fff8a0','#b35800','#ffd126']
 const sheen=gradient(462+40*sin(3*t),200,850,310,[...hues,...hues,...hues])
 function gold(size){
  for(const [color,w] of [['#441009bb',size+4],['#b44b06',size+1],['#fff2a0',size-1],[sheen,size*.78],['#fff3b777',size*.16]]){
   c.strokeStyle=color;c.lineWidth=w;c.stroke()
  }
 }
 function tool(id,x,y,s,r){
  const img=sprites.jeweler,l=img.width/2
  const [dx,dy]=[[42,588],[122,574],[513,101],[145,161]][id]
  if(id>1){
   // Align the forearm to a longitudinal axis once. Only the fur behind
   // the wrist extends off frame. The paw stays at the same scale throughout.
   const theta=id===2?PI*.75:PI*.25
   const cache=workshop.paws||(workshop.paws=[])
   if(!cache[id]){
    const a=cache[id]=document.createElement('canvas')
    a.width=574;a.height=564
    const k=a.getContext('2d')
    k.translate(130,282);k.rotate(-theta)
    k.drawImage(img,(id%2)*l,l,l,l,-dx,-dy,627,627)
   }
   c.save();c.translate(x,y);c.rotate(r+theta);c.scale(s,s)
   c.drawImage(cache[id],0,0,432,564,-130,-282,432,564)
   c.drawImage(cache[id],432,0,131,564,301,-282,498,564)
   c.drawImage(cache[id],556,0,7,564,798,-282,510,564)
   c.restore();return
  }
  c.save();c.translate(x,y);c.rotate(r);c.scale(s,s)
  c.drawImage(img,(id%2)*l,Math.floor(id/2)*l,l,l,-dx,-dy,627,627)
  c.restore()
 }
 function sparks(x,y,dt){
  if(dt<0||dt>.43)return
  let p=dt/.43
  shine(x,y,114*(1-p)**4+1)
  for(let j=0;j<20;j++){
   let a=j*2.399,r=(1-(1-p)**2)*(46+91*sin(j*41)**2)
   shine(x+r*cos(a),y+.77*r*sin(a)+81*p*p,1+9*(1-p))
  }
 }
 function wire(p){
  let a=p*PI*7.5,r=168-148*p
  return [640-r*cos(a),528-270*p+r*.214*sin(a)]
 }
 const v=go(.42,2.60)
 let [tipX,tipY]=wire(v)
 const grab=go(0,.42)
 tipX=mix(184,tipX,grab);tipY=mix(472,tipY,grab)
 // A loose end coils up from the spool, held in place by the first paw.
 if(t<2.8){
  const snap=go(2.47,2.8)
  c.beginPath();c.moveTo(191,478);c.bezierCurveTo(190+65*grab,477-42*grab,191+133*grab,478+135*grab+70*snap,mix(184,472,grab)-260*snap,mix(472,528,grab)+90*snap)
  c.globalAlpha=1-snap;gold(4);c.globalAlpha=1
 }
 c.save()
 c.translate(640,360-19*lift);c.rotate(.029*sin(8*t)*lift);c.translate(-640,-360)
 c.beginPath();c.moveTo(472,528)
 if(v>0){
  for(let j=0;j<350*v;j++)c.lineTo(...wire(j/350))
  c.lineTo(tipX,tipY)
  gold(15)
  // Faceted turning highlights on the flattened gold strip.
  for(let j=2;j<220*v;j++){
   const [x,y]=wire(j/220),[X,Y]=wire((j+1)/220)
   c.fillStyle=j%3===0?'#fffedbaf':'#c85a0666'
   c.beginPath();c.moveTo(x-3,y+5);c.lineTo(X+2,Y-5);c.lineTo(X+3,Y+5);c.fill()
  }
 }
 if(t<2.7)shine(tipX,tipY,24+11*cos(12*t))
 const hits=[3.03,3.47,3.91]
 const pins=[.246,.383,.623].map(wire)
 pins.forEach(([x,y],i)=>{
  const push=go(2.02,2.38)
  const q=1-(1-go(2.27,hits[i]-.12))**1.6
  const [sx,sy]=[[1079,509],[1149,507],[1113,459]][i]
  const bx=mix(sx-216*push,x,q),by=mix(sy-3*push,y,q)-[5,20,52][i]*sin(q*PI)
  c.fillStyle='#30051282';c.beginPath();c.ellipse(bx+4,by+10,23,15,0,0,PI*2);c.fill()
  const g=c.createRadialGradient(bx-7,by-9,1,bx,by,21)
  ;['#fffdf2','#ffdf62','#ffa10a','#8d3503','#ffe877'].forEach((v,j)=>g.addColorStop(j/4,v))
  c.fillStyle=g;c.beginPath();c.arc(bx,by,21,0,PI*2);c.fill()
  shine(bx-8,by-8,10+4*cos(17*t))
 })
 // Set the star with its suspension loop and thread the two chain ends.
 const star=go(4.16,4.98)
 if(star){
  c.save();c.translate(640+284*(1-star),213-312*(1-star));c.rotate((1-star)*1.21)
  c.beginPath();c.moveTo(0,10);c.lineTo(0,47);gold(7)
  c.beginPath();c.ellipse(0,-58,11,18,0,0,PI*2);gold(6)
  const pts=Array.from({length:10},(_,j)=>{
   let a=j*PI/5,r=j%2?24:55;return [r*sin(a),-r*cos(a)]
  })
  for(let j=0;j<10;j++){
   c.beginPath();c.moveTo(0,0);c.lineTo(...pts[j]);c.lineTo(...pts[(j+1)%10]);c.closePath()
   c.fillStyle=gradient(0,0,...pts[j],j%2?['#fff4ab','#ffbd13','#ffef85']:['#ffce2a','#aa4303','#ffe25c'])
   c.fill();c.strokeStyle='#ffdf67';c.lineWidth=1.5;c.stroke()
  }
  c.restore()
 }
 const thread=go(5.12,6.21)
 const linkY=i=>155-.65*i-.045*i*i+sin(i/9)*36*(1-thread)
 if(thread){
  for(let d of [-1,1]){
   for(let i=0;i<thread*39;i++){
    const x=640+d*i*10,y=linkY(i)
    c.globalAlpha=smooth(thread*39-i);c.beginPath();c.ellipse(x,y,8,i%2?2:5,-d*(.32+.006*i),0,2*PI)
    c.strokeStyle=sheen;c.lineWidth=3;c.stroke();c.globalAlpha=1
   }
  }
 }
 if(t>5.65){
  const y=550-go(5.65,6.83)*390
  c.save();c.globalCompositeOperation='lighter'
  for(let j=0;j<240;j++){
   let [X,Y]=wire(j/240),s=1-abs(Y-y)/31
   if(s>.1)shine(X,Y,s*12)
  }
  c.restore()
 }
 if(t>5.44){
  for(let d of [-1,1]){
   const q=go(5.44,6.19),idx=19
   const x=640+d*mix(610,idx*10+5,q),y=mix(865,linkY(idx)+5,q)
   tool(d===1?3:2,x,y,d===1 ? .74 : .71,d*(.18-.28*q))
  }
 }
 if(t>6.55)shine(640,192,12+55*go(6.55,7.17))
 c.restore()
 const left=go(.08,.58)-go(4.1,4.8),nudge=go(2.02,2.38)
 const retreat=340*go(4.1,4.8)
 if(t<4.8)tool(2,202+260*left,678+retreat-132*left+5*sin(5*t),.71,.24)
 if(t<4.8){
  const reach=go(1.48,2.02),back=go(2.48,3.64)
  tool(3,1230-76*reach-216*nudge+168*back,685-197*reach+161*back+retreat,.74,-.24+.10*back)
 }
 if(t<2.769){
  const out=go(2.60,2.80)
  tool(0,tipX+253*out,tipY-390*out,.99,-.30+.11*sin(8*t))
 }
 if(t>2.77&&t<4.24){
  const j=t<3.25?0:t<3.69?1:2
  let [x,y]=pins[0]
  for(let n=1;n<3;n++){
   const m=go(hits[n-1]+.045,hits[n]-.04)
   x=mix(x,pins[n][0],m);y=mix(y,pins[n][1],m)
  }
  const strike=min(1,abs(t-hits[j])/.22),exit=1-go(2.77,2.97)+go(4,4.31)
  tool(1,x+30*strike+230*exit,y-14-84*sin(strike*PI*.5)-431*exit,1-.05*strike,-.34-.17*strike)
 }
 hits.forEach((h,i)=>sparks(...pins[i],t-h))
 if(t>=4.24&&t<5.54){
  const release=go(5.01,5.54)
  const a=(1-star)*1.21
  tool(0,640+284*(1-star)+13*cos(a)+19*sin(a)+422*release,213-312*(1-star)+13*sin(a)-19*cos(a)-271*release,.99,-.11+.14*a)
 }
 sparks(640,252,t-4.98)
 c.restore()
}


// Front tracking view. All paws project from snow coordinates at liftoff
// and touchdown. A planted paw and the snow it displaced share one anchor.
function sprint9(t){
 const tau=2*Math.PI, clamp=s=>Math.min(1,Math.max(0,s))
 const from=(v,a,b)=>smooth((v-a)/(b-a))
 const halfStep=.167, period=2*halfStep
 const depth=u=>1/(1-.36*u)
 const horizon=320, track=u=>640+30*sin(u*2.34)*(1-from(u,1,1.72))
 const z=depth(t), middle=track(t), ground=horizon+156*z
 draw('stage',0,1.06,.5,.52)
 // Small hollows and loose powder kicked outwards by each foot.
 function contact(cat,side,when){
  const age=t-when
  if(age<0||age>.84)return
  const d=depth(when), x=track(when)+(cat*99+side*28)*d,y=horizon+156*d
  ctx.save();ctx.translate(x,y);ctx.scale(d,d)
  ctx.globalAlpha=.48*(1-from(age,.25,.84))
  shadow(0,0,23,.78)
  ctx.beginPath();ctx.ellipse(0,0,13,3,0,.06,3.02)
  ctx.lineWidth=1.5;ctx.strokeStyle='#ffeed3';ctx.stroke()
  if(age<.31){
   for(let i=0;i<23;i++){
    const a=age-.034*sin(i*13)**2
    if(a<0)continue
    const r=i*21.42+cat*1.3+side*.9
    const X=side*(5+i%12)+a*(92*side+170*cos(r))
    const Y=-a*(65+263*sin(r)**2)+990*a*a
    if(Y>1)continue
    ctx.globalAlpha=.88*(1-clamp(a/.3))
    ctx.fillStyle=i%4?'#fff9e8':'#d8eeff'
    ctx.beginPath();ctx.arc(X,Y,1.1+i%4*.66,0,tau);ctx.fill()
   }
  }
  ctx.restore()
 }
 // Blend the shoulder root into the ruff once, offscreen. Limb sprites keep
 // the painted anatomy; the distal paw rotates forward during the swing.
 if(!sprint9.tiles){
  sprint9.tiles=[0,1,2,3].map(k=>{
   const c=document.createElement('canvas'),g=c.getContext('2d')
   c.width=270;c.height=442
   const cx=[455,1305,427,1309][k]
   g.drawImage(sprites.s9legs,cx-135,k>1?444:0,270,442,0,0,270,442)
   const mask=g.createLinearGradient(0,0,0,186)
   mask.addColorStop(0,'rgba(0,0,0,0)');mask.addColorStop(1,'#000')
   g.globalCompositeOperation='destination-in';g.fillStyle=mask
   g.fillRect(0,0,270,442)
   return c
  })
 }
 const step=(t-.08)/period
 const stride=sin(tau*(step-.15))
 const load=cos(2*tau*(step-.115))
 const torsoY=ground-(42-4.0*load)*z
 const bodyX=middle+3.4*stride*z
 const stance=.505, feet=[]
 for(const cat of [-1,1]){
  shadow(middle+cat*100*z,ground-8*z,115*z,.59)
  shadow(middle+cat*100*z,ground-13*z,75*z,.45)
  for(const side of [-1,1])for(const front of [false,true]){
   const offset=.08+(side===cat?0:halfStep)+(front?0:halfStep*.83)+(cat===1?.022:0)
   const index=Math.floor((t-offset)/period)
   const when=offset+index*period,u=(t-when)/period
   const swing=clamp((u-stance)/(1-stance)), v=sin(Math.PI*swing)
   const where=lerp(when,when+period,smooth(swing))
   const D=depth(where),dist=(front?156:136)
   const X=track(where)+(cat*(front?99:123)+side*(front?28:20))*D+side*3*z*v
   const Y=horizon+dist*D-(front?39:24)*z*v**1.55
   if(front)shadow(X,horizon+dist*D,24*D,.8*(1-v))
   const rootX=bodyX+(cat*(front?99:123)+side*(front?25:18))*z
   const rootY=torsoY-(front?68:55)*z
   feet.push({front,side,cat,when,X,Y,D,swing,v,rootX,rootY})
  }
 }
 function foot(f){
  const {front,side,cat,when,X,Y,D,swing,v,rootX,rootY}=f
  const ext=Math.hypot(rootX-X,rootY-Y)+v*36*z
  const turn=Math.atan2(rootX-X,Y-rootY)
  ctx.save();ctx.translate(X,Y);ctx.rotate(turn)
  const width=(front?64:54)*D*(1+.08*v)
  ctx.scale(side*width/270,ext/433)
  // The pad faces the camera on the forward reach only.
  const angle=from(swing,.27,.62)*(1-from(swing,.84,1))
  const curl=from(swing,.01,.17)*(1-from(swing,.24,.44))
  if(Math.max(curl,angle)<1){ctx.globalAlpha=1-Math.max(curl,angle)**5;ctx.drawImage(sprint9.tiles[0],-135,-432)}
  if(curl>.001){ctx.globalAlpha=curl;ctx.drawImage(sprint9.tiles[2],-183,-419)}
  if(angle>.001){ctx.globalAlpha=angle;ctx.drawImage(sprint9.tiles[front?3:1],-135,-432)}
  ctx.restore()
 }
 for(const f of feet)if(!f.front)foot(f)
 ctx.save()
 ctx.translate(bodyX,torsoY);ctx.rotate(.016*stride)
 ctx.scale(.63*z,.63*z)
 ctx.drawImage(sprites.s9body,-363,-422,650,453)
 ctx.restore()
 for(const f of feet)if(f.front)foot(f)
 for(const f of feet)if(f.front){
  contact(f.cat,f.side,f.when)
  contact(f.cat,f.side,f.when-period)
 }
 flakes(t+32.8,21)
 const finish=from(t,1.46,1.8)
 shine(bodyX,torsoY-72*z,(11+6*sin(12*t))*z+224*finish**3)
 fade(.82*finish,'#fff4d6')
}

// Dolly across the threshold. Coordinates below are in the unprojected room;
// the floor is y=635 at the door and y=382 at the edge of the quilt.
function door9(t){
 const step=(a,b)=>smooth((t-a)/(b-a))
 const pan=step(0,1.8)
 const lift=step(1.21,1.8)
 const z=1+.41*pan+.64*step(.29,1.92)
 const x=724+21*pan+7*sin(4.4*t)
 const y=419-28*pan-390*step(.973,1.61)
 ctx.save()
 ctx.translate(x,y);ctx.scale(z,z);ctx.translate(-x,-y)
 draw('hall9')
 // The open door slides past the camera rather than moving with the bed.
 function lane(s,k){
  const q=min(1,max(0,(s-.064*k)/1.09))
  const f=1-(1-q)**1.52
  return [
    lerp(k?853:508,k?830:630,f)+sin(6*q+2*k)*14,
    lerp(740,390,f)+18*k,
    lerp(1.17,.51,f)
  ]
 }
 // Powder spills from the cats' heels on the wood. Each puff is anchored
 // at a particular contact point and falls on its own ballistic arc.
 function powder(k){
  for(const at of [.11,.50,.89]){
   let contact=at+.064*k
   const a=t-contact
   if(a<0||a>.51)continue
   const [cx,cy,scale]=lane(contact,k)
   for(let j=0;j<27;j++){
    let age=a-j*.002
    if(age<0)break
    const sign=j%2?1:-1, speed=sin(j*67+at)**2
    const X=cx+scale*sign*(49+(120+260*speed)*age)
    const Y=cy+scale*(age*age*1010-(110+262*cos(17*j)**2)*age)
    ctx.globalAlpha=(1-age/.53)*(.68-at*.45)
    ctx.fillStyle=j%2?'#fffaf2':'#fff2be'
    ctx.beginPath();ctx.arc(X,Y,scale*(1.5+3*speed),0,2*PI);ctx.fill()
   }
  }
  ctx.globalAlpha=1
 }
 function bound(k){
  const u=t-.064*k
  const [cx,cy,scale]=lane(t,k)
  const cycle=((u-.11)/.39+4)%1
  const airborne=sin(PI*cycle)**2*(1-smooth((u-.90)/.16))
  
  const leap=max(0,min(1,(u-1.18)/.63))
  const elevation=(2*leap-leap*leap)*(k?154:168)
  const X=cx+7*scale*sin(2*PI*cycle)*(1-lift)+leap*(k?12:29)
  const Y=cy-airborne*scale*43-elevation
  const pic=k?sprites.d9Bao:sprites.d9Tea
  const n=u<.984?[2,4,5,0,1,3][floor(cycle*6)]:u<1.2?6:u<1.33?7:8
  // Registration marks are mid-hip and heel line in a 660-unit atlas.
  const mark=k?
    [[110,214],[326,201],[545,201],[112,426],[325,425],[546,419],[111,640],[328,641],[547,645]][n]:
    [[121,196],[336,187],[548,191],[119,412],[336,411],[549,401],[123,636],[337,640],[549,625]][n]
  const sourceL=k?[16,239,453]:[0,205,421]
  const sourceR=k?[209,422,640]:[202,415,645]
  const L=sourceL[n%3],R=sourceR[n%3]
  const U=(k?[0,219,435]:[0,213,420])[floor(n/3)]
  const V=(k?[218,434,660]:[210,420,660])[floor(n/3)]
  const size=(k?1.77:2.06)*scale*(1-.26*leap)
  shadow(cx,cy,scale*145,.52-.23*airborne-.33*leap)
  ctx.save()
  ctx.translate(X,Y)
  ctx.rotate((k?-1:1)*.042*sin(cycle*PI*2)*(1-lift)+.042*leap)
  ctx.scale(size,size)
  ctx.drawImage(pic,L*1.9,U*1.9,(R-L)*1.9,(V-U)*1.9,L-mark[0],U-mark[1],R-L,V-U)
  ctx.restore()
 }
 bound(0);bound(1);powder(0);powder(1)
 ctx.restore()
 for(let i=0;i<17;i++){
  let X=655+sin(i*13.55)*335*z,Y=(166+54*i-t*59)%711
  shine(X,Y,2+sin(i+t*3)*1.5)
 }
 fade(.82*(1-step(0,.29)),'#fff4d6')
 fade(.72*step(1.59,1.8),'#ffe6bf')
}

// Landing sequence. Six columns per phase, two rows per cat.
// The second phase reuses the forepaw-contact cel at the end of the first.
// Every cel shares the same muzzle origin; draw one opaque silhouette only.
function land9(k,s,x,y,size,dir){
 const first = Math.round(5*smooth((s-.582)/.305))
 const catchUp = Math.round(5*smooth((s-.908)/.302))
 const col = catchUp || first, row = 2*k+(catchUp>0?1:0)
 ctx.save()
 ctx.translate(x,y)
 ctx.rotate(dir)
 ctx.scale(size/.8,size/.8)
 ctx.drawImage(sprites.l9Bounds,576*col+1,512*row+1,574,510,-489,-200,574,510)
 ctx.restore()
}

// 36.40–39.74. All trajectories evaluated on the same clock; no frame counter.
function wake9(t,stage,sample){
 const e=(a,b)=>smooth((t-a)/(b-a))
 const B=(a,w)=>smooth(1-abs(t-a)/w)
 const C=ctx, TAU=PI*2
 const zoom=(x,y,k)=>{C.translate(x,y);C.scale(k,k);C.translate(-x,-y)}
 function crop(name,W,rect,anchor,x,y,k,theta=0){
  const [l,u,r,b]=rect,[a,d]=anchor,img=sprites[name],ratio=img.width/W
  C.save();C.translate(x,y);C.rotate(theta);C.scale(k,k)
  C.drawImage(img,l*ratio,u*ratio,(r-l)*ratio,(b-u)*ratio,l-a,u-d,r-l,b-u)
  C.restore()
 }
 function dust(){
  for(let j=0;j<23;j++){
   const [x,y,r,w]=snow[j]
   shine(x+sin(w+t)*17,(y+830-t*14)%800,1+2*r*(1+sin(w+2.48*t)))
  }
 }
 function quilt(x,y,w,tilt=0){
  C.save();C.translate(x,y);C.rotate(tilt)
  const W=max(1550,w),H=W*9/16
  // Extend the underfold beneath the tilted foreground edge so the
  // mattress cannot peek through the bottom right during the pull.
  const cloth=sprites.blanket9
  const line=Math.floor(cloth.height*.858), edge=H*(line/cloth.height-.831)
  C.drawImage(cloth,0,0,cloth.width,line,-x-112,-H*.831,W,H*.831+edge)
  C.drawImage(cloth,0,line-1,cloth.width,cloth.height-line+1,-x-112,edge-1,W,277)
  C.restore()
 }
 function rise(){
  return e(.97,1.62)
 }
 function leap(k){
  const u=t-.137*k,land=k?.76:.65,s=u/land
  if(u<-.13)return
  const p=min(1,max(0,s)),r=max(0,u-land)
  const fall=smooth((s-.54)/.45)
  const tuck=smooth((s-.94)/.21)
  const rebound=r>0?Math.exp(-9*r)*sin(22*r):0
  const start=k?208:55, stop=k?998:683
  const x=lerp(start,stop,s<1?s*(1.33-.33*s):1)+(k?1060:149)*(1-Math.exp(-r*(k?3.28:6.1)))-(k?0:136*rise())
  const y=lerp(k?693:354,k?593:292,p)-4*p*(1-p)*(k?112:130)+fall*(k?54:68)+31*rebound+(k?103:33)*tuck-(k?0:52*rise())
  const size=(k?.72:.755)+(k?.106:.075)*p+(k?.17:-.03)*tuck
  const dir=(.39*s-.16)*(1-tuck)+(k?.28:-.04)*tuck+rebound*.078
  const feet=k?666:525
  shadow(x-142,feet,257*size,.18+.52*fall)
  land9(k,s,x,y,size,dir)
  if(r>0&&r<.55){
   for(let i=0;i<22;i++){
    let a=r-.045*sin(i)**2
    if(a<=0) continue
    C.globalAlpha=(1-a/.55)*.88
    let px=stop+(i%2?1:-1)*(38+121*sin(33*i)**2+211*a)
    let py=feet-20-a*(146+208*cos(i*17)**2)+648*a*a
    C.fillStyle='#fff4cf';C.beginPath();C.ellipse(px,py,1+3*sin(i)**2,1.5,i+r*13,0,TAU);C.fill()
   }
   C.globalAlpha=1
  }
 }
 C.save()
 if(!stage){
  const react=B(.73,.16)+.6*B(.98,.16)
  zoom(891-345*rise(),370,1.032+.134*e(0,1.43))
  C.translate(0,6*react)
  draw('bed9')
  const m=rise()
  shadow(865,565,336,.65)
  if(!pose9(t,sample))crop('sleep9',640,[0,0,640,359],[420,174],917-215*m,345-35*m+5*sin(4*t)-8*B(1.1,.18),1.48-.09*m,-.746*m)
  quilt(390,554+react*8,1510,.085)
  leap(0);leap(1)
  quilt(286,601+react*10,1390,.054)
  // Bao bounds past the close lens to the other side of the sleeve.
  dust()
 }else{
  const sit=e(1.27,2.37),pull=B(2.15,.275)+.75*B(2.69,.27),release=e(2.87,3.45)
  const nudge=B(2.00,.25)+.71*B(2.47,.31)
  const pivot=1-e(1.43,1.93),turn=e(2.86,3.49)
  const X=631+48*(1-sit)+22*pull-16*nudge-7*pivot+76*turn,Y=704+25*(1-sit)+51*release-12*pull-16*pivot
  const theta=.20*(1-sit)-.148*release+.115*pivot+.034*pull-.046*nudge,scale=1.345+.055*sit-.127*turn
  const world=(x,y)=>[X+scale*((x-400)*cos(theta)-(y-500)*sin(theta)),Y+scale*((x-400)*sin(theta)+(y-500)*cos(theta))]
  const [x,y]=world(326,235),[hx,hy]=world(604,360)
  const settle=e(2.92,3.336)
  zoom(lerp(526+114*turn+94*pivot,640,settle),
   lerp(395-65*turn-25*pivot,330,settle),
   lerp(1.166-.155*e(1.52,2.75)+.163*turn,1.174,settle))
  draw('bed9')
  if(t>2.42)draw('g9Room',0,1,.5,.5,e(2.42,3.24))
  shadow(625,678,457,.49*(1-settle))
  if(!pose9(t,sample))crop('tug9',800,[0,0,800,543],[400,500],X,Y,scale,theta)
  const legX=x-182, legY=y+212
  shadow(legX,legY+45,246,.64)
  shadow(hx+127,hy+208,217,.48)
  // Nose follows the rising cheek, the other cat grips the same point on the sleeve.
  const fetch=e(2.82,3.37)
  const into=1-e(1.4,1.98)
  const nx=x+9*(1-e(1.42,1.92))+13*nudge-92*release,ny=y+1*(1-sit)-10*nudge+458*fetch
  land9(0,1.4,lerp(nx,832-136*rise(),into)-86*fetch,lerp(ny,393-52*rise(),into),.8+.052*(1-into),-.04-.13*nudge+.044*sin(t*10)*(1-into)+.47*fetch)
  crop('catsSit9',630,[319,341,630,626],[344,491],hx+166*(1-e(1.435,1.65))-6*release-27*e(3.1,3.14),hy+106*(1-e(1.435,1.65))-12*e(3.1,3.14)+395*e(3.214,3.333),1.46,.119*pull-.32*release-.063+.049*sin(8*t))
  // Keep the same folds in place when the glasses come into view.
  const bedline=lerp(578+10*pull-15*turn+5*pivot,559,settle)
  C.save()
  C.translate(370,bedline)
  C.rotate((-.079+.066*turn+.133*pivot)*(1-settle))
  C.drawImage(sprites.blanket9,lerp(-482,-448,settle),lerp(-1550*.5625*.831,-659,settle),1550-30*settle,lerp(1550*.5625,792,settle))
  C.restore()
  dust()
 }
 C.restore()
 fade(.72*(1-e(0,.235)),'#ffe6bf')
}


// Each drawing has a unique hand and sleeve silhouette. Keep one exposure
// per tick and register the head at the same point during a camera change.
function bedroom9(t){
 const a=t-36.4
 if(a>=3.336)giving9(t-41.8,a)
 else wake9(a,a>=1.441,a)
}

// Register the in-between drawings on the line of the eyelids.
// Keep the bed, paw trajectories, dust and quilt on their own clocks.
function pose9(t,sample){
 let sheet,frames,u,eyeX,eyeY,k,angle,index
 if(sample>=1.255&&sample<1.627){
  sheet='roll9'
  u=(t-1.255)/.372
  index=floor((sample-1.255)/.093)
  eyeX=888-176*u+33*u*u
  eyeY=331-18*u-13*sin(PI*u)
  angle=.245-.47*u
  frames=[[0,0,179,136,.236],[1,0,461,116,-.067],[0,1,167,410,-.347],[1,1,460,423,-.45]]
  k=2.22-.18*u
 }else if(sample>=3.118&&sample<3.554){
  sheet='straight9'
  u=(t-3.118)/.436
  index=floor((sample-3.118)/.109)
  eyeX=626+15*u-9*sin(PI*u)
  eyeY=318+34*u+18*sin(PI*u)
  angle=-.51+.157*u
  frames=[[0,0,159,116,-.425],[1,0,458,111,-.454],[0,1,164,438,-.218],[1,1,471,455,-.21]]
  k=2.10-.18*u
  if(index===1){
   const q=smooth((u-.25)*4)
   k+=.045*q;angle-=.04*q;eyeY-=6*q
  }
  if(index===2){
   const q=1-smooth((u-.50)*4)
   k-=.046*q;angle+=.074*q;eyeY+=9*q
  }
  if(index===3){
   const q=smooth((u-.75)*4)
   k-=.085*q;angle+=.052*q;eyeX-=15*q;eyeY+=7*q
  }
 }else return false
 const im=sprites[sheet],r=im.width/608
 const [c,d,x,y,theta]=frames[min(3,index)]
 const sx=304*c,sy=(sheet==='roll9'?292:300)*d
 ctx.save()
 ctx.translate(eyeX,eyeY);ctx.rotate(angle-theta);ctx.scale(k,k)
 ctx.drawImage(im,sx*r,sy*r,304*r,(d?im.height-sy*r:(sheet==='roll9'?291:299)*r),sx-x,sy-y,304,d?im.height/r-sy:(sheet==='roll9'?291:299))
 ctx.restore()
 if(sheet==='straight9'&&index===1){
  // Release the fold from under her chin. It stays in front of the opening
  // collar until it is hidden behind the duvet.
  const q=smooth((u-.25)/.196)
  ctx.save();ctx.translate(623+6*q,339+207*q);ctx.rotate(-.046+.08*q)
  ctx.scale(2.055,2.055);ctx.translate(-159,-116)
  const drop=smooth(q*4.8)
  ctx.clip(new Path2D(`M70 281Q101 145 139 148C172 149 176 177 177 219L217 214C220 ${162+52*drop} 240 ${129+75*drop} 264 ${129+75*drop}Q301 ${135+66*drop} 292 ${194+18*drop}L271 298H74Z`))
  ctx.drawImage(im,0,0,304*r,299*r,0,0,304,299)
  ctx.restore()
 }
 return true
}

function giving9(t,sample=t+5.4){
 const ease=(a,b)=>smooth((t-a)/(b-a)), pulse=(a,b,c)=>ease(a,b)*(1-ease(b,c))
 const lift=ease(.1,1.56),lower=ease(1.58,2.85),release=ease(2.7,3.68),hug=ease(3.06,4.35)
 const approach=1-ease(-2.06,-1.1),don=ease(-1.98,-.93),look=ease(-.49,.16),shy=1-look
 const sitBack=ease(5.27,6.92),again=pulse(6.16,6.92,7.87),tuckIn=ease(6.95,8.2)
 const bow=pulse(.64,1.84,3.19),breath=4*sin(3*t),nod=(5*sin(10*t)+7*sin(3.76*t))*hug
 const cx=640+10*sin(2*t)+6*again,cy=500+breath+30*bow+nod+42*approach-16*again
 const main=ctx
 const pick=ease(-.34,.29),reach=ease(-.42,.08)*(1-ease(1.22,1.96)),rise11=ease(.04,.84)*(1-ease(2.62,3.63))
 function piece(name,box,anchor,x,y,k,a=0,ctx=main){
  let im=sprites['g9'+name],u=im.width/500,v=im.height/500
  let [l,b,w,h]=box
  ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(k,k)
  ctx.drawImage(im,l*u,b*v,w*u,h*v,l-anchor[0],b-anchor[1],w,h);ctx.restore()
 }
 function jewelry(){
  const yy=cy+270*(1-pick)+67-130*lift+79*lower+8*sin(t*9)*(1-release), xx=cx+15*sin(t*6)*(1-release)
  const tuck=ease(1.74,2.24),collar=pulse(1.38,2.10,2.93)
  for(let s of [-1,1]){
   let [px,py]=end(s)
   for(let i=0;i<36;i++){
    let q=i/35*(1-.064*(1-tuck)),x=lerp(xx,px,q),y=lerp(yy,py,q*q*.48+.52*q)
    ctx.save();ctx.globalAlpha*=1-tuck*smooth((q-.49+.27*collar)/(.33-.09*collar));ctx.translate(x,y);ctx.rotate(Math.atan2((py-yy)*(.52+.96*q),px-xx))
    ctx.beginPath();ctx.ellipse(0,0,Math.hypot(px-xx,(py-yy)*(.52+.96*q))/56,1.5+i%2,0,0,PI*2)
    ctx.lineWidth=2.7;ctx.strokeStyle='#843310';ctx.stroke()
    ctx.lineWidth=1.45;ctx.strokeStyle=i%3?'#ffd750':'#fff5af';ctx.stroke();ctx.restore()
   }
  }
  ctx.save();ctx.translate(xx,yy);ctx.rotate(.19*sin(7*t)*(1-release)+.04*sin(10*t));ctx.scale(1-.395*lower,1-.395*lower)
  // Hollow spiral with a faceted five-point star, as in the workshop.
  let foil=ctx.createLinearGradient(-38,38,39,58)
  ;['#ffc831','#ffec68','#f38c06','#fff6a1','#fff','#ffbb06','#ed8702','#fff385','#ffd73c'].forEach((c,i)=>foil.addColorStop(i/8,c))
  ctx.lineCap='round'
  ctx.beginPath()
  for(let i=0;i<=160;i++){
   let u=i/160,a=6.55*PI*u,r=38-33*u
   ctx.lineTo(-r*cos(a),88-63*u+.185*r*sin(a))
  }
  for(let [color,w] of [['#a74200',8],['#fff485',6.6],[foil,5.6],['#fffcd3aa',1.5]]){
   ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke()
  }
  let vertices=Array.from({length:10},(_,i)=>{let a=i*PI/5,r=i%2?8:19;return [sin(a)*r,11-cos(a)*r]})
  for(let i=0;i<10;i++){
   ctx.beginPath();ctx.moveTo(0,11);ctx.lineTo(...vertices[i]);ctx.lineTo(...vertices[(i+1)%10]);ctx.closePath()
   ctx.fillStyle=i%2?'#ffbd0a':'#fff7a0';ctx.strokeStyle='#ffdc54';ctx.lineWidth=1;ctx.fill();ctx.stroke()
  }
  for(let [x,y] of [[-12,47],[23,60],[-28,75]]){
   ctx.beginPath();ctx.arc(x,y,4.5,0,PI*2);ctx.fillStyle='#ffe479';ctx.fill()
   ctx.beginPath();ctx.arc(x,y-1,3,0,PI*2);ctx.fillStyle='#fffde1';ctx.fill()
  }
  shine(0,10,10+56*pulse(2.8,3,3.45));shine(25,70,4+18*pulse(3,3.3,3.7));ctx.restore()
 }
 function end(s){return [cx+s*(162+11*lift-110*lower-41*reach+(s<0?81:37)*pulse(1.08,1.73,2.35)),cy+270*(1-pick)-18-217*lift+110*lower-12*pulse(1.08,1.73,2.35)+s*9*sin(4*t)*(1-lower)]}
 ctx.save()
 const magnify=1+.174*(1-ease(-2.11,-.49))+.056*pulse(.14,1.78,3.17)+.034*pulse(3.4,4.62,6.42)
 ctx.translate(640,330);ctx.scale(magnify,magnify);ctx.translate(-640,-330)
 draw('g9Room')

 // The two animals follow their own arcs. Each nose and its own shoulders
 // share an origin even while the paws walk the chain around her hair.
 function catPose(s){
  const close=ease(3.06+s*.1,4.17+s*.1)
  const kiss=close-.93*sitBack+.19*again
  const shut=progress(3.59+s*.1,4.01+s*.1)-ease(5.33+s*.09,6.03+s*.09)+.99*pulse(7.14+s*.1,7.4+s*.1,7.62+s*.1)
  const enter=1-ease(-2.047+.071*s,-1.46+.071*s)
  const x=cx+s*(203+34*lift-61*lower-65*close-21*kiss+6*sitBack+26*shy)
  const y=cy+346*enter-62-94*lift+54*lower-98*kiss+8*sin(6*t+s)+25*shy+36*sitBack+10*s
  const k=1.268-.052*shut+.043*approach
  return {s,x,y,k,kiss,shut,close}
 }
 const pair=[catPose(-1),catPose(1)]
 function arms(){
  for(const {s,x:nose,y:noseY} of pair){
   let [x,y]=end(s)
   const r=ease(2.7+s*.065,3.5+s*.065)
   const tx=x+248*s*r,ty=y+328*r
   const angle=Math.atan2(noseY+110-ty,66+s*(nose-tx))-.815
   const lean=lerp(max(-.49,min(.42,angle)),.06,ease(2.53,3.44))
   piece('Paws',s<0?[3,4,244,242]:[254,4,243,242],s<0?[207,48]:[294,48],
    tx,ty,.934+.11*lift-.09*lower,s*lean)
  }
 }
 function cat({s,x,y,k,shut,kiss,close}){
  const n=s>0?1:0
  const a=s*(.015+.056*sin(t*4+s)-.07*kiss-.032*shut)
  const im=sprites.catsSit9,r=im.width/545
  const [l,rgt,tipX,tipY]=s<0?[5,271,228,62]:[302,542,351,72]
  const base=1.39,stand=lift*(1-ease(2.25,3.36))
  ctx.save();ctx.translate(x+s*(23*kiss+3*lift),y-9*lift+52*stand);ctx.rotate(a*.29)
  ctx.scale(base,1.55+.218*lift+.237*kiss)
  const edge=123-30*stand,dy=edge-tipY
  ctx.translate(0,-30*stand)
  ctx.clip(new Path2D(s<0?'M-230 245L-230 91Q-86 20 -3 69L36 235Z':'M-35 230L-12 74Q67 21 178 82L191 211Z'))
  ctx.drawImage(im,l*r,edge*r,(rgt-l)*r,(272-edge)*r,l-tipX,dy+30*stand,rgt-l,272-edge)
  ctx.restore()
  if(s<0)hold({s,x,y,kiss},false,true)
  // Blend only the tips of the ruff into the chest. Facial markings
  // remain a single drawing, never a cross-dissolve between two heads.
  const layer=catChest10()
  const c=layer.getContext('2d')
  c.save()
  c.setTransform(2,0,0,2,s<0?472:116,200)
  c.clearRect(-260,-115,540,440)
  motion('Cats',n,shut,[[8,3,233,241],[272,3,221,241],[8,254,237,243],[266,254,229,242]],
    [[208,81],[322,92],[222,325],[303,331]],n,n+2,0,0,1,0,c)
  c.globalCompositeOperation='destination-in'
  const feather=c.createLinearGradient(0,81,0,155)
  feather.addColorStop(0,'#fff');feather.addColorStop(.51,'#ffffffe0');feather.addColorStop(1,'#fff0')
  c.fillStyle=feather;c.fillRect(-244,-105,545,380)
  c.restore()
  ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(k/2,k/2)
  ctx.drawImage(layer,s<0?-472:-116,-200);ctx.restore()
 }
 // In screen coordinates the viewer's left is her right. Both forearms
 // travel from her elbows on the outside to the animals on her lap.
 function hold({s,x,y,kiss},front,wrap=false){
  const right=s<0,rub=ease(2.72+.09*s,3.98+.09*s)
  if(!rub)return
  const im=sprites.embrace10,r=im.width/800
  const pet=pulse(4.25,4.65,5.34)+.83*pulse(5.36,5.98,6.69)+.63*pulse(6.82,7.27,7.97)
  const u=right?54:728,v=right?206:241
  const ex=x+s*((right?272:262)+94*(1-rub)+(right?20:9)*kiss+4*pet)
  const ey=lerp(901,y+(right?182:196)+11*pet+54*kiss,rub)
  const theta=right?-.127-.082*kiss-.074*pet+.48*(1-rub):-.186+.018*kiss-.078*pet-.64*(1-rub)
  const k=right?.819:.807
  const lo=right?0:420,hi=right?408:800
  ctx.save()
  ctx.translate(ex,ey)
  if(wrap){
   // The outer bend wraps over the tail but disappears behind the chest.
   ctx.beginPath()
   ctx.moveTo(-s*47,0)
   ctx.quadraticCurveTo(-s*52,-90,-s*158,-207)
   ctx.lineTo(s*125,-210);ctx.lineTo(s*114,3);ctx.closePath()
   ctx.clip()
  }
  const dx=cx+s*169-ex,dy=cy-70-ey
  const joint=Math.atan2(dx,-dy)-(right?.175:.096)
  ctx.rotate(front?theta:joint)
  ctx.scale(front?k:.898,front?k:Math.hypot(dx,dy)/(right?151:139))
  ctx.translate(-u,-v)
  if(front){
   ctx.beginPath()
   if(right){ctx.moveTo(0,221);ctx.quadraticCurveTo(30,140,114,176);ctx.lineTo(400,128);ctx.lineTo(400,307);ctx.lineTo(0,307)}
   else{ctx.moveTo(420,0);ctx.lineTo(645,0);ctx.lineTo(664,193);ctx.bezierCurveTo(709,178,765,190,800,259);ctx.lineTo(800,308);ctx.lineTo(420,308)}
   ctx.closePath();ctx.clip()
  }
  // Upper sleeve on the far side of the cat, cuff and fingers on the near side.
  const left=front?lo:right?lo:666,span=front?hi-lo:right?130:134
  if(!front){
   ctx.beginPath()
   ctx.ellipse(u,v-99,70,103,0,0,2*PI);ctx.clip()
  }
  const height=front?308:right?216:251
  if(front){
   ctx.save()
   ctx.translate(right?266:526,right?228:108);ctx.rotate(right?-.05:.73);ctx.scale(1,.40)
   const g=ctx.createRadialGradient(0,0,0,0,0,138)
   g.addColorStop(0,'#492322cd');g.addColorStop(.57,'#64242280');g.addColorStop(1,'#9f291500')
   ctx.fillStyle=g;ctx.fillRect(-139,-139,278,278);ctx.restore()
  }
  ctx.drawImage(im,left*r,0,span*r,height*r,left,0,span,height)
  ctx.restore()
 }
 const dressing=pose9(t+5.4,sample)
 if(!dressing)piece('Girl',[255,286,240,208],[375,350],cx,cy-34,2.22)
 function motion(name,index,f,rects,anchors,from,to,x,y,k,r,ctx=main){
  const j=Math.round(f*9)
  if(j===0||j===9){
   const n=j===0?from:to
   piece(name,rects[n],anchors[n],x,y,k,r,ctx)
   return
  }
  let m=j-1+index*8,q=j/9
  const anchor=anchors[from].map((v,i)=>lerp(v%250,anchors[to][i]%250,q))
  ctx.save();ctx.translate(x,y);ctx.rotate(r);ctx.scale(k,k)
  ctx.drawImage(sprites['g9'+name+'Motion'],m%4*432+3,floor(m/4)*432+3,426,426,1.74-anchor[0],1.74-anchor[1],246.52,246.52)
  if(name==='Girl'&&index===1){
   ctx.translate(-anchor[0],-anchor[1]);ctx.scale(250/432,250/432)
   cheek11(ctx,sprites.g9GirlMotion,j)
   smile11(ctx,sprites.g9GirlMotion,j)
  }
  ctx.restore()
 }
 function progress(a,b){return max(0,min(1,(t-a)/(b-a)))}
 function face(){
  // Watch the tree with a small smile. Keep the same pose from the glasses
  // through the bow; the lids, gaze and head tilt have separate timing.
  const see=ease(-.34,.04)*(1-ease(.91,1.42)),smile=progress(2.31,2.84)
  const watch=pulse(-.55,.35,1.54),shift=pulse(-.44,.14,.86)
  const x=cx-31+17*bow+24*shy+15*again-18*approach+12*watch
  const y=cy-267+52*bow+21*shy+9*approach+2*watch+11*pulse(.53,1.24,1.93)
  const rotation=-.06+.19*lift-.11*lower+.055*sin(4*t)+.079*again+.065*shy-.132*approach+.102*watch
  const hold=t<-.867
  const layer=faceLayer11(),c=layer.getContext('2d')
  c.save()
  c.setTransform(2,0,0,2,570,540)
  c.clearRect(-285,-270,570,586)
  if(hold){
   c.save();c.scale(2.12/2.508,2.12/2.508)
   c.drawImage(sprites.noSpecs9,647,0,598,618,647-968,-293,598,618)
   c.restore()
  }else{
   motion('Girl',1,smile,[null,[265,3,218,241],[11,253,224,243]],
    [null,[386,117],[133,357]],1,2,0,0,2.12,0,c)
   if(t>-.833&&t<1.79){
    c.save();c.scale(2.12/5.016,2.12/5.016);c.translate(-136*5.016,-117*5.016)
    brows11(c,ease(-.68,-.05)*(1-ease(1.01,1.57)),ease(-.802,-.58)*(1-ease(1.54,1.78)))
    if(see>0)gaze11(c,see,shift,watch)
    c.restore()
   }
  }
  // The neckline belongs to the torso. Keep the jaw and hair opaque,
  // feather the base of the moving neck into the fixed collar.
  c.globalCompositeOperation='destination-out'
  const fall=181+27*smile
  c.save()
  c.translate(43-6*smile,fall+5);c.scale(69+3*smile,51+12*smile)
  const neck=c.createRadialGradient(0,0,0,0,0,1)
  neck.addColorStop(0,'#000');neck.addColorStop(.40,'#000')
  neck.addColorStop(.56,'#000e');neck.addColorStop(.78,'#0005');neck.addColorStop(1,'#0000')
  c.fillStyle=neck;c.fillRect(-1,-1,2,2)
  c.restore()
  c.restore()
  ctx.save();ctx.translate(x,y);ctx.rotate(rotation)
  ctx.drawImage(layer,-285,-270,570,586);ctx.restore()
  if(t<-.02){
   const arms=sprites.frames9,rem=1-don
   ctx.save();ctx.translate(x,y);ctx.rotate(rotation)
   const seat=ease(-1.19,-.874)
   ctx.translate(-5+91*rem+3*seat,51+297*rem+3*seat)
   ctx.rotate((-.209*don+.064*rem)*(1-ease(-.8,-.337)))
   for(let s of [-1,1]){
    const q=ease(-.825+.024*s,-.31+.024*s)
    ctx.save();ctx.translate(s*(93-38*q+14*rem+17*sin(PI*q)),-6+512*q*q);ctx.rotate(s*.342*q)
    ctx.scale(.313+.05*rem,.389)
    const l=s<0?0:1138
    ctx.drawImage(arms,l,0,534,941,s<0?-534:0,-141,534,941)
    ctx.drawImage(arms,l,881,534,60,s<0?-534:0,797,534,740)
    ctx.restore()
   }
   if(hold){
    ctx.translate(2*seat,4*seat);ctx.scale(.313+.05*rem,.241+.081*rem-.058*seat)
    ctx.drawImage(arms,535,0,604,317,-301,-153,604,317)
   }
   ctx.restore()
   const glimmer=pulse(-.93,-.78,-.56)
   if(glimmer)shine(x-85+173*ease(-.93,-.56),y+44,18*glimmer)
  }
 }
 pair.forEach(p=>hold(p,false))
 // Start with both paws in front of her hair. When they reach the
 // back of her neck the strands hide them, with only one pair drawn.
 const behind=t>1.73
 if(behind)arms()
 if(!dressing)face()
 if(!behind)arms()
 jewelry()
 pair.forEach(cat)
 pair.forEach(p=>hold(p,true))
 const intro=1-ease(-1.6,-.05)
 const edge=661-102*intro-22*lift-63*bow-45*hug*(1-sitBack)-52*rise11*(1-.68*bow)
 const quilt=sprites.blanket9
 const seam=Math.floor(quilt.height*.946)
 ctx.drawImage(quilt,0,0,quilt.width,seam,-78,edge-659,1520,792*seam/quilt.height)
 const floorY=edge-659+792*seam/quilt.height
 ctx.drawImage(quilt,0,seam-1,quilt.width,quilt.height-seam+1,-78,floorY-1,1520,max(45,813-floorY))
 if(t>5){
  const glint=pulse(5.56,6.16,6.93)+pulse(7.21,7.72,8.24)
  shine(cx,cy+22,12+32*glint)
 }
 ctx.restore()
}

// As her chin rises, move the corners of the smile independently of the jaw.
// The two rows of teeth must never overlap as the lips part.
function smile11(c,im,j){
 if(j===2){
  c.save()
  c.beginPath();c.moveTo(231,275.5)
  c.bezierCurveTo(248,278,268,275,282,259)
  c.bezierCurveTo(272,278,250,287,231,275.5)
  const lip=c.createLinearGradient(258,272,259,282)
  lip.addColorStop(0,'#682415');lip.addColorStop(.61,'#98291a');lip.addColorStop(1,'#c34b31')
  c.fillStyle=lip;c.fill();c.clip()
  c.beginPath();c.moveTo(235,266);c.lineTo(280,257)
  c.bezierCurveTo(277,272,253,283,235,277)
  const enamel=c.createLinearGradient(237,282,279,274)
  ;['#983827','#d78259','#fcb481','#f9b17f','#d98154','#a14023'].forEach((col,i)=>enamel.addColorStop(i/5,col))
  c.fillStyle=enamel;c.fill()
  c.restore()
  return
 }
 if(j<3||j>7)return
 const [x,y,r,b,h]=[[221,272,283,249,.57],[221,264,285,241,.70],
  [220,255,288,233,.79],[220,248,289,225,.86],[218,241,291,218,.94]][j-3]
 if(!giving9.smile){
  const tile=giving9.smile=document.createElement('canvas')
  tile.width=230;tile.height=176
  const g=tile.getContext('2d')
  g.setTransform(2,0,0,2,-400,-390)
  g.drawImage(im,1296+200,1296+195,115,88,200,195,115,88)
  g.globalCompositeOperation='destination-in'
  g.filter='blur(5px)'
  g.beginPath();g.moveTo(205,232)
  g.bezierCurveTo(214,218,246,226,265,211)
  g.quadraticCurveTo(302,192,303,211)
  g.bezierCurveTo(299,236,291,274,265,276)
  g.bezierCurveTo(241,275,213,255,205,232);g.fill()
 }
 c.save()
 c.translate(x,y)
 c.transform((r-x)/75,(b-y+24*h)/75,0,h,0,0)
 c.drawImage(giving9.smile,-17,-40,115,88)
 c.restore()
}

function cheek11(c,im,j){
 // The visible edge of the cheek moves out from behind the hair as the
 // chin rises. Give the new silhouette a single edge all the way to the ear.
 if(j<=1||j>=8)return
 const q=(8-j)/6
 c.save()
 const mx=182-2*q,my=211+47*q
 c.translate(mx+q,my);c.rotate(-.045*q);c.scale(1,1-.231*q);c.translate(-182,-211)
 // Matte follows the cheek, below the rim and outside the corner of the mouth.
 const tile=cheek11.tile||(cheek11.tile=document.createElement('canvas'))
 if(tile.width!==316){tile.width=316;tile.height=252}
 const g=tile.getContext('2d')
 g.save();g.setTransform(2,0,0,2,-252,-338);g.clearRect(126,169,158,126)
 g.drawImage(im,1296+126,1296+169,158,126,126,169,158,126)
 g.globalCompositeOperation='destination-in'
 g.filter="blur(8px)";g.beginPath();g.moveTo(132,210);g.bezierCurveTo(158,202,169,218,204,211)
 g.bezierCurveTo(228,252,259,258,282,272)
 g.lineTo(282,295);g.lineTo(128,295);g.closePath();g.fill();g.filter="none"
 g.globalCompositeOperation='destination-out'
 for(const [x,y,x1,y1] of [[226,226,216,240],[151,176,170,200],[215,296,215,288],[268,285,241,285],[126,205,155,205]]){
  const m=g.createLinearGradient(x,y,x1,y1);m.addColorStop(0,'#000');m.addColorStop(1,'#0000')
  g.fillStyle=m;g.fillRect(126,169,158,126)
 }
 const rim=g.createRadialGradient(219,235,2,222,233,13)
 rim.addColorStop(0,'#000');rim.addColorStop(1,'#0000')
 g.fillStyle=rim;g.fillRect(203,209,42,45)
 g.restore()
 if(j>2)c.drawImage(tile,126,169,158,126)
 c.restore()
 if(j>2){
  g.save()
  g.setTransform(2,0,0,2,-376,-456);g.clearRect(188,228,158,126)
  g.drawImage(im,1296+188,1296+228,158,126,188,228,158,126)
  g.globalCompositeOperation='destination-in';g.filter='blur(6px)'
  g.beginPath();g.moveTo(207,249)
  g.bezierCurveTo(242,262,275,273,300,241)
  g.lineTo(297,279);g.quadraticCurveTo(254,312,220,280);g.closePath();g.fill()
  g.restore()
  c.save()
  c.translate(258+2*q,280+16*q)
  c.transform(1,-.315*q,0,1,0,0)
  c.drawImage(tile,-70,-52,158,126)
  c.restore()
 }
 if(j===2){
  g.save()
  g.setTransform(2,0,0,2,-222,-448);g.clearRect(111,224,158,126)
  g.drawImage(im,111,864+224,158,126,111,224,158,126)
  g.globalCompositeOperation='destination-in';g.filter='blur(7px)'
  g.beginPath();g.moveTo(124,253);g.quadraticCurveTo(185,264,240,312)
  g.lineTo(209,340);g.lineTo(129,327);g.closePath();g.fill()
  g.restore()
  c.drawImage(tile,110,217,158,126)
 }
 c.save()
 g.save();g.setTransform(2,0,0,2,-402,-366);g.clearRect(201,183,158,126)
 g.drawImage(im,1296+201,1296+183,158,126,201,183,158,126)
 g.globalCompositeOperation='destination-in'
 g.filter='blur(7px)'
 g.beginPath();g.moveTo(305,202);g.quadraticCurveTo(309,237,265,289)
 g.lineTo(331,282);g.lineTo(325,199);g.closePath();g.fill()
 g.restore()
 c.globalAlpha=j===2?.3:1
 c.drawImage(tile,201-6*q,183+9*q,158,126)
 c.restore()
}

function faceLayer11(){
 if(!giving9.faceSurface){
  const c=document.createElement('canvas')
  c.width=1140;c.height=1172
  giving9.faceSurface=c
 }
 return giving9.faceSurface
}

function brows11(c,u,show){
 if(!show)return
 for(const s of [-1,1]){
  const right=s===1
  c.save()
  if(right){c.translate(694,650);c.rotate(-.421)}
  else{c.translate(616,674);c.rotate(.069);c.scale(-1,1)}
  const n=right?174:144
  const base=v=>(right?-1:-2)-2*sin(v*PI)
  const y=v=>base(v)-u*(22*(1-v*v)+9*sin(v*PI)-1*v)
  // The soft shadow beneath the brow stays on the upper lid.
  const skin=c.createLinearGradient(0,-23,0,17)
  const cols=right?['#fa9558','#fa9256','#f5894c','#eb7b40','#e87336']:['#f88343','#f78142','#f57c3f','#ec7437','#e67032']
  cols.forEach((v,i)=>skin.addColorStop(i/4,v))
  c.save()
  c.scale(1,right?1:.89)
  c.fillStyle=skin
  for(let j=0;j<12;j++){
   c.globalAlpha=1-(.68**show)
   c.beginPath()
   const w=(right?.998:1.01)*n
   c.moveTo(w,1-j*.27)
   c.bezierCurveTo(w-2,-31+j,2,-46+2*j,-16+j*1.23,-4)
   c.bezierCurveTo(-20+1.5*j,30-j,108,14-.56*j,w,3-j*.27);c.closePath();c.fill()
  }
  const edge=c.createLinearGradient(n*.59,0,n+.07*n,0)
  edge.addColorStop(0,'#b5440b00');edge.addColorStop(.9,right?'#be520e33':'#a8390861');edge.addColorStop(1,'#b5440b00')
  c.globalAlpha=.50*show;c.fillStyle=edge
  c.beginPath();c.ellipse(.71*n,-1,n*.25,14,0,0,2*PI);c.fill()
  c.restore()
  c.lineCap='round'
  for(let j=0;j<49;j++){
   const q=sin(j*73.4),d=cos(j*84)
   const b=(.5+q*.31+d*.21)*.22-.055+.065*sin(j*3),tip=.82+.095*d+.070*sin(5*j)
   c.beginPath()
   for(let i=0;i<=14;i++){
    const v=b+(tip-b)*i/14
    const px=v*n+2.1*d
    const py=y(v)+(q*.44+d*.48)*(11+1.5*sin(v*PI))*(1-v**3)+2*sin(j*7+4*v)+4*(1-min(1,i*.36))
    c.lineTo(px,py)
   }
   c.globalAlpha=1-(.777-.05*d)**show
   c.strokeStyle=j%3?'#481602':'#7a320d';c.lineWidth=2.7+.8*(d+1);c.stroke()
  }
  c.restore()
 }
}

function gaze11(c,open,shift,watch){
 for(const [x,y,a,side] of [[577,741,.055,-1],[794,696,-.40,1]]){
  c.save();c.translate(x,y);c.rotate(a)
  // Eyelids move along the original lash line under the rim.
  const h=22*open,start=-48,stop=48
  const top=13-.29*h,bot=top+h
  const eye=new Path2D()
  eye.moveTo(start,0)
  eye.bezierCurveTo(-24,top*1.34,22,top*1.34,stop,0)
  eye.bezierCurveTo(23,bot*1.34,-24,bot*1.34,start,0)
  eye.closePath()
  c.save();c.clip(eye)
  const white=c.createRadialGradient(0,26,2,0,18,53)
  white.addColorStop(0,'#f6c492');white.addColorStop(.63,'#dfa475');white.addColorStop(1,'#913e27')
  c.fillStyle=white;c.fillRect(-58,-44,116,111)
  const dx=2-3.5*shift+watch-side*1.3,dy=13+shift
  c.save();c.translate(dx,dy)
  const iris=c.createRadialGradient(0,-3,5,0,0,26)
  iris.addColorStop(0,'#200e0b');iris.addColorStop(.5,'#381609');iris.addColorStop(.77,'#9f5022');iris.addColorStop(.91,'#633019');iris.addColorStop(1,'#321408')
  c.fillStyle=iris;c.beginPath();c.ellipse(0,0,28,28,0,0,2*PI);c.fill()
  c.fillStyle='#210d0a';c.beginPath();c.arc(0,-.8,16.4,0,2*PI);c.fill()
  c.fillStyle='#ffebcb';c.beginPath();c.arc(-7,-1,3.8,0,2*PI);c.fill()
  c.fillStyle='#ffd591';c.beginPath();c.arc(6,1,1.20,0,2*PI);c.fill()
  c.restore()
  const shade=c.createLinearGradient(0,top,0,top+10)
  shade.addColorStop(0,'#341405aa');shade.addColorStop(1,'#6f281700')
  c.fillStyle=shade;c.fillRect(-53,-45,106,103);c.restore()
  c.globalAlpha=open
  c.fillStyle='#381306';c.beginPath()
  c.moveTo(start-2,0);c.bezierCurveTo(-22,top*1.34-8,23,top*1.34-8,stop+2,0)
  c.bezierCurveTo(22,top*1.34+1,-24,top*1.34+1,start-2,0);c.fill()
  for(let j=0;j<10;j++){
   const u=1-j/10,from=side*(9+u*37),ht=(1-(from/49)**2)*(top-1)
   c.beginPath();c.moveTo(from+side*2,ht)
   c.quadraticCurveTo(from+side*(4+8*u),ht+.5,from+side*(7+10*u),ht-6*u-2)
   c.quadraticCurveTo(from+side*7,ht+4,from-side*4,ht)
   c.fill()
  }
  c.strokeStyle='#b05639aa';c.lineWidth=1.5
  c.beginPath();c.moveTo(stop,0);c.bezierCurveTo(23,bot*1.34,-24,bot*1.34,start,0);c.stroke()
  c.restore()
 }
}

function catChest10(){
 if(!giving9.coat){
  const layer=document.createElement('canvas')
  layer.width=592;layer.height=530
  giving9.coat=layer
 }
 return giving9.coat
}

// A hand or a pendant should appear only once per frame. Switch the angle
// at the crest of the in-scene light, without overlapping two silhouettes.
const angles9=[
 [20.45,.146,.67,'#ffeaba'], [22.5,.112,.48,'#ffdb90'],
 [29.8,.148,.64,'#fff1cc'], [31.3,.16,.60,'#ffebc6'],
 [32.8,.162,.56,'#ffebc6'], [34.6,.123,.56,'#fff4d6'],
 [36.4,.127,.65,'#ffe6bf']
]
function film(t){
 shot9(t)
 for(const [at,span,amount,color] of angles9){
  if(abs(t-at)<span){
   fade(amount*smooth(1-abs(t-at)/span),color)
   break
  }
 }
}

function shot9(t){
 if(t<3.9){intro(t);return}
 if(t<14.5){
  performanceCats(t-3.9)
  
 }
 if(t>=13.6&&t<18.7)flight(t-13.6)
 if(t<18.7)return
 if(t<22.5)return starHarvest9(t)
 if(t<29.8){
  workshop(t-22.5)
  fade(.86*(1-smooth((t-22.5)/.28)),'#ffdb90')
  fade(.87*smooth((t-29.4)/.40))
 }else if(t<31.3){
  const p=smooth((t-29.8)/1.5)
  draw('inspect',0,1.1-.1*p,.5,.44)
  shine(640,265,11+33*smooth(1-abs(t-30.21)/.37))
  fade(.87*(1-smooth((t-29.8)/.38)))
 }else if(t<32.8){
  const p=smooth((t-31.3)/1.5)
  draw('craft8',0,1+.032*p,.48,.58)
  shine(610,380,12+39*sin(PI*p)**4)
  flakes(t,10)
  }else if(t<34.6)sprint9(t-32.8)
 else if(t<36.4)door9(t-34.6)
 else bedroom9(t)
 for(let cut of [31.3,32.8]){
  const b=smooth(1-abs(t-cut)/.34)
  if(b>0){ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.85*b;spark(623,351,1520*b,0);ctx.restore();shine(623,351,16+120*b*b);fade(.68*b,'#ffebc6')}
 }
}
// Large, out-of-focus flakes sit nearer the lens than the fine snowfall.
function lens(t){
 ctx.save()
 if(t<22.5||t>=29.8&&t<34.6){
  const v=t<3.9?135:t<13.6?28:91
  const drift=t<3.9?v*t:t<13.6?526+28*(t-3.9):798+91*(t-13.6)
  ctx.globalCompositeOperation='screen'
  for(let j=0;j<22;j++){
   const [x,y,s,r]=snow[j]
   ctx.globalAlpha=.16+.13*s
   spark((x+13000-drift*(.62+s*.73)+22*sin(r+t))%1480-100,(y+t*(68+91*s))%900-81,20+45*s,j%3?5:2)
  }
  ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1
 }
 const rim=ctx.createRadialGradient(640,350,340,640,350,780)
 rim.addColorStop(0,'#160c1900');rim.addColorStop(1,'#10051d40')
 ctx.fillStyle=rim;ctx.fillRect(0,0,1280,720)
 ctx.restore()
}

// Paint the two articulated forelegs once, at source resolution. Retain the
// original portrait and amber rim light, fading only the shoulder into the coat.
function endCard(t){
 const zoom=1+.018*smooth(t/2)
 const art=sprites.point3
 const limbs=endCard.limbs||(endCard.limbs=[0,1].map(k=>{
  const layer=document.createElement('canvas')
  const offset=k?878:48
  layer.width=Math.ceil(320*art.width/1280)
  layer.height=art.height
  const c=layer.getContext('2d')
  c.scale(art.width/1280,art.height/720)
  c.translate(-offset,0)
  const matte=new Path2D(k?
   'M933 564 Q934 508 962 444 Q975 412 1005 361 L1031 286 L1056 216 Q1062 194 1059 159 C1051 140 1067 111 1088 116 Q1103 78 1134 95 Q1161 82 1170 126 C1189 127 1190 158 1170 182 Q1165 202 1162 238 C1159 341 1141 415 1139 458 Q1146 566 1095 631 Q994 679 933 564Z':
   'M80 522 Q112 457 115 392 Q101 392 93 399 L110 378 L97 382 Q115 359 110 330 L114 277 L105 290 Q116 268 115 227 L120 156 Q121 126 110 111 C97 90 106 63 127 63 Q134 18 170 29 C188 14 213 26 213 51 C237 46 252 86 235 114 L233 146 Q244 211 262 254 L274 302 Q307 396 326 462 Q325 553 273 601 Q133 661 80 522Z')
  c.clip(matte)
  c.drawImage(art,0,0,1280,720)
  c.globalCompositeOperation='destination-in'
  const edge=c.createLinearGradient(0,k?466:410,0,k?616:585)
  edge.addColorStop(0,'#fff');edge.addColorStop(1,'#fff0')
  c.fillStyle=edge;c.fillRect(offset,0,320,720)
  const root=document.createElement('canvas')
  root.width=Math.ceil(555*art.width/1280);root.height=art.height
  const g=root.getContext('2d'),left=k?725:0
  g.scale(root.width/555,root.height/720);g.translate(-left,0)
  // Soften the lower arm where it disappears into the duvet.
  const veil=g.createLinearGradient(0,561,0,676)
  veil.addColorStop(0,'#fff');veil.addColorStop(.36,'#fffe')
  veil.addColorStop(.74,'#fff5');veil.addColorStop(1,'#fff0')
  return {layer,offset,root,g,veil,left}
 }))
 ctx.save()
 ctx.translate(640,360);ctx.scale(zoom,zoom);ctx.translate(-640,-360)
 draw('p9base')
 function reach(k){
  const u=t-(k?.51:.08),d=k?1:-1
  const a=smooth(u/.97)
  const h=sin(a*PI)
  const p=(t-6.55-k*5)%10
  const nudge=p>0&&p<1.55?sin(PI*p/1.55)**2:0
  const wave=nudge*sin(p*9.6)
  const pulse=.5+.5*cos(2.2*t+k)
  const x=k?1119:173,y=k?150:90
  const X=lerp(k?935:339,x,a)+d*((k?57:83)*h+13*wave+2*pulse)
  const Y=lerp(557,y,a)+h*35+(5*pulse-9*nudge)*a
  const {layer,offset,root,veil,left}=limbs[k]
  // Only the lift crosses the quilt. Skip the extra pass during the loop.
  const g=a<1?limbs[k].g:ctx
  if(a<1)g.clearRect(left,0,555,720)
  g.save()
  g.translate(X,Y)
  const tilt=d*((k?.43:.21)*h-1.43*(1-a)**2+.03*wave+.007*sin(t*2+k))
  g.rotate(tilt)
  const radius=.83+.17*a+.075*h
  g.scale(radius,radius)
  g.translate(-x,-y)
  const joint=y+112
  g.drawImage(layer,0,0,layer.width,layer.height*joint/720,offset,0,320,joint)
  const length=1-.65*(1-a)**1.55
  g.drawImage(layer,0,layer.height*(joint-2)/720,layer.width,layer.height*(722-joint)/720,offset,joint-2,320,(722-joint)*length)
  g.restore()
  if(a<1){
   g.save();g.globalCompositeOperation='destination-in'
   g.fillStyle=veil;g.fillRect(left,0,555,720);g.restore()
   ctx.drawImage(root,left,0,555,720)
  }
  if(a>.65){
   ctx.save();ctx.globalAlpha=smooth((a-.65)/.35)
   for(let j=0;j<4;j++){
    const f=(t*.79+j/4+k*.14)%1
    shine(X+d*(77+22*sin(PI*f)),Y+92-200*f,(12+9*nudge)*sin(PI*f)+1)
   }
   ctx.restore()
  }
 }
 reach(0);reach(1)
 ctx.restore()
 flakes(t,6)
}

let state='cover',origin=0,pausedAt=null,trackURL
function display(t){
 ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#07141e';ctx.fillRect(0,0,canvas.width,canvas.height)
 ctx.setTransform(w/1280,0,0,h/720,ox,oy)
 ctx.save();ctx.beginPath();ctx.rect(0,0,1280,720);ctx.clip()
 if(state==='cover'||state==='waiting'){draw('sled');flakes(t%100,8)}
 else if(state==='end')reveal(t)
 else if(state==='gift'){hold9();shine(634,516,12+9*sin(4*t))}
 else {film(t);lens(t)}
 if(state==='cover'||state==='gift'){
 let wash=ctx.createLinearGradient(0,state==='gift'?548:438,0,720)
 wash.addColorStop(0,'#040e1a00');wash.addColorStop(1,state==='gift'?'#18071491':'#050b1ac9')
 ctx.fillStyle=wash;ctx.fillRect(0,438,1280,282)
 }
 ctx.restore()
}
function tick(now){
 let t=max(0,(now-origin)/1000)
 if(state==='playing'){
 if(!trackURL&&!audio.ended&&!audio.error&&!audio.paused)t=audio.currentTime
 
 release9(t)
 if(t>=50){
 audio.pause();remember9();state='gift';play.dataset.gift='1';play.style.top=(oy+h*.92)*100/canvas.height+'%';for(const key of Object.keys(sprites))if(!['point3','lake9','p9base'].includes(key))dropSprite9(key);play.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="#ffe8a5" stroke-width="1.7"><path d="M3 10h18v12H3zM2 6h20v4H2zM12 6v16M12 6C1 7 6 -5 12 6C18 -5 23 7 12 6"/></svg>开启礼物';play.hidden=false
 }
 }
 display(t);requestAnimationFrame(tick)
}
document.addEventListener('visibilitychange',()=>{
 if(state!=='playing'&&state!=='end')return
 const sound=state==='end'?fx:audio
 if(document.hidden){pausedAt=performance.now();sound.pause()}
 else if(pausedAt!==null){origin+=performance.now()-pausedAt;pausedAt=null;if(!sound.ended)sound.play().catch(()=>{})}
})
play.onclick=()=>{
 origin=performance.now();play.hidden=music.hidden=notice.hidden=true
 if(state==='cover'){
 state='playing';audio.play().catch(()=>{origin=performance.now()})
 document.documentElement.requestFullscreen?.().catch(()=>{})
 }else if(state==='gift'){
 state='end';fx.play().catch(()=>{});prepareCats()
 }
}
music.onclick=()=>file.click()
file.onchange=()=>{
 if(!file.files.length)return
 if(trackURL)URL.revokeObjectURL(trackURL)
 trackURL=URL.createObjectURL(file.files[0]);audio.src=trackURL
 notice.hidden=false;notice.textContent='正在读取配乐'
 audio.onloadedmetadata=()=>{notice.textContent='已选择 '+file.files[0].name;setTimeout(()=>notice.hidden=true,2600)}
 audio.onerror=()=>{audio.onerror=audio.onloadedmetadata=null;audio.src='score9.mp3';notice.textContent='此文件无法播放，已恢复试听配乐'}
}
function drawCover(){if(play.hidden)display(0)}
const preload=['sled','stage','glide',...Object.keys(grids).filter(n=>!['sled','stage','glide'].includes(n))]
const bar9=$('#load'),retry9=$('#retry'),total9=preload.length
let loaded=0,finished9=false
// The car may have a slow radio link. A large image which is still
// transferring should never be restarted because of its total duration.
let lastBytes=0
const partial=new Map()
function updateProgress(){
 let complete=loaded
 for(const n of partial.values())complete+=n
 bar9.value=Math.min(1,complete/total9)
}
function getSheet(url,name){
 return new Promise((resolve,reject)=>{
  const req=new XMLHttpRequest()
  req.open('GET',url)
  req.responseType='blob'
  let timer
  const watch=()=>{
   const remaining=75000-(performance.now()-lastBytes)
   if(remaining<=0)req.abort()
   else timer=setTimeout(watch,remaining+5)
  }
  lastBytes=performance.now()
  req.onprogress=e=>{
   lastBytes=performance.now()
   if(e.lengthComputable&&e.total>0){
    partial.set(name,.985*e.loaded/e.total)
    updateProgress()
   }
  }
  req.onloadend=()=>{
   clearTimeout(timer)
   if(req.status===200 && req.response?.size)resolve(req.response)
   else reject(new Error('Sheet unavailable'))
  }
  req.send()
  timer=setTimeout(watch,75000)
 })
}
async function image9(name){
 const url=name+'.webp'
 for(let round=0;round<3;round++){
  let tempURL,img=new Image()
  try{
   const src=round?url+'?attempt='+round+'&t='+Date.now():url
   const blob=await getSheet(src,name)
   tempURL=URL.createObjectURL(blob)
   img.src=tempURL
   await img.decode()
   if(img.naturalWidth>0){
    // Keep decoded pixels ready for abrupt scene changes. A detached image
    // element alone may be evicted before its first draw.
    if(typeof createImageBitmap==='function' && img.width*img.height>1350000){
     try{
      const bitmap=await createImageBitmap(img)
      img.removeAttribute('src')
      return bitmap
     }catch{}
    }
    return img
   }
  }catch{
   img.removeAttribute('src')
   if(round<2)await new Promise(done=>setTimeout(done,round?1300:340))
  }finally{
   if(tempURL)URL.revokeObjectURL(tempURL)
   partial.delete(name)
  }
 }
 return null
}
async function start9(){
 const missing=[]
 retry9.hidden=true
 async function loadNext(){
  while(preload.length){
   const name=preload.shift()
   const img=await image9(name)
   if(!img){missing.push(name);continue}
   sprites[name]=img
   if(name==='sled')drawCover()
   loaded++
   updateProgress()
  }
 }
 await Promise.all(Array.from({length:6},loadNext))
 if(missing.length){
  preload.push(...missing)
  retry9.hidden=false
  return
 }
 if(finished9)return
 finished9=true
 bar9.hidden=true
 play.hidden=music.hidden=false;requestAnimationFrame(tick)
}
retry9.onclick=start9
window.addEventListener('online',()=>{if(!retry9.hidden)start9()})
start9()

const fx=new Audio('sky9.mp3')
fx.preload='auto'
const flares=['#ffb432','#ff385f','#39bdff','#56ffba','#c359ff','#fff4ad'].map(c=>{
 const a=document.createElement('canvas');a.width=a.height=64
 const b=a.getContext('2d'),r=b.createRadialGradient(32,32,0,32,32,32)
 r.addColorStop(0,'#fff');r.addColorStop(.09,'#ffffbd');r.addColorStop(.23,c+'cc');r.addColorStop(.5,c+'38');r.addColorStop(1,c+'00')
 b.fillStyle=r;b.fillRect(0,0,64,64);return a
})
function spark(x,y,d,k){ctx.drawImage(flares[k],x-d/2,y-d/2,d,d)}
// A single rising shell. Star velocities are sampled on nested spheres.
// Emitters have aerodynamic drag, loose powder has higher drag and crosswind.
const hanabi9=(()=>{
 let seed=277497
 function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 const colors=['#ffa534','#ff365c','#37e3ff','#23ffb6','#9a68ff','#ffea9a','#ff822b','#fffaff','#fc399c','#387aff']
 const beads=colors.map((color,i)=>{
  const a=document.createElement('canvas');a.width=a.height=80
  const c=a.getContext('2d'),g=c.createRadialGradient(40,40,0,40,40,40)
  for(const [p,v] of [[0,'#fff'],[.057,'#ffffe3'],[.12,color],[.19,color+'b0'],[.32,color+'43'],[.6,color+'15'],[1,color+'00']])g.addColorStop(p,v)
  c.fillStyle=g;c.fillRect(0,0,80,80)
  return a
 })
 const stars=[],flowers=[],dust=Array.from({length:371},()=>[rand(),rand(),rand(),rand()])
 for(const [shell,n,r,c,duration,delay] of [[0,295,699,0,3.92,.01],[1,212,540,1,2.54,.06],[2,153,371,2,2.15,.13],[3,93,224,5,1.43,.2],[4,95,94,8,1.05,.28]]){
  for(let j=0;j<n;j++){
   const z=1-2*(j+.5)/n,angle=2.399963*j+.31*shell
   const length=r*Math.sqrt(1-z*z)*(1.04+.066*(rand()-.5))/(1-.12*z)
   stars.push({shell,vx:cos(angle)*length,vy:sin(angle)*length,z,c,ttl:duration*(.84+.3*rand()),start:delay+rand()*.041,seed:rand(),j})
  }
 }
 // Tiny independently timed crackling pistils at the ends of the shell's stars.
 for(let j=0;j<47;j++){
  let angle=j*2.399963,len=245+rand()*358
  flowers.push([len*cos(angle),len*sin(angle)*.69,1.23+rand()*1.5,rand(),rand()])
 }
 const mirror=document.createElement('canvas')
 mirror.width=640;mirror.height=256
 const water=mirror.getContext('2d',{alpha:false})
 const low=/Tesla/i.test(navigator.userAgent)
 const at=3.16
 return function(t){
  const c=ctx,a=t-at,pan=smooth((t-.83)/2.73)
  const glint=(x,y,w,col,alpha=1)=>{
   if(x<-w||x>1280+w||y<-w||y>720+w||alpha<.004||w<.12)return
   c.globalAlpha=min(1,alpha)
   c.drawImage(beads[col],x-w/2,y-w/2,w,w)
  }
  const shake=a>0?Math.exp(-a*8)*11:0
  const zoom=1+.66*(1-pan)+.05*smooth((t-3.38)/2.1)
  const level=526+113*pan+260*smooth((t-.49)/1.71)*(1-smooth((t-2.21)/1.55))+shake*sin(87*t)
  c.save();c.fillStyle='#010717';c.fillRect(0,0,1280,720)
  const top=level-585*zoom
  c.drawImage(sprites.lake9,640-640*zoom+shake*cos(72*t),top,1280*zoom,720*zoom)
  if(top>-127){
   const sky=c.createLinearGradient(0,top+3,0,top+127)
   sky.addColorStop(0,'#010717');sky.addColorStop(1,'#01071700')
   c.fillStyle=sky;c.fillRect(0,0,1280,top+127)
  }
  c.globalCompositeOperation='lighter'
  for(const [v,h,r,s] of dust){
   const y=(h*1320+1100*pan)%1320-18
   if(y>level-174)continue
   glint(1280*v,y,2+r*6,7,.18+.19*s*s+.12*sin(4*t+v*34))
  }
  const launch=.32,travel=2.56
  const altitude=time=>1-(1-max(0,min(1,(time-launch)/travel)))**1.89
  const viewY=526-461*altitude(t)+241*smooth((t-2.21)/.94)
  const shellPos=(time)=>{
   const u=max(0,min(1,(time-launch)/travel))
   
   return [640-13*sin(PI*u)+sin(u*14)*2.35,viewY+1290*(altitude(t)-altitude(time))]
  }
  if(t>=launch&&a<1.2){
   let [x,y]=shellPos(t)
   const fire=t-launch
   glint(640,level,328,6,Math.exp(-fire*7))
   // A tapered incandescent core, followed by a slower corkscrew of embers.
   // Sample the original launch curve at each emission time, including the
   // small deceleration at the top, keeping the wake fixed to the mountains.
   if(a<0){
    const dim=.34+.66*smooth((launch+travel+.1-t)/.68)
    const cut=min(t,launch+travel)
    for(let i=0;i<68;i++){
     const w=i/68,h=.0058*i
     if(cut-h<launch)break
     const [X,Y]=shellPos(cut-h)
     const v=(1-w)**2*dim
     if(i%3===0)glint(X,Y,(36+26*w),6,.23*v)
     glint(X+sin(48*h+5*t)*w*4,Y+36*h*h,13-5*w,5,.84*v)
     if(i%2===0)glint(X+sin(39*h+6*t)*w*11,Y+149*h*h,12,0,.87*v)
    }
   }
   for(let j=0;j<410;j++){
    const [p,q,r,b]=dust[j%371],when=launch+travel*(j+.4)/410,life=t-when
    if(life<0||life>1.33)continue
    let [xx,yy]=shellPos(when)
    const heavy=(1-life/1.33)**1.52
    const X=xx+life*(p-.47)*80+6*sin(29*q+life)*life,Y=yy+73*life**2-13*q*life
    if(Y>level||Y>734)continue
    glint(X,Y,(r*18+8)*heavy,life<.13?5:6,heavy*(.55+b*.54))
    if(j%5===1)glint(X,Y,28+102*life,0,.12*heavy)
   }
   if(a<0){
    const glow=.87+.13*sin(t*66)
    glint(x,y,142+19*sin(21*t),6,.59*glow)
    glint(x,y,44,5,1);glint(x,y,25,7,1)
    c.save();c.translate(x,y);c.scale(1,.09)
    glint(0,0,173,0,.44);c.restore()
   }
  }
  if(a>=0){
   // A dim halo, then a very fast outward shock front.
   const bx=640+shake*cos(75*a),by=306+shake*sin(87*a)
   const progress=1-Math.exp(-1.89*a)
   const light=Math.exp(-a*.96)
   glint(bx,by,2410,8,min(.26,.51*light))
   glint(bx,by,135+1040*progress,5,Math.exp(-a*3.64))
   if(a<.6){
    c.globalAlpha=.14*(1-a/.6)**3;c.beginPath();c.arc(bx,by,1020*progress,0,PI*2)
    c.strokeStyle='#ffc77b';c.lineWidth=28*light;c.stroke()
   }
   const wind=17*a*a/2
   const drag=q=>1-Math.exp(-1.80*q)
   // One path per star. Luminosity and the secondary colour change over its life.

   c.lineCap='round'
   for(const s of stars){
    let u=a-s.start
    if(u<0||u>s.ttl+.46)continue
    const {shell,vx,vy,z,seed,j,ttl}=s
    const p=u/ttl,f=drag(u),fly=(1-p)
    const hot=shell===0
    const col=hot?(p<.2?5:p<.34?(j%3?1:5):p<.57?0:6):p<.53?s.c:p<.7?[0,8,9,3,1][shell]:[0,0,4,7,5][shell]
    const out=smooth((ttl+.46-u)/.64)
    const gravity=hot?31+6*seed:22+9*seed
    const phase=seed*204
    const x=bx+vx*f+wind+u*3*sin(phase+u*3)
    const y=by+vy*f+u*u*gravity+u*5*cos(phase+u*2.8)
    const opacity=min(1,.28+u*2)*(1.05+.31*z)*out*(.82+.18*cos(55*u+phase))
    if(u<ttl){
     const size=(hot?23:19)*(1+.29*z)*(.85+.56*seed)
     glint(x,y,size,col,opacity)
     if(j%3===0)glint(x,y,size*2.85,col,opacity*.27)
    }
    const count=hot?(low?10:16):(low?4:6)
    const span=hot?.27+.27*f+u*.34:.215+.147*f
    const speed=min(1,u/.16)
    if((x<-60||x>1340||y<-60||y>815)&&u>1.73)continue
    c.beginPath()
    for(let i=0;i<=4;i++){
     const b=max(0,u-span*i*.179),sc=drag(b)
     c.lineTo(bx+vx*sc+wind+b*3*sin(phase+b*3),by+vy*sc+b*b*gravity+b*5*cos(phase+b*2.8)+(u-b)**2*20)
    }
    c.lineWidth=(hot?2.2:1.75)*(.72+.42*seed)
    c.strokeStyle=colors[col];c.globalAlpha=min(1,opacity*speed*(hot?.77:.76)*max(0,1-u/(hot?3.85:2.99)));c.stroke()
    for(let i=1;i<=count;i++){
     const j=i/count,age=j*span,b=u-age
     if(b<0)break
     const sc=drag(b),curl=age*(1.5+6*seed),flame=.5+.5*sin(92*b+phase+2*cos(137*b))
     const X=bx+vx*sc+wind+b*3*sin(phase+b*3)+curl*sin(117*b+seed)
     const Y=by+vy*sc+b*b*gravity+b*5*cos(phase+b*2.8)+curl*cos(b*134+seed)+age*age*20
     const k=hot?(j<.4?col:6):col
     const sparkle=flame>.93&&hot
     glint(X,Y,(sparkle?17:10)*(1-.46*j)*(1+.2*z),sparkle?5:k,out*speed*min(1,.34+u*1.82)*(1-j)**1.18*(.44+.67*flame))
    }
   }
   for(let [x,y,d,r,s] of flowers){
    const u=a-d
    if(u<0||u>1.28)continue
    const f=(1-Math.exp(-3.3*u))*(71+82*s),X=bx+x+wind,Y=by+y+18*a*a
    glint(X,Y,128,0,.6*Math.exp(-10*u))
    for(let i=0;i<28;i++){
     const phi=i*2.39996+s,dist=f*Math.sqrt(1-((i-14)/14)**2)
     const q=(.52+.48*sin(i*16+u*32))*(1-u/1.28)
     glint(X+dist*cos(phi),Y+dist*sin(phi),9+23*q,r>.7?7:r>.36?5:1,q)
    }
   }
   if(a<.5){
    const pulse=smooth((a+.014)/.083)*Math.exp(-8*max(0,a-.046))
    glint(bx,by,1670,5,pulse)
    c.globalAlpha=.385*pulse
    c.fillStyle='#ffedd6';c.fillRect(0,0,1280,720)
   }
  }
  // Reflect the actual shell on the lake using small undulating strips.
  c.globalCompositeOperation='source-over'
  const H=720-level
  if(H>0){
   const blink=a<0?.33:.64
   water.drawImage(canvas,ox,oy,w,h,0,0,640,256)
   for(let y=0;y<H;y+=2){
    let k=sin(y*107+t*2.6),dx=sin(96*y+t*3)*6+15*k
    let from=level-y*3.24-7+4*k
    if(from<0)continue
    c.globalAlpha=blink*(.63+.34*k)
    c.drawImage(mirror,0,from*256/720,640,1.26,dx,level+y,1280,2.25)
   }
  }
  c.restore()
  if(t<.34)hold9(1-smooth(t/.34))
 }
})()

const catClips=['pip9.mp3','mew9.mp3'].map(url=>new Audio(url))
let catAudio,catBuffers=[]
function prepareCats(){
 try{
 catAudio=new AudioContext()
 catAudio.resume().catch(()=>{})
 catClips.forEach(async (a,i)=>{
 try{catBuffers[i]=await catAudio.decodeAudioData(await (await fetch(a.src)).arrayBuffer())}catch{}
 })
 }catch{}
}
let lastLine=-1
const hints=['快去找找礼物哦','就在车上哦']
function talk(t){
 const num=floor(t/5)-1
 if(num<0)return
 const k=num%2,p=t%5
 if(lastLine!==num){
  lastLine=num
  if(catBuffers[k]){
   const source=catAudio.createBufferSource()
   source.buffer=catBuffers[k];source.connect(catAudio.destination);source.start()
  }else catClips[k].play().catch(()=>{})

 }
 const f=smooth(p/.25)*smooth((5-p)/.28)
 ctx.save();ctx.globalAlpha=f;ctx.translate(k?927:353,604+10*(1-f))
 const width=k?280:350
 ctx.fillStyle='#fff6df';ctx.shadowColor='#2b122b66';ctx.shadowBlur=18
 ctx.beginPath();ctx.arc(width/2-42.5,-.5,42.5,-PI/2,PI/2);ctx.arc(-width/2+42.5,-.5,42.5,PI/2,PI*1.5);ctx.closePath();ctx.fill()
 ctx.shadowBlur=0;ctx.beginPath();ctx.moveTo(-14,-39);ctx.lineTo(k?-14:14,-65);ctx.lineTo(20,-39);ctx.fill()
 ctx.fillStyle='#702031';ctx.font='600 36px "PingFang SC","Microsoft YaHei",sans-serif'
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(hints[k],0,2);ctx.restore()
}
let soundDelay=0
function reveal(t){
 if(t<8.45&&fx.currentTime>0&&!fx.ended)soundDelay=min(.65,max(0,t-fx.currentTime))
 t=max(0,t-soundDelay)
 const a=t-8.32
 if(a<0){
  hanabi9(t)
  if(t>5.47){
   ctx.save();ctx.globalCompositeOperation='lighter'
   const q=smooth((t-5.47)/1.67),k=12.3+1.5*smooth((t-6.36)/1.5)
   for(const sign of [-1,1])for(let j=0;j<125*q;j++){
    const phi=j/125*PI
    const x=640+sign*k*16*sin(phi)**3
    const y=289-k*(13*cos(phi)-5*cos(2*phi)-2*cos(3*phi)-cos(4*phi))
    ctx.globalAlpha=(.71+.28*sin(j*5.67+t*6))*smooth((8.32-t)/.56)
    spark(x,y,10+5*sin(t*11+j*.41),j%3===1?1:5)
    if(j%9===0)spark(x,y,58,0)
    if(j+1>125*q&&q<1)shine(x,y,54)
   }
   ctx.restore()
  }
 }else endCard(a)
 fade(.95*smooth(1-abs(a)/.51),'#ffebbe')
 if(a>=1.55){msg.hidden=false;talk(a-1.55)}
}

// Last-use times in this one-way player. Release large sheets before the
// next memory-intensive sequence. The ending reuses just three images.
const expirations9=[
 [4,'sled glide'],[14.62,'b90 b91 dancers boogie twirl curtsy'],
 [18.8,'pilot deer'],[22.6,'craft1 craft3'],[29.9,'table jeweler'],
 [32.9,'inspect craft8'],[34.7,'s9legs s9body stage'],
 [36.5,'hall9 d9Bao d9Tea'],[40.2,'bed9 sleep9 roll9 straight9 l9Bounds tug9'],
 [42,'frames9 noSpecs9']
]
function release9(t){
 while(expirations9.length && t>expirations9[0][0]){
  const [at,keys]=expirations9.shift()
  for(const key of keys.split(' '))dropSprite9(key)
  if(at===34.7) sprint9.tiles=null
  if(at===29.9)workshop.paws=null
 }
}
let frame9
function remember9(){
 if(frame9)return
 display(50)
 frame9=document.createElement('canvas')
 frame9.width=Math.round(w);frame9.height=Math.round(h)
 frame9.getContext('2d').drawImage(canvas,ox,oy,w,h,0,0,frame9.width,frame9.height)
 giving9.coat=giving9.faceSurface=giving9.smile=cheek11.tile=null
}
function hold9(a=1){
 if(!frame9){giving9(8.2);return}
 ctx.save();ctx.globalAlpha=a;ctx.drawImage(frame9,0,0,1280,720);ctx.restore()
}

function dropSprite9(key){
 sprites[key]?.close?.()
 delete sprites[key]
}

