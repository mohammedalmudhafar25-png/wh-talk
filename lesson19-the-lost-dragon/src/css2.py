import re
p='src/app.css'; s=open('src/app_v1.css').read()
def r(a,b):
    global s
    if s.count(a)!=1: print('!!',s.count(a),a[:80]); return
    s=s.replace(a,b)
s=re.sub(r"#bg\{.*?\}\n","""#bg{position:fixed;inset:0;z-index:0;background:linear-gradient(180deg,rgba(11,24,36,.42),rgba(11,24,36,.72)),var(--cave) center/cover;transition:background .5s}
#bg.clear{background:linear-gradient(90deg,rgba(8,16,26,.86) 0,rgba(8,16,26,.5) 38%,rgba(8,16,26,.06) 66%),var(--cave) 70% center/cover}
""",s,count=1)
r(".ib svg{width:22px;height:22px}",".ib svg{width:22px;height:22px}.ib img,.top .ib img{width:38px;height:38px}.ib:hover{filter:brightness(1.2)}")
i=s.index("/* chain = progress */"); j=s.index("/* score */")
s=s[:i]+"""/* chain = progress */
.chain{position:relative;z-index:5;flex:none;display:flex;justify-content:center;padding:6px 8px 4px;background:rgba(9,19,29,.86)}
.lk{position:relative;flex:1;max-width:124px;display:flex;flex-direction:column;align-items:center;gap:1px;color:var(--mist);font-size:12.5px;font-weight:800;min-width:0}
.lk img{width:48px;height:48px;position:relative;z-index:1;border-radius:50%;filter:saturate(.35) brightness(.68);transition:filter .3s,transform .2s}
.lk+.lk::before{content:"";position:absolute;right:calc(50% + 24px);width:calc(100% - 48px);top:19px;height:11px;border:4px solid #70818f;border-radius:9px;box-shadow:inset 0 0 0 1px #2c3b47}
.lk span{white-space:nowrap}.lk:hover img{filter:none}.lk.on{color:var(--gold)}.lk.on img{filter:none;transform:scale(1.1);box-shadow:0 0 0 3px var(--gold)}
.lk.done{color:#ffb27a}.lk.done img{filter:none;box-shadow:0 0 14px 3px #ff7a2c}.lk.done+.lk::before{border-color:var(--ember);border-right-color:transparent;border-left-color:transparent;box-shadow:0 0 8px #ff7a2c}
"""+s[j:]
s=re.sub(r"\.home \.art::before\{.*?\}\.home \.art img\{position:relative;",".home .art img{",s,count=1)
r(".home .art{position:relative}",".home .art{visibility:hidden}")
r(".modes button.on{",".modes button{display:inline-flex;align-items:center;gap:8px}.modes img{width:32px;height:32px}.modes button.on{")
r(".dial button.on{color:#fff}",".dial img{display:block;width:clamp(38px,8vh,62px);height:clamp(38px,8vh,62px);object-fit:contain;margin:0 auto 1px;opacity:.55;transition:.25s}.dial .f img{opacity:.85}.dial .on img{opacity:1;transform:scale(1.14)}.dial button.on{color:#fff}")
s=re.sub(r"\.flame \.fl\{[^}]*animation[^}]*\}@keyframes fl",".flame .fl{width:74px;height:74px;object-fit:contain;transform-origin:50% 100%;animation:fl 1.1s ease-in-out infinite alternate}@keyframes fl",s,count=1)
r(".stamps button{min-height:92px;",".stamps button{display:flex;align-items:center;justify-content:center;gap:12px;min-height:92px;"); r(".stamps button:active","#rf{position:relative}.stamps img{width:70px;height:70px}.slam{position:absolute;right:2%;top:-8px;width:118px;z-index:3;pointer-events:none;animation:slam .4s cubic-bezier(.2,1.6,.4,1) both}@keyframes slam{0%{transform:scale(2.6) rotate(18deg);opacity:0}60%{transform:scale(.93) rotate(-12deg);opacity:1}100%{transform:scale(1) rotate(-10deg)}}.stamps button:active")
r(".an svg{width:100%;height:clamp(64px,13vh,104px);display:block}",".an .pc{width:100%;height:clamp(64px,13.5vh,112px);object-fit:contain;display:block}")
r(".cue svg{width:52px;height:46px;display:block;margin:0 auto}",".cue .pc{width:100%;height:54px;object-fit:contain;display:block}")
r(".cap small{",""".scene{position:relative;border-radius:16px;overflow:hidden;aspect-ratio:16/9;max-height:min(47vh,440px);width:100%;background:#0b1824;margin-bottom:10px}.scene>img{width:100%;height:100%;object-fit:cover;display:block}.scene.low{max-height:27vh}.scene.low>img{object-position:50% 30%}.scene.run>img{animation:zoom 46s linear both}@keyframes zoom{to{transform:scale(1.16) translate(-1.5%,1%)}}
.sub0{position:absolute;left:0;right:0;bottom:0;min-height:42%;display:flex;align-items:flex-end;justify-content:center;padding:14px;background:linear-gradient(180deg,transparent,rgba(6,13,20,.88))}.spkr{display:flex;align-items:center;gap:12px;color:#fff;font-size:20px;font-weight:700;line-height:1.35;text-align:left;max-width:760px}.spkr img{width:74px;height:74px;object-fit:contain;flex:none;filter:drop-shadow(0 3px 8px #000)}.spkr small{display:block;font-family:var(--h);font-size:14.5px;color:var(--gold)}
.opt.tk{display:flex;flex-direction:column;align-items:center;gap:3px;text-align:center;padding:8px}.opt.tk img{width:52px;height:52px;object-fit:contain}.hi{width:50px;height:50px;object-fit:contain}
.won{display:flex;align-items:center;justify-content:center;gap:16px;margin-bottom:10px}.won>img{height:clamp(84px,17vh,140px);width:auto;animation:pop .5s cubic-bezier(.2,1.5,.4,1) both}.won .wide,.wide{height:auto;max-height:26vh;width:100%;object-fit:cover;border-radius:14px;display:block}@keyframes pop{from{transform:scale(.4);opacity:0}}
.spk{display:inline-block;vertical-align:middle;margin-right:10px}.spk img{width:38px;height:38px;display:block}.spk:hover img{filter:brightness(1.2)}
.peek{position:fixed;right:10px;bottom:26px;z-index:30;pointer-events:none;animation:peek 1.7s cubic-bezier(.2,1.3,.4,1) both}.peek img{height:clamp(92px,21vh,170px);filter:drop-shadow(0 8px 14px rgba(0,0,0,.55))}@keyframes peek{0%,100%{transform:translateY(130%)}18%,82%{transform:none}}
.snap{position:fixed;inset:0;z-index:55;display:grid;place-content:center;justify-items:center;gap:12px;pointer-events:none;background:radial-gradient(circle,rgba(6,12,18,.82),rgba(6,12,18,.35));animation:sn 2.7s both;color:#fff}.snap b{font-family:var(--h);font-size:25px;color:var(--gold);text-shadow:0 2px 10px #000}.lks{position:relative;width:min(56vw,250px);aspect-ratio:1;border-radius:20px;overflow:hidden;box-shadow:0 0 50px rgba(255,120,40,.5)}.lks img{position:absolute;inset:0;width:100%;height:100%}.lks img:nth-child(2){animation:heat .8s .15s both}.lks img:nth-child(3){animation:heat .12s .9s both}@keyframes heat{from{opacity:0}}@keyframes sn{0%,100%{opacity:0}10%,84%{opacity:1}}
.wp{width:44px;height:44px;object-fit:contain;float:right;margin:-3px -6px -3px 8px;animation:pop .4s both}.wpb{display:block;height:110px;margin:0 auto 6px;object-fit:contain}.twc{display:inline-flex;align-items:center;gap:10px;font-size:20px;background:var(--purple2);color:#fff;padding:6px 20px 6px 8px;border-radius:99px;animation:pop .4s both}.twc img{width:44px;height:44px}
.cap small{""")
r(".trs button{padding:8px 6px;",".trs button{display:flex;align-items:center;justify-content:center;gap:7px;padding:6px 6px;"); r(".trs button.on{",".trs img{width:32px;height:32px;object-fit:contain}.trs button.on{")
r(".beat b{display:block;",".beat>img{display:block;width:100%;height:44px;object-fit:cover;border-radius:8px;margin-bottom:5px}.beat b{display:block;")
r("place-items:center;flex:none;position:relative}.mic svg{width:32px;height:32px}","place-items:center;flex:none;position:relative;overflow:hidden}.mic img{width:100%;height:100%;transform:scale(1.16)}")
r(".an svg{height:clamp(46px,9.5vh,90px)}",".an .pc{height:clamp(46px,9.5vh,90px)}"); r(".cue svg{height:38px}",".cue .pc{height:42px}")
r(".flame .fl{width:50px;height:60px}",".flame .fl{width:58px;height:58px}.lk img{width:38px;height:38px}.lk+.lk::before{right:calc(50% + 18px);width:calc(100% - 36px);top:14px;height:9px;border-width:3px}#bg.clear{background:linear-gradient(180deg,rgba(8,16,26,.5),rgba(8,16,26,.8)),var(--cave) 60% center/cover}.home .art{visibility:visible}.home .art img{border-radius:16px;box-shadow:0 10px 30px #000}.trs img{width:26px;height:26px}.slam{width:88px}.stamps img{width:50px;height:50px}.spkr{font-size:15.5px;gap:8px}.spkr img{width:52px;height:52px}.sub0{padding:8px}.ib img,.top .ib img{width:34px;height:34px}.snap b{font-size:20px}")
r(".lk{font-size:0}.lk.on{font-size:12px}.lk svg{height:24px}",".lk{font-size:0}.lk.on{font-size:12px}")
r("(min-width:701px){.lk svg{height:22px}","(min-width:701px){.lk img{width:38px;height:38px}.lk+.lk::before{top:14px}")
r("max-width:330px;margin:0 auto}","max-width:420px;margin:0 auto}")
r("bottom:56px;transform","bottom:56px;transform") if 0 else None
s=s.replace("top:104px;transform","top:126px;transform").replace("height:clamp(250px,46vh,400px)","height:clamp(230px,42vh,400px)")
s+='''@media(max-height:800px) and (min-width:701px){.beat em{display:none}.beat.on em,.beat:focus-within em,.beat:hover em{display:block}.beat>img{height:34px}.beat textarea{height:44px}.arena{height:42vh}}
@media(max-width:700px){.beat>img{display:none}.scene{max-height:36vh}.scene.low{max-height:22vh}.opt.tk{font-size:14px;padding:6px 3px}.opt.tk img{width:40px;height:40px}.won>img{height:78px}.won h2{font-size:18px}.dial button{font-size:12px}.foot{padding-left:54px}.peek{bottom:44px;right:4px}.peek img{height:84px}.lk:last-child span{align-self:flex-end}.lk:first-child span{align-self:flex-start}}
'''
open(p,'w').write(s)
