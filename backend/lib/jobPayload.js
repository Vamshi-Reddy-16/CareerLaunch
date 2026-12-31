const REQUIRED = ["title", "company", "category", "location", "type", "pay", "summary", "about"];
const TEXT = [...REQUIRED, "color", "posted"];
const LISTS = ["responsibilities", "requirements", "skills"];
function jobPayload(body, { partial = false } = {}) {
  if (!body || typeof body !== "object" || Array.isArray(body)) throw new TypeError("Job fields must be an object.");
  const payload = {};
  for (const key of TEXT) {
    if (!Object.hasOwn(body, key)) {
      if (!partial && REQUIRED.includes(key)) throw new TypeError(`${key} is required.`);
      continue;
    }
    const value = body[key];
    if (typeof value !== "string" || !value.trim()) throw new TypeError(`${key} must be a nonempty string.`);
    payload[key] = value.trim();
  }
  if (payload.type && !["Internship", "Full-time", "Part-time"].includes(payload.type)) {
    throw new TypeError("Invalid job type.");
  }
  for (const key of LISTS) {
    if (!Object.hasOwn(body, key)) continue;
    if (!Array.isArray(body[key]) || body[key].some(value => typeof value !== "string" || !value.trim())) {
      throw new TypeError(`${key} must contain only nonempty strings.`);
    }
    payload[key] = body[key].map(value => value.trim());
  }
  if (Object.hasOwn(body, "featured")) {
    if (typeof body.featured !== "boolean") throw new TypeError("featured must be a boolean.");
    payload.featured = body.featured;
  }
  if (partial && !Object.keys(payload).length) throw new TypeError("No editable job fields provided.");
  return payload;
}
module.exports = { jobPayload };
