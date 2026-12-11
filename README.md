# Amer Karim - Electrolysis Lab

Faraday's laws of electrolysis as a working page: the charge a current delivers, the moles of electrons
it carries, the mass it deposits of each metal on the course sheet, the time a wanted mass needs, and
the volume of gas at STP.

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the
tests cannot drift apart.

## What it does

- **Q = I t**, with the moles of electrons that charge carries at F = 96485 C/mol.
- **m = Q M / (z F)** for silver (z = 1), copper and zinc (z = 2), iron and aluminium (z = 3), with the
  molar mass and the electron count shown next to the answer.
- **The time** a given current needs to deposit a wanted mass, in seconds, minutes and hours.
- **Gas volume at STP** for hydrogen, oxygen and chlorine, 22.414 L a mole.
- **The comparison table** the course asks for: what one faraday deposits of each metal, so the ratio
  M/z is visible.
- Refusals: a substance that is not in the table, a zero current or time, and text that is not a number
  all raise a clear message instead of a made-up answer.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`.

## Files

- `lib.js` - the species table and every calculation, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/electrolysis.test.mjs` - the suite.

## License

MIT, Amer Karim.