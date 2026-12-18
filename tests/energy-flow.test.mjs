import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const code=fs.readFileSync(new URL("../dist/stromkosten-manager.js",import.meta.url),"utf8");
const registry=new Map();
const context=vm.createContext({HTMLElement:class{},navigator:{language:"de"},window:{},customElements:{get:k=>registry.get(k),define:(k,v)=>registry.set(k,v)}});
const hook="  class DailyEnergyFlow extends EnergyFlowCard";
assert.ok(code.includes(hook));
vm.runInContext(code.replace(hook,"  globalThis.testEnergy = {rangeFor,reading,inventory,model,normalize,forecastFromDays,billingPeriod,billingForecastFromDays,validBillingDate,billingText,billingLabel,monthlyFee,comparableKeys,aggregateBuckets,trendModel,load,translations,forecastText,labels,t,forecastLabel,tr,languageKey};\n"+hook),context);
const {rangeFor,reading,inventory,model,normalize,forecastFromDays,billingPeriod,billingForecastFromDays,validBillingDate,billingText,billingLabel,monthlyFee,comparableKeys,aggregateBuckets,trendModel,load,translations,forecastText,labels,t,forecastLabel,tr,languageKey}=context.testEnergy;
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


const rows=(values)=>Object.entries(values).map(([start,change])=>({start,change}));
const febDays={c:rows({"2028-02-01T00:00:00Z":2,"2028-02-02T00:00:00Z":3,"2028-02-03T00:00:00Z":4,"2028-02-04T00:00:00Z":999})};
test("forecast uses completed days only, leap February and full monthly fee",()=>{
  const f=forecastFromDays(febDays,["c"],[],"UTC","2028-02-04",new Map([["2028-01",50]]),d=>monthlyFee(1,"day",d),150,true);
  assert.equal(f.monthly,116);
  assert.equal(f.monthlyLeft,34);
  assert.equal(f.yearly,1421);
  assert.equal(f.yearlyLeft,379);
  assert.equal(f.days,3);
});
test("forecast hides annual total without prior months and rejects incomplete days",()=>{
  const f=forecastFromDays(febDays,["c"],[],"UTC","2028-02-04",new Map(),()=>10,100,true);
  assert.equal(f.yearly,null);
  assert.equal(f.yearlyLeft,null);
  assert.equal(forecastFromDays(febDays,["c"],[],"UTC","2028-02-05",new Map(),()=>10,100,false),null);
  assert.equal(forecastFromDays(febDays,["c"],[],"UTC","2028-02-03",new Map(),()=>10,100,true),null);
  const missing={c:febDays.c.filter(r=>!r.start.includes("02-02"))};
  assert.equal(forecastFromDays(missing,["c"],[],"UTC","2028-02-04",new Map(),()=>10,100,true),null);
});
test("forecast deducts recorded export compensation once and permits negative net costs",()=>{
  const f=forecastFromDays({c:febDays.c,e:rows({"2028-02-01T00:00:00Z":5,"2028-02-02T00:00:00Z":5,"2028-02-03T00:00:00Z":5})},["c"],["e"],"UTC","2028-02-04",new Map(),()=>10,100,true);
  assert.equal(f.monthly,-48);
});
test("matching local hours excludes current partial hour; month caps shorter comparison",()=>{
  const k=comparableKeys(new Date("2026-12-09T02:25:00Z"),"Europe/Berlin","day");
  assert.equal(k.a.join(","),"2026-12-09T00,2026-12-09T01,2026-12-09T02");
  assert.equal(k.b.join(","),"2026-12-08T00,2026-12-08T01,2026-12-08T02");
  const m=comparableKeys(new Date("2028-03-31T12:00:00Z"),"Europe/Berlin","month");
  assert.equal(m.a.length,29);assert.equal(m.b.at(-1),"2028-02-29");
  assert.equal(comparableKeys(new Date("2027-01-01T00:00:00Z"),"UTC","month").a.length,0);
});
test("ambiguous DST hour and missing bucket are not silently treated as zero",()=>{
  const a=aggregateBuckets({g:rows({"2026-10-25T00:00:00Z":1,"2026-10-25T01:00:00Z":2})},["g"],["2026-10-25T02"],"Europe/Berlin","hour");
  assert.equal(a.g,undefined);
  assert.equal(aggregateBuckets({g:rows({"2026-12-09T00:00:00Z":0})},["g"],["2026-12-09T00"],"UTC","hour").g,0);
  assert.equal(aggregateBuckets({g:rows({"2026-12-09T00:00:00Z":0})},["g"],["2026-12-09T00","2026-12-09T01"],"UTC","hour").g,undefined);
});
test("trend compares like periods and identifies measured increases, not fabricated costs",()=>{
  const inv=inventory({energy_sources:[grid],device_consumption:[d("a"),d("b")]});
  const k=comparableKeys(new Date("2026-12-09T02:30:00Z"),"UTC","day");
  const range=rangeFor(new Date("2026-12-09T02:30:00Z"),"UTC","day");
  const vals=(old,newer)=>rows({"2026-12-08T00:00:00Z":old,"2026-12-08T01:00:00Z":old,"2026-12-09T00:00:00Z":newer,"2026-12-09T01:00:00Z":newer});
  const energy={g:vals(5,6),a:vals(1,2),b:vals(1,1)};
  const result=trendModel(inv,energy,{c:vals(1,1.5)},k,range);
  assert.equal(result.delta,2);assert.equal(result.costDelta,1);
  assert.equal(result.increase[0],"a");assert.equal(result.changes.get("a").delta,2);
  assert.equal(trendModel(inv,energy,{},k,range).costDelta,null);
  assert.equal(trendModel(inv,{...energy,g:[]},{},k,range),null);
});
test("coverage is not overstated and export costs are not allocated to household",()=>{
  const a=run([grid],[d("a"),d("b")],{g:10,a:3,b:2});
  assert.equal(a.coverage,.5);
  assert.equal(run([grid],[d("a")],{g:5,a:8}).coverage,null);
  const b=run([{type:"grid",stat_energy_from:"g",stat_energy_to:"e",stat_cost:"c"},{type:"solar",stat_energy_from:"s"}],[d("a")],{g:5,s:5,e:2,a:3});
  assert.equal(b.allocatable,false);
  assert.equal(normalize({mode:"percent",show_trend:false}).mode,"percent");
  assert.equal(normalize({mode:"percent",show_trend:false}).show_trend,false);
});
test("manual refresh bypasses cache; disabled trends do not request comparison buckets",async()=>{
  let calls=0;
  const h={connection:{},callWS:async req=>{
    calls++;
    if(req.type==="energy/get_prefs")return {energy_sources:[grid],device_consumption:[]};
    if(req.type==="energy/info")return {};
    return req.statistic_ids.includes("g")?stats({g:10}):stats({c:3});
  }};
  await load(h,r,false,false);assert.equal(calls,4);
  await load(h,r,false,false);assert.equal(calls,4);
  await load(h,r,true,false);assert.equal(calls,8);
});


