import type {
  DiagramSpec,
  DifficultyLevel,
  GeneratedQuestion,
  Subject,
  TopicId,
  TopicMeta,
  WorksheetSection,
} from '../types/worksheet.ts';

export const TOPIC_CATALOG: TopicMeta[] = [
  // Math (15)
  {
    id: 'fractions',
    label: 'Fractions',
    subject: 'math',
    gradeBand: 'Grades 6–8',
    formulaHint: 'a/b + c/d = (ad + bc) / bd',
    summary: 'Simplifying, adding, subtracting, multiplying, and dividing fractions and mixed numbers.',
  },
  {
    id: 'percentages',
    label: 'Percentages',
    subject: 'math',
    gradeBand: 'Grades 6–9',
    formulaHint: 'New = Original × (1 ± r/100)',
    summary: 'Percentage of an amount, percentage increase/decrease, and reverse percentage problems.',
  },
  {
    id: 'ratio',
    label: 'Ratio & Proportion',
    subject: 'math',
    gradeBand: 'Grades 6–9',
    formulaHint: 'a : b · Unit share = Total ÷ (a + b)',
    summary: 'Simplifying ratios, sharing quantities in given ratios, and difference-based ratio reasoning.',
  },
  {
    id: 'linear_equations',
    label: 'Linear Equations',
    subject: 'math',
    gradeBand: 'Grades 7–10',
    formulaHint: 'ax + b = c',
    summary: 'One-step, two-step, variables on both sides, and equations involving brackets.',
  },
  {
    id: 'simultaneous_equations',
    label: 'Simultaneous Equations',
    subject: 'math',
    gradeBand: 'Grades 9–11',
    formulaHint: 'a₁x + b₁y = c₁, a₂x + b₂y = c₂',
    summary: 'Solving linear systems by elimination and substitution with guaranteed integer roots.',
  },
  {
    id: 'quadratic_equations',
    label: 'Quadratic Equations',
    subject: 'math',
    gradeBand: 'Grades 9–12',
    formulaHint: 'ax² + bx + c = 0',
    summary: 'Factorising and solving monic and non-monic quadratics with exact rational solutions.',
  },
  {
    id: 'indices',
    label: 'Indices & Exponents',
    subject: 'math',
    gradeBand: 'Grades 8–11',
    formulaHint: 'xᵃ × xᵇ = xᵃ⁺ᵇ · (xᵃ)ᵇ = xᵃᵇ',
    summary: 'Laws of exponents, power-of-a-power, negative indices, and fractional roots.',
  },
  {
    id: 'sequences',
    label: 'Sequences (nth Term)',
    subject: 'math',
    gradeBand: 'Grades 7–11',
    formulaHint: 'uₙ = dn + (a − d)',
    summary: 'Linear and quadratic sequences: finding the nth term rule and specific terms.',
  },
  {
    id: 'pythagoras',
    label: "Pythagoras' Theorem",
    subject: 'math',
    gradeBand: 'Grades 8–10',
    formulaHint: 'a² + b² = c²',
    summary: 'Finding the hypotenuse or shorter side of right-angled triangles with clean diagrams.',
  },
  {
    id: 'trigonometry',
    label: 'Right-Triangle Trigonometry',
    subject: 'math',
    gradeBand: 'Grades 9–12',
    formulaHint: 'sin θ = O/H · cos θ = A/H · tan θ = O/A',
    summary: 'Calculating missing sides and angles in right-angled triangles using SOHCAHTOA.',
  },
  {
    id: 'area_perimeter',
    label: 'Area & Perimeter',
    subject: 'math',
    gradeBand: 'Grades 6–9',
    formulaHint: 'A_trap = ½(a + b)h · A_circle = πr²',
    summary: 'Rectangles, triangles, trapeziums, and circles/sectors with matching geometric figures.',
  },
  {
    id: 'volume',
    label: 'Volume & Surface Area',
    subject: 'math',
    gradeBand: 'Grades 7–11',
    formulaHint: 'V_cuboid = lwh · V_cyl = πr²h',
    summary: 'Volumes of cuboids, triangular prisms, and cylinders with cross-section diagrams.',
  },
  {
    id: 'probability',
    label: 'Probability',
    subject: 'math',
    gradeBand: 'Grades 7–11',
    formulaHint: 'P(A) = n(A) / n(S)',
    summary: 'Single-event probability, complementary events, and without-replacement compound probability.',
  },
  {
    id: 'averages',
    label: 'Mean, Median, Mode & Range',
    subject: 'math',
    gradeBand: 'Grades 6–9',
    formulaHint: 'Mean = Σx / n',
    summary: 'Computing central tendency from data sets and solving reverse-mean missing value problems.',
  },
  {
    id: 'gradient',
    label: 'Gradient & Line Equations',
    subject: 'math',
    gradeBand: 'Grades 8–11',
    formulaHint: 'm = (y₂ − y₁) / (x₂ − x₁) · y = mx + c',
    summary: 'Slope between two coordinates, y = mx + c equations, and perpendicular gradients.',
  },
  // Physics (6)
  {
    id: 'speed_motion',
    label: 'Speed, Distance & Time',
    subject: 'physics',
    gradeBand: 'Grades 6–10',
    formulaHint: 'v = d / t',
    summary: 'Average speed, distance travelled, journey duration, and km/h to m/s unit conversions.',
  },
  {
    id: 'acceleration',
    label: 'Acceleration & Kinematics',
    subject: 'physics',
    gradeBand: 'Grades 9–12',
    formulaHint: 'a = (v − u) / t · v² = u² + 2as',
    summary: 'Uniform acceleration, braking deceleration, and kinematic velocity calculations.',
  },
  {
    id: 'forces',
    label: "Forces & Newton's 2nd Law",
    subject: 'physics',
    gradeBand: 'Grades 8–12',
    formulaHint: 'F_net = m × a',
    summary: 'Calculating force, mass, acceleration, and net force against friction with free-body diagrams.',
  },
  {
    id: 'energy',
    label: 'Kinetic & Potential Energy',
    subject: 'physics',
    gradeBand: 'Grades 8–12',
    formulaHint: 'KE = ½mv² · GPE = mgh (g = 9.8 m/s²)',
    summary: 'Kinetic energy, gravitational potential energy, and energy conservation speed problems.',
  },
  {
    id: 'electricity',
    label: "Electricity & Ohm's Law",
    subject: 'physics',
    gradeBand: 'Grades 8–12',
    formulaHint: 'V = I × R · P = I × V',
    summary: 'Voltage, current, resistance, electrical power, and series/parallel resistor circuits.',
  },
  {
    id: 'density_pressure',
    label: 'Density & Pressure',
    subject: 'physics',
    gradeBand: 'Grades 7–11',
    formulaHint: 'ρ = m / V · P = F / A',
    summary: 'Mass-volume density calculations and force-area surface pressure problems.',
  },
  // Chemistry (5)
  {
    id: 'moles_stoichiometry',
    label: 'Moles & Stoichiometry',
    subject: 'chemistry',
    gradeBand: 'Grades 9–12',
    formulaHint: 'n = m / Mᵣ · % mass = (Aᵣ / Mᵣ) × 100',
    summary: 'Calculating moles from mass, molar mass ratios, and reacting mass stoichiometry.',
  },
  {
    id: 'concentration_titration',
    label: 'Concentration & Dilutions',
    subject: 'chemistry',
    gradeBand: 'Grades 9–12',
    formulaHint: 'c = n / V · C₁V₁ = C₂V₂',
    summary: 'Solution molarity in mol/dm³, cm³ to dm³ conversions, and serial dilution calculations.',
  },
  {
    id: 'ph_acids_bases',
    label: 'pH Scale & Neutralisation',
    subject: 'chemistry',
    gradeBand: 'Grades 8–12',
    formulaHint: 'pH = −log₁₀[H⁺] · [H⁺] = 10⁻ᵖᴴ',
    summary: 'Hydrogen ion concentration powers of 10, strong acid pH, and titration neutralisation.',
  },
  {
    id: 'atomic_structure',
    label: 'Atomic Structure & Isotopes',
    subject: 'chemistry',
    gradeBand: 'Grades 7–11',
    formulaHint: 'Aᵣ = Σ(mass × % abundance) / 100',
    summary: 'Protons, neutrons, electrons, electron shells, and relative atomic mass from isotopes.',
  },
  {
    id: 'enthalpy_gas_laws',
    label: 'Enthalpy & Ideal Gases',
    subject: 'chemistry',
    gradeBand: 'Grades 10–12',
    formulaHint: 'q = mcΔT · V = n × 24 dm³ (RTP)',
    summary: 'Calorimetry heat energy transfer and molar gas volume calculations at room temperature.',
  },
  // Biology (5)
  {
    id: 'genetics_punnett',
    label: 'Genetics & Punnett Squares',
    subject: 'biology',
    gradeBand: 'Grades 7–11',
    formulaHint: 'Monohybrid F₁/F₂ genotype & phenotype ratios',
    summary: 'Predicting offspring genotype probabilities and phenotype percentages using Punnett squares.',
  },
  {
    id: 'magnification_cells',
    label: 'Microscopy & Magnification',
    subject: 'biology',
    gradeBand: 'Grades 7–11',
    formulaHint: 'M = I / A · 1 mm = 1000 µm',
    summary: 'Micrograph magnification, actual cell size in µm, and surface-area-to-volume ratios.',
  },
  {
    id: 'enzyme_rates',
    label: 'Enzyme Kinetics & Rates',
    subject: 'biology',
    gradeBand: 'Grades 8–12',
    formulaHint: 'Rate = Δproduct / Δt · Q₁₀ = R₂ / R₁',
    summary: 'Reaction rate from product volume/time, Q₁₀ temperature coefficients, and active-site saturation.',
  },
  {
    id: 'population_ecology',
    label: 'Ecology & Trophic Energy',
    subject: 'biology',
    gradeBand: 'Grades 7–11',
    formulaHint: 'E_next ≈ 10% E_prev · N = (n₁ × n₂) / m₂',
    summary: 'Trophic level energy transfer efficiency and Lincoln Index mark-recapture population estimates.',
  },
  {
    id: 'osmosis_respiration',
    label: 'Osmosis & Respiration',
    subject: 'biology',
    gradeBand: 'Grades 8–12',
    formulaHint: '%Δm = (Δm / m₀) × 100 · RQ = CO₂ / O₂',
    summary: 'Percentage mass change in osmosis experiments and respiratory quotient calculations.',
  },
  // Computer Science (5)
  {
    id: 'binary_hex',
    label: 'Binary, Denary & Hexadecimal',
    subject: 'computer',
    gradeBand: 'Grades 7–12',
    formulaHint: 'Base 2 ↔ Base 10 ↔ Base 16',
    summary: '8-bit binary conversion, hexadecimal encoding, binary addition, and two’s complement negatives.',
  },
  {
    id: 'logic_gates',
    label: 'Boolean Logic & Gates',
    subject: 'computer',
    gradeBand: 'Grades 8–12',
    formulaHint: 'Q = A·B · Q = A+B · Q = A⊕B',
    summary: 'Evaluating AND, OR, NAND, and XOR gate outputs and multi-gate Boolean expressions.',
  },
  {
    id: 'data_storage_bandwidth',
    label: 'Data Storage & Bandwidth',
    subject: 'computer',
    gradeBand: 'Grades 7–11',
    formulaHint: 'Size = W × H × depth · t = Size / Rate',
    summary: 'Bitmap image sizes, uncompressed audio file sizes, and network transfer time calculations.',
  },
  {
    id: 'algorithms_complexity',
    label: 'Algorithms & Big-O',
    subject: 'computer',
    gradeBand: 'Grades 9–12',
    formulaHint: 'Binary O(log₂ n) · Linear O(n) · Bubble O(n²)',
    summary: 'Worst-case binary search steps, sorting comparisons, and Big-O runtime scaling.',
  },
  {
    id: 'networking_subnetting',
    label: 'IPv4 & Subnetting',
    subject: 'computer',
    gradeBand: 'Grades 9–12',
    formulaHint: 'Usable hosts = 2^(32 − CIDR) − 2',
    summary: 'CIDR subnet host capacities, network bit masks, and packet round-trip latency.',
  },
];

const TOPIC_MAP = new Map<TopicId, TopicMeta>(TOPIC_CATALOG.map((t) => [t.id, t]));

export function getTopicMeta(topic: TopicId): TopicMeta {
  if (topic === 'custom') {
    return {
      id: 'custom',
      label: 'Custom Topic',
      subject: 'math',
      gradeBand: 'Grades 6–12',
      formulaHint: 'Custom Curriculum Prompt',
      summary: 'Generate bespoke questions, answers, and solutions for any topic beyond the 36 built-in modules.',
    };
  }
  const found = TOPIC_MAP.get(topic);
  if (!found) {
    throw new Error(`Unknown topic: ${topic}`);
  }
  return found;
}

// ---------- Deterministic Math Helpers ----------
function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function simplifyFraction(num: number, den: number): [number, number] {
  if (den < 0) {
    num = -num;
    den = -den;
  }
  const d = gcd(num, den);
  return [num / d, den / d];
}

function formatFraction(num: number, den: number): string {
  const [n, d] = simplifyFraction(num, den);
  if (d === 1) return `${n}`;
  return `${n}/${d}`;
}

function roundTo(val: number, dp: number): number {
  const factor = Math.pow(10, dp);
  return Math.round((val + Number.EPSILON) * factor) / factor;
}

