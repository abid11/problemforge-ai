import { useMemo, useState } from 'react';

type Q = { q: string; a: string; s: string };
const TOPICS = [
  { id: 'algebra', name: 'Algebra', subject: 'Math', grades: 'Grades 6-10', blurb: 'Expanding, simplifying, evaluating expressions and gradients.' },
  { id: 'equations', name: 'Equations', subject: 'Math', grades: 'Grades 6-11', blurb: 'One-step and two-step linear equations with integer solutions.' },
  { id: 'fractions', name: 'Fractions', subject: 'Math', grades: 'Grades 6-9', blurb: 'Adding, multiplying, simplifying and finding fractions of quantities.' },
  { id: 'percentages', name: 'Percentages', subject: 'Math', grades: 'Grades 6-10', blurb: 'Percentages of amounts, increases, discounts and reverse percentages.' },
  { id: 'geometry', name: 'Geometry', subject: 'Math', grades: 'Grades 6-11', blurb: 'Area, perimeter, circles and angles in triangles.' },
  { id: 'trigonometry', name: 'Trigonometry', subject: 'Math', grades: 'Grades 9-12', blurb: 'Sine, cosine, tangent and Pythagoras in right-angled triangles.' },
  { id: 'calculus-basics', name: 'Calculus Basics', subject: 'Math', grades: 'Grades 11-12', blurb: 'Differentiating and integrating simple polynomials.' },
  { id: 'motion', name: 'Motion', subject: 'Physics', grades: 'Grades 7-12', blurb: 'Speed, distance, time and acceleration calculations.' },
  { id: 'forces', name: 'Forces', subject: 'Physics', grades: 'Grades 7-12', blurb: 'Newton second law, weight and pressure.' },
  { id: 'energy', name: 'Energy', subject: 'Physics', grades: 'Grades 7-12', blurb: 'Kinetic and potential energy, work done and power.' },
  { id: 'electricity', name: 'Electricity', subject: 'Physics', grades: 'Grades 8-12', blurb: 'Ohm law, electrical power, charge and series resistance.' },
  { id: 'waves', name: 'Waves', subject: 'Physics', grades: 'Grades 8-12', blurb: 'Wave speed, frequency, wavelength and period.' },
];
const BLOG = [
  ['how-to-make-math-worksheets-fast', 'How to Make Math Worksheets Fast Without Repeating Questions', 'Vary the numbers, not just the layout. Regenerating the same question types with new values gives every class a fresh sheet while keeping the skill focus identical, which makes marking predictable and copying pointless. Start from the learning objective, choose a topic and difficulty, then check the answer key before printing.'],
  ['answer-keys-that-save-marking-time', 'Answer Keys That Save Marking Time', 'A separate answer key lets students self-check routine practice while you circulate and help where it matters. Keep the key hidden until work is attempted, print it on its own page, and include worked solutions so a wrong answer becomes a teaching moment rather than a dead end.'],
  ['differentiating-worksheets-by-difficulty', 'Differentiating Worksheets by Difficulty in One Lesson', 'Give the whole class the same topic at different difficulty levels. Easier sheets build confidence with smaller numbers; harder sheets stretch students with larger values and extra steps. Because the structure matches, you can review solutions together at the end.'],
  ['teaching-fractions-with-daily-practice', 'Teaching Fractions With Short Daily Practice', 'Five fraction questions at the start of a lesson beat one long worksheet once a month. Rotate adding, multiplying, simplifying and fractions of quantities so students keep every sub-skill warm, and always ask for answers in simplest form.'],
  ['percentages-real-life-examples', 'Percentages in Real Life: Discounts, Tax and Interest', 'Percentages stick when they are attached to money. Discounts, price rises and finding the original price are the three contexts students meet outside school, so practise all three and insist on the multiplier method.'],
  ['algebra-fluency-expanding-and-simplifying', 'Algebra Fluency: Expanding and Simplifying', 'Fluency in expanding brackets and collecting like terms underpins almost all later algebra. Short, frequent sets with varied coefficients help students spot structure instead of memorising answers.'],
  ['physics-calculations-showing-working', 'Physics Calculations: Why Showing Working Matters', 'In physics the method mark often matters as much as the final value. Teach students to write the formula, substitute values with units, then calculate. Worked solutions in the answer key model exactly that habit.'],
  ['motion-speed-distance-time-practice', 'Motion Practice: Speed, Distance and Time', 'Rearrange the speed triangle until it is automatic. Mix the unknown in every set so students read the question instead of applying the same formula blindly, and keep units consistent throughout.'],
  ['electricity-ohms-law-worksheets', 'Electricity Worksheets: Mastering Ohm Law', 'Voltage, current and resistance questions should always include units and a rearranged formula. Add power and charge questions once Ohm law is secure to connect the whole electricity topic.'],
  ['printable-worksheets-classroom-tips', 'Printable Worksheets: Classroom Tips That Work', 'Leave generous working space, put name and date lines at the top, and print the answer key separately. A clean print view with no navigation or adverts keeps the focus on the questions and saves ink.'],
];
const rnd = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = <T,>(arr: T[]) => arr[rnd(0, arr.length - 1)];
const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
const frac = (n: number, d: number) => { const g = gcd(Math.abs(n), Math.abs(d)); return `${n / g}/${d / g}`; };
const num = (n: number) => (Math.round(n * 100) / 100).toString();

