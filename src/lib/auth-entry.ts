// Sign Up and Sign In are entered through "Get Started". This is kept in memory only, so a
// reload that tries to reopen one of those screens goes back to onboarding instead.
let started = false;

export function startAuth() {
  started = true;
}

export function hasStartedAuth() {
  return started;
}
