import test from 'node:test';import assert from 'node:assert/strict';import {start,act,view} from './game.mjs';
const room=()=>({decks:2,players:[{id:'a',name:'A'},{id:'b',name:'B'}]});
test('deal unique cards and hide opposing hand',()=>{const r=room();start(r);assert.equal(new Set(r.players.flatMap(p=>p.hand.map(c=>c.id))).size,104);assert.equal(view(r,'a').hand.length,52);assert.equal(view(r,'a').players[1].hand,undefined)});
test('reject wrong turn and duplicate cards',()=>{const r=room();start(r);assert.throws(()=>act(r,'b','play',[]));const id=r.players[0].hand[0].id;assert.throws(()=>act(r,'a','play',[id,id],'A'))});
test('caught bluff collects pile',()=>{const r=room();start(r);const c=r.players[0].hand.find(c=>c.v!=='A');act(r,'a','play',[c.id],'A');act(r,'b','challenge');assert.equal(r.players[0].hand.length,52);assert.equal(r.pile.length,0)});

test('free claim and pass close a full round',()=>{const r=room();start(r);const id=r.players[0].hand[0].id;act(r,'a','play',[id],'K');assert.equal(r.last.claim,'K');act(r,'b','pass');assert.equal(r.turn,0);assert.equal(r.last,null);assert.equal(r.pile.length,1)});
test('invalid claim rejected without mutation',()=>{const r=room();start(r);assert.throws(()=>act(r,'a','play',[r.players[0].hand[0].id],'joker'));assert.equal(r.pile.length,0)});
