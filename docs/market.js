(() => {
 const svg=document.getElementById('chart'), select=document.getElementById('quarter'), windowSelect=document.getElementById('window'), point=document.getElementById('point');
 const ns='http://www.w3.org/2000/svg', fmt=(n,d=2)=>new Intl.NumberFormat('tr-TR',{minimumFractionDigits:d,maximumFractionDigits:d}).format(n), period=p=>p.replace(/-(\d)/,' / $1. çeyrek');
 const series=[{key:4,label:'Türkiye',color:'#214bad'},{key:5,label:'Ankara',color:'#ad6226'}];
 const node=(tag,attrs={},label='')=>{const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);e.textContent=label;return e};
 fetch('./turkiye-konut-veri.csv').then(r=>{if(!r.ok)throw Error('CSV alınamadı');return r.text()}).then(raw=>{
   const rows=raw.trim().split(/\r?\n/).slice(1).map(line=>{const [date,...v]=line.split(',');return [date,...v.map(Number)]});
   if(!rows.length||rows.some(r=>r.length!==6||r.slice(1).some(n=>!Number.isFinite(n)||n<=0)))throw Error('Geçersiz veri');
   const w=800,h=340,left=64,right=28,top=20,bottom=52,plotW=w-left-right,plotH=h-top-bottom;
   let filtered=rows;
   function render(){
     filtered=windowSelect.value==='all'?rows:rows.slice(-Number(windowSelect.value)*4);
     const max=Math.ceil(Math.max(...filtered.flatMap(r=>[r[4],r[5]]))/250)*250;
     const x=i=>left+i/(filtered.length-1)*plotW,y=v=>top+(1-v/max)*plotH;
     svg.querySelectorAll('g').forEach(el=>el.remove());
     const grid=node('g',{'aria-hidden':'true'});
     for(let v=0;v<=max;v+=250){grid.append(node('line',{x1:left,x2:w-right,y1:y(v),y2:y(v),stroke:'#d9e0e4'}),node('text',{x:left-8,y:y(v)+4,'text-anchor':'end',fill:'#536677','font-size':13},fmt(v,0)))}
     const step=Math.ceil((filtered.length-1)/6);
     for(let i=0;i<filtered.length;i+=step){grid.append(node('text',{x:x(i),y:h-20,'text-anchor':'middle',fill:'#536677','font-size':13},filtered[i][0].replace('-','/Ç')))}
     for(const s of series) grid.append(node('polyline',{points:filtered.map((r,i)=>x(i)+','+y(r[s.key])).join(' '),fill:'none',stroke:s.color,'stroke-width':3.2,'stroke-linecap':'round','stroke-linejoin':'round'}));
     svg.append(grid);
     select.replaceChildren(...filtered.slice().reverse().map(r=>new Option(period(r[0]),r[0])));
     select.selectedIndex=0;
     svg.querySelector('desc').textContent=period(filtered[0][0])+' – '+period(filtered.at(-1)[0])+'. Türkiye ve Ankara USD/m². Tam sayılar veri tablosundadır.';
     function update(){
       svg.querySelector('#chosen')?.remove();
       const i=filtered.findIndex(r=>r[0]===select.value),r=filtered[i];if(!r)return;
       const group=node('g',{id:'chosen','aria-hidden':'true'});
       group.append(node('line',{x1:x(i),x2:x(i),y1:top,y2:h-bottom,stroke:'#8795a2','stroke-dasharray':'5 4'}));
       for(const s of series)group.append(node('circle',{cx:x(i),cy:y(r[s.key]),r:5,fill:s.color,stroke:'white','stroke-width':2}));
       svg.append(group);
       point.textContent=period(r[0])+' · Türkiye '+fmt(r[4])+' USD/m² · Ankara '+fmt(r[5])+' USD/m² · Kur '+fmt(r[3],4)+' TL/USD';
     }
     select.onchange=update; update();
   }
   windowSelect.onchange=render;render();
 }).catch(()=>{point.textContent='Grafik verisi yüklenemedi. Aşağıdaki kaynak tablosunu kullanabilirsiniz.';select.disabled=true;windowSelect.disabled=true});
})();
