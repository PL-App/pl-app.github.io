"use strict";

// Données musicales canoniques tirées de
// « 260903_Traité » (catalogue retenu et constructions modales).
// L'ordre du Traité reste le dernier départage des constructions équivalentes.
// Les pointillés peuvent privilégier les départs h3 selon la transposition.
const TETRACHORD_RATIOS = Object.freeze({
  "Maj-24L5": ["1/1", "9/8", "5/4", "4/3"],
  "Maj-36L5": ["1/1", "10/9", "5/4", "4/3"],
  "Maj-21L7": ["1/1", "8/7", "9/7", "4/3"],
  "Maj-9L11": ["1/1", "10/9", "11/9", "4/3"],
  "Min-120L5": ["1/1", "9/8", "6/5", "4/3"],
  "Min-18L7": ["1/1", "10/9", "7/6", "4/3"],
  "Min-24L7": ["1/1", "9/8", "7/6", "4/3"],
  "Min-105L7": ["1/1", "8/7", "6/5", "4/3"],
  "Min-30L11": ["1/1", "11/10", "6/5", "4/3"],
  "Phryg-15L5": ["1/1", "16/15", "6/5", "4/3"],
  "Phryg-54L7": ["1/1", "28/27", "7/6", "4/3"],
  "Phryg-60L7sm": ["1/1", "21/20", "7/6", "4/3"],
  "Phryg-60L7m": ["1/1", "21/20", "6/5", "4/3"],
  "Phryg-12L13": ["1/1", "13/12", "7/6", "4/3"],
  "Phryg-48L7": ["1/1", "49/48", "7/6", "4/3"],
  "Phryg3-60L5": ["1/1", "16/15", "5/4", "4/3"],
  "Phryg3-60L7": ["1/1", "21/20", "5/4", "4/3"],
  "Phryg3-108L7": ["1/1", "28/27", "5/4", "4/3"],
  "Phryg3-27L11": ["1/1", "28/27", "11/9", "4/3"],
  "Phryg3-12L13": ["1/1", "13/12", "5/4", "4/3"],
});

// Catalogue retenu du Traité, révision du 3 septembre 2026; Phryg-48L7 ajouté (20 tétracordes, 4 décembre 2026), puis
// retiré des structurels (Simon, 11 décembre 2026, 20 h 32 : il ne sert qu'aux modes à vocation mélodique) : 19.
// Les tétracordes non retenus ne participent ni au menu ni aux pointillés.
const RETAINED_TETRACHORD_GROUPS = Object.freeze([
  { label: "Majeur", codes: ["Maj-24L5", "Maj-36L5", "Maj-21L7", "Maj-9L11"] },
  { label: "Mineur", codes: ["Min-120L5", "Min-18L7", "Min-24L7", "Min-105L7", "Min-30L11"] },
  // Ordre du tableau synthèse du Traité 261205 : Phryg-48L7 après Phryg-15L5 (lot v131, 8 décembre 2026).
  { label: "Phrygien", codes: ["Phryg-15L5", "Phryg-54L7", "Phryg-60L7sm", "Phryg-60L7m", "Phryg-12L13"] },
  { label: "Phrygien 3", codes: ["Phryg3-60L5", "Phryg3-60L7", "Phryg3-108L7", "Phryg3-27L11", "Phryg3-12L13"] },
]);

