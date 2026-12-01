import test from 'node:test';import assert from 'node:assert/strict';import {start,act,view} from './game.mjs';
const room=()=>({decks:2,players:[{id:'a',name:'A'},{id:'b',name:'B'}]});
test('deal unique cards and hide opposing hand',()=>{const r=room();start(r);assert.equal(new Set(r.players.flatMap(p=>p.hand.map(c=>c.id))).size,104);assert.equal(view(r,'a').hand.length,52);assert.equal(view(r,'a').players[1].hand,undefined)});
test('reject wrong turn and duplicate cards',()=>{const r=room();start(r);assert.throws(()=>act(r,'b','play',[]));const id=r.players[0].hand[0].id;assert.throws(()=>act(r,'a','play',[id,id]))});
test('caught bluff collects pile',()=>{const r=room();start(r);const c=r.players[0].hand.find(c=>c.v!=='A');act(r,'a','play',[c.id]);act(r,'b','challenge');assert.equal(r.players[0].hand.length,52);assert.equal(r.pile.length,0)});
