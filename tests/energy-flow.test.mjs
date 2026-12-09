import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const code=fs.readFileSync(new URL("../dist/stromkosten-manager.js",import.meta.url),"utf8");
const registry=new Map();
const context=vm.createContext({HTMLElement:class{},navigator:{language:"de"},window:{},customElements:{get:k=>registry.get(k),define:(k,v)=>registry.set(k,v)}});
const hook="  class DailyEnergyFlow extends EnergyFlowCard";
assert.ok(code.includes(hook));
vm.runInContext(code.replace(hook,"  globalThis.testEnergy = {rangeFor,reading,inventory,model,normalize};\n"+hook),context);
const {rangeFor,reading,inventory,model,normalize}=context.testEnergy;
const r=rangeFor(new Date("2026-12-09T12:00:00Z"),"Europe/Berlin","day");
const stats=values=>Object.fromEntries(Object.entries(values).map(([id,change])=>[id,[{start:"2026-12-08T23:00:00Z",change}]]));
const grid={type:"grid",flow_from:[{stat_energy_from:"g",stat_cost:"c"}],flow_to:[]};
const d=(stat_consumption,included_in_stat)=>({stat_consumption,included_in_stat});
const run=(sources,devices,values,costs={c:3},limit=8)=>model(inventory({energy_sources:sources,device_consumption:devices}),stats(values),stats(costs),r,limit);
const total=nodes=>nodes.reduce((s,n)=>s+n.value,0);
const conserved=m=>assert.ok(Math.abs(total(m.left)-total(m.right))<1e-8);
test("three independent cards register and retain the original card",()=>{
  assert.equal(registry.get("stromkosten-sankey-daily").period,"day");
  assert.equal(registry.get("stromkosten-sankey-monthly").period,"month");
  assert.ok(registry.has("stromkosten-manager"));
  assert.equal(context.window.customCards.length,3);
  assert.notEqual(registry.get("stromkosten-sankey-daily"),registry.get("stromkosten-sankey-monthly"));
});
test("grid-only consumption, residual, recorded costs",()=>{
  const m=run([grid],[d("a"),d("b")],{g:10,a:3,b:2});
  assert.equal(m.home,10);assert.equal(m.gridCost,3);assert.equal(m.allocatable,true);
  assert.equal(m.right.find(n=>n.key==="untracked").value,5);conserved(m);
});
test("PV, battery and export produce a conserved energy balance",()=>{
  const m=run([{type:"grid",stat_energy_from:"g",stat_energy_to:"e",stat_cost:"c"},{type:"solar",stat_energy_from:"s"},{type:"battery",stat_energy_from:"bd",stat_energy_to:"bc"}],[d("a")],{g:5,e:2,s:7,bd:3,bc:4,a:5});
  assert.equal(m.home,9);assert.equal(m.allocatable,false);conserved(m);
});
test("directional battery statistics",()=>{
  const m=run([grid,{type:"battery",stat_energy_from_grid:"bc",stat_energy_to_home:"bd"}],[],{g:8,bc:2,bd:1});
  assert.equal(m.home,7);conserved(m);
});
test("parent meter prevents child double counting",()=>{
  const m=run([grid],[d("parent"),d("child","parent")],{g:10,parent:6,child:4});
  assert.equal(m.right.filter(n=>n.id).length,1);assert.equal(m.right.find(n=>n.key==="untracked").value,4);assert.ok(m.warnings.includes("nested"));conserved(m);
});
test("remaining devices grouped without losing energy",()=>{
  const m=run([grid],[d("a"),d("b"),d("c")],{g:10,a:4,b:3,c:2},{c:3},1);
  assert.equal(m.right.find(n=>n.key==="other").value,5);conserved(m);
});
test("missing device is not treated as zero",()=>{
  const m=run([grid],[d("a"),d("b")],{g:10,a:3});
  assert.ok(m.warnings.includes("partial"));assert.equal(m.right.find(n=>n.key==="unknown").value,7);conserved(m);
});
test("incomplete sources and invalid negative consumption are not fabricated",()=>{
  assert.equal(run([grid,{type:"solar",stat_energy_from:"s"}],[],{g:5}).error,"missing");
  assert.equal(run([grid],[],{}).error,"empty");
  assert.equal(run([grid],[],{g:-1}).error,"missing");
});
test("overlapping meters are not silently scaled",()=>{
  const m=run([grid],[d("a")],{g:5,a:8});
  assert.ok(m.warnings.includes("over"));assert.equal(m.right[0].value,5);assert.equal(m.allocatable,false);conserved(m);
});
test("explicit home meter and reconciliation",()=>{
  const home={type:"home",stat_energy_to:"h"};
  const a=run([grid,home],[d("a")],{g:8,h:10,a:4});
  assert.equal(a.home,10);assert.equal(a.left.find(n=>n.key==="supply").value,2);assert.ok(a.warnings.includes("difference"));conserved(a);
  const b=run([grid,home],[],{g:12,h:10});assert.equal(b.right.find(n=>n.key==="balance").value,2);conserved(b);
  const c=run([home],[],{h:10});assert.equal(c.left[0].value,10);conserved(c);
});
test("missing costs remain unavailable; negative tariff costs are valid",()=>{
  assert.equal(run([grid],[],{g:5},{}).gridCost,null);
  assert.equal(run([grid],[],{g:5},{c:-1}).gridCost,-1);
});
test("zero consumption is valid",()=>{
  const m=run([grid],[],{g:0},{c:0});assert.equal(m.home,0);assert.equal(m.total,0);conserved(m);
});
test("HA time zone, midnight, month transition and DST",()=>{
  assert.equal(rangeFor(new Date("2026-12-31T23:15:00Z"),"Europe/Berlin","day").key,"2027-01-01");
  const month=rangeFor(new Date("2026-12-31T23:15:00Z"),"Europe/Berlin","month");
  assert.equal(month.key,"2027-01");
  assert.equal(reading({g:[{start:"2026-12-31T23:00:00Z",change:4}]}, "g",month),4);
  const dst=rangeFor(new Date("2026-03-29T22:30:00Z"),"Europe/Berlin","day");
  assert.equal(dst.key,"2026-03-30");
  assert.equal(reading({g:[{start:"2026-03-29T22:00:00Z",change:4}]}, "g",dst),4);
});
test("statistics must match the period and be present",()=>{
  assert.equal(reading({g:[{start:"2026-12-07T23:00:00Z",change:99}]}, "g",r),null);
  assert.equal(reading(stats({g:null}),"g",r),null);
  assert.equal(reading(stats({g:0}),"g",r),0);
});
test("configuration is bounded",()=>{
  assert.equal(normalize({max_devices:100,mode:"unknown"}).max_devices,24);
  assert.equal(normalize({max_devices:-5}).max_devices,1);
});
