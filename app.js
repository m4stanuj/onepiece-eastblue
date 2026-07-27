// ========== BUILD INTRO ==========
document.body.innerHTML+=`<section class="poster" id="intro" style="background:radial-gradient(ellipse at 50% 40%,#1a1410 0%,#050302 100%)">
  <div class="big-title anim">WANTED<span class="sub">EAST BLUE Â· ONE PIECE</span><span class="marine-seal">âš“ MARINES HEADQUARTERS Â· OFFICIAL BOUNTY ARCHIVE</span></div>
  <div class="tagline anim d2">"The World Government's Most Wanted â€” East Blue Division"</div>
  <div class="stats-row anim d3">
    <div class="stat-item"><div class="stat-num">${d.length}</div><div class="stat-label">Registered Targets</div></div>
    <div class="stat-item"><div class="stat-num">Î¾ ${(t/1e9).toFixed(2)}B</div><div class="stat-label">Total Active Bounty</div></div>
    <div class="stat-item"><div class="stat-num">${d.filter(p=>p.st==='DEAD OR ALIVE').length}</div><div class="stat-label">At Large</div></div>
    <div class="stat-item"><div class="stat-num">${d.filter(p=>p.st==='DEFEATED').length}</div><div class="stat-label">Eliminated</div></div>
    <div class="stat-item"><div class="stat-num">${d.filter(p=>p.df!=='None'&&p.df!=='None â€” pure Hati'&&p.df!=='None (pure Haki)').length}</div><div class="stat-label">Devil Fruit Users</div></div>
  </div>
  <div class="deco-line t"></div>
  <div class="deco-line b"></div>
  <div class="scroll-hint anim d4">â†“ SCROLL DOWN</div>
</section>`;

// ========== BUILD CHARACTER SECTIONS ==========
d.forEach((p,i)=>{
  const t = T[p.th];
  const sClr = p.st==='DEFEATED'?'#cc2222':'var(--gold)';
  const sBg = p.st==='DEFEATED'?'rgba(204,34,34,.05)':'rgba(212,168,83,.05)';
  document.body.innerHTML+=`<section class="poster" id="${p.id}" style="background:radial-gradient(ellipse at 25% 50%,${p.bg} 0%,#050302 100%)">
    <div class="poster-left">
      <div class="img-frame anim">
        <div class="fc T"></div><div class="fc tr"></div><div class="fc bl"></div><div class="fc br"></div>
        <div class="w-stamp">WANTED</div>
        <div class="seal-ov">â˜ </div>
        <div class="burn-overlay"></div>
        <div class="vignette"></div>
        <div class="grain"></div>
        <img src="${p.img}" alt="${p.name}" loading="lazy">
      </div>
    </div>
    <div class="poster-right">
      <div class="char-name anim d1">${p.name}</div>
      <div class="char-epithet anim d2">${p.ep}</div>
      <div class="char-bounty anim d3"><span class="berry">Î¾</span>${p.b}</div>
      <div class="char-crew anim d3">${p.crew}</div>
      <div class="char-status anim d3" style="border-color:${sClr};color:${sClr};background:${sBg}">${p.st}</div>
      <div class="threat-meter anim d4">
        <span class="tm-label">Threat ${p.th}</span>
        <div class="tm-bar"><div class="tm-fill ${p.th.toLowerCase()}"></div></div>
        <span class="threat-label" style="color:${t.c}">${t.l}</span>
      </div>
      <div class="divider anim d4"></div>
      <dl class="dossier anim d4">
        <dt>Age</dt><dd>${p.age}</dd>
        <dt>Height</dt><dd>${p.ht}</dd>
        <dt>Origin</dt><dd>${p.org}</dd>
        <dt>Devil Fruit</dt><dd>${p.df}</dd>
        <dt>Known Attack</dt><dd>${p.atk}</dd>
        ${p.va?`<dt>Voice</dt><dd>${p.va}</dd>`:''}
        ${p.debut?`<dt>Debut</dt><dd>${p.debut}</dd>`:''}
      </dl>
      <!-- Bounty History -->
      <div class="bounty-history anim d5">
        <div class="bh-title">âŸ¡ Bounty Progression</div>
        ${p.bh.map(h=>`<div class="bh-item"><span class="bh-ep">${h.ep}</span><span class="bh-amt">Î¾${h.a}</span><span class="bh-reason">â€” ${h.r}</span></div>`).join('')}
      </div>
      <!-- Criminal Record -->
      <div class="crim-record anim d5">
        <div class="cr-title">Criminal Record</div>
        ${p.cr.map(c=>`<div class="cr-item">Â» ${c}</div>`).join('')}
      </div>
      <!-- Notable Feats -->
      <div class="feats-wrap anim d6">
        <div class="feats-title">âš” Notable Feats</div>
        ${p.ft.map(f=>`<div class="feat-item">â—ˆ ${f}</div>`).join('')}
      </div>
      <!-- Relationships -->
      <div class="feats-wrap anim d7" style="margin-top:.1rem">
        <div class="feats-title" style="color:rgba(212,168,83,.4)">âŸ¡ Known Relationships</div>
        <div>${(()=>{
          const r = R[p.id];
          if(!r) return '<span style="font-size:.55rem;color:#6a5a4a;font-family:Inter,sans-serif">No intelligence data</span>';
          return Object.entries(r).map(([k,v])=>v.split(', ').map(n=>`<span class="rel-tag ${k}">${n}</span>`).join(' ')).join(' ');
        })()}</div>
      </div>
      <div class="char-bio anim d8">${p.bio}</div>
      <div class="char-quote anim d8">${p.qt}</div>
      <div class="abilities-wrap anim d9">${p.ab.map(a=>`<span class="char-ability">${a}</span>`).join('')}</div>
    </div>
    <div class="sec-num"><span>${String(i+1).padStart(2,'0')}</span>/${d.length}</div>
    <div class="poster-credit">MARINES H.Q. Â· EAST BLUE DIVISION Â· BOUNTY ARCHIVE</div>
  </section>`;
});

