// The last train to the sea — 250 × 120, 12 fps, 90 seconds
const plate=document.createElement('canvas');plate.width=250;plate.height=120;
const c=plate.getContext('2d'), ink='#12132d',cream='#fff1cb',sin=Math.sin,cos=Math.cos,round=Math.round;
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x)),rand=n=>{let f=sin(n*33.43+3)*15747;return f-Math.floor(f)},mod=(x,y)=>(x%y+y)%y;
let time=0,frame=-1,active=false,paused=false,last=0;
function r(x,y,w,h,col){c.fillStyle=col;c.fillRect(round(x),round(y),round(w),round(h))}
function ellipse(x,y,w,h,col){for(let j=-h;j<=h;j++){let k=round(w*Math.sqrt(1-j*j/(h*h)));r(x-k,y+j,k*2+1,1,col)}}
function line(x,y,u,v,col,b=1){let n=Math.max(Math.abs(u-x),Math.abs(v-y),1);for(let i=0;i<=n;i++)r(x+(u-x)*i/n,y+(v-y)*i/n,b,b,col)}
function local(x,y,k,fn,flip=false){c.save();c.translate(round(x),round(y));c.scale(flip?-k:k,k);fn();c.restore()}
function glow(x,y,z,col){let g=c.createRadialGradient(x,y,1,x,y,z);g.addColorStop(0,col);g.addColorStop(1,'transparent');r(x-z,y-z,z*2,z*2,g)}
function sky(t,x=174,y=28,dawn=false){let g=c.createLinearGradient(0,0,0,89);[dawn?'#29275e':'#090f34',dawn?'#715798':'#223372',dawn?'#ed9298':'#5361a4',dawn?'#ffcf9f':'#d08295'].forEach((a,i)=>g.addColorStop([0,.49,.83,1][i],a));r(0,0,250,120,g);
for(let i=0;i<132;i++){let a=rand(i)*250,b=rand(i+900)*67;c.globalAlpha=(.54+.4*sin(t*2+i))*(dawn?.5:1);r(a,b,1,1,cream);if(!(i%23)){r(a-1,b,3,1,cream);r(a,b-1,1,3,cream)}}c.globalAlpha=1;
glow(x,y,43,'#ffdfa273');ellipse(x,y,11,11,'#ffdfaa');ellipse(x,y-1,10,10,'#fff4cf');r(x+5,y,4,2,'#ffebbe');r(x+2,y+3,3,1,'#ffebbe');
for(let i=0;i<13;i++){let a=mod(i*79-t*(1+i%3),335)-51,b=19+rand(540+i)*55;for(let j=0;j<5;j++)r(a+j*4,b+rand(i*7+j)*4,6+rand(i+j)*21,1+j%2,dawn?'#ffd1b44f':'#b3a0da36')}
}
function hills(offset,y,col,amp){for(let x=0;x<250;x++){let a=x+offset,h=y+amp*(sin(a*.051)+.45*sin(a*.13)+.19*sin(a*.37));r(x,h,1,120-h,col)}}
function town(t,y=75){hills(t*3,y-11,'#353869',6);hills(t*8,y-4,'#20254d',5);for(let i=0;i<42;i++){let x=mod(i*13-t*19,546)-16,b=y+rand(i)*12-4;r(x,b,12,19,'#161c40');for(let j=0;j<4;j++)r(x+j,b-j,12-2*j,1,'#121835');for(let j=0;j<3;j++)if(rand(i*4+j)>.46)r(x+2+j*3,b+2,2,2,j%2?'#ffa76b':'#ffe8a2')}}
function pine(x,y,h,col){r(x-1,y-h,2,h,col);for(let j=0;j<h*.85;j++){let k=round(j*.23*(1-(j%7)*.055));r(x-k,y-h+j,k*2+1,1,col)}}
function forest(t,y=95){for(let i=0;i<32;i++){let x=mod(i*14-38*t,448)-12;pine(x,y,15+rand(i)*33,'#111632')}r(0,y,250,120-y,'#111632')}
function flies(t,y){for(let i=0;i<20;i++){let x=rand(i+80)*250+4*sin(t+i),b=y+rand(i+20)*22+3*cos(t*1.4+i);c.globalAlpha=.5+.49*sin(i+t*2);glow(x,b,5,'#ffdd6566');r(x,b,1,1,'#ffffad')}c.globalAlpha=1}
function sea(t,x=163,y=66,dawn=false){r(0,y,250,120-y,dawn?'#6e6695':'#293a7d');r(0,y,250,1,'#ffdaa9');for(let j=1;j<120-y;j++){let a=sin(t*2+j*6.1)*4+sin(j*41.3+t)*j*.25;r(x+a-j*.29-4,y+j,8+j*.56,1,'#e5adba52');if(j%3)r(x+a-rand(j)*7,y+j,4+rand(j+10)*12,1,j%2?cream:'#ffbd8a')}
for(let i=0;i<330;i++){let a=rand(i*6)*250+3*sin(t*1.8+i),b=y+rand(i*3+90)*(120-y);r(a,b,1+rand(i)*8,1,i%4?'#111e534d':'#b5d9ff6e')}
for(let i=0;i<3;i++){let p=mod(t*.22+i/3,1);for(let j=0;j<250;j+=2){let b=y+7+p*35+2*sin(j*.1+t)+sin(j*.29+t*1.2);r(j,b,2,1+p*2,'#90c4db66');if(rand(j+i)>.27)r(j,b,2,1,'#f3efedb0')}}}
function birds(t){for(let j=0;j<4;j++){let x=mod(t*8+17*j,345)-23,y=36+6*sin(j*8)+3*cos(t+j);for(let a of [-1,1])line(x,y,x+a*3,y-round(2*sin(t*4+j)),ink)}}

