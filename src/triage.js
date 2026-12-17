// Triage agent: scores an incoming overnight patient by urgency.
// Supports clinical judgement; it never replaces it.

export const URGENCY_LEVELS = ["emergency", "urgent", "routine", "self-care"];

const RED_FLAGS = new Set([
  "chest pain",
  "trouble breathing",
  "severe bleeding",
  "fainting",
  "stroke signs",
  "suicidal thoughts",
  "severe allergic reaction",
]);

const SYMPTOM_SCORES = {
  "high fever": 25,
  "severe pain": 30,
  dehydration: 20,
  vomiting: 15,
  fever: 15,
  "moderate pain": 15,
  headache: 10,
  rash: 10,
  sprain: 10,
  cough: 5,
  "sore throat": 5,
  "mild cold": 2,
};

const NEXT_ACTIONS = {
  emergency: "Call emergency services now and keep the patient supervised.",
  urgent: "See the on-duty clinician within the hour.",
  routine: "Book the next routine clinic slot and monitor overnight.",
  "self-care": "Self-care at home; return if symptoms worsen.",
};

function normalize(symptoms) {
  if (!Array.isArray(symptoms)) return [];
  return symptoms.map((s) => String(s).trim().toLowerCase()).filter(Boolean);
}

export function triagePatient(patient = {}) {
  const name = patient.name || "Unknown patient";
  const symptoms = normalize(patient.symptoms);
  const reasons = [];
  let score = 0;

  for (const symptom of symptoms) {
    if (RED_FLAGS.has(symptom)) {
      score += 100;
      reasons.push("red flag: " + symptom);
    } else if (symptom in SYMPTOM_SCORES) {
      score += SYMPTOM_SCORES[symptom];
      reasons.push(symptom + " (+" + SYMPTOM_SCORES[symptom] + ")");
    } else {
      score += 5;
      reasons.push("unlisted symptom: " + symptom + " (+5)");
    }
  }

  const pain = Number(patient.painLevel) || 0;
  if (pain >= 9) { score += 30; reasons.push("pain " + pain + "/10 (+30)"); }
  else if (pain >= 7) { score += 20; reasons.push("pain " + pain + "/10 (+20)"); }
  else if (pain >= 4) { score += 10; reasons.push("pain " + pain + "/10 (+10)"); }

  const temp = Number(patient.temperatureC) || 0;
  if (temp >= 39.5) { score += 30; reasons.push("temperature " + temp + "C (+30)"); }
  else if (temp >= 38) { score += 15; reasons.push("temperature " + temp + "C (+15)"); }

  const age = Number(patient.age);
  if (symptoms.length && (age >= 75 || (age >= 0 && age <= 2))) {
    score += 10;
    reasons.push("vulnerable age " + age + " (+10)");
  }

  let urgency = "self-care";
  if (score >= 60) urgency = "emergency";
  else if (score >= 35) urgency = "urgent";
  else if (score >= 15) urgency = "routine";

  return { name, urgency, score, reasons, symptoms, nextAction: NEXT_ACTIONS[urgency] };
}

export function triageQueue(patients = []) {
  return patients.map(triagePatient).sort((a, b) => b.score - a.score);
}