// ========== EAST BLUE MAP ==========
const m = [
  {n:"Luffy",x:52,y:38,c:"#d4a853",id:"luffy"},{n:"Zoro",x:58,y:45,c:"#7ab87a",id:"zoro"},
  {n:"Nami",x:55,y:42,c:"#cc77cc",id:"nami"},{n:"Usopp",x:48,y:52,c:"#cccc77",id:"usopp"},
  {n:"Sanji",x:60,y:55,c:"#7799cc",id:"sanji"},{n:"Shanks",x:45,y:30,c:"#cc4444",id:"shanks"},
  {n:"Buggy",x:40,y:58,c:"#cc44cc",id:"buggy"},{n:"Arlong",x:55,y:48,c:"#44aacc",id:"arlong"},
  {n:"Kuro",x:48,y:50,c:"#888888",id:"kuro"},{n:"Krieg",x:62,y:52,c:"#4488aa",id:"krieg"}
];

document.body.innerHTML+=`<section class="poster" id="map-section" style="background:radial-gradient(ellipse at 50% 40%,#0a0a0f 0%,#050302 100%)">
  <h2 class="anim">âœ¦ EAST BLUE Â· OPERATIONAL THEATER âœ¦</h2>
  <div class="map-sub anim d2">Known locations and last sightings of all registered targets</div>
  <div class="map-container anim d3">
    <svg viewBox="0 0 700 440" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="glowG"><stop offset="0%" stop-color="#d4a853" stop-opacity=".18"/><stop offset="100%" stop-color="#d4a853" stop-opacity="0"/></radialGradient>
        <filter id="mapGlow"><feGaussianBlur stdDeviation="1.8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <rect width="700" height="440" fill="#080b10"/>
      <!-- Grid -->
      ${Array.from({length:15},(_,i)=>`<line x1="${i*47}" y1="0" x2="${i*47}" y2="440" stroke="rgba(212,168,83,.035)" stroke-width=".4"/>`).join('')}
      ${Array.from({length:9},(_,i)=>`<line x1="0" y1="${i*49}" x2="700" y2="${i*49}" stroke="rgba(212,168,83,.035)" stroke-width=".4"/>`).join('')}
      <!-- Islands -->
      <ellipse cx="350" cy="180" rx="190" ry="65" fill="rgba(55,40,25,.07)" stroke="rgba(212,168,83,.04)" stroke-width=".4"/>
      <ellipse cx="190" cy="290" rx="110" ry="42" fill="rgba(55,40,25,.05)" stroke="rgba(212,168,83,.03)" stroke-width=".4"/>
      <ellipse cx="510" cy="310" rx="130" ry="38" fill="rgba(55,40,25,.05)" stroke="rgba(212,168,83,.03)" stroke-width=".4"/>
      <ellipse cx="400" cy="95" rx="90" ry="28" fill="rgba(55,40,25,.05)" stroke="rgba(212,168,83,.03)" stroke-width=".4"/>
      <ellipse cx="150" cy="150" rx="60" ry="22" fill="rgba(55,40,25,.04)" stroke="rgba(212,168,83,.02)" stroke-width=".3"/>
      <!-- Sea currents -->
      <path d="M0,200 Q175,150 350,220 Q525,290 700,240" fill="none" stroke="rgba(212,168,83,.04)" stroke-width=".6" stroke-dasharray="4,6"/>
      <path d="M0,300 Q175,260 350,320 Q525,380 700,340" fill="none" stroke="rgba(212,168,83,.03)" stroke-width=".5" stroke-dasharray="3,8"/>
      <!-- Compass -->
      <g transform="translate(60,385)" opacity=".15">
        <text x="0" y="-20" fill="#d4a853" font-size="8" text-anchor="middle" font-family="serif">N</text>
        <line x1="0" y1="-17" x2="0" y2="17" stroke="#d4a853" stroke-width=".8"/>
        <line x1="-17" y1="0" x2="17" y2="0" stroke="#d4a853" stroke-width=".8"/>
        <circle cx="0" cy="0" r="3.5" fill="#d4a853"/>
      </g>
      <text x="350" y="22" fill="rgba(212,168,83,.08)" font-size="11" text-anchor="middle" font-family="serif" letter-spacing="5">EAST BLUE Â· NAVAL CHART</text>
      ${m.map(l=>`
        <g filter="url(#mapGlow)">
          <circle cx="${l.x*7}" cy="${l.y*7}" r="5" fill="${l.c}" opacity=".9" cursor="pointer" onclick="document.getElementById('${l.id}').scrollIntoView({behavior:'smooth'})"/>
          <circle cx="${l.x*7}" cy="${l.y*7}" r="15" fill="url(#glowG)" opacity=".5"/>
          <text x="${l.x*7+9}" y="${l.y*7+3}" fill="${l.c}" font-size="5.5" font-family="sans-serif" opacity=".75" cursor="pointer" onclick="document.getElementById('${l.id}').scrollIntoView({behavior:'smooth'})">${l.n}</text>
        </g>`).join('')}
    </svg>
  </div>
  <div class="map-legend anim d4">
    <span><span class="dot" style="background:#d4a853"></span> Straw Hat Pirates</span>
    <span><span class="dot" style="background:#cc4444"></span> Yonko</span>
    <span><span class="dot" style="background:#cc44cc"></span> Cross Guild</span>
    <span><span class="dot" style="background:#44aacc"></span> Antagonist</span>
    <span><span class="dot" style="background:#888"></span> Minor Threat</span>
  </div>
</section>`;

