// Night Desk demo: a sample overnight clinic shift.
// Run with: npm run demo

import { buildShiftReport } from "./reporter.js";

export const samplePatients = [
  { name: "Ada", age: 34, symptoms: ["sore throat", "cough"], painLevel: 2 },
  { name: "Bello", age: 61, symptoms: ["chest pain"], painLevel: 8 },
  { name: "Chinwe", age: 27, symptoms: ["fever", "vomiting"], painLevel: 5, temperatureC: 38.6 },
  { name: "Dapo", age: 19, symptoms: ["sprain"], painLevel: 6 },
  { name: "Efe", age: 80, symptoms: ["mild cold"], painLevel: 1 },
];

const isMain = import.meta.url === "file://" + process.argv[1];
if (isMain) {
  console.log(buildShiftReport(samplePatients, { date: new Date().toISOString().slice(0, 10) }));
}
