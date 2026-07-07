import { test } from "node:test";
import assert from "node:assert/strict";
import { growth } from "./index.js";

test("growth compounds a principal over periods", () => {
  assert.equal(growth(100, 0.1, 2), 121.00000000000001);
});

test("growth with zero periods returns the principal", () => {
  assert.equal(growth(100, 0.1, 0), 100);
});

test("growth throws for negative periods", () => {
  assert.throws(() => growth(100, 0.1, -1));
});

test("growth with a zero rate returns the principal regardless of periods", () => {
  assert.equal(growth(100, 0, 5), 100);
});
