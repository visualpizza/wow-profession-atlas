// Rendering, tilesets, lines and interaction. Needs js/data.js loaded first.
{
const DK="#0c0b12";
const MOT={
herb:c=>'<path d="M1.5 10.5C2.5 4 7 1.5 10.5 1.5C10 6.5 6.5 10 1.5 10.5Z" fill="'+c+'"/><path d="M2.2 9.8L8 4" stroke="'+DK+'" stroke-width=".9"/>',
mining:c=>'<path d="M1.5 9L3.5 3.5L7.5 2L10.5 5.5L8.5 10L4 10.5Z" fill="'+c+'"/><path d="M4 4.6L6.6 3.6" stroke="#fff" stroke-opacity=".55" stroke-width="1"/>',
skin:c=>'<path d="M2.5 10.5L5.5 1.5M5.5 10.5L8.5 1.5M8.5 10.5L11 3" stroke="'+c+'" stroke-width="1.6" stroke-linecap="round" fill="none"/>',
fish:c=>'<path d="M0 7Q3 2.5 6 7T12 7" stroke="'+c+'" stroke-width="1.8" fill="none"/>',
bs:c=>'<ellipse cx="6" cy="6" rx="4.4" ry="2.7" stroke="'+c+'" stroke-width="1.6" fill="none"/><rect x="10.4" y="5.2" width="1.6" height="1.6" fill="'+c+'"/><rect x="0" y="5.2" width="1.6" height="1.6" fill="'+c+'"/>',
eng:c=>'<circle cx="6" cy="6" r="3.7" stroke="'+c+'" stroke-width="2.4" stroke-dasharray="1.6 1.3" fill="none"/><circle cx="6" cy="6" r="2.3" fill="'+c+'"/><circle cx="6" cy="6" r=".9" fill="'+DK+'"/>',
alch:c=>'<circle cx="4" cy="7.5" r="2.5" fill="none" stroke="'+c+'" stroke-width="1.3"/><circle cx="9" cy="3.5" r="1.6" fill="'+c+'"/><circle cx="9.6" cy="9" r="1" fill="'+c+'"/>',
fa:c=>'<path d="M4.6 1.5H7.4V4.6H10.5V7.4H7.4V10.5H4.6V7.4H1.5V4.6H4.6Z" fill="'+c+'"/>',
cook:c=>'<path d="M6 11C2.5 9 3 5.5 5 3.5C5 5.5 6 6 6.5 6C6 4 7 2 8 1C8.5 3.5 10.5 5.5 9.5 8.5C9 10 7.5 11 6 11Z" fill="'+c+'"/>',
tail:c=>'<path d="M0 9L3 3L6 9L9 3L12 9" stroke="'+c+'" stroke-width="1.4" fill="none"/>',
lw:c=>'<path d="M0 1.5H12M0 10.5H12" stroke="'+c+'" stroke-opacity=".55" stroke-width="1"/><path d="M2.5 6H8" stroke="'+c+'" stroke-width="2" stroke-linecap="round"/><circle cx="10.5" cy="6" r=".9" fill="'+c+'"/>',
ench:c=>'<path d="M6 .8L7.3 4.7L11.2 6L7.3 7.3L6 11.2L4.7 7.3L.8 6L4.7 4.7Z" fill="'+c+'"/>',
cloth:c=>'<path d="M0 3H12M0 9H12" stroke="'+c+'" stroke-width="1.2"/><path d="M3 1V5M9 7V11" stroke="'+c+'" stroke-width="1.2"/>',
meat:c=>'<path d="M3 6H9" stroke="'+c+'" stroke-width="2"/><circle cx="2.5" cy="4.6" r="1.6" fill="'+c+'"/><circle cx="2.5" cy="7.4" r="1.6" fill="'+c+'"/><circle cx="9.5" cy="4.6" r="1.6" fill="'+c+'"/><circle cx="9.5" cy="7.4" r="1.6" fill="'+c+'"/>',
de:c=>'<path d="M6 1L9 6L6 11L3 6Z" fill="'+c+'"/><path d="M6 1V11" stroke="'+DK+'" stroke-width=".8"/>'};
const L=(d,c,w,x)=>'<path d="'+d+'" fill="none" stroke="#000" stroke-width="'+(w+2.2)+'" stroke-linecap="round" stroke-linejoin="round"/><path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"'+(x||'')+'/>';
const F=(d,c)=>'<path d="'+d+'" fill="'+c+'" stroke="#000" stroke-width="1.1" stroke-linejoin="round"/>';
const O=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="#000" stroke-width="1.1"/>';
const shade=(h,f)=>{const n=parseInt(h.slice(1),16),r=n>>16,g=n>>8&255,b=n&255,m=v=>Math.round(f<0?v*(1+f):v+(255-v)*f);return'#'+((1<<24)+(m(r)<<16)+(m(g)<<8)+m(b)).toString(16).slice(1)};
const ARC='M16 8A8 8 0 0 0 8 16';
const TS={
herb:{e:c=>L('M0 8C5 5 11 11 16 8',shade(c,-.35),2.4)+F('M8 7.6C6.2 4.6 6.8 2.4 9.6 1.6C10.2 4.4 9.8 6.2 8 7.6Z',c)+F('M4 8.4C2.6 10.6 3.2 12.6 1.2 13.6C.6 11.6 1.8 9.6 4 8.4Z',shade(c,.15)),
      c:c=>L(ARC,shade(c,-.35),2.4)+F('M10.5 10.5C6 9.5 3.5 6 4 1.5C8 2.5 10.5 6 10.5 10.5Z',c)+F('M10 10.6C10.4 7 12.6 4.6 15 4C14.6 7 12.8 9.6 10 10.6Z',shade(c,.2))+O(10.6,10.6,1.3,shade(c,-.5))},
mining:{e:c=>L('M0 8H16',shade(c,-.55),3.2)+F('M5 9L6.5 5L10 4.4L11.6 7.6L9.6 10.6L6.2 10.8Z',c)+'<path d="M7 5.6L9.2 5.2" stroke="#fff" stroke-opacity=".7" stroke-width="1"/>',
        c:c=>L(ARC,shade(c,-.55),3.2)+F('M2 9L3 3.5L8 1.6L12.6 4.4L12 10L7 12.4Z',c)+'<path d="M4.5 4.6L7.6 3.4" stroke="#fff" stroke-opacity=".7" stroke-width="1.2"/>'},
skin:{e:c=>L('M0 8H16',shade(c,-.3),3)+F('M6 7.4L7.4 3.6L8.8 7.4Z',shade(c,.25))+F('M12 8.6L13.2 12L14.4 8.6Z',shade(c,.25))+F('M1.5 8.6L2.6 11.6L3.6 8.6Z',shade(c,.25)),
      c:c=>L(ARC,shade(c,-.3),3)+F('M12 11C8 11 4 8 2.4 2C6.4 4.6 9.4 6.2 13 8.4Z',shade(c,.45))},
fish:{e:c=>L('M0 8C4 4 12 12 16 8',c,2.4)+O(8,6.2,1,'#fff'),
      c:c=>L(ARC,c,2.4)+L('M10.5 10.5C6 10.5 3 7.5 3 4.5C3 2.5 5 1.5 6.5 2.5C8 3.5 7 5.5 5.5 5',shade(c,.35),1.8)},
bs:{e:c=>'<ellipse cx="8" cy="8" rx="4.6" ry="2.9" fill="none" stroke="#000" stroke-width="4"/><ellipse cx="8" cy="8" rx="4.6" ry="2.9" fill="none" stroke="'+c+'" stroke-width="1.9"/>'+L('M0 8H2.8M13.2 8H16',shade(c,-.25),2.6),
    c:c=>L('M16 8H11M8 16V11',shade(c,-.25),2.6)+O(8.5,8.5,4.6,shade(c,-.15))+O(8.5,8.5,2,shade(c,.4))},
eng:{e:c=>L('M0 6H16',shade(c,-.25),1.8)+L('M0 10H16',shade(c,-.45),1.8)+O(8,8,1.5,shade(c,.35)),
     c:c=>L('M16 6H13M16 10H13M6 16V13M10 16V13',shade(c,-.3),1.8)+'<circle cx="8" cy="8" r="5.6" fill="none" stroke="#000" stroke-width="4.6" stroke-dasharray="2.2 1.6"/><circle cx="8" cy="8" r="5.6" fill="none" stroke="'+c+'" stroke-width="2.6" stroke-dasharray="2.2 1.6"/>'+O(8,8,3.6,c)+O(8,8,1.4,'#111')},
alch:{e:c=>L('M0 8H16',shade(c,-.45),4.2)+O(4,8,1.2,shade(c,.5))+O(9,7.6,1.6,shade(c,.3))+O(13.4,8.4,.9,shade(c,.6)),
      c:c=>L(ARC,shade(c,-.45),4.2),
      u:c=>F('M7 2.2H11V5.2C13.6 6.2 14.6 8.6 13.8 11C12.8 13.6 9.8 14.6 7.4 13.6C4.8 12.4 4 9.6 5 7.2C5.6 6.2 6.4 5.6 7 5.2Z',c)+O(9.8,10.2,1.2,shade(c,.6))},
fa:{e:c=>L('M0 8H16','#efe6d4',4)+'<path d="M3 5.8L6 10.2M10.5 5.8L13.5 10.2" stroke="'+c+'" stroke-width="1.4"/>',
    c:c=>L(ARC,'#efe6d4',4)+F('M5.6 2H10.4V5.6H14V10.4H10.4V14H5.6V10.4H2V5.6H5.6Z',c)},
cook:{e:c=>L('M0 8H16',shade(c,-.55),2.6),
      eu:c=>F('M8 8.4C5.6 7.4 6 4.6 7.4 3C7.6 4.6 8.4 5 9 4.4C9.8 5.6 10.4 7.4 8 8.4Z',c),
      c:c=>L(ARC,shade(c,-.55),2.6),
      u:c=>F('M8 13.4C3.4 12.2 4 7 7 3.4C7.4 6.2 8.6 6.8 9.6 5.8C11.6 7.8 13 12.2 8 13.4Z',c)+F('M8 12.4C6.2 11.6 6.6 9.4 7.6 8.2C8 9.6 9.2 10 9.6 10.8C9.8 11.8 9.2 12.4 8 12.4Z','#ffe08a')},
tail:{e:c=>L('M0 8H16',shade(c,-.55),1)+L('M2 8H6M10 8H14',c,2.4),
      c:c=>L(ARC,shade(c,-.55),1)+O(8,8,5.2,c)+O(6.4,6.4,.9,'#1a0f14')+O(9.6,6.4,.9,'#1a0f14')+O(6.4,9.6,.9,'#1a0f14')+O(9.6,9.6,.9,'#1a0f14')},
lw:{e:c=>L('M0 8H16',shade(c,-.25),5)+L('M2 6.6L4 9.4M4 6.6L2 9.4M10 6.6L12 9.4M12 6.6L10 9.4',shade(c,.55),.9),
    c:c=>L(ARC,shade(c,-.25),5),
    u:c=>'<rect x="4.6" y="4.6" width="6.8" height="6.8" rx="1" fill="none" stroke="#000" stroke-width="3.6"/><rect x="4.6" y="4.6" width="6.8" height="6.8" rx="1" fill="none" stroke="#c9b27a" stroke-width="1.8"/>'+L('M4.6 8H11.4',"#c9b27a",1.2)},
ench:{e:c=>L('M0 8H16',shade(c,-.35),1.8)+F('M8 4L9.6 8L8 12L6.4 8Z',shade(c,.3)),
      c:c=>L(ARC,shade(c,-.35),1.8)+F('M8 .8L9.6 6.4L15.2 8L9.6 9.6L8 15.2L6.4 9.6L.8 8L6.4 6.4Z',c)+O(8,8,1.2,'#fff')},
cloth:{e:c=>L('M0 6C4 6 4 10 8 10S12 6 16 6',c,1.8)+L('M0 10C4 10 4 6 8 6S12 10 16 10',shade(c,-.3),1.8),
       c:c=>L('M16 6H12M16 10H12M6 16V12M10 16V12',c,1.8)+O(8,8,4.4,shade(c,-.2))+L('M5.4 8H10.6M8 5.4V10.6',c,1.2)},
meat:{e:c=>L('M2 8H14',c,2.6)+O(1,6.6,1.6,c)+O(1,9.4,1.6,c)+O(15,6.6,1.6,c)+O(15,9.4,1.6,c),
      c:c=>L('M16 8H12M8 16V12',c,2.6)+O(7,7,3,c)+O(10.4,6,2,c)+O(6,10.4,2,c)},
de:{e:c=>L('M0 8H16',shade(c,-.45),1.6)+F('M8 3.6L10 8L8 12.4L6 8Z',c)+'<path d="M8 3.6V12.4" stroke="#fff" stroke-opacity=".5" stroke-width=".7"/>',
    c:c=>L(ARC,shade(c,-.45),1.6)+F('M6 13L3.6 6.6L6.6 1.6L9 7Z',c)+F('M9.4 13.6L8.6 7.6L12.6 4.6L13.6 10Z',shade(c,.25))},
frame:{e:c=>L('M0 6H16','#a3a3ae',2)+L('M0 10H16','#4a4a56',1.6)+O(8,8,.9,'#d6a93a'),
       c:c=>L('M16 6H6V16','#a3a3ae',2)+L('M16 10H10V16','#4a4a56',1.6)+F('M6 .6L11.4 6L6 11.4L.6 6Z','#d6a93a')+F('M6 3.2L8.8 6L6 8.8L3.2 6Z','#8a6418')+O(6,6,1.2,'#fff0b0')}};
const frameS=(id,c)=>{const t=TS[id],col=c||COL[id],E=t.e(col),C=t.c(col),U=t.u?t.u(col):'',EU=t.eu?t.eu(col):'',g=(tx,ty,r,x)=>'<g transform="translate('+tx+' '+ty+') rotate('+r+' 8 8)">'+x+'</g>',up=(tx,ty,x)=>x?'<g transform="translate('+tx+' '+ty+')">'+x+'</g>':'';return ('<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 48 48">'+g(0,0,0,C)+g(32,0,90,C)+g(32,32,180,C)+g(0,32,270,C)+g(16,0,0,E)+g(32,16,90,E)+g(16,32,180,E)+g(0,16,270,E)+up(0,0,U)+up(32,0,U)+up(32,32,U)+up(0,32,U)+up(16,0,EU)+up(32,16,EU)+up(16,32,EU)+up(0,16,EU)+'</svg>')};
const PIX={},ORN={};
const frame=(id,c)=>(!c&&PIX[id])||'url("data:image/svg+xml,'+encodeURIComponent(frameS(id,c))+'")';
const raster=(svg,size)=>new Promise(res=>{const im=new Image();im.onload=()=>{try{const cv=document.createElement('canvas');cv.width=cv.height=size;const x=cv.getContext('2d');x.drawImage(im,0,0,size,size);const d=x.getImageData(0,0,size,size),p=d.data,B=[-10,6,10,-6];for(let k=0;k<p.length;k+=4){const n=k/4,bx=n%size,by=(n/size)|0,o=B[(bx&1)+((by&1)<<1)];if(p[k+3]<120){p[k+3]=0;continue}p[k+3]=255;for(let c=0;c<3;c++)p[k+c]=Math.max(0,Math.min(255,Math.round((p[k+c]+o)/34)*34))}x.putImageData(d,0,0);res(cv.toDataURL())}catch(e){res(null)}};im.onerror=()=>res(null);im.src='data:image/svg+xml,'+encodeURIComponent(svg)});
document.documentElement.style.setProperty('--fn',frame('frame','#888'));
const LS={
herb:{c:c=>shade(c,-.35),w:2.4,o:c=>F('M8 7.6C6.2 4.6 6.8 2.4 9.6 1.6C10.2 4.4 9.8 6.2 8 7.6Z',c)+F('M8 8.4C9.8 11.4 9.2 13.6 6.4 14.4C5.8 11.6 6.2 9.8 8 8.4Z',shade(c,.15))},
mining:{c:c=>shade(c,-.55),w:3.2,o:c=>F('M5 9L6.5 5L10 4.4L11.6 7.6L9.6 10.6L6.2 10.8Z',c)+'<path d="M7 5.6L9.2 5.2" stroke="#fff" stroke-opacity=".7" stroke-width="1"/>'},
skin:{c:c=>shade(c,-.3),w:3,o:c=>F('M6.6 7.4L8 3.4L9.4 7.4Z',shade(c,.25))+F('M6.6 8.6L8 12.6L9.4 8.6Z',shade(c,.25))},
fish:{c:c=>c,w:2.4,o:c=>L('M5 7.6C6.5 4.8 9.5 4.8 11 7.6',shade(c,.35),1.4)},
bs:{c:c=>shade(c,-.25),w:2.4,o:c=>'<ellipse cx="8" cy="8" rx="4.6" ry="2.9" fill="'+DK+'" stroke="#000" stroke-width="4"/><ellipse cx="8" cy="8" rx="4.6" ry="2.9" fill="none" stroke="'+c+'" stroke-width="1.9"/>'},
eng:{c:c=>shade(c,-.45),w:4.6,in:c=>shade(c,-.1),iw:1.4,o:c=>O(8,8,1.8,shade(c,.35))},
alch:{c:c=>shade(c,-.45),w:4.2,o:c=>O(6,8,1.2,shade(c,.5))+O(10,7.6,1.6,shade(c,.3))},
fa:{c:c=>'#efe6d4',w:4,o:c=>'<path d="M6.4 5.8L9.6 10.2" stroke="'+c+'" stroke-width="1.5"/>'},
cook:{c:c=>shade(c,-.55),w:2.6,up:1,o:c=>F('M8 8.4C5.6 7.4 6 4.6 7.4 3C7.6 4.6 8.4 5 9 4.4C9.8 5.6 10.4 7.4 8 8.4Z',c)},
tail:{c:c=>c,w:2.4,dash:'4 4',ddash:'4 4 4 9',th:c=>shade(c,-.55)},
lw:{c:c=>shade(c,-.25),w:5,in:c=>shade(c,.55),iw:1,idash:'2 2.5'},
ench:{c:c=>shade(c,-.35),w:1.8,o:c=>F('M8 4L9.6 8L8 12L6.4 8Z',shade(c,.3))},
cloth:{c:c=>c,w:2,in:c=>shade(c,-.35),iw:1.2,idash:'3 3'},
meat:{c:c=>c,w:2.6,o:c=>O(6.2,6.8,1.5,c)+O(6.2,9.2,1.5,c)+O(9.8,6.8,1.5,c)+O(9.8,9.2,1.5,c)},
de:{c:c=>shade(c,-.45),w:1.6,o:c=>F('M8 3.6L10 8L8 12.4L6 8Z',c)+'<path d="M8 3.6V12.4" stroke="#fff" stroke-opacity=".5" stroke-width=".7"/>'}};
const tile=id=>'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="24" height="12" viewBox="0 0 24 12"><rect width="24" height="12" fill="'+DK+'"/>'+MOT[id](COL[id])+'<g transform="translate(12 0)">'+MOT[id](COL[id])+'</g></svg>')+'")';
const vars=id=>'--k:'+COL[id]+';--frame:'+frame(id).replace(/"/g,"'");
const ICN={},ic=(id,s=15)=>ICN[id+s]?'<img class="pi" data-ic="'+id+'" src="'+ICN[id+s]+'" alt="">':'<svg class="pi" data-ic="'+id+'" viewBox="0 0 30 30" aria-hidden="true">'+I[id]+'</svg>';
const card=(id,r,col)=>{const d=N[id];return '<button type="button" class="node tt '+d.k+'" data-id="'+id+'" style="grid-row:'+r+';grid-column:'+col+';'+vars(id)+'">'+ic(id)+'<span><span class="nm">'+d.n+'</span><span class="tp">'+d.t.split(' · ')[0]+'</span>'+(d.fr?'<span class="fr">'+d.fr+'</span>':'')+'</span></button>'};
document.getElementById('secs').outerHTML=S.map(s=>{
 const src=s.src.map(p=>card(p[0],p[1],1)).join('');
 const cr=s.cr.map(c=>card(c[0],c[2],3)+'<div class="out" data-id="'+c[0]+'" style="grid-row:'+c[2]+';grid-column:5">'+c[1]+'</div>').join('');
 return '<div class="sec tt"><h3>'+s.h+'</h3><div class="grid">'+src+cr+'</div></div>'}).join('');
const map=document.getElementById('map'),ln=document.getElementById('lines'),panel=document.getElementById('panel');
const aside=document.querySelector('.aside');
// Glossary hints (G in data.js): the first match of each term per text block becomes <span class="gl">; one shared fixed tooltip shows the hint, so the scrolling panel can't clip it
const gtip=document.createElement('div');gtip.id='gtip';gtip.setAttribute('role','tooltip');gtip.hidden=true;document.body.appendChild(gtip);
let gOn=null;
const gloss=root=>G.forEach(([re,h],i)=>{if(root.querySelector('.gl[data-g="'+i+'"]'))return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){if(n.parentNode.closest('.gl'))continue;const m=re.exec(n.data);if(!m)continue;const t=n.splitText(m.index);t.splitText(m[0].length);const s=document.createElement('span');s.className='gl';s.dataset.g=i;if(!root.closest('button'))s.tabIndex=0;t.replaceWith(s);s.appendChild(t);break}});
const gShow=s=>tShow(s,G[s.dataset.g][1]);
const tShow=(s,html)=>{if(gOn&&gOn!==s)gOn.removeAttribute('aria-describedby');gOn=s;gtip.innerHTML=html;gtip.hidden=false;s.setAttribute('aria-describedby','gtip');const r=s.getBoundingClientRect(),t=gtip.getBoundingClientRect(),vw=document.documentElement.clientWidth;let y=r.top-t.height-8;if(y<8)y=r.bottom+8;gtip.style.left=Math.max(8,Math.min(vw-t.width-8,r.left+r.width/2-t.width/2))+'px';gtip.style.top=y+'px'};
const gHide=()=>{if(!gOn)return;gOn.removeAttribute('aria-describedby');gOn=null;gtip.hidden=true};
map.querySelectorAll('.out').forEach(gloss);gloss(document.querySelector('#campbox>span'));
document.addEventListener('mouseover',e=>{const s=e.target.closest&&e.target.closest('.gl');if(s&&s!==gOn)gShow(s)});
document.addEventListener('mouseout',e=>{const s=e.target.closest&&e.target.closest('.gl');if(s&&s===gOn&&!s.contains(e.relatedTarget)&&document.activeElement!==s)gHide()});
document.addEventListener('focusin',e=>{if(e.target.classList&&e.target.classList.contains('gl'))gShow(e.target)});
document.addEventListener('focusout',e=>{if(e.target===gOn)gHide()});
document.addEventListener('click',e=>{const s=e.target.closest('.gl');if(s&&!s.closest('button'))gShow(s);else if(!e.target.closest('.lpop'))gHide()});
panel.addEventListener('scroll',gHide,{passive:true});
// Line items (IT/EI in data.js): hovering a line shows the items that travel along it, next to the middle of the line, moved to where
// it covers the fewest cards. Clicking the line pins the row; hovering an icon then shows a short item tooltip in #gtip.
const lp=document.createElement('div');lp.className='lpop';lp.hidden=true;map.appendChild(lp);
let lpK=null,lpPin=false,lpT=0;
const QC=['qp','qc','qu','qr','qe'];
const lpEdge=k=>ln.querySelector('.edge[data-k="'+k+'"]');
const lpLive=g=>g&&g.getClientRects().length&&!(map.classList.contains('dim')&&!g.classList.contains('on'));
// The row sits right beside the line and may cover cards (owner's call). It acts like an overlay: its anchor is the middle of
// the stretch of the line's own part that is on screen, so on long lines it follows the viewport (re-placed on scroll).
// Lines whose row always stands as a column beside their vertical stretch (owner's call: Herbalism → First aid, like Herbalism → Alchemy)
const LPV=new Set(['herb>fa']);
const lpPlace=k=>{
 const g=lpEdge(k);if(!lpLive(g))return lpHide();
 const hp=g.querySelector('.hit'),L=hp.getTotalLength(),m=map.getBoundingClientRect(),vh=innerHeight,pad=8;
 let a=-1,ba=0,bb=-1;
 const vo=LPV.has(k),up=t=>{const u=hp.getPointAtLength(Math.max(0,t-2)),v=hp.getPointAtLength(Math.min(L,t+2));return Math.abs(v.x-u.x)<.5};
 for(let t=0;t<=L+3;t+=4){const q=hp.getPointAtLength(Math.min(t,L)),y=q.y+m.top;if(y>=pad&&y<=vh-pad&&(!vo||up(Math.min(t,L)))){if(a<0)a=t;if(Math.min(t,L)-a>bb-ba){ba=a;bb=Math.min(t,L)}}else a=-1}
 const tm=bb<0?L/2:(ba+bb)/2,p=hp.getPointAtLength(tm),p1=hp.getPointAtLength(Math.max(0,tm-4)),p2=hp.getPointAtLength(Math.min(L,tm+4));
 const hor=!vo&&Math.abs(p2.x-p1.x)>=Math.abs(p2.y-p1.y);lp.classList.toggle('col',!hor);
 const w=lp.offsetWidth,h=lp.offsetHeight,gap=0,cl=(v,lo,hi)=>Math.max(lo,Math.min(Math.max(lo,hi),v));
 // Above horizontal parts, right of vertical ones; the other side when there's no room in the map. No gap: the box's outer 6px
 // are transparent, so the visible frame sits about 4px from the line's edge
 let x,y;if(hor){x=p.x-w/2;y=p.y-gap-h;if(y<0)y=p.y+gap}else{x=p.x+gap;y=p.y-h/2;if(x+w>m.width)x=p.x-gap-w}
 // Keep it inside the map and on screen
 x=cl(x,0,m.width-w);y=cl(y,Math.max(0,pad-m.top),Math.min(m.height,vh-pad-m.top)-h);
 lp.style.left=Math.round(x)+'px';lp.style.top=Math.round(y)+'px'};
