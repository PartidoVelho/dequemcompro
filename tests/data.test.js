import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const data=JSON.parse(await readFile(new URL('../src/data/organizations.json',import.meta.url),'utf8'));
test('all eight legacy organizations have stable unique ids',()=>{assert.equal(data.length,8);assert.equal(new Set(data.map(x=>x.id)).size,8);assert.ok(data.every(x=>x.legacy));});
test('migrated claims remain pending review and cite sources',()=>{const claims=data.flatMap(x=>x.claims);assert.ok(claims.length>0);assert.equal(new Set(claims.map(x=>x.id)).size,claims.length);for(const c of claims){assert.equal(c.status,'needs-review');assert.ok(c.sources.length);for(const s of c.sources)assert.match(s.url,/^https:\/\//);}});