const MODE_TETRACHORD_CONSTRUCTIONS = Object.freeze({
  "Lydien L5": [["Maj-36L5", "Maj-36L5"], ["Min-120L5", "Phryg-15L5"]],
  "Lydien L7": [["Min-105L7", "Phryg-15L5"]],
  "Lydien L11": [["Maj-36L5", "Maj-9L11"], ["Min-30L11", "Phryg-15L5"]],
  "Ionien L5": [["Maj-24L5", "Maj-36L5"], ["Phryg-15L5", "Phryg-15L5"]],
  "Mixolydien L7": [["Maj-24L5", "Min-18L7"]],
  "Dorien L7sm": [["Min-24L7", "Min-18L7"]],
  "Dorien L7m": [["Min-120L5", "Min-105L7"]],
  "Éolien L5": [["Maj-36L5", "Maj-36L5"], ["Min-120L5", "Phryg-15L5"]],
  "Éolien L7": [["Min-24L7", "Phryg-54L7"], ["Maj-21L7", "Maj-21L7"]],
  "Éolien L11": [["Maj-36L5", "Maj-9L11"], ["Min-30L11", "Phryg-15L5"]],
  "Éolien L13": [["Min-24L7", "Phryg-12L13"]],
  "Phrygien L7m": [["Maj-36L5", "Min-18L7"], ["Phryg-60L7m", "Phryg-15L5"]],
  // La réintégration de Maj-21L7 rend aussi cette seconde paire exacte
  // sur ♭III et ♭VII, bien qu'elle ne soit pas encore explicitée dans l'annexe.
  "Phrygien L7sm": [["Phryg-60L7sm", "Phryg-54L7"], ["Maj-21L7", "Min-105L7"]],
  "Phrygien L13": [["Phryg-60L7sm", "Phryg-12L13"]],
  "Lydien ♯5 L5": [["Maj-24L5", "Phryg-15L5"]],
  "Lydien ♭7 L7": [["Min-18L7", "Maj-36L5"]],
  "Lydien ♭7 L11": [["Min-18L7", "Maj-9L11"]],
  "Mineur mélodique L5": [["Min-120L5", "Maj-36L5"]],
  "Mineur mélodique L7": [["Min-24L7", "Maj-36L5"]],
  "Mixolydien ♭6 L5": [["Maj-24L5", "Phryg-15L5"]],
  "Mixolydien ♭6 L7": [["Maj-24L5", "Phryg-54L7"]],
  "Mixolydien ♭6 L13": [["Maj-24L5", "Phryg-12L13"]],
  "Dorien ♭2 L7": [["Phryg-60L7sm", "Min-18L7"]],
  "Ionien ♯5 L5": [["Phryg3-60L5", "Phryg-15L5"]],
  "Dorien ♯4 L11": [["Min-18L7", "Phryg3-27L11"]],
  "Mineur harmonique L5": [["Min-120L5", "Phryg3-60L5"]],
  "Mineur harmonique L7": [["Min-24L7", "Phryg3-108L7"]],
  "Mineur harmonique L13": [["Min-24L7", "Phryg3-12L13"]],
  "Phrygien 3 L7": [["Phryg3-60L7", "Phryg-54L7"]],
  "Lydien ♭3 L5": [["Maj-36L5", "Phryg3-60L5"]],
  "Majeur harmonique L5": [["Maj-24L5", "Phryg3-60L5"]],
  "Majeur harmonique L7": [["Maj-24L5", "Phryg3-108L7"]],
  "Majeur harmonique L13": [["Maj-24L5", "Phryg3-12L13"]],
  "Mixolydien ♭2 L7": [["Phryg3-60L7", "Min-18L7"]],
  "Phrygien ♭4 L13": [["Phryg3-12L13", "Min-18L7"]],
  "Mineur harmonique ♯4 L5": [["Phryg3-60L5", "Phryg3-60L5"]],
  "Mineur harmonique ♯4 L13": [["Phryg3-12L13", "Phryg3-27L11"]],
  "Double harmonique majeur L7": [["Phryg3-60L7", "Phryg3-108L7"]],
  "Double harmonique majeur L13": [["Phryg3-60L7", "Phryg3-12L13"]],
  "Éolien ♯4 L5": [["Phryg-15L5", "Phryg3-60L5"]],
  "Éolien ♯4 L11": [["Phryg-54L7", "Phryg3-27L11"]],
  // Le tableau récapitulatif v18 indique ici Phryg-60L7sm, mais cette suite
  // ne correspond pas aux ratios du mode. Le tableau musical validé et le
  // calcul exact donnent Phryg3-27L11 (degré 2) + Phryg-12L13 (degré 5).
  "Éolien ♯4 L13": [["Phryg3-27L11", "Phryg-12L13"]],
  "Napolitain mineur L7m": [["Phryg-60L7m", "Phryg3-60L5"]],
  "Napolitain mineur L7sm": [["Phryg-60L7sm", "Phryg3-108L7"]],
  "Lydien dominant ♭6 L5": [["Phryg-15L5", "Maj-36L5"]],
  "Lydien dominant ♭6 L11": [["Phryg-54L7", "Maj-9L11"]],
  "Lydien dominant ♭6 L13": [["Phryg-12L13", "Maj-9L11"]],
  "Napolitain majeur L7sm": [["Phryg-60L7sm", "Maj-36L5"]],
  "Napolitain majeur L7m": [["Phryg-60L7m", "Maj-36L5"]],
});

