// Same name, same artist? And is it a CD or vinyl?
const fs=require('fs'); const s=fs.readFileSync(require('path').join(__dirname,'../sleeves.user.js'),'utf8');
const body=s.slice(s.indexOf("'use strict';"), s.indexOf('* 4. Reading the cards')).replace(/\/\* -+ \*\s*$/,'');
const X=new Function('GM',body+';return {judge,buildIndex,buildTaste,makeTaste,pickResult,sameArtist,titleFormat};')({});
const rel=(id,a,t,st)=>({id,m:id+500,a:[a],t,s:st,l:[],stars:0});
const coll=[rel(1,'Goldie','Timeless',['Jungle','Drum n Bass']),rel(2,'Foul Play (2)','Suspected',['Jungle']),rel(3,'Photek','Modus Operandi',['Drum n Bass']),rel(4,'Deep Blue','The Helicopter Tune',['Jungle']),rel(5,'Nirvana','Nevermind',['Grunge'])];
const data={wants:[],coll,labels:[],styles:[['Jungle',.5],['Drum n Bass',.4],['Grunge',.1]],liked:[]}; const ix=X.buildIndex(data,''); let taste=null; try{taste=X.buildTaste(data,'')}catch(e){}
const R=(id,title,style,format)=>({id,title,style,genre:[],label:[],format:[format],master_id:id,uri:'/x'});
const T=[ // title, what Discogs returns, still the same artist?
 ['Goldie - Saturnz Return cd',undefined,true],
 ['Saturnz Return Goldie cd',undefined,undefined],
 ['Goldie Saturnz Return cd',[R(10,'Goldie - Saturnz Return',['Drum n Bass'],'CD')],true],
 ['Jill Jones - Goldie Song cd',[R(11,'Jill Jones - Goldie Song',['Pop Rock'],'CD')],false],
 ['Foul Play - Finest Illusion',[R(12,'Foul Play (2) - Finest Illusion',['Jungle'],'Vinyl')],true],
 ['Foul Play - Rock Night',[R(13,'Foul Play - Rock Night',['Hard Rock'],'CD')],false],
 ['Sounds of the Deep Blue cd',[],false],
 ['Nirvana - All Of Us',[R(14,'Nirvana (2) - All Of Us',['Psychedelic Rock'],'Vinyl')],false],
 ['Makai - Millennium (Photek Remix)',[R(15,'Makai - Millennium',['Drum n Bass'],'Vinyl')],true]];
let bad=0; for(const [t,res,want] of T){const j=X.judge(t,ix); const look=res===undefined?undefined:X.pickResult(t,res); const got=j&&j.by?X.sameArtist(j.by,look,taste):(j?'no check: '+j.tier:'no match'); const ok=want===false?(got===false||got==='no match'):got===want; if(!ok)bad++; console.log(ok?'ok  ':'FAIL',t,'|',got)}
const F=[['Goldie Timeless CD','cd'],['Manix Hardcore Junglism 12"','vinyl'],['Aphex Twin 2LP','vinyl'],['Maxi 45 tours Snap','vinyl'],['FFF - FR028 **Near Mint**',''],['Lot cd en vinyl','both'],['Nas cassette','tape'],['1999 Prince',''],['Top 12 hits',''],['Jungle 12’’ promo','vinyl']];
for(const [t,w] of F){const g=X.titleFormat(t); if(g!==w)bad++; console.log(g===w?'ok  ':'FAIL',t,'|',g||'unknown')}
const only=X.pickResult('FFF - FR028',[R(1,'FFF - FR028',['Breakcore'],'Vinyl')]).f, mixed=X.pickResult('Goldie - Timeless',[R(1,'Goldie - Timeless',['Jungle'],'CD'),R(1,'Goldie - Timeless',['Jungle'],'Vinyl')]).f;
if(only!=='vinyl'||mixed!==''){bad++;console.log('FAIL format from Discogs',only,mixed)} console.log(bad?bad+' wrong':'All good');
