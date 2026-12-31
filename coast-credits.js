// The last train to the sea — 500 × 240, 20 fps, 115 seconds including titles
const plate=document.createElement('canvas');plate.width=500;plate.height=240;
const art=document.createElement('canvas');art.width=500;art.height=240;const stage=plate.getContext('2d');let c=art.getContext('2d');const ink='#12132d',cream='#fff1cb',sin=Math.sin,cos=Math.cos,round=Math.round;
c.scale(2,2);stage.scale(2,2);
const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>clamp(x)**2*(3-2*clamp(x)),rand=n=>{let f=sin(n*33.43+3)*15747;return f-Math.floor(f)},mod=(x,y)=>(x%y+y)%y;
const END=115;
let time=0,frame=-1,active=false,paused=false,last=0;
function r(x,y,w,h,col){c.fillStyle=col;c.fillRect(round(x),round(y),round(w),round(h))}
function ellipse(x,y,w,h,col){for(let j=-h;j<=h;j++){let k=round(w*Math.sqrt(1-j*j/(h*h)));r(x-k,y+j,k*2+1,1,col)}}
function line(x,y,u,v,col,b=1){let n=Math.max(Math.abs(u-x),Math.abs(v-y),1);for(let i=0;i<=n;i++)r(x+(u-x)*i/n,y+(v-y)*i/n,b,b,col)}
function local(x,y,k,fn,flip=false){c.save();c.translate(round(x),round(y));c.scale(flip?-k:k,k);fn();c.restore()}
function glow(x,y,z,col){let g=c.createRadialGradient(x,y,1,x,y,z);g.addColorStop(0,col);g.addColorStop(1,'transparent');r(x-z,y-z,z*2,z*2,g)}
function sky(t,x=174,y=28,dawn=false){let g=c.createLinearGradient(0,0,0,dawn?66:84);[dawn?'#264262':'#071326',dawn?'#b78191':'#164465',dawn?'#ffb589':'#706183',dawn?'#ffe3ae':'#df8165'].forEach((a,i)=>g.addColorStop([0,.49,.83,1][i],a));r(0,0,250,120,g);
for(let i=0;i<132;i++){let a=rand(i)*250,b=rand(i+900)*67;c.globalAlpha=(.54+.4*sin(t*2+i))*(dawn?.5:1);r(a,b,1,1,cream);if(!(i%23)){r(a-1,b,3,1,cream);r(a,b-1,1,3,cream)}}c.globalAlpha=1;
for(let i=0;i<13;i++){let a=mod(i*79-t*(1+i%3),335)-51,b=19+rand(540+i)*55;for(let j=0;j<5;j++)r(a+j*4,b+rand(i*7+j)*4,6+rand(i+j)*21,1+j%2,dawn?'#ffd1b44f':'#b3a0da36')}
}
function hills(offset,y,col,amp){for(let x=0;x<250;x++){let a=x+offset,h=y+amp*(sin(a*.051)+.45*sin(a*.13)+.19*sin(a*.37));r(x,h,1,120-h,col)}}
function town(t,y=75){hills(t*3,y-11,'#353869',6);hills(t*8,y-4,'#20254d',5);for(let i=0;i<42;i++){let x=mod(i*13-t*19,546)-16,b=y+rand(i)*12-4;r(x,b,12,19,'#161c40');for(let j=0;j<4;j++)r(x+j,b-j,12-2*j,1,'#121835');for(let j=0;j<3;j++)if(rand(i*4+j)>.46)r(x+2+j*3,b+2,2,2,j%2?'#ffa76b':'#ffe8a2')}}
function pine(x,y,h,col){r(x-1,y-h,2,h,col);for(let j=0;j<h*.85;j++){let k=round(j*.23*(1-(j%7)*.055));r(x-k,y-h+j,k*2+1,1,col)}}
function forest(t,y=95){for(let i=0;i<32;i++){let x=mod(i*14-38*t,448)-12;pine(x,y,15+rand(i)*33,'#111632')}r(0,y,250,120-y,'#111632')}
function flies(t,y){for(let i=0;i<20;i++){let x=rand(i+80)*250+4*sin(t+i),b=y+rand(i+20)*22+3*cos(t*1.4+i);c.globalAlpha=.5+.49*sin(i+t*2);glow(x,b,5,'#ffdd6566');r(x,b,1,1,'#ffffad')}c.globalAlpha=1}
function sea(t,x=163,y=66,dawn=false){let water=c.createLinearGradient(0,y,0,120);water.addColorStop(0,dawn?'#c77f85':'#295872');water.addColorStop(.38,dawn?'#478794':'#133b57');water.addColorStop(1,dawn?'#183958':'#0a1831');r(0,y,250,120-y,water);r(0,y,250,1,'#ffdaa9');for(let j=0;j<32;j++){let b=y+j;r(0,b,250,1,'rgba(241,151,163,'+(.24*(1-j/32))+')')}
for(let i=0;i<330;i++){let a=rand(i*6)*250+3*sin(t*1.8+i),b=y+rand(i*3+90)*(120-y);r(a,b,1+rand(i)*8,1,i%4?'#111e534d':'#b5d9ff6e')}
for(let i=0;i<3;i++){let p=mod(t*.22+i/3,1);for(let j=0;j<250;j+=2){let b=y+7+p*35+2*sin(j*.1+t)+sin(j*.29+t*1.2);r(j,b,2,1+p*2,'#90c4db66');if(rand(j+i)>.27)r(j,b,2,1,'#f3efedb0')}}if(dawn)horizon(t,y)}
function birds(t){for(let j=0;j<4;j++){let x=mod(t*8+17*j,345)-23,y=36+6*sin(j*8)+3*cos(t+j);for(let a of [-1,1])line(x,y,x+a*3,y-round(2*sin(t*4+j)),ink)}}