let lpR=0;addEventListener('scroll',()=>{if(lpK&&!lpR)lpR=requestAnimationFrame(()=>{lpR=0;if(lpK)lpPlace(lpK)})},{passive:true});
const lpShow=(k,pin)=>{
 const its=EI[k],g=lpEdge(k);if(!its||!lpLive(g))return;
 clearTimeout(lpT);
 if(lpK&&lpK!==k){const o=lpEdge(lpK);if(o)o.classList.remove('hov')}
 if(lpK!==k){lpK=k;gHide();lp.style.setProperty('--frame',frame(k.split('>')[0]));lp.innerHTML=its.map(i=>'<img src="img/items/'+IT[i][2]+'.jpg" alt="'+IT[i][0]+'" data-i="'+i+'" width="36" height="36" class="iq'+IT[i][1]+'">').join('')}
 lpPin=!!pin;lp.classList.toggle('pin',lpPin);lp.hidden=false;g.classList.add('hov');lpPlace(k)};
const lpHide=()=>{clearTimeout(lpT);if(lpK){const g=lpEdge(lpK);if(g)g.classList.remove('hov');if(gOn&&lp.contains(gOn))gHide()}lpK=null;lpPin=false;lp.hidden=true};
const lpLater=()=>{clearTimeout(lpT);lpT=setTimeout(()=>{if(!lpPin)lpHide()},150)};
ln.addEventListener('mouseover',e=>{const h=e.target.closest('.hit');if(h&&!lpPin)lpShow(h.parentNode.dataset.k)});
ln.addEventListener('mouseout',e=>{if(e.target.closest('.hit')&&!lpPin&&!lp.contains(e.relatedTarget))lpLater()});
lp.addEventListener('mouseenter',()=>clearTimeout(lpT));
lp.addEventListener('mouseleave',e=>{if(!lpPin&&!(e.relatedTarget&&e.relatedTarget.closest&&e.relatedTarget.closest('.hit')))lpLater()});
ln.addEventListener('click',e=>{const h=e.target.closest('.hit');if(!h)return;const k=h.parentNode.dataset.k;if(lpPin&&lpK===k)lpHide();else lpShow(k,1)});
const itTip=im=>{const t=IT[im.dataset.i];tShow(im,'<b class="'+QC[t[1]]+'">'+t[0]+'</b><span>'+t[3]+'</span>')};
lp.addEventListener('mouseover',e=>{const im=e.target.closest('img');if(im&&im!==gOn)itTip(im)});
lp.addEventListener('mouseout',e=>{const im=e.target.closest('img');if(im&&im===gOn&&!im.contains(e.relatedTarget))gHide()});
lp.addEventListener('click',e=>{const im=e.target.closest('img');if(im)itTip(im)});
const el=id=>map.querySelector('.node[data-id="'+id+'"]');
const cols=[...new Set(E.map(e=>e[2]))];
const fit=()=>{
 map.style.setProperty('--nm','18px');
 let f=18;
 map.querySelectorAll('.nm,.tp').forEach(el=>{const a=el.clientWidth,w=el.scrollWidth;if(a>0&&w>a)f=Math.min(f,Math.floor(18*a/w*10)/10)});
 map.style.setProperty('--nm',Math.max(f,13)+'px');
};
const meas=document.getElementById('meas');
{const cb=document.getElementById('campbox');cb.style.setProperty('--k',COL.cook);cb.style.setProperty('--frame',frame('cook'));}
const draw=()=>{
 fit();
 const m=map.getBoundingClientRect();
 if(m.width<10)return;
 const R=id=>{const r=el(id).getBoundingClientRect();return{l:r.left-m.left,r:r.right-m.left,y:r.top-m.top+r.height/2}};
 const ec=[...new Set(E.map(e=>COL[e[0]]))];
 const defs='<defs>'+ec.map((c,i)=>'<marker id="m'+i+'" viewBox="0 0 10 10" refX="8" refY="5" markerUnits="userSpaceOnUse" markerWidth="15" markerHeight="15" orient="auto-start-reverse"><path shape-rendering="crispEdges" d="M1 1L9 5L1 9z" fill="'+c+'" stroke="#000" stroke-width=".8"/></marker>').join('')+Object.keys(LS).filter(id=>LS[id].o).map(id=>'<symbol id="to-'+id+'" viewBox="0 0 16 16" overflow="visible">'+LS[id].o(COL[id])+'</symbol>').join('')+Object.keys(ORN).map(id=>'<image id="oi-'+id+'" href="'+ORN[id]+'" x="-10" y="-10" width="20" height="20" style="image-rendering:pixelated"/>').join('')+'</defs>';
 // Line geometry for hits(): source x, trunk x, start y, entry y, end x
 GEO={};E.forEach(([a,b,x,side,o,dy],i)=>{const A=R(a),B=R(b);if(side==='R'){GEO[a+'>'+b]={a,i,x0:A.r,gx:A.r+o,y0:A.y,ey:B.y+dy,ex:B.r+4};return}
  const ey=dy!==undefined?B.y+dy:x?B.y+(A.y>B.y?14:-14):B.y;GEO[a+'>'+b]={a,i,x0:A.r,gx:A.r+(LANE[a]||14),y0:A.y,ey:Math.abs(ey-A.y)<1?A.y:ey,ex:B.l-4}});
 ln.innerHTML=defs+[...E.filter(e=>e[2]),...E.filter(e=>!e[2])].map(([a,b,x,side,o,dy])=>{
  const A=R(a),B=R(b);let d;const c=COL[a];
  const q=8;
  if(side==='R'){const gx=A.r+o,ey=B.y+dy,s=ey>A.y?1:-1;d='M'+A.r+' '+A.y+' H'+(gx-q)+' Q'+gx+' '+A.y+' '+gx+' '+(A.y+s*q)+' V'+(ey-s*q)+' Q'+gx+' '+ey+' '+(gx-q)+' '+ey+' H'+(B.r+4)}
  else{const gx=A.r+(LANE[a]||14),ey=dy!==undefined?B.y+dy:x?B.y+(A.y>B.y?14:-14):B.y;
   if(Math.abs(ey-A.y)<1)d='M'+A.r+' '+A.y+' H'+(B.l-4);
   else{const s=ey>A.y?1:-1;d='M'+A.r+' '+A.y+' H'+(gx-q)+' Q'+gx+' '+A.y+' '+gx+' '+(A.y+s*q)+' V'+(ey-s*q)+' Q'+gx+' '+ey+' '+(gx+q)+' '+ey+' H'+(B.l-4)}}
  GEO[a+'>'+b].d=d;let gl='';
  const S=LS[a],bc=S.c(c),da=x?(S.ddash||'14 8'):(S.dash||''),dA=da?' stroke-dasharray="'+da+'"':'';
  const sw=Math.max(2,Math.round(S.w));gl+='<path d="'+d+'" stroke="#000" stroke-width="'+(sw+2)+'" stroke-linecap="square" shape-rendering="crispEdges"'+dA+'/><path d="'+d+'" stroke="'+bc+'" stroke-width="'+sw+'" stroke-linecap="square" shape-rendering="crispEdges"'+dA+'/>';
  if(S.th&&!x)gl='<path d="'+d+'" stroke="'+S.th(c)+'" stroke-width="1.2"/>'+gl;
  if(S.in){const id2=S.idash||'';if(!x||!id2)gl+='<path d="'+d+'" stroke="'+S.in(c)+'" stroke-width="'+S.iw+'"'+(x&&!id2?' stroke-dasharray="10 7"':id2?' stroke-dasharray="'+id2+'"':'')+'/>'}
  if(S.o){try{meas.setAttribute('d',d);const L=meas.getTotalLength(),P=22,T=20;for(let t=7;t<L-12;t+=P){const g=k=>meas.getPointAtLength(Math.max(0,Math.min(L,k)));const p=g(t),a1=Math.atan2(g(t+.5).y-g(t-.5).y,g(t+.5).x-g(t-.5).x),aa=Math.atan2(g(t-5).y-g(t-6).y,g(t-5).x-g(t-6).x),ab=Math.atan2(g(t+6).y-g(t+5).y,g(t+6).x-g(t+5).x);let df=Math.abs(aa-ab);if(df>Math.PI)df=2*Math.PI-df;if(df>.2)continue;gl+=(ORN[a]?'<use href="#oi-'+a+'"':'<use href="#to-'+a+'" x="'+(-T/2)+'" y="'+(-T/2)+'" width="'+T+'" height="'+T+'"')+' transform="translate('+p.x.toFixed(1)+' '+p.y.toFixed(1)+')'+(S.up?'':' rotate('+(a1*57.2958).toFixed(1)+')')+'"/>'}}catch(e){}}
  return '<g class="edge'+(x?' opt':'')+'" data-a="'+a+'" data-b="'+b+'" data-k="'+a+'>'+b+'">'+gl+'<path class="mk" d="'+d+'" stroke="'+c+'" marker-end="url(#m'+ec.indexOf(c)+')"/><path class="hit" d="'+d+'"/></g>'}).join('');
 if(cur)mark(cur);else hits();
 if(lpK){const g=lpPin&&lpEdge(lpK);if(g){g.classList.add('hov');lpPlace(lpK)}else lpHide()}
};
let cur=null;
// Hover area of each line: its own part, among the lines from the same source that are visible and not dimmed right now.
// Lines from one source share a trunk. Walking out along the trunk, each stretch belongs to the line that branches off at its end,
// so the whole trunk is covered and siblings don't steal each other's hover. The stub before the trunk goes to the straight line,
// or else to the line that branches off nearest (the first one in E on a tie).
let GEO={};
const hits=()=>{const live=[...ln.querySelectorAll('.edge')].filter(g=>cur?g.classList.contains('on'):!g.classList.contains('opt')).map(g=>g.dataset.k);
 ln.querySelectorAll('.edge').forEach(e=>{const k=e.dataset.k,g=GEO[k],h=e.querySelector('.hit');if(!g||!h)return;
  const sib=live.map(j=>GEO[j]).filter(o=>o&&o!==g&&o.a===g.a&&Math.abs(o.gx-g.gx)<1);let d=g.d;
  if(sib.length){const s=Math.sign(g.ey-g.y0),dir=o=>Math.sign(o.ey-o.y0);
   if(!s)d='M'+g.x0+' '+g.y0+' H'+g.ex;
   else{const far=Math.abs(g.ey-g.y0),near=sib.filter(o=>dir(o)===s).map(o=>Math.abs(o.ey-o.y0)).filter(v=>v<far-.5);
    // A branch's vertical part starts 8px (half the hover band) past the neighbouring line's horizontal, so it never covers it
    if(near.length)d='M'+g.gx+' '+(g.y0+s*(Math.max(...near)+8))+' V'+g.ey+' H'+g.ex;
    else if(sib.every(o=>{const v=Math.abs(o.ey-o.y0);return v>far+.5||v>far-.5&&o.i>g.i}))d='M'+g.x0+' '+g.y0+' H'+g.gx+' V'+g.ey+' H'+g.ex;
    else d='M'+g.gx+' '+(g.y0+(sib.some(o=>dir(o)===0)?s*8:0))+' V'+g.ey+' H'+g.ex}}
  h.setAttribute('d',d)})};