// Sprites are anchored at the feet. Independent ears, eyes, limbs and tails.
function pup(x,y,small,t,size=1,back=false,run=false,flip=false,sleep=false){local(x,y,size,()=>{
const fur=small?'#28253a':'#fff1cb',shade=small?'#18172d':'#e4b794',gold=small?'#edaf70':'#ffe0ab',ear=small?'#995360':'#ef969a',edge='#131229';let w=sin(t*(run?13:6)),b=run?-Math.abs(w)*2:0;
line(6,-6,12,-9+w*2,edge,3);line(12,-9+w*2,10,-12+w*2,edge,3);line(6,-6,12,-9+w*2,fur,2);line(12,-9+w*2,10,-12+w*2,fur,2);r(9,-12+w*2,3,2,fur);
for(let j of [-1,1]){let u=j*4+(run?j*w*4:0);line(j*4,-6+b,u,-3,shade,3);r(u-2,-2,5,2,edge);r(u-1,-2,3,1,gold)}
ellipse(0,-7+b,7,6,edge);ellipse(0,-7+b,6,5,shade);ellipse(-1,-8+b,5,4,fur);if(!back)ellipse(0,-7+b,3,4,cream);
local(0,b+(sleep?5:round(sin(t*2)*.62)),1,()=>{
for(let j of [-1,1]){let tip=(small?12:8)+(j===1&&sin(t*3)>.92?1:0);for(let a=0;a<10;a++){let u=j*(tip-a*.4),z=-26+a;r(u-a*.48,z,a*.96+2,1,edge);if(a>0)r(u-a*.48+1,z,a*.96,1,fur);if(!back&&a>=3)r(u-a*.27+1,z,a*.51,1,ear)}}
ellipse(0,-15,10,8,edge);ellipse(0,-15,9,7,shade);ellipse(0,-16,8,6,fur);if(back){r(-5,-19,4,1,small?'#47415a':cream);return}
for(let j of [-1,1]){let a=j*5;r(a-1,-19,3,2,gold);if(sleep||mod(t+Number(small)*.9,4.6)<.18)r(a-2,-15,4,1,edge);else{ellipse(a,-15,small?3:2,small?3:2,'#0c0b22');r(a-1,-16,1,1,'#fffdf4')}r(a-1,-12,3,1,ear)}
ellipse(0,-11,4,3,gold);r(-2,-13,5,2,edge);r(-1,-11,3,1,edge);if(!sleep&&sin(t*2)>.18)r(-1,-9,3,2,'#f28088');else r(0,-10,1,1,edge)
})},flip)}
function human(x,y,girl,t,k=1,back=false,walk=false,lean=0){local(x,y,k,()=>{
let shirt=girl?'#969744':'#ffeed5',shadow=girl?'#56602d':'#bab9ce',skin='#ffbd8d',hair=girl?'#1b182e':'#121734',shine=girl?'#42394c':'#334176',step=walk?sin(t*7):0;
for(let a of [-1,1]){let v=a*5+a*step*5;line(a*5-3,-22,v-3,-5,ink,7);line(a*5-2,-22,v-2,-6,girl?'#394064':'#303452',5);r(v-4,-4,9,4,ink);r(v-3,-3,7,2,cream)}
local(lean,-Math.abs(step)*2+round(.6*sin(t*2)),1,()=>{
r(-11,-33,23,18,ink);r(-10,-33,21,16,shadow);r(-8,-33,16,14,shirt);r(-4,-36,9,5,skin);r(-5,-32,10,2,shadow);
for(let j of [-1,1]){let u=j*11-j*step*3;r(u-2,-28,5,14,ink);r(u-1,-26,3,11,skin);r(u-3,-31,7,8,ink);r(u-2,-31,5,7,shirt);if(!girl&&j===-1)r(u-1,-19,4,2,ink);if(girl)line(j*7,-32,j*3,-16,ink,3)}
if(girl&&back){r(-8,-23,17,11,ink);r(-6,-22,13,8,'#383353');r(-5,-19,11,1,'#a77159')}
local(lean,-1,1,()=>{ellipse(0,-45,14,13,hair);r(-13,-47,27,girl?16:9,hair);
if(!girl){for(let j=-12;j<14;j+=5){line(j,-54,j+4,-59+rand(j)*3,hair,3);line(j,-50,j+5,-54,shine,1)}r(-16,-48,4,3,hair);r(12,-50,5,2,hair)}else{r(-14,-44,3,11,hair);r(12,-44,3,11,hair);r(-12,-50,2,12,shine)}
if(back){line(-9,-51,-4,-55,shine,2);r(-5,-55,9,1,shine);if(!girl)r(-14,-44,3,2,skin);return}
ellipse(0,-43,11,10,skin);r(-8,-37,17,3,skin);
for(let a of [-1,1]){let u=a*6;line(a*2,-54,a*11,-48,hair,3);if(girl)line(a*10,-49,a*11,-35,hair,2);else{r(u-5,-47,11,10,ink);r(u-3,-45,7,6,skin);r(-1,-44,3,2,ink)}
let blink=mod(t+(girl?1:0),5)<.19;r(u-1,-43,3,blink?1:4,ink);r(u-1,-38,4,1,'#eb7b76');r(u+1,-37,2,1,'#eb7b76')}
if(!girl){line(-5,-54,-9,-47,hair,3);line(2,-54,-1,-49,hair,2)}else{r(-13,-45,2,8,shine);line(-1,-55,-7,-51,shine,1)}
r(-1,-36,3,1,'#a75156')})})})}

