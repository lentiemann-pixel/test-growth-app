export function growth(principal, rate, periods) {
  if (periods < 0) {
    throw new Error("periods must be non-negative");
  }
  return principal * Math.pow(1 + rate, periods);
}
