import { readFileSync } from "node:fs";
import { runPass, morningReport } from "./runner.js";
const items=JSON.parse(readFileSync(new URL("../data/sample-requests.json",import.meta.url)));
const {report}=runPass(items);
console.log(morningReport(report,"local-demo"));