function uid(): string {
  return `q_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function signedTerm(coeff: number, variable: string, isFirst = false): string {
  if (coeff === 0) return '';
  const abs = Math.abs(coeff);
  const valStr = abs === 1 && variable ? '' : `${abs}`;
  if (isFirst) {
    return coeff < 0 ? `-${valStr}${variable}` : `${valStr}${variable}`;
  }
  return coeff < 0 ? ` - ${valStr}${variable}` : ` + ${valStr}${variable}`;
}

function signedConst(c: number): string {
  if (c === 0) return '';
  return c < 0 ? ` - ${Math.abs(c)}` : ` + ${c}`;
}

interface RawQuestionResult {
  question: string;
  answer: string;
  solution: string;
  numericCore: string[];
  diagram?: DiagramSpec;
}

type GeneratorFn = (level: DifficultyLevel) => RawQuestionResult;

// ---------- 1. Fractions ----------
const genFractions: GeneratorFn = (level) => {
  if (level === 'support') {
    const den = pick([4, 5, 6, 8, 10, 12]);
    const a = randInt(1, den - 2);
    const b = randInt(1, den - a);
    const isAdd = Math.random() > 0.35;
    if (isAdd) {
      const [sn, sd] = simplifyFraction(a + b, den);
      const ans = formatFraction(sn, sd);
      return {
        question: `Calculate and simplify: ${a}/${den} + ${b}/${den}`,
        answer: ans,
        solution: `Denominators are equal (${den}). Add numerators: (${a} + ${b})/${den} = ${a + b}/${den}. Simplify by dividing by ${gcd(a + b, den)} to get ${ans}.`,
        numericCore: [`${a}/${den}`, `${b}/${den}`, ans],
      };
    }
    const big = Math.max(a, b) + 1;
    const small = Math.min(a, b);
    const ans = formatFraction(big - small, den);
    return {
      question: `Calculate and simplify: ${big}/${den} - ${small}/${den}`,
      answer: ans,
      solution: `Subtract numerators over common denominator ${den}: (${big} - ${small})/${den} = ${big - small}/${den} = ${ans}.`,
      numericCore: [`${big}/${den}`, `${small}/${den}`, ans],
    };
  }

  if (level === 'core') {
    const d1 = pick([3, 4, 5, 6]);
    const d2 = pick([4, 5, 7, 8].filter((d) => d !== d1));
    const n1 = randInt(1, d1 - 1);
    const n2 = randInt(1, d2 - 1);
    const common = (d1 * d2) / gcd(d1, d2);
    const m1 = common / d1;
    const m2 = common / d2;
    const totalNum = n1 * m1 + n2 * m2;
    const ans = formatFraction(totalNum, common);
    return {
      question: `Work out and write in simplest form: ${n1}/${d1} + ${n2}/${d2}`,
      answer: ans,
      solution: `Find the lowest common denominator of ${d1} and ${d2}, which is ${common}. Convert: ${n1 * m1}/${common} + ${n2 * m2}/${common} = ${totalNum}/${common} = ${ans}.`,
      numericCore: [`${n1}/${d1}`, `${n2}/${d2}`, ans],
    };
  }

  // Challenge: mixed number multiplication or division
  const w1 = randInt(1, 3);
  const d1 = pick([3, 4, 5]);
  const n1 = randInt(1, d1 - 1);
  const w2 = randInt(1, 2);
  const d2 = pick([3, 4, 6]);
  const n2 = randInt(1, d2 - 1);
  const imp1 = w1 * d1 + n1;
  const imp2 = w2 * d2 + n2;
  const isDivide = Math.random() > 0.5;
  if (isDivide) {
    const num = imp1 * d2;
    const den = d1 * imp2;
    const ans = formatFraction(num, den);
    return {
      question: `Divide and simplify fully (leave as an improper fraction or integer): ${w1} ${n1}/${d1} ÷ ${w2} ${n2}/${d2}`,
      answer: ans,
      solution: `Convert to improper fractions: ${imp1}/${d1} ÷ ${imp2}/${d2}. Multiply by the reciprocal: (${imp1}/${d1}) × (${d2}/${imp2}) = ${num}/${den} = ${ans}.`,
      numericCore: [`${w1} ${n1}/${d1}`, `${w2} ${n2}/${d2}`, ans],
    };
  }
  const num = imp1 * imp2;
  const den = d1 * d2;
  const ans = formatFraction(num, den);
  return {
    question: `Multiply and simplify fully: ${w1} ${n1}/${d1} × ${w2} ${n2}/${d2}`,
    answer: ans,
    solution: `Convert to improper fractions: ${imp1}/${d1} × ${imp2}/${d2} = ${num}/${den}. Simplify to ${ans}.`,
    numericCore: [`${w1} ${n1}/${d1}`, `${w2} ${n2}/${d2}`, ans],
  };
};

// ---------- 2. Percentages ----------
const genPercentages: GeneratorFn = (level) => {
  if (level === 'support') {
    const pct = pick([10, 20, 25, 30, 50, 75]);
    const base = pick([40, 60, 80, 120, 160, 200, 240, 320]);
    const ans = (pct / 100) * base;
    return {
      question: `Find ${pct}% of ${base}.`,
      answer: `${ans}`,
      solution: `Convert ${pct}% to a decimal (${pct / 100}) and multiply: ${pct / 100} × ${base} = ${ans}.`,
      numericCore: [`${pct}%`, `${base}`, `${ans}`],
    };
  }
  if (level === 'core') {
    const pct = pick([12, 15, 18, 22, 24, 35]);
    const base = pick([150, 200, 250, 300, 450, 500]);
    const inc = Math.random() > 0.45;
    const change = roundTo((pct / 100) * base, 2);
    const ans = inc ? roundTo(base + change, 2) : roundTo(base - change, 2);
    return {
      question: `${inc ? 'Increase' : 'Decrease'} ${base} by ${pct}%.`,
      answer: `${ans}`,
      solution: `Find ${pct}% of ${base} = ${change}. Then ${inc ? 'add to' : 'subtract from'} ${base}: ${base} ${inc ? '+' : '-'} ${change} = ${ans}.`,
      numericCore: [`${base}`, `${pct}%`, `${ans}`],
    };
  }
  // Challenge: reverse percentage
  const pct = pick([15, 20, 25, 30]);
  const orig = pick([80, 120, 160, 200, 240, 300, 400]);
  const isDiscount = Math.random() > 0.5;
  const multiplier = isDiscount ? 1 - pct / 100 : 1 + pct / 100;
  const finalVal = roundTo(orig * multiplier, 2);
  return {
    question: isDiscount
      ? `After a ${pct}% discount, a jacket costs $${finalVal}. Calculate its original price before the discount.`
      : `After a ${pct}% price increase, a textbook costs $${finalVal}. Calculate its original price.`,
    answer: `$${orig}`,
    solution: isDiscount
      ? `The sale price represents ${100 - pct}% (${multiplier}) of the original price. Divide: ${finalVal} ÷ ${multiplier} = $${orig}.`
      : `The new price represents ${100 + pct}% (${multiplier}) of the original price. Divide: ${finalVal} ÷ ${multiplier} = $${orig}.`,
    numericCore: [`${pct}%`, `${finalVal}`, `${orig}`],
  };
};

// ---------- 3. Ratio & Proportion ----------
const genRatio: GeneratorFn = (level) => {
  if (level === 'support') {
    const a = randInt(2, 5);
    const b = randInt(2, 6);
    const [sa, sb] = simplifyFraction(a, b);
    const mult = randInt(2, 5);
    return {
      question: `Write the ratio ${sa * mult} : ${sb * mult} in its simplest form.`,
      answer: `${sa} : ${sb}`,
      solution: `Divide both parts by their highest common factor (${mult}): ${sa * mult} ÷ ${mult} = ${sa} and ${sb * mult} ÷ ${mult} = ${sb}. Answer: ${sa} : ${sb}.`,
      numericCore: [`${sa * mult}`, `${sb * mult}`, `${sa} : ${sb}`],
    };
  }
  if (level === 'core') {
    let a = randInt(2, 5);
    let b = randInt(2, 7);
    const d = gcd(a, b);
    a /= d;
    b /= d;
    if (a === b) b += 1;
    const unit = randInt(4, 15);
    const total = (a + b) * unit;
    return {
      question: `Share $${total} in the ratio ${a} : ${b}.`,
      answer: `$${a * unit} and $${b * unit}`,
      solution: `Total parts = ${a} + ${b} = ${a + b}. Value of 1 part = ${total} ÷ ${a + b} = $${unit}. Shares: ${a} × $${unit} = $${a * unit} and ${b} × $${unit} = $${b * unit}.`,
      numericCore: [`${total}`, `${a}:${b}`, `${a * unit}`, `${b * unit}`],
    };
  }
  // Challenge: 3-part ratio given difference
  let a = randInt(2, 4);
  let b = randInt(a + 2, a + 5);
  let c = randInt(1, 3);
  const unit = randInt(5, 14);
  const diff = (b - a) * unit;
  const total = (a + b + c) * unit;
  return {
    question: `Three partners split profits in the ratio ${a} : ${b} : ${c}. If the second partner receives $${diff} more than the first partner, find the total profit.`,
    answer: `$${total}`,
    solution: `Difference in parts between second and first = ${b} - ${a} = ${b - a} parts. 1 part = $${diff} ÷ ${b - a} = $${unit}. Total parts = ${a} + ${b} + ${c} = ${a + b + c}. Total profit = ${a + b + c} × $${unit} = $${total}.`,
    numericCore: [`${a}:${b}:${c}`, `${diff}`, `${total}`],
  };
};

// ---------- 4. Linear Equations ----------
const genLinearEquations: GeneratorFn = (level) => {
  if (level === 'support') {
    const a = randInt(2, 9);
    const x = randInt(2, 12);
    const b = randInt(1, 15);
    const c = a * x + b;
    return {
      question: `Solve for x: ${a}x + ${b} = ${c}`,
      answer: `x = ${x}`,
      solution: `Subtract ${b} from both sides: ${a}x = ${c - b}. Divide both sides by ${a}: x = ${x}.`,
      numericCore: [`${a}x + ${b} = ${c}`, `${x}`],
    };
  }
  if (level === 'core') {
    const x = randInt(-6, 10) || 4;
    const a = randInt(4, 9);
    const c = randInt(2, a - 1);
    const b = randInt(-9, 12) || 3;
    const d = (a - c) * x + b;
    return {
      question: `Solve for x: ${a}x${signedConst(b)} = ${c}x${signedConst(d)}`,
      answer: `x = ${x}`,
      solution: `Collect x terms on the left: (${a} - ${c})x = ${d} - (${b}), so ${a - c}x = ${d - b}. Divide by ${a - c}: x = ${x}.`,
      numericCore: [`${x}`],
    };
  }
  // Challenge: brackets & negative solution possible
  const x = randInt(-7, 9) || -3;
  const k = randInt(2, 5);
  const p = randInt(2, 6);
  const q = randInt(-5, 6) || 2;
  const m = randInt(1, 4);
  const rhs = k * (p * x + q) - m * x;
  return {
    question: `Solve for x: ${k}(${p}x${signedConst(q)}) - ${m === 1 ? '' : m}x = ${rhs}`,
    answer: `x = ${x}`,
    solution: `Expand the bracket: ${k * p}x${signedConst(k * q)} - ${m === 1 ? '' : m}x = ${rhs}. Combine like terms: ${k * p - m}x = ${rhs - k * q}. Divide by ${k * p - m}: x = ${x}.`,
    numericCore: [`${x}`],
  };
};

// ---------- 5. Simultaneous Equations ----------
const genSimultaneous: GeneratorFn = (level) => {
  const x = level === 'support' ? randInt(1, 6) : randInt(-5, 8) || 3;
  const y = level === 'support' ? randInt(1, 6) : randInt(-5, 8) || -2;

  if (level === 'support') {
    const a = randInt(2, 5);
    const b = randInt(1, 4);
    const c1 = a * x + b * y;
    const c2 = x + b * y;
    return {
      question: `Solve simultaneously:\n${a}x${signedTerm(b, 'y')} = ${c1}\nx${signedTerm(b, 'y')} = ${c2}`,
      answer: `x = ${x}, y = ${y}`,
      solution: `Subtract the second equation from the first to eliminate y: (${a} - 1)x = ${c1 - c2}, so ${a - 1}x = ${c1 - c2} ⇒ x = ${x}. Substitute into equation 2: ${x} + ${b}y = ${c2} ⇒ ${b}y = ${c2 - x} ⇒ y = ${y}.`,
      numericCore: [`x = ${x}`, `y = ${y}`],
    };
  }
  if (level === 'core') {
    const a1 = randInt(2, 5);
    const b1 = randInt(2, 4);
    const a2 = randInt(1, 4);
    const b2 = -b1;
    const c1 = a1 * x + b1 * y;
    const c2 = a2 * x + b2 * y;
    return {
      question: `Solve simultaneously:\n${a1}x${signedTerm(b1, 'y')} = ${c1}\n${a2 === 1 ? '' : a2}x${signedTerm(b2, 'y')} = ${c2}`,
      answer: `x = ${x}, y = ${y}`,
      solution: `Add both equations to eliminate y: (${a1 + a2})x = ${c1 + c2} ⇒ x = ${x}. Substitute x = ${x} into equation 1: ${a1 * x} + ${b1}y = ${c1} ⇒ ${b1}y = ${c1 - a1 * x} ⇒ y = ${y}.`,
      numericCore: [`x = ${x}`, `y = ${y}`],
    };
  }
  // Challenge: requires scaling both equations
  let a1 = randInt(2, 4);
  let b1 = randInt(2, 5);
  let a2 = randInt(2, 5);
  let b2 = randInt(2, 5);
  if (a1 * b2 === a2 * b1) b2 += 1;
  const c1 = a1 * x + b1 * y;
  const c2 = a2 * x + b2 * y;
  return {
    question: `Solve simultaneously:\n${a1}x${signedTerm(b1, 'y')} = ${c1}\n${a2}x${signedTerm(b2, 'y')} = ${c2}`,
    answer: `x = ${x}, y = ${y}`,
    solution: `Multiply eq.1 by ${b2} and eq.2 by ${b1} to match y coefficients (${b1 * b2}y): (${a1 * b2}x + ${b1 * b2}y = ${c1 * b2}) and (${a2 * b1}x + ${b1 * b2}y = ${c2 * b1}). Subtract: ${a1 * b2 - a2 * b1}x = ${c1 * b2 - c2 * b1} ⇒ x = ${x}. Substituting back gives y = ${y}.`,
    numericCore: [`x = ${x}`, `y = ${y}`],
  };
};

// ---------- 6. Quadratic Equations ----------
const genQuadratics: GeneratorFn = (level) => {
  if (level === 'support') {
    const r1 = randInt(1, 7);
    const r2 = randInt(1, 7);
    const b = -(r1 + r2);
    const c = r1 * r2;
    const roots = r1 === r2 ? `x = ${r1}` : `x = ${Math.min(r1, r2)} or x = ${Math.max(r1, r2)}`;
    return {
      question: `Solve by factorising: x²${signedTerm(b, 'x')}${signedConst(c)} = 0`,
      answer: roots,
      solution: `Find two numbers that multiply to ${c} and add to ${b}: -${r1} and -${r2}. Factorise: (x - ${r1})(x - ${r2}) = 0. Hence ${roots}.`,
      numericCore: [`x²${signedTerm(b, 'x')}${signedConst(c)} = 0`, roots],
      diagram: {
        kind: 'parabola',
        r1,
        r2,
        a: 1,
        equationLabel: `x²${signedTerm(b, 'x')}${signedConst(c)}`,
      },
    };
  }
  if (level === 'core') {
    const r1 = randInt(-7, -1);
    const r2 = randInt(2, 8);
    const b = -(r1 + r2);
    const c = r1 * r2;
    const roots = `x = ${r1} or x = ${r2}`;
    return {
      question: `Solve: x²${signedTerm(b, 'x')}${signedConst(c)} = 0`,
      answer: roots,
      solution: `Factorise into (x + ${-r1})(x - ${r2}) = 0. Setting each bracket to zero gives ${roots}.`,
      numericCore: [`x²${signedTerm(b, 'x')}${signedConst(c)} = 0`, `${r1}`, `${r2}`],
      diagram: {
        kind: 'parabola',
        r1,
        r2,
        a: 1,
        equationLabel: `x²${signedTerm(b, 'x')}${signedConst(c)}`,
      },
    };
  }
  // Challenge: non-monic ax^2 + bx + c = 0
  const a = pick([2, 3]);
  const p = randInt(-5, 5) || 2;
  const q = randInt(-4, 4) || -1;
  // (ax - p)(x - q) = ax^2 - (aq + p)x + pq
  const B = -(a * q + p);
  const C = p * q;
  const r1Str = formatFraction(p, a);
  const roots = `x = ${r1Str} or x = ${q}`;
  return {
    question: `Solve: ${a}x²${signedTerm(B, 'x')}${signedConst(C)} = 0`,
    answer: roots,
    solution: `Factorise as (${a}x${signedConst(-p)})(x${signedConst(-q)}) = 0. Setting each factor to 0 gives ${a}x = ${p} ⇒ x = ${r1Str}, and x = ${q}.`,
    numericCore: [`${r1Str}`, `${q}`],
    diagram: {
      kind: 'parabola',
      r1: p / a,
      r2: q,
      a,
      equationLabel: `${a}x²${signedTerm(B, 'x')}${signedConst(C)}`,
    },
  };
};

// ---------- 7. Indices & Exponents ----------
const genIndices: GeneratorFn = (level) => {
  if (level === 'support') {
    const a = randInt(2, 7);
    const b = randInt(2, 6);
    const isMult = Math.random() > 0.4;
    if (isMult) {
      return {
        question: `Simplify, leaving your answer in index form: x^${a} × x^${b}`,
        answer: `x^${a + b}`,
        solution: `When multiplying powers with the same base, add the indices: x^(${a} + ${b}) = x^${a + b}.`,
        numericCore: [`x^${a + b}`],
      };
    }
    const big = a + b;
    return {
      question: `Simplify, leaving your answer in index form: x^${big} ÷ x^${a}`,
      answer: `x^${b}`,
      solution: `When dividing powers with the same base, subtract the indices: x^(${big} - ${a}) = x^${b}.`,
      numericCore: [`x^${b}`],
    };
  }
  if (level === 'core') {
    const k = randInt(2, 4);
    const p = randInt(2, 5);
    const m = randInt(2, 4);
    const coeff = Math.pow(k, m);
    return {
      question: `Simplify fully: (${k}x^${p})^${m}`,
      answer: `${coeff}x^${p * m}`,
      solution: `Raise both the coefficient and the variable power to ${m}: ${k}^${m} × x^(${p} × ${m}) = ${coeff}x^${p * m}.`,
      numericCore: [`${coeff}x^${p * m}`],
    };
  }
  // Challenge: negative or fractional index evaluation
  const base = pick([4, 8, 9, 16, 25, 27]);
  if (base === 8 || base === 27) {
    const cubeRoot = base === 8 ? 2 : 3;
    const p = 2;
    const ans = formatFraction(1, Math.pow(cubeRoot, p));
    return {
      question: `Evaluate without a calculator: ${base}^(-2/3)`,
      answer: ans,
      solution: `A negative index means reciprocal, denominator 3 means cube root, numerator 2 means square: (∛${base})^-2 = (${cubeRoot})^-2 = 1/${cubeRoot}² = ${ans}.`,
      numericCore: [`${base}`, ans],
    };
  }
  const sqRoot = Math.sqrt(base);
  const ans = formatFraction(1, Math.pow(sqRoot, 3));
  return {
    question: `Evaluate without a calculator: ${base}^(-3/2)`,
    answer: ans,
    solution: `Take the square root first, then cube and invert: (√${base})^-3 = ${sqRoot}^-3 = 1/${sqRoot}³ = ${ans}.`,
    numericCore: [`${base}`, ans],
  };
};

// ---------- 8. Sequences ----------
const genSequences: GeneratorFn = (level) => {
  if (level === 'support') {
    const d = randInt(2, 7);
    const a1 = randInt(3, 12);
    const seq = [0, 1, 2, 3].map((i) => a1 + i * d);
    const next = a1 + 4 * d;
    return {
      question: `Find the next two terms in the arithmetic sequence: ${seq.join(', ')}, ...`,
      answer: `${next}, ${next + d}`,
      solution: `The common difference is +${d}. Add ${d} to ${seq[3]} to get ${next}, then add ${d} again to get ${next + d}.`,
      numericCore: [`${next}`, `${next + d}`],
    };
  }
  if (level === 'core') {
    const d = randInt(3, 8);
    const c = randInt(-4, 9) || 2;
    const seq = [1, 2, 3, 4].map((n) => d * n + c);
    const term20 = d * 20 + c;
    const rule = `${d}n${signedConst(c)}`;
    return {
      question: `For the sequence ${seq.join(', ')}, ... find (a) the nth term rule and (b) the 20th term.`,
      answer: `(a) ${rule}, (b) ${term20}`,
      solution: `Common difference = ${d}, so the rule starts with ${d}n. At n = 1, ${d}(1) = ${d}, and we need ${seq[0]}, so add ${c}: nth term = ${rule}. For n = 20: ${d}(20)${signedConst(c)} = ${term20}.`,
      numericCore: [rule, `${term20}`],
    };
  }
  // Challenge: quadratic sequence an^2 + bn + c
  const a = pick([1, 2]);
  const b = randInt(-2, 4);
  const c = randInt(1, 6);
  const seq = [1, 2, 3, 4, 5].map((n) => a * n * n + b * n + c);
  const rule = `${a === 1 ? '' : a}n²${signedTerm(b, 'n')}${signedConst(c)}`;
  return {
    question: `Find the nth term of the quadratic sequence: ${seq.join(', ')}, ...`,
    answer: rule,
    solution: `First differences: ${seq[1] - seq[0]}, ${seq[2] - seq[1]}, ${seq[3] - seq[2]}, ${seq[4] - seq[3]}. Second difference is constant = ${2 * a}, so coefficient of n² is ${a}. Subtracting ${a === 1 ? '' : a}n² leaves a linear sequence with nth term ${b === 0 ? c : `${b}n${signedConst(c)}`}. Full rule: ${rule}.`,
    numericCore: [rule],
  };
};

// ---------- 9. Pythagoras ----------
const genPythagoras: GeneratorFn = (level) => {
  const triples: Array<[number, number, number]> = [
    [3, 4, 5],
    [5, 12, 13],
    [6, 8, 10],
    [8, 15, 17],
    [9, 12, 15],
  ];

  if (level === 'support') {
    const [a, b, c] = pick(triples);
    return {
      question: `A right-angled triangle has two shorter sides of length ${a} cm and ${b} cm. Calculate the length of the hypotenuse x.`,
      answer: `${c} cm`,
      solution: `Using a² + b² = c²: x² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}. Taking the square root: x = √${c * c} = ${c} cm.`,
      numericCore: [`${a}`, `${b}`, `${c}`],
      diagram: {
        kind: 'right_triangle',
        aLabel: `${a} cm`,
        bLabel: `${b} cm`,
        cLabel: `x`,
      },
    };
  }
  if (level === 'core') {
    const [a, b, c] = pick(triples);
    return {
      question: `A right-angled triangle has hypotenuse ${c} cm and one shorter side ${a} cm. Find the missing side x.`,
      answer: `${b} cm`,
      solution: `Rearrange Pythagoras' theorem: x² = ${c}² - ${a}² = ${c * c} - ${a * a} = ${b * b}. Thus x = √${b * b} = ${b} cm.`,
      numericCore: [`${c}`, `${a}`, `${b}`],
      diagram: {
        kind: 'right_triangle',
        aLabel: `${a} cm`,
        bLabel: `x`,
        cLabel: `${c} cm`,
      },
    };
  }
  // Challenge: non-triple decimal + perimeter
  const a = randInt(5, 11);
  const c = randInt(a + 3, a + 9);
  const b = roundTo(Math.sqrt(c * c - a * a), 2);
  return {
    question: `A ladder of length ${c} m leans against a vertical wall with its foot ${a} m from the base. How high up the wall does the ladder reach? (Give your answer to 2 d.p.)`,
    answer: `${b} m`,
    solution: `Height² = ${c}² - ${a}² = ${c * c - a * a}. Height = √${c * c - a * a} ≈ ${b} m.`,
    numericCore: [`${c}`, `${a}`, `${b}`],
    diagram: {
      kind: 'right_triangle',
      aLabel: `x`,
      bLabel: `${a} m`,
      cLabel: `${c} m`,
    },
  };
};