function makeQ(topic: string, diff: number, i: number): Q {
  const m = diff === 1 ? 1 : diff === 2 ? 2 : 3;
  const a = rnd(2, 6 * m + 3), b = rnd(2, 9 * m), c = rnd(2, 8 * m);
  const t = i % 4;
  switch (topic) {
    case 'algebra':
      if (t === 0) return { q: `Expand ${a}(x + ${b}).`, a: `${a}x + ${a * b}`, s: `Multiply each term inside the bracket by ${a}: ${a} × x = ${a}x and ${a} × ${b} = ${a * b}.` };
      if (t === 1) return { q: `Simplify ${a}x + ${b}x − ${c}x.`, a: `${a + b - c}x`, s: `Collect like terms: ${a} + ${b} − ${c} = ${a + b - c}, so the answer is ${a + b - c}x.` };
      if (t === 2) return { q: `Evaluate ${a}x² + ${b} when x = ${c}.`, a: `${a * c * c + b}`, s: `x² = ${c * c}. Then ${a} × ${c * c} = ${a * c * c}, and ${a * c * c} + ${b} = ${a * c * c + b}.` };
      return { q: `A line passes through (0, ${b}) and (${a}, ${a * c + b}). Find its gradient.`, a: `${c}`, s: `Gradient = change in y ÷ change in x = (${a * c + b} − ${b}) ÷ ${a} = ${a * c} ÷ ${a} = ${c}.` };
    case 'equations': {
      const x = rnd(2, 12 * m);
      if (t === 0) return { q: `Solve ${a}x + ${b} = ${a * x + b}.`, a: `x = ${x}`, s: `Subtract ${b} from both sides: ${a}x = ${a * x}. Divide by ${a}: x = ${x}.` };
      if (t === 1) return { q: `Solve x/${a} + ${b} = ${b + c}.`, a: `x = ${a * c}`, s: `Subtract ${b}: x/${a} = ${c}. Multiply both sides by ${a}: x = ${a * c}.` };
      if (t === 2) return { q: `Solve ${a}(x − ${b}) = ${a * (x + c)}.`, a: `x = ${x + b + c}`, s: `Divide by ${a}: x − ${b} = ${x + c}. Add ${b}: x = ${x + b + c}.` };
      return { q: `Solve ${a + c}x − ${b} = ${c}x + ${a * x - b}.`, a: `x = ${x}`, s: `Subtract ${c}x from both sides: ${a}x − ${b} = ${a * x - b}. Add ${b}: ${a}x = ${a * x}. Divide by ${a}: x = ${x}.` };
    }
    case 'fractions': {
      const d1 = pick([2, 3, 4, 5, 6, 8]), d2 = pick([3, 4, 5, 6, 8, 10]);
      if (t === 0) return { q: `Calculate ${a}/${d1} + ${c}/${d2}. Give your answer in simplest form.`, a: frac(a * d2 + c * d1, d1 * d2), s: `Common denominator ${d1 * d2}: ${a * d2}/${d1 * d2} + ${c * d1}/${d1 * d2} = ${a * d2 + c * d1}/${d1 * d2} = ${frac(a * d2 + c * d1, d1 * d2)}.` };
      if (t === 1) return { q: `Calculate ${a}/${d1} × ${c}/${d2}. Give your answer in simplest form.`, a: frac(a * c, d1 * d2), s: `Multiply numerators and denominators: ${a * c}/${d1 * d2}, which simplifies to ${frac(a * c, d1 * d2)}.` };
      if (t === 2) { const whole = d1 * b; return { q: `Find ${a}/${d1} of ${whole}.`, a: `${a * b}`, s: `${whole} ÷ ${d1} = ${b}, then ${b} × ${a} = ${a * b}.` }; }
      const g = rnd(2, 6); return { q: `Simplify ${a * g}/${d1 * g} to its simplest form.`, a: frac(a, d1), s: `Divide numerator and denominator by ${g}: ${a}/${d1}${frac(a, d1) === `${a}/${d1}` ? '' : ` = ${frac(a, d1)}`}.` };
    }
    case 'percentages': {
      const p = pick([5, 10, 15, 20, 25, 30, 40, 50, 60, 75]); const base = rnd(4, 40 * m) * 10;
      if (t === 0) return { q: `Find ${p}% of ${base}.`, a: `${num((p / 100) * base)}`, s: `${p}% = ${p / 100}. ${p / 100} × ${base} = ${num((p / 100) * base)}.` };
      if (t === 1) return { q: `Increase ${base} by ${p}%.`, a: `${num(base * (1 + p / 100))}`, s: `Multiplier = 1 + ${p / 100} = ${1 + p / 100}. ${base} × ${1 + p / 100} = ${num(base * (1 + p / 100))}.` };
      if (t === 2) return { q: `A jacket costs $${base}. It is discounted by ${p}%. What is the sale price?`, a: `$${num(base * (1 - p / 100))}`, s: `Multiplier = 1 − ${p / 100} = ${1 - p / 100}. ${base} × ${1 - p / 100} = ${num(base * (1 - p / 100))}.` };
      const after = base; const before = after / (1 + p / 100); return { q: `After a ${p}% increase, a price is $${num(after)}. What was the original price?`, a: `$${num(before)}`, s: `Original = ${num(after)} ÷ ${1 + p / 100} = ${num(before)}.` };
    }
    case 'geometry':
      if (t === 0) return { q: `A rectangle is ${a + 4} cm long and ${b} cm wide. Find its area and perimeter.`, a: `Area ${(a + 4) * b} cm², perimeter ${2 * (a + 4 + b)} cm`, s: `Area = length × width = ${a + 4} × ${b} = ${(a + 4) * b} cm². Perimeter = 2(${a + 4} + ${b}) = ${2 * (a + 4 + b)} cm.` };
      if (t === 1) return { q: `A triangle has base ${2 * a} cm and height ${b} cm. Find its area.`, a: `${a * b} cm²`, s: `Area = ½ × base × height = ½ × ${2 * a} × ${b} = ${a * b} cm².` };
      if (t === 2) return { q: `A circle has radius ${a} cm. Find its area. Use π ≈ 3.14.`, a: `${num(3.14 * a * a)} cm²`, s: `Area = πr² ≈ 3.14 × ${a}² = 3.14 × ${a * a} = ${num(3.14 * a * a)} cm².` };
      { const x = rnd(35, 80), y = rnd(30, 140 - x); return { q: `Two angles in a triangle are ${x}° and ${y}°. Find the third angle.`, a: `${180 - x - y}°`, s: `Angles in a triangle sum to 180°: 180 − ${x} − ${y} = ${180 - x - y}°.` }; }
    case 'trigonometry': {
      const ang = pick([30, 45, 60]); const hyp = rnd(4, 20 * m);
      const sinv = ang === 30 ? 0.5 : ang === 45 ? 0.707 : 0.866; const cosv = ang === 30 ? 0.866 : ang === 45 ? 0.707 : 0.5;
      if (t === 0) return { q: `In a right-angled triangle the hypotenuse is ${hyp} cm and one angle is ${ang}°. Find the side opposite the ${ang}° angle.`, a: `${num(hyp * sinv)} cm`, s: `sin(${ang}°) = opposite ÷ hypotenuse, so opposite = ${hyp} × sin(${ang}°) ≈ ${hyp} × ${sinv} = ${num(hyp * sinv)} cm.` };
      if (t === 1) return { q: `In a right-angled triangle the hypotenuse is ${hyp} cm and one angle is ${ang}°. Find the side adjacent to the ${ang}° angle.`, a: `${num(hyp * cosv)} cm`, s: `cos(${ang}°) = adjacent ÷ hypotenuse, so adjacent = ${hyp} × ${cosv} = ${num(hyp * cosv)} cm.` };
      if (t === 2) { const p = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15]]); return { q: `A right-angled triangle has shorter sides ${p[0]} cm and ${p[1]} cm. Find the hypotenuse.`, a: `${p[2]} cm`, s: `By Pythagoras: √(${p[0]}² + ${p[1]}²) = √(${p[0] * p[0] + p[1] * p[1]}) = ${p[2]} cm.` }; }
      const tanv = ang === 30 ? 0.577 : ang === 45 ? 1 : 1.732; return { q: `The adjacent side to a ${ang}° angle is ${a + 3} cm. Find the opposite side.`, a: `${num((a + 3) * tanv)} cm`, s: `tan(${ang}°) = opposite ÷ adjacent, so opposite = ${a + 3} × ${tanv} ≈ ${num((a + 3) * tanv)} cm.` };
    }
    case 'calculus-basics':
      if (t === 0) return { q: `Differentiate y = ${a}x³ + ${b}x² − ${c}x + ${b + 2} with respect to x.`, a: `dy/dx = ${3 * a}x² + ${2 * b}x − ${c}`, s: `Multiply each term by its power and reduce the power by 1; the constant differentiates to 0.` };
      if (t === 1) return { q: `Find ∫(${a * 2}x + ${b}) dx.`, a: `${a}x² + ${b}x + C`, s: `Increase each power by 1 and divide by the new power, then add the constant of integration C.` };
      if (t === 2) return { q: `For y = x² + ${a}x, find dy/dx when x = ${c}.`, a: `${2 * c + a}`, s: `dy/dx = 2x + ${a}. At x = ${c}: 2(${c}) + ${a} = ${2 * c + a}.` };
      return { q: `Differentiate y = ${a}x⁴ − ${b}x with respect to x.`, a: `dy/dx = ${4 * a}x³ − ${b}`, s: `${a}x⁴ differentiates to ${4 * a}x³ and −${b}x differentiates to −${b}.` };
    case 'motion': {
      const v = rnd(3, 25 * m), time = rnd(2, 12 * m);
      if (t === 0) return { q: `A cyclist travels ${v * time} m in ${time} s. Calculate the average speed.`, a: `${v} m/s`, s: `Speed = distance ÷ time = ${v * time} ÷ ${time} = ${v} m/s.` };
      if (t === 1) return { q: `A car travels at ${v} m/s for ${time} s. How far does it travel?`, a: `${v * time} m`, s: `Distance = speed × time = ${v} × ${time} = ${v * time} m.` };
      if (t === 2) { const u = rnd(0, 10), acc = rnd(1, 5 * m); return { q: `A trolley accelerates from ${u} m/s to ${u + acc * time} m/s in ${time} s. Calculate its acceleration.`, a: `${acc} m/s²`, s: `Acceleration = change in velocity ÷ time = (${u + acc * time} − ${u}) ÷ ${time} = ${acc} m/s².` }; }
      return { q: `A train travels ${v * time} km in ${time} hours. Calculate its average speed in km/h.`, a: `${v} km/h`, s: `Speed = ${v * time} ÷ ${time} = ${v} km/h.` };
    }
    case 'forces':
      if (t === 0) return { q: `Calculate the force needed to accelerate a ${a + 2} kg mass at ${c} m/s².`, a: `${(a + 2) * c} N`, s: `F = ma = ${a + 2} × ${c} = ${(a + 2) * c} N.` };
      if (t === 1) return { q: `Calculate the weight of a ${b} kg object. Use g = 10 N/kg.`, a: `${b * 10} N`, s: `Weight = mg = ${b} × 10 = ${b * 10} N.` };
      if (t === 2) { const area = pick([2, 4, 5, 10]); return { q: `A force of ${area * b * 10} N acts on an area of ${area} m². Calculate the pressure.`, a: `${b * 10} Pa`, s: `Pressure = force ÷ area = ${area * b * 10} ÷ ${area} = ${b * 10} Pa.` }; }
      return { q: `A ${a} kg object experiences a resultant force of ${a * c} N. Calculate its acceleration.`, a: `${c} m/s²`, s: `a = F ÷ m = ${a * c} ÷ ${a} = ${c} m/s².` };
    case 'energy':
      if (t === 0) { const v = rnd(2, 12 * m); return { q: `Calculate the kinetic energy of a ${2 * a} kg object moving at ${v} m/s.`, a: `${a * v * v} J`, s: `KE = ½mv² = ½ × ${2 * a} × ${v}² = ${a * v * v} J.` }; }
      if (t === 1) return { q: `Calculate the gravitational potential energy gained by a ${a} kg mass raised ${b} m. Use g = 10 N/kg.`, a: `${a * b * 10} J`, s: `GPE = mgh = ${a} × 10 × ${b} = ${a * b * 10} J.` };
      if (t === 2) return { q: `A force of ${a * 10} N moves an object ${b} m in the direction of the force. Calculate the work done.`, a: `${a * b * 10} J`, s: `Work = force × distance = ${a * 10} × ${b} = ${a * b * 10} J.` };
      { const time = pick([2, 4, 5, 10]); return { q: `${time * b * 100} J of energy is transferred in ${time} s. Calculate the power.`, a: `${b * 100} W`, s: `Power = energy ÷ time = ${time * b * 100} ÷ ${time} = ${b * 100} W.` }; }
    case 'electricity':
      if (t === 0) return { q: `A current of ${a} A flows through a ${b} Ω resistor. Calculate the voltage across it.`, a: `${a * b} V`, s: `V = IR = ${a} × ${b} = ${a * b} V.` };
      if (t === 1) return { q: `A device connected to ${a * 6} V draws a current of ${c} A. Calculate its power.`, a: `${a * 6 * c} W`, s: `P = VI = ${a * 6} × ${c} = ${a * 6 * c} W.` };
      if (t === 2) { const time = rnd(3, 30 * m); return { q: `A current of ${a} A flows for ${time} s. Calculate the charge transferred.`, a: `${a * time} C`, s: `Q = It = ${a} × ${time} = ${a * time} C.` }; }
      return { q: `Resistors of ${a} Ω and ${b} Ω are connected in series. Calculate the total resistance.`, a: `${a + b} Ω`, s: `In series resistances add: ${a} + ${b} = ${a + b} Ω.` };
    default: {
      const f = rnd(2, 20 * m), lam = rnd(2, 15 * m);
      if (t === 0) return { q: `A wave has frequency ${f} Hz and wavelength ${lam} m. Calculate its speed.`, a: `${f * lam} m/s`, s: `v = fλ = ${f} × ${lam} = ${f * lam} m/s.` };
      if (t === 1) return { q: `A wave travels at ${f * lam} m/s with wavelength ${lam} m. Calculate its frequency.`, a: `${f} Hz`, s: `f = v ÷ λ = ${f * lam} ÷ ${lam} = ${f} Hz.` };
      if (t === 2) return { q: `A wave has frequency ${f} Hz. Calculate its period.`, a: `${num(1 / f)} s`, s: `T = 1 ÷ f = 1 ÷ ${f} ≈ ${num(1 / f)} s.` };
      return { q: `A sound wave travels at ${f * lam} m/s and has frequency ${f} Hz. Calculate its wavelength.`, a: `${lam} m`, s: `λ = v ÷ f = ${f * lam} ÷ ${f} = ${lam} m.` };
    }
  }
}