function tetrachordGreatestCommonDivisor(a, b) {
  let x = a;
  let y = b;
  while (y !== 0n) [x, y] = [y, x % y];
  return x;
}

function tetrachordFraction(value) {
  const match = value.match(/^(\d+)\/(\d+)$/);
  if (!match) return null;
  const numerator = BigInt(match[1]);
  const denominator = BigInt(match[2]);
  const divisor = tetrachordGreatestCommonDivisor(numerator, denominator);
  return { numerator: numerator / divisor, denominator: denominator / divisor };
}

function fractionAtTetrachordScaleIndex(ratios, index) {
  const scaleLength = ratios.length - 1;
  const fraction = tetrachordFraction(ratios[index % scaleLength]);
  if (!fraction) return null;
  const numerator = fraction.numerator * (2n ** BigInt(Math.floor(index / scaleLength)));
  const divisor = tetrachordGreatestCommonDivisor(numerator, fraction.denominator);
  return { numerator: numerator / divisor, denominator: fraction.denominator / divisor };
}

function relativeTetrachordScaleRatio(ratios, startIndex, offset) {
  const start = fractionAtTetrachordScaleIndex(ratios, startIndex);
  const pitch = fractionAtTetrachordScaleIndex(ratios, startIndex + offset);
  if (!start || !pitch) return null;
  const numerator = pitch.numerator * start.denominator;
  const denominator = pitch.denominator * start.numerator;
  const divisor = tetrachordGreatestCommonDivisor(numerator, denominator);
  return `${numerator / divisor}/${denominator / divisor}`;
}

function matchingTetrachordStarts(ratios, tetrachordName) {
  const template = TETRACHORD_RATIOS[tetrachordName];
  if (!template) return [];
  const matches = [];
  for (let startIndex = 0; startIndex < ratios.length - 1; startIndex += 1) {
    if (template.every(
      (ratio, offset) => relativeTetrachordScaleRatio(ratios, startIndex, offset) === ratio,
    )) matches.push(startIndex);
  }
  return matches;
}

// Lot v166 (lenteur) : le résultat ne dépend que du mode (tables fixes); gardé pour chaque mode. Le Sommaire le
// demandait des centaines de milliers de fois en triant les contextes des tétracordes.
const documentedTetrachordPairsCache = new WeakMap();

function documentedTetrachordPairs(mode) {
  if (mode && typeof mode === "object") {
    if (!documentedTetrachordPairsCache.has(mode)) documentedTetrachordPairsCache.set(mode, computeDocumentedTetrachordPairs(mode));
    return documentedTetrachordPairsCache.get(mode);
  }
  return computeDocumentedTetrachordPairs(mode);
}

