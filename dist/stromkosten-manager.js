/* Stromkosten Manager – eigenständige Dashboard-Karte, v0.2.2 */
const money = x => new Intl.NumberFormat("de-DE",{style:"currency",currency:"EUR"}).format(x);
const number = x => new Intl.NumberFormat("de-DE",{maximumFractionDigits:2}).format(x);
const defaults = {abschlag:120,grundpreis:12.5};
function balance(cost, base, payment){return {total:cost+base,left:payment-cost-base};}
class StromkostenManager extends HTMLElement {
  constructor(){super();this.attachShadow({mode:"open"});}
  setConfig(config){this.config={...defaults,...config};this.loaded=0;this.refresh();}
  set hass(hass){this._hass=hass;if(!this.loaded || Date.now()-this.loaded>300000)this.refresh();}
  connectedCallback(){this.refresh();}
  getCardSize(){return 5;}
  static getStubConfig(){return defaults;}
  static getConfigElement(){return document.createElement("stromkosten-manager-editor");}
  async refresh(){
    if(!this._hass||!this.config||this.busy)return;
    this.busy=true;this.loaded=Date.now();
    const h=this._hass,c=this.config;
    try{
      const [prefs,info]=await Promise.all([h.callWS({type:"energy/get_prefs"}),h.callWS({type:"energy/info"})]);
      const ids=new Set();
      for(const source of prefs.energy_sources||[]){
        if(source.type!=="grid")continue;
        for(const flow of source.flow_from||[source]){
          const id=flow.stat_cost||info.cost_sensors?.[flow.stat_energy_from];
          if(id)ids.add(id);
        }
      }
      if(c.kostensensor){ids.clear();ids.add(c.kostensensor);}
      if(!ids.size)throw Error("Bitte zuerst im Energie-Dashboard den Strompreis für den Netzbezug hinterlegen.");
      const tz=h.config.time_zone;
      const parts=new Intl.DateTimeFormat("en-CA",{timeZone:tz,year:"numeric",month:"2-digit"}).formatToParts(new Date());
      const y=Number(parts.find(p=>p.type==="year").value),m=Number(parts.find(p=>p.type==="month").value);
      const start=new Date(Date.UTC(y,m-12,1)-2*86400000).toISOString();
      const stats=await h.callWS({type:"recorder/statistics_during_period",start_time:start,statistic_ids:[...ids],period:"month",types:["change"]});
      const totals=new Map(), counts=new Map();
      for(const id of ids){
        const seen=new Set();
        for(const row of stats[id]||[]){
          if(row.change==null||!Number.isFinite(Number(row.change)))continue;
          const date=new Date((typeof row.start==="number"?row.start:Date.parse(row.start))+12*3600000);
          const key=new Intl.DateTimeFormat("sv-SE",{timeZone:tz,year:"numeric",month:"2-digit"}).format(date);
          totals.set(key,(totals.get(key)||0)+Number(row.change));
          seen.add(key);
        }
        for(const key of seen)counts.set(key,(counts.get(key)||0)+1);
      }
      const current=y+"-"+String(m).padStart(2,"0");
      if(counts.get(current)!==ids.size)throw Error("Für den aktuellen Monat fehlen noch Kostenstatistiken. Prüfe das Energie-Dashboard.");
      this.rows=[...totals].filter(([key])=>counts.get(key)===ids.size&&key<=current).sort((a,b)=>b[0].localeCompare(a[0])).slice(0,12);
      this.cost=totals.get(current);this.currentMonth=new Intl.DateTimeFormat("de-DE",{month:"long",year:"numeric",timeZone:"UTC"}).format(new Date(Date.UTC(y,m-1,1)));this.error=null;
    }catch(e){this.error=e.message||String(e);}
    finally{this.busy=false;this.render();}
  }
  render(){
    const c=this.config||defaults,base=Number(c.grundpreis),payment=Number(c.abschlag);
    const valid=Number.isFinite(base)&&base>=0&&Number.isFinite(payment)&&payment>=0;
    const wasOpen=this.shadowRoot.querySelector(".history")?.open||false;
    const detailsOpen=this.shadowRoot.querySelector(".cost-details")?.open||false;
    this.shadowRoot.innerHTML=`
      <style>
        :host{display:block;color:var(--primary-text-color)}
        ha-card{padding:18px;border-radius:var(--ha-card-border-radius,16px);overflow:hidden}
        h2{display:flex;align-items:center;gap:12px;font-size:19px;line-height:1.3;margin:0 0 20px;font-weight:650}
        .tile{display:inline-flex;flex:none;align-items:center;justify-content:center;width:34px;height:34px;border-radius:10px;background:var(--secondary-background-color);color:var(--secondary-text-color)}
        .bolt{color:#f59e42;background:rgba(245,158,66,.14)}
        ha-icon{--mdc-icon-size:20px}
        .hero{text-align:center;padding:6px 0 4px}.month{color:var(--secondary-text-color);font-size:13px;margin-bottom:12px}.hero-label{color:var(--secondary-text-color);font-size:14px;margin-bottom:5px}.amount{font-size:clamp(28px,8vw,42px);line-height:1.2;font-weight:750;font-variant-numeric:tabular-nums;color:var(--primary-text-color);letter-spacing:-.8px;overflow-wrap:anywhere}
        .status{display:inline-flex;align-items:center;gap:7px;color:var(--budget-color);font-size:13px;font-weight:600;margin:8px 0 16px}
        .status ha-icon{--mdc-icon-size:18px}
        .track{height:10px;border-radius:20px;background:var(--divider-color,rgba(128,128,128,.22));overflow:hidden}
        .fill{height:100%;border-radius:20px;background:var(--budget-color);transition:width .25s ease}
        .budget-caption{display:flex;justify-content:space-between;gap:8px;margin:6px 0 16px;font-size:12px;color:var(--secondary-text-color)}
        .line{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid var(--divider-color);font-size:14px}
        .line-label{display:flex;align-items:center;gap:10px;min-width:0}
        strong{white-space:nowrap;font-variant-numeric:tabular-nums}
        .total{background:var(--secondary-background-color);border:0;border-radius:12px;padding:10px;margin-top:8px;font-weight:650}
        details{margin-top:16px;border:1px solid var(--divider-color);border-radius:12px;padding:0 12px}
        summary{cursor:pointer;list-style:none;display:flex;align-items:center;gap:8px;padding:13px 0;font-weight:600}
        summary::-webkit-details-marker{display:none}
        .chevron{transition:transform .2s}details[open] .chevron{transform:rotate(90deg)}
        summary .chart-icon{margin-left:auto;color:var(--secondary-text-color)}
        details .line:last-child{border:0}
        button{display:inline-flex;align-items:center;gap:8px;background:transparent;color:var(--primary-color);border:1px solid var(--divider-color);border-radius:10px;padding:9px 13px;margin-top:16px;cursor:pointer;font:inherit;font-weight:500}
        button:hover{background:var(--secondary-background-color)}button:focus-visible,summary:focus-visible{outline:2px solid var(--primary-color);outline-offset:3px}
        @media(prefers-reduced-motion:reduce){.fill,.chevron{transition:none}}
      </style><ha-card><h2><span class="tile bolt"><ha-icon icon="mdi:lightning-bolt"></ha-icon></span>Stromkosten Manager</h2><section></section></ha-card>`;
    const section=this.shadowRoot.querySelector("section");
    const add=(tag,txt,cls,parent=section)=>{const el=document.createElement(tag);el.textContent=txt;if(cls)el.className=cls;parent.append(el);return el;};
    const icon=(name,parent,cls)=>{const el=document.createElement("ha-icon");el.setAttribute("icon","mdi:"+name);el.setAttribute("aria-hidden","true");if(cls)el.className=cls;parent.append(el);return el;};
    if(this.error||!valid||this.cost===undefined){add("p",!valid?"Bitte gültige Tarifwerte eingeben.":this.error||"Kosten werden geladen …");}
    else{
      const b=balance(this.cost,base,payment);
      const left=Math.round(b.left*100)/100;
      const ratio=payment>0?b.total/payment:(b.total>0?Infinity:0);
      const exceeded=left<0, warning=!exceeded&&payment>0&&ratio>=.8;
      section.style.setProperty("--budget-color",exceeded?"var(--error-color, #e54848)":warning?"var(--warning-color, #e99a24)":"var(--success-color, #2eae65)");
      const hero=add("div","","hero");
      add("div",this.currentMonth||"Aktueller Monat","month",hero);
      add("div","Monatliche Gesamtkosten","hero-label",hero);
      add("div",money(b.total),"amount",hero);
      const status=add("div","","status",hero);icon(exceeded?"alert-circle-outline":warning?"alert-outline":"check-circle-outline",status);
      add("span",exceeded?money(Math.abs(left))+" über dem Abschlag":left===0?"Abschlag ausgeschöpft":money(left)+" vom Abschlag übrig","",status);
      const track=add("div","","track");
      track.setAttribute("role","progressbar");track.setAttribute("aria-label","Ausgeschöpfter Abschlag");track.setAttribute("aria-valuemin","0");track.setAttribute("aria-valuemax","100");
      const pct=Math.max(0,Math.min(100,ratio*100));track.setAttribute("aria-valuenow",String(Math.round(pct)));
      add("div","","fill",track).style.width=pct+"%";
      const cap=add("div","","budget-caption");
      add("span","Abschlag: "+money(payment),"",cap);
      const percent=add("span",Number.isFinite(ratio)?number(ratio*100)+" %":"Kein Abschlag","",cap);percent.style.color="var(--budget-color)";
      const line=(label,value,parent=section,ico="",total=false)=>{
        const el=add("div","",total?"line total":"line",parent);
        const lab=add("span","","line-label",el);
        if(ico)icon(ico,add("span","","tile",lab));
        add("span",label,"",lab);add("strong",value,"",el);
      };
      const costs=add("details","","cost-details");costs.open=detailsOpen;
      const cs=add("summary","","",costs);icon("chevron-right",cs,"chevron");add("span","Kostendetails","",cs);icon("receipt-text-outline",cs,"chart-icon");
      line("Monatlicher Abschlag",money(payment),costs,"calendar-month-outline");
      line("Verbrauchskosten",money(this.cost),costs,"lightning-bolt-outline");
      line("Grundpreis",money(base),costs,"layers-outline");
      const d=add("details","","history");d.open=wasOpen;
      const summary=add("summary","", "",d);icon("chevron-right",summary,"chevron");add("span","Monatsübersicht","",summary);icon("chart-bar",summary,"chart-icon");
      for(const [key,cost] of this.rows){const [year,month]=key.split("-");line(new Intl.DateTimeFormat("de-DE",{month:"long",year:"numeric",timeZone:"UTC"}).format(new Date(Date.UTC(Number(year),Number(month)-1,1))),money(cost+base),d);}
    }
    const button=add("button","");button.type="button";icon("refresh",button);add("span","Aktualisieren","",button);button.onclick=()=>this.refresh();
  }
}
class StromkostenManagerEditor extends HTMLElement {
  setConfig(config){this.config={...defaults,...config};this.render();}
  set hass(hass){this._hass=hass;}
  render(){
    this.replaceChildren();
    for(const [key,label] of [["abschlag","Monatlicher Abschlag (€)"],["grundpreis","Monatlicher Grundpreis (€)"]]){
      const wrapper=document.createElement("label");wrapper.style.cssText="display:block;margin:12px 0";
      wrapper.textContent=label;const input=document.createElement("input");input.type="number";input.min="0";input.step=".01";input.value=this.config[key];input.style.cssText="display:block;width:95%;padding:10px;margin-top:5px;color:var(--primary-text-color);background:var(--card-background-color);border:1px solid var(--divider-color);border-radius:6px";
      input.addEventListener("change",()=>{if(input.value===""||!input.checkValidity())return;this.config={...this.config,[key]:Number(input.value)};this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:this.config},bubbles:true,composed:true}));});
      wrapper.append(input);this.append(wrapper);
    }
    const p=document.createElement("p");p.textContent="Der Strompreis wird automatisch aus deinem Energie-Dashboard übernommen. Dort muss der Netzbezug mit Kosten eingerichtet sein.";this.append(p);
  }
}
if(!customElements.get("stromkosten-manager"))customElements.define("stromkosten-manager",StromkostenManager);
if(!customElements.get("stromkosten-manager-editor"))customElements.define("stromkosten-manager-editor",StromkostenManagerEditor);
window.customCards=window.customCards||[];
window.customCards.push({type:"stromkosten-manager",name:"Stromkosten Manager",description:"Monatliche Stromkosten und verbleibender Abschlag",preview:false});
