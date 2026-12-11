// Amer Karim Electrolysis Lab - Faraday's laws: charge, moles of electrons and the mass deposited (no DOM)
(function (root) {
  'use strict';

  var FARADAY = 96485; // coulombs per mole of electrons

  // Molar masses of the metals and gases the course electrolyses, in g/mol
  var SPECIES = {
    Ag: { molarMass: 107.9, electrons: 1, nameAr: 'فضة' },
    Cu: { molarMass: 63.5, electrons: 2, nameAr: 'نحاس' },
    Zn: { molarMass: 65, electrons: 2, nameAr: 'زنك' },
    Fe: { molarMass: 56, electrons: 3, nameAr: 'حديد (III)' },
    Al: { molarMass: 27, electrons: 3, nameAr: 'ألومنيوم' },
    H2: { molarMass: 2, electrons: 2, nameAr: 'هيدروجين' },
    O2: { molarMass: 32, electrons: 4, nameAr: 'أكسجين' },
    Cl2: { molarMass: 71, electrons: 2, nameAr: 'كلور' }
  };

  function pos(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    if (n <= 0) throw new Error('القيمة ' + name + ' لازم تكون أكبر من صفر');
    return n;
  }
  function real(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    return n;
  }
  function species(key) {
    var k = String(key || '').trim();
    if (!SPECIES[k]) throw new Error('المادة ' + key + ' مش في الجدول');
    return SPECIES[k];
  }

  // Q = I t
  function charge(currentA, seconds) {
    return pos(currentA, 'التيار') * pos(seconds, 'الزمن');
  }
  function timeForCharge(q, currentA) {
    return pos(q, 'الشحنة') / pos(currentA, 'التيار');
  }

  // The number of moles of electrons that charge carries
  function molesElectrons(q) {
    return pos(q, 'الشحنة') / FARADAY;
  }
  function chargeForMolesElectrons(n) {
    return pos(n, 'مولات الإلكترونات') * FARADAY;
  }

  // Faraday's first law: m = Q M / (z F)
  function massDeposited(q, keyOrM, z) {
    var M, electrons;
    if (typeof keyOrM === 'string') { var s = species(keyOrM); M = s.molarMass; electrons = s.electrons; }
    else { M = pos(keyOrM, 'الكتلة المولية'); electrons = pos(z, 'عدد الإلكترونات'); }
    return pos(q, 'الشحنة') * M / (electrons * FARADAY);
  }

  // Faraday's second law: the same charge deposits amounts in the ratio of M/z
  function equivalentMass(key) {
    var s = species(key);
    return s.molarMass / s.electrons;
  }

  // How long the current has to run for a wanted mass
  function timeForMass(massG, key, currentA) {
    var s = species(key);
    var q = pos(massG, 'الكتلة') * s.electrons * FARADAY / s.molarMass;
    return q / pos(currentA, 'التيار');
  }

  // Volume of a gas at STP from the charge: 22.414 L a mole
  function gasVolumeAtSTP(q, key) {
    var s = species(key);
    var n = pos(q, 'الشحنة') * s.molarMass / (s.electrons * FARADAY) / s.molarMass;
    return n * 22.414;
  }

  // What one faraday deposits of each species, for the comparison table the course asks for
  function perFaraday(key) {
    return massDeposited(FARADAY, key);
  }

  var api = {
    FARADAY: FARADAY,
    SPECIES: SPECIES,
    species: species,
    charge: charge,
    timeForCharge: timeForCharge,
    molesElectrons: molesElectrons,
    chargeForMolesElectrons: chargeForMolesElectrons,
    massDeposited: massDeposited,
    equivalentMass: equivalentMass,
    timeForMass: timeForMass,
    gasVolumeAtSTP: gasVolumeAtSTP,
    perFaraday: perFaraday
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Electrolysis = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);