// ========== GALLERY ==========
document.body.innerHTML+=`<section class="poster" id="gallery" style="background:radial-gradient(ellipse at 50% 40%,#0f0b08 0%,#050302 100%)">
  <h2 class="anim">âœ¦ REGISTERED TARGETS Â· COMPLETE ROSTER âœ¦</h2>
  <div class="grid anim d2">${d.map(p=>{
    const t=T[p.th];return `<div class="gallery-item" onclick="document.getElementById('${p.id}').scrollIntoView({behavior:'smooth'})"><img src="${p.img}" alt="${p.name}" loading="lazy"><div class="g-name">${p.name}</div><div class="g-bounty">Î¾${p.b}</div><div class="g-threat" style="color:${t.c}">${p.th}</div></div>`;
  }).join('')}</div>
</section>`;

// ========== TIMELINE ==========
document.body.innerHTML+=`<section class="poster" id="timeline-sec" style="background:radial-gradient(ellipse at 50% 40%,#0a0806 0%,#050302 100%)">
  <h2 class="anim">âœ¦ EAST BLUE Â· CHRONOLOGY âœ¦</h2>
  <div class="T-sub anim d2">Major events in the East Blue saga â€” as recorded by Marine Intelligence</div>
  <div class="timeline anim d3">
    <div class="T-item"><div class="T-date">â‰ˆ 50 Years Ago</div><div class="T-event">Gold Roger becomes Pirate King â€” the Golden Age of Piracy begins.</div><div class="T-ref">Chapter 576</div></div>
    <div class="T-item"><div class="T-date">â‰ˆ 40 Years Ago</div><div class="T-event">Shanks and Buggy join the Roger Pirates as cabin boys.</div><div class="T-ref">Chapter 0</div></div>
    <div class="T-item"><div class="T-date">â‰ˆ 24 Years Ago</div><div class="T-event">Gol D. Roger is executed at Loguetown. The Great Pirate Era explodes.</div><div class="T-ref">Chapter 1</div></div>
    <div class="T-item"><div class="T-date">â‰ˆ 22 Years Ago</div><div class="T-event">Monkey D. Luffy is born in Foosha Village.</div><div class="T-ref">Chapter 1</div></div>
    <div class="T-item"><div class="T-date">â‰ˆ 21 Years Ago</div><div class="T-event">Roronoa Zoro is born in Shimotsuki Village.</div><div class="T-ref">SBS Volume 4</div></div>
    <div class="T-item"><div class="T-date">â‰ˆ 20 Years Ago</div><div class="T-event">Nami is born. Her village is soon taken by Arlong.</div><div class="T-ref">Chapter 69</div></div>
    <div class="T-item"><div class="T-date">â‰ˆ 19 Years Ago</div><div class="T-event">Sanji and Usopp are born. Sanji begins training at the Baratie.</div><div class="T-ref">SBS Volumes 7, 15</div></div>
    <div class="T-item"><div class="T-date">â‰ˆ 12 Years Ago</div><div class="T-event">Shanks loses his arm saving 7-year-old Luffy from a Sea King. Luffy receives the Straw Hat.</div><div class="T-ref">Chapter 1</div></div>
    <div class="T-item"><div class="T-date">â‰ˆ 8 Years Ago</div><div class="T-event">Arlong takes over Cocoyasi Village; Nami (age 12) is forced to chart for him.</div><div class="T-ref">Chapter 69-70</div></div>
    <div class="T-item"><div class="T-date">â‰ˆ 3 Years Ago</div><div class="T-event">Kuro fakes his death. Assumes the identity of butler Klahadore. 3-year plan begins.</div><div class="T-ref">Chapter 23-24</div></div>
    <div class="T-item"><div class="T-date">â‰ˆ 2 Years Ago</div><div class="T-event">Zoro begins bounty hunting. Captured by Marines â€” meets Luffy in captivity.</div><div class="T-ref">Chapter 2</div></div>
    <div class="T-item"><div class="T-date">Year 1 â€” Romance Dawn</div><div class="T-event">Luffy sets sail from Foosha. Recruits Zoro and Nami. Defeats Buggy, Kuro, and Don Krieg.</div><div class="T-ref">Chapters 1-41</div></div>
    <div class="T-item"><div class="T-date">Year 1 â€” Baratie</div><div class="T-event">Sanji joins the crew. Mihawk annihilates Krieg's fleet. Zoro's first defeat â€” swears to never lose again.</div><div class="T-ref">Chapters 42-68</div></div>
    <div class="T-item"><div class="T-date">Year 1 â€” Arlong Park</div><div class="T-event">Luffy demolishes Arlong Park. Nami screams "Help me!" â€” officially joins as navigator.</div><div class="T-ref">Chapters 69-95</div></div>
    <div class="T-item"><div class="T-date">Year 1 â€” Loguetown</div><div class="T-event">Straw Hats enter the final East Blue port. Luffy nearly executed â€” saved by Dragon. Entry to Grand Line.</div><div class="T-ref">Chapters 96-100</div></div>
  </div>
</section>`;

