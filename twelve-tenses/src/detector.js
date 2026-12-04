/* ---------- TENSE DETECTOR (MYALM L15) : finds the 12 tenses in spoken text ---------- */
const TZ=(()=>{
const IRR='be was were been|begin began begun|break broke broken|bring brought brought|build built built|buy bought bought|catch caught caught|choose chose chosen|come came come|do did done|draw drew drawn|dream dreamt dreamt|drink drank drunk|drive drove driven|eat ate eaten|fall fell fallen|feel felt felt|fight fought fought|find found found|fly flew flown|forget forgot forgotten|forgive forgave forgiven|freeze froze frozen|get got gotten|give gave given|go went gone|grow grew grown|have had had|hear heard heard|hide hid hidden|hold held held|keep kept kept|know knew known|lead led led|learn learnt learnt|leave left left|lend lent lent|lie lay lain|lose lost lost|make made made|mean meant meant|meet met met|pay paid paid|ride rode ridden|ring rang rung|rise rose risen|run ran run|say said said|see saw seen|sell sold sold|send sent sent|shake shook shaken|shine shone shone|shoot shot shot|show showed shown|sing sang sung|sink sank sunk|sit sat sat|sleep slept slept|speak spoke spoken|spend spent spent|stand stood stood|steal stole stolen|stick stuck stuck|swim swam swum|take took taken|teach taught taught|tear tore torn|tell told told|think thought thought|throw threw thrown|understand understood understood|wake woke woken|wear wore worn|win won won|write wrote written|become became become|bite bit bitten|blow blew blown|feed fed fed|bend bent bent|build built built|burn burnt burnt|deal dealt dealt|dig dug dug|hang hung hung|light lit lit|seek sought sought|slide slid slid|spin spun spun|split split split|strike struck struck|swear swore sworn|sweep swept swept|weep wept wept|withdraw withdrew withdrawn|overcome overcame overcome|undergo underwent undergone|upset upset upset|cut cut cut|put put put|let let let|hit hit hit|set set set|cost cost cost|hurt hurt hurt|shut shut shut|quit quit quit|spread spread spread|read read read|bet bet bet|forbid forbade forbidden|mistake mistook mistaken|prove proved proven|show showed shown';
const BASE=new Set(),PAST=new Set(),PART=new Set(),AMB=new Set();
IRR.split('|').forEach(x=>{const [b,p,pp]=x.split(' ');BASE.add(b);PAST.add(p);PART.add(pp);if(b===p)AMB.add(b)});
['gone','been','done','seen','had'].forEach(w=>PART.add(w));
const EDX=new Set('need feed seed bed red speed indeed shed bleed breed proceed succeed exceed weed greed deed embed sled led fled bred wed hundred sacred naked wicked kindred beloved'.split(' '));
const ADJED=new Set('tired excited interested bored scared worried surprised married confused amazed annoyed pleased relaxed shocked stressed frightened embarrassed disappointed satisfied exhausted ashamed'.split(' '));
const INGX=new Set('thing things nothing something anything everything morning mornings evening evenings king kings ring rings spring string strings wing wings ceiling during sibling siblings wedding weddings pudding darling bring sing sting swing cling fling wring ding ping bling amazing interesting boring exciting surprising annoying confusing embarrassing frightening shocking relaxing inspiring terrifying charming disappointing exhausting satisfying tiring worrying fascinating amusing challenging encouraging depressing outstanding stunning'.split(' '));
const ADV=new Set('not never ever just already still always really also probably definitely actually finally recently even often usually sometimes completely totally honestly seriously maybe only all both certainly hopefully surely soon now then today yet again constantly secretly literally basically quietly suddenly slowly quickly almost nearly hardly rarely seldom truly simply barely so too very'.split(' '));
const PRON=new Set('i you he she it we they'.split(' '));
const THIRD=new Set('he she it'.split(' '));
const NSUBJ=new Set('people everyone everybody nobody someone somebody anyone anybody'.split(' '));
const DET=new Set('my your his her our their the this that these those a an some many most every each no'.split(' '));
const MODAL=new Set('would could should might must may can shall'.split(' '));
const AUX=new Set('will had have has am is are was were do does did be being been would could should might must may can shall going'.split(' '));
const FUNC=new Set([...AUX,...DET,...PRON,...'to of and or but if so because that which who what when where why how than then there here in on at for with about from by as into like just not no yes very too me him us them it its me myself yourself free own power'.split(' ')]);
const PLACE=new Set('the a an my your his her our their school work bed church university college market park basra baghdad home sleep'.split(' '));
const isIng=w=>w&&w.length>=5&&w.endsWith('ing')&&!INGX.has(w);
const isEd=w=>w&&w.length>=4&&w.endsWith('ed')&&!EDX.has(w);
const isV3=w=>!!w&&(PART.has(w)||isEd(w)||w==='learned'||w==='dreamed'||w==='burned');
const isV2=w=>!!w&&(PAST.has(w)||isEd(w))&&!AMB.has(w);
const isBase=w=>!!w&&!FUNC.has(w)&&!isIng(w)&&!/^\d/.test(w);
const NAMES={ps:'Present Simple',pc:'Present Continuous',pp:'Present Perfect',ppc:'Present Perfect Continuous',as:'Past Simple',ac:'Past Continuous',ap:'Past Perfect',apc:'Past Perfect Continuous',fs:'Future Simple',fc:'Future Continuous',fp:'Future Perfect',fpc:'Future Perfect Continuous'};
function expand(t){let s=' '+String(t).toLowerCase().replace(/[’‘`´]/g,"'").replace(/[–—-]/g,' ').replace(/[^a-z0-9' ]+/g,' ').replace(/\s+/g,' ')+' ';
 s=s.replace(/ won't /g,' will not ').replace(/ can't /g,' can not ').replace(/ cannot /g,' can not ').replace(/ shan't /g,' shall not ').replace(/ ain't /g,' is not ')
  .replace(/n't /g,' not ').replace(/ gonna /g,' going to ').replace(/ wanna /g,' want to ').replace(/ gotta /g,' have to ')
  .replace(/'m /g,' am ').replace(/'re /g,' are ').replace(/'ve /g,' have ').replace(/'ll /g,' will ');
 s=s.replace(/(\w+)'d /g,'$1 _D ').replace(/ (he|she|it|that|there|what|who|where|everyone|nobody|someone|everything|nothing|life|this) ?'s /g,' $1 _S ');
 s=s.replace(/'s /g,' ').replace(/'/g,'');
 const T=s.trim().split(' ').filter(Boolean);
 for(let i=0;i<T.length;i++){if(T[i]!=='_D'&&T[i]!=='_S')continue;let j=i+1;while(j<T.length&&ADV.has(T[j]))j++;const w=T[j];
  if(T[i]==='_D')T[i]=(w==='been'||(isV3(w)&&!BASE.has(w)))?'had':'would';
  else T[i]=(w==='been'||(w&&isV3(w)&&!ADJED.has(w)&&w!=='had'))?'has':'is'}
 return T}
function detect(text){const W=expand(text),out=[];const used=new Array(W.length).fill(false);
 const skip=j=>{while(j<W.length&&ADV.has(W[j]))j++;return j};
 // subject right after an auxiliary (questions): pronoun, determiner+noun(+noun), people-words
 const inv=j=>{if(PRON.has(W[j])||NSUBJ.has(W[j]))return j+1;if(DET.has(W[j])&&W[j+1]&&!FUNC.has(W[j+1])&&!ADV.has(W[j+1])){return (W[j+2]&&!FUNC.has(W[j+2])&&!ADV.has(W[j+2])&&!isIng(W[j+2])&&!isV3(W[j+2])&&!/s$/.test(W[j+1]))?j+3:j+2}return j};
 const subjBefore=i=>{const p=W[i-1];if(!p)return false;if(PRON.has(p)||NSUBJ.has(p))return true;let k=i-1;while(k>=0&&ADV.has(W[k]))k--;const q=W[k];if(q&&(PRON.has(q)||NSUBJ.has(q)))return true;if(q&&!FUNC.has(q)&&W[k-1]&&(DET.has(W[k-1])||!FUNC.has(W[k-1])))return true;if(q&&!FUNC.has(q)&&/^[a-z]+s$/.test(q))return true;return false};
 const add=(code,a,b)=>{for(let x=a;x<=b;x++)used[x]=true;out.push({t:code,name:NAMES[code],phrase:W.slice(a,b+1).join(' '),i:a})};
 for(let i=0;i<W.length;i++){if(used[i])continue;const w=W[i];let j,k,m;
  const after=(x)=>{let y=skip(x);const z=inv(y);if(z!==y)y=skip(z);return y};
  const prevModal=()=>{let k=i-1;while(k>=0&&ADV.has(W[k]))k--;return k>=0&&MODAL.has(W[k])};
  if(w==='will'){const pv=W[i-1];if(pv==='free'||pv==='own'||pv==='good'||pv==='the'||pv==='my'||pv==='your'||pv==='his'||pv==='her'||pv==='their'||pv==='our'||pv==='a'||pv==='of'||pv==='strong'||pv==='political')continue;
   j=after(i+1);const x=W[j];
   if(x==='have'){k=skip(j+1);if(W[k]==='been'){m=skip(k+1);if(isIng(W[m])){add('fpc',i,m);i=m;continue}add('fp',i,k);i=k;continue}if(isV3(W[k])){add('fp',i,k);i=k;continue}add('fs',i,j);i=j;continue}
   if(x==='be'){k=skip(j+1);if(isIng(W[k])&&W[k]!=='being'){add('fc',i,k);i=k;continue}add('fs',i,j);i=j;continue}
   if(isBase(x)||(x&&!AUX.has(x)&&!DET.has(x)&&x!=='to'&&x!=='of'&&x!=='is'&&x!=='and')){if(x&&x!=='power'){add('fs',i,j);i=j;continue}}
   continue}
  if(w==='had'){if(prevModal())continue;j=after(i+1);const x=W[j];
   if(x==='been'){k=skip(j+1);if(isIng(W[k])){add('apc',i,k);i=k;continue}add('ap',i,j);i=j;continue}
   if(x==='to'){add('as',i,i);continue}
   if(isV3(x)&&x!=='had'||(x==='had'&&W[j+1]&&!isV3(W[j+1]))){add('ap',i,j);i=j;continue}
   if(x==='had'){add('ap',i,j);i=j;continue}
   add('as',i,i);continue}
  if(w==='have'||w==='has'){if(prevModal())continue;const pv=W[i-1];j=after(i+1);const x=W[j];
   if(x==='been'){k=skip(j+1);if(isIng(W[k])){add('ppc',i,k);i=k;continue}add('pp',i,j);i=j;continue}
   if(x==='to'){add('ps',i,i);continue}
   if(x==='got'){add('ps',i,j);i=j;continue}
   if(isV3(x)&&!(DET.has(W[j-1])&&j-1>i)){add('pp',i,j);i=j;continue}
   if(subjBefore(i)||j>i+1&&inv(skip(i+1))!==skip(i+1)){add('ps',i,i);continue}
   if(pv==='to'||pv==='will')continue;add('ps',i,i);continue}
  if(w==='am'||w==='is'||w==='are'){j=after(i+1);const x=W[j];
   if(x==='going'&&W[j+1]==='to'&&W[j+2]&&!PLACE.has(W[j+2])){add('fs',i,j+2);i=j+2;continue}
   if(isIng(x)){add('pc',i,j);i=j;continue}
   add('ps',i,i);continue}
  if(w==='was'||w==='were'){j=after(i+1);const x=W[j];
   if(x==='going'&&W[j+1]==='to'){add('ac',i,j);i=j;continue}
   if(isIng(x)){add('ac',i,j);i=j;continue}
   add('as',i,i);continue}
  if(w==='do'||w==='does'){const pv=W[i-1];const sb=subjBefore(i);j=skip(i+1);const z=inv(j);
   if(sb){k=skip(i+1);if(isBase(W[k])||W[k]==='not'){add('ps',i,k);i=k;continue}if(!W[k]||FUNC.has(W[k])){add('ps',i,i);continue}add('ps',i,i);continue}
   if(z!==j){k=skip(z);add('ps',i,Math.min(k,W.length-1));i=k;continue}
   continue}
  if(w==='did'){const sb=subjBefore(i);j=skip(i+1);const z=inv(j);if(sb||z!==j){k=skip(z!==j?z:j);add('as',i,Math.min(k,W.length-1));i=k;continue}continue}
  // bare "been + ing" after a pronoun (speech engines often drop 've)
  if(w==='been'&&PRON.has(W[i-1])&&isIng(W[skip(i+1)])){k=skip(i+1);add('ppc',i,k);i=k;continue}
  // subject + lexical verb
  const two=(DET.has(w)&&W[i+1]&&!FUNC.has(W[i+1]))?2:0;
  if(PRON.has(w)||NSUBJ.has(w)||two){const s0=two?i+2:i+1;j=skip(s0);const x=W[j];if(!x)continue;
   if(two&&x&&!FUNC.has(x)&&W[j+1]&&(AUX.has(W[j+1])||ADV.has(W[j+1]))){continue}
   if(AUX.has(x)||MODAL.has(x)||x==='to')continue;
   if(isV2(x)){if(two&&!/(ed)$/.test(x)&&!PAST.has(x))continue;add('as',j,j);i=j;continue}
   const third=THIRD.has(w)||two||NSUBJ.has(w)&&w!=='people';
   if(third&&/[a-z]s$/.test(x)&&!FUNC.has(x)&&x.length>2&&!/ss$/.test(x)){add('ps',j,j);i=j;continue}
   if(!third&&(BASE.has(x)||AMB.has(x)||(isBase(x)&&!/ly$/.test(x)&&!/s$/.test(x)&&x.length>1&&!ADJED.has(x)))&&(w!=='people'||!DET.has(x))){if(two)continue;add('ps',j,j);i=j;continue}
   if(third&&BASE.has(x)&&!two){add('ps',j,j);i=j;continue}
  }}
 return out}
function names(list){return [...new Set(list.map(x=>x.t))]}
function bonus(text){const W=expand(text);const b=[];if(W.includes('would'))b.push('would (conditional)');if(/\bused to\b/.test(W.join(' ')))b.push('used to');return b}
/* tense named by voice: "past perfect continuous", "simple past", "present progressive"... */
function fromName(t){const s=' '+String(t).toLowerCase().replace(/passed|pass /g,'past ').replace(/progressive|continues|continue|continual/g,'continuous').replace(/perfectly|perfecto/g,'perfect')+' ';
 const tm=/past|previous/.test(s)?'a':/present|presents/.test(s)?'p':/future|futures|will/.test(s)?'f':null;if(!tm)return null;
 const pf=/perfect/.test(s),ct=/continuous|ing\b/.test(s);return tm+(pf&&ct?'pc':pf?'p':ct?'c':'s')}
return {detect,names,expand,NAMES,bonus,fromName}})();
if(typeof module!=='undefined')module.exports=TZ;