// Sprites are anchored at the feet. Independent ears, eyes, limbs and tails.
function pup(x,y,small,t,size=1,back=false,run=false,flip=false,sleep=false){
// Half-pixel sprites keep the tufts and markings legible in the window close-up.
local(x,y,size/2,()=>{
const edge='#100f25',fur=small?'#28263d':'#fff0ce',shade=small?'#1b1930':'#e5b98e',tan=small?'#da935e':'#f2cea0',light=small?'#55516b':'#fffae5',blush=small?'#b56868':'#eea48b';
const stride=sin(t*(small?14:11)),rise=run?-round(Math.abs(stride)*4):0,wag=sin(t*(small?6.7:4.8))*(sleep?.15:1),blink=mod(t+(small?.85:0),small?3.45:4.55)<.17;
function tail(){const tx=small?17+4*wag:12+3*wag,ty=-18+rise+round(wag*2);let path=small?[[5,-10+rise],[14,-12+rise],[tx+5,ty],[tx+6,ty-7],[tx+3,ty-11],[tx-2,ty-9]]:[[4,-9+rise],[12,-9+rise],[tx+6,ty+5],[tx+6,ty],[tx+3,ty-4],[tx-3,ty-4],[tx-5,ty],[tx-2,ty+2]];
for(let [radius,col] of [[small?4:6,edge],[small?2:4,shade],[small?1:3,fur]])for(let i=1;i<path.length;i++){let [a,b]=path[i-1],[u,v]=path[i];line(a-radius,b-radius,u-radius,v-radius,col,2*radius+1)}
if(!small){
 // Inner curl and the feathered tip of the Jindo tail.
 ellipse(tx+1,ty,5,4,'#c28f76');ellipse(tx+1,ty+1,4,3,'#966e65');
 r(tx-6,ty-2,5,5,fur);r(tx-5,ty+1,6,3,fur);r(tx-4,ty+4,5,1,shade);
 r(tx-4,ty,4,1,light);r(tx+4,ty+3,3,2,shade);r(tx+6,ty-2,1,5,light);
 }else{line(tx+6,ty-8,tx+7,ty-3,'#8a7994',2);line(tx+6,ty-2,tx+2,ty+3,'#665777',2);r(tx+1,ty-12,4,2,'#a28c96')}
 r(tx+3,ty-4,3,2,light);r(tx+4,ty-2,2,3,light);if(small)r(tx-3,ty-11,5,3,'#cea179')}
if(!back)tail();
for(let j of [-1,1]){let xx=j*7+round(run?j*stride*4:0),yy=run?-round(Math.max(0,j*cos(t*(small?14:11)))*5):0;line(j*6-3,-12+rise,xx-3,yy-6,edge,7);ellipse(xx,yy-4,4,3,edge);ellipse(xx,yy-4,3,2,small?'#ffcd8f':fur);r(xx-1,yy-4,1,2,shade);r(xx+1,yy-4,1,2,shade)}
local(0,rise,1,()=>{
ellipse(0,-14,small?12:14,11,edge);ellipse(0,-14,small?10:12,9,shade);ellipse(-1,-15,small?9:11,8,fur);
for(let j of [-1,1]){r(j*9-1,-15,3,3,light);r(j*7-1,-11,2,2,shade);r(j*6,-8,2,1,tan)}
if(!back){ellipse(0,-14,6,8,small?'#efb781':light);r(-3,-14,7,5,cream);r(-2,-10,5,2,cream)}
});
local(round(sin(t*1.5+(small?1:0))*1.3),rise+(sleep?round(8*(1-ease((t-1.5)/.5))):round(sin(t*2)*1.1)),1,()=>{
for(let j of [-1,1]){let flick=sin(t*3.3+j*1.7+(small?1:0))>.9?2:0;let tip=(small?23:16)+flick;for(let a=0;a<21;a++){let mid=round(j*(tip-a*(small?.46:.22))),w=round(a*(small?.48:.45)),z=-52+a+flick;r(mid-w-1,z,2*w+3,1,edge);if(a>=2)r(mid-w+1,z,2*w-1,1,fur);if(a>=5){let d=round((a-5)*.34);r(mid-d,z,d*2+1,1,back?(small?'#423952':'#f4d5ab'):blush);if(a>9)r(mid-d+1,z,2,1,back?shade:small?'#773f58':'#c67572')}}}
ellipse(0,-29,20,16,edge);ellipse(0,-29,18,14,shade);ellipse(-1,-31,17,12,fur);
for(let j of [-1,1]){let a=j*17;r(a-2,-28,5,5,edge);r(a-2,-30,5,5,fur);r(a-1,-25,3,1,shade);r(j*13-2,-37,3,2,light);r(j*11-2,-39,3,1,light);r(j*8-1,-19,3,2,shade)}
if(small&&back){for(let j of [-1,1]){line(j*22,-49,j*20,-37,'#857596',2);line(j*19,-36,j*17,-32,light,2);r(j*12,-39,4,2,'#6b6582');r(j*15,-25,3,2,'#a57969')}r(-7,-42,15,1,'#9785a5')}
r(-6,-42,7,1,light);r(-9,-41,4,1,light);
if(back){for(let j of [-1,1]){r(j*12-2,-24,5,2,shade);r(j*9-1,-22,4,2,shade);r(j*6-1,-20,3,2,shade);r(j*15-1,-30,2,3,light)}r(-3,-18,7,2,small?'#60546b':'#fff5d9');return}
for(let j of [-1,1]){let a=j*10;ellipse(a,-36,3,2,tan);r(a-1,-37,3,1,small?'#ffcf8d':light);if(sleep||blink){r(a-4,-29,9,2,edge);r(a-3,-28,6,2,edge)}else{let w=small?5:4;ellipse(a,-29,w,w+1,edge);r(a-2,-27,5,2,'#4b3142');r(a-2,-32,3,3,'#fff9da');r(a+2,-29,1,1,'#efa986')}
r(a-3,-23,6,2,blush);r(a-2,-21,3,1,blush)}
for(let j of [-1,1]){ellipse(j*3,-21,5,5,small?'#e8a365':light);r(j*5,-21,1,1,'#b17763');r(j*4,-19,1,1,'#b17763')}
r(-4,-25,9,3,edge);r(-3,-22,7,2,edge);r(-2,-24,3,1,'#817286');r(0,-20,1,3,edge);r(-3,-18,7,1,edge);
if(!sleep&&sin(t*2+(small?.6:0))>.08){r(-3,-17,7,4,edge);r(-2,-17,5,5,'#e77983');r(-1,-12,3,1,'#fa9c9b');r(0,-17,1,3,'#b95568')}
});if(back)tail()
},flip)}
// Back view only; scale to the standing rig, hips at 52% of height.
function human(x,y,girl,t,k=1,back=true,walk=false,lean=0){local(x,y,k,()=>{
const shirt=girl?'#9a9f55':'#fff0db',shadow=girl?'#656738':'#c1bfd3',skin='#e9a17a',hair=girl?'#201b32':'#121734',shine=girl?'#493952':'#35477c';let stride=walk?sin(t*6):0;
// Keep the head size and foot contact fixed as the legs and torso lengthen.
const extra=girl?0:(k>=1.9?4:7),leg=girl?0:(k>=1.9?2:4);
for(let j of [-1,1]){let step=j*stride,lift=walk?Math.max(0,j*cos(t*6)):0,ankle=j*4+step*2,heel=-4-5*lift;
let knee=j*4+step*1.8;line(j*3-3,-32-leg,knee-3,-19-leg/2,ink,6);line(knee-3,-19-leg/2,ankle-3,heel-3,ink,6);line(j*3-2,-31-leg,knee-2,-19-leg/2,girl?'#3f4667':'#303758',4);line(knee-2,-19-leg/2,ankle-2,heel-3,'#303653',4);r(ankle-3,heel,6,4,ink);r(ankle-2,heel+2,5,1,cream)}
local(0,-extra-Math.abs(stride)+.53*sin(t*1.8),1,()=>{
for(let j of [-1,1]){let v=j*(8+Math.abs(stride));line(j*7-2,-44,v-2,-31+stride*j*3,ink,5);line(j*7-1,-43,v-1,-31+stride*j*3,skin,3);if(!girl&&j<0)r(v-2,-32+stride*j*3,5,2,ink);r(j*7-3,-48,7,9,ink);r(j*7-2,-48,5,8,shadow);r(j*7-2,-48,5,6,shirt)}
r(-7,-49,15,20+extra-leg,ink);r(-6,-49,13,18+extra-leg,shadow);r(-5,-50,10,17+extra-leg,shirt);r(-6,-33+extra-leg,13,2,shirt);r(-2,-52,5,3,skin);r(-3,-49,7,1,shadow);
if(girl){for(let j of [-1,1])line(j*5,-49,j*3,-37,ink,2);r(-6,-43,13,14,ink);r(-5,-42,11,11,'#383353');r(-4,-38,9,1,'#b58664');r(-3,-35,7,3,'#242442')}
local(lean,0,1,()=>{ellipse(0,-57,5,6,hair);r(-5,-58,11,6,hair);
if(girl){r(-6,-58,13,10,hair);r(-5,-49,11,2,hair);line(-5,-57,-5,-51,shine);r(2,-58,2,7,'#342844');r(-7,-50,2,2,hair)}else{for(let j=-5;j<6;j+=3){line(j,-59,j+2,-63+rand(j)*2,hair,2);line(j,-58,j+2,-60,shine)}r(-6,-55,1,2,skin);r(6,-55,1,2,skin);r(-6,-56,2,1,ink);r(5,-56,2,1,ink);line(-5,-57,-7,-55,hair);line(4,-53,6,-51,hair)}line(-4,-59,-1,-62,shine);r(-1,-62,3,1,shine)})})})}
function train(x,y,door=0){local(x,y,1,()=>{for(let k=0;k<5;k++){let a=-108*k;r(a-107,-37,107,36,ink);r(a-105,-35,104,29,'#838bb0');r(a-104,-33,101,23,'#eac4a6');r(a-105,-16,104,5,'#a64852');r(a-105,-8,104,3,'#48405e');r(a-95,-39,28,3,'#495070');for(let j=0;j<6;j++){let u=a-100+j*13;r(u,-31,12,13,ink);r(u+1,-30,10,11,'#ffce82');r(u+1,-30,10,2,cream);r(u+2,-27,2,6,'#fff4bc');if(j%2){ellipse(u+7,-24,2,3,'#694657');r(u+4,-22,6,3,'#694657')}}r(a-21,-32,15,27,ink);r(a-20,-31,13,25,'#ffda8f');for(let d of [-1,1]){let b=a-14+d*(4+6*door);r(b-3,-31,7,25,'#8584a1');r(b-2,-29,5,11,'#562f46');r(b-1,-28,3,9,'#ffdf9c')}for(let u of [-86,-23])ellipse(a+u,-2,5,4,ink)}r(-4,-30,3,12,'#19224b');r(-4,-14,5,4,cream);glow(0,-12,24,'#ffd57aba')})}
function platform(t){sky(t,188,25);layer(-5,()=>town(0));layer(0,()=>{r(0,91,250,29,'#191c39');r(0,94,250,2,'#b18b78');r(0,100,250,20,'#464063');for(let i=0;i<250;i+=10)r(i,101,8,2,'#ffcb7f');let x=-24+234*(1-(1-clamp(t/7))**2);train(x,91,ease(t-7));
for(let a of [17,229]){r(a,24,3,96,ink);r(a-8,22,20,5,ink);r(a-6,27,16,3,cream);glow(a,29,31,'#ffce6999')}for(let i=0;i<14;i++)r(i*21,111,13,1,'#736182');
});let p=ease((t-7)/4);layer(6-6*p,()=>{for(let x of [94+p*74,127+p*61,65+p*80,151+p*47])ellipse(x,113-p*11,10,2,'#17183188');human(94+p*74,113-p*12,true,t,1,true,p>0);human(127+p*61,113-p*12,false,t,1,true,p>0);pup(65+p*80,114-p*10,false,t,1,true,p>0);pup(151+p*47,115-p*10,true,t,.74,true,p>0)});layer(22,()=>flies(t,85))}
function windowView(t,ocean=false){layer(-3,()=>{sky(t,178-t*.85,31,ocean);if(ocean){sea(t,177-t*.85,61,true);birds(t)}else{town(t,68);forest(t,97)}
let a=mod(280-84*t,365);r(a,0,4,99,ink);r(a-9,21,22,3,ink);r(a-6,17,2,4,ink);r(a+7,17,2,4,ink);
});layer(0,()=>{for(let j of [40,48,185])for(let i=0;i<64;i++)r(j-i*.62,10+i,j===48?2:6,1,'#ffefcc17');
for(let a of [0,240])r(a,0,10,120,'#383458');for(let a of [7,239])r(a,0,4,120,ink);r(0,0,250,10,'#251e40');r(0,9,250,2,'#ce8977');r(0,89,250,31,'#3d3253');r(0,88,250,3,ink);r(0,91,250,2,'#eba77e');r(0,97,250,2,ink);r(0,103,250,18,'#852f44');r(0,104,250,2,'#ce6051')})}
// Low tracking shot looking up past the rails.
function wheels(t){layer(0,()=>{sky(t);town(t*1.7,49);r(0,65,250,55,'#0d132c');let shift=mod(t*70,132);
for(let i=-1;i<3;i++){let x=shift+132*i;r(x,0,130,51,'#4a4162');r(x,0,130,29,'#bc795e');r(x,4,130,7,'#7e3248');r(x,24,130,3,'#fac578');r(x+10,44,110,16,ink);
for(let u of [x+25,x+104]){ellipse(u,60,21,21,ink);ellipse(u,60,18,18,'#68617b');ellipse(u,60,16,16,'#28283e');for(let j=0;j<7;j++){let a=t*3.6+j*6.283/7;line(u,60,u+14*cos(a),60+14*sin(a),'#46425b',2)}ellipse(u,60,7,7,ink);ellipse(u,60,4,4,'#918398')}
r(x+20,55,90,8,'#16162c');r(x+20,55,90,2,'#57506b')}
r(0,81,250,3,'#dea079');r(0,84,250,6,'#38344c');for(let j=0;j<30;j++){let x=mod(j*16+t*13,480)-20;line(x,91,x-7,120,'#282441',5)}for(let i=0;i<56;i++){let x=mod(i*39+t*24,300)-10;line(x,120,x-5,114-rand(i)*21,'#101027',2)}});layer(20,()=>flies(t,96))}
// Looking down the central aisle towards the end window.
function aisle(t){windowView(t+1);layer(0,()=>{for(let j of [-1,1]){local(125,0,1,()=>{for(let x=0;x<126;x++){let w=Math.max(0,round(28-x*.23));r(x,0,1,w,'#292039');r(x,w,1,2,'#c07b5b');if(x>63)r(x,w+2,1,96-w,'#41364e');if(x>65)r(x,32,1,48,'#211d38')}
for(let i=0;i<3;i++){let x=58+i*28;line(x,21-i*7,x,38-i*5,'#c39480',2);ellipse(x,40-i*5,4,4,'#ffd1a1');ellipse(x,40-i*5,2,2,ink)}line(10,20,104,1,'#ffdaa4',3);
for(let i=0;i<2;i++){let x=44+32*i;r(x,66-i*10,55,56,ink);r(x+3,68-i*10,51,52,'#83354b');r(x+4,68-i*10,49,9,'#d48473')}
},j<0)}
});layer(7,()=>{let bounce=sin(t*4)*.6;human(66,158+bounce,true,t,2,true);human(184,159+bounce,false,t,2,true);pup(105,102+bounce,false,t,1.5,true);pup(144,103+bounce,true,t,1.15,true);r(0,104,250,16,'#29172b');r(0,106,250,14,'#853c51');r(0,107,250,1,'#e79070');});layer(16,()=>{for(let i of [0,203]){r(i,50,47,70,ink);r(i+2,52,43,68,'#552942');r(i+2,52,43,11,'#965361')}})}
function dogs(t){windowView(t+13);layer(4,()=>{r(0,105,250,15,'#a95560');for(let j=0;j<250;j+=7)r(j,109,4,1,'#e69975');pup(77,118,false,t,3.5,false,false,false,t<2);pup(169,116,true,t,2.9,false,false,true);});layer(16,()=>{let a=mod(268-41*t,334);glow(a,32,8,'#ffcf59b0');r(a,32+sin(t*4),2,2,cream)})}
function reveal(t){windowView(t,true);layer(0,()=>{let d=250*(1-ease((t-.45)/3.2));r(0,0,d,90,'#090b23');if(d>0)r(d,0,3,90,'#19152e');});layer(7,()=>{human(25,202,true,t,2.8,true);human(222,208,false,t,2.85,true);pup(77,110,false,t,1.5,true);pup(178,108,true,t,1.14,true);r(0,109,250,11,'#3c203b')})}
// High oblique shot. The track, surf and train share a diagonal vanishing line.
function headland(t){layer(0,()=>{let bay=c.createLinearGradient(32,-21,64,96);bay.addColorStop(0,'#b57d85');bay.addColorStop(.38,'#347488');bay.addColorStop(1,'#163c5b');r(0,0,250,120,bay);for(let i=0;i<460;i++)r(rand(i)*250+sin(t+i)*2,rand(i+990)*120,rand(31+i)*7,1,i%3?'#7ea5b952':'#233e6766');
for(let x=0;x<250;x++){let y=112-.32*x+sin(.05*x)*4;for(let i=0;i<3;i++){let q=mod(i*8+t*3,24),b=y-25+q+2*sin(x*.13+t);r(x,b,1,2,'#a7dcdb66');if(rand(x+i)>.26)r(x,b,1,1,'#fbe3cd')}r(x,y,1,122-y,'#c98383');r(x,y,1,1,'#ffe1cb');r(x,y+8,1,121-y,'#533853');r(x,y+12,1,122-y,'#222140')}
c.save();c.transform(1,-.32,0,1,0,129);r(0,-4,250,12,'#645167');for(let x=0;x<250;x+=4)r(x,-4,2,11,'#1e1e3b');r(0,-2,250,1,'#c89884');r(0,4,250,1,'#c89884');
for(let j=0;j<5;j++){let x=-14+t*39-j*37;r(x-35,-6,36,14,ink);r(x-34,-5,34,8,'#dac0ad');r(x-34,3,34,3,'#ac4b58');r(x-30,-4,9,5,'#998699');for(let n=0;n<7;n++)r(x-32+n*4,3,3,2,'#ffe29f');if(!j)r(x-2,-4,2,7,'#ffdf85')}c.restore();
});layer(10,()=>{for(let i=0;i<48;i++){let x=rand(i+47)*250;pine(x,154-x*.32+rand(i)*20,12+rand(i)*14,'#14142b')}for(let j=0;j<3;j++){let x=210-15*t+j*16,y=32+5*sin(t+j);for(let a of [-1,1])line(x,y,x+a*5,y-2*sin(t*3+j),cream,1)}})}
function coast(t){layer(-3,()=>{sky(t,180,25,true);sea(t,180,63,true);birds(t);r(0,98,250,22,'#b87e83');for(let x=0;x<250;x++){let b=97+3*sin(x*.053+t)+2*sin(t*2);r(x,b,1,120-b,'#d2958a');r(x,b-1,1,2,cream)}for(let j=0;j<70;j++)r(rand(j)*250,104+rand(j+51)*16,2,1,'#84587470');
});let a=ease(t/10);layer(3-6*a,()=>{for(let j=0;j<a*12;j++)for(let h of [0,1])r(58+h*30+5*j,118-j*2+2*(j%2),2,1,'#805368');human(58+a*56,119-a*23,true,t,1.22-a*.47,true,true);human(88+a*51,120-a*23,false,t+.42,1.22-a*.47,true,true);pup(117+a*47,111-a*18+sin(t*2),false,t,1-a*.25,true,true);pup(40+a*49,114-a*17+cos(t*3),true,t,.74-a*.21,true,true,true)})}
function finale(t){layer(-4,()=>{sky(t,128,26,true);sea(t,128,60,true);birds(t);for(let i=0;i<250;i++){let b=95+sin(i*.06)*3+cos(i*.19)*2;r(i,b,1,120-b,'#2c2549');r(i,b,1,2,'#835564')}
});layer(4,()=>{for(let j=0;j<86;j++){let x=rand(j)*250;if(x<65||x>183)line(x,111,x+sin(t*2+j)*4,111-rand(j+90)*26,'#191934',2)}
human(115,134,true,t,1.2,true,false,2*ease((t-3)/3));human(139,133,false,t,1.2,true,false,-ease((t-3)/3));pup(90,105,false,t,1,true);pup(161,105,true,t,.78,true);r(0,106,250,14,'#17182e');});layer(17,()=>flies(t,88));
if(t>6&&t<7.5){let x=204-(t-6)*82,y=6+(t-6)*24;for(let i=0;i<29;i++){c.globalAlpha=1-i/29;r(x+i,y-i*.29,2,1,cream)}c.globalAlpha=1;glow(x,y,5,'#fff6d3') }}

