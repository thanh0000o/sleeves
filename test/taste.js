const fs=require('fs'); const s=fs.readFileSync(require('path').join(__dirname,'../closet-digger.user.js'),'utf8');
const body=s.slice(s.indexOf("'use strict';"), s.indexOf("  /* ------------------------------------------------------------------ *\n   * 4. Reading the cards"));
const T=new Function('GM',body+';return {judge,buildIndex,makeTaste,buildTaste,tasteScore,queryFor,pickResult,judgeLookup};')({});
const R=(id,m,a,t,st,l,stars=0)=>({id,m,a:[a],t,s:st,l:l.map((n,i)=>({id:n.length*100+i,name:n})),stars});
const coll=[R(1,11,'Goldie','Timeless',['Drum n Bass','Jungle'],['FFRR']),R(2,12,'2 Bad Mice','Bombscare',['Hardcore','Breakbeat'],['Moving Shadow'],5),R(3,13,'Foul Play','Open Your Mind',['Hardcore','Jungle'],['Moving Shadow']),R(4,14,'Acen','Trip II The Moon',['Hardcore','Breakbeat'],['Production House'],5),R(5,15,'SL2','On A Ragga Tip',['Hardcore','Breakbeat'],['XL Recordings']),R(6,16,'The Prodigy','Experience',['Hardcore','Breakbeat'],['XL Recordings']),R(7,17,'Enya','Watermark',['New Age'],['WEA'],1),R(8,18,'LFO','Frequencies',['Bleep','Techno'],['Warp Records']),R(9,19,'Altern 8','Full On',['Hardcore','Techno'],['Network Records'])];
const wants=[R(20,30,'Omni Trio','The Deepest Cut',['Jungle','Drum n Bass'],['Moving Shadow']),R(21,31,'Queen','Jazz',['Pop Rock'],['EMI'])];
const t=T.makeTaste(wants,coll); console.log('styles',t.styles.map(x=>x[0]+' '+x[1].toFixed(2)).join(', ')); console.log('labels',t.labels.map(l=>l.name+' '+l.n).join(', '));
const data={wants,coll,labels:[],styles:t.styles,liked:t.labels.map(l=>({...l,haveN:l.have.length,wantN:l.want.length}))}; const bt=T.buildTaste(data);
const X=(id,title,style,label,year='1992',master_id=0)=>({id,title,style,label,year,master_id,uri:'/r/'+id});
const cases=[
 ['Manix - Hardcore Junglism 12"',[X(100,'Manix - Hardcore Junglism',['Hardcore','Breakbeat'],['Reinforced Records'])],'taste'],
 ['Phil Collins But Seriously cd',[X(101,'Phil Collins - ...But Seriously',['Pop Rock','Soft Rock'],['Virgin'])],null],
 ['Cloud 9 You got me burnin',[X(102,'Cloud 9 - You Got Me Burnin\'',['Hardcore'],['Moving Shadow'])],'label'],
 ['Altern8 full on mask hysteria cd',[X(103,'Altern 8 - Full On.. Mask Hysteria',['Hardcore'],['Network'])],'taste?'],
 ['Goldy timeless cd',[X(104,'Goldie - Timeless',['Jungle'],['FFRR'],'1995',11)],null],
 ['Various jungle hits volume 1 cd',[X(105,'Various - Jungle Hits Volume 1',['Jungle'],['Jamaica Street'])],'taste'],
 ['Iets helemaal anders cd',[X(106,'Nebula II - Seance',['Hardcore'],['Reinforced Records'])],null],
 ['Techno compilatie best of techno cd',[X(107,'Various - Best Of Techno',['Techno','Hardcore','Trance','Hard Trance'],['Profile'])],'?'],
 ['Nebula II Atheama white label',[X(108,'Nebula II - Seance',['Hardcore','Breakbeat'],['Reinforced Records'])],'taste'],
 ['Music for the jilted generation lp',[X(109,'The Prodigy - Music For The Jilted Generation',['Breakbeat','Techno'],['XL Recordings'])],'label'],
 ['The Psychedelic Furs lp',[X(110,'The Psychedelic Furs - The Psychedelic Furs',['New Wave','Post-Punk'],['XL Recordings'])],null],
];
for(const [title,res,e] of cases){const f=T.pickResult(title,res);const j=T.judgeLookup(f,bt);const g=j?j.tier:null;console.log(g===e?'ok ':(String(e).includes('?')?'info':'FAIL'),title,'|',T.queryFor(title),'|',g,j?j.why:'')}
for(const q of ['Neil Diamond – The Neil Diamond Show ( 3x Vinyl Album Lp)','🪩 Donna Summer – Bad Girls (2x Vinyl Album Lp)','Prince (The Hits) cd','Lot 10 cds techno','K3','Cd','1999 Prince','New Order Technique lp nieuw','Zwarte jurk Zara']) console.log('query',q,'=>',JSON.stringify(T.queryFor(q)));
console.log('empty Discogs', T.makeTaste([],[]));
