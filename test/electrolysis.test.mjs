import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const E = require("../lib.js");
const close = (got, want, tol, label) =>
  assert.ok(Math.abs(got - want) <= tol, `${label}: got ${got}, expected ${want}`);

test("charge is current times time", () => {
  close(E.charge(2, 300), 600, 1e-12, "2 A for five minutes");
  close(E.timeForCharge(600, 2), 300, 1e-12, "and back to the time");
  assert.throws(() => E.charge(0, 300), /أكبر من صفر/);
});

test("one faraday is 96485 coulombs a mole of electrons", () => {
  close(E.molesElectrons(E.FARADAY), 1, 1e-12, "one faraday");
  close(E.molesElectrons(2 * E.FARADAY), 2, 1e-12, "two faradays");
  close(E.chargeForMolesElectrons(0.5), E.FARADAY / 2, 1e-9, "half a mole of electrons");
});

test("one faraday deposits one equivalent mass of each metal", () => {
  close(E.perFaraday("Ag"), 107.9, 1e-9, "silver, one electron");
  close(E.perFaraday("Cu"), 31.75, 1e-9, "copper, two electrons, so half the molar mass");
  close(E.perFaraday("Al"), 9, 1e-9, "aluminium, three electrons, a third of 27");
  close(E.equivalentMass("Cu"), 31.75, 1e-9, "the equivalent mass itself");
});

test("the same charge deposits masses in the ratio of M over z", () => {
  const q = 5 * E.FARADAY;
  close(E.massDeposited(q, "Ag"), 5 * 107.9, 1e-9, "five faradays of silver");
  close(E.massDeposited(q, "Cu"), 5 * 31.75, 1e-9, "five faradays of copper");
  close(E.massDeposited(q, "Ag") / E.massDeposited(q, "Cu"), 107.9 / 31.75, 1e-12, "the ratio is M over z");
});

test("the time a current needs for a mass comes back out", () => {
  const t = E.timeForMass(1, "Ag", 1);
  close(t, 1 * 1 * E.FARADAY / 107.9, 1e-9, "one gram of silver at one amp");
  close(E.massDeposited(E.charge(1, t), "Ag"), 1, 1e-9, "run that current for that time and one gram comes out");
});

test("gas volume at STP follows the charge", () => {
  close(E.gasVolumeAtSTP(2 * E.FARADAY, "H2"), 22.414, 1e-9, "two faradays give one mole of hydrogen");
  close(E.gasVolumeAtSTP(4 * E.FARADAY, "O2"), 22.414, 1e-9, "four faradays give one mole of oxygen");
});

test("a substance that is not in the table is refused", () => {
  assert.throws(() => E.species("Au"), /مش في الجدول/);
  assert.throws(() => E.massDeposited(1000, "Au"), /مش في الجدول/);
  assert.throws(() => E.timeForMass(1, "Cu", 0), /أكبر من صفر/);
  assert.throws(() => E.charge("abc", 10), /مش رقم/);
});