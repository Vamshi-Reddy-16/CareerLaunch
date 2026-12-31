const DEMO_JWT_SECRET = "careerlaunch_super_secret_jwt_key_2026";
function productionMode(env=process.env) { return env.NODE_ENV === "production"; }
function jwtSecret(env=process.env) {
  const value = env.JWT_SECRET;
  if (productionMode(env) && (!value || value.trim().length < 32 ||
      value === DEMO_JWT_SECRET || value === "your_jwt_secret_key_here")) {
    throw new Error("Production requires a unique JWT_SECRET of at least 32 characters.");
  }
  return value || DEMO_JWT_SECRET;
}
function assertDemoSeedAllowed(env=process.env) {
  if (productionMode(env)) throw new Error("Demo account seeding is disabled in production.");
}
function requireDemoRole(user, expectedRole) {
  if (user && user.role !== expectedRole) throw new Error("Demo account email conflicts with an existing role; no role was changed.");
}
module.exports={productionMode,jwtSecret,assertDemoSeedAllowed,requireDemoRole};