// ---------- 10. Trigonometry ----------
const genTrigonometry: GeneratorFn = (level) => {
  if (level === 'support') {
    const hyp = randInt(8, 20);
    const angle = pick([30, 35, 40, 45, 50, 55, 60]);
    const opp = roundTo(hyp * Math.sin((angle * Math.PI) / 180), 2);
    return {
      question: `In a right-angled triangle, the hypotenuse is ${hyp} cm and one angle is ${angle}°. Calculate the side x opposite to the ${angle}° angle (to 2 d.p.).`,
      answer: `${opp} cm`,
      solution: `Use sin θ = Opposite / Hypotenuse: sin(${angle}°) = x / ${hyp}. Therefore x = ${hyp} × sin(${angle}°) = ${opp} cm.`,
      numericCore: [`${hyp}`, `${angle}°`, `${opp}`],
      diagram: {
        kind: 'right_triangle',
        aLabel: `x`,
        bLabel: ``,
        cLabel: `${hyp} cm`,
        angleLabel: `${angle}°`,
      },
    };
  }
  if (level === 'core') {
    const adj = randInt(6, 18);
    const angle = pick([28, 32, 38, 42, 52, 62]);
    const opp = roundTo(adj * Math.tan((angle * Math.PI) / 180), 2);
    return {
      question: `In a right-angled triangle, the side adjacent to angle ${angle}° is ${adj} cm. Calculate the opposite side x (to 2 d.p.).`,
      answer: `${opp} cm`,
      solution: `Use tan θ = Opposite / Adjacent: tan(${angle}°) = x / ${adj}. So x = ${adj} × tan(${angle}°) = ${opp} cm.`,
      numericCore: [`${adj}`, `${angle}°`, `${opp}`],
      diagram: {
        kind: 'right_triangle',
        aLabel: `x`,
        bLabel: `${adj} cm`,
        cLabel: ``,
        angleLabel: `${angle}°`,
      },
    };
  }
  // Challenge: finding angle theta
  const opp = randInt(5, 14);
  const hyp = randInt(opp + 3, opp + 12);
  const theta = roundTo((Math.asin(opp / hyp) * 180) / Math.PI, 1);
  return {
    question: `A right-angled triangle has an opposite side of ${opp} cm and a hypotenuse of ${hyp} cm. Calculate angle θ to 1 decimal place.`,
    answer: `${theta}°`,
    solution: `sin(θ) = ${opp} / ${hyp} = ${roundTo(opp / hyp, 4)}. Take the inverse sine: θ = sin⁻¹(${opp}/${hyp}) ≈ ${theta}°.`,
    numericCore: [`${opp}`, `${hyp}`, `${theta}°`],
    diagram: {
      kind: 'right_triangle',
      aLabel: `${opp} cm`,
      bLabel: ``,
      cLabel: `${hyp} cm`,
      angleLabel: `θ`,
    },
  };
};

