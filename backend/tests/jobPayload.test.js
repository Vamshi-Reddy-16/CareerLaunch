const test = require("node:test");
const assert = require("node:assert/strict");
const {jobPayload} = require("../lib/jobPayload");
const complete = {title:" Intern ", company:"Co", category:"AI", location:"HYD", type:"Internship",
  pay:"100", summary:"Role", about:"About"};
test("strips server-owned fields while normalizing valid inputs", ()=>{
  const result=jobPayload({...complete,createdBy:"other",legacyId:9,$set:{title:"bad"},skills:[" Python "]});
  assert.equal(result.title,"Intern"); assert.deepEqual(result.skills,["Python"]);
  assert.equal(Object.hasOwn(result,"createdBy"),false);
  assert.equal(Object.hasOwn(result,"legacyId"),false);
});
test("blocks malformed fields and empty updates",()=>{
  for (const b of [{...complete,type:"Unknown"}, {...complete,skills:[1]}, {...complete,title:" "}]) {
    assert.throws(()=>jobPayload(b),TypeError);
  }
  assert.throws(()=>jobPayload({createdBy:"other"},{partial:true}),TypeError);
  assert.deepEqual(jobPayload({featured:false},{partial:true}),{featured:false});
});
