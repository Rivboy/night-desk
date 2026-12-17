import test from "node:test"; import assert from "node:assert/strict";
import { triage } from "../src/triage.js";
import { runPass, morningReport } from "../src/runner.js";
const items=[{id:"1",title:"Checkup"},{id:"2",title:"Fever"},{id:"3",title:"Emergency bleeding"}];
test("triage levels",()=>{ assert.equal(triage(items[2]).level,"urgent");
  assert.equal(triage(items[1]).level,"soon"); assert.equal(triage(items[0]).level,"routine"); });
test("pull-the-plug resume does not reprocess",()=>{
  const cp={doneIds:[],processed:[]};
  assert.throws(()=>runPass(items,cp,{failAfter:1}),/simulated crash/);
  assert.equal(cp.doneIds.length,1);
  const {report}=runPass(items,cp);
  assert.equal(cp.processed.length,3); assert.equal(report.counts.urgent,1);
  assert.match(morningReport(report),/Urgent: 1/);
});