// ---------- 11. Area & Perimeter ----------
const genAreaPerimeter: GeneratorFn = (level) => {
  if (level === 'support') {
    const w = randInt(4, 14);
    const h = randInt(3, 11);
    const area = w * h;
    const perim = 2 * (w + h);
    return {
      question: `Calculate (a) the area and (b) the perimeter of a rectangle with length ${w} cm and width ${h} cm.`,
      answer: `Area = ${area} cm², Perimeter = ${perim} cm`,
      solution: `Area = length × width = ${w} × ${h} = ${area} cm². Perimeter = 2(${w} + ${h}) = ${perim} cm.`,
      numericCore: [`${w}`, `${h}`, `${area}`, `${perim}`],
      diagram: {
        kind: 'rectangle_or_trapezium',
        shape: 'rectangle',
        labels: [`${w} cm`, `${h} cm`],
      },
    };
  }
  if (level === 'core') {
    const a = randInt(5, 10);
    const b = randInt(a + 3, a + 10);
    const h = randInt(4, 9);
    const area = 0.5 * (a + b) * h;
    return {
      question: `Find the area of a trapezium with parallel sides ${a} cm and ${b} cm, and perpendicular height ${h} cm.`,
      answer: `${area} cm²`,
      solution: `Area = ½(a + b) × h = ½(${a} + ${b}) × ${h} = ${0.5 * (a + b)} × ${h} = ${area} cm².`,
      numericCore: [`${a}`, `${b}`, `${h}`, `${area}`],
      diagram: {
        kind: 'rectangle_or_trapezium',
        shape: 'trapezium',
        labels: [`${a} cm`, `${b} cm`, `${h} cm`],
      },
    };
  }
  // Challenge: circle / semicircle area & perimeter
  const r = randInt(4, 12);
  const area = roundTo(Math.PI * r * r, 2);
  const circ = roundTo(2 * Math.PI * r, 2);
  return {
    question: `A circular garden has radius ${r} m. Calculate (a) its area and (b) its circumference, giving answers to 2 decimal places.`,
    answer: `Area = ${area} m², Circumference = ${circ} m`,
    solution: `Area = πr² = π × ${r}² = ${r * r}π ≈ ${area} m². Circumference = 2πr = 2 × π × ${r} = ${2 * r}π ≈ ${circ} m.`,
    numericCore: [`${r}`, `${area}`, `${circ}`],
    diagram: {
      kind: 'rectangle_or_trapezium',
      shape: 'circle',
      labels: [`r = ${r} m`],
    },
  };
};

// ---------- 12. Volume ----------
const genVolume: GeneratorFn = (level) => {
  if (level === 'support') {
    const l = randInt(4, 10);
    const w = randInt(3, 8);
    const h = randInt(2, 7);
    const vol = l * w * h;
    return {
      question: `Calculate the volume of a cuboid measuring ${l} cm by ${w} cm by ${h} cm.`,
      answer: `${vol} cm³`,
      solution: `Volume = length × width × height = ${l} × ${w} × ${h} = ${vol} cm³.`,
      numericCore: [`${l}`, `${w}`, `${h}`, `${vol}`],
      diagram: {
        kind: 'prism_or_cylinder',
        shape: 'cuboid',
        labels: [`${l} cm`, `${w} cm`, `${h} cm`],
      },
    };
  }
  if (level === 'core') {
    const b = randInt(4, 10);
    const h = randInt(3, 8);
    const len = randInt(6, 15);
    const vol = 0.5 * b * h * len;
    return {
      question: `A triangular prism has a triangular cross-section of base ${b} cm and height ${h} cm. Its length is ${len} cm. Find its volume.`,
      answer: `${vol} cm³`,
      solution: `Cross-sectional area = ½ × ${b} × ${h} = ${0.5 * b * h} cm². Volume = area × length = ${0.5 * b * h} × ${len} = ${vol} cm³.`,
      numericCore: [`${b}`, `${h}`, `${len}`, `${vol}`],
      diagram: {
        kind: 'prism_or_cylinder',
        shape: 'triangular_prism',
        labels: [`${b} cm`, `${h} cm`, `${len} cm`],
      },
    };
  }
  // Challenge: cylinder volume + surface area
  const r = randInt(3, 8);
  const h = randInt(6, 14);
  const vol = roundTo(Math.PI * r * r * h, 1);
  const sa = roundTo(2 * Math.PI * r * (r + h), 1);
  return {
    question: `A closed metal cylinder has radius ${r} cm and height ${h} cm. Calculate (a) its volume and (b) its total surface area (to 1 d.p.).`,
    answer: `V = ${vol} cm³, SA = ${sa} cm²`,
    solution: `Volume = πr²h = π × ${r}² × ${h} ≈ ${vol} cm³. Total Surface Area = 2πr² + 2πrh = 2π(${r})(${r} + ${h}) ≈ ${sa} cm².`,
    numericCore: [`${r}`, `${h}`, `${vol}`, `${sa}`],
    diagram: {
      kind: 'prism_or_cylinder',
      shape: 'cylinder',
      labels: [`r = ${r} cm`, `h = ${h} cm`],
    },
  };
};

// ---------- 13. Probability ----------
const genProbability: GeneratorFn = (level) => {
  if (level === 'support') {
    const red = randInt(2, 6);
    const blue = randInt(3, 7);
    const green = randInt(1, 5);
    const total = red + blue + green;
    const ans = formatFraction(red, total);
    return {
      question: `A bag contains ${red} red, ${blue} blue, and ${green} green counters. One counter is chosen at random. What is the probability that it is red?`,
      answer: ans,
      solution: `Total counters = ${red} + ${blue} + ${green} = ${total}. P(red) = ${red}/${total} = ${ans}.`,
      numericCore: [`${red}`, `${blue}`, `${green}`, ans],
      diagram: {
        kind: 'probability_bag',
        counts: [
          { label: 'Red', count: red, color: '#dc2626' },
          { label: 'Blue', count: blue, color: '#2563eb' },
          { label: 'Green', count: green, color: '#059669' },
        ],
      },
    };
  }
  if (level === 'core') {
    const pWin = roundTo(randInt(15, 45) / 100, 2);
    const pNot = roundTo(1 - pWin, 2);
    const trials = pick([100, 200, 300, 400]);
    const expected = roundTo(pWin * trials, 0);
    return {
      question: `The probability that a spinner lands on Gold is ${pWin}. (a) What is the probability it does NOT land on Gold? (b) If spun ${trials} times, how many times would you expect Gold?`,
      answer: `(a) ${pNot}, (b) ${expected}`,
      solution: `(a) Complementary probability = 1 - ${pWin} = ${pNot}. (b) Expected frequency = ${pWin} × ${trials} = ${expected}.`,
      numericCore: [`${pWin}`, `${pNot}`, `${expected}`],
    };
  }
  // Challenge: without replacement
  const red = randInt(3, 6);
  const blue = randInt(4, 7);
  const total = red + blue;
  const num = red * (red - 1);
  const den = total * (total - 1);
  const ans = formatFraction(num, den);
  return {
    question: `A box holds ${red} red and ${blue} blue marbles. Two marbles are drawn one after another WITHOUT replacement. Find the probability that both marbles are red.`,
    answer: ans,
    solution: `First draw P(red) = ${red}/${total}. Without replacement, ${red - 1} red remain out of ${total - 1}: P(second red) = ${red - 1}/${total - 1}. Multiply: (${red}/${total}) × (${red - 1}/${total - 1}) = ${num}/${den} = ${ans}.`,
    numericCore: [`${red}`, `${blue}`, ans],
    diagram: {
      kind: 'probability_bag',
      counts: [
        { label: 'Red', count: red, color: '#dc2626' },
        { label: 'Blue', count: blue, color: '#2563eb' },
      ],
    },
  };
};

// ---------- 14. Averages ----------
const genAverages: GeneratorFn = (level) => {
  if (level === 'support') {
    const base = randInt(4, 15);
    const nums = [base, base + 2, base + 2, base + 5, base + 6];
    const sum = nums.reduce((acc, n) => acc + n, 0);
    const mean = sum / 5;
    const median = nums[2];
    const mode = nums[1];
    return {
      question: `For the data set: ${nums.join(', ')}, find the mean, median, and mode.`,
      answer: `Mean = ${mean}, Median = ${median}, Mode = ${mode}`,
      solution: `Sum = ${sum}, Mean = ${sum} ÷ 5 = ${mean}. Ordered middle value is ${median}. Most frequent value is ${mode}.`,
      numericCore: [`${mean}`, `${median}`, `${mode}`],
    };
  }
  if (level === 'core') {
    const targetMean = randInt(10, 22);
    const vals = [targetMean - 4, targetMean - 1, targetMean + 2, targetMean + 3, targetMean + 5];
    const sum = vals.reduce((a, b) => a + b, 0);
    const mean = roundTo(sum / vals.length, 1);
    const range = vals[vals.length - 1] - vals[0];
    return {
      question: `Five quiz scores are: ${vals[1]}, ${vals[4]}, ${vals[0]}, ${vals[3]}, ${vals[2]}. Calculate the mean and the range.`,
      answer: `Mean = ${mean}, Range = ${range}`,
      solution: `Sum = ${sum}. Mean = ${sum} ÷ 5 = ${mean}. Range = highest - lowest = ${vals[4]} - ${vals[0]} = ${range}.`,
      numericCore: [`${mean}`, `${range}`],
    };
  }
  // Challenge: reverse mean
  const n = randInt(4, 6);
  const oldMean = randInt(12, 24);
  const newVal = oldMean + pick([6, 8, 10, 12]);
  const newTotal = n * oldMean + newVal;
  const newMean = roundTo(newTotal / (n + 1), 2);
  return {
    question: `The mean of ${n} test scores is ${oldMean}. A new student takes the test and scores ${newVal}. Calculate the new mean of all ${n + 1} scores (to 2 d.p.).`,
    answer: `${newMean}`,
    solution: `Original total = ${n} × ${oldMean} = ${n * oldMean}. New total = ${n * oldMean} + ${newVal} = ${newTotal}. New mean = ${newTotal} ÷ ${n + 1} = ${newMean}.`,
    numericCore: [`${n}`, `${oldMean}`, `${newVal}`, `${newMean}`],
  };
};

// ---------- 15. Gradient & Line Equations ----------
const genGradient: GeneratorFn = (level) => {
  if (level === 'support') {
    const x1 = randInt(1, 3);
    const y1 = randInt(1, 4);
    const dx = randInt(2, 4);
    const m = randInt(2, 5);
    const x2 = x1 + dx;
    const y2 = y1 + m * dx;
    return {
      question: `Find the gradient (slope) of the straight line passing through A(${x1}, ${y1}) and B(${x2}, ${y2}).`,
      answer: `m = ${m}`,
      solution: `Gradient m = (y₂ - y₁) / (x₂ - x₁) = (${y2} - ${y1}) / (${x2} - ${x1}) = ${y2 - y1} / ${dx} = ${m}.`,
      numericCore: [`${x1}`, `${y1}`, `${x2}`, `${y2}`, `${m}`],
      diagram: {
        kind: 'coordinate_line',
        x1,
        y1,
        x2,
        y2,
      },
    };
  }
  if (level === 'core') {
    const m = pick([-3, -2, 2, 3, 4]);
    const c = randInt(-4, 6) || 3;
    const x1 = randInt(1, 3);
    const x2 = x1 + randInt(2, 3);
    const y1 = m * x1 + c;
    const y2 = m * x2 + c;
    const eq = `y = ${m}x${signedConst(c)}`;
    return {
      question: `Find the equation of the line passing through (${x1}, ${y1}) and (${x2}, ${y2}) in the form y = mx + c.`,
      answer: eq,
      solution: `Gradient m = (${y2} - ${y1}) / (${x2} - ${x1}) = ${m}. Substitute (${x1}, ${y1}) into y = ${m}x + c: ${y1} = ${m * x1} + c ⇒ c = ${c}. Equation: ${eq}.`,
      numericCore: [eq],
      diagram: {
        kind: 'coordinate_line',
        x1,
        y1,
        x2,
        y2,
      },
    };
  }
  // Challenge: perpendicular line
  const m1 = pick([2, 3, 4]);
  const c1 = randInt(1, 7);
  const px = m1 * randInt(1, 3);
  const py = randInt(2, 8);
  // perpendicular m2 = -1/m1
  const m2Str = `-1/${m1}`;
  const c2 = py + px / m1;
  const eq = `y = ${m2Str}x${signedConst(c2)}`;
  return {
    question: `Find the equation of the line perpendicular to y = ${m1}x + ${c1} that passes through the point (${px}, ${py}).`,
    answer: eq,
    solution: `Perpendicular gradient m₂ = -1 / ${m1} = ${m2Str}. Substitute (${px}, ${py}): ${py} = (${m2Str})(${px}) + c ⇒ ${py} = -${px / m1} + c ⇒ c = ${c2}. Equation: ${eq}.`,
    numericCore: [eq],
  };
};

