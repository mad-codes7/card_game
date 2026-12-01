import {randomInt} from 'node:crypto';
export const ranks=['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
export function start(r){
 if(r.players.length<2||r.players.length>8) throw Error('Need 2–8 players');
 const cards=Array.from({length:r.decks},(_,d)=>['♠','♥','♣','♦'].flatMap(s=>ranks.map(v=>({id:d+s+v,s,v})))).flat();
 for(let i=cards.length-1;i>0;i--){let j=randomInt(i+1);[cards[i],cards[j]]=[cards[j],cards[i]]}
 r.players.forEach(p=>p.hand=[]);cards.forEach((c,i)=>r.players[i%r.players.length].hand.push(c));
 Object.assign(r,{phase:'play',passes:0,collector:null,reveal:null,turn:0,rank:0,pile:[],last:null,winner:null,event:'Cards dealt',seq:(r.seq||0)+1});
}
export function act(r,id,type,ids=[],claim){
 if(r.phase!=='play'||r.players[r.turn].id!==id)throw Error('Not your turn');
 const p=r.players[r.turn], n=r.players.length;
 if(type==='pass'){
  if(!r.last)throw Error('Lead with a card before passing');
  r.passes=(r.passes||0)+1;r.reveal=null;r.collector=null;r.event=p.name+' passes';r.turn=(r.turn+1)%n;
  if(r.passes>=n-1){const leader=r.players.find(x=>x.id===r.last.id);if(!leader.hand.length){r.phase='end';r.winner=leader.name;r.event=leader.name+' wins'}else{r.last=null;r.passes=0;r.event+=' · new claim open';}}
 }else if(type==='challenge'){
  if(!r.last)throw Error('Nothing to challenge');
  const last=r.last, liar=last.cards.some(c=>c.v!==last.claim), loser=liar?r.players.find(x=>x.id===last.id):p;
  loser.hand.push(...r.pile);r.pile=[];r.last=null;r.passes=0;
  r.event=(liar?'Bluff caught! ':'Honest play! ')+loser.name+' takes the pile.';
  r.reveal=last.cards; r.collector=loser.id; r.turn=r.players.indexOf(loser);
  const winner=r.players.find(x=>!x.hand.length);
  if(winner){r.phase='end';r.winner=winner.name}
 }else if(type==='accept'){if(!r.last||r.players.find(x=>x.id===r.last.id).hand.length)throw Error('No final play');r.phase='end';r.winner=r.players.find(x=>x.id===r.last.id).name;r.event=r.winner+' wins';r.seq++;return;
 }else if(type==='play'){
  if(!ranks.includes(claim))throw Error('Choose a valid claim rank');
  if(r.last){const previous=r.players.find(x=>x.id===r.last.id);if(!previous.hand.length){r.phase='end';r.winner=previous.name;r.event=previous.name+' wins';r.seq++;return}}
  if(!Array.isArray(ids)||ids.length<1||ids.length>4*r.decks||new Set(ids).size!==ids.length)throw Error('Select valid cards');
  const cards=ids.map(i=>p.hand.find(c=>c.id===i));if(cards.some(c=>!c))throw Error('Invalid card');
  p.hand=p.hand.filter(c=>!ids.includes(c.id));r.pile.push(...cards);r.last={id,claim,cards};r.passes=0;
  r.event=p.name+' claims '+cards.length+' × '+claim;r.reveal=null;r.collector=null;r.turn=(r.turn+1)%n;r.rank=ranks.indexOf(claim);
 }else throw Error('Unknown action');
 r.seq++;
}
export function view(r,id){return {code:r.code,host:r.host,decks:r.decks,capacity:r.capacity,phase:r.phase,players:r.players.map(p=>({id:p.id,name:p.name,count:p.hand?.length||0,online:p.online})),hand:r.players.find(p=>p.id===id)?.hand||[],turn:r.players[r.turn]?.id,rank:r.last?.claim||null,passes:r.passes||0,pile:r.pile?.length||0,last:r.last?{id:r.last.id,claim:r.last.claim,count:r.last.cards.length}:null,winner:r.winner,event:r.event,seq:r.seq,reveal:r.reveal||null,collector:r.collector||null}}