const PRESETS = [
  { label: 'Class 9 Math — Matrices and Determinants', topic: 'algebra', grade: 9 },
  { label: 'Class 9 Math — Real and Complex Numbers', topic: 'fractions', grade: 9 },
  { label: 'Class 9 Math — Logarithms', topic: 'algebra', grade: 9 },
  { label: 'Class 9 Math — Algebraic Expressions and Formulas', topic: 'algebra', grade: 9 },
  { label: 'Class 9 Math — Factorization', topic: 'algebra', grade: 9 },
  { label: 'Class 9 Math — Linear Equations and Inequalities', topic: 'equations', grade: 9 },
  { label: 'Class 9 Math — Linear Graphs and Their Application', topic: 'algebra', grade: 9 },
  { label: 'Class 9 Math — Introduction to Coordinate Geometry', topic: 'geometry', grade: 9 },
  { label: 'Class 10 Math — Quadratic Equations', topic: 'equations', grade: 10 },
  { label: 'Class 10 Math — Theory of Quadratic Equations', topic: 'equations', grade: 10 },
  { label: 'Class 10 Math — Variations', topic: 'percentages', grade: 10 },
  { label: 'Class 10 Math — Partial Fractions', topic: 'fractions', grade: 10 },
  { label: 'Class 10 Math — Sets and Functions', topic: 'algebra', grade: 10 },
  { label: 'Class 10 Math — Introduction to Trigonometry', topic: 'trigonometry', grade: 10 },
  { label: 'Class 10 Math — Chords and Arcs of a Circle', topic: 'geometry', grade: 10 },
  { label: 'Class 9 Physics — Physical Quantities and Measurement', topic: 'motion', grade: 9 },
  { label: 'Class 9 Physics — Kinematics', topic: 'motion', grade: 9 },
  { label: 'Class 9 Physics — Dynamics', topic: 'forces', grade: 9 },
  { label: 'Class 9 Physics — Turning Effect of Forces', topic: 'forces', grade: 9 },
  { label: 'Class 9 Physics — Gravitation', topic: 'forces', grade: 9 },
  { label: 'Class 9 Physics — Work and Energy', topic: 'energy', grade: 9 },
  { label: 'Class 10 Physics — Simple Harmonic Motion and Waves', topic: 'waves', grade: 10 },
  { label: 'Class 10 Physics — Sound', topic: 'waves', grade: 10 },
  { label: 'Class 10 Physics — Electrostatics', topic: 'electricity', grade: 10 },
  { label: 'Class 10 Physics — Current Electricity', topic: 'electricity', grade: 10 },
  { label: 'Class 10 Physics — Electromagnetism', topic: 'electricity', grade: 10 },
];
type SavedSheet = { id: number; title: string; topic: string; grade: number; setLabel: string; school: string; teacher: string; className: string; date: string; totalMarks: string; questions: Q[] };
function mcqOptions(item: Q, seed: number) {
  const match = item.a.match(/-?\d+(\.\d+)?/);
  let wrong: string[];
  if (match) { const v = parseFloat(match[0]); const unit = item.a.slice((match.index || 0) + match[0].length); const pre = item.a.slice(0, match.index || 0); const vals = [v + 1, v === 0 ? 2 : v * 2, v - 1 === v + 1 ? v + 3 : v - 1]; wrong = vals.map((x) => `${pre}${num(x)}${unit}`); }
  else wrong = [`${item.a} (approx.)`, 'None of these', 'Cannot be determined'];
  const opts = [item.a, ...wrong];
  let s = seed * 7919 + item.q.length * 31;
  for (let i = opts.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor((s / 233280) * (i + 1)); const tmp = opts[i]; opts[i] = opts[j]; opts[j] = tmp; }
  return { opts, correct: opts.indexOf(item.a) };
}