const idle='<h2>Forever Profession Atlas</h2><p class="hint">All WoW Forever professions and how they are connected to each other.</p><p class="hint">Click a profession to see more details about what it consumes and produces, including additional connections with other professions, as well as camp features and late-game examples of what makes the profession stand out.</p><p class="hint">Hover over a connection to see the kind of items that move through it.</p>';
const mark=id=>{
 const on=new Set([id]);
 ln.querySelectorAll('.edge').forEach(p=>{const opt=p.classList.contains('opt');const h=p.dataset.a===id||p.dataset.b===id;p.classList.toggle('on',h);p.classList.toggle('show',opt&&h);if(h){on.add(p.dataset.a);on.add(p.dataset.b)}});
 map.querySelectorAll('.node,.out').forEach(n=>n.classList.toggle('on',on.has(n.dataset.id)));
 map.classList.add('dim');
 hits();
};
// {q|Name} in standouts: item name in its WoW quality colour (e epic, r rare, u uncommon, c common/unconfirmed)
const qi=s=>s.replace(/\{([ercu])\|([^}]+)\}/g,'<b class="q$1">$2</b>');
// Shareable links: the selected profession lives in the URL hash (#alch). replaceState keeps Back history clean and doesn't scroll.
const setH=id=>{try{history.replaceState(null,'',id?'#'+id:location.pathname+location.search)}catch(e){}};
const sel=id=>{
 if(cur===id)return clear();
 cur=id;setH(id);lpHide();mark(id);aside.classList.add('sel');if(pRaf){cancelAnimationFrame(pRaf);pRaf=0}pT=null;panel.scrollTop=0;aside.style.setProperty('--k',COL[id]);aside.style.setProperty('--frame',frame(id));aside.style.setProperty('--sk',COL[id]);panel.style.overflow='hidden';void panel.offsetHeight;panel.style.overflow='';
 const d=N[id];
 panel.innerHTML='<div class="hd">'+ic(id,19)+'<div><h2>'+d.n+'</h2><span class="tp">'+d.t+'</span></div></div><div class="dt"><dl><dt>Produces</dt><dd>'+d.m+'</dd><dt>'+(d.k==='g'||d.k==='o'||id==='fish'?'Needs':'Consumes')+'</dt><dd>'+d.nd+'</dd><dt>Needed by</dt><dd>'+d.fd+'</dd></dl>'+(d.camp?'<h4>Camp features</h4><p class="sub">Buff values at level 60</p><ul class="cf">'+d.camp.map(c=>'<li><span class="md" title="Required skill '+c[0]+'">'+c[0]+'</span><div><b>'+c[1]+'</b><span>'+c[2]+'</span><small>'+(c[3]==='Trainer'||c[3]==='Known from the start'?c[3]:'<span class="bp">Blueprint:</span> '+c[3])+'</small></div></li>').join('')+'</ul>':'')+(d.key?'<h4>Late-game standouts</h4><ul class="ky">'+d.key.map(k=>'<li>'+(Array.isArray(k)?'<b class="kn">'+qi(k[0])+'</b><span class="kd">'+qi(k[1])+'</span>':'<span class="kd">'+qi(k)+'</span>')+'</li>').join('')+'</ul>':'')+(d.x?'<p class="nt">'+d.x+'</p>':'')+'</div>';
 gHide();panel.querySelectorAll('h4').forEach(gloss);gloss(panel);// headings first, so "Camp features" carries the hint in every panel, Cooking included
};
const clear=()=>{cur=null;setH();lpHide();aside.classList.remove('sel');aside.style.removeProperty('--k');aside.style.removeProperty('--frame');aside.style.removeProperty('--sk');panel.style.overflow='hidden';void panel.offsetHeight;panel.style.overflow='';map.classList.remove('dim');map.querySelectorAll('.on,.show').forEach(n=>n.classList.remove('on','show'));hits();gHide();panel.innerHTML=idle};
panel.innerHTML=idle;
let pT=null,pRaf=0;const rm=matchMedia('(prefers-reduced-motion: reduce)');
const pStep=()=>{const cur=panel.scrollTop,d=pT-cur;if(Math.abs(d)<.5){panel.scrollTop=pT;pT=null;pRaf=0;return}panel.scrollTop=cur+d*.22;pRaf=requestAnimationFrame(pStep)};
aside.addEventListener('wheel',e=>{
 if(e.ctrlKey)return;
 e.preventDefault();
 const k=e.deltaMode===1?16:e.deltaMode===2?panel.clientHeight:1,dy=e.deltaY*k,max=panel.scrollHeight-panel.clientHeight;
 if(!dy||max<=0)return;
 if(pT===null)pT=panel.scrollTop;
 pT=Math.max(0,Math.min(max,pT+dy));
 if(rm.matches){panel.scrollTop=pT;pT=null;return}
 if(!pRaf)pRaf=requestAnimationFrame(pStep);
},{passive:false});

