import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const code=fs.readFileSync(new URL("../dist/stromkosten-manager.js",import.meta.url),"utf8");
class Element {
  constructor(tag=""){this.tag=tag;this.children=[];this.attrs={};this.style={setProperty:(k,v)=>this.style[k]=v};this.textContent="";this.className="";this.open=false;this.events={};}
  attachShadow(){this.shadowRoot=new Element("shadow");return this.shadowRoot;}
  set innerHTML(html){this.markup=html;this.children=[new Element("section")];}
  append(...children){this.children.push(...children);}
  replaceChildren(){this.children=[];}
  setAttribute(k,v){this.attrs[k]=v;}
  addEventListener(k,v){this.events[k]=v;}
  dispatchEvent(e){this.lastEvent=e;}
  querySelector(selector){
    for(const c of this.children){
      if(typeof c!=="object")continue;
      if(selector.startsWith(".")?c.className===selector.slice(1):c.tag===selector)return c;
      const child=c.querySelector?.(selector);if(child)return child;
    }
    return null;
  }
  flatten(){return [this.textContent,...this.children.flatMap(c=>typeof c==="object"?c.flatten?.()||[]:[c])].filter(Boolean).join(" ");}
}
const registry=new Map();
class MockDate extends Date{
  constructor(...a){super(...(a.length?a:["2026-07-17T12:00:00Z"]));}
  static now(){return Date.parse("2026-07-17T12:00:00Z");}
}
class MockEvent{constructor(type,options){this.type=type;Object.assign(this,options);}}
const ctx=vm.createContext({HTMLElement:Element,document:{createElement:t=>new Element(t),createTextNode:t=>t},CustomEvent:MockEvent,Date:MockDate,navigator:{language:"de"},window:{},customElements:{get:k=>registry.get(k),define:(k,v)=>registry.set(k,v)}});
vm.runInContext(code,ctx);
const Card=registry.get("stromkosten-manager"),Editor=registry.get("stromkosten-manager-editor");
const costs="sensor.test_cost",energy="sensor.test_grid";
const days=Array.from({length:17},(_,i)=>({start:new Date(Date.UTC(2026,6,i+1)).toISOString(),change:2}));
const month=[{start:"2026-07-01T00:00:00Z",change:34}];
function hass(calls,{missing=false}={}){
  return {locale:{language:"de-DE"},config:{currency:"EUR",time_zone:"UTC"},callWS:async req=>{
    calls.push(req);
    if(req.type==="energy/get_prefs")return {energy_sources:[{type:"grid",flow_from:[{stat_energy_from:energy,stat_cost:costs}],flow_to:[]}]};
    if(req.type==="energy/info")return {cost_sensors:{}};
    if(req.type==="recorder/statistics_during_period"){
      const rows=req.period==="month"?month:missing&&req.start_time.startsWith("2026-07-12")?days.filter(row=>!row.start.includes("07-15")):days;
      return Object.fromEntries(req.statistic_ids.map(id=>[id,rows]));
    }
    throw Error(req.type);
  }};
}
async function render(config={},options={}){
  const calls=[],card=new Card();
  card.setConfig(config);card._hass=hass(calls,options);
  await card.refresh();
  return {card,calls,section:card.shadowRoot.querySelector("section")};
}

test("unconfigured billing adds no dashboard rows or extra statistics requests",async()=>{
  const {card,calls,section}=await render();
  assert.ok(!section.flatten().includes("Abrechnungszeitraum"));
  assert.equal(card.billingForecast,null);
  assert.equal(calls.filter(r=>r.type==="recorder/statistics_during_period"&&r.period==="day"&&r.statistic_ids.includes(costs)).length,2);
  assert.ok(card.shadowRoot.markup.includes('Stromkosten Manager'));
});

test("configured billing appends only inside the existing forecast section and preserves its open state",async()=>{
  const {card,calls,section}=await render({billing_start:"2026-07-14"});
  const forecast=section.querySelector(".forecast-details");
  assert.ok(forecast.flatten().includes("Abrechnungszeitraum"));
  assert.match(forecast.flatten(),/14\. Juli 2026.*13\. Juli 2027/);
  assert.ok(forecast.flatten().includes("Voraussichtliche Rückerstattung"));
  assert.ok(forecast.flatten().includes("Empfohlener monatlicher Abschlag"));
  assert.ok(!section.querySelector(".cost-details").flatten().includes("Abrechnungszeitraum"));
  assert.ok(!section.querySelector(".history").flatten().includes("Abrechnungszeitraum"));
  assert.equal(calls.filter(r=>r.type==="recorder/statistics_during_period"&&r.period==="day"&&r.statistic_ids.includes(costs)).length,3);
  assert.equal(forecast.open,false);forecast.open=true;card.render();
  assert.equal(card.shadowRoot.querySelector(".forecast-details").open,true);
});

test("budget mode does not imply actual instalments; disabled forecast makes no billing request",async()=>{
  const b=await render({billing_start:"2026-07-14",budget_typ:"budget"});
  const fc=b.section.querySelector(".forecast-details").flatten();
  assert.ok(fc.includes("Voraussichtliche Abrechnungskosten"));
  assert.ok(!fc.includes("Voraussichtliche Rückerstattung"));
  assert.ok(!fc.includes("Voraussichtliche Nachzahlung"));
  assert.ok(!fc.includes("Empfohlener monatlicher Abschlag"));
  const off=await render({billing_start:"2026-07-14",show_forecast:false});
  assert.equal(off.section.querySelector(".forecast-details"),null);
  assert.equal(off.calls.filter(r=>r.type==="recorder/statistics_during_period"&&r.period==="day"&&r.statistic_ids.includes(costs)).length,1);
});

test("incomplete billing period is visible as unavailable without hiding the original forecast",async()=>{
  const {card,section}=await render({billing_start:"2026-07-14"},{missing:true});
  assert.equal(card.billingForecast,null);
  const fc=section.querySelector(".forecast-details").flatten();
  assert.ok(fc.includes("Keine Abrechnungsprognose"));
  assert.ok(fc.includes("Voraussichtliche Monatskosten"));
});

test("visual editor saves and clears the optional start date",()=>{
  const editor=new Editor();editor._hass=hass([]);editor.setConfig({});
  const findDate=el=>{
    if(el.tag==="input"&&el.type==="date")return el;
    for(const c of el.children||[]){if(typeof c==="object"){const r=findDate(c);if(r)return r;}}
    return null;
  };
  let input=findDate(editor);assert.equal(input.value,"");
  input.value="2026-07-14";input.events.change();
  assert.equal(editor.lastEvent.detail.config.billing_start,"2026-07-14");
  input=findDate(editor);assert.equal(input.value,"2026-07-14");
  input.value="";input.events.change();
  assert.equal(editor.lastEvent.detail.config.billing_start,"");
});
