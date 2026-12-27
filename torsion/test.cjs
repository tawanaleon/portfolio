const assert = require('node:assert/strict');
const html = require('node:fs').readFileSync(__dirname+'/index.html','utf8');
const code = html.split('<script>')[1].split('const form=')[0];
const solve = require('node:vm').runInNewContext(code+'\nsolve');
const sample = solve(250,4,600,500,.5,-.5);
assert.equal(sample.torque,600);
assert.ok(Math.abs(sample.stiffness-5235.99474)<.0001);
assert.equal(solve(250,4,600,500,-.5,.5).stiffness,sample.stiffness);
assert.equal(solve(250,4,600,500,2,1).stiffness,sample.stiffness);
assert.equal(solve(500,4,600,500,.5,-.5).stiffness,2*sample.stiffness);
for(const bad of [[0,4,600,500,1,0],[1,1.2,600,500,1,0],[1,1,0,500,1,0],
 [1,1,600,-1,1,0],[1,1,600,500,1,1],[1,1,600,500,NaN,1]]) {
  assert.throws(()=>solve(...bad));
}
console.log('11 checks passed');
