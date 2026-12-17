const fs=require('fs'); let s=fs.readFileSync(require('path').join(__dirname,'../sleeves.user.js'),'utf8');
// load only the matching logic: everything before part 3
const body=s.slice(s.indexOf("'use strict';"), s.indexOf('* 3. Loading Discogs')).replace(/\/\* -+ \*\s*$/,'');
const {judge,buildIndex,norm}=new Function(body+';return {judge,buildIndex,norm};')();
const R=(a,t)=>({a:[].concat(a),t});
const data={
 wants:[R('Aphex Twin','Selected Ambient Works 85-92'),R('Omni Trio','The Deepest Cut Vol 1'),R('Björk','Début'),R('Various','Drum & Bass Selection 3'),R('Air','Moon Safari'),R('Portishead','Portishead'),R('4hero','Parallel Universe'),R('Led Zeppelin','Led Zeppelin II'),R('The Prodigy','Music For The Jilted Generation'),R('Foul Play (2)','Suspected')],
 coll:[R('Aphex Twin','Drukqs'),R('Goldie','Timeless'),R('Massive Attack','Mezzanine'),R('Nirvana','Nevermind'),R('Beatles, The','Abbey Road'),R('N.W.A','Straight Outta Compton'),R('Queen','Greatest Hits')],
 labels:[{name:'Moving Shadow',artists:['2 Bad Mice','Aquasky','Deep Blue','Dom & Roland','Various','E-Z Rollers']},{name:'Warp Records',artists:['Autechre','Boards Of Canada','LFO']}]};
const ix=buildIndex(data,'Origin Unknown\nLTJ Bukem - Logical Progression');
const T=[
 ['Aphex Twin - Selected Ambient Works 85-92 2LP','want'],['aphex twin selected ambient works cd','want'],
 ['Aphex Twin Selected Ambient Works Volume II','artist'],['Cd APHEX TWIN drukqs','have'],['Aphex Twin Syro vinyl','artist'],
 ['bjork debut cd 1993','want'],['Björk – Homogenic CD','artist'],['Bjorn Borg boxershort',null],
 ['Drum & Bass Selection 3 2xCD','want'],['Drum and Bass Selection 5 cd',null],
 ['Air Max 90 sneakers maat 42',null],['Air - Moon Safari','want'],['Air fryer',null],['Air: 10 000 Hz Legend','artist'],
 ['Portishead - Portishead','want'],['Portishead cd','want'],['Portishead Dummy cd','artist'],
 ['4 Hero Parallel Universe cd',null],['4hero - parallel universe','want'],
 ['Led Zeppelin II lp','want'],['Led Zeppelin IV lp','artist'],['Led zeppelin 2 vinyl','artist'],['Led Zeppelin box','artist'],['Cure t-shirt',null],['Wie wil deze who lamp',null],
 ['Prodigy - Music for the jilted generation','want'],['The Prodigy The Fat of the Land cd','artist'],
 ['Foul Play Suspected cd','want'],['Goldie Timeless CD','have'],['Goldie Hawn dvd film',null],
 ['Nirvana t-shirt maat L',null],['Nirvana in utero cd','artist'],['Nirvana Nevermind vinyl','have'],
 ['The Beatles Abbey Road LP','have'],['beatles help lp','artist'],['NWA Straight outta compton cd','have'],['N.W.A. Efil4zaggin','artist'],
 ['Queen size dekbed',null],['Queen A night at the opera lp','artist'],
 ['2 Bad Mice Bombscare 12"','label'],['Dom and Roland Industry cd','label'],['EZ Rollers cd',null],['E-Z Rollers Dimensions of Sound cd','label'],
 ['Moving Shadow 98.1 compilatie cd','label'],['Boards of Canada Geogaddi','label'],['LFO Frequencies vinyl','label'],
 ['Origin Unknown Valley of the Shadows','want'],['LTJ Bukem presents Logical Progression','want'],['LTJ Bukem Journey inwards cd',null],
 ['Omni Trio - Byte Size Life','artist'],['Nirvana - hoodie maat L',null],['Nike - Short size M',null],
 ['Zwarte jurk Zara',null],['Massive Attack Blue Lines cd','artist'],['Lot 10 cds Radiohead, Massive Attack, Moby','artist'],['Deep blue jeans Levis',null],['Deep Blue sea dvd','label'],
];
let bad=0; for(const [t,e] of T){const j=judge(t,ix); const g=j?j.tier:null; if(g!==e){bad++;console.log('MISMATCH',t,'| got',g,j&&j.why,'| expected',e);} }
console.log(T.length,'titles,',bad,'mismatches');
// speed: large collection and 2000 listings
const big={wants:[],coll:[],labels:[]}; for(let i=0;i<3000;i++) big.coll.push(R('Artist'+i%1500+' Group','Album '+i+' name'));
for(let l=0;l<12;l++) big.labels.push({name:'Label Nr'+l,artists:Array.from({length:250},(_,i)=>'Name'+l+'x'+i+' Crew')});
let t0=Date.now(); const bi=buildIndex(big,''); for(let i=0;i<2000;i++) judge('Artist'+i+' Group - Album '+i+' name cd',bi); console.log('2000 titles in',Date.now()-t0,'ms');
