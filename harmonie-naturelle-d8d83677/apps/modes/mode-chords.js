"use strict";

(function registerModeChordAnalysis(globalScope) {
  const IGNORED_CONSEQUENT_CHORDS = new Set([
    // Restored catalogue choices remain selectable without replacing the
    // previously validated consequential chords in the modal tables.
    "6", "add11",
    "sus2", "sus4", "7no3", "9no3", "add9", "madd9", "madd11", "smadd11",
  ]);
  const MINOR_MAJOR_FUNCTION_DEGREES = new Set([0, 3, 4]);
  const AUGMENTED_CHORDS = new Set(["#5", "maj7#5"]);
  const DIMINISHED_CHORDS = new Set(["mb5", "smb5", "m7b5"]);

  function gcd(first, second) {
    let a = first < 0n ? -first : first;
    let b = second < 0n ? -second : second;
    while (b !== 0n) [a, b] = [b, a % b];
    return a;
  }

  function parseRatio(value) {
    const match = String(value ?? "").trim().match(/^(\d+)\s*\/\s*(\d+)$/);
    if (!match) return null;
    const numerator = BigInt(match[1]);
    const denominator = BigInt(match[2]);
    return numerator && denominator ? { numerator, denominator } : null;
  }

  function reduceRatio({ numerator, denominator }) {
    const divisor = gcd(numerator, denominator);
    return { numerator: numerator / divisor, denominator: denominator / divisor };
  }

  function normalizeOctave(ratio) {
    let { numerator, denominator } = reduceRatio(ratio);
    while (numerator < denominator) numerator *= 2n;
    while (numerator >= denominator * 2n) denominator *= 2n;
    return reduceRatio({ numerator, denominator });
  }

  function ratioString(ratio) {
    return `${ratio.numerator}/${ratio.denominator}`;
  }

  function multiplyRatios(first, second) {
    const a = parseRatio(first);
    const b = parseRatio(second);
    if (!a || !b) return null;
    return ratioString(normalizeOctave({
      numerator: a.numerator * b.numerator,
      denominator: a.denominator * b.denominator,
    }));
  }

  function divideRatios(first, second) {
    const a = parseRatio(first);
    const b = parseRatio(second);
    if (!a || !b) return null;
    return ratioString(normalizeOctave({
      numerator: a.numerator * b.denominator,
      denominator: a.denominator * b.numerator,
    }));
  }

  function normalizedVariantRatios(chord, variant) {
    const isRootless = Boolean(chord?.hiddenFundamental || chord?.functionDegrees);
    const anchor = isRootless
      ? variant?.tonicAnchorRatio ?? variant?.pitchRatios?.[0] ?? "1/1"
      : "1/1";
    return (variant?.pitchRatios ?? [])
      .map((ratio) => divideRatios(ratio, anchor))
      .filter(Boolean);
  }

  function chordPitchSet(degreeRatio, chord, variant) {
    return new Set(normalizedVariantRatios(chord, variant)
      .map((ratio) => multiplyRatios(degreeRatio, ratio))
      .filter(Boolean));
  }

  function isStrictSubset(first, second) {
    return first.size < second.size && [...first].every((value) => second.has(value));
  }

  function chordQuality(chordNames) {
    if (chordNames.some((name) => AUGMENTED_CHORDS.has(name))) return "augmented";
    if (chordNames.some((name) => DIMINISHED_CHORDS.has(name))) return "diminished";
    if (chordNames.some((name) => /^(?:m|sm)/.test(name) && !/^maj/.test(name))) return "minor";
    return "major";
  }

  function combineAugmentedSixths(candidates) {
    const french = candidates.find((candidate) => candidate.name === "Fr+6");
    const german = candidates.find((candidate) => candidate.name === "Ger+6");
    if (!french || !german) return candidates;
    const combined = {
      ...french,
      menuIndex: Math.min(french.menuIndex, german.menuIndex),
      name: "Fr/Ger+6",
      pitchCount: Math.max(french.pitchCount, german.pitchCount),
      sourceNames: ["Fr+6", "Ger+6"],
    };
    return candidates.filter((candidate) => candidate !== french && candidate !== german).concat(combined);
  }

  function selectConsequentCandidates(candidates) {
    const unique = [];
    const seen = new Set();
    candidates.forEach((candidate) => {
      const key = `${candidate.name}|${[...candidate.pitchSet].sort().join("|")}`;
      if (seen.has(key)) return;
      seen.add(key);
      unique.push(candidate);
    });
    const maximal = unique.filter((candidate) => !unique.some((other) => (
      candidate !== other && isStrictSubset(candidate.pitchSet, other.pitchSet)
    )));
    return combineAugmentedSixths(maximal).sort((first, second) => (
      second.pitchCount - first.pitchCount
      || first.menuIndex - second.menuIndex
      || first.variantIndex - second.variantIndex
    ));
  }

  // Niveaux d'accords du Tableau (lot v85, Simon, 8 novembre 2026, 16 h 40) : 1 = triades; 2 = triades et accords avec
  // ajout (6, add…), les accords de sixte d'abord; 3 = accords de 7e et plus (accords conséquents, comme avant).
  // Un degré sans accord du niveau choisi garde celui du niveau inférieur (les triades restent candidates).
  const SUSPENDED_CHORDS = new Set(["sus2", "sus4", "7no3", "9no3"]);
  const SEVENTH_LIKE_ADDED = new Set(["Fr+6", "Ger+6"]);

  function levelAllows(level, name, columnIndex) {
    if (level >= 3) return !IGNORED_CONSEQUENT_CHORDS.has(name);
    if (SUSPENDED_CHORDS.has(name)) return false;
    if (columnIndex === 0) return true;
    return level === 2 && (columnIndex === 1 || columnIndex === 2) && !SEVENTH_LIKE_ADDED.has(name);
  }

  // DÉBUT : accords des fiches du Traité (généré par scripts/generate-traite-fiche-chords.mjs)
  const TRAITE_FICHE_CHORDS = new Map([["Lydien L5",[["maj9#11"],null,["m9"],null,["maj7"],["m9"],["m"]]],["Lydien L7",[["add#11"],null,["m7"],["smb5"],["M"],["m6"],null]],["Lydien L11",[["add#11"],null,["m7"],null,["M"],["m9"],null]],["Lydien L11 v11/6",[["add#11"],null,null,null,null,["m7"],null]],["Lydien L11 v45/32 + v11/6",[["add#11"],null,null,null,null,["m7"],null]],["Ionien L5",[["maj9"],null,["m7"],["maj9#11"],["M"],["m9"],null]],["Ionien L11 v11/6",[["add9"],null,null,["add#11"],null,["m7"],null]],["Mixolydien L7",[["9"],null,["m7b5"],["maj9"],["sm6"],["m7b9"],null]],["Dorien L7m",[["m6"],null,["add#11"],null,["m"],["smb5"],null]],["Dorien L7sm",[["sm6"],null,null,["9"],["sm"],["m7b5"],null]],["Dorien L11m v11/10",[["m6"],null,["add#11"],null,null,["smb5"],null]],["Éolien L5",[["m9"],null,["maj7"],["m9"],["m"],["maj9#11"],null]],["Éolien L7sm",[["smadd9"],null,null,["smadd9"],["sm"],null,null]],["Éolien L13sm",[["smadd9"],null,null,null,["sm"],null,null]],["Éolien L11m v11/10",[["m7"],null,["M"],["m9"],null,["add#11"],null]],["Phrygien L7m",[["m7b9"],null,["7"],["m9"],["mb5"],["maj9"],null]],["Phrygien L7sm",[["smaddb9"],null,null,["smadd9"],["smb5"],null,null]],["Phrygien L13sm",[["smaddb9"],null,null,null,["smb5"],null,null]],["Phrygien L5 v16/15",[["m7"],["maj9#11"],["M"],["m9"],null,["maj9"],null]],["Phrygien L13sm v13/12",[["sm"],null,null,null,null,null,null]],["Phrygien L13sm v13/12 + v14/9",[["sm"],null,null,["smadd9"],null,null,null]],["Locrien L7m",[["m7b5"],null,["sm6"],["m7b9"],null,["9"],null]],["Locrien L7m v16/15",[["m7b5"],["maj9"],["sm6"],["m7b9"],null,["9"],null]],["Locrien L7sm",[["smb5"],null,["m6"],["smaddb9"],["add#11"],null,null]],["Lydien ♯5 L5",[["maj7#5"],null,["add9"],null,null,["m(maj9)"],["m"]]],["Lydien ♭7 L11",[["9#11"],null,["m7b5"],null,["sm6"],["m7b9"],null]],["Lydien ♭7 L7 v45/32",[["9","add#11"],null,["m7b5"],null,["sm6"],["m7b9"],null]],["Mineur mélodique L5",[["m(maj9)"],null,["maj7#5"],["add#11"],["M"],null,null]],["Mineur mélodique L7sm",[["sm6"],null,null,["9"],["M"],["m7b5"],null]],["Mineur mélodique L7m v12/7 + v27/14",[["m6"],null,null,null,null,["smb5"],null]],["Mineur mélodique L11m v11/10",[["m(maj7)"],null,["#5"],["add#11"],null,null,null]],["Mineur mélodique L11m v11/6",[["madd9"],null,null,["add#11"],null,null,null]],["Mineur mélodique L11m v11/10 + v11/6",[["m"],null,null,["add#11"],null,null,null]],["Mineur mélodique L11sm v11/6",[["sm6"],null,null,["9#11"],null,["m7b5"],null]],["Mixolydien ♭6 L5",[["add9"],null,null,["m(maj9)"],["m"],["maj7#5"],null]],["Mixolydien ♭6 L7",[["9"],null,["m7b5"],["smadd9"],["sm6"],null,null]],["Mixolydien ♭6 L13",[["9b13"],null,["m7b5"],null,["sm6"],null,null]],["Dorien ♭2 L7sm",[["smaddb9","sm6"],null,null,["9"],["smb5"],["m7b5"],null]],["Dorien ♭2 L13sm v13/12",[["sm6"],null,null,["9b13"],null,["m7b5"],null]],["Locrien 2 L7m",[["m7b5"],null,["sm6"],["m7b9"],null,["9"],null]],["Locrien 2 L7sm",[["smb5"],null,["m6"],["smaddb9"],null,null,null]],["Locrien 2 L11m v11/10",[["m7b5"],null,["sm6"],["m7b9"],null,["9#11"],null]],["Locrien ♭4 L13m",[["m7b5"],null,["sm6"],null,null,["9b13"],null]],["Locrien ♭4 L13m v16/15",[["m7b5"],null,["sm6"],null,null,["9b13"],null]],["Ionien ♯5 L5",[["maj7#5"],null,["M"],["maj7#11"],null,["m(maj9)"],null]],["Dorien ♯4 L11sm",[["sm6"],null,null,null,["sm"],["m7b5"],null]],["Dorien ♯4 L7sm v45/32",[["sm6"],null,null,null,["sm"],["m7b5"],null]],["Mineur harmonique L5",[["m(maj9)"],null,["maj7#5"],["m9"],["M"],["maj7#11"],null]],["Mineur harmonique L7sm",[["smadd9"],null,null,["smadd9"],["M"],null,null]],["Mineur harmonique L13sm",[["smadd9"],null,null,null,["M"],null,null]],["Mineur harmonique L11m v11/10",[["m(maj7)"],null,["#5"],["m9"],null,["add#11"],null]],["Mineur harmonique L11sm v11/6",[["smadd9"],null,null,["smadd9"],null,null,null]],["Mineur harmonique L13m",[["m(maj9)"],null,["maj7#5"],null,["M"],null,null]],["Mineur harmonique L13m v11/10",[["m(maj7)"],null,["#5"],null,null,null,null]],["Phrygien 3 L7",[["7"],null,["mb5"],["smadd9"],["smb5"],null,null]],["Phrygien 3 L13",[["7b13"],null,["mb5"],null,["smb5"],null,null]],["Phrygien 3 L5 v16/15",[["M"],["maj7#11"],null,["m(maj9)"],null,["maj7#5"],null]],["Phrygien 3 L7 v8/5 + v9/5",[["M"],null,null,["m(maj9)"],["mb5"],["maj7#5"],null]],["Phrygien 3 L13 v13/12",[["7b13"],null,["mb5"],null,null,null,null]],["Phrygien 3 L13 v13/12 + v14/9",[["7"],null,["mb5"],["smadd9"],null,null,null]],["Phrygien 3 L13 v13/12 + v8/5 + v9/5",[["M"],null,null,["m(maj9)"],null,["maj7#5"],null]],["Lydien ♭3 L5",[["m(maj9)"],null,["maj7#5"],null,["maj7"],null,["m"]]],["Lydien ♭3 L11sm",[["sm6"],null,null,null,["M"],["m7b5"],null]],["Lydien ♭3 L7sm v45/32",[["sm6"],null,null,null,["maj7"],["m7b5"],["m"]]],["Lydien ♭3 L11m v45/32 + v11/6",[["madd9"],null,null,null,null,null,null]],["Lydien ♭3 L11sm v11/6",[["sm6"],null,null,null,null,["m7b5"],null]],["Lydien ♭3 L11sm v45/32 + v11/6",[["sm6"],null,null,null,null,["m7b5"],null]],["Majeur harmonique L5",[["maj9"],null,["m7"],["m(maj9)"],["M"],["maj7#5"],null]],["Majeur harmonique L7",[["maj9"],null,["m7"],["smadd9"],["M"],null,null]],["Majeur harmonique L13",[["addb6"],null,["m7"],null,["M"],null,null]],["Majeur harmonique L11 v11/6",[["add9"],null,null,["smadd9"],null,null,null]],["Mixolydien ♭2 L7",[["7"],null,["mb5"],["maj9"],["smb5"],["m7b9"],null]],["Mixolydien ♭2 L13 v13/12",[["7"],null,["mb5"],["addb6"],null,["m7b9"],null]],["Phrygien ♭4 L13m",[["m7b9"],null,["7"],null,["mb5"],["addb6"],null]],["Phrygien ♭4 L13m v16/15",[["m7"],null,["M"],null,null,["addb6"],null]],["Mineur harmonique ♯4 L5",[["m(maj9)"],null,["maj7#5"],null,["maj7"],["maj7#11"],["m"]]],["Mineur harmonique ♯4 L11sm",[["smadd9"],null,null,null,["M"],null,null]],["Mineur harmonique ♯4 L13sm",[["smadd9"],null,null,null,["M"],null,null]],["Mineur harmonique ♯4 L7sm v45/32",[["smadd9"],null,null,null,["maj7"],null,["m"]]],["Mineur harmonique ♯4 L11sm v11/6",[["smadd9"],null,null,null,null,null,null]],["Mineur harmonique ♯4 L11sm v45/32 + v11/6",[["smadd9"],null,null,null,null,null,null]],["Mineur harmonique ♯4 L13m v45/32",[["m(maj9)"],null,["maj7#5"],null,["maj7"],null,["m"]]],["Mineur harmonique ♯4 L13sm v45/32",[["smadd9"],null,null,null,["maj7"],null,["m"]]],["Double harmonique majeur L7",[["maj7"],null,["m"],["smadd9"],null,null,null]],["Double harmonique majeur L13",[["addb6"],null,["m"],null,null,null,null]],["Double harmonique majeur L5 v16/15",[["maj7"],["maj7#11"],["m"],["m(maj9)"],null,["maj7#5"],null]],["Double harmonique majeur L7 v8/5",[["maj7"],null,["m"],["m(maj9)"],null,["maj7#5"],null]],["Double harmonique majeur L11 v11/6",[["M"],null,null,["smadd9"],null,null,null]],["Double harmonique majeur L13 v13/12",[["addb6"],null,["m"],null,null,null,null]],["Double harmonique majeur L13 v16/15",[["addb6"],null,["m"],null,null,null,null]],["Double harmonique majeur L13 v13/12 + v14/9",[["maj7"],null,["m"],["smadd9"],null,null,null]],["Double harmonique majeur L13 v13/12 + v8/5",[["maj7"],null,["m"],["m(maj9)"],null,["maj7#5"],null]],["Double harmonique majeur L13 v13/12 + v14/9 + v11/6",[["M"],null,null,["smadd9"],null,null,null]],["Éolien ♯4 L5",[["m9"],null,["maj7"],null,["m(maj7)"],["maj9#11"],["#5"]]],["Éolien ♯4 L11sm",[["smadd9"],null,null,null,["sm"],null,null]],["Éolien ♯4 L13sm",[["smadd9"],null,null,null,["sm"],null,null]],["Éolien ♯4 L7sm v45/32",[["smadd9"],null,null,null,["sm"],null,null]],["Éolien ♯4 L13sm v45/32",[["smadd9"],null,null,null,["sm"],null,null]],["Napolitain mineur L7m",[["maddb9","m(maj7)"],null,["#5"],["m9"],null,["maj7"],null]],["Napolitain mineur L7sm",[["smaddb9"],null,null,["smadd9"],null,null,null]],["Napolitain mineur L13sm",[["smaddb9"],null,null,null,null,null,null]],["Napolitain mineur L5 v16/15",[["m(maj7)"],["maj9#11"],["#5"],["m9"],null,["maj7"],null]],["Napolitain mineur L11sm v11/6",[["smaddb9"],null,null,["smadd9"],null,null,null]],["Napolitain mineur L13m",[["maddb9","m(maj7)"],null,["#5"],null,null,null,null]],["Napolitain mineur L13m v16/15",[["m(maj7)"],null,["#5"],null,null,null,null]],["Napolitain mineur L13sm v13/12",[["sm"],null,null,null,null,null,null]],["Napolitain mineur L13sm v13/12 + v14/9",[["sm"],null,null,["smadd9"],null,null,null]],["Napolitain mineur L13sm v13/12 + v14/9 + v11/6",[["sm"],null,null,["smadd9"],null,null,null]],["Lydien dominant ♭6 L5",[["add#11"],null,null,null,["m(maj7)"],["maj7#5"],["#5"]]],["Lydien dominant ♭6 L11",[["9#11"],null,["m7b5"],null,["sm6"],null,null]],["Lydien dominant ♭6 L13",[["9#11","9b13"],null,["m7b5"],null,["sm6"],null,null]],["Lydien dominant ♭6 L7 v45/32",[["9","add#11"],null,["m7b5"],null,["sm6"],null,null]],["Lydien dominant ♭6 L11 v8/5 + v9/5",[["add#11"],null,null,null,["m"],["maj7#5"],null]],["Lydien dominant ♭6 L13 v45/32",[["9b13","add#11"],null,["m7b5"],null,["sm6"],null,null]],["Napolitain majeur L7m",[["maddb9","m(maj7)"],null,["#5"],["add#11"],null,null,null]],["Napolitain majeur L7sm",[["smaddb9","sm6"],null,null,["9"],null,["m7b5"],null]],["Napolitain majeur L5 v16/15",[["m(maj7)"],["maj7#5"],["#5"],["add#11"],null,null,null]],["Napolitain majeur L7m v16/15 + v12/7 + v27/14",[["m6"],null,null,null,null,["smb5"],null]],["Napolitain majeur L11m v11/6",[["maddb9"],null,null,["add#11"],null,null,null]],["Napolitain majeur L11m v16/15 + v11/6",[["m"],["maj7#5"],null,["add#11"],null,null,null]],["Napolitain majeur L11sm v11/6",[["smaddb9","sm6"],null,null,["9#11"],null,["m7b5"],null]],["Napolitain majeur L13sm v13/12",[["sm6"],null,null,["9b13"],null,["m7b5"],null]],["Napolitain majeur L13sm v13/12 + v11/6",[["sm6"],null,null,["9#11"],null,["m7b5"],null]],["Demi-diminué ♭4 L13m",[["m7b5"],null,["sm6"],null,null,["9b13"],null]],["Lydien ♭6 L5",[["maj9#11"],null,["m9"],null,["maj7"],["maj7#5"],["m"]]],["Lydien ♭6 L11",[["add#11"],null,["m7"],null,["M"],null,null]],["Lydien ♭6 L13",[["add#11","addb6"],null,["m7"],null,["M"],null,null]],["Lydien ♭6 L7 v45/32",[["maj9#11"],null,["m9"],null,["maj7"],null,["m"]]],["Lydien ♭6 L11 v11/6",[["add#11"],null,null,null,null,null,null]],["Lydien ♭6 L11 v8/5",[["add#11"],null,["m7"],null,["M"],["maj7#5"],null]],["Lydien ♭6 L11 v45/32 + v11/6",[["add#11"],null,null,null,null,null,null]],["Lydien ♭6 L13 v45/32",[["maj9#11","addb6"],null,["m9"],null,["maj7"],null,["m"]]],["Ionien ♭2 L7",[["maj7"],null,["m"],["maj9#11"],null,["m9"],null]],["Ionien ♭2 L5 v16/15",[["maj7"],["maj7#5"],["m"],["maj9#11"],null,["m9"],null]],["Ionien ♭2 L11 v11/6",[["M"],null,null,["add#11"],null,["m7"],null]],["Ionien ♭2 L11 v16/15 + v11/6",[["M"],["maj7#5"],null,["add#11"],null,["m7"],null]],["Ionien ♭2 L13 v13/12",[["maj7"],null,["m"],["maj9#11"],null,["m9"],null]],["Ionien ♭2 L13 v13/12 + v11/6",[["M"],null,null,["add#11"],null,["m7"],null]],["Éolien ♭4 L13m",[["m9"],null,["maj7"],null,["m"],["maj9#11"],null]],["Éolien ♭4 L13m v11/10",[["m7"],null,["M"],null,null,["add#11"],null]]]);
  // FIN : accords des fiches du Traité

  // Lot v139 (écart 1) : pour un mode qui a sa fiche au Traité 261205 (niveaux 1 et 2), les accords par degré sont
  // ceux de la fiche, tels quels. Chaque accord est placé avec la forme du catalogue dont toutes les notes sont dans
  // le mode; un accord de fiche qu'aucune forme ne place est laissé de côté (signalé par le contrôle).
  function traiteFicheChords(mode, chordData) {
    const fiche = TRAITE_FICHE_CHORDS.get(mode?.label);
    if (!fiche || !chordData?.chords) return null;
    const modeRatios = new Set(mode.ratios.slice(0, 7));
    const menuOrder = (chordData.columns ?? []).flatMap((column) => column.names);
    return fiche.map((names, degreeIndex) => {
      if (!names?.length) return null;
      const degreeRatio = mode.ratios[degreeIndex];
      const candidates = names.map((name) => {
        const chord = chordData.chords[name];
        const variantIndex = (chord?.variants ?? []).findIndex((variant) => {
          const pitchSet = chordPitchSet(degreeRatio, chord, variant);
          return pitchSet.size && [...pitchSet].every((ratio) => modeRatios.has(ratio));
        });
        if (variantIndex < 0) return null;
        const pitchSet = chordPitchSet(degreeRatio, chord, chord.variants[variantIndex]);
        return { menuIndex: menuOrder.indexOf(name), name, pitchCount: pitchSet.size, pitchSet, sourceNames: [name], variantIndex };
      }).filter(Boolean);
      if (!candidates.length) return null;
      const chordNames = candidates.map((candidate) => candidate.name);
      return { candidates, chordNames, degreeIndex, degreeRatio, quality: chordQuality(chordNames), fromTraite: true };
    }).filter(Boolean);
  }

  // Niveau 3 (Simon, 9 novembre 2026, 12 h 29) : un degré sans accord de 7e prend celui du niveau 2 (ex. Ionien V = 6);
  // s'il n'en a pas non plus, celui du niveau 1. Niveau 2 : un degré sans ajout garde sa triade (niveau 1).
  function analyzeModeChords(mode, chordData, level = 3) {
    if (level >= 3) {
      const fromTraite = traiteFicheChords(mode, chordData);
      if (fromTraite) return fromTraite;
    }
    return analyzeComputedModeChords(mode, chordData, level);
  }

  // Le calcul lui-même (avant le lot v139, inchangé) : sert aux modes sans fiche et aux contrôles du calcul.
  function analyzeComputedModeChords(mode, chordData, level = 3) {
    if (level < 3) return analyzeModeChordsAtLevel(mode, chordData, level);
    const columnOf = new Map((chordData?.columns ?? []).flatMap((column, index) => column.names.map((name) => [name, index])));
    const isSeventh = (name) => (columnOf.get(name) ?? 0) >= 3 || SEVENTH_LIKE_ADDED.has(name) || name === "Fr/Ger+6";
    const byDegree = new Map(analyzeModeChordsAtLevel(mode, chordData, 3)
      .filter((occurrence) => occurrence.chordNames.some(isSeventh))
      .map((occurrence) => [occurrence.degreeIndex, occurrence]));
    analyzeModeChordsAtLevel(mode, chordData, 2).forEach((occurrence) => {
      if (!byDegree.has(occurrence.degreeIndex)) byDegree.set(occurrence.degreeIndex, occurrence);
    });
    return [...byDegree.values()].sort((first, second) => first.degreeIndex - second.degreeIndex);
  }

  function analyzeModeChordsAtLevel(mode, chordData, level) {
    if (!mode?.ratios?.length || !chordData?.chords || !chordData?.columns) return [];
    const modeRatios = new Set(mode.ratios.slice(0, 7));
    const menuOrder = chordData.columns.flatMap((column) => column.names);
    const columnOf = new Map(chordData.columns.flatMap((column, index) => column.names.map((name) => [name, index])));
    return mode.ratios.slice(0, 7).map((degreeRatio, degreeIndex) => {
      const rawCandidates = [];
      menuOrder.forEach((name, menuIndex) => {
        if (!levelAllows(level, name, columnOf.get(name))) return;
        if (/^m\(maj(?:7|9)\)$/.test(name) && !MINOR_MAJOR_FUNCTION_DEGREES.has(degreeIndex)) return;
        const chord = chordData.chords[name];
        chord?.variants?.forEach((variant, variantIndex) => {
          const pitchSet = chordPitchSet(degreeRatio, chord, variant);
          if (!pitchSet.size || ![...pitchSet].every((ratio) => modeRatios.has(ratio))) return;
          rawCandidates.push({
            menuIndex,
            name,
            pitchCount: pitchSet.size,
            pitchSet,
            sourceNames: [name],
            variantIndex,
          });
        });
      });
      let candidates = selectConsequentCandidates(rawCandidates);
      // Niveau 2 : quand un accord de sixte est possible, il l'emporte sur les ajouts (M → 6, comme maj9 au niveau 3).
      if (level === 2 && candidates.some((candidate) => /^(?:s?m)?6/.test(candidate.name))) {
        candidates = candidates.filter((candidate) => /^(?:s?m)?6/.test(candidate.name));
      }
      if (!candidates.length) return null;
      const chordNames = candidates.map((candidate) => candidate.name);
      return {
        candidates,
        chordNames,
        degreeIndex,
        degreeRatio,
        quality: chordQuality(chordNames),
      };
    }).filter(Boolean);
  }

  function romanDegreeLabel(degreeLabel, quality) {
    const match = String(degreeLabel ?? "").match(/^([♭♯]*)(\d+)$/);
    if (!match) return String(degreeLabel ?? "");
    const roman = new Map([
      [1, "I"], [2, "II"], [3, "III"], [4, "IV"],
      [5, "V"], [6, "VI"], [7, "VII"], [8, "I"],
    ]).get(Number(match[2])) ?? match[2];
    const numeral = quality === "minor" || quality === "diminished"
      ? roman.toLowerCase()
      : roman;
    const suffix = quality === "augmented" ? "+" : quality === "diminished" ? "°" : "";
    return `${match[1]}${numeral}${suffix}`;
  }

  globalScope.HN_MODE_CHORDS = Object.freeze({
    analyzeModeChords,
    analyzeComputedModeChords,
    traiteFicheChords,
    hasTraiteFiche: (mode) => TRAITE_FICHE_CHORDS.has(mode?.label),
    normalizedVariantRatios,
    romanDegreeLabel,
  });
}(typeof window === "undefined" ? globalThis : window));
