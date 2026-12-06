'use strict';
(() => {
 const d=window.StartupIndustryData,s=document.getElementById('industry'), q=document.getElementById('industry-query'),results=document.getElementById('industry-matches'),status=document.getElementById('industry-status'), wrap=document.getElementById('industry-search');
 if(!d||!s||!q||!results||!status||!wrap)return;
 const en=document.documentElement.lang==='en', lang=en?1:0, byId=new Map(), groups={
  food:['飲食・食品','Food and drink'],service:['美容・生活サービス','Beauty and personal services'],lodging:['宿泊・旅行','Lodging and travel'],construction:['建設・不動産','Construction and real estate'],retail:['小売・製造','Retail and manufacturing'],education:['教育・子育て','Education and childcare'],business:['IT・専門サービス','IT and professional services'],health:['医療・福祉','Health and welfare'],transport:['運輸・その他','Transport and other'],other:['未定','Undecided']
 };
 const normalize=t=>String(t??'').normalize('NFKC').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').normalize('NFC').replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/[・･／/（）():：ー‐－-]/g,' ').trim();
 const plain=t=>normalize(t).replace(/\s/g,'');
 const create=(tag,text)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;return e};
 const groupMap=new Map(d.groups);
 const rules=window.StartupIndustryRules?.rules??{};
 const picks=d.choices.map(([category,key,ja,eng,aliases])=>({id:en&&key==='cafe'?'food':key,label:en?eng:ja,group:groups[category][lang],search:[ja,eng,aliases,groups[category][0],groups[category][1]],pick:true,reviewed:key==='cafe'||key==='construction'||!!rules[key]}));
 const codes=d.codes.map(([code,name,category,parent])=>({id:'jsic-'+code,label:name+'（'+code+'）',group:groupMap.get(category),search:[name,code,parent,groupMap.get(category)],pick:false,reviewed:false}));
 for(const item of [...picks,...codes]){
  item.normal=normalize(item.search.join(' '));item.compact=plain(item.search.join(' '));item.head=plain(item.label);
  byId.set(item.id,item);
 }
 const addOption=(list,item)=>{ const op=create('option',item.label+(item.reviewed?'':(en?' · Permit not assessed':'（許認可は未判定）')));op.value=item.id;list.append(op);return op; };
 const prev=s.value; s.replaceChildren();let group;
 for(const item of picks){if(group?.label!==item.group){group=create('optgroup');group.label=item.group;s.append(group);}addOption(group,item);}
 s.value=byId.has(prev)?prev:picks[0].id;
 const selected=()=>byId.get(s.value);
 const role=item=>item.reviewed?(en?'Published guidance':'公式案内あり'):(en?(item.pick?'Permit not assessed':'JSIC · Permit not assessed'):(item.pick?'許認可は未判定':'産業分類・許認可は未判定'));
 const put=item=>{
   if(!Array.from(s.options).some(x=>x.value===item.id)){
    for(const old of Array.from(s.options))if(!byId.get(old.value)?.pick)old.remove();
    addOption(s,item);
   }
   s.value=item.id;q.value='';refresh();s.focus();s.dispatchEvent(new Event('change',{bubbles:true}));
 };
 const refresh=()=>{
  results.replaceChildren();const typed=normalize(q.value), matched=typed?typed.split(/\s+/).filter(Boolean):[];
  const cur=selected(), selection=(en?'Selected: ':'選択中：')+(cur?.label??'');
  if(!matched.length){status.textContent=selection+(cur?' ／ '+role(cur):'');return;}
  const score=i=>i.head===plain(typed)?0:i.head.includes(plain(typed))?1:2;
  const hits=[...picks,...codes].filter(i=>matched.every(m=>i.normal.includes(m)||i.compact.includes(plain(m))));hits.sort((a,b)=>Number(b.pick)-Number(a.pick)||score(a)-score(b));
  const limit=16;
  if(!hits.length){status.textContent=(en?'No match. Try fewer words or choose Other or undecided. ':'見つかりません。短い言葉で検索するか「その他・未定」を選んでください。 ')+selection;return;}
  const chunks=hits.slice(0,limit);
  status.textContent=(en?hits.length+' matches; showing '+chunks.length+'. ':hits.length+'件一致、'+chunks.length+'件表示。 ')+selection;
  for(const item of chunks){const b=create('button');b.type='button';b.className='industry-choice';b.append(create('strong',item.label),create('small',item.group+' · '+role(item)));b.addEventListener('click',()=>put(item));results.append(b);}
 };
 s.addEventListener('change',()=>{refresh();s.dispatchEvent(new CustomEvent('startup:industry',{bubbles:true}));});
 q.addEventListener('input',refresh);
 q.addEventListener('keydown',e=>{if(e.isComposing)return;if(e.key==='Enter'){e.preventDefault();results.querySelector('button')?.click();}else if(e.key==='ArrowDown'&&results.firstElementChild){e.preventDefault();results.firstElementChild.focus();}else if(e.key==='Escape'){q.value='';refresh();}});
 s.form?.addEventListener('reset',()=>{setTimeout(()=>{s.value=picks[0].id;for(const old of Array.from(s.options))if(!byId.get(old.value)?.pick)old.remove();q.value='';refresh();s.dispatchEvent(new CustomEvent('startup:industry',{bubbles:true}));},0);});
 window.StartupIndustry={selected, reset:()=>{s.value=picks[0].id;q.value='';refresh();}};
 wrap.hidden=false;refresh();
})();
