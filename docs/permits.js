'use strict';
(() => {
const en=document.documentElement.lang==='en', lang=en?1:0;
const $=id=>document.getElementById(id);
const {choices}=window.StartupIndustryData;
const {rules,sources}=window.StartupIndustryRules;
const cat={food:['飲食・食品','Food and drink'],service:['美容・生活サービス','Beauty and personal services'],lodging:['宿泊・旅行','Lodging and travel'],construction:['建設・不動産','Construction and real estate'],retail:['小売・製造','Retail and manufacturing'],education:['教育・子育て','Education and childcare'],business:['IT・専門サービス','IT and professional services'],health:['医療・福祉','Health and welfare'],transport:['運輸・その他','Transport and other']};
const build=(tag,h)=>{const el=document.createElement(tag);if(h)el.textContent=h;return el};
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/[ー・（）()]/g,' ').replace(/\s+/g,'');
const core={
 cafe:{ja:['飲食店営業許可を確認','店内で調理・提供','物件契約・工事の前に相談','施設を管轄する保健所など','通常の店内調理・提供は飲食店営業許可を受けてから開始。持ち帰りや製造卸売、深夜の酒類提供・接待もする場合は、それぞれの手続を確認。'],en:['Check the food-service permit','On-site cooking and service','Consult before lease or works','Public health centre for the premises','Obtain permission before trading. Check separate rules for takeaway production, wholesale, late-night alcohol and customer entertainment.'],sources:['industryFood','industryFoodLaw','night']},
 construction:{ja:['建設業許可の要否を確認','工事の内容・請負額による','契約・受注の前','都道府県または国土交通省','軽微な工事のみの例外があります。工事の種類・請負金額等を確認。電気工事業の登録・届出や、解体工事業の登録等は別に確認。'],en:['Check construction contractor licensing','Depends on work and contract value','Before contracting','Prefecture or MLIT','Check the statutory exemption for minor work against the trade and contract value. Electrical and demolition registration use separate rules.'],sources:['constructionCore','electric','demo']}
};
const extra={constructionCore:['国土交通省：建設業の許可','MLIT · Construction industry licences','https://www.mlit.go.jp/totikensangyo/const/1_6_bt_000080.html']};
const input=$('permit-query'),group=$('permit-category'),results=$('permit-cards'),count=$('permit-count');
for(const [key,label] of Object.entries(cat)){const option=build('option',label[lang]);option.value=key;group.append(option)}
function render(){
 const terms=input.value.trim().split(/\s+/).filter(Boolean).map(norm).filter(Boolean);
 const rows=choices.filter(([category,key,ja,eng,aliases])=>{
  const route=rules[key]??core[key];
  if(!route||group.value&&group.value!==category)return false;
  const text=norm([ja,eng,aliases,...route.ja,...route.en].join(' '));
  return terms.every(t=>text.includes(t));
 });
 count.textContent=en?rows.length+' activities':rows.length+'件の営業形態';
 results.replaceChildren(...rows.map(([category,key,ja,eng])=>{
  const route=rules[key]??core[key];
  const [title,status,when,office,desc]=route[en?'en':'ja'];
  const a=build('article');a.className='sf-card';a.dataset.permit=key;
  const tags=build('div');tags.className='sf-card-tags';
  for(const label of [cat[category][lang],status]){const tag=build('span',label);tag.className='sf-tag';tags.append(tag)}
  const h=build('h3',en?eng:ja);
  const links=build('div');links.className='sf-card-links';
  for(const key of route.sources){const [j,e,url]=sources[key]??extra[key];const link=build('a',en?e:j);link.href=url;link.target='_blank';link.rel='noopener noreferrer';links.append(link)}
  a.append(tags,h,build('strong',title),build('p',desc),build('p',(en?'When: ':'時期：')+when),build('p',(en?'Contact: ':'窓口：')+office),links);
  return a;
 }));
 if(!rows.length)results.append(build('p',en?'No matching activity. Try a shorter term.':'該当する営業形態がありません。短い言葉でも検索してください。'));
}
input.addEventListener('input',render);group.addEventListener('change',render);$('permit-filter').addEventListener('submit',e=>{e.preventDefault();render()});render();
})();
