import test from "node:test";
import assert from "node:assert/strict";
import { isValidEmail } from "../utils/validation.js";

test("accepts a valid email address", () => {
  assert.equal(isValidEmail("user@example.com"), true);
});

test("rejects an invalid email address", () => {
  assert.equal(isValidEmail("invalid-email"), false);
});

test("accepts email with surrounding spaces", () => {
  assert.equal(isValidEmail(" user@example.com "), true);
});

test("rejects null values", () => {
  assert.equal(isValidEmail(null), false);
});