function computeDocumentedTetrachordPairs(mode) {
  // Lot v150 : mode à vocation mélodique, ses deux tétracordes sur la tonique et sur la quinte.
  if (mode?.melodic) {
    return [{ sourceIndex: 0, starts: [0, 4],
      members: [{ code: mode.lower, startIndex: 0 }, { code: mode.upper, startIndex: 4 }] }];
  }
  // Table du Traité (260903) pour les 49 modes d'origine, sous leur ancien nom au besoin; sinon les constructions
  // du catalogue des 432 modes (refonte du 6 décembre 2026).
  const constructions = MODE_TETRACHORD_CONSTRUCTIONS[mode.label]
    ?? MODE_TETRACHORD_CONSTRUCTIONS[mode.legacyLabel]
    ?? mode.tetrachords
    ?? [];
  const retained = new Set(RETAINED_TETRACHORD_GROUPS.flatMap((group) => group.codes));
  return constructions.flatMap((codes, sourceIndex) => {
    if (codes.length !== 2 || codes.some((code) => !retained.has(code))) return [];
    const matches = codes.map((code) => matchingTetrachordStarts(mode.ratios, code));
    const seen = new Set();
    const pairs = [];
    for (const first of matches[0]) {
      for (const second of matches[1]) {
        if (first === second) continue;
        const starts = [first, second].sort((a, b) => a - b);
        const key = starts.join(",");
        if (seen.has(key)) continue;
        const coveredDegrees = new Set(starts.flatMap((start) => (
          [0, 1, 2, 3].map((offset) => (start + offset) % (mode.ratios.length - 1))
        )));
        if (coveredDegrees.size !== mode.ratios.length - 1) continue;
        seen.add(key);
        pairs.push({
          sourceIndex,
          starts,
          members: [{ code: codes[0], startIndex: first }, { code: codes[1], startIndex: second }],
        });
      }
    }
    return pairs;
  });
}

function primaryTetrachordStarts(mode) {
  return documentedTetrachordPairs(mode)[0]?.starts ?? [];
}

function preferredTetrachordStarts(mode, { preferredStartIndices = [], selectedTetrachord = null } = {}) {
  const preferred = new Set(preferredStartIndices);
  const candidates = documentedTetrachordPairs(mode).map((pair) => ({
    ...pair,
    preferredCount: pair.starts.filter((index) => preferred.has(index)).length,
    containsSelection: Number(Boolean(selectedTetrachord && pair.members.some((member) => (
      member.code === selectedTetrachord.code && member.startIndex === selectedTetrachord.startIndex
    )))),
  }));
  candidates.sort((first, second) => (
    second.preferredCount - first.preferredCount
    || second.containsSelection - first.containsSelection
    || first.sourceIndex - second.sourceIndex
    || first.starts[0] - second.starts[0]
    || first.starts[1] - second.starts[1]
  ));
  return candidates[0]?.starts ?? [];
}

// Pointillés lus dans un Word de Simon, pour un mode dont le site ne connaît pas la division (hors catalogue, ou
// sans construction documentée) : gardés seulement si les deux tétracordes sont des tétracordes retenus du Traité
// (chacun couvre une quarte 4/3) et couvrent ensemble tous les degrés (décision de Simon, 17 novembre 2026).
// Le Word ne montre pas le pointillé du degré 1 : on essaie avec et sans lui. Rend les départs, ou [].
function verifiedTetrachordDivision(ratios, wordStarts) {
  const retained = RETAINED_TETRACHORD_GROUPS.flatMap((group) => group.codes);
  const degreeCount = ratios.length - 1;
  const shown = [...new Set(wordStarts)].filter((index) => index > 0 && index < degreeCount);
  const candidates = [shown, [0, ...shown]].filter((starts) => starts.length === 2);
  for (const starts of candidates) {
    const sorted = [...starts].sort((first, second) => first - second);
    const valid = sorted.every((start) => retained.some((code) => matchingTetrachordStarts(ratios, code).includes(start)));
    const covered = new Set(sorted.flatMap((start) => [0, 1, 2, 3].map((offset) => (start + offset) % degreeCount)));
    if (valid && covered.size === degreeCount) return sorted;
  }
  return [];
}

function buildTetrachordCatalog(modes) {
  return RETAINED_TETRACHORD_GROUPS.flatMap((group) => group.codes.map((code) => ({
    code,
    family: group.label,
    ratios: TETRACHORD_RATIOS[code],
    occurrences: modes.flatMap((mode, modeIndex) => matchingTetrachordStarts(mode.ratios, code)
      .map((lowerIndex) => ({ mode, modeIndex, lowerIndex, lowerRatio: mode.ratios[lowerIndex] }))),
  })));
}