map.addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b&&b.matches('button'))sel(b.dataset.id)});
document.addEventListener('click',e=>{const ln2=e.target.closest('.hit,.lpop');if(lpPin&&!ln2)lpHide();if(cur&&!e.target.closest('button[data-id]')&&!e.target.closest('.aside')&&!e.target.closest('.gl')&&!e.target.closest('a,summary')&&!ln2)clear()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){gHide();lpHide();if(cur)clear()}});
const fromH=go=>{const h=decodeURIComponent(location.hash.slice(1));if(N[h]){if(cur!==h)sel(h);if(go){const c=map.querySelector('button.node[data-id="'+h+'"]');if(c)c.scrollIntoView({block:'center',behavior:'instant'})}}else if(cur)clear()};
addEventListener('hashchange',()=>fromH(0));
fromH(1);
let dRaf=0;const ro=new ResizeObserver(()=>{if(!dRaf)dRaf=requestAnimationFrame(()=>{dRaf=0;draw()})});ro.observe(map);
// Pause card hover while the page scrolls, so cards sliding under the pointer don't repaint every frame
let sT=0;addEventListener('scroll',()=>{gHide();if(!sT)document.documentElement.classList.add('scr');clearTimeout(sT);sT=setTimeout(()=>{sT=0;document.documentElement.classList.remove('scr')},150)},{passive:true});