// ========== DEVIL FRUIT ENCYCLOPEDIA ==========
const F = [
  {n:"Gomu Gomu no Mi",t:"Paramecia",u:"Monkey D. Luffy",tc:"p",d:"Grants the user a rubber body â€” stretchable, impact-resistant, and immune to electricity. The user becomes a 'Rubber Human' with unlimited stretching potential.",
   a:"\"I'm made of rubber!\" â€” Luffy's signature declaration"},
  {n:"Bara Bara no Mi",t:"Paramecia",u:"Buggy the Star Clown",tc:"p",d:"Allows the user to split their body into floating segments at will. The user can control each part independently and reassemble at any time.",
   a:"\"Chop-Chop! My body can't be cut!\" â€” Buggy's immunity to blades"},
  {n:"Hana Hana no Mi",t:"Paramecia",u:"Nico Robin",tc:"p",d:"Allows the user to sprout copies of any body part from any surface. Can create giant limbs, eyes, and ears anywhere within range.",
   a:"\"I can bloom anywhere!\" â€” Robin's versatile ability"},
  {n:"Baku Baku no Mi",t:"Paramecia",u:"Wapol (future Drum Island)",tc:"p",d:"Grants the ability to eat anything â€” metal, wood, even other people â€” and transform the consumed material into body mass or combine it with the user's body.",
   a:"Used by Wapol â€” not yet encountered in East Blue"},
  {n:"Moku Moku no Mi",t:"Logia",u:"Smoker",tc:"l",d:"Transforms the user into smoke itself. Standard slashing and bludgeoning attacks pass right through. The user can control and shape smoke at will.",
   a:"\"White Blow!\" â€” Smoker's signature smoke attack"},
  {n:"Supa Supa no Mi",t:"Paramecia",u:"Daz Bonez (Mr. 1, future)",tc:"p",d:"Allows the user to turn any part of their body into steel blades. The user becomes a 'Blade Human' with permanent, razor-sharp edges.",
   a:"Encountered later in Baroque Works â€” not yet active in East Blue"},
  {n:"Yami Yami no Mi",t:"Logia",u:"Marshall D. Teach (Blackbeard, future)",tc:"l",d:"Darkness incarnate. Can suck in anything at infinite mass â€” including other Devil Fruit powers. Nullifies all other Devil Fruit abilities on touch.",
   a:"The most dangerous Logia â€” not yet encountered in East Blue"}
];
document.body.innerHTML+=`<section class="poster" id="F-section" style="background:radial-gradient(ellipse at 50% 40%,#0a0a12 0%,#050302 100%)">
  <h2 class="anim">âœ¦ DEVIL FRUIT ENCYCLOPEDIA âœ¦</h2>
  <div class="F-sub anim d2">Registered Devil Fruits encountered in the East Blue theater â€” classified by Marine R&amp;D</div>
  <div class="F-grid anim d3">${F.map(F=>`
    <div class="F-card">
      <div class="F-name">${F.n} <span class="F-type-tag ${F.tc}">${F.t}</span></div>
      <div class="F-user">${F.u ? 'User: ' + F.u : 'Unknown User'}</div>
      <div class="F-desc">${F.d}</div>
      <div class="F-ability">${F.a}</div>
    </div>`).join('')}
  </div>
</section>`;