const euLocales="bg hr cs da nl en et fi fr de el hu ga it lv lt mt pl pt ro sk sl es sv".split(" ");
const europeanLocales="en de fr es it pt nl pl cs sk da sv nb fi el ro hu bg hr sl et lv lt uk ru tr is ga mt ca sr sq mk no be lb bs nn cy eu gl sr-latn".split(" ");
test("all 24 official EU languages and all 42 locale codes cover every UI key",()=>{
  assert.equal(euLocales.length,24);
  assert.equal(europeanLocales.length,42);
  for(const lang of [...new Set([...euLocales,...europeanLocales])]){
    for(const dict of [translations,forecastText,billingText,labels]){
      assert.ok(dict[lang],lang+" missing");
      for(const key of Object.keys(dict.en)){
        assert.ok(Object.prototype.hasOwnProperty.call(dict[lang],key),lang+" missing "+key);
        assert.equal(typeof dict[lang][key],"string");
        assert.ok(dict[lang][key].trim().length>0,lang+" empty "+key);
      }
    }
  }
});
test("all translated budget amount placeholders are preserved and substituted",()=>{
  for(const lang of europeanLocales){
    for(const [key,value] of Object.entries(translations.en)){
      if(!value.includes("{amount}"))continue;
      assert.ok(translations[lang][key].includes("{amount}"),lang+" "+key);
      assert.ok(t({locale:{language:lang}},key,"123 EUR").includes("123 EUR"));
      assert.ok(!t({locale:{language:lang}},key,"123 EUR").includes("{amount}"));
    }
  }
});
test("localized forecasts and energy cards use Home Assistant language and regional tags",()=>{
  for(const [lang,code] of [["fr-FR","fr"],["de-CH","de"],["pt_BR","pt"],["nb-NO","nb"],["nn-NO","nn"],["sr-Latn-RS","sr-latn"],["sr-Cyrl-RS","sr"],["be-BY","be"],["cy-GB","cy"]]){
    const h={locale:{language:lang}};
    assert.equal(languageKey(h),code);
    assert.equal(forecastLabel(h,"title"),forecastText[code].title);
    assert.equal(tr(h,"daily"),labels[code].daily);
    assert.equal(t(h,"total"),translations[code].total);
  }
  assert.equal(tr({language:"sr-Latn"},"daily"),"Tok energije – Danas");
  assert.equal(tr({language:"sr"},"daily"),"Ток енергије – Данас");
  assert.equal(forecastLabel({language:"ja"},"title"),forecastText.en.title);
  assert.equal(tr({language:"ja"},"daily"),labels.en.daily);
});

