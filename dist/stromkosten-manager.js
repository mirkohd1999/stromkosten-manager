/* Stromkosten Manager – eigenständige Dashboard-Karte, v0.2.0 */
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
      this.cost=totals.get(current);this.error=null;
    }catch(e){this.error=e.message||String(e);}
    finally{this.busy=false;this.render();}
  }
  render(){
    const c=this.config||defaults,base=Number(c.grundpreis),payment=Number(c.abschlag);
    const valid=Number.isFinite(base)&&base>=0&&Number.isFinite(payment)&&payment>=0;
    this.shadowRoot.innerHTML='<style>:host{display:block}ha-card{padding:18px}h2{font-size:20px;margin:0 0 16px}.amount{font-size:32px;font-weight:700}.line{display:flex;justify-content:space-between;padding:9px 0;border-bottom:1px solid var(--divider-color)}.muted{color:var(--secondary-text-color);font-size:12px}progress{width:100%;height:14px;accent-color:var(--primary-color)}details{margin-top:16px}summary{cursor:pointer}button{background:none;color:var(--primary-color);border:1px solid var(--divider-color);border-radius:8px;padding:8px;margin-top:12px;cursor:pointer}</style><ha-card><h2>⚡ Stromkosten Manager</h2><section></section></ha-card>';
    const section=this.shadowRoot.querySelector("section");
    const add=(tag,txt,cls,parent=section)=>{const el=document.createElement(tag);el.textContent=txt;if(cls)el.className=cls;parent.append(el);return el;};
    if(this.error||!valid||this.cost===undefined){add("p",!valid?"Bitte gültige Tarifwerte eingeben.":this.error||"Kosten werden geladen …");}
    else{
      const b=balance(this.cost,base,payment);
      const amount=add("div",money(Math.abs(b.left)),"amount");amount.style.color=b.left>=0?"var(--success-color, #2e9b55)":"var(--error-color, #db4545)";
      add("div",b.left>=0?"Vom Abschlag noch übrig":"Abschlag überschritten");
      if(payment>0){const p=document.createElement("progress");p.max=payment;p.value=Math.max(0,Math.min(payment,b.total));section.append(p);}
      const line=(label,value,parent=section)=>{const el=add("div","","line",parent);add("span",label,"",el);add("strong",value,"",el);};
      line("Monatlicher Abschlag",money(payment));line("Verbrauchskosten",money(this.cost));line("Grundpreis",money(base));line("Gesamtkosten",money(b.total));
      const d=add("details","");add("summary","Monatsübersicht","",d);
      for(const [key,cost] of this.rows){const [year,month]=key.split("-");line(month+"/"+year,money(cost+base),d);}
      add("p","Grundpreis und Abschlag gelten als feste Monatswerte. Historische Grundpreise werden nicht gespeichert. Stromkosten stammen aus dem Energie-Dashboard.","muted");
    }
    const button=add("button","Aktualisieren");button.onclick=()=>this.refresh();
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