// ---------- 16. Physics: Speed & Motion ----------
const genSpeedMotion: GeneratorFn = (level) => {
  if (level === 'support') {
    const v = randInt(6, 18);
    const t = randInt(4, 15);
    const d = v * t;
    return {
      question: `A cyclist travels ${d} m in ${t} s at constant speed. Calculate their speed in m/s.`,
      answer: `${v} m/s`,
      solution: `Speed v = distance ÷ time = ${d} ÷ ${t} = ${v} m/s.`,
      numericCore: [`${d}`, `${t}`, `${v}`],
    };
  }
  if (level === 'core') {
    const v = pick([40, 50, 60, 75, 80, 90]);
    const mins = pick([15, 20, 30, 45]);
    const hours = mins / 60;
    const d = roundTo(v * hours, 2);
    return {
      question: `A train moves at a steady speed of ${v} km/h for ${mins} minutes. Calculate the distance travelled in km.`,
      answer: `${d} km`,
      solution: `Convert time to hours: ${mins} min = ${mins}/60 = ${hours} h. Distance = speed × time = ${v} × ${hours} = ${d} km.`,
      numericCore: [`${v}`, `${mins}`, `${d}`],
    };
  }
  // Challenge: km/h to m/s conversion
  const ms = pick([10, 15, 20, 25, 30]);
  const kmh = roundTo(ms * 3.6, 0);
  const t = randInt(8, 20);
  const d = ms * t;
  return {
    question: `A car travels at ${kmh} km/h. Convert this speed to m/s and calculate how far it travels in ${t} seconds.`,
    answer: `${ms} m/s, ${d} m`,
    solution: `Divide by 3.6 to convert km/h to m/s: ${kmh} ÷ 3.6 = ${ms} m/s. Distance in ${t} s = ${ms} × ${t} = ${d} m.`,
    numericCore: [`${kmh}`, `${ms}`, `${d}`],
  };
};

// ---------- 17. Physics: Acceleration ----------
const genAcceleration: GeneratorFn = (level) => {
  if (level === 'support') {
    const a = randInt(2, 6);
    const t = randInt(3, 8);
    const v = a * t;
    return {
      question: `A sprinter accelerates uniformly from rest to ${v} m/s in ${t} s. Calculate their acceleration.`,
      answer: `${a} m/s²`,
      solution: `a = (v - u) / t = (${v} - 0) / ${t} = ${a} m/s².`,
      numericCore: [`${v}`, `${t}`, `${a}`],
      diagram: {
        kind: 'kinematics_graph',
        u: 0,
        v,
        t,
        mode: 'velocity_time',
      },
    };
  }
  if (level === 'core') {
    const u = randInt(4, 14);
    const a = randInt(2, 5);
    const t = randInt(3, 7);
    const v = u + a * t;
    return {
      question: `A car speeds up uniformly from ${u} m/s to ${v} m/s over ${t} s. Calculate its acceleration.`,
      answer: `${a} m/s²`,
      solution: `a = (v - u) / t = (${v} - ${u}) / ${t} = ${v - u} / ${t} = ${a} m/s².`,
      numericCore: [`${u}`, `${v}`, `${t}`, `${a}`],
      diagram: {
        kind: 'kinematics_graph',
        u,
        v,
        t,
        mode: 'velocity_time',
      },
    };
  }
  // Challenge: v^2 = u^2 + 2as (braking distance)
  const a = -randInt(2, 5);
  const u = pick([12, 16, 20, 24, 30]);
  const absA = Math.abs(a);
  const s = roundTo((u * u) / (2 * absA), 2);
  return {
    question: `A vehicle travelling at ${u} m/s brakes with constant deceleration of ${absA} m/s² until it stops. Calculate the braking distance.`,
    answer: `${s} m`,
    solution: `Using v² = u² + 2as with v = 0 and a = -${absA} m/s²: 0 = ${u}² + 2(-${absA})s ⇒ ${2 * absA}s = ${u * u} ⇒ s = ${s} m.`,
    numericCore: [`${u}`, `${absA}`, `${s}`],
    diagram: {
      kind: 'kinematics_graph',
      u,
      v: 0,
      t: roundTo(u / absA, 1),
      mode: 'velocity_time',
    },
  };
};

// ---------- 18. Physics: Forces (F = ma) ----------
const genForces: GeneratorFn = (level) => {
  if (level === 'support') {
    const m = randInt(3, 15);
    const a = randInt(2, 8);
    const f = m * a;
    return {
      question: `Calculate the resultant force needed to give a ${m} kg object an acceleration of ${a} m/s².`,
      answer: `${f} N`,
      solution: `Using Newton's second law F = m × a: F = ${m} × ${a} = ${f} N.`,
      numericCore: [`${m}`, `${a}`, `${f}`],
      diagram: {
        kind: 'free_body',
        massLabel: `${m} kg`,
        forceRightLabel: `F = ?`,
      },
    };
  }
  if (level === 'core') {
    const a = randInt(2, 6);
    const m = randInt(5, 25);
    const f = m * a;
    return {
      question: `A horizontal force of ${f} N acts on a trolley, giving it an acceleration of ${a} m/s². Find the mass of the trolley.`,
      answer: `${m} kg`,
      solution: `Rearrange F = ma to m = F / a: m = ${f} ÷ ${a} = ${m} kg.`,
      numericCore: [`${f}`, `${a}`, `${m}`],
      diagram: {
        kind: 'free_body',
        massLabel: `m = ?`,
        forceRightLabel: `${f} N`,
      },
    };
  }
  // Challenge: resultant force with friction
  const m = randInt(10, 40);
  const a = randInt(2, 5);
  const friction = randInt(20, 80);
  const driving = m * a + friction;
  return {
    question: `A ${m} kg crate is pushed forward with a driving force of ${driving} N against a constant friction force of ${friction} N. Calculate the acceleration of the crate.`,
    answer: `${a} m/s²`,
    solution: `Resultant force F_net = ${driving} - ${friction} = ${driving - friction} N. Then a = F_net / m = ${driving - friction} ÷ ${m} = ${a} m/s².`,
    numericCore: [`${m}`, `${driving}`, `${friction}`, `${a}`],
    diagram: {
      kind: 'free_body',
      massLabel: `${m} kg`,
      forceRightLabel: `${driving} N`,
      forceLeftLabel: `${friction} N`,
    },
  };
};

// ---------- 19. Physics: Energy ----------
const genEnergy: GeneratorFn = (level) => {
  if (level === 'support') {
    const m = randInt(2, 10);
    const h = randInt(3, 12);
    const g = 9.8;
    const gpe = roundTo(m * g * h, 1);
    return {
      question: `A ${m} kg book is lifted ${h} m vertically onto a high shelf. Calculate its gain in gravitational potential energy (take g = 9.8 m/s²).`,
      answer: `${gpe} J`,
      solution: `GPE = m × g × h = ${m} × 9.8 × ${h} = ${gpe} J.`,
      numericCore: [`${m}`, `${h}`, `${gpe}`],
    };
  }
  if (level === 'core') {
    const m = randInt(2, 12);
    const v = randInt(4, 14);
    const ke = roundTo(0.5 * m * v * v, 1);
    return {
      question: `A ${m} kg ball moves at ${v} m/s. Calculate its kinetic energy.`,
      answer: `${ke} J`,
      solution: `KE = ½mv² = 0.5 × ${m} × ${v}² = 0.5 × ${m} × ${v * v} = ${ke} J.`,
      numericCore: [`${m}`, `${v}`, `${ke}`],
    };
  }
  // Challenge: conservation of energy (mgh = 1/2 mv^2 => v = sqrt(2gh))
  const h = pick([5, 10, 15, 20, 25]);
  const v = roundTo(Math.sqrt(2 * 9.8 * h), 2);
  return {
    question: `A roller-coaster car starts from rest at the top of a ${h} m hill. Ignoring friction, calculate its speed at the bottom (g = 9.8 m/s², to 2 d.p.).`,
    answer: `${v} m/s`,
    solution: `By energy conservation, GPE lost = KE gained: mgh = ½mv². Mass m cancels: v = √(2gh) = √(2 × 9.8 × ${h}) = √${roundTo(2 * 9.8 * h, 1)} ≈ ${v} m/s.`,
    numericCore: [`${h}`, `${v}`],
    diagram: {
      kind: 'energy_ramp',
      heightLabel: `${h} m`,
      massLabel: `u = 0`,
      speedLabel: `v = ?`,
    },
  };
};

// ---------- 20. Physics: Electricity ----------
const genElectricity: GeneratorFn = (level) => {
  if (level === 'support') {
    const i = randInt(2, 8);
    const r = randInt(3, 12);
    const v = i * r;
    return {
      question: `A current of ${i} A flows through a ${r} Ω resistor. Calculate the potential difference (voltage) across it.`,
      answer: `${v} V`,
      solution: `Using Ohm's law V = I × R: V = ${i} × ${r} = ${v} V.`,
      numericCore: [`${i}`, `${r}`, `${v}`],
      diagram: {
        kind: 'circuit',
        topology: 'single',
        voltageLabel: `V = ?`,
        resistorLabels: [`${r} Ω (${i} A)`],
      },
    };
  }
  if (level === 'core') {
    const r1 = randInt(4, 12);
    const r2 = randInt(4, 12);
    const i = randInt(2, 5);
    const rTotal = r1 + r2;
    const v = i * rTotal;
    return {
      question: `Two resistors of ${r1} Ω and ${r2} Ω are connected in series to a ${v} V battery. Find (a) total resistance and (b) circuit current.`,
      answer: `R_total = ${rTotal} Ω, I = ${i} A`,
      solution: `In series, R_total = ${r1} + ${r2} = ${rTotal} Ω. Current I = V / R_total = ${v} ÷ ${rTotal} = ${i} A.`,
      numericCore: [`${r1}`, `${r2}`, `${v}`, `${rTotal}`, `${i}`],
      diagram: {
        kind: 'circuit',
        topology: 'series',
        voltageLabel: `${v} V`,
        resistorLabels: [`${r1} Ω`, `${r2} Ω`],
      },
    };
  }
  // Challenge: parallel resistors
  const pairs: Array<[number, number, number]> = [
    [6, 3, 2],
    [12, 4, 3],
    [10, 10, 5],
    [12, 6, 4],
    [20, 5, 4],
  ];
  const [r1, r2, rEq] = pick(pairs);
  const v = rEq * randInt(2, 6);
  const iTotal = v / rEq;
  return {
    question: `Resistors of ${r1} Ω and ${r2} Ω are connected in parallel across a ${v} V supply. Calculate (a) the equivalent resistance and (b) the total current drawn from the supply.`,
    answer: `R_eq = ${rEq} Ω, I_total = ${iTotal} A`,
    solution: `1/R_eq = 1/${r1} + 1/${r2} = ${r1 + r2}/${r1 * r2} ⇒ R_eq = ${rEq} Ω. Total current I = V / R_eq = ${v} ÷ ${rEq} = ${iTotal} A.`,
    numericCore: [`${r1}`, `${r2}`, `${v}`, `${rEq}`, `${iTotal}`],
    diagram: {
      kind: 'circuit',
      topology: 'parallel',
      voltageLabel: `${v} V`,
      resistorLabels: [`${r1} Ω`, `${r2} Ω`],
    },
  };
};

// ---------- 21. Physics: Density & Pressure ----------
const genDensityPressure: GeneratorFn = (level) => {
  if (level === 'support') {
    const rho = randInt(2, 9);
    const v = randInt(4, 15);
    const m = rho * v;
    return {
      question: `A metal block has mass ${m} g and volume ${v} cm³. Calculate its density in g/cm³.`,
      answer: `${rho} g/cm³`,
      solution: `Density ρ = mass ÷ volume = ${m} ÷ ${v} = ${rho} g/cm³.`,
      numericCore: [`${m}`, `${v}`, `${rho}`],
    };
  }
  if (level === 'core') {
    const p = randInt(15, 80);
    const area = randInt(2, 9);
    const f = p * area;
    return {
      question: `A force of ${f} N acts evenly over an area of ${area} m². Calculate the pressure in Pascals (Pa).`,
      answer: `${p} Pa`,
      solution: `Pressure P = Force ÷ Area = ${f} ÷ ${area} = ${p} Pa.`,
      numericCore: [`${f}`, `${area}`, `${p}`],
    };
  }
  // Challenge: unit conversion cm^2 to m^2
  const areaCm2 = pick([20, 25, 40, 50, 100]);
  const areaM2 = areaCm2 / 10000;
  const f = randInt(40, 200);
  const p = roundTo(f / areaM2, 0);
  return {
    question: `A stiletto heel exerts a force of ${f} N over a contact area of ${areaCm2} cm². Calculate the pressure in Pa (N/m²).`,
    answer: `${p} Pa`,
    solution: `Convert area to m²: ${areaCm2} cm² = ${areaCm2} ÷ 10,000 = ${areaM2} m². Pressure P = F / A = ${f} ÷ ${areaM2} = ${p} Pa.`,
    numericCore: [`${f}`, `${areaCm2}`, `${p}`],
  };
};

// ---------- 22. Chemistry: Moles & Stoichiometry ----------
const genMolesStoichiometry: GeneratorFn = (level) => {
  const compounds = [
    { name: 'water (H₂O)', mr: 18 },
    { name: 'carbon dioxide (CO₂)', mr: 44 },
    { name: 'calcium carbonate (CaCO₃)', mr: 100 },
    { name: 'sodium chloride (NaCl)', mr: 58.5 },
    { name: 'magnesium oxide (MgO)', mr: 40 },
  ];
  if (level === 'support') {
    const comp = pick(compounds);
    const moles = pick([0.5, 1.5, 2, 2.5, 3, 4]);
    const mass = roundTo(moles * comp.mr, 2);
    return {
      question: `Calculate the number of moles in ${mass} g of ${comp.name}, given Mᵣ = ${comp.mr}.`,
      answer: `${moles} mol`,
      solution: `Use n = mass ÷ Mᵣ: n = ${mass} ÷ ${comp.mr} = ${moles} mol.`,
      numericCore: [`${mass}`, `${comp.mr}`, `${moles}`],
    };
  }
  if (level === 'core') {
    const comp = pick(compounds);
    const moles = roundTo(randInt(2, 12) / 4, 2);
    const mass = roundTo(moles * comp.mr, 2);
    return {
      question: `Find the mass in grams of ${moles} mol of ${comp.name} (Mᵣ = ${comp.mr}).`,
      answer: `${mass} g`,
      solution: `Rearrange n = m / Mᵣ to m = n × Mᵣ = ${moles} × ${comp.mr} = ${mass} g.`,
      numericCore: [`${moles}`, `${comp.mr}`, `${mass}`],
    };
  }
  // Challenge: 2Mg + O2 -> 2MgO reacting mass
  const molesMg = pick([0.2, 0.25, 0.4, 0.5, 0.75, 1.2]);
  const massMg = roundTo(molesMg * 24, 2);
  const massMgO = roundTo(molesMg * 40, 2);
  return {
    question: `Magnesium burns in oxygen: 2Mg + O₂ → 2MgO. If ${massMg} g of Mg reacts completely, calculate the mass of MgO formed (Aᵣ: Mg = 24, O = 16).`,
    answer: `${massMgO} g`,
    solution: `Moles of Mg = ${massMg} ÷ 24 = ${molesMg} mol. Mole ratio Mg : MgO is 1 : 1, so ${molesMg} mol MgO forms. Mᵣ(MgO) = 24 + 16 = 40. Mass = ${molesMg} × 40 = ${massMgO} g.`,
    numericCore: [`${massMg}`, `${massMgO}`],
  };
};

