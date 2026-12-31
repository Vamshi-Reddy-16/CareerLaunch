const test = require("node:test");
const assert = require("node:assert/strict");
const { buildJobFilter } = require("../lib/jobFilters");

test("treats regex syntax literally rather than executing user patterns", () => {
  const filter = buildJobFilter({ q: "C++ (.*)" });
  const pattern = filter.$or[0].title.$regex;
  assert.equal(new RegExp(pattern, "i").test("C++ (.*)"), true);
  assert.equal(new RegExp(pattern, "i").test("C anything"), false);
});
test("rejects operators, duplicate parameters and oversized queries", () => {
  for (const query of [{ category: {$ne: ""} }, { q: ["a", "b"] }, { q: "x".repeat(121) }]) {
    assert.throws(() => buildJobFilter(query), TypeError);
  }
});
test("ignores empty or All selection and trims exact filters", () => {
  assert.deepEqual(buildJobFilter({ q: "  ", category: "All", location: " Hyderabad " }),
    {location: "Hyderabad"});
});
