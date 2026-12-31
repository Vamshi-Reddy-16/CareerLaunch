const test=require("node:test");
const assert=require("node:assert/strict");
const {jwtSecret,assertDemoSeedAllowed,requireDemoRole}=require("../lib/runtimeConfig");
test("production requires configured secret and blocks demo seeding",()=>{
  assert.throws(()=>jwtSecret({NODE_ENV:"production"}));
  assert.throws(()=>jwtSecret({NODE_ENV:"production",JWT_SECRET:"careerlaunch_super_secret_jwt_key_2026"}));
  const secret="a-different-example-secret-of-at-least-32";
  assert.equal(jwtSecret({NODE_ENV:"production",JWT_SECRET:secret}),secret);
  assert.throws(()=>assertDemoSeedAllowed({NODE_ENV:"production"}));
  assert.doesNotThrow(()=>assertDemoSeedAllowed({NODE_ENV:"development"}));
});
test("role conflicts cannot silently promote existing accounts",()=>{
  const user={role:"student"};
  assert.throws(()=>requireDemoRole(user,"admin"));
  assert.equal(user.role,"student");
  assert.doesNotThrow(()=>requireDemoRole(user,"student"));
});
