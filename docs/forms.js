'use strict';
(() => {
const verified = '2026-11-25';
const jurisdiction = {national:'国',pref:'都道府県',city:'市町村'};
const areas = {aichi:'愛知県',seto:'瀬戸市',tsushima:'津島市',kasugai:'春日井市',ama:'あま市',nagoya:'名古屋市'};
const topics = {start:'個人の開業',corporate:'法人設立・異動',permit:'許認可',employment:'雇用・労働',support:'創業支援・証明書',grant:'創業補助金'};
const blank = {
  title:'',level:'national',area:'',agency:'',topic:'',industry:'common',kind:'公式案内',url:'',file:'',related:'',relatedLabel:'',detail:'',terms:'',
};
const rows = [
{title:'個人事業の開業・廃業等届出書',agency:'国税庁',topic:'start',url:'https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/shinkoku/annai/04.htm',file:'https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/shinkoku/pdf/r06/05.pdf',related:'https://www.e-tax.nta.go.jp/tetsuzuki/shinsei/shinsei01_1.htm',relatedLabel:'e-Taxの対応手続一覧',detail:'個人事業を始めるときなどの国税の届出。公式案内に作成方法と記載要領があります。',terms:'開業届 所得税 イータックス 税務署'},
{title:'法人設立届出書',agency:'国税庁',topic:'corporate',url:'https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/hojin/annai/1554_2.htm',file:'https://www.nta.go.jp/law/tsutatsu/kobetsu/hojin/010705/pdf/HOZ600.pdf',related:'https://www.e-tax.nta.go.jp/e-taxsoftweb/e-taxsoftweb_hojin.htm',relatedLabel:'e-Taxの法人設立・異動案内',detail:'内国普通法人等の設立に関する国税の届出。県税・法人市民税の様式とは別です。',terms:'会社設立 法人税 イータックス 税務署'},
{title:'申請・届出手続（申告所得税関係）',agency:'国税庁・e-Tax',topic:'start',kind:'公式一覧',url:'https://www.e-tax.nta.go.jp/tetsuzuki/shinsei/shinsei01_1.htm',detail:'個人事業の開業届出、青色申告承認申請など、e-Taxで扱う手続を確認する一覧です。',terms:'開業届 青色事業 イータックス 税務署'},
{title:'建設業の許可申請書及び添付書類',agency:'国土交通省',topic:'permit',industry:'construction',url:'https://www.mlit.go.jp/totikensangyo/const/1_6_bt_000086.html',file:'https://www.mlit.go.jp/totikensangyo/const/content/002023870.pdf',detail:'申請書・添付書類・記載要領をまとめたPDF。提出する許可行政庁の案内も確認してください。',terms:'建設業許可 建設工事 大臣許可 第1号'},
{title:'雇用保険適用事業所設置届',agency:'厚生労働省・ハローワーク',topic:'employment',kind:'公式帳票作成案内',url:'https://hoken.hellowork.mhlw.go.jp/static/koyohoteki_setchi.html',related:'https://hoken.hellowork.mhlw.go.jp/static/ichiran.html',relatedLabel:'ハローワークの帳票一覧',detail:'事業所の設置届の作成・印刷方法は公式案内で確認してください。',terms:'採用 雇い入れ 雇用保険 設置届'},
{title:'雇用保険被保険者資格取得届',agency:'厚生労働省・ハローワーク',topic:'employment',kind:'公式一覧',url:'https://hoken.hellowork.mhlw.go.jp/static/ichiran.html',detail:'公式帳票一覧の「被保険者に関する手続き」から該当する帳票を選びます。',terms:'採用 雇い入れ 加入 被保険者'},
{title:'労働条件通知書（モデル様式）',agency:'厚生労働省',topic:'employment',kind:'公式一覧',url:'https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/roudoukijunkankei.html',detail:'一般労働者、短時間労働者、建設労働者など、条件に合うモデル様式を選ぶページです。',terms:'採用 労働契約 労働条件 通知書'},
{title:'法人設立・事務所等設置報告書',level:'pref',area:'aichi',agency:'愛知県',topic:'corporate',url:'https://www.pref.aichi.jp/soshiki/zeimu/0000041892.html',file:'https://www.pref.aichi.jp/uploaded/attachment/360011.pdf',detail:'県税の報告書です。Excel版や記載要領、管轄県税事務所は公式案内にあります。',terms:'会社設立 法人県民税 法人事業税'},
{title:'開業（廃業）事務所等設置（移転・廃止）報告書',level:'pref',area:'aichi',agency:'愛知県',topic:'start',url:'https://www.pref.aichi.jp/soshiki/zeimu/0000041887.html',file:'https://www.pref.aichi.jp/uploaded/attachment/358698.pdf',detail:'個人事業税に関する県の報告書です。国税庁の開業届とは別です。',terms:'開業届 個人事業税 県税'},
{title:'建設業許可申請手引・様式ダウンロード',level:'pref',area:'aichi',agency:'愛知県',topic:'permit',industry:'construction',kind:'公式一覧',url:'https://www.pref.aichi.jp/site/kensetsugyo-fudosangyo/dl-page-kyoka.html',detail:'愛知県の手引き、許可申請書、添付書類、県独自様式などの配布ページです。',terms:'建設業許可 知事許可 工事 建設'},
{title:'営業許可申請書・届出書（新規、継続）',level:'pref',area:'aichi',agency:'愛知県',topic:'permit',industry:'food',url:'https://www.pref.aichi.jp/site/gyoute/2040.html',detail:'食品営業許可の県公式案内です。「申請方法」の様式欄にExcel版が掲載されています。施設を管轄する保健所をご確認ください。',terms:'食品営業許可 飲食店 カフェ キッチンカー 食品衛生 保健所'},
{title:'法人市民税設立等異動申告書',level:'city',area:'seto',agency:'瀬戸市',topic:'corporate',url:'https://www.city.seto.aichi.jp/docs/2010/11/10/01505/index.html',detail:'法人市民税の届出。ページ内の「ダウンロード」に、公式の「法人設立・異動申告書」があります。',terms:'せと セト SETO 市民税 会社設立 法人設立'},
{title:'法人設立・開設届',level:'city',area:'tsushima',agency:'津島市',topic:'corporate',url:'https://www.city.tsushima.lg.jp/kurashi/zeikin/shizei/houjinshiminzei/houjintodokedesyo.html',file:'https://www.city.tsushima.lg.jp/kurashi/zeikin/shizei/houjinshiminzei/houjintodokedesyo.files/houjin_seturitu_R3.4.1.pdf',detail:'津島市の法人市民税の届出。市の公式案内で添付書類や提出方法を確認できます。',terms:'つしま ツシマ TSUSHIMA 会社設立 法人市民税'},
{title:'個人事業者開設等申告書',level:'city',area:'tsushima',agency:'津島市',topic:'start',url:'https://www.city.tsushima.lg.jp/kurashi/zeikin/shizei/houjinshiminzei/houjintodokedesyo.html',detail:'市の様式ページの「個人事業者開設等申告書」から開きます。国や県の様式とは別です。',terms:'つしま ツシマ TSUSHIMA 開業届 個人事業'},
{title:'法人等設立・異動申告書',level:'city',area:'kasugai',agency:'春日井市',topic:'corporate',url:'https://www.city.kasugai.lg.jp/kurashi/1027725/shinsei/shinsei/zeikin/houjinsetsuritsu.html',file:'https://www.city.kasugai.lg.jp/_res/projects/default_project/_page_/001/009/659/2-202104houjinsetsuritsuidotodokedesho.pdf',detail:'春日井市の法人市民税の届出。公式案内にはExcel版もあります。',terms:'かすがい カスガイ KASUGAI 会社設立 法人市民税'},
{title:'創業促進支援補助金：交付申請書・事業計画書・実績報告書',level:'city',area:'ama',agency:'あま市 商工観光課',topic:'grant',kind:'公式様式一覧（Word）',url:'https://www.city.ama.aichi.jp/bussiness/sangyo/1003795/1010256.html',related:'https://www.city.ama.aichi.jp/_res/projects/default_project/_page_/001/010/256/yokou414.pdf',relatedLabel:'交付要綱（PDF）',detail:'開業前の申請が必要。市の公式案内から様式第1号・第2号・第7号などを取得できます。',terms:'あまし あま市 甚目寺 七宝 美和 創業 補助金 開業 事業計画 AMA創業塾'},
{title:'創業支援補助金（商工会費）：交付申請書',level:'city',area:'ama',agency:'あま市 商工観光課',topic:'grant',kind:'公式案内・申請様式（Word）',url:'https://www.city.ama.aichi.jp/bussiness/sangyo/1003795/1003798.html',related:'https://www.city.ama.aichi.jp/_res/projects/default_project/_page_/001/003/798/youkou2.0.pdf',relatedLabel:'交付要綱（PDF）',detail:'創業促進支援補助金とは別。市の「証明を受けることのメリット」内、あま市創業支援補助金の申請様式です。',terms:'あまし あま市 甚目寺 七宝 美和 創業 補助金 商工会 会費'},
{"title":"法人市民税：法人の新設・廃止申告書","level":"city","area":"nagoya","agency":"名古屋市","topic":"corporate","industry":"common","kind":"公式案内・様式","url":"https://www.city.nagoya.jp/jigyou/zei/1037360/1011928/1011930.html","detail":"法人市民税の市の配布ページです。「法人の新設・廃止申告書」の様式や説明を確認できます。","terms":"名古屋 なごや NAGOYA 法人設立 会社設立 市民税"},
{"title":"食品営業許可申請書","level":"city","area":"nagoya","agency":"名古屋市","topic":"permit","industry":"food","kind":"公式案内・様式","url":"https://www.city.nagoya.jp/kenkofukushi/eisei/1014927/1015056/1015059/1015064.html","detail":"新規の営業許可。施設の所在地を管轄する保健センターへ、工事前の相談・様式・添付書類を確認します。","terms":"名古屋 なごや NAGOYA カフェ 飲食店 キッチンカー 保健センター"},
{"title":"食品営業届出書","level":"city","area":"nagoya","agency":"名古屋市","topic":"permit","industry":"food","kind":"公式案内・様式","url":"https://www.city.nagoya.jp/kenkofukushi/eisei/1014927/1015056/1015059/1015063.html","detail":"営業許可とは別の営業届出。業種・食品に応じ、届出対象かを保健センターへ確認します。","terms":"名古屋 なごや NAGOYA 飲食 食品衛生 営業届"},
{"title":"防火対象物使用開始届","level":"city","area":"nagoya","agency":"名古屋市","topic":"permit","industry":"common","kind":"公式案内・様式","url":"https://www.city.nagoya.jp/bousai/shoubou/1013208/1011202/1011392/1011398.html","detail":"市の消防関係様式。施設の管轄消防署へ提出の要否、期限や添付資料を確認します。","terms":"名古屋 なごや NAGOYA 消防 防火 店舗 事務所 届出"},
{"title":"特定創業支援等事業を受けたことの証明申請書","level":"city","area":"nagoya","agency":"名古屋市","topic":"support","industry":"common","kind":"公式案内・様式","url":"https://www.city.nagoya.jp/jigyou/sangyou/1026356/1035070/1026821/1026822.html","detail":"認定された支援を受けた方の証明書の手続きです。証明書は補助金そのものではありません。","terms":"名古屋 なごや NAGOYA 創業 証明 書式 登録免許税"},
{"title":"クリーニング所開設届","level":"city","area":"nagoya","agency":"名古屋市","topic":"permit","industry":"common","kind":"公式案内・様式","url":"https://www.city.nagoya.jp/jigyou/eisei/1034658/1011434/1033961.html","detail":"店や取次所の形態に応じた開設手続きです。設備の使用前の検査等を確認します。","terms":"名古屋 なごや NAGOYA 洗濯 取次 ドライクリーニング"},
{"title":"施術所の開設届（あん摩・はり・きゅう・柔道整復）","level":"city","area":"nagoya","agency":"名古屋市","topic":"permit","industry":"common","kind":"公式案内・様式","url":"https://www.city.nagoya.jp/jigyou/eisei/1034658/1011504/","detail":"資格・営業形態に応じた施術所の公式様式一覧。営業場所の保健センターへ確認します。","terms":"名古屋 なごや NAGOYA 鍼灸 接骨 整骨 マッサージ 施術所"},
{"title":"薬局開設許可申請書","level":"city","area":"nagoya","agency":"名古屋市","topic":"permit","industry":"common","kind":"公式案内・様式","url":"https://www.city.nagoya.jp/jigyou/eisei/1034658/1011523/1011524.html","detail":"薬局の開設許可の申請案内と書類。店舗販売業や医療機器販売は別手続きです。","terms":"名古屋 なごや NAGOYA 調剤 薬局 薬 医薬品"},
].map(row=>({...blank,...row,verified}));
const $=id=>document.getElementById(id);
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e;};
const link=(url,label,cls='')=>{const a=el('a',label,cls);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;};
const norm=text=>text.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/[・()（）]/g,' ');
function card(row){
 const a=el('article','','sf-card');a.dataset.agency=row.agency;
 const header=el('div','','sf-card-tags');
 header.append(el('span',jurisdiction[row.level],'sf-tag'),el('span',row.industry==='food'?'飲食・食品':row.industry==='construction'?'建設業':topics[row.topic],'sf-tag sf-tag-neutral'));
 const source=el('p',row.agency+' ｜ 確認日：','sf-meta');const date=el('time',row.verified);date.dateTime=row.verified;source.append(date);
 const links=el('div','','sf-card-links');
 if(row.file)links.append(link(row.file,'公式様式PDF','sf-button sf-primary'));
 links.append(link(row.url,row.kind,'sf-button'));
 if(row.related)links.append(link(row.related,row.relatedLabel));
 a.append(header,el('h3',row.title),el('p',row.detail),source,links);return a;
}
const q=$('forms-query'),level=$('forms-level'),region=$('forms-region'),topic=$('forms-topic'),industry=$('forms-industry'),filter=$('forms-filter');
const cards=$('forms-cards'),info=$('forms-info');
function render(){
 const words=norm(q.value).trim().split(/\s+/).filter(Boolean);
 const found=rows.filter(row=>{
  if(level.value&&row.level!==level.value)return false;
  if(region.value&&(region.value==='aichi'?!row.area:row.area!==region.value))return false;
  if(topic.value&&row.topic!==topic.value)return false;
  if(industry.value&&row.industry!=='common'&&row.industry!==industry.value)return false;
  const st=norm([row.title,row.agency,areas[row.area]||'',row.level==='national'?'国 全国':jurisdiction[row.level]+' 愛知県',topics[row.topic],row.detail,row.terms].join(' '));
  return words.every(w=>st.includes(w));
 });
 info.textContent=found.length+'件 ／ 収録 '+rows.length+'件';
 cards.replaceChildren(...found.map(card));
 if(!found.length)cards.append(el('p','収録資料の中に一致する様式がありません。条件を減らすか、提出先の公式サイトをご確認ください。','sf-empty'));
}
filter.addEventListener('submit',e=>{e.preventDefault();render();$('forms-findings').focus();});
filter.addEventListener('reset',()=>setTimeout(render,0));
q.addEventListener('input',render);
for(const f of [level,region,topic,industry])f.addEventListener('change',()=>{
 if(f===level&&level.value==='national')region.value='';
 render();
});
function selectArea(area){
 region.value=area;level.value='city';q.value='';topic.value='';industry.value='';render();
 const target=$('forms-findings');target.focus();target.scrollIntoView?.({block:'start'});
}
for(const e of document.querySelectorAll('button[data-area]'))e.addEventListener('click',()=>selectArea(e.dataset.area));
// Public basemap only; tile coordinates and city markers are fixed to the covered municipalities.
const declaredAreas=[
 ['tsushima',35.177,136.741],['ama',35.172,136.802],['nagoya',35.1815,136.9066],['kasugai',35.247,136.972],['seto',35.224,137.084],
];
const bounds={width:768,height:330},baseZoom=11;
let zoom=baseZoom;
function geo(lat,lon){const extent=256*2**zoom,m=Math.sin(lat*Math.PI/180);return [(lon+180)/360*extent,(.5-Math.log((1+m)/(1-m))/(4*Math.PI))*extent];}
const view=$('forms-map-view');
let mapBuilt=false, center=geo(35.209,136.917), lastWheel=-Infinity;
const home=center.slice();
function buildMap(){
 if(mapBuilt)return;mapBuilt=true;drawMap();
}
function drawMap(){
 const left=Math.round(center[0]-bounds.width/2),top=Math.round(center[1]-bounds.height/2);
 const tiles=$('forms-map-tiles'),markers=$('forms-map-markers'),status=$('forms-map-status');
 tiles.replaceChildren();markers.replaceChildren();status.textContent='';
 let failures=0;
 for(let x=Math.floor(left/256);x<=Math.floor((left+bounds.width-1)/256);x++){
  for(let y=Math.floor(top/256);y<=Math.floor((top+bounds.height-1)/256);y++){
   const tile=el('img');tile.alt='';tile.draggable=false;tile.referrerPolicy='no-referrer';
   tile.style.left=(x*256-left)/bounds.width*100+'%';tile.style.top=(y*256-top)/bounds.height*100+'%';
   tile.style.width=256/bounds.width*100+'%';tile.style.height=256/bounds.height*100+'%';
   tile.addEventListener('error',()=>{if(!tile.isConnected)return;if(++failures===1)status.textContent='一部の背景地図を表示できません。市名のボタンと検索は使えます。';tile.remove();});
   tile.src='https://cyberjapandata.gsi.go.jp/xyz/std/'+zoom+'/'+x+'/'+y+'.png';tiles.append(tile);
  }
 }
 for(const [key,lat,lon] of declaredAreas){
  const [x,y]=geo(lat,lon),marker=el('button',areas[key],'sf-map-marker');
  marker.type='button';marker.dataset.area=key;marker.setAttribute('aria-label',areas[key]+'が発行する様式を表示');
  if(x-left<22||x-left>bounds.width-22||y-top<22||y-top>bounds.height-22)continue;
  marker.style.left=(x-left)/bounds.width*100+'%';marker.style.top=(y-top)/bounds.height*100+'%';
  marker.addEventListener('click',()=>selectArea(key));markers.append(marker);
 }
}
function zoomMap(step,fx=.5,fy=.5){
 const next=Math.max(baseZoom,Math.min(15,zoom+step));
 if(next===zoom)return;
 const dx=(fx-.5)*bounds.width,dy=(fy-.5)*bounds.height,ratio=2**(next-zoom);
 center=next===baseZoom?home.slice():[(center[0]+dx)*ratio-dx,(center[1]+dy)*ratio-dy];
 zoom=next;drawMap();
}
view.addEventListener('wheel',e=>{
 if(e.ctrlKey||e.metaKey||!e.deltaY||Math.abs(e.deltaY)<Math.abs(e.deltaX))return;
 e.preventDefault();
 if(e.timeStamp-lastWheel<100)return;
 lastWheel=e.timeStamp;
 const rect=view.getBoundingClientRect(),clamp=n=>Math.min(1,Math.max(0,n));
 zoomMap(e.deltaY<0?1:-1,rect.width?clamp((e.clientX-rect.left)/rect.width):.5,rect.height?clamp((e.clientY-rect.top)/rect.height):.5);
},{passive:false});
view.addEventListener('keydown',e=>{
 if(e.target!==view||!['+','=','-','−'].includes(e.key))return;
 e.preventDefault();zoomMap(['-','−'].includes(e.key)?-1:1);
});
const section=$('forms-map');
document.querySelector('.sf-actions a[href="#forms-map"]').addEventListener('click',()=>{section.open=true;buildMap();section.querySelector('summary').focus({preventScroll:true});});
section.addEventListener('toggle',()=>{if(section.open)buildMap();});
if(section.open)buildMap();
render();
})();