// ========== BOUNTY STATISTICS ==========
const b = {S:0,A:0,B:0,C:0,D:0};
d.forEach(p=>b[p.th]++);
const a = Math.round(t/d.length);
const x = Math.max(...d.map(p=>parseInt(p.b.replace(/,/g,''))));
const n = Math.min(...d.map(p=>parseInt(p.b.replace(/,/g,''))));
const s = [...d].sort((a,b)=>parseInt(b.b.replace(/,/g,''))-parseInt(a.b.replace(/,/g,'')));

document.body.innerHTML+=`<section class="poster" id="stats-sec" style="background:radial-gradient(ellipse at 50% 40%,#0a0a0f 0%,#050302 100%)">
  <h2 class="anim">âœ¦ BOUNTY STATISTICS Â· DATA SUMMARY âœ¦</h2>
  <div class="st-sub anim d2">Analytical breakdown of all registered East Blue bounties â€” compiled by Marine Intelligence</div>
  <div class="st-grid anim d3">
    <div class="st-card"><div class="st-num">${d.length}</div><div class="st-lbl">Total Targets</div><div class="st-bar-wrap"><div class="st-bar-fill" style="width:100%"></div></div></div>
    <div class="st-card"><div class="st-num">Î¾ ${(t/1e9).toFixed(2)}B</div><div class="st-lbl">Combined Bounty</div><div class="st-bar-wrap"><div class="st-bar-fill" style="width:100%"></div></div></div>
    <div class="st-card"><div class="st-num">Î¾ ${a.toLocaleString()}</div><div class="st-lbl">Average Bounty</div><div class="st-bar-wrap"><div class="st-bar-fill" style="width:${Math.round(a/x*100)}%"></div></div></div>
    <div class="st-card"><div class="st-num">Î¾ ${x.toLocaleString()}</div><div class="st-lbl">Highest Bounty</div><div class="st-bar-wrap"><div class="st-bar-fill" style="width:100%"></div></div></div>
    <div class="st-card"><div class="st-num">Î¾ ${n.toLocaleString()}</div><div class="st-lbl">Lowest Bounty</div><div class="st-bar-wrap"><div class="st-bar-fill" style="width:${Math.round(n/x*100)}%"></div></div></div>
    <div class="st-card"><div class="st-num">${d.filter(p=>p.df.includes('None')||p.df==='No').length}/${d.length}</div><div class="st-lbl">No Devil Fruit</div><div class="st-bar-wrap"><div class="st-bar-fill" style="width:${Math.round(d.filter(p=>p.df.includes('None')||p.df==='No').length/d.length*100)}%"></div></div></div>
  </div>
  <div class="st-sub anim d4" style="margin-top:.5rem">Threat Level Distribution</div>
  <div class="st-grid anim d4" style="max-width:500px;grid-template-columns:repeat(5,1fr);gap:.4rem">
    ${Object.entries(b).map(([k,v])=>{
      const clr = T[k].c;
      return `<div class="st-card" style="padding:.4rem">
        <div style="font-size:.7rem;font-weight:900;color:${clr};font-family:'Cinzel',serif">${k}</div>
        <div style="font-size:.5rem;color:var(--text-muted);font-family:'Inter',sans-serif;text-transform:uppercase;letter-spacing:.05em">${v} target${v!==1?'s':''}</div>
        <div class="st-bar-wrap"><div class="st-bar-fill" style="width:${v/d.length*100}%;background:${clr}"></div></div>
      </div>`;
    }).join('')}
  </div>
  <div class="st-compare anim d5">
    <div class="sc-item"><div class="sc-name">Top Bounty (${s[0].name})</div><div class="sc-val">Î¾ ${s[0].b}</div><div class="sc-bar"><div class="sc-fill" style="width:100%"></div></div></div>
    <div class="sc-item"><div class="sc-name">2nd (${s[1].name})</div><div class="sc-val">Î¾ ${s[1].b}</div><div class="sc-bar"><div class="sc-fill" style="width:${Math.round(parseInt(s[1].b.replace(/,/g,''))/x*100)}%"></div></div></div>
    <div class="sc-item"><div class="sc-name">3rd (${s[2].name})</div><div class="sc-val">Î¾ ${s[2].b}</div><div class="sc-bar"><div class="sc-fill" style="width:${Math.round(parseInt(s[2].b.replace(/,/g,''))/x*100)}%"></div></div></div>
    <div class="sc-item"><div class="sc-name">4th (${s[3].name})</div><div class="sc-val">Î¾ ${s[3].b}</div><div class="sc-bar"><div class="sc-fill" style="width:${Math.round(parseInt(s[3].b.replace(/,/g,''))/x*100)}%"></div></div></div>
    <div class="sc-item"><div class="sc-name">5th (${s[4].name})</div><div class="sc-val">Î¾ ${s[4].b}</div><div class="sc-bar"><div class="sc-fill" style="width:${Math.round(parseInt(s[4].b.replace(/,/g,''))/x*100)}%"></div></div></div>
    <div class="sc-item"><div class="sc-name">Bottom (${s[s.length-1].name})</div><div class="sc-val">Î¾ ${s[s.length-1].b}</div><div class="sc-bar"><div class="sc-fill" style="width:${Math.round(parseInt(s[s.length-1].b.replace(/,/g,''))/x*100)}%"></div></div></div>
  </div>
</section>`;