function Generator({ initialTopic }: { initialTopic: string }) {
  const [topic, setTopic] = useState(initialTopic || 'algebra');
  const [grade, setGrade] = useState(8);
  const [diff, setDiff] = useState(2);
  const [count, setCount] = useState(10);
  const [seed, setSeed] = useState(1);
  const [showKey, setShowKey] = useState(false);
  const [school, setSchool] = useState(''); const [teacher, setTeacher] = useState(''); const [className, setClassName] = useState(''); const [date, setDate] = useState(''); const [totalMarks, setTotalMarks] = useState(''); const [setLabel, setSetLabel] = useState('A'); const [mcq, setMcq] = useState(false); const [mixOn, setMixOn] = useState(false); const [mix, setMix] = useState({ easy: 40, medium: 40, hard: 20 }); const [saved, setSaved] = useState<SavedSheet[]>(() => { try { return JSON.parse(localStorage.getItem('pf-saved') || '[]'); } catch { return []; } }); const [loaded, setLoaded] = useState<Q[] | null>(null); const [copied, setCopied] = useState('');
  const topicInfo = TOPICS.find((x) => x.id === topic) || TOPICS[0];
  const generated = useMemo(() => { void seed; void setLabel; const totalMix = Math.max(1, mix.easy + mix.medium + mix.hard); return Array.from({ length: count }, (_, i) => { let d = diff; if (mixOn) { const p = ((i + 0.5) / count) * totalMix; d = p <= mix.easy ? 1 : p <= mix.easy + mix.medium ? 2 : 3; } return makeQ(topic, d, i); }); }, [topic, diff, count, seed, setLabel, mixOn, mix]); const questions = loaded || generated; const sheetText = `${school ? school + '\n' : ''}${topicInfo.name} Worksheet — Set ${setLabel}\n${topicInfo.subject} · Grade ${grade}${className ? ' · Class ' + className : ''}${date ? ' · ' + date : ''}${totalMarks ? ' · Total marks: ' + totalMarks : ''}${teacher ? '\nTeacher: ' + teacher : ''}\nName: ____________\n\n` + questions.map((x, i) => `${i + 1}. ${x.q}` + (mcq ? '\n' + mcqOptions(x, seed + i).opts.map((o, j) => `   ${'ABCD'[j]}. ${o}`).join('\n') : '')).join('\n\n') + (showKey ? '\n\nANSWER KEY\n' + questions.map((x, i) => `${i + 1}. ${mcq ? 'ABCD'[mcqOptions(x, seed + i).correct] + ' — ' : ''}${x.a} (${x.s})`).join('\n') : ''); const persist = (list: SavedSheet[]) => { setSaved(list); localStorage.setItem('pf-saved', JSON.stringify(list)); }; const saveSheet = () => { const entry: SavedSheet = { id: Date.now(), title: `${topicInfo.name} · Grade ${grade} · Set ${setLabel}`, topic, grade, setLabel, school, teacher, className, date, totalMarks, questions }; persist([entry, ...saved].slice(0, 30)); setCopied('Saved in this browser.'); }; const openSheet = (s: SavedSheet) => { setTopic(s.topic); setGrade(s.grade); setSetLabel(s.setLabel); setSchool(s.school); setTeacher(s.teacher); setClassName(s.className); setDate(s.date); setTotalMarks(s.totalMarks); setLoaded(s.questions); }; const copySheet = async () => { try { await navigator.clipboard.writeText(sheetText); setCopied('Worksheet text copied.'); } catch { setCopied('Copy failed — select the worksheet text manually.'); } }; const applyPreset = (idx: number) => { const p = PRESETS[idx]; if (!p) return; setTopic(p.topic); setGrade(p.grade); setLoaded(null); setSeed(seed + 1); }; const chooseSet = (s: string) => { setSetLabel(s); setLoaded(null); setSeed(seed + 1); }; 
  return (
    <section className="tool">
      <div className="controls no-print">
        <label>Topic<select aria-label="Topic" value={topic} onChange={(e) => setTopic(e.target.value)}>{TOPICS.map((x) => <option key={x.id} value={x.id}>{x.subject}: {x.name}</option>)}</select></label>
        <label>Grade<select aria-label="Grade" value={grade} onChange={(e) => setGrade(Number(e.target.value))}>{[6, 7, 8, 9, 10, 11, 12].map((g) => <option key={g} value={g}>Grade {g}</option>)}</select></label>
        <label>Difficulty<select aria-label="Difficulty" value={diff} onChange={(e) => setDiff(Number(e.target.value))}><option value={1}>Easy</option><option value={2}>Medium</option><option value={3}>Hard</option></select></label>
        <label>Questions<select aria-label="Question count" value={count} onChange={(e) => setCount(Number(e.target.value))}>{[5, 10, 15, 20, 30].map((n) => <option key={n} value={n}>{n} questions</option>)}</select></label>
        <button className="primary sticky-action" onClick={() => { setLoaded(null); setSeed(seed + 1); }}>Generate new worksheet</button>
        <button onClick={() => setShowKey(!showKey)} aria-pressed={showKey}>{showKey ? 'Hide answer key' : 'Show answer key'}</button>
        <button onClick={() => window.print()}>Print / Save as PDF</button>
      </div>
      <article className="sheet">
        <div className="controls no-print">
          <label>Pakistan board preset<select aria-label="Pakistan board preset" defaultValue="" onChange={(e) => applyPreset(Number(e.target.value))}><option value="" disabled>Class 9/10 Math & Physics chapters</option>{PRESETS.map((p, i) => <option key={p.label} value={i}>{p.label}</option>)}</select></label>
          <label>School name<input aria-label="School name" placeholder="e.g. Govt High School" value={school} onChange={(e) => setSchool(e.target.value)} /></label>
          <label>Teacher name<input aria-label="Teacher name" value={teacher} onChange={(e) => setTeacher(e.target.value)} /></label>
          <label>Class / section<input aria-label="Class section" placeholder="e.g. 9-A" value={className} onChange={(e) => setClassName(e.target.value)} /></label>
          <label>Date<input aria-label="Worksheet date" type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label>
          <label>Total marks<input aria-label="Total marks" placeholder="e.g. 50" value={totalMarks} onChange={(e) => setTotalMarks(e.target.value)} /></label>
          <fieldset><legend>Anti-cheating set (same topic, different numbers)</legend>{['A', 'B', 'C'].map((s) => <button type="button" key={s} className={setLabel === s ? 'primary' : ''} onClick={() => chooseSet(s)}>Set {s}</button>)}</fieldset>
          <label className="check"><input type="checkbox" checked={mcq} onChange={(e) => setMcq(e.target.checked)} /> MCQ mode (shuffled options)</label>
          <label className="check"><input type="checkbox" checked={mixOn} onChange={(e) => setMixOn(e.target.checked)} /> Difficulty mix</label>
          {mixOn && <><label>Easy %<input aria-label="Easy percent" type="number" min="0" max="100" value={mix.easy} onChange={(e) => setMix({ ...mix, easy: Number(e.target.value) })} /></label><label>Medium %<input aria-label="Medium percent" type="number" min="0" max="100" value={mix.medium} onChange={(e) => setMix({ ...mix, medium: Number(e.target.value) })} /></label><label>Hard %<input aria-label="Hard percent" type="number" min="0" max="100" value={mix.hard} onChange={(e) => setMix({ ...mix, hard: Number(e.target.value) })} /></label></>}
          <button type="button" onClick={saveSheet}>Save worksheet</button>
          <button type="button" onClick={copySheet}>Copy worksheet text</button>
          <a className="share-btn" target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent(sheetText.slice(0, 3500))}`}>Share on WhatsApp</a>
          {copied && <span role="status">{copied}</span>}
          {saved.length > 0 && <div className="saved-list"><strong>Saved worksheets (this browser)</strong>{saved.map((s) => <div key={s.id}><button type="button" onClick={() => openSheet(s)}>Reopen: {s.title}</button><button type="button" onClick={() => persist(saved.filter((x) => x.id !== s.id))}>Delete</button></div>)}</div>}
        </div>
        {(school || teacher) && <p className="school-head">{school}{school && teacher ? ' · ' : ''}{teacher ? `Teacher: ${teacher}` : ''}</p>}
        <h2>{topicInfo.name} Worksheet — Set {setLabel}</h2>
        <p className="meta">{topicInfo.subject} · Grade {grade}{className ? ` · Class ${className}` : ''} · Set {setLabel} · {mixOn ? `Mix ${mix.easy}% easy / ${mix.medium}% medium / ${mix.hard}% hard` : diff === 1 ? 'Easy' : diff === 2 ? 'Medium' : 'Hard'} · {questions.length} questions{totalMarks ? ` · Total marks: ${totalMarks}` : ''}{date ? ` · Date: ${date}` : ''}{teacher ? ` · Teacher: ${teacher}` : ''}</p>
        <p className="name-line">Name: ___________________________ &nbsp;&nbsp; Date: {date || '_______________'} &nbsp;&nbsp; Class: {className || '__________'} &nbsp;&nbsp; Set: {setLabel}</p>
        <ol className="questions">{questions.map((item, i) => <li key={i}><p>{item.q}</p>{mcq ? <ol className="mcq-opts">{mcqOptions(item, seed + i).opts.map((o, j) => <li key={j}>{'ABCD'[j]}. {o}</li>)}</ol> : <div className="work" aria-hidden="true"></div>}</li>)}</ol>
      </article>
      {showKey && (
        <article className="sheet answer-key">
          <h2>Answer Key — {topicInfo.name}</h2>
          <p className="meta">Grade {grade} · Worked solutions included. Print this section separately for marking or self-checking.</p>
          <ol className="answers">{questions.map((item, i) => <li key={i}><strong>{mcq ? `${'ABCD'[mcqOptions(item, seed + i).correct]} — ` : ''}{item.a}</strong><span>{item.s}</span></li>)}</ol>
        </article>
      )}
    </section>
  );
}

function CustomTopic() {
  const [topic, setTopic] = useState('');
  const [subject, setSubject] = useState('Science');
  const [grade, setGrade] = useState(8);
  const [diff, setDiff] = useState('Medium');
  const [count, setCount] = useState(10);
  const [marks, setMarks] = useState(2);
  const [types, setTypes] = useState<string[]>(['MCQ', 'Short', 'Fill in the blanks']);
  const [items, setItems] = useState<Q[]>([]);
  const [showKey, setShowKey] = useState(false);
  const [editing, setEditing] = useState(true);
  const toggle = (x: string) => setTypes(types.includes(x) ? types.filter((y) => y !== x) : [...types, x]);
  const generate = () => {
    const T = topic.trim() || 'your topic';
    const chosen = types.length ? types : ['Short'];
    const bank: Record<string, Q[]> = {
      MCQ: [
        { q: `Which statement best describes ${T}?\nA. It is a key idea in ${subject} that students should be able to explain with an example.\nB. It has no connection to ${subject}.\nC. It is only a name with no meaning.\nD. None of the above.`, a: 'A (teacher: replace options with topic-specific choices before use)', s: 'Teacher-review recommended.' },
        { q: `Which of the following is most closely related to ${T}?\nA. [Teacher: correct key term]\nB. [Teacher: distractor 1]\nC. [Teacher: distractor 2]\nD. [Teacher: distractor 3]`, a: 'A (teacher: fill in the key term and distractors)', s: 'Teacher-review recommended.' },
      ],
      Short: [
        { q: `Define ${T} in your own words.`, a: `A clear definition of ${T} with its key features.`, s: 'Teacher-review recommended: check against your textbook definition.' },
        { q: `Give two examples or features of ${T}.`, a: 'Any two correct examples/features from the lesson.', s: 'Teacher-review recommended.' },
        { q: `Why is ${T} important in ${subject}? Give one reason.`, a: 'One valid reason linked to the lesson objective.', s: 'Teacher-review recommended.' },
        { q: `Write one difference between ${T} and a related idea you have studied.`, a: 'One correct, clearly stated difference.', s: 'Teacher-review recommended.' },
      ],
      Long: [
        { q: `Explain ${T} in detail. Include a definition, key points and one example.`, a: 'Structured explanation covering definition, key points and a correct example.', s: 'Teacher-review recommended: award marks per key point.' },
        { q: `Discuss the causes, effects or applications of ${T}. Support your answer with examples.`, a: 'Discussion with relevant causes/effects/applications and examples.', s: 'Teacher-review recommended.' },
      ],
      'Fill in the blanks': [
        { q: `________ is a key term/concept in ${T}. (Teacher: write the sentence from your lesson here.)`, a: '[Teacher: key term]', s: 'Teacher-review recommended.' },
        { q: `In ${T}, ________ happens because ________. (Teacher: complete the statement for students to fill.)`, a: '[Teacher: expected words]', s: 'Teacher-review recommended.' },
      ],
    };
    const out: Q[] = [];
    for (let i = 0; i < count; i++) { const type = chosen[i % chosen.length]; const list = bank[type]; const item = list[Math.floor(i / chosen.length) % list.length]; out.push({ q: `[${type} · ${marks} marks] ${item.q}`, a: item.a, s: item.s }); }
    setItems(out); setEditing(true);
  };
  const update = (i: number, field: 'q' | 'a', value: string) => setItems(items.map((x, j) => (j === i ? { ...x, [field]: value } : x)));
  return (
    <section className="tool custom">
      <div className="no-print">
        <h2>Apna topic likhein / Custom topic</h2>
        <p>Topic list mein nahi hai? Koi bhi topic likhein — for example photosynthesis, quadratic equations or Urdu grammar — and build a worksheet for it. Custom-topic questions are generated from templates in your browser and are <strong>teacher-review recommended</strong>: edit every question and answer before printing. The verified math &amp; physics generator above is unchanged.</p>
      </div>
      <div className="controls no-print">
        <label>Custom topic<input aria-label="Custom topic" placeholder="e.g. Photosynthesis" value={topic} onChange={(e) => setTopic(e.target.value)} /></label>
        <label>Subject<input aria-label="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} /></label>
        <label>Grade<select aria-label="Custom grade" value={grade} onChange={(e) => setGrade(Number(e.target.value))}>{[6, 7, 8, 9, 10, 11, 12].map((g) => <option key={g} value={g}>Grade {g}</option>)}</select></label>
        <label>Difficulty<select aria-label="Custom difficulty" value={diff} onChange={(e) => setDiff(e.target.value)}><option>Easy</option><option>Medium</option><option>Hard</option></select></label>
        <label>Questions<select aria-label="Custom question count" value={count} onChange={(e) => setCount(Number(e.target.value))}>{[5, 10, 15, 20, 30].map((n) => <option key={n} value={n}>{n} questions</option>)}</select></label>
        <label>Marks each<select aria-label="Marks per question" value={marks} onChange={(e) => setMarks(Number(e.target.value))}>{[1, 2, 3, 5, 10].map((n) => <option key={n} value={n}>{n} marks</option>)}</select></label>
        <fieldset><legend>Question types</legend>{['MCQ', 'Short', 'Long', 'Fill in the blanks'].map((x) => <label className="check" key={x}><input type="checkbox" checked={types.includes(x)} onChange={() => toggle(x)} /> {x}</label>)}</fieldset>
        <button className="primary" onClick={generate}>Generate custom worksheet</button>
        {items.length > 0 && <><button onClick={() => setEditing(!editing)}>{editing ? 'Preview print layout' : 'Edit questions'}</button><button onClick={() => setShowKey(!showKey)} aria-pressed={showKey}>{showKey ? 'Hide answer key' : 'Show answer key'}</button><button onClick={() => window.print()}>Print / Save as PDF</button></>}
      </div>
      {items.length > 0 && (
        <article className="sheet">
          <h2>{topic.trim() || 'Custom Topic'} Worksheet</h2>
          <p className="meta">{subject} · Grade {grade} · {diff} · {items.length} questions · Total marks: {items.length * marks}</p>
          <p className="review-note">Teacher-review recommended: custom-topic questions are template-based. Please check and edit before giving to students.</p>
          <p className="name-line">Name: ___________________________ &nbsp;&nbsp; Date: _______________ &nbsp;&nbsp; Class: __________</p>
          <ol className="questions">{items.map((item, i) => <li key={i}>{editing ? <textarea className="edit no-print" aria-label={`Edit question ${i + 1}`} value={item.q} onChange={(e) => update(i, 'q', e.target.value)} rows={4} /> : <p style={{ whiteSpace: 'pre-line' }}>{item.q}</p>}<div className="work" aria-hidden="true"></div></li>)}</ol>
        </article>
      )}
      {items.length > 0 && showKey && (
        <article className="sheet answer-key">
          <h2>Answer Key — {topic.trim() || 'Custom Topic'}</h2>
          <p className="review-note">Teacher-review recommended: confirm every answer against your lesson/textbook before marking.</p>
          <ol className="answers">{items.map((item, i) => <li key={i}>{editing ? <textarea className="edit no-print" aria-label={`Edit answer ${i + 1}`} value={item.a} onChange={(e) => update(i, 'a', e.target.value)} rows={2} /> : <strong>{item.a}</strong>}<span>{item.s}</span></li>)}</ol>
        </article>
      )}
    </section>
  );
}

function Home({ initialTopic }: { initialTopic: string }) {
  const info = TOPICS.find((x) => x.id === initialTopic);
  return (<>
    <section className="hero no-print">
      <p className="badge">Beta · Free for teachers · No signup</p>
      <h1>{info ? `${info.name} Worksheet Generator` : 'Math & Physics Worksheet Generator with Answer Keys'}</h1>
      <p>ProblemForge AI builds printable Grades 6-12 worksheets in seconds. Choose a topic, grade, difficulty and question count, generate fresh varied numbers every time, then reveal a separate answer key with worked solutions computed from verified formulas.</p>
    </section>
    <Generator initialTopic={initialTopic} />    <CustomTopic />
    <section className="no-print">
      <h2>All worksheet topics</h2>
      <div className="cards">{TOPICS.map((x) => <a className="card" key={x.id} href={`/topics/${x.id}`}><strong>{x.subject}: {x.name}</strong><span>{x.grades}</span><p>{x.blurb}</p></a>)}</div>
      <h2>How it works</h2>
      <ol className="steps"><li>Pick a math or physics topic, grade, difficulty and number of questions.</li><li>Generate — every set uses new numbers, so no two classes get identical sheets.</li><li>Print the worksheet, or use Print / Save as PDF. Toggle the answer key when you are ready to mark.</li></ol>
      <h2>Frequently asked questions</h2>
      <details><summary>Is ProblemForge AI free?</summary><p>Yes. This beta tool is free to use with no signup and no account. There are no paid plans.</p></details>
      <details><summary>Are the answers calculated or guessed?</summary><p>Every answer is computed in code from the same numbers shown in the question, using standard formulas, and each answer key entry includes a worked solution.</p></details>
      <details><summary>Can I print the answer key separately?</summary><p>Yes. Turn on the answer key and it prints as its own section after the worksheet. Leave it off to print student copies only.</p></details>
      <details><summary>Which grades are covered?</summary><p>Grades 6 to 12, across algebra, equations, fractions, percentages, geometry, trigonometry, calculus basics, motion, forces, energy, electricity and waves.</p></details>
    </section>
  </>);
}

function Page({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="page"><h1>{title}</h1>{children}</section>;
}

export default function App() {
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  const [cookies, setCookies] = useState(() => localStorage.getItem('pf-cookies'));
  const topicMatch = path.match(/^\/topics\/([a-z-]+)$/);
  const blogMatch = path.match(/^\/blog\/([a-z-]+)$/);
  const post = blogMatch ? BLOG.find((x) => x[0] === blogMatch[1]) : undefined;
  let body: React.ReactNode;
  if (path === '/') body = <Home initialTopic="" />;
  else if (topicMatch && TOPICS.some((x) => x.id === topicMatch[1])) body = <Home initialTopic={topicMatch[1]} />;
  else if (path === '/topics') body = <Page title="Worksheet Topics"><p>Choose a topic to open its generator with fresh questions and a worked answer key.</p><div className="cards">{TOPICS.map((x) => <a className="card" key={x.id} href={`/topics/${x.id}`}><strong>{x.subject}: {x.name}</strong><span>{x.grades}</span><p>{x.blurb}</p></a>)}</div></Page>;
  else if (path === '/blog') body = <Page title="Teacher Blog"><p>Practical ideas for worksheets, marking and classroom practice.</p>{BLOG.map((x) => <article className="post" key={x[0]}><h2><a href={`/blog/${x[0]}`}>{x[1]}</a></h2><p>{x[2].slice(0, 140)}…</p></article>)}</Page>;
  else if (post) body = <Page title={post[1]}><p>{post[2]}</p><p>Try it now: open the <a href="/">worksheet generator</a>, choose your topic and difficulty, and print a fresh set for your next lesson. The separate answer key includes worked solutions for every question.</p><p><a href="/blog">Back to all articles</a></p></Page>;
  else if (path === '/about') body = <Page title="About ProblemForge AI"><p>ProblemForge AI is a free beta worksheet generator for math and physics teachers of Grades 6-12. It creates printable worksheets with varied numbers, separate answer keys and worked solutions computed from verified formulas.</p><p>There is no signup and no paid plan. Questions or feedback: <a href="mailto:m.huzaifa1abid@gmail.com">m.huzaifa1abid@gmail.com</a>.</p></Page>;
  else if (path === '/privacy') body = <Page title="Privacy Policy"><p>ProblemForge AI does not require an account and does not ask for student names or personal data. Worksheets are generated in your browser.</p><h2>Cookies</h2><p>We store only your cookie choice in your browser. If advertising is enabled in future, ad partners such as Google AdSense may use cookies to serve and measure ads; this page will be updated before any publisher ID is added.</p><h2>Contact</h2><p>Privacy questions: <a href="mailto:m.huzaifa1abid@gmail.com">m.huzaifa1abid@gmail.com</a>.</p></Page>;
  else if (path === '/contact') body = <Page title="Contact"><p>Feedback, topic requests and bug reports are welcome.</p><p>Email: <a href="mailto:m.huzaifa1abid@gmail.com">m.huzaifa1abid@gmail.com</a></p></Page>;
  else body = <Page title="Page not found"><p>That page does not exist. <a href="/">Open the worksheet generator</a>.</p></Page>;
  return (
    <div className="app">
      <header className="header no-print">
        <a className="logo" href="/">ProblemForge <span>AI</span> <em>Beta</em></a>
        <nav><a href="/">Generator</a><a href="/topics">Topics</a><a href="/blog">Blog</a><a href="/about">About</a><a href="/contact">Contact</a></nav>
      </header>
      <main>{body}</main>
      <div className="ad-slot no-print" aria-label="Advertisement placeholder">Advertisement</div>
      <footer className="footer no-print">
        <p><strong>ProblemForge AI</strong> — free beta math &amp; physics worksheet generator for Grades 6-12. No signup.</p>
        <nav><a href="/topics">Topics</a><a href="/blog">Blog</a><a href="/about">About</a><a href="/privacy">Privacy</a><a href="/contact">Contact</a><a href="mailto:m.huzaifa1abid@gmail.com">m.huzaifa1abid@gmail.com</a></nav>
      </footer>
      {!cookies && <div className="cookie no-print" role="dialog" aria-label="Cookie notice"><p>We use only essential browser storage for your cookie choice. No advertising cookies are set yet. See our <a href="/privacy">Privacy Policy</a>.</p><button className="primary" onClick={() => { localStorage.setItem('pf-cookies', 'accepted'); setCookies('accepted'); }}>Accept</button><button onClick={() => { localStorage.setItem('pf-cookies', 'declined'); setCookies('declined'); }}>Decline</button></div>}
    </div>
  );
}