test("billing dates validate strictly and recur annually, including February 29",()=>{
  assert.equal(validBillingDate("2026-02-29"),false);
  assert.equal(validBillingDate("2026-2-01"),false);
  assert.equal(validBillingDate("2024-02-29"),true);
  assert.equal(billingPeriod("2027-07-14","2027-07-13"),null);
  const a=billingPeriod("2025-07-14","2026-07-13");
  assert.equal(a.start,"2025-07-14");assert.equal(a.end,"2026-07-14");
  const b=billingPeriod("2025-07-14","2026-07-14");
  assert.equal(b.start,"2026-07-14");assert.equal(b.end,"2027-07-14");
  const leap=billingPeriod("2024-02-29","2027-02-28");
  assert.equal(leap.start,"2027-02-28");assert.equal(leap.end,"2028-02-29");
  const after=billingPeriod("2024-02-29","2028-02-29");
  assert.equal(after.start,"2028-02-29");assert.equal(after.end,"2029-02-28");
});
const period=billingPeriod("2026-07-14","2026-07-17");
const billDays={c:[14,15,16].map(day=>({start:2026+"-07-"+day+"T00:00:00Z",change:2}))};
const near=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-8,actual+" != "+expected);
test("billing forecast projects complete days, prorates fixed fees and compares 12 payments",()=>{
  const f=billingForecastFromDays(billDays,["c"],[],"UTC","2026-07-17",period,12.5,"month",120,true);
  assert.equal(f.elapsed,3);assert.equal(f.totalDays,365);
  near(f.total,880);near(f.settlement,560);near(f.recommended,880/12);
  const extra=billingForecastFromDays(billDays,["c"],[],"UTC","2026-07-17",period,.5,"day",30,true);
  near(extra.total,912.5);near(extra.settlement,-552.5);
  const yearly=billingForecastFromDays(billDays,["c"],[],"UTC","2026-07-17",period,150,"year",120,true);
  near(yearly.total,880);
});
test("billing forecast refuses missing, duplicate, invalid and incomplete compensation data",()=>{
  const run=(data=billDays,ids=["c"],exports=[],today="2026-07-17",complete=true)=>billingForecastFromDays(data,ids,exports,"UTC",today,period,12.5,"month",120,complete);
  assert.equal(run(billDays,["c"],[],"2026-07-16"),null);
  assert.equal(run({c:billDays.c.slice(1)}),null);
  assert.equal(run({c:[...billDays.c,billDays.c[0]]}),null);
  assert.equal(run({c:billDays.c.map((r,i)=>i===1?{...r,change:null}:r)}),null);
  assert.equal(run(billDays,["c","d"]),null);
  assert.equal(run(billDays,["c"],["e"]),null);
  assert.equal(run(billDays,["c"],[],"2026-07-17",false),null);
  assert.equal(run(billDays,["c"],[],"2027-07-14"),null);
  assert.equal(run({...billDays,c:[...billDays.c,{start:"2026-07-17T00:00:00Z",change:10000}]}).total,run().total);
});
test("billing forecast handles local days, leap years, export compensation and negative net costs",()=>{
  const dates=["2028-02-28T23:00:00Z","2028-02-29T23:00:00Z","2028-03-01T23:00:00Z"];
  const data={c:dates.map(start=>({start,change:1})),e:dates.map(start=>({start,change:4}))};
  const leap=billingPeriod("2028-02-29","2028-03-03");
  const f=billingForecastFromDays(data,["c"],["e"],"Europe/Berlin","2028-03-03",leap,0,"day",0,true);
  assert.equal(f.totalDays,365);near(f.total,-1095);near(f.settlement,1095);assert.equal(f.recommended,0);
  const mid=billingPeriod("2027-07-14","2027-07-17");
  const lf=billingForecastFromDays({c:billDays.c.map(r=>({...r,start:r.start.replace("2026","2027")}))},["c"],[],"UTC","2027-07-17",mid,1,"day",100,true);
  assert.equal(lf.totalDays,366);near(lf.total,1098);
});
test("new billing labels follow the card language and its aliases",()=>{
  assert.equal(billingLabel({locale:{language:"de-DE"}},"refund"),"Voraussichtliche Rückerstattung");
  assert.equal(billingLabel({locale:{language:"no-NO"}},"period"),billingText.nb.period);
  assert.equal(billingLabel({locale:{language:"sr-Latn-RS"}},"period"),billingText["sr-latn"].period);
  assert.equal(billingLabel({locale:{language:"ja"}},"period"),billingText.en.period);
});