// ========== STATUS BAR ==========
document.body.innerHTML+=`<div class="status-bar">
  <div class="left"><div class="logo"><span class="seal">âš“</span>MARINES H.Q.</div></div>
  <div class="total-bounty">TOTAL BOUNTY: <strong>Î¾ ${t.toLocaleString()}</strong> Â· TARGETS: <strong>${d.length}</strong> Â· ACTIVE: <strong>${d.filter(p=>p.st==='DEAD OR ALIVE').length}</strong></div>
  <div class="controls">
    <button class="ctrl-btn" id="soundToggle">â™« Ambience</button>
    <button class="ctrl-btn" id="topBtn">â†‘ Top</button>
  </div>
</div>`;

// ========== NAV DOTS ==========
const allSecs = document.querySelectorAll('.poster');
const nav = document.createElement('nav'); nav.className='nav-dots';
allSecs.forEach((s,j)=>{const d=document.createElement('div');d.className='nav-dot'+(j===0?' active':'');d.setAttribute('data-tip',d[j]?d[j].name:'Section');d.onclick=()=>s.scrollIntoView({behavior:'smooth'});nav.appendChild(d)});
document.body.appendChild(nav);

// ========== PARTICLES ==========
const pc = document.getElementById('particles');
for(let i=0;i<90;i++){
  const p=document.createElement('div');p.className='particle';
  p.style.left=Math.random()*100+'%';p.style.animationDelay=Math.random()*16+'s';
  p.style.animationDuration=(14+Math.random()*16)+'s';
  const s=1+Math.random()*5;p.style.width=s+'px';p.style.height=s+'px';
  p.style.opacity=.08+Math.random()*.35;pc.appendChild(p);
}