// ---------- 23. Chemistry: Concentration & Dilutions ----------
const genConcentrationTitration: GeneratorFn = (level) => {
  if (level === 'support') {
    const conc = pick([0.5, 1, 1.5, 2, 2.5]);
    const vol = pick([0.5, 1, 2, 3]);
    const moles = roundTo(conc * vol, 2);
    return {
      question: `How many moles of solute are dissolved in ${vol} dm³ of a ${conc} mol/dm³ solution?`,
      answer: `${moles} mol`,
      solution: `Moles n = concentration × volume = ${conc} × ${vol} = ${moles} mol.`,
      numericCore: [`${conc}`, `${vol}`, `${moles}`],
    };
  }
  if (level === 'core') {
    const volCm3 = pick([200, 250, 400, 500]);
    const volDm3 = volCm3 / 1000;
    const conc = pick([0.2, 0.4, 0.5, 0.8, 1.2]);
    const moles = roundTo(conc * volDm3, 3);
    return {
      question: `${moles} mol of NaOH is dissolved in ${volCm3} cm³ of water. Calculate the concentration in mol/dm³.`,
      answer: `${conc} mol/dm³`,
      solution: `Convert volume to dm³: ${volCm3} ÷ 1000 = ${volDm3} dm³. Concentration c = n / V = ${moles} ÷ ${volDm3} = ${conc} mol/dm³.`,
      numericCore: [`${moles}`, `${volCm3}`, `${conc}`],
    };
  }
  // Challenge: C1V1 = C2V2 dilution
  const c1 = pick([2.0, 2.5, 4.0, 5.0]);
  const v1 = pick([20, 25, 30, 50]);
  const v2 = pick([200, 250, 500]);
  const c2 = roundTo((c1 * v1) / v2, 3);
  return {
    question: `${v1} cm³ of a ${c1} mol/dm³ HCl stock solution is diluted with distilled water to a final volume of ${v2} cm³. Calculate the new concentration C₂.`,
    answer: `${c2} mol/dm³`,
    solution: `Use C₁V₁ = C₂V₂: (${c1})(${v1}) = C₂(${v2}) ⇒ C₂ = ${roundTo(c1 * v1, 2)} ÷ ${v2} = ${c2} mol/dm³.`,
    numericCore: [`${v1}`, `${c1}`, `${v2}`, `${c2}`],
  };
};

// ---------- 24. Chemistry: pH Scale & Neutralisation ----------
const genPhAcidsBases: GeneratorFn = (level) => {
  if (level === 'support') {
    const pH = randInt(1, 6);
    return {
      question: `A strong monoprotic acid solution has [H⁺] = 10^-${pH} mol/dm³. What is its pH?`,
      answer: `pH = ${pH}`,
      solution: `pH = -log₁₀[H⁺] = -log₁₀(10^-${pH}) = ${pH}.`,
      numericCore: [`${pH}`],
    };
  }
  if (level === 'core') {
    const pHStart = randInt(1, 3);
    const dilution = pick([10, 100, 1000]);
    const step = Math.round(Math.log10(dilution));
    const newPh = pHStart + step;
    return {
      question: `An aqueous HCl solution at pH ${pHStart} is diluted by a factor of ${dilution} with pure water. Calculate its new pH.`,
      answer: `pH = ${newPh}`,
      solution: `Each 10× dilution reduces [H⁺] by 10 and increases pH by 1. A ${dilution}× (10^${step}) dilution increases pH by ${step}: ${pHStart} + ${step} = ${newPh}.`,
      numericCore: [`${pHStart}`, `${dilution}`, `${newPh}`],
    };
  }
  // Challenge: Titration 2NaOH + H2SO4 -> Na2SO4 + 2H2O
  const volAcid = pick([20, 25, 30]);
  const concAcid = pick([0.1, 0.2, 0.25]);
  const volBase = pick([25, 40, 50]);
  const molesAcid = concAcid * (volAcid / 1000);
  const molesBase = 2 * molesAcid;
  const concBase = roundTo(molesBase / (volBase / 1000), 3);
  return {
    question: `In a titration, ${volAcid} cm³ of ${concAcid} mol/dm³ H₂SO₄ neutralises ${volBase} cm³ of NaOH (2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O). Find the concentration of NaOH.`,
    answer: `${concBase} mol/dm³`,
    solution: `Moles H₂SO₄ = ${concAcid} × (${volAcid}/1000) = ${roundTo(molesAcid, 5)} mol. Ratio NaOH : H₂SO₄ is 2 : 1, so moles NaOH = ${roundTo(molesBase, 5)} mol. [NaOH] = ${roundTo(molesBase, 5)} ÷ (${volBase}/1000) = ${concBase} mol/dm³.`,
    numericCore: [`${volAcid}`, `${concAcid}`, `${volBase}`, `${concBase}`],
  };
};

// ---------- 25. Chemistry: Atomic Structure & Isotopes ----------
const genAtomicStructure: GeneratorFn = (level) => {
  const atoms = [
    { name: 'Carbon', sym: 'C', p: 6, n: 6, shells: [2, 4] },
    { name: 'Nitrogen', sym: 'N', p: 7, n: 7, shells: [2, 5] },
    { name: 'Oxygen', sym: 'O', p: 8, n: 8, shells: [2, 6] },
    { name: 'Sodium', sym: 'Na', p: 11, n: 12, shells: [2, 8, 1] },
    { name: 'Magnesium', sym: 'Mg', p: 12, n: 12, shells: [2, 8, 2] },
    { name: 'Chlorine', sym: 'Cl', p: 17, n: 18, shells: [2, 8, 7] },
  ];
  if (level === 'support') {
    const atom = pick(atoms);
    const mass = atom.p + atom.n;
    return {
      question: `A neutral ${atom.name} (${atom.sym}) atom has atomic number ${atom.p} and mass number ${mass}. State the number of protons, neutrons, and electrons.`,
      answer: `${atom.p} protons, ${atom.n} neutrons, ${atom.p} electrons`,
      solution: `Atomic number = protons = ${atom.p}. Neutral atom ⇒ electrons = protons = ${atom.p}. Neutrons = mass number - protons = ${mass} - ${atom.p} = ${atom.n}.`,
      numericCore: [`${atom.p}`, `${atom.n}`],
      diagram: {
        kind: 'bohr_atom',
        symbol: atom.sym,
        protons: atom.p,
        neutrons: atom.n,
        shells: atom.shells,
      },
    };
  }
  if (level === 'core') {
    const ions = [
      { sym: 'Mg²⁺', p: 12, n: 12, e: 10, shells: [2, 8], charge: '+2' },
      { sym: 'Al³⁺', p: 13, n: 14, e: 10, shells: [2, 8], charge: '+3' },
      { sym: 'O²⁻', p: 8, n: 8, e: 10, shells: [2, 8], charge: '-2' },
      { sym: 'Cl⁻', p: 17, n: 18, e: 18, shells: [2, 8, 8], charge: '-1' },
    ];
    const ion = pick(ions);
    return {
      question: `Determine the number of protons, neutrons, and electrons in a ${ion.sym} ion (atomic number ${ion.p}, mass number ${ion.p + ion.n}).`,
      answer: `${ion.p} protons, ${ion.n} neutrons, ${ion.e} electrons`,
      solution: `Protons = ${ion.p}; Neutrons = ${ion.p + ion.n} - ${ion.p} = ${ion.n}. A charge of ${ion.charge} means ${ion.p - ion.e > 0 ? `${ion.p - ion.e} electrons lost` : `${ion.e - ion.p} electrons gained`}, giving ${ion.e} electrons.`,
      numericCore: [`${ion.p}`, `${ion.n}`, `${ion.e}`],
      diagram: {
        kind: 'bohr_atom',
        symbol: ion.sym,
        protons: ion.p,
        neutrons: ion.n,
        shells: ion.shells,
      },
    };
  }
  // Challenge: Relative atomic mass from isotopes
  const iso1 = pick([35, 63, 79, 10]);
  const iso2 = iso1 + 2;
  const pct1 = pick([75, 70, 60, 80, 20]);
  const pct2 = 100 - pct1;
  const ar = roundTo((iso1 * pct1 + iso2 * pct2) / 100, 2);
  return {
    question: `An element consists of two stable isotopes: mass ${iso1} (${pct1}% abundance) and mass ${iso2} (${pct2}% abundance). Calculate its relative atomic mass (Aᵣ).`,
    answer: `${ar}`,
    solution: `Aᵣ = ((${iso1} × ${pct1}) + (${iso2} × ${pct2})) ÷ 100 = (${iso1 * pct1} + ${iso2 * pct2}) ÷ 100 = ${ar}.`,
    numericCore: [`${iso1}`, `${pct1}`, `${iso2}`, `${pct2}`, `${ar}`],
  };
};

// ---------- 26. Chemistry: Enthalpy & Ideal Gases ----------
const genEnthalpyGasLaws: GeneratorFn = (level) => {
  if (level === 'support') {
    const moles = pick([0.5, 1.5, 2, 2.5, 3]);
    const vol = roundTo(moles * 24, 1);
    return {
      question: `Calculate the volume occupied by ${moles} mol of oxygen gas at room temperature and pressure (molar gas volume = 24 dm³/mol).`,
      answer: `${vol} dm³`,
      solution: `Volume = moles × 24 = ${moles} × 24 = ${vol} dm³.`,
      numericCore: [`${moles}`, `${vol}`],
    };
  }
  if (level === 'core') {
    const massWater = pick([50, 100, 150, 200]);
    const dT = randInt(8, 25);
    const q = roundTo(massWater * 4.18 * dT, 0);
    return {
      question: `Burning a fuel heats ${massWater} g of water by ${dT} °C. Calculate the heat energy absorbed by the water in Joules (c = 4.18 J/g°C).`,
      answer: `${q} J`,
      solution: `Use q = m × c × ΔT: q = ${massWater} × 4.18 × ${dT} = ${q} J.`,
      numericCore: [`${massWater}`, `${dT}`, `${q}`],
    };
  }
  // Challenge: Molar enthalpy change kJ/mol
  const massWater = pick([100, 200]);
  const dT = pick([10, 15, 20]);
  const molesFuel = pick([0.02, 0.04, 0.05]);
  const qJ = massWater * 4.18 * dT;
  const qKj = qJ / 1000;
  const dH = roundTo(-(qKj / molesFuel), 1);
  return {
    question: `Complete combustion of ${molesFuel} mol of ethanol raises the temperature of ${massWater} g of water by ${dT} °C (c = 4.18 J/g°C). Calculate ΔH in kJ/mol.`,
    answer: `${dH} kJ/mol`,
    solution: `q = ${massWater} × 4.18 × ${dT} = ${qJ} J = ${qKj} kJ. Since temperature rose, combustion is exothermic: ΔH = -(${qKj} ÷ ${molesFuel}) = ${dH} kJ/mol.`,
    numericCore: [`${molesFuel}`, `${massWater}`, `${dT}`, `${dH}`],
  };
};

// ---------- 27. Biology: Genetics & Punnett Squares ----------
const genGeneticsPunnett: GeneratorFn = (level) => {
  if (level === 'support') {
    return {
      question: `In pea plants, tall (T) is dominant over short (t). A homozygous tall plant (TT) is crossed with a homozygous short plant (tt). What percentage of F₁ offspring will be tall?`,
      answer: `100%`,
      solution: `Every offspring receives T from TT and t from tt, giving 100% heterozygous Tt. Because T is dominant, 100% are tall.`,
      numericCore: [`100%`],
      diagram: {
        kind: 'punnett_square',
        parent1: ['T', 'T'],
        parent2: ['t', 't'],
      },
    };
  }
  if (level === 'core') {
    const isHetero = Math.random() > 0.4;
    if (isHetero) {
      return {
        question: `Brown eyes (B) are dominant to blue eyes (b). Two heterozygous parents (Bb × Bb) have a child. Find the probability (as a percentage) that the child has blue eyes.`,
        answer: `25%`,
        solution: `Punnett square for Bb × Bb produces BB, Bb, Bb, bb. Only bb (1 out of 4) expresses the recessive blue-eye phenotype: 1/4 = 25%.`,
        numericCore: [`25%`],
        diagram: {
          kind: 'punnett_square',
          parent1: ['B', 'b'],
          parent2: ['B', 'b'],
        },
      };
    }
    return {
      question: `Black fur (B) is dominant to white fur (b) in mice. A heterozygous mouse (Bb) is crossed with a white mouse (bb). What percentage of offspring will have black fur?`,
      answer: `50%`,
      solution: `Punnett square for Bb × bb produces Bb, Bb, bb, bb. Half (2/4 = 50%) carry B and have black fur.`,
      numericCore: [`50%`],
      diagram: {
        kind: 'punnett_square',
        parent1: ['B', 'b'],
        parent2: ['b', 'b'],
      },
    };
  }
  // Challenge: expected offspring counts from monohybrid cross
  const totalOffspring = pick([80, 120, 160, 200]);
  const recessiveCount = totalOffspring / 4;
  const domCount = (totalOffspring * 3) / 4;
  return {
    question: `Two heterozygous purple-flowered plants (Pp × Pp) produce ${totalOffspring} seeds. How many offspring are expected to show the dominant purple phenotype vs the recessive white phenotype?`,
    answer: `${domCount} purple, ${recessiveCount} white`,
    solution: `Pp × Pp gives a 3 : 1 dominant-to-recessive phenotype ratio. Purple = (3/4) × ${totalOffspring} = ${domCount}; White = (1/4) × ${totalOffspring} = ${recessiveCount}.`,
    numericCore: [`${totalOffspring}`, `${domCount}`, `${recessiveCount}`],
    diagram: {
      kind: 'punnett_square',
      parent1: ['P', 'p'],
      parent2: ['P', 'p'],
    },
  };
};

