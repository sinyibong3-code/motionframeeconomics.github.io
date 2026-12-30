// Reusable documentary and explanatory templates. No external rendering services.
const extraTemplates={
 kinetic:{name:'Kinetic typography',icon:'Aa',title:'The power of pricing',subtitle:'A strategy in three beats',source:'',rows:[['Lower prices','Attract customers'],['Higher volume','Spread fixed costs'],['Scale','Build an advantage']]},
 parallax:{name:'Photo parallax',icon:'▣',title:'A closer look',subtitle:'A different perspective',source:'',photo:'',foregroundPhoto:'',rows:[['A changing city','Upload a photo to make it your own'],['The story behind it','Optional second caption']]},
 headline:{name:'Headline reveal',icon:'▤',title:'The story behind the headlines',subtitle:'A fictional news sequence',source:'Illustrative headlines · not actual news',rows:[['BUSINESS NEWS','Retailer announces a new pricing strategy'],['MARKET UPDATE','Shoppers respond to a changing market']]},
 icons:{name:'Animated icons & objects',icon:'◇',title:'How a business grows',subtitle:'Three essential building blocks',source:'',iconPhotos:[],rows:[['✦','Find customers'],['◉','Deliver value'],['↗','Grow revenue']]},
 population:{name:'Population visualization',icon:'⠿',title:'Who makes up the market?',subtitle:'Share by customer segment',source:'Illustrative data · one symbol ≈ 1% of total',rows:[['Returning',65],['New',35]]},
 cost:{name:'Cost breakdown',icon:'◕',title:'Where every ringgit goes',subtitle:'Example unit economics',prefix:'RM',source:'Illustrative unit costs',rows:[['Materials',40],['Labour',25],['Distribution',15],['Overhead',20]]},
 map:{name:'Animated map',icon:'◎',title:'A global supply chain',subtitle:'Example shipping route',source:'Schematic world map · route is illustrative',rows:[['Shanghai','31.23,121.47'],['Singapore','1.35,103.82'],['Rotterdam','51.92,4.48']]},
 ranking:{name:'Company ranking',icon:'≡',title:'Who leads the market?',subtitle:'Revenue comparison',prefix:'RM',suffix:'m',source:'Illustrative company data',rows:[['Company A',135],['Company B',92],['Company C',71],['Company D',48]]}
};
const textTypes=['flow','timeline','kinetic','parallax','headline','icons','map'];
const isTextType=k=>textTypes.includes(k);
const mediaCache=new Map();
function imageFor(src){if(!src)return null;if(!mediaCache.has(src)){let im=new Image();mediaCache.set(src,im);im.onload=()=>{if(!exporting&&[state.photo,state.foregroundPhoto,...(state.iconPhotos||[])].includes(src))paint(progress)};im.src=src}const im=mediaCache.get(src);return im.complete&&im.naturalWidth?im:null}
function imageCover(img,x,y,w,h,zoom=1,dx=0,dy=0){let scale=Math.max(w/img.naturalWidth,h/img.naturalHeight)*zoom;const iw=img.naturalWidth*scale,ih=img.naturalHeight*scale;ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.drawImage(img,x+(w-iw)/2+dx,y+(h-ih)/2+dy,iw,ih);ctx.restore()}
function roundedClip(x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.clip()}
function reveal(p,start,end){return clamp(counterProgress(clamp((p-start)/(end-start)),state.easing))}
function sectionFade(p,i,n){const q=clamp(p)*n-i;return clamp(Math.min(q*5,1,(i===n-1?1:(1-q)*6)))}
const mixColors=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(lerp(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),t)).toString(16).padStart(2,'0')).join('');
function seriesColor(i){return i===0?state.accent:i===1?state.secondary:mixColors(state.accent,state.secondary,.25+.15*((i-2)%4))}
function positiveValues(rows){return rows.map(r=>Math.max(0,Number(r[1])||0))}
function distribute(values,total){if(total<=0)return values.map(()=>0);const raw=values.map(v=>100*v/total),out=raw.map(Math.floor),left=100-out.reduce((a,b)=>a+b,0),order=raw.map((v,i)=>({i,r:v-out[i]})).sort((a,b)=>b.r-a.r);for(let i=0;i<left;i++)out[order[i%order.length].i]++;return out}
function person(x,y,r,col){dot(x,y-r*.48,r*.22,col);rect(x-r*.32,y-r*.18,r*.64,r*.58,col,r*.18);rect(x-r*.23,y+r*.3,r*.18,r*.48,col,r*.08);rect(x+r*.05,y+r*.3,r*.18,r*.48,col,r*.08)}
// Deliberately simplified continental coastlines; no national boundaries or external tile service.
const coastlines=[
[[-168,70],[-140,71],[-123,60],[-130,54],[-125,49],[-123,39],[-117,32],[-106,25],[-97,20],[-87,21],[-84,10],[-77,8],[-81,25],[-80,31],[-75,40],[-66,46],[-60,53],[-64,60],[-82,67],[-100,73],[-125,72],[-145,60],[-168,60]],
[[-73,59],[-51,60],[-23,70],[-18,81],[-43,83],[-60,77]],
[[-80,9],[-76,0],[-81,-7],[-72,-18],[-70,-32],[-73,-43],[-66,-55],[-56,-53],[-48,-33],[-39,-19],[-35,-7],[-49,2],[-60,9],[-72,12]],
[[-10,36],[-9,43],[-5,48],[-9,55],[2,59],[12,72],[32,70],[42,61],[60,58],[68,66],[88,72],[115,73],[145,70],[179,62],[169,50],[145,45],[130,42],[122,30],[109,19],[104,7],[100,1],[93,10],[82,8],[78,19],[70,23],[58,26],[48,30],[39,35],[30,41],[25,38],[15,40],[6,43],[0,40]],
[[-17,31],[-6,36],[13,36],[29,31],[35,23],[44,12],[51,11],[43,-12],[35,-24],[28,-35],[17,-33],[10,-17],[5,-1],[-7,4],[-16,14]],
[[34,30],[47,30],[58,22],[50,13],[42,12]],[[95,5],[104,1],[116,-7],[126,-9],[139,-5],[145,-9],[136,-3],[125,5],[115,8],[108,4]],[[112,-12],[125,-14],[135,-12],[152,-23],[153,-35],[137,-40],[118,-34],[113,-25]],[[47,-13],[51,-16],[48,-25],[44,-24]],[[130,31],[142,42],[145,45],[141,35],[135,33]],[[166,-35],[178,-39],[172,-47],[166,-44]]];
function renderExtra(k,{W,H,P,left,right,cw,y0,y1,h,p,t,v,rows,n}){
  if(k==='kinetic'){
    const idx=Math.min(n-1,Math.floor(p*n)),q=clamp(p*n-idx),opacity=sectionFade(p,idx,n),a=reveal(q,0,.35);
    ctx.save();ctx.globalAlpha=p===1?1:opacity;let y=y0+h*.36+(1-a)*70;
    const phrase=rows[idx][0],detail=rows[idx][1];const size=P?108:120;
    const lines=wrap(phrase,W/2,y,size,cw-25,size*1.08,state.accent,800,'center',3);
    wrap(detail,W/2,y+lines+40,P?42:46,cw-45,54,state.foreground,600,'center',2);
    ctx.restore();const bw=(cw-(n-1)*12)/n;for(let i=0;i<n;i++)rect(left+i*(bw+12),y1-35,bw,10,i<=idx?state.accent:state.secondary+'44',5);
  }else if(k==='parallax'){
    const x=left,y=y0,w=cw,hh=h*.87;ctx.save();roundedClip(x,y,w,hh,24);const im=imageFor(state.photo),fg=imageFor(state.foregroundPhoto);
    const a=clamp(counterProgress(p,state.easing));if(im){imageCover(im,x,y,w,hh,1.10+.15*a,(a-.5)*w*.075,(.5-a)*hh*.025)}else{
      const sky=ctx.createLinearGradient(x,y,x,y+hh);sky.addColorStop(0,state.secondary+'90');sky.addColorStop(1,state.background);ctx.fillStyle=sky;ctx.fillRect(x,y,w,hh);dot(x+w*.78,y+hh*.2,hh*.13,state.accent+'44');for(let i=0;i<9;i++){const bx=x+i*w/8-w*.09+(a-.5)*35,by=y+hh*(.32+((i*3)%5)*.07);rect(bx,by,w*.09,hh+ y-by,state.secondary+'85',4);for(let j=0;j<5;j++)rect(bx+w*.018,by+20+j*34,w*.025,10,state.accent+'65',1)}rect(x,y+hh*.85,w,hh*.15,state.background);text('Upload your own photo',x+w/2,y+hh*.48,35,state.foreground,600,'center',w*.8)}
    if(fg){const fw=w*.76,fh=hh*.75,scale=Math.min(fw/fg.naturalWidth,fh/fg.naturalHeight);ctx.drawImage(fg,x+w/2-fg.naturalWidth*scale/2+(a-.5)*w*.14,y+hh-fg.naturalHeight*scale-18,fg.naturalWidth*scale,fg.naturalHeight*scale)}
    const shade=ctx.createLinearGradient(x,y+hh*.4,x,y+hh);shade.addColorStop(0,'#00000000');shade.addColorStop(1,'#000000c9');ctx.fillStyle=shade;ctx.fillRect(x,y,w,hh);ctx.restore();
    const idx=Math.min(n-1,Math.floor(p*n)),q=clamp(p*n-idx);ctx.save();ctx.globalAlpha=p===1?1:sectionFade(p,idx,n);wrap(rows[idx][0],x+28,y+hh*.74,48,w-56,53,'#ffffff',700,'left',2);wrap(rows[idx][1],x+28,y+hh*.89,28,w-56,33,'#e2e5e7',500,'left',2);ctx.restore();
  }else if(k==='headline'){
    const vertical=P||n>3;const gap=22,bw=vertical?cw:(cw-gap*(n-1))/n,bh=vertical?Math.min(200,(h-gap*(n-1))/n):Math.min(380,h*.72);const startY=y0+(h-(vertical?bh*n+gap*(n-1):bh))/2;
    rows.forEach((r,i)=>{let a=reveal(p,i*.65/n,i*.65/n+.3),x=left+(vertical?0:i*(bw+gap)),y=startY+(vertical?i*(bh+gap):0)+(1-a)*50;ctx.save();ctx.globalAlpha=a;rect(x,y,bw,bh,'#efece2',8);rect(x+20,y+20,bw-40,4,'#242424',2);text(r[0].toUpperCase(),x+26,y+46,24,'#8f4936',800,'left',bw-52);wrap(r[1],x+26,y+90,vertical?43:42,bw-52,47,'#252629',800,'left',vertical?2:5);ctx.restore()})
  }else if(k==='icons'){
    const cols=P?2:Math.min(n,3),nr=Math.ceil(n/cols),gap=20,bw=(cw-gap*(cols-1))/cols,bh=Math.min(290,(h-gap*(nr-1))/nr),startY=y0+(h-(bh*nr+gap*(nr-1)))/2;
    rows.forEach((r,i)=>{const a=reveal(p,i*.6/n,i*.6/n+.35),row=Math.floor(i/cols),num=Math.min(cols,n-row*cols),x=left+(cw-(num*bw+(num-1)*gap))/2+(i%cols)*(bw+gap),y=startY+row*(bh+gap);ctx.save();ctx.globalAlpha=a;rect(x,y+(1-a)*30,bw,bh,state.secondary+'28',20);ctx.save();ctx.translate(x+bw/2,y+bh*.4);ctx.scale(.65+.35*a,.65+.35*a);const im=imageFor(state.iconPhotos?.[i]);if(im){const scale=Math.min(bw*.60/im.naturalWidth,bh*.52/im.naturalHeight);ctx.drawImage(im,-im.naturalWidth*scale/2,-im.naturalHeight*scale/2,im.naturalWidth*scale,im.naturalHeight*scale)}else text(r[0],0,0,Math.min(112,bh*.48),state.accent,700,'center',bw-25);ctx.restore();wrap(r[1],x+bw/2,y+bh*.73,33,bw-30,37,state.foreground,600,'center',2);ctx.restore()})
  }else if(k==='population'){
    const vals=positiveValues(rows),total=vals.reduce((a,b)=>a+b,0),counts=distribute(vals,total),pool=counts.flatMap((c,i)=>Array(c).fill(i)),cols=P?10:20,rr=Math.ceil(100/cols),gw=P?cw*.85:cw*.65,spacing=Math.min(gw/cols,(P?Math.max(250,h-n*65-100):h*.65)/rr),x0=left+(P?(cw-spacing*cols)/2:0),yy=y0+(P?15:h*.13),r=spacing*.39;
    for(let i=0;i<100;i++){const a=reveal(p,i*.68/100,i*.68/100+.14),col=i<pool.length?seriesColor(pool[i]):state.secondary;person(x0+(i%cols+.5)*spacing,yy+(Math.floor(i/cols)+.65)*spacing,r, i<pool.length&&a>0?mixColors(state.background,col,a):state.secondary+'30')}
    const lx=P?left:left+cw*.70,ly=P?Math.min(y1-rows.length*55,yy+rr*spacing+30):y0+66,lw=P?cw:cw*.29;
    rows.forEach((r,i)=>{const y=ly+i*(P?Math.min(65,(y1-ly+20)/n):Math.min(72,(h-70)/n));dot(lx+12,y,11,seriesColor(i));text(r[0],lx+35,y,30,state.foreground,600,'left',lw*.60);text(total?(vals[i]/total*100).toFixed(1)+'%':'—',lx+lw,y,34,seriesColor(i),700,'right',lw*.36)})
  }else if(k==='cost'){
    const vals=positiveValues(rows),total=vals.reduce((a,b)=>a+b,0),midX=P?W/2:left+cw*.28,rad=Math.min(P?cw*.31:cw*.19,h*(P?.29:.40)),midY=y0+(P?rad+16:h*.5),th=rad*.28;
    ctx.lineWidth=th;ctx.strokeStyle=state.secondary+'30';ctx.beginPath();ctx.arc(midX,midY,rad,0,Math.PI*2);ctx.stroke();let angle=-Math.PI/2,rem=clamp(counterProgress(p,state.easing));vals.forEach((val,i)=>{const part=total?val/total:0,draw=Math.min(part,rem);if(draw>0){ctx.strokeStyle=seriesColor(i);ctx.beginPath();ctx.arc(midX,midY,rad,angle,angle+draw*Math.PI*2);ctx.stroke()}angle+=part*Math.PI*2;rem=Math.max(0,rem-part)});
    text('TOTAL',midX,midY-34,29,state.secondary,700,'center',rad*1.5);text(fmt(total),midX,midY+25,Math.min(69,rad*.45),state.foreground,700,'center',rad*1.58);
    const lx=P?left:left+cw*.56,ly=P?midY+rad+th/2+44:y0+Math.max(8,(h-n*65)/2),lw=P?cw:cw*.44,step=P?Math.min(63,(y1-ly+18)/n):70;
    rows.forEach((r,i)=>{let y=ly+i*step;dot(lx+11,y,10,seriesColor(i));text(r[0],lx+37,y,30,state.foreground,600,'left',lw*.49);text(fmt(vals[i]),lx+lw*.73,y,31,state.foreground,700,'right',lw*.24);text(total?(vals[i]/total*100).toFixed(1)+'%':'—',lx+lw,y,26,state.secondary,600,'right',lw*.24)})
  }else if(k==='map'){
    const mx=left,my=y0+(h-Math.min(h*.82,cw*.53))/2,mw=cw,mh=Math.min(h*.82,cw*.53);
    const project=(lon,lat)=>[mx+(lon+180)/360*mw,my+(85-lat)/145*mh];
    ctx.save();roundedClip(mx,my,mw,mh,16);rect(mx,my,mw,mh,state.secondary+'18');for(let lon=-150;lon<=150;lon+=30){const a=project(lon,85),b=project(lon,-60);stroke(...a,...b,state.secondary,1,.25)}for(let lat=-45;lat<=75;lat+=30){const a=project(-180,lat),b=project(180,lat);stroke(...a,...b,state.secondary,1,.25)}
    coastlines.forEach(poly=>{ctx.beginPath();poly.forEach(([lon,lat],i)=>{const [x,y]=project(lon,lat);i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.closePath();ctx.fillStyle=state.secondary+'77';ctx.fill();ctx.strokeStyle=state.secondary;ctx.lineWidth=1.4;ctx.stroke()});ctx.restore();
    const points=rows.map((r,i)=>{const fields=String(r[1]).split(',');const parts=fields.map(Number);if(fields.some(s=>!s.trim())||parts.length!==2||!parts.every(Number.isFinite)||parts[0]<-60||parts[0]>85||Math.abs(parts[1])>180)return null;return {name:r[0],xy:project(parts[1],parts[0]),i}}).filter(Boolean);
    const drawn=clamp(counterProgress(p,state.easing))*Math.max(1,points.length-1);
    for(let i=1;i<points.length;i++){const a=points[i-1].xy,b=points[i].xy,z=clamp(drawn-i+1);if(z>0){const cx=(a[0]+b[0])/2,cy=Math.min(a[1],b[1])-Math.min(90,Math.abs(b[0]-a[0])*.22);ctx.beginPath();ctx.moveTo(...a);for(let j=1;j<=Math.ceil(z*60);j++){const q=Math.min(z,j/60),u=1-q;ctx.lineTo(u*u*a[0]+2*u*q*cx+q*q*b[0],u*u*a[1]+2*u*q*cy+q*q*b[1])}ctx.strokeStyle=state.accent;ctx.lineWidth=5;ctx.stroke()}}
    points.forEach((pt,i)=>{if(i===0||drawn>=i-.03){const [x,y]=pt.xy;dot(x,y,12,state.accent);dot(x,y,5,state.background);const nameX=x>mx+mw*.78?x-14:x+14;const align=x>mx+mw*.78?'right':'left';ctx.save();ctx.shadowColor=state.background;ctx.shadowBlur=8;text(pt.name,nameX,y+(i%2?31:-25),25,state.foreground,700,align,mw*.30);ctx.restore()}});
    if(!points.length)text('Enter valid latitude, longitude coordinates',W/2,y1-25,28,state.secondary,600,'center',cw)
  }else if(k==='ranking'){
    const sorted=[...rows].sort((a,b)=>Number(b[1])-Number(a[1])),max=Math.max(1,...sorted.map(r=>Math.abs(Number(r[1])))),step=Math.min(P?125:110,h/n),start=y0+(h-step*n)/2;
    sorted.forEach((r,i)=>{const a=reveal(p,i*.55/n,i*.55/n+.35),y=start+(i+.5)*step;ctx.save();ctx.globalAlpha=a;let labelW=cw*.29;rect(left,y-step*.37,cw,step*.74,state.secondary+'19',12);text(String(i+1),left+25,y,34,i===0?state.accent:state.secondary,700,'center',43);text(r[0],left+58,y,34,state.foreground,600,'left',labelW-66);const bx=left+labelW,barW=cw*.46;rect(bx,y-12,barW,24,state.secondary+'28',12);rect(bx,y-12,barW*Math.abs(Number(r[1]))/max*a,24,i===0?state.accent:state.secondary,12);text(fmt(r[1]),right-15,y,35,state.foreground,700,'right',cw*.22);ctx.restore()})
  }
}
