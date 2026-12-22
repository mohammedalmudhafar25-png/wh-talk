
// ================= RESULTS =================
function endView() {
  SFX.setAmb('lounge'); const P = S.players.map((p, i) => ({ ...p, i })).sort((a, b) => b.p - a.p), tot = S.pts.s1 + S.pts.s2 + S.pts.s3 + S.pts.g, pct = tot / 200, m = pct >= .75 ? 'gold' : pct >= .4 ? 'silver' : 'bronze', tie = team() && P[0].p === P[1].p;
  $('#main').innerHTML = `<section class="s3 endv2"><div class="stagehead endh" style="${BG('bg_end_3d', '')}"><div class="in"><h2>${tot === 0 ? 'No points yet' : team() ? (tie ? 'It’s a tie!' : `${esc(P[0].n)} wins!`) : 'Lesson complete!'}</h2><p>${team() ? (tot ? 'Great teamwork.' : 'Answer some questions to win a medal.') : tot ? `${tot} points.` : 'Answer some questions to win a medal.'} ${S.best ? `Best streak: ${S.best}.` : ''}</p></div></div>
    <div class="endg"><div class="panel endl">${team() ? `<div class="podium">${P.map((p, r) => `<div class="pod r${r}">${r < 3 && p.p ? IMG('obj_medal_' + MED(3 - r), 'tro') : `<span class="rk">${r + 1}</span>`}<b>${esc(p.n)}</b><em>${p.p}</em></div>`).join('')}</div>` : `${tot ? IMG('obj_medal_' + m, 'medl') : `<div class="sg bigb">${BULBY('think')}</div>`}<h3>${tot ? { gold: 'Super memory!', silver: 'Strong memory!', bronze: 'Good start!' }[m] : 'Ready to start?'}</h3>`}
      <div class="actions"><button class="cbtn g" data-a="dlres">${ICON.down} Save results</button><button class="cbtn" data-a="restart">Play again</button></div></div>
    <div class="panel endr"><div class="secpts four">${[['headphones', 'Listen & Read', 's1'], ['booster', 'Boosters', 's2'], ['chat', 'Talk Time', 's3'], ['brain', 'Memory Flash', 'g']].map(([ic, t, k]) => `<div>${ICS(ic, '')}<span>${t}</span><b>${S.pts[k]}</b></div>`).join('')}</div>
      <div class="rst">${D.rounds.map((r, i) => `<div>${ICS(RICO[i], '')}<span>${r.title}</span><b>${S.rounds[i].done ? Math.round((S.rounds[i].avg || 0) * 100) + '%' : '—'}</b></div>`).join('')}</div>${planHTML()}</div></div></section>`;
  if (tot > 0) { SFX.play('drum'); advT = setTimeout(() => { SFX.play('applause'); vo('h_21'); }, 2300); }
  CUR = { repeat: () => vo('h_21'), skip: () => {} };
}