// Réservoir du Traité 261211 (11 décembre 2026) : 45 tétracordes, dans l'ordre du tableau synthèse. Les 20 structurels
// (ci-dessus) construisent les modes à vocation harmonique (catégorie 1); les 45 construisent les modes à vocation
// mélodique (catégorie 2). Pas de limite 3 (mise de côté le 11 décembre, soir).
const TETRACHORD_RESERVOIR = Object.freeze([
  { family: "Majeur", codes: {
    "Maj-24L5": ["1/1", "9/8", "5/4", "4/3"], "Maj-36L5": ["1/1", "10/9", "5/4", "4/3"],
    "Maj-21L7": ["1/1", "8/7", "9/7", "4/3"], "Maj-9L11": ["1/1", "10/9", "11/9", "4/3"],
    "Maj-72L11": ["1/1", "9/8", "11/9", "4/3"], "Maj-81L11": ["1/1", "88/81", "11/9", "4/3"],
    "Maj-39L13": ["1/1", "14/13", "16/13", "4/3"], "Maj-117L13": ["1/1", "128/117", "16/13", "4/3"],
    "Maj-312L13": ["1/1", "9/8", "16/13", "4/3"] } },
  { family: "Mineur", codes: {
    "Min-27L5": ["1/1", "10/9", "32/27", "4/3"], "Min-120L5": ["1/1", "9/8", "6/5", "4/3"],
    "Min-18L7": ["1/1", "10/9", "7/6", "4/3"], "Min-24L7": ["1/1", "9/8", "7/6", "4/3"],
    "Min-105L7": ["1/1", "8/7", "6/5", "4/3"], "Min-30L11": ["1/1", "11/10", "6/5", "4/3"],
    "Min-81L11": ["1/1", "88/81", "32/27", "4/3"], "Min-264L11": ["1/1", "9/8", "27/22", "4/3"],
    "Min-21L13": ["1/1", "8/7", "26/21", "4/3"], "Min-78L13": ["1/1", "14/13", "7/6", "4/3"],
    "Min-96L13": ["1/1", "9/8", "39/32", "4/3"], "Min-351L13": ["1/1", "128/117", "32/27", "4/3"] } },
  { family: "Phrygien", codes: {
    "Phryg-15L5": ["1/1", "16/15", "6/5", "4/3"], "Phryg-135L5": ["1/1", "16/15", "32/27", "4/3"],
    "Phryg-48L7": ["1/1", "49/48", "7/6", "4/3"], "Phryg-54L7": ["1/1", "28/27", "7/6", "4/3"],
    "Phryg-60L7sm": ["1/1", "21/20", "7/6", "4/3"], "Phryg-60L7m": ["1/1", "21/20", "6/5", "4/3"],
    "Phryg-66L11": ["1/1", "12/11", "27/22", "4/3"], "Phryg-165L11": ["1/1", "12/11", "6/5", "4/3"],
    "Phryg-297L11": ["1/1", "12/11", "32/27", "4/3"], "Phryg-12L13": ["1/1", "13/12", "7/6", "4/3"],
    "Phryg-96L13": ["1/1", "13/12", "39/32", "4/3"], "Phryg-108L13": ["1/1", "13/12", "32/27", "4/3"] } },
  { family: "Phrygien 3", codes: {
    "Phryg3-60L5": ["1/1", "16/15", "5/4", "4/3"], "Phryg3-60L7": ["1/1", "21/20", "5/4", "4/3"],
    "Phryg3-108L7": ["1/1", "28/27", "5/4", "4/3"], "Phryg3-189L7": ["1/1", "28/27", "9/7", "4/3"],
    "Phryg3-27L11": ["1/1", "28/27", "11/9", "4/3"], "Phryg3-12L13": ["1/1", "13/12", "5/4", "4/3"],
    "Phryg3-156L13": ["1/1", "13/12", "16/13", "4/3"] } },
  { family: "Phrygien 3 enh.", codes: {
    "Phryg3-enh-42L7": ["1/1", "15/14", "9/7", "4/3"], "Phryg3-enh-84L7": ["1/1", "15/14", "5/4", "4/3"],
    "Phryg3-enh-21L11": ["1/1", "22/21", "9/7", "4/3"], "Phryg3-enh-33L11": ["1/1", "12/11", "14/11", "4/3"],
    "Phryg3-enh-96L11": ["1/1", "33/32", "5/4", "4/3"] } },
]);