if(document.fonts)document.fonts.ready.then(draw);
// Footer "Last updated": date of the latest commit on main, from GitHub's public API, in the viewer's local time.
// Cached for 30 minutes per tab (the API allows 60 requests an hour per visitor). If the request fails, the line stays hidden.
(async()=>{
 const el=document.getElementById('upd');if(!el)return;
 const K='atlas-upd',M=['January','February','March','April','May','June','July','August','September','October','November','December'];
 let iso=null;
 try{const c=JSON.parse(sessionStorage.getItem(K)||'null');if(c&&Date.now()-c.t<18e5)iso=c.d}catch(e){}
 if(!iso)try{const r=await fetch('https://api.github.com/repos/visualpizza/wow-profession-atlas/commits?sha=main&per_page=1',{headers:{Accept:'application/vnd.github+json'}});if(r.ok){iso=(await r.json())[0].commit.committer.date;try{sessionStorage.setItem(K,JSON.stringify({t:Date.now(),d:iso}))}catch(e){}}}catch(e){}
 const d=iso&&new Date(iso);if(!d||isNaN(d))return;
 const p=n=>String(n).padStart(2,'0'),h=d.getHours()%12||12;
 el.textContent='Last updated: '+p(d.getDate())+' '+M[d.getMonth()]+' '+d.getFullYear()+' '+p(h)+':'+p(d.getMinutes())+' '+(d.getHours()<12?'am':'pm');
 el.hidden=false;
})();
(async()=>{
 const ids=Object.keys(TS);
 const fr=await Promise.all(ids.map(id=>raster(frameS(id,id==='frame'?'#888':undefined),36)));
 ids.forEach((id,i)=>{if(fr[i])PIX[id]='url("'+fr[i]+'")'});
 if(PIX.frame)document.documentElement.style.setProperty('--fn',PIX.frame);
 document.querySelectorAll('.node[data-id]').forEach(n=>{const f=PIX[n.dataset.id];if(f)n.style.setProperty('--frame',f)});
 const iv=Object.keys(I).flatMap(id=>[15,19].map(s=>[id,s]));
 const ir=await Promise.all(iv.map(([id,s])=>raster('<svg xmlns="http://www.w3.org/2000/svg" width="'+s+'" height="'+s+'" viewBox="0 0 30 30">'+I[id]+'</svg>',s)));
 iv.forEach(([id,s],i)=>{if(ir[i])ICN[id+s]=ir[i]});
 document.querySelectorAll('svg.pi').forEach(e=>{const s=e.closest('.hd')?19:15,id=e.dataset.ic;if(ICN[id+s])e.outerHTML=ic(id,s)});
 const cb=document.getElementById('campbox');if(PIX.cook)cb.style.setProperty('--frame',PIX.cook);
 const cs=cb.querySelector('svg');if(cs){const s=cs.cloneNode(true);s.setAttribute('xmlns','http://www.w3.org/2000/svg');s.setAttribute('width','22');s.setAttribute('height','22');const p=await raster(s.outerHTML,22);if(p){const im=new Image();im.src=p;im.alt='';im.className='cf';cs.replaceWith(im)}}
 if(cur&&PIX[cur])aside.style.setProperty('--frame',PIX[cur]);
 const oi=Object.keys(LS).filter(id=>LS[id].o);
 const or=await Promise.all(oi.map(id=>raster('<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 16 16">'+LS[id].o(COL[id])+'</svg>',10)));
 oi.forEach((id,i)=>{if(or[i])ORN[id]=or[i]});
 draw();
})();
}