// ========== EMBERS ==========
setInterval(()=>{
  const s = document.querySelector('.poster.visible')||document.querySelector('.poster');
  if(s){const e=document.createElement('div');e.className='ember';e.style.left=Math.random()*100+'%';e.style.bottom='0';e.style.animationDuration=(4+Math.random()*6)+'s';e.style.width=e.style.height=(1+Math.random()*3)+'px';e.style.opacity=.2+Math.random()*.5;s.appendChild(e);setTimeout(()=>e.remove(),10000)}
},600);

// ========== INTERSECTION OBSERVER ==========
document.querySelectorAll('.poster').forEach(s=>{
  new IntersectionObserver((entries,obs)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('visible');
        const idx = Array.from(allSecs).indexOf(e.target);
        document.querySelectorAll('.nav-dot').forEach((d,j)=>d.classList.toggle('active',j===idx));
        const sn = document.getElementById('secNum');
        if(sn) sn.textContent = String(idx+1).padStart(2,'0');
      }
    });
  },{threshold:.12,rootMargin:'0px 0px -40px 0px'}).observe(s);
});

// ========== LOADING ==========
window.addEventListener('load',()=>setTimeout(()=>document.getElementById('loader').classList.add('hidden'),1600));
setTimeout(()=>document.getElementById('loader').classList.add('hidden'),5000);

