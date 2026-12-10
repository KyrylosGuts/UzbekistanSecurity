(function(){
  const toggle=document.querySelector('.menu-toggle');
  const nav=document.querySelector('.nav');
  if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});}
  const root=document.getElementById('indicator-list');
  if(!root||!window.ECON_DATA)return;
  const fmt=(v,d=2)=>Number(v).toLocaleString('uk-UA',{minimumFractionDigits:d,maximumFractionDigits:d});
  function chart(ind){
    const vals=ind.values, W=520,H=174,L=38,R=12,T=14,B=28;
    let min=Math.min(...vals),max=Math.max(...vals);
    const thresholdMatch=ind.threshold.match(/([0-9]+(?:[,\\.][0-9]+)?)/);
    let threshold=thresholdMatch?Number(thresholdMatch[1].replace(',','.')):null;
    if(threshold!==null){min=Math.min(min,threshold);max=Math.max(max,threshold);}
    const pad=(max-min||1)*.18;min=Math.max(0,min-pad);max=max+pad;
    const x=i=>L+i*(W-L-R)/(vals.length-1), y=v=>T+(max-v)*(H-T-B)/(max-min);
    const points=vals.map((v,i)=>`${x(i)},${y(v)}`).join(' ');
    const grid=[0,.5,1].map(t=>{let yy=T+t*(H-T-B);return `<line x1="${L}" y1="${yy}" x2="${W-R}" y2="${yy}" stroke="#e8edf3" stroke-width="1"/>`;}).join('');
    const dots=vals.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="3.2" fill="#2456a6"><title>${2014+i}: ${fmt(v,ind.id==='yield'?2:ind.id==='rd'?3:ind.id==='trade'?3:2)}</title></circle>`).join('');
    const tline=thresholds.map(t=>`<line x1="${L}" y1="${y(t)}" x2="${W-R}" y2="${y(t)}" stroke="#c18b30" stroke-width="1.8" stroke-dasharray="5 4"><title>Порог: ${t}</title></line>`).join('');
    const labels=[0,3,6,9].map(i=>`<text x="${x(i)}" y="${H-7}" text-anchor="middle" font-size="10" fill="#7d8999">${2014+i}</text>`).join('');
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Динаміка показника ${ind.title} за 2014–2023 роки">${grid}${tline}<polyline points="${points}" fill="none" stroke="#2456a6" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/>${dots}${labels}</svg>`;
  }
  function value(ind,v){
    if(ind.id==='yield')return fmt(v,2);
    if(ind.id==='rd')return fmt(v,3);
    if(ind.id==='trade')return fmt(v,3);
    if(ind.id==='life-f'||ind.id==='life-m')return fmt(v,2);
    if(ind.id==='mort-f'||ind.id==='mort-m')return fmt(v,2);
    if(ind.id==='debt')return fmt(v,2);
    return fmt(v,2);
  }
  root.innerHTML=window.ECON_DATA.indicators.map((ind,i)=>`
    <article class="indicator-card" id="${ind.id}">
      <div class="indicator-top"><div><div class="indicator-domain">${ind.domain}</div><h3>${i+1}. ${ind.title}</h3></div><span class="status ${ind.statusType}">${ind.status}</span></div>
      <div class="indicator-body">
        <div><div class="metric-row"><div class="metric"><span>Середнє за 2014–2023</span><strong>${value(ind,ind.average)} <small>${ind.unit}</small></strong></div><div class="metric"><span>Значення у 2023 році</span><strong>${value(ind,ind.values[9])} <small>${ind.unit}</small></strong></div></div>
          <p class="threshold-line">Порогове значення: <strong>${ind.threshold}</strong></p><p class="threshold-line">Динаміка 2014–2023: <strong>${ind.change}</strong> · ${ind.trend}</p>
        </div>
        <div class="chart-box">${chart(ind)}<div class="chart-legend"><span><i class="legend-line"></i>Фактичні значення</span><span><i class="legend-dash"></i>Порогова межа / межі</span></div></div>
      </div>
      <div class="indicator-comment"><p>${ind.interpretation}</p><p class="note">${ind.note||''}</p><a class="source-link" href="${ind.source}" target="_blank" rel="noopener">${ind.sourceLabel} ↗</a></div>
    </article>`).join('');
})();