// Ambience only. Filtered noise for rails and surf, chirps in the grass.
let audio,master,levels=[],sources=[];
let primed=false;
function unlock(){
 try{if(navigator.audioSession&&navigator.audioSession.type!=='playback')navigator.audioSession.type='playback'}catch{}
 try{
  if(!audio||audio.state==='closed'){audio=new (window.AudioContext||window.webkitAudioContext)();primed=false}
  if(audio.state!=='running')audio.resume().catch(()=>{});
  if(!primed||audio.state!=='running'){
   const pulse=audio.createBufferSource();pulse.buffer=audio.createBuffer(1,1,audio.sampleRate);pulse.connect(audio.destination);pulse.onended=()=>pulse.disconnect();pulse.start(0);primed=true;
  }
 }catch{}
 return audio
}
export function arm(){return unlock()}
// A touch can finish after the initial pointer event. Retry only a requested session.
function recover(){if(audio&&!document.hidden&&audio.state!=='running')unlock()}
for(const event of ['touchend','pointerup','click','keydown','pageshow'])window.addEventListener(event,recover,{capture:true,passive:true});
// Render the same six noise bands once for native media playback on WebKit.
let track=null,rendering=false,useTrack=false,requesting=false,waitingSeat=false;
const bands=[['lowpass',170,.6],['bandpass',460,1.6],['bandpass',930,.72],['lowpass',360,.7],['bandpass',3700,26],['bandpass',4480,32]];
function sceneLevels(t){let rail=(.18+.82*ease(t/5))*(1-ease((t-55)/10))*(1-.7*ease((t-6)/3)+.7*ease((t-10)/4)),surf=ease((t-44)/16),grass=1-ease((t-6)/7)+.48*ease((t-65)/10),wave=.5+.38*sin(t*1.35)+.12*sin(t*2.1),beat=mod(t,.69),tap=Math.exp(-beat*18)+.73*Math.exp(-mod(t-.135,.69)*21);
let chirp=(x,p)=>Math.max(0,sin(x*6.28/p))**6*Number(mod(x,2.7)<1.3);
let values=[.49*rail,.29*rail*tap,.16*surf*wave+.022*rail,.26*surf*(1-wave*.58),.078*grass*chirp(t,.158),.05*grass*chirp(t+1.5,.193)];
return values}
function envelope(t){return ease(t/2)*(1-(.56*ease((t-85)/6)+.44*ease((t-108)/6)))}
function waveFile(data,rate){
 const bytes=new ArrayBuffer(44+data.length*2),v=new DataView(bytes),tag=(a,s)=>{for(let i=0;i<s.length;i++)v.setUint8(a+i,s.charCodeAt(i))};
 tag(0,'RIFF');v.setUint32(4,bytes.byteLength-8,true);tag(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);tag(36,'data');v.setUint32(40,data.length*2,true);
 for(let i=0;i<data.length;i++)v.setInt16(44+i*2,Math.round(Math.max(-1,Math.min(1,data[i]))*32767),true);
 return new Blob([bytes],{type:'audio/wav'})
}
async function prepareMedia(){
 if(rendering||track||!(/AppleWebKit/.test(navigator.userAgent)&&(!/Chrome|Chromium|Edg/.test(navigator.userAgent)||/iPhone|iPad|iPod/.test(navigator.userAgent))))return;
 rendering=true;
 try{
 const rate=22050,Offline=window.OfflineAudioContext||window.webkitOfflineAudioContext,ctx=new Offline(1,rate*END,rate),noise=ctx.createBuffer(1,rate*6,rate),samples=noise.getChannelData(0);
 for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
 const gains=bands.map(([type,f,q])=>{const s=ctx.createBufferSource(),b=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=noise;s.loop=true;b.type=type;b.frequency.value=f;b.Q.value=q;s.connect(b);b.connect(g);g.connect(ctx.destination);s.start(0,Math.random()*5);return g.gain});
 for(let k=0;k<=END*40;k++){let t=k/40,values=sceneLevels(t);for(let j=0;j<6;j++)gains[j].linearRampToValueAtTime(values[j]*envelope(t)*1.18,t)}
 const result=await ctx.startRendering(),media=new Audio();media.setAttribute('playsinline','');media.preload='auto';media.src=URL.createObjectURL(waveFile(result.getChannelData(0),rate));media.load();track=media;
 }catch{ /* Real-time Web Audio remains available. */ }finally{rendering=false}
}
export function prepareCinema(){unlock();prepareMedia()}
function playNative(){
 if(!track||requesting||document.hidden)return;
 requesting=true;const el=track;
 try{el.currentTime=useTrack?time:0;el.play().then(()=>{if(!useTrack||!active||paused||document.hidden){el.pause();el.currentTime=0}else if(Math.abs(el.currentTime-time)>.35)el.currentTime=time}).catch(()=>{if(useTrack&&active&&!paused&&!document.hidden){useTrack=false;sound();mix(time)}}).finally(()=>{requesting=false})}catch{requesting=false;useTrack=false;if(active)sound()}
}
export function armSeat(){prepareCinema();waitingSeat=true;if(!active){if(track)track.muted=false;playNative()}setTimeout(()=>{if(!active)waitingSeat=false},5000)}
export function nativePlaying(){return useTrack&&track&&!track.paused}
function resumeSeat(){if(waitingSeat&&!active&&track&&track.paused)playNative()}
window.addEventListener('touchend',resumeSeat,{capture:true,passive:true});
window.addEventListener('click',resumeSeat,{capture:true,passive:true});
function sound(){if(!audio||master)return;try{
master=audio.createGain();master.gain.value=0;master.connect(audio.destination);
const buffer=audio.createBuffer(1,audio.sampleRate*6,audio.sampleRate),data=buffer.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
for(let [type,hz,q] of bands){
const src=audio.createBufferSource(),filter=audio.createBiquadFilter(),g=audio.createGain();g.gain.value=0;src.buffer=buffer;src.loop=true;filter.type=type;filter.frequency.value=hz;filter.Q.value=q;src.connect(filter);filter.connect(g);g.connect(master);src.start(0,Math.random()*5);sources.push(src);levels.push(g.gain)}
}catch{silence()}}
function silence(){if(!master)return;let bus=master;bus.gain.setTargetAtTime(0,audio.currentTime,.04);for(let src of sources)src.stop(audio.currentTime+.24);setTimeout(()=>bus.disconnect(),400);sources=[];levels=[];master=null}
function mix(t){if(!master)return;const values=sceneLevels(t);levels.forEach((g,i)=>g.setTargetAtTime(values[i],audio.currentTime,.022));master.gain.setTargetAtTime(paused||document.hidden||settle>0?0:1.55*envelope(t),audio.currentTime,.055)}
// Hold the saved frame during the move into the seat.
const bookmark='daljam.train.lastFrame.v1';
let saved=0,stored=0,settle=0;
try{const n=Number(localStorage.getItem(bookmark));if(n>0&&n<END)saved=stored=n}catch{}
function remember(finished=false){
 if(!active)return;
 saved=stored=finished?0:Math.min(time,END-.001);
 try{if(saved)localStorage.setItem(bookmark,String(saved));else localStorage.removeItem(bookmark)}catch{}
}
export function begin(){time=saved;settle=time>0?1.3:0;frame=-1;last=performance.now();active=true;waitingSeat=false;paused=false;unlock();useTrack=!!track&&!track.error;if(useTrack){track.muted=!!settle;playNative()}else sound()}
export function stop(){remember(time>=END);active=false;waitingSeat=false;if(track)track.pause();useTrack=false;silence();frame=-1;paused=false}
export function pause(value){if(!value)unlock();paused=value;remember();last=performance.now();if(useTrack){if(value)track.pause();else playNative()}mix(time)}
document.addEventListener('visibilitychange',()=>{last=performance.now();if(!active)return;remember();if(useTrack){if(document.hidden)track.pause();else if(!paused)playNative()}else if(!paused&&!document.hidden)recover();mix(time)});
window.addEventListener('pagehide',()=>{remember();if(track)track.pause();if(master)master.gain.value=0});
window.addEventListener('pageshow',()=>{last=performance.now();if(active&&!paused&&!document.hidden){if(useTrack)playNative();else recover()}});
export function tick(){if(!active)return false;let now=performance.now();if(!paused&&!document.hidden){let delta=Math.max(0,(now-last)/1000);if(settle>0){const wait=Math.min(delta,settle);settle-=wait;delta-=wait;if(!settle&&useTrack){try{track.currentTime=time}catch{}track.muted=false;if(track.paused)playNative()}}time+=delta;if(time-stored>=1)remember(time>=END);if(!settle&&useTrack&&!requesting&&time>0.5&&time<END-.3){if(track.paused||track.error||(time>2&&track.currentTime===0)){useTrack=false;track.pause();sound()}else if(track.readyState>=2&&Math.abs(track.currentTime-time)>.55)track.currentTime=time}}last=now;mix(time);return time>=END}
export function dim(){return active?.84*ease((1.3-settle)/1.3)*ease(time/2.55)*(1-ease((time-(END-3))/3)):0}
// Two independent exposures. The incoming camera is already moving during the dissolve.
const buffer=document.createElement('canvas');buffer.width=500;buffer.height=240;const prev=buffer.getContext('2d');
// Three.js perspective stage. Project onto the pixel grid without a second WebGL context.
import {P as PerspectiveCamera,e as Vector3,cM as Scene,cx as Group} from './three-core-D9rxyiXL.js';
const world=new Scene(),lens=new PerspectiveCamera(42,250/120,.1,1400),cars=new Group(),point=new Vector3();
world.add(cars,lens);
function aim(x,y,z,tx,ty,tz,fov){
 lens.fov=fov;lens.position.set(x,y,z);lens.lookAt(tx,ty,tz);lens.updateProjectionMatrix();world.updateMatrixWorld(true);
}
function project3(x,y,z,parent){
 point.set(x,y,z);if(parent)point.applyMatrix4(parent.matrixWorld);
 point.project(lens);return [125+125*point.x,60-60*point.y,point.z]
}
function face(col,...pts){
 if(pts.some(p=>p[2]>1||p[2]<-1))return;
 c.fillStyle=col;c.beginPath();for(const p of pts)c.lineTo(p[0],p[1]);c.closePath();c.fill()
}
function beam(a,b,w,col){if(a[2]>1||b[2]>1)return;c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
const steel='#131c32',rust='#ab4850',gold='#ffce82';
function railway(t,first,drift=0){
 const p=project3;
 // Sleepers, rails and piers at fixed world intervals.
 if(first)for(let j=70;j>=0;j--){
  const z=-3-j*1.6+mod(t*11,1.6);
  const a=(x,y,d=0)=>p(x,y,z+d);
  face('#29293d',a(-2.1,0),a(-2.1,0,-1.65),a(2.1,0,-1.65),a(2.1,0));
  beam(a(-1.42,.04),a(1.42,.04),Math.max(.4,11/-z),'#754952');
  for(let k of [-1,1]){
   beam(a(k,.12),a(k,.12,-1.7),Math.max(.6,8/-z),'#ffc490');
   beam(a(k*2,.09),a(k*2,.09,-1.7),Math.max(.4,9/-z),steel);
  }
 }
 if(!first){
  for(let i=-96-drift;i<48;i+=6){
   const a=(x,y,d=0)=>p(x,y,i+d);
   face(steel,a(-1.5,-.4),a(-1.5,-6),a(-1.5,-6,1),a(-1.5,-.4,1));
   for(let s of [0,6])beam(a(-1.5,-.48,s),a(-1.5,-2.2,3),1.4,steel);
   face(steel,a(-2,0),a(-2,-.65),a(-2,-.65,6.05),a(-2,0,6.05));
   face('#675366',a(-2,0),a(2,0),a(2,0,6.05),a(-2,0,6.05));
   for(let k=0;k<6;k++)beam(a(-1.33,.02,k),a(1.33,.02,k),.66,'#2a233e');
   for(let x of [-.88,.88])beam(a(x,.08),a(x,.08,6.05),.86,'#edb280');
   beam(a(-2,0),a(-2,0,6.1),.7,'#ffc983');
  }
 }
}
function motor(t,u,dawn){
 cars.position.z=dawn?0:-13+u*34;
 if(dawn)aim(-5-u*12,3+u*10,13-6*u,0,1,-6-u*9,38+5*u);
 else aim(-19-11*u,2.5+6*u,16+6*u,0,1,cars.position.z-6-u*8,32+6*u);
 sky(t,0,0,dawn);
 const horizon=round(project3(0,0,-10000)[1]);
 if(!dawn)hills(8*u,horizon+1,'#24375a',5);
 sea(t,0,Math.max(0,horizon+5),dawn);
 railway(t,false,dawn?mod(t*8,6):0);
 for(let j=5;j>=0;j--){
  const p=(x,y,z)=>project3(x,y,z-10*j,cars);
  const side=(y,h,a,b,col,x=-1.52)=>face(col,p(x,y,a),p(x,y+h,a),p(x,y+h,b),p(x,y,b));
  const front=(x,y,w,h,col)=>face(col,p(x,y,0),p(x+w,y,0),p(x+w,y+h,0),p(x,y+h,0));
  const roof=(x,y,w,a,b,col)=>face(col,p(x,y,a),p(x+w,y,a),p(x+w,y,b),p(x,y,b));
  side(0,.7,-9.5,-.1,steel);side(.42,2.76,-9.85,0,'#e0b69c');side(.42,.38,-9.85,0,'#66546a');side(.91,.39,-9.85,0,rust);
  side(2.94,.29,-9.85,0,'#463e55');
  for(let k=0;k<7;k++){
   const z=-9.55+k*1.34;
   side(1.49,1.23,z,z+1.13,steel);side(1.58,1.01,z+.08,z+1.05,gold);
   side(2.32,.25,z+.08,z+1.05,cream);
   if(k%3)side(1.58,.4,z+.4,z+.82,'#785058');
  }
  roof(-1.52,3.23,3.04,-9.85,0,'#8d8595');roof(-1.3,3.24,2.6,-9.72,-.16,'#d9bfaf');
  for(let z of [-8,-3]){roof(-.95,3.36,1.9,z,z+1.6,'#948c99');for(let k=0;k<4;k++)beam(p(-.78,3.4,z+.28*k),p(.78,3.4,z+.28*k),.55,steel)}
  if(!j){
   front(-1.52,.2,3.04,3,'#f1cfad');front(-1.52,.18,3.04,.52,steel);front(-1.52,.95,3.04,.43,rust);
   front(-1.4,1.52,2.8,1.54,steel);front(-.41,2.75,.82,.18,gold);
   for(let k of [-1,1]){
    front(k<0?-1.29:.07,1.72,1.22,.89,'#40506a');front(k<0?-1.29:.07,2.31,1.22,.28,'#807389');
    let [x,y]=p(k*1.1,1.14,0);glow(x,y,14,'#ffac45cb');r(x-1,y-1,3,2,cream)
   }
  }
 }
 if(!dawn){for(let i=0;i<8;i++)pine(11+i*4-53*u,125,28+rand(i)*42,'#071826');flies(t,91)}
 else{birds(t+12);for(let i=0;i<4;i++){let x=mod(340+i*100-t*74,400)-45;pine(x,144,33+13*rand(i),'#182338')}}
}
function forward(t,u){
 aim(.23*sin(t),2.18+.05*sin(5*t),0,0,1.1+u,-22,55-10*u);
 sky(t);town(t*.07,62);r(0,63,250,57,'#101c30');
 for(let j=32;j>0;j--){
  const z=-4-j*3+mod(t*11,3);
  for(const k of [-1,1]){
   const [x,y]=project3(k*4.8,0,z);
   if(x>-26&&x<276)pine(x,y,round(9+530/-z),'#081527')
  }
 }
 railway(t,true);
 for(let j=8;j>=0;j--){
  const z=-14-j*12+mod(11*t,12),p=(x,y)=>project3(x,y,z),w=14/-z;
  for(const k of [-1,1]){
   const a=p(k*3.2,0),b=p(k*3.2,6.2);beam(a,b,w,steel);beam(p(k*3.2,4.5),p(k*2,5.8),w*.7,steel);
   const [x,y]=p(k*3,3.8);glow(x,y,Math.max(2,8*w),'#ff914ba8');r(x-w/2,y-w,w+1,w*2,cream)
  }
  beam(p(-3.2,5.8),p(3.2,5.8),w,steel)
 }
 for(let k of [-1,1])beam(project3(k*.45,5.35,-120),project3(k*.45,5.35,-2),.6,steel);
 r(0,112,250,8,ink);r(0,111,250,1,'#945966')
}
// The sprites play at independent distances. Use the same camera as the train.
function layer(z,paint){
 let [x,y]=project3(0,0,z),k=project3(1,0,z)[0]-x;
 c.save();c.translate(x,y);c.scale(k,k);c.translate(-125,-60);paint();c.restore()
}
function lensMove(x,y,d,paint){
 aim(x,y,d,x,y,0,2*Math.atan(60/160)*180/Math.PI);paint()
}
function horizon(t,y){
 for(let i=0;i<78;i++){
 const off=rand(i+777),x=163+sin(i*97+1.8*t)*(6+49*off),b=y+off*38;
 r(x,b,1+rand(i)*6,1,'rgba(255,225,159,'+(.18+.33*sin(t*2+i)**2)+')')
 }
 glow(162,y-1,65,'#ff995358')
}
function shore(t,u){
 sky(t,0,0,true);sea(t,0,42,true);birds(10+t);
 for(let i=0;i<250;i++){
  let y=85+sin(i*.06+t)*4+sin(2*t)*7;
  r(i,y,1,120-y,'#bb7c76');r(i,y,1,11,'#ffbc89');r(i,y,1,3,cream);
 }
 for(let i=0;i<66;i++)r(rand(i)*250,95+rand(i*10)*25,2,1,'#6a455d83');
 for(let j=0;j<2;j++){
  let a=t*5+j*1.6,b=112-12*u+j*5;
  ellipse(75+100*j,b,32,4,'#5534497a');
  for(let k of [-1,1]){
   let x=60+100*j+29*(k+1)/2,h=b-9*Math.max(0,sin(a+k*1.57));
   let knee=x+k*3+3*sin(a),leg=j?'#282d48':'#394565';
   line(knee-10,-15,x-10,h-16,ink,20);line(knee-8,-15,x-8,h-19,leg,16);
   r(x-9,h-18,18,3,'#514959');r(x-7,h-15,14,5,'#d7bea7');r(x-11,h-10,22,10,ink);r(x-8,h-9,16,5,'#353049');r(x-10,h-3,21,2,cream)
  }
 }
 layer(7,()=>{pup(115+18*u,109-15*u,false,t,2.1-.48*u,true,true);pup(216-5*u,111-15*u,true,t,1.55-.31*u,true,true)})
}
function light(t,i,u){
 c.save();c.globalCompositeOperation='screen';
 if(i===0){glow(24,24,66,'#ffb85e52');glow(218,33,63,'#ff90452e')}
 if(i===4||i===5){let x=mod(327-81*t,395)-33;glow(x,54,71,'#ff853953');for(let n=0;n<3;n++)line(x+n*11,0,x+n*11-47,120,'#ffb56c12',n===1?2:6)}
 if(i>=6&&i!==8){glow(163,51,95,'rgba(255,157,88,'+(i===6?.21*ease((t-1.5)/2):.16)+')')}
 c.restore();
 const g=c.createRadialGradient(125,59,44,125,59,150);g.addColorStop(0,'#02081700');g.addColorStop(.72,'#030e2129');g.addColorStop(1,'#03081f95');r(0,0,250,120,g)
}
const shots=[0,11,15,21,26,35,43,51,57.5,64,68,75,90];
function view(i,t){
 const u=ease(t/(shots[i+1]-shots[i]));
 c.save();c.imageSmoothingEnabled=false;r(0,0,250,120,'#101a30');
 switch(i){
 case 0:lensMove(-4+31*u,-3-8*u,151-25*u,()=>platform(Math.max(0,t-1)));break;
 case 1:lensMove(12-21*u,-9+8*u,132+16*u,()=>wheels(t));break;
 case 2:motor(t,u,false);break;
 case 3:forward(t,u);break;
 case 4:lensMove(-7+11*u,1-7*u,148-26*u,()=>aisle(t));break;
 case 5:lensMove(-16+33*u,-7+2*u,129+10*sin(Math.PI*u),()=>dogs(t));break;
 case 6:lensMove(0,13*u,151-50*u,()=>reveal(t));break;
 case 7:motor(t,u,true);break;
 case 8:lensMove(17-20*u,-6+5*u,132+21*u,()=>headland(t*1.34));break;
 case 9:lensMove(0,0,160,()=>shore(t,u));break;
 case 10:lensMove(-23+23*u,-9+6*u,127+24*u,()=>coast(t*1.37));break;
 case 11:lensMove(-4+4*u,-17+15*u,101+52*u,()=>finale(t));break
 }
 light(t,i,u);c.restore();stage.imageSmoothingEnabled=false;stage.drawImage(art,0,0,250,120)
}
// A slow roll over the same sea. Two paw prints follow the signature.
const dedication=[["현진이!!",0,29],["이건 내가 틈틈히 업데이트 해둘게",48,23],["현진이에게 좀 재미있는 곳이",150,24],["되길 바라며!!",192,24],["항상 고맙고 보고싶은",290,23],["내 마음이 닿았으면 좋겠다~~",332,23],["엄청 마니 사랑행~ ㅋㅋ",386,24],["현진이가 너무너무 소중한",513,23],["우정이가 만들었음!!",559,26]];
// A constant-speed credit roll, easing to a stop on the signature.
function credits(ctx,t){
 const a=t-88,opacity=ease(a/1.2)*(1-ease((a-24.7)/2));
 ctx.save();ctx.fillStyle='#08091d';ctx.fillRect(0,0,500,240);ctx.globalAlpha=opacity;
 const bg=ctx.createLinearGradient(0,0,0,240);bg.addColorStop(0,'#030309');bg.addColorStop(.74,'#070914');bg.addColorStop(1,'#0e1021');ctx.fillStyle=bg;ctx.fillRect(0,0,500,240);
 for(let i=0;i<30;i++){const x=round(rand(i+345)*52),y=round(rand(66+i)*240);ctx.fillStyle='#9caddb';ctx.globalAlpha=opacity*(.24+.14*sin(i+a*.7));ctx.fillRect(i%2?x:500-x,y,2,2)}
 const tail=clamp((a-22)/1.6),top=262-30*Math.min(22,a)-48*(tail-tail*tail/2);
 ctx.textAlign='center';ctx.textBaseline='middle';
 for(const [text,row,size] of dedication){
   const y=top+row;if(y<0||y>240)continue;
   ctx.globalAlpha=opacity*ease(y/35)*ease((240-y)/35);
   ctx.font='600 '+size+'px "AppleMyungjo", "Noto Serif CJK KR", "Nanum Myeongjo", "Apple SD Gothic Neo", "Malgun Gothic", serif';
   ctx.fillStyle=row===559||row===0?'#ffdda9':'#fff6e7';ctx.fillText(text,250,round(y),444)
 }
 const y=round(top+609);ctx.globalAlpha=opacity*ease((240-y)/36);
 function paw(x,h,size,col){ctx.save();ctx.translate(x,h);ctx.scale(size,size);ctx.fillStyle=col;for(let [u,v,w,b] of [[-9,-8,4,5],[-4,-12,4,6],[2,-12,4,6],[7,-8,4,5],[-4,-4,8,3],[-7,-1,14,6],[-6,5,5,2],[1,5,5,2]])ctx.fillRect(u,v,w,b);ctx.restore()}
 paw(235,y,1.2,cream);paw(265,y-5,.9,'#dd996f');ctx.restore()
}
function render(t){let i=0;while(i<shots.length-2&&t>=shots[i+1])i++;let start=shots[i],d=[1,3,5,8,10].includes(i)?.68:i===6?1.32:1.08,age=t-start;
if(i&&age<d){view(i-1,t-shots[i-1]);prev.drawImage(plate,0,0);view(i,age);
const u=ease(age/d);
if(i===5||i===1||i===6||i===3){
// A nearby window pillar, or the tunnel mouth, hides the cut as it passes.
const w=i===6?165:14,edge=round(250+w-u*(250+2*w));
stage.save();stage.beginPath();stage.rect(0,0,Math.max(0,edge),120);stage.clip();stage.drawImage(buffer,0,0,250,120);stage.restore();
stage.fillStyle=i===6?'#090b23':'#211b34';stage.fillRect(edge-w,0,w*2,120);stage.fillStyle='#443450';stage.fillRect(edge-w,0,3,120);stage.fillStyle='#15132a';stage.fillRect(edge+w-4,0,4,120)
}else{stage.globalAlpha=1-u;stage.drawImage(buffer,0,0,250,120);stage.globalAlpha=1}}else view(i,age);
const fade=Math.max(1-ease((t-1.4)/1.75),ease((t-85.5)/2.25));if(fade>0){stage.globalAlpha=fade;stage.fillStyle='#08091d';stage.fillRect(0,0,250,120);stage.globalAlpha=1}}
export function project(ctx){if(!active)return false;if(time>=88){credits(ctx,time);return true}let key=Math.floor(time*20);if(key!==frame){frame=key;render(key/20)}
ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(plate,0,0,500,240);ctx.restore();return true}