function train(x,y,door=0){local(x,y,1,()=>{for(let k=0;k<5;k++){let a=-108*k;r(a-107,-37,107,36,ink);r(a-105,-35,104,29,'#838bb0');r(a-104,-33,101,23,'#eac4a6');r(a-105,-16,104,5,'#a64852');r(a-105,-8,104,3,'#48405e');r(a-95,-39,28,3,'#495070');for(let j=0;j<6;j++){let u=a-100+j*13;r(u,-31,12,13,ink);r(u+1,-30,10,11,'#ffce82');r(u+1,-30,10,2,cream);r(u+2,-27,2,6,'#fff4bc');if(j%2){ellipse(u+7,-24,2,3,'#694657');r(u+4,-22,6,3,'#694657')}}r(a-21,-32,15,27,ink);r(a-20,-31,13,25,'#ffda8f');for(let d of [-1,1]){let b=a-14+d*(4+6*door);r(b-3,-31,7,25,'#8584a1');r(b-2,-29,5,11,'#562f46');r(b-1,-28,3,9,'#ffdf9c')}for(let u of [-86,-23])ellipse(a+u,-2,5,4,ink)}r(-4,-30,3,12,'#19224b');r(-4,-14,5,4,cream);glow(0,-12,24,'#ffd57aba')})}
function platform(t){sky(t,188,25);town(0);r(0,91,250,29,'#191c39');r(0,94,250,2,'#b18b78');r(0,100,250,20,'#464063');for(let i=0;i<250;i+=10)r(i,101,8,2,'#ffcb7f');let x=-24+234*(1-(1-clamp(t/7))**2);train(x,91,ease(t-7));
for(let a of [17,229]){r(a,24,3,96,ink);r(a-8,22,20,5,ink);r(a-6,27,16,3,cream);glow(a,29,31,'#ffce6999')}for(let i=0;i<14;i++)r(i*21,111,13,1,'#736182');
let p=ease((t-7)/3);human(94+p*74,113-p*12,true,t,1,true,p>0);human(127+p*61,113-p*12,false,t,1,true,p>0);pup(65+p*80,114-p*10,false,t,1,true,p>0);pup(151+p*47,115-p*10,true,t,.74,true,p>0);flies(t,85)}
function bridge(t,morning=false){sky(t,63,26,morning);hills(0,69,'#262752',6);sea(t,63,88,morning);if(morning)birds(t+10);for(let i=0;i<275;i+=38){r(i,78,6,44,ink);line(i,81,i+19,96,ink,2);line(i+19,96,i+38,81,ink,2)}r(0,77,250,5,ink);r(0,76,250,1,'#b38481');local(morning?260-t*50:-10+t*51,75,.54,()=>train(0,0),morning);for(let x of [4,233,248])pine(x,120,54+x%27,'#10132c');flies(t,97)}
function windowView(t,ocean=false){sky(t,178-t*.85,31,ocean);if(ocean){sea(t,177-t*.85,61,true);birds(t)}else{town(t,68);forest(t,97)}
let a=mod(280-84*t,365);r(a,0,4,99,ink);r(a-9,21,22,3,ink);r(a-6,17,2,4,ink);r(a+7,17,2,4,ink);
for(let j of [40,48,185])for(let i=0;i<64;i++)r(j-i*.62,10+i,j===48?2:6,1,'#ffefcc17');
for(let a of [0,240])r(a,0,10,120,'#383458');for(let a of [7,239])r(a,0,4,120,ink);r(0,0,250,10,'#251e40');r(0,9,250,2,'#ce8977');r(0,89,250,31,'#3d3253');r(0,88,250,3,ink);r(0,91,250,2,'#eba77e');r(0,97,250,2,ink);r(0,103,250,18,'#852f44');r(0,104,250,2,'#ce6051')}
function carriage(t){windowView(t);let j=round(sin(t*5)*.62);for(let x of [5,213]){r(x,49,32,62,ink);r(x+2,51,28,59,'#86384e');r(x+4,52,25,12,'#e19b83');r(x+3,66,26,3,'#b75055')}
for(let x of [57,125,192]){r(x,0,2,16,'#dfb092');ellipse(x+1,18,5,5,'#ffe2b5');ellipse(x+1,18,3,3,'#27335e')}
human(72,141+j,true,t,2,false,false,ease((t-5)/3)*2);human(171,140+j,false,t,2,false,false,-ease((t-5)/3)*2);pup(96,115+j,false,t,1.58,false,false,false,t>7);pup(147,113+j,true,t,1.25);r(0,116,250,4,'#231833');let u=mod(t*87,360)-40;glow(u,31,57,'#ffd68c40')}
function dogs(t){windowView(t+12);r(0,105,250,15,'#a95560');for(let j=0;j<250;j+=7)r(j,109,4,1,'#e69975');pup(77,123,false,t,4,false,false,false,t<2);pup(169,119,true,t,3,false,false,true);let a=mod(268-41*t,334);glow(a,32,8,'#ffcf59b0');r(a,32+sin(t*4),2,2,cream);if(t>6)r(0,0,250,120,'rgba(7,7,27,'+ease((t-6)/2)+')')}
function reveal(t){windowView(t,true);let d=250*(1-ease((t-.6)/2.7));r(0,0,d,120,'#090b23');if(d>0)r(d,0,3,120,'#100f22');human(32,146,true,t,1.8,true);human(218,146,false,t,1.85,true);pup(83,110,false,t,1.65,true);pup(167,108,true,t,1.2,true);if(t>2&&t<5)glow(170,46,117,'rgba(255,214,153,'+sin((t-2)*Math.PI/3)*.44+')')}
function coast(t){sky(t,180,25,true);sea(t,180,63,true);birds(t);r(0,98,250,22,'#b87e83');for(let x=0;x<250;x++){let b=97+3*sin(x*.053+t)+2*sin(t*2);r(x,b,1,120-b,'#d2958a');r(x,b-1,1,2,cream)}for(let j=0;j<70;j++)r(rand(j)*250,104+rand(j+51)*16,2,1,'#84587470');
for(let j=0;j<t*2;j++)for(let h of [0,1])r(45+j*6,110+h*5+2*sin(j),3,1,'#805368');let a=t*8;human(14+a,109,true,t,1,true,true);human(47+a,113,false,t+.42,1,true,true);pup(69+t*11,105+4*sin(t*1.5),false,t,1,true,true);pup(85+t*12,111+3*cos(t*2),true,t,.75,true,true,true)}
function finale(t){sky(t,128,26,true);sea(t,128,60,true);birds(t);for(let i=0;i<250;i++){let b=95+sin(i*.06)*3+cos(i*.19)*2;r(i,b,1,120-b,'#2c2549');r(i,b,1,2,'#835564')}
for(let j=0;j<86;j++){let x=rand(j)*250;if(x<65||x>183)line(x,111,x+sin(t*2+j)*4,111-rand(j+90)*26,'#191934',2)}
human(108,121,true,t,1,true,false,2*ease((t-3)/3));human(139,120,false,t,1,true,false,-ease((t-3)/3));pup(80,105,false,t,1,true);pup(166,105,true,t,.78,true);r(0,106,250,14,'#17182e');flies(t,88);
if(t>6&&t<7.5){let x=204-(t-6)*82,y=6+(t-6)*24;for(let i=0;i<29;i++){c.globalAlpha=1-i/29;r(x+i,y-i*.29,2,1,cream)}c.globalAlpha=1;glow(x,y,5,'#fff6d3') }}

