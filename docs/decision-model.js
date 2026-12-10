/* Deterministic, annual end-of-year cash-flow model. All values in one currency. */
(function(root){
"use strict";
function simulate(p){
 const keys=["capital","price","market","buyCost","reserve","rent","ownerCost","budget","years","homeGrowth","rentGrowth","costGrowth","returnRate","sellRate"];
 for(const k of keys) if(!Number.isFinite(p[k])) throw Error("Geçersiz parametre: "+k);
 for(const k of ["capital","price","market","buyCost","reserve","rent","ownerCost","budget"]) if(p[k]<0) throw Error("Negatif tutar kullanılamaz.");
 if(p.capital<=0||p.price<=0||p.market<=0||p.price+p.buyCost+p.reserve>p.capital||p.years<1||p.years>30||!Number.isInteger(p.years)||p.sellRate<0||p.sellRate>=100||["homeGrowth","rentGrowth","costGrowth","returnRate"].some(k=>p[k]<=-100||p[k]>100)) throw Error("Bütçe, rezerv, süre veya oran aralığını kontrol edin.");
 let own=p.capital-p.price-p.buyCost, tenant=p.capital, home=p.market, rent=p.rent, cost=p.ownerCost, budget=p.budget, totalRent=0,totalCost=0,rows=[];
 for(let y=1;y<=p.years;y++){
  const rentYear=12*rent, costYear=12*cost, cash=12*budget;
  own=own*(1+p.returnRate/100)+cash-costYear;
  tenant=tenant*(1+p.returnRate/100)+cash-rentYear;
  home*=1+p.homeGrowth/100; totalRent+=rentYear;totalCost+=costYear;
  rows.push({year:y,rent:rentYear,cost:costYear,totalRent,totalCost,home,ownCash:own,tenantCash:tenant,ownNet:home*(1-p.sellRate/100)+own,tenantNet:tenant,reserveBreach:own<p.reserve||tenant<p.reserve,insolvent:own<0||tenant<0});
  rent*=1+p.rentGrowth/100;cost*=1+p.costGrowth/100;budget*=1+p.costGrowth/100;
 }
 return rows;
}
function assess(p){
 const {ask,expenses,area,median,discountLow,discountHigh,margin,buffer,count,verified,legal,structural}=p;
 if([ask,expenses,area,median,discountLow,discountHigh,margin,buffer,count].some(x=>!Number.isFinite(x)||x<0)||ask<=0||area<=0||median<=0||discountHigh<discountLow||discountHigh>=100||margin>=100||buffer>=100||!Number.isInteger(count))throw Error("Emsal ve risk parametrelerini kontrol edin.");
 const low=area*median*(1-discountHigh/100)*(1-buffer/100),high=area*median*(1-discountLow/100)*(1+buffer/100),allIn=ask+expenses,advantage=(low-allIn)/low*100,ceiling=Math.max(0,low*(1-margin/100)-expenses);
 let state=legal==="fail"||structural==="fail"?"ELENDİ":count<10?"VERİ YETERSİZ":allIn>low*(1-margin/100)?"BEKLE / PAZARLIK":!verified||legal!=="pass"||structural!=="pass"?"İNCELE — DOĞRULAMA GEREKLİ":"ADAY — SON KARAR İNSANDA";
 return {low,high,allIn,advantage,ceiling,state};
}
const api={simulate,assess};if(typeof module!=="undefined"&&module.exports)module.exports=api;else root.HousingDecision=api;
})(typeof globalThis!=="undefined"?globalThis:this);