// ========== CURSOR ==========
const cD=document.getElementById('cursorDot'),cR=document.getElementById('cursorRing');
if(cD&&cR){
  document.addEventListener('mousemove',e=>{cD.style.transform=`translate(${e.clientX-4}px,${e.clientY-4}px)`;cR.style.transform=`translate(${e.clientX-22}px,${e.clientY-22}px)`});
  document.addEventListener('mousedown',()=>{cD.style.width='12px';cD.style.height='12px';cR.style.width='28px';cR.style.height='28px';cR.style.marginLeft='8px';cR.style.marginTop='8px'});
  document.addEventListener('mouseup',()=>{cD.style.width='8px';cD.style.height='8px';cR.style.width='44px';cR.style.height='44px';cR.style.marginLeft='0';cR.style.marginTop='0'});
}

// ========== AMBIENT SOUND ==========
let aCtx,gN,o1,o2,o3,lfo,lfoG,sP=false;
document.getElementById('soundToggle').addEventListener('click',function(){
  if(!sP){
    aCtx=new(window.AudioContext||window.webkitAudioContext)();
    gN=aCtx.createGain();gN.gain.value=0;gN.connect(aCtx.destination);
    o1=aCtx.createOscillator();o1.type='sine';o1.frequency.value=55;o1.connect(gN);o1.start();
    o2=aCtx.createOscillator();o2.type='sine';o2.frequency.value=62;o2.connect(gN);o2.start();
    o3=aCtx.createOscillator();o3.type='triangle';o3.frequency.value=48;o3.connect(gN);o3.start();
    lfo=aCtx.createOscillator();lfo.type='sine';lfo.frequency.value=.05;
    lfoG=aCtx.createGain();lfoG.gain.value=.025;lfo.connect(lfoG);lfoG.connect(o1.frequency);lfoG.connect(o2.frequency);lfo.start();
    // Noise for wave texture
    const bufS=aCtx.sampleRate*3,buf=aCtx.createBuffer(1,bufS,aCtx.sampleRate),d=buf.getChannelData(0);
    for(let i=0;i<bufS;i++)d[i]=Math.random()*2-1;
    const ns=aCtx.createBufferSource();ns.buffer=buf;ns.loop=true;
    const ng=aCtx.createGain();ng.gain.value=.006;
    const nf=aCtx.createBiquadFilter();nf.type='lowpass';nf.frequency.value=180;
    ns.connect(nf);nf.connect(ng);ng.connect(aCtx.destination);ns.start();
    o1._ns=ns;o1._ng=ng;
    gN.gain.linearRampToValueAtTime(.04,aCtx.currentTime+2.5);
    sP=true;this.textContent='â™« Stop';this.classList.add('active');
  }else{
    gN&&gN.gain.linearRampToValueAtTime(0,aCtx.currentTime+1.2);
    o1._ng&&o1._ng.gain.linearRampToValueAtTime(0,aCtx.currentTime+1.2);
    setTimeout(()=>{
      try{[o1,o2,o3].forEach(o=>o.stop())}catch(e){}
      try{o1._ns&&o1._ns.stop()}catch(e){}
      aCtx&&aCtx.close();sP=false;
    },1800);
    this.textContent='â™« Ambience';this.classList.remove('active');
  }
});

// ========== TOP BUTTON ==========
document.getElementById('topBtn').addEventListener('click',()=>document.getElementById('intro').scrollIntoView({behavior:'smooth'}));

// ========== SCROLL PROGRESS ==========
const spBar = document.getElementById('scrollProgress');
window.addEventListener('scroll',()=>{
  const h = document.documentElement;
  spBar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
});

// ========== KEYBOARD ==========
document.addEventListener('keydown',e=>{
  if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();const a=document.querySelector('.nav-dot.active');a&&a.nextElementSibling?a.nextElementSibling.click():document.querySelector('.nav-dot')?.click()}
  if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();const a=document.querySelector('.nav-dot.active');a&&a.previousElementSibling&&a.previousElementSibling.click()}
});