// Noms de base des modes à vocation mélodique (Traité 261211, tableau « Noms de base selon les familles des
// tétracordes ») : famille du tétracorde sur la tonique × famille de celui sur la quinte; un Phrygien 3 enh. compte
// comme un Phrygien 3.
const MELODIC_BASE_NAMES = Object.freeze({
  "Majeur": { "Majeur": "Ionien", "Mineur": "Mixolydien", "Phrygien": "Mixolydien ♭6", "Phrygien 3": "Majeur harmonique" },
  "Mineur": { "Majeur": "Mineur mélodique", "Mineur": "Dorien", "Phrygien": "Éolien", "Phrygien 3": "Mineur harmonique" },
  "Phrygien": { "Majeur": "Napolitain majeur", "Mineur": "Dorien ♭2", "Phrygien": "Phrygien", "Phrygien 3": "Napolitain mineur" },
  "Phrygien 3": { "Majeur": "Ionien ♭2", "Mineur": "Mixolydien ♭2", "Phrygien": "Phrygien 3", "Phrygien 3": "Double harmonique majeur" },
});
const MELODIC_LIMITS = Object.freeze(["L5", "L7", "L11", "L13"]);

function reducedTetrachordRatio(numerator, denominator) {
  const divisor = tetrachordGreatestCommonDivisor(numerator, denominator);
  return { numerator: numerator / divisor, denominator: denominator / divisor };
}

function multiplyTetrachordRatios(first, second) {
  const a = tetrachordFraction(first);
  const b = tetrachordFraction(second);
  const product = reducedTetrachordRatio(a.numerator * b.numerator, a.denominator * b.denominator);
  return `${product.numerator}/${product.denominator}`;
}

// Pas d'un tétracorde : rapports entre notes voisines (ex. Maj-24L5 : 9/8, 10/9, 16/15).
function tetrachordSteps(ratios) {
  return ratios.slice(1).map((ratio, index) => {
    const high = tetrachordFraction(ratio);
    const low = tetrachordFraction(ratios[index]);
    const step = reducedTetrachordRatio(high.numerator * low.denominator, high.denominator * low.numerator);
    return `${step.numerator}/${step.denominator}`;
  });
}

const RESERVOIR_TETRACHORDS = Object.freeze(TETRACHORD_RESERVOIR.flatMap((group) => Object.entries(group.codes)
  .map(([code, ratios]) => {
    const [, number, limit] = code.match(/-(\d+)(L\d+)/);
    return Object.freeze({
      code,
      family: group.family,
      baseFamily: group.family === "Phrygien 3 enh." ? "Phrygien 3" : group.family,
      enharmonic: group.family === "Phrygien 3 enh.",
      shortCode: code.replace(/^(Maj|Min|Phryg3|Phryg)-/, ""),
      ratios: Object.freeze([...ratios]),
      steps: Object.freeze(tetrachordSteps(ratios)),
      limit,
      firstTerm: Number(number),
      structural: RETAINED_TETRACHORD_GROUPS.some((retained) => retained.codes.includes(code)),
    });
  })));

function commonTetrachordStepCount(first, second) {
  const remaining = [...second.steps];
  return first.steps.reduce((count, step) => {
    const index = remaining.indexOf(step);
    if (index < 0) return count;
    remaining.splice(index, 1);
    return count + 1;
  }, 0);
}

// Premier terme de la proportion d'un mode : plus petit commun multiple des dénominateurs de ses rapports.
function modeProportionFirstTerm(ratios) {
  return ratios.reduce((multiple, ratio) => {
    const denominator = tetrachordFraction(ratio).denominator;
    return multiple * denominator / tetrachordGreatestCommonDivisor(multiple, denominator);
  }, 1n);
}

function modeRatioKey(ratios) {
  return ratios.map((ratio) => {
    const fraction = tetrachordFraction(ratio);
    return `${fraction.numerator}/${fraction.denominator}`;
  }).join(" ");
}

