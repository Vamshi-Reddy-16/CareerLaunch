const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
test("public health response and connection logging omit raw database URI",()=>{
  const source=fs.readFileSync(path.join(__dirname,"..","server.js"),"utf8");
  const route=source.slice(source.indexOf('app.get("/api/health"'),source.indexOf("// ================= AUTHENTICATION"));
  assert.doesNotMatch(route,/MONGODB_URI/);
  assert.match(route,/degraded/);
  const connection=source.slice(source.indexOf("// MongoDB connection"),source.indexOf("// ================= HEALTH CHECK"));
  assert.equal((connection.match(/MONGODB_URI/g)||[]).length,1);
});
