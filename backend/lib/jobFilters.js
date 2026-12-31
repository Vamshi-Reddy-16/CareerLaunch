function buildJobFilter(query) {
  const filter = {};
  for (const key of ["q", "category", "type", "location"]) {
    if (query[key] !== undefined && (typeof query[key] !== "string" || query[key].length > 120)) {
      throw new TypeError(`${key} must be a string of at most 120 characters.`);
    }
  }
  const term = query.q?.trim();
  if (term) {
    const literal = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    filter.$or = ["title", "company", "skills"].map(field => ({
      [field]: { $regex: literal, $options: "i" },
    }));
  }
  for (const key of ["category", "type", "location"]) {
    const value = query[key]?.trim();
    if (value && value !== "All") filter[key] = value;
  }
  return filter;
}
module.exports = { buildJobFilter };