// ---------- 28. Biology: Microscopy & Magnification ----------
const genMagnificationCells: GeneratorFn = (level) => {
  if (level === 'support') {
    const actualUm = pick([20, 25, 40, 50]);
    const mag = pick([200, 400, 500, 1000]);
    const imgMm = roundTo((actualUm * mag) / 1000, 2);
    return {
      question: `A cell has an actual diameter of ${actualUm} µm and is viewed at ×${mag} magnification. Calculate the image size in mm (1 mm = 1000 µm).`,
      answer: `${imgMm} mm`,
      solution: `Image size = actual × magnification = ${actualUm} µm × ${mag} = ${actualUm * mag} µm. Divide by 1000 to convert to mm: ${imgMm} mm.`,
      numericCore: [`${actualUm}`, `${mag}`, `${imgMm}`],
    };
  }
  if (level === 'core') {
    const imgMm = pick([12, 18, 24, 30, 36]);
    const actualUm = pick([20, 30, 40, 60]);
    const imgUm = imgMm * 1000;
    const mag = roundTo(imgUm / actualUm, 0);
    return {
      question: `An onion cell measures ${imgMm} mm across in a micrograph. Its real width is ${actualUm} µm. Calculate the magnification.`,
      answer: `×${mag}`,
      solution: `Convert image size to µm: ${imgMm} mm = ${imgUm} µm. Magnification M = I / A = ${imgUm} ÷ ${actualUm} = ×${mag}.`,
      numericCore: [`${imgMm}`, `${actualUm}`, `${mag}`],
    };
  }
  // Challenge: Surface area to volume ratio of cubic cell
  const side = randInt(2, 6);
  const sa = 6 * side * side;
  const vol = side * side * side;
  const ratio = roundTo(sa / vol, 2);
  return {
    question: `Model a cuboidal cell with side length ${side} µm. Calculate (a) its surface area, (b) its volume, and (c) its surface-area-to-volume ratio.`,
    answer: `SA = ${sa} µm², V = ${vol} µm³, Ratio = ${ratio} : 1`,
    solution: `Surface area = 6 × ${side}² = ${sa} µm². Volume = ${side}³ = ${vol} µm³. SA:V ratio = ${sa} ÷ ${vol} = ${ratio} : 1.`,
    numericCore: [`${side}`, `${sa}`, `${vol}`, `${ratio}`],
  };
};

// ---------- 29. Biology: Enzyme Kinetics & Rates ----------
const genEnzymeRates: GeneratorFn = (level) => {
  if (level === 'support') {
    const volGas = randInt(12, 48);
    const timeSec = pick([10, 12, 15, 20, 30]);
    const rate = roundTo(volGas / timeSec, 2);
    return {
      question: `Catalase breaks down hydrogen peroxide, releasing ${volGas} cm³ of oxygen in ${timeSec} seconds. Calculate the mean rate of reaction in cm³/s.`,
      answer: `${rate} cm³/s`,
      solution: `Rate = volume produced ÷ time = ${volGas} ÷ ${timeSec} = ${rate} cm³/s.`,
      numericCore: [`${volGas}`, `${timeSec}`, `${rate}`],
    };
  }
  if (level === 'core') {
    const tEnd = pick([20, 25, 40, 50]);
    const rate = roundTo(randInt(15, 45) / 10, 1);
    const totalProd = roundTo(rate * tEnd, 1);
    return {
      question: `An amylase reaction digests starch completely in ${tEnd} seconds, producing ${totalProd} mg of maltose. Calculate the rate in mg/min.`,
      answer: `${roundTo(rate * 60, 1)} mg/min`,
      solution: `Rate per second = ${totalProd} ÷ ${tEnd} = ${rate} mg/s. Multiply by 60 for mg/min: ${rate} × 60 = ${roundTo(rate * 60, 1)} mg/min.`,
      numericCore: [`${tEnd}`, `${totalProd}`, `${roundTo(rate * 60, 1)}`],
    };
  }
  // Challenge: Q10 temperature coefficient
  const r1 = pick([4, 6, 8, 12]);
  const q10 = pick([2, 2.5]);
  const r2 = roundTo(r1 * q10, 1);
  return {
    question: `An enzyme reaction has a rate of ${r1} units/s at 20 °C and ${r2} units/s at 30 °C. Calculate the temperature coefficient Q₁₀.`,
    answer: `Q₁₀ = ${q10}`,
    solution: `Q₁₀ = Rate at (T + 10 °C) ÷ Rate at T = ${r2} ÷ ${r1} = ${q10}.`,
    numericCore: [`${r1}`, `${r2}`, `${q10}`],
  };
};

// ---------- 30. Biology: Ecology & Trophic Energy ----------
const genPopulationEcology: GeneratorFn = (level) => {
  if (level === 'support') {
    const producers = pick([10000, 20000, 50000, 80000]);
    const primary = producers * 0.1;
    const secondary = primary * 0.1;
    return {
      question: `Producers in a grassland capture ${producers.toLocaleString()} kJ of energy. Assuming 10% energy transfer per trophic level, how much energy reaches secondary consumers?`,
      answer: `${secondary.toLocaleString()} kJ`,
      solution: `Primary consumers receive 10% of ${producers} = ${primary} kJ. Secondary consumers receive 10% of ${primary} = ${secondary} kJ.`,
      numericCore: [`${producers}`, `${secondary}`],
      diagram: {
        kind: 'trophic_pyramid',
        levels: [
          { name: 'Secondary', energyLabel: '? kJ' },
          { name: 'Primary', energyLabel: `${primary} kJ` },
          { name: 'Producers', energyLabel: `${producers} kJ` },
        ],
      },
    };
  }
  if (level === 'core') {
    const ingested = pick([500, 800, 1000, 1200]);
    const biomass = pick([40, 60, 80, 120]);
    const eff = roundTo((biomass / ingested) * 100, 1);
    return {
      question: `A caterpillar consumes ${ingested} J of leaf energy and stores ${biomass} J as new biomass. Calculate its trophic transfer efficiency (%).`,
      answer: `${eff}%`,
      solution: `Efficiency = (biomass energy ÷ ingested energy) × 100 = (${biomass} ÷ ${ingested}) × 100 = ${eff}%.`,
      numericCore: [`${ingested}`, `${biomass}`, `${eff}%`],
    };
  }
  // Challenge: Lincoln Index mark-recapture
  const n1 = pick([40, 50, 60, 80]);
  const n2 = pick([30, 45, 60]);
  const m2 = pick([10, 12, 15]);
  const est = Math.round((n1 * n2) / m2);
  return {
    question: `Ecologists capture and mark ${n1} beetles in a meadow. Next week, they catch ${n2} beetles and find ${m2} are marked. Estimate the total beetle population using the Lincoln Index.`,
    answer: `${est} beetles`,
    solution: `Lincoln Index N = (n₁ × n₂) ÷ m₂ = (${n1} × ${n2}) ÷ ${m2} = ${n1 * n2} ÷ ${m2} = ${est} beetles.`,
    numericCore: [`${n1}`, `${n2}`, `${m2}`, `${est}`],
  };
};

// ---------- 31. Biology: Osmosis & Respiration ----------
const genOsmosisRespiration: GeneratorFn = (level) => {
  if (level === 'support') {
    const startM = pick([2.0, 2.5, 4.0, 5.0]);
    const delta = pick([0.3, 0.4, 0.5, 0.6]);
    const endM = roundTo(startM + delta, 2);
    const pct = roundTo((delta / startM) * 100, 1);
    return {
      question: `A potato cylinder weighs ${startM} g before soaking in distilled water and ${endM} g afterward. Calculate the percentage change in mass.`,
      answer: `+${pct}%`,
      solution: `Change in mass = ${endM} - ${startM} = +${delta} g. Percentage change = (${delta} ÷ ${startM}) × 100 = +${pct}%.`,
      numericCore: [`${startM}`, `${endM}`, `${pct}%`],
    };
  }
  if (level === 'core') {
    const startM = pick([4.0, 5.0, 8.0]);
    const loss = pick([0.6, 0.8, 1.0, 1.2]);
    const endM = roundTo(startM - loss, 2);
    const pct = roundTo((-loss / startM) * 100, 1);
    return {
      question: `A potato strip placed in concentrated sucrose drops from ${startM} g to ${endM} g. Calculate the percentage change in mass and explain why it decreased.`,
      answer: `${pct}% (water left cells by osmosis)`,
      solution: `Δm = ${endM} - ${startM} = -${loss} g. %Δm = (-${loss} ÷ ${startM}) × 100 = ${pct}%. Water moved out down its water potential gradient by osmosis.`,
      numericCore: [`${startM}`, `${endM}`, `${pct}%`],
    };
  }
  // Challenge: Respiratory Quotient RQ = CO2 / O2
  const o2 = pick([10, 14, 20, 25]);
  const co2 = pick([7, 10, 14, 20]);
  const rq = roundTo(co2 / o2, 2);
  return {
    question: `Germinating seeds absorb ${o2} cm³ of O₂ and release ${co2} cm³ of CO₂ in 15 minutes. Calculate the respiratory quotient (RQ).`,
    answer: `RQ = ${rq}`,
    solution: `RQ = volume of CO₂ produced ÷ volume of O₂ consumed = ${co2} ÷ ${o2} = ${rq}.`,
    numericCore: [`${o2}`, `${co2}`, `${rq}`],
  };
};

// ---------- 32. Computer Science: Binary, Denary & Hexadecimal ----------
const genBinaryHex: GeneratorFn = (level) => {
  if (level === 'support') {
    const val = randInt(12, 125);
    const bin = val.toString(2).padStart(8, '0');
    return {
      question: `Convert the 8-bit binary number ${bin} into denary (base 10).`,
      answer: `${val}`,
      solution: `Add the place values (128, 64, 32, 16, 8, 4, 2, 1) where a 1 bit appears in ${bin}: total = ${val}.`,
      numericCore: [bin, `${val}`],
    };
  }
  if (level === 'core') {
    const val = randInt(35, 245);
    const hex = val.toString(16).toUpperCase().padStart(2, '0');
    const bin = val.toString(2).padStart(8, '0');
    const toHex = Math.random() > 0.5;
    if (toHex) {
      return {
        question: `Convert the 8-bit binary number ${bin} into hexadecimal.`,
        answer: `${hex}`,
        solution: `Split into two 4-bit nibbles: ${bin.slice(0, 4)} (= ${parseInt(bin.slice(0, 4), 2).toString(16).toUpperCase()}) and ${bin.slice(4)} (= ${parseInt(bin.slice(4), 2).toString(16).toUpperCase()}). Result: ${hex}.`,
        numericCore: [bin, hex],
      };
    }
    return {
      question: `Convert the hexadecimal value ${hex} into (a) 8-bit binary and (b) denary.`,
      answer: `${bin}, ${val}`,
      solution: `Convert each hex digit to a 4-bit nibble: ${hex[0]} → ${bin.slice(0, 4)} and ${hex[1]} → ${bin.slice(4)}, giving ${bin}. In denary: ${parseInt(hex[0], 16)}×16 + ${parseInt(hex[1], 16)} = ${val}.`,
      numericCore: [hex, bin, `${val}`],
    };
  }
  // Challenge: 8-bit binary addition or two's complement
  const a = randInt(25, 110);
  const b = randInt(15, 110);
  const sum = a + b;
  const binA = a.toString(2).padStart(8, '0');
  const binB = b.toString(2).padStart(8, '0');
  const binSum = sum.toString(2).padStart(8, '0');
  return {
    question: `Perform the 8-bit binary addition: ${binA} + ${binB}. State the 8-bit binary result and its denary value.`,
    answer: `${binSum} (${sum})`,
    solution: `Add column by column from right to left (carrying 1 whenever 1+1=10₂ or 1+1+1=11₂). ${a} + ${b} = ${sum}, which in binary is ${binSum}.`,
    numericCore: [binA, binB, binSum, `${sum}`],
  };
};