// Ambience only. Filtered noise for rails and surf, chirps in the grass.
let audio,master,levels=[],sources=[];
function unlock(){try{if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)();if(audio.state!=='running')audio.resume().catch(()=>{})}catch{}}

export function arm(){unlock()}
function sound(){if(!audio||master)return;try{
master=audio.createGain();master.gain.value=0;master.connect(audio.destination);
const buffer=audio.createBuffer(1,audio.sampleRate*6,audio.sampleRate),data=buffer.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
for(let [type,hz,q] of [['lowpass',170,.6],['bandpass',460,1.6],['bandpass',930,.72],['lowpass',360,.7],['bandpass',3700,26],['bandpass',4480,32]]){
const src=audio.createBufferSource(),filter=audio.createBiquadFilter(),g=audio.createGain();g.gain.value=0;src.buffer=buffer;src.loop=true;filter.type=type;filter.frequency.value=hz;filter.Q.value=q;src.connect(filter);filter.connect(g);g.connect(master);src.start(0,Math.random()*5);sources.push(src);levels.push(g.gain)}
}catch{silence()}}
function silence(){if(!master)return;let bus=master;bus.gain.setTargetAtTime(0,audio.currentTime,.04);for(let src of sources)src.stop(audio.currentTime+.24);setTimeout(()=>bus.disconnect(),400);sources=[];levels=[];master=null}
function mix(t){if(!master)return;let rail=(.18+.82*ease(t/5))*(1-ease((t-55)/10))*(1-.7*ease((t-6)/3)+.7*ease((t-10)/4)),surf=ease((t-44)/16),grass=1-ease((t-6)/7)+.48*ease((t-65)/10),wave=.5+.38*sin(t*1.35)+.12*sin(t*2.1),beat=mod(t,.69),tap=Math.exp(-beat*18)+.73*Math.exp(-mod(t-.135,.69)*21);
let chirp=(x,p)=>Math.max(0,sin(x*6.28/p))**6*Number(mod(x,2.7)<1.3);
let values=[.49*rail,.29*rail*tap,.16*surf*wave+.022*rail,.26*surf*(1-wave*.58),.078*grass*chirp(t,.158),.05*grass*chirp(t+1.5,.193)];
levels.forEach((g,i)=>g.setTargetAtTime(values[i],audio.currentTime,.022));master.gain.setTargetAtTime(paused||document.hidden?0:ease(t/2)*(1-ease((t-86)/4)),audio.currentTime,.055)}
export function begin(){time=0;frame=-1;last=performance.now();active=true;paused=false;sound()}
export function stop(){active=false;silence();frame=-1;paused=false}
export function pause(value){if(!value)unlock();paused=value;last=performance.now();mix(time)}
document.addEventListener('visibilitychange',()=>{last=performance.now();if(active)mix(time)});window.addEventListener('pagehide',()=>{if(master)master.gain.value=0});
export function tick(){if(!active)return false;let now=performance.now();if(!paused&&!document.hidden)time+=Math.max(0,(now-last)/1000);last=now;mix(time);return time>=90}
export function dim(){return active?.84*ease(time/2.55)*(1-ease((time-87)/3)):0}
export function project(ctx){if(!active)return false;let key=Math.floor(time*12);if(key!==frame){frame=key;let t=key/12;r(0,0,250,120,'#08091d');
if(t<12)platform(Math.max(0,t-2));else if(t<21)bridge(t-12);else if(t<35)carriage(t-21);else if(t<43)dogs(t-35);else if(t<55)reveal(t-43);else if(t<64)bridge(t-55,true);else if(t<76)coast(t-64);else finale(t-76);
let fade=Math.max(1-ease((t-1.55)/1.7),ease((t-85)/2.5));for(let cut of [12,21,35,55,64,76])fade=Math.max(fade,1-ease(Math.abs(t-cut)/.48));if(fade>0){c.globalAlpha=fade;r(0,0,250,120,'#08091d');c.globalAlpha=1}}
ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(plate,0,0,500,240);ctx.restore();return true}