// Modes à vocation mélodique (catégorie 2, Traité 261211) : n'importe quel tétracorde du réservoir sur la tonique et
// n'importe lequel sur la quinte (45 × 45 = 2025 modes). Ordre de présentation dans un nom de base : le plus de pas
// communs (trois, un, aucun), puis l'ordre du Traité (plus petit premier terme de la proportion du tétracorde sur la
// tonique, puis de celui sur la quinte), puis sans tétracorde enh. d'abord.
// Le premier choix d'un nom de base dans une limite est le premier mode de cette limite (limite du tétracorde le plus
// élevé). harmonicModes (catégorie 1) sert à repérer les modes communs aux deux catégories (mêmes rapports).
function buildMelodicModeCatalog(harmonicModes = []) {
  const harmonicByRatios = new Map();
  harmonicModes.forEach((mode) => {
    const key = modeRatioKey(mode.ratios);
    harmonicByRatios.set(key, [...(harmonicByRatios.get(key) ?? []), mode]);
  });
  const reservoirIndex = new Map(RESERVOIR_TETRACHORDS.map((entry, index) => [entry.code, index]));
  const modes = RESERVOIR_TETRACHORDS.flatMap((lower) => RESERVOIR_TETRACHORDS.map((upper) => {
    const ratios = [...lower.ratios, ...upper.ratios.slice(1).map((ratio) => multiplyTetrachordRatios("3/2", ratio))];
    ratios.splice(4, 0, "3/2");
    const baseName = MELODIC_BASE_NAMES[lower.baseFamily][upper.baseFamily];
    const limit = MELODIC_LIMITS[Math.max(MELODIC_LIMITS.indexOf(lower.limit), MELODIC_LIMITS.indexOf(upper.limit))];
    const harmonic = harmonicByRatios.get(modeRatioKey(ratios)) ?? [];
    return {
      id: `m:${lower.code}+${upper.code}`,
      label: `${baseName} (${lower.shortCode} + ${upper.shortCode})`,
      baseName,
      limit,
      ratios,
      lower: lower.code,
      upper: upper.code,
      commonSteps: commonTetrachordStepCount(lower, upper),
      proportionFirstTerm: Number(modeProportionFirstTerm(ratios.slice(0, 7))),
      enharmonic: lower.enharmonic || upper.enharmonic,
      harmonicModeIds: harmonic.map((mode) => mode.id),
      firstTerms: [lower.firstTerm, upper.firstTerm],
      reservoirOrder: [reservoirIndex.get(lower.code), reservoirIndex.get(upper.code)],
    };
  }));
  const compare = (first, second) => (
    second.commonSteps - first.commonSteps
    || first.firstTerms[0] - second.firstTerms[0]
    || first.firstTerms[1] - second.firstTerms[1]
    || Number(first.enharmonic) - Number(second.enharmonic)
    || first.reservoirOrder[0] - second.reservoirOrder[0]
    || first.reservoirOrder[1] - second.reservoirOrder[1]
  );
  const baseNames = Object.values(MELODIC_BASE_NAMES).flatMap((row) => Object.values(row));
  const byBaseName = new Map(baseNames.map((name) => [name, modes.filter((mode) => mode.baseName === name).sort(compare)]));
  const firstChoices = baseNames.flatMap((name) => MELODIC_LIMITS.map((limit) => {
    const mode = byBaseName.get(name).find((candidate) => candidate.limit === limit);
    return mode ? { baseName: name, limit, mode } : null;
  }).filter(Boolean));
  const commonHarmonicIds = new Set(modes.flatMap((mode) => mode.harmonicModeIds));
  return {
    modes,
    baseNames,
    byBaseName,
    firstChoices,
    sameStepModes: modes.filter((mode) => mode.commonSteps === 3),
    commonModes: modes.filter((mode) => mode.harmonicModeIds.length),
    commonHarmonicModes: harmonicModes.filter((mode) => commonHarmonicIds.has(mode.id)),
  };
}

globalThis.HN_MODE_TETRACHORDS = Object.freeze({
  primaryTetrachordStarts,
  documentedTetrachordPairs,
  preferredTetrachordStarts,
  buildTetrachordCatalog,
  verifiedTetrachordDivision,
  groups: RETAINED_TETRACHORD_GROUPS,
  reservoir: RESERVOIR_TETRACHORDS,
  melodicBaseNames: MELODIC_BASE_NAMES,
  buildMelodicModeCatalog,
});