// ---------- 33. Computer Science: Boolean Logic & Gates ----------
const genLogicGates: GeneratorFn = (level) => {
  const gates = ['AND', 'OR', 'NAND', 'XOR'] as const;
  const evalGate = (g: (typeof gates)[number], a: number, b: number): number => {
    if (g === 'AND') return a & b;
    if (g === 'OR') return a | b;
    if (g === 'NAND') return (a & b) ^ 1;
    return a ^ b;
  };

  if (level === 'support') {
    const gate = pick(gates);
    const a = randInt(0, 1);
    const b = randInt(0, 1);
    const q = evalGate(gate, a, b);
    return {
      question: `A ${gate} logic gate receives inputs A = ${a} and B = ${b}. What is the output Q?`,
      answer: `Q = ${q}`,
      solution: `For a ${gate} gate with A = ${a} and B = ${b}, the truth table output is Q = ${q}.`,
      numericCore: [`${a}`, `${b}`, `${q}`],
      diagram: {
        kind: 'logic_gate',
        gate,
        inputA: `${a}`,
        inputB: `${b}`,
      },
    };
  }
  if (level === 'core') {
    const a = randInt(0, 1);
    const b = randInt(0, 1);
    const c = randInt(0, 1);
    const notC = c ^ 1;
    const ab = a & b;
    const q = ab | notC;
    return {
      question: `Evaluate the Boolean expression Q = (A AND B) OR (NOT C) when A = ${a}, B = ${b}, and C = ${c}.`,
      answer: `Q = ${q}`,
      solution: `A AND B = ${a} AND ${b} = ${ab}. NOT C = NOT ${c} = ${notC}. Finally, ${ab} OR ${notC} = ${q}.`,
      numericCore: [`${a}`, `${b}`, `${c}`, `${q}`],
    };
  }
  // Challenge: XOR + NAND combined
  const a = randInt(0, 1);
  const b = randInt(0, 1);
  const c = randInt(0, 1);
  const left = a ^ b;
  const q = (left & c) ^ 1;
  return {
    question: `Evaluate Q = (A XOR B) NAND C when A = ${a}, B = ${b}, and C = ${c}.`,
    answer: `Q = ${q}`,
    solution: `First compute A XOR B = ${a} XOR ${b} = ${left}. Then compute ${left} NAND ${c} = NOT(${left} AND ${c}) = NOT(${left & c}) = ${q}.`,
    numericCore: [`${a}`, `${b}`, `${c}`, `${q}`],
  };
};

// ---------- 34. Computer Science: Data Storage & Bandwidth ----------
const genDataStorageBandwidth: GeneratorFn = (level) => {
  if (level === 'support') {
    const w = pick([400, 800, 1000, 1200]);
    const h = pick([300, 600, 800]);
    const depth = pick([8, 16, 24]);
    const bits = w * h * depth;
    const kb = roundTo(bits / (8 * 1000), 1);
    return {
      question: `Calculate the uncompressed file size in kilobytes (kB, 1 kB = 1000 bytes) of a ${w} × ${h} pixel image with a ${depth}-bit colour depth.`,
      answer: `${kb} kB`,
      solution: `Total bits = ${w} × ${h} × ${depth} = ${bits} bits. Divide by 8 for bytes (${bits / 8} B), then by 1000 for kB = ${kb} kB.`,
      numericCore: [`${w}`, `${h}`, `${depth}`, `${kb}`],
    };
  }
  if (level === 'core') {
    const mb = pick([25, 40, 50, 75, 100]);
    const mbps = pick([10, 20, 25, 40]);
    const bits = mb * 8;
    const secs = roundTo(bits / mbps, 1);
    return {
      question: `How many seconds will it take to download a ${mb} MB file over a ${mbps} Mbps connection (1 MB = 8 megabits)?`,
      answer: `${secs} s`,
      solution: `Convert file size to megabits: ${mb} × 8 = ${bits} Mb. Time = ${bits} ÷ ${mbps} = ${secs} seconds.`,
      numericCore: [`${mb}`, `${mbps}`, `${secs}`],
    };
  }
  // Challenge: Stereo uncompressed audio size
  const sampleRate = pick([44100, 48000]);
  const bitDepth = 16;
  const channels = 2;
  const secs = pick([10, 20, 30]);
  const bytes = (sampleRate * bitDepth * channels * secs) / 8;
  const mb = roundTo(bytes / 1_000_000, 2);
  return {
    question: `An uncompressed stereo (2-channel) audio clip is recorded for ${secs} s at ${sampleRate} Hz with a ${bitDepth}-bit sample resolution. Calculate its file size in MB (1 MB = 1,000,000 bytes).`,
    answer: `${mb} MB`,
    solution: `Bits = ${sampleRate} × ${bitDepth} × ${channels} × ${secs} = ${sampleRate * bitDepth * channels * secs} bits. Bytes = ${bytes}. Divide by 1,000,000 = ${mb} MB.`,
    numericCore: [`${secs}`, `${sampleRate}`, `${mb}`],
  };
};

// ---------- 35. Computer Science: Algorithms & Big-O ----------
const genAlgorithmsComplexity: GeneratorFn = (level) => {
  if (level === 'support') {
    const n = pick([16, 32, 64, 128, 256, 512]);
    const steps = Math.round(Math.log2(n));
    return {
      question: `What is the maximum number of comparisons a Binary Search algorithm needs on a sorted list of ${n} items?`,
      answer: `${steps} comparisons`,
      solution: `Binary search halves the search space each step: 2^${steps} = ${n}, so worst-case steps = log₂(${n}) = ${steps}.`,
      numericCore: [`${n}`, `${steps}`],
    };
  }
  if (level === 'core') {
    const n = pick([100, 200, 500, 1000]);
    const t1 = pick([2, 4, 5]);
    const t2 = t1 * 100;
    return {
      question: `An O(n²) sorting algorithm takes ${t1} ms to sort ${n} items. Estimate how long it will take to sort ${n * 10} items.`,
      answer: `${t2} ms`,
      solution: `Input size increases by a factor of 10. Because complexity is O(n²), time scales by 10² = 100×: ${t1} × 100 = ${t2} ms.`,
      numericCore: [`${n}`, `${t1}`, `${n * 10}`, `${t2}`],
    };
  }
  // Challenge: Bubble sort worst-case comparisons n(n-1)/2
  const n = pick([8, 10, 12, 15, 20]);
  const comps = (n * (n - 1)) / 2;
  return {
    question: `An unoptimised Bubble Sort runs on a reverse-sorted array of ${n} elements. Calculate the total number of element comparisons performed.`,
    answer: `${comps} comparisons`,
    solution: `Pass 1 makes ${n - 1} comparisons, Pass 2 makes ${n - 2}, ..., down to 1. Total = n(n - 1) / 2 = ${n}(${n - 1}) / 2 = ${comps}.`,
    numericCore: [`${n}`, `${comps}`],
  };
};

// ---------- 36. Computer Science: IPv4 & Subnetting ----------
const genNetworkingSubnetting: GeneratorFn = (level) => {
  if (level === 'support') {
    const cidr = pick([24, 25, 26, 27, 28]);
    const hostBits = 32 - cidr;
    const usable = Math.pow(2, hostBits) - 2;
    return {
      question: `An IPv4 network uses the CIDR prefix /${cidr}. How many usable host IP addresses are available on this subnet?`,
      answer: `${usable} hosts`,
      solution: `Host bits = 32 - ${cidr} = ${hostBits}. Total addresses = 2^${hostBits} = ${Math.pow(2, hostBits)}. Subtract 2 (network & broadcast): ${usable} usable hosts.`,
      numericCore: [`${cidr}`, `${usable}`],
    };
  }
  if (level === 'core') {
    const needed = pick([12, 25, 50, 100]);
    const hostBits = Math.ceil(Math.log2(needed + 2));
    const cidr = 32 - hostBits;
    return {
      question: `A school lab needs a single IPv4 subnet supporting at least ${needed} devices. What is the smallest CIDR prefix length (e.g. /24–/29) that fits?`,
      answer: `/${cidr}`,
      solution: `We need 2^h - 2 ≥ ${needed}. Smallest h is ${hostBits} (giving ${Math.pow(2, hostBits) - 2} hosts). Prefix = 32 - ${hostBits} = /${cidr}.`,
      numericCore: [`${needed}`, `/${cidr}`],
    };
  }
  // Challenge: Bandwidth-delay product in bits
  const mbps = pick([50, 100, 200]);
  const rttMs = pick([20, 40, 50, 80]);
  const bits = mbps * 1_000_000 * (rttMs / 1000);
  const kb = roundTo(bits / (8 * 1000), 0);
  return {
    question: `A network link has bandwidth ${mbps} Mbps and round-trip latency ${rttMs} ms. Calculate the bandwidth-delay product (data in flight) in kilobytes (1 kB = 1000 bytes).`,
    answer: `${kb} kB`,
    solution: `Data in flight = (${mbps} × 10⁶ bits/s) × (${rttMs} / 1000 s) = ${bits.toLocaleString()} bits = ${bits / 8} bytes = ${kb} kB.`,
    numericCore: [`${mbps}`, `${rttMs}`, `${kb}`],
  };
};

const GENERATORS: Partial<Record<TopicId, GeneratorFn>> = {
  fractions: genFractions,
  percentages: genPercentages,
  ratio: genRatio,
  linear_equations: genLinearEquations,
  simultaneous_equations: genSimultaneous,
  quadratic_equations: genQuadratics,
  indices: genIndices,
  sequences: genSequences,
  pythagoras: genPythagoras,
  trigonometry: genTrigonometry,
  area_perimeter: genAreaPerimeter,
  volume: genVolume,
  probability: genProbability,
  averages: genAverages,
  gradient: genGradient,
  speed_motion: genSpeedMotion,
  acceleration: genAcceleration,
  forces: genForces,
  energy: genEnergy,
  electricity: genElectricity,
  density_pressure: genDensityPressure,
  moles_stoichiometry: genMolesStoichiometry,
  concentration_titration: genConcentrationTitration,
  ph_acids_bases: genPhAcidsBases,
  atomic_structure: genAtomicStructure,
  enthalpy_gas_laws: genEnthalpyGasLaws,
  genetics_punnett: genGeneticsPunnett,
  magnification_cells: genMagnificationCells,
  enzyme_rates: genEnzymeRates,
  population_ecology: genPopulationEcology,
  osmosis_respiration: genOsmosisRespiration,
  binary_hex: genBinaryHex,
  logic_gates: genLogicGates,
  data_storage_bandwidth: genDataStorageBandwidth,
  algorithms_complexity: genAlgorithmsComplexity,
  networking_subnetting: genNetworkingSubnetting,
};

const LEVEL_MARKS: Record<DifficultyLevel, number> = {
  support: 2,
  core: 3,
  challenge: 4,
};

export function generateSingleQuestion(topic: TopicId, level: DifficultyLevel): GeneratedQuestion {
  const meta = getTopicMeta(topic);
  const gen = GENERATORS[topic];
  if (!gen) {
    throw new Error(`No generator registered for topic ${topic}`);
  }
  const raw = gen(level);
  return {
    id: uid(),
    topic,
    topicLabel: meta.label,
    subject: meta.subject,
    level,
    marks: LEVEL_MARKS[level],
    question: raw.question,
    originalQuestion: raw.question,
    answer: raw.answer,
    solution: raw.solution,
    numericCore: raw.numericCore,
    aiContextualized: false,
    diagram: raw.diagram,
  };
}

export function generateWorksheetQuestions(
  topic: TopicId,
  level: DifficultyLevel,
  count: number
): GeneratedQuestion[] {
  const safeCount = Math.max(1, Math.min(30, Math.floor(count)));
  const questions: GeneratedQuestion[] = [];
  const seen = new Set<string>();
  let guard = 0;
  while (questions.length < safeCount && guard < safeCount * 8) {
    guard += 1;
    const q = generateSingleQuestion(topic, level);
    if (!seen.has(q.question) || guard > safeCount * 5) {
      seen.add(q.question);
      questions.push(q);
    }
  }
  return questions;
}

export function generateMixedTopicQuestions(
  topics: TopicId[],
  level: DifficultyLevel,
  totalCount: number
): GeneratedQuestion[] {
  const validTopics = topics.length > 0 ? topics : (['linear_equations'] as TopicId[]);
  const safeCount = Math.max(1, Math.min(30, Math.floor(totalCount)));
  const questions: GeneratedQuestion[] = [];
  const seen = new Set<string>();

  for (let i = 0; i < safeCount; i += 1) {
    const topicId = validTopics[i % validTopics.length];
    let q = generateSingleQuestion(topicId, level);
    let tries = 0;
    while (seen.has(q.question) && tries < 6) {
      q = generateSingleQuestion(topicId, level);
      tries += 1;
    }
    seen.add(q.question);
    questions.push(q);
  }
  return questions;
}

export function generateAllLevelsSections(
  topics: TopicId | TopicId[],
  perLevelCount: number
): WorksheetSection[] {
  const topicList = Array.isArray(topics) ? topics : [topics];
  const levels: Array<{ level: DifficultyLevel; title: string }> = [
    { level: 'support', title: 'Set A · Support' },
    { level: 'core', title: 'Set B · Core' },
    { level: 'challenge', title: 'Set C · Challenge' },
  ];
  return levels.map((item) => ({
    level: item.level,
    title: item.title,
    questions:
      topicList.length > 1
        ? generateMixedTopicQuestions(topicList, item.level, perLevelCount)
        : generateWorksheetQuestions(topicList[0], item.level, perLevelCount),
  }));
}

export function generateAntiCopyingVariants(
  topics: TopicId | TopicId[],
  level: DifficultyLevel,
  count: number
): WorksheetSection[] {
  const topicList = Array.isArray(topics) ? topics : [topics];
  const buildSet = () =>
    topicList.length > 1
      ? generateMixedTopicQuestions(topicList, level, count)
      : generateWorksheetQuestions(topicList[0], level, count);

  return [
    {
      level,
      title: 'Version A',
      variantLabel: 'Version A',
      questions: buildSet(),
    },
    {
      level,
      title: 'Version B',
      variantLabel: 'Version B',
      questions: buildSet(),
    },
  ];
}

export function getTopicsBySubject(subject?: Subject): TopicMeta[] {
  if (!subject) return TOPIC_CATALOG;
  return TOPIC_CATALOG.filter((t) => t.subject === subject);
}
