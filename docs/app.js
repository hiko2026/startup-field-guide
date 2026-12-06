'use strict';
const refs={
 tokyoCorporate:['東京都主税局：東京23区の法人都民税・事業税の所管','https://www.tax.metro.tokyo.lg.jp/jimusho/jimusho'],
 municipalityDirectory:['J-LIS：全国の自治体公式サイトを探す','https://www.j-lis.go.jp/spd/map-search/cms_1069.html'],
 oldOpening:['e-Gov：所得税法229条・改正法附則の経過措置','https://laws.e-gov.go.jp/law/340AC0000000033/20260101_505AC0000000003'],
 incomeClassification:['国税庁：事業所得と業務に係る雑所得の区分','https://www.nta.go.jp/law/tsutatsu/kihon/shotoku/kaisei/221007/pdf/02.pdf'],
 loss:['国税庁：青色申告制度・純損失の繰越し','https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2070.htm'],
 lossLaw:['e-Gov：所得税法第70条 純損失の繰越控除','https://laws.e-gov.go.jp/law/340AC0000000033'],
 etax2027:['国税庁 e-Tax：開業関係5手続きの機能案内','https://www.e-tax.nta.go.jp/topics/2026/topics_20261020.htm'],
 etaxPlannedDate:['国税庁 e-Tax：2027年1月4日受付開始予定','https://www.e-tax.nta.go.jp/topics/2026/topics_20261125_shiyo.htm'],
 corporation:['国税庁：新設法人の届出書類','https://www.nta.go.jp/taxes/shiraberu/taxanswer/hojin/5100.htm'],
 corporationFiling:['国税庁：法人税確定申告期限','https://www.nta.go.jp/publication/pamph/hojin/aramashi2024/pdf/01.pdf'],
 corporationPref:['愛知県：法人設立・事務所等設置報告書','https://www.pref.aichi.jp/soshiki/zeimu/0000041892.html'],
 corporationKasugai:['春日井市：法人等設立・異動申告書','https://www.city.kasugai.lg.jp/kurashi/1027725/shinsei/shinsei/zeikin/houjinsetsuritsu.html'],
 corporationTsushima:['津島市：法人市民税等に関する届出書','https://www.city.tsushima.lg.jp/kurashi/zeikin/shizei/houjinshiminzei/houjintodokedesyo.html'],
 register:['法務省：会社設立登記と定款認証','https://www.moj.go.jp/MINJI/minji06_00144.html'],
 social:['日本年金機構：新規適用と対象事業所','https://www.nenkin.go.jp/service/kounen/tekiyo/jigyosho/20150311.html'],
 soloSocial:['日本年金機構：役員報酬を受ける一人法人の例','https://www.nenkin.go.jp/section/faq/kounen/jigyonushi/houjinka.html'],
 construction:['国土交通省：建設業の許可','https://www.mlit.go.jp/totikensangyo/const/1_6_bt_000080.html'],
 specialLabor:['厚生労働省：労災保険の特別加入','https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/koyou_roudou/roudoukijun/rousai/kanyu.html'],
 laborStatus:['厚生労働省：建設業での労働者性','https://www.mhlw.go.jp/content/000932861.pdf'],
 withholding:['国税庁：源泉所得税の納付期限と納期の特例','https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2505.htm'],
 invoice:['国税庁：インボイス発行事業者の申請','https://www.nta.go.jp/taxes/shiraberu/zeimokubetsu/shohi/keigenzeiritsu/invoice_shinsei.htm'],
 invoiceNew:['国税庁：新規開業時の登録方法','https://www.nta.go.jp/taxes/shiraberu/zeimokubetsu/shohi/keigenzeiritsu/pdf/sinkijigyousha/faq.pdf'],
 financing:['日本政策金融公庫：創業予定者の手続','https://www.jfc.go.jp/n/finance/flow/tetsudukij_c.html'],
 grantNation:['創業型第4回：事務局の公募日程','https://r6.jizokukahojokin.info/sogyo/oubo4.php'],
 grantRules:['創業型第4回：公募要領 第9版','https://r6.jizokukahojokin.info/sogyo/doc/r6_koubover9_sogyo4.pdf'],
 grantSetoSupport:['瀬戸市：特定創業支援等事業と証明書','https://www.city.seto.aichi.jp/docs/2018/05/11/00103/'],
 grantSetoMarket:['瀬戸市：中心市街地商店街の制度案内','https://www.city.seto.aichi.jp/bunya/syoutengaijinkou/index.html'],
 grantSetoOctober:['広報せと：令和8年度秋募集（PDF）','https://www.city.seto.aichi.jp/docs/2026/09/17/00708042702/files/a4.pdf'],
 grantSetoGuide:['瀬戸市：事業者支援ガイド2026','https://www.city.seto.aichi.jp/docs/2022/06/21/00076/index.html'],
 grantSetoMaker:['瀬戸市：ツクリテ創業支援事業費補助金の対象・期限','https://www.city.seto.aichi.jp/docs/2018/01/17/00022/'],
 grantAmaSupport:['あま市：特定創業支援等事業・会費補助の申請様式','https://www.city.ama.aichi.jp/bussiness/sangyo/1003795/1003798.html'],
 grantAmaStartup:['あま市：創業促進支援補助金の要件・申請様式・Q&A','https://www.city.ama.aichi.jp/bussiness/sangyo/1003795/1010256.html'],
 grantAmaStartupRules:['あま市：創業促進支援補助金交付要綱（PDF）','https://www.city.ama.aichi.jp/_res/projects/default_project/_page_/001/010/256/yokou414.pdf'],
 grantAmaDuesRules:['あま市：創業支援補助金（商工会費）交付要綱（PDF）','https://www.city.ama.aichi.jp/_res/projects/default_project/_page_/001/003/798/youkou2.0.pdf'],
 grantAma2026:['広報あま：令和8年5月号・創業促進支援補助金（10ページ）','https://www.city.ama.aichi.jp/koho/ama/1010696/1010996.html'],
 grantRegionalSearch:['中小機構 J-Net21：都道府県・市区町村で支援を探す','https://j-net21.smrj.go.jp/snavi2/results.php'],
 grantTsushimaSupport:['津島市：特定創業支援と証明書','https://www.city.tsushima.lg.jp/shisei/shigotokanren/tokuteisougyoushienn.html'],
 grantDirectory:['中小企業庁：市区町村別の認定創業支援等事業計画','https://www.chusho.meti.go.jp/keiei/chiiki/sougyo_keikaku.html'],
 grantTaxRelief:['中小企業庁：会社設立時の登録免許税の軽減','https://www.chusho.meti.go.jp/keiei/chiiki/registration-license-tax/index.html'],
 grantAichiDirectory:['愛知県：市町村の支援制度を探す','https://www.pref.aichi.jp/site/service/shien.html'],
 grantAichiLoan:['愛知県：中小企業融資制度要綱（創業等支援資金）','https://www.pref.aichi.jp/soshiki/kinyu/yuusi-yoko.html'],
 grantAichiStartup:['愛知県：令和8年度起業支援金の公募条件','https://www.pref.aichi.jp/press-release/startup-hojokin2026.html'],
 grantAichiResult:['愛知県：令和8年度の交付先決定','https://www.pref.aichi.jp/press-release/aichi-sogyojigyohihojokin2026.html'],
 startupLoan:['日本政策金融公庫：新規開業・スタートアップ支援資金','https://www.jfc.go.jp/n/finance/search/01_sinkikaigyou_m.html'],
 grantTsushima:['津島市：令和8年度創業支援補助金','https://www.city.tsushima.lg.jp/shisei/shigotokanren/sougyousienhozyokin.html'],
 grantTsushimaRules:['津島市：交付要綱','https://www.city.tsushima.lg.jp/shisei/shigotokanren/sougyousienhozyokin.files/105_R8sougyouyoukou.pdf'],
 grantKasugai:['春日井市：創業事業補助金の案内','https://www.city.kasugai.lg.jp/business/kigyo/1009878/1019695.html'],
 grantKasugaiRules:['春日井市：2026年4月からの交付要綱','https://www.city.kasugai.lg.jp/_res/projects/default_project/_page_/001/008/452/080401sougou.pdf'],
 grantKasugaiSupport:['春日井市：特定創業支援等事業と証明書','https://www.city.kasugai.lg.jp/business/kigyo/1009878/1009879.html'],
 financingFaq:['日本政策金融公庫：個人・法人の申込の違い','https://www.jfc.go.jp/n/finance/sougyou/faq/'],
 nta:['国税庁：開業時の届出一覧','https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2090.htm'],
 open:['国税庁：開業届の書式・提出方法','https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/shinkoku/annai/04.htm'],
 blue:['国税庁：青色申告承認申請','https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/shinkoku/annai/09.htm'],
 filing:['国税庁：所得税の確定申告','https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2020.htm'],
 tax26:['国税庁：2026年分の申告・納付期限','https://www.nta.go.jp/publication/pamph/koho/kurashi/pdf/19.pdf'],
 calendar:['内閣府：2026年・2027年の祝日','https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html'],
 pref:['愛知県：開業報告書の様式・提出期限','https://www.pref.aichi.jp/soshiki/zeimu/0000041887.html'],
 prefTax:['愛知県：個人事業税の対象業種','https://www.pref.aichi.jp/soshiki/zeimu/0000043876.html'],
 prefectureOffice:['愛知県：東尾張県税事務所','https://www.pref.aichi.jp/soshiki/zeimu/0000009778.html'],
 taxJurisdiction:['国税庁：税務署の管轄地域','https://www.nta.go.jp/about/organization/nagoya/statistics/r05/pdf/1-2.pdf'],
 food:['愛知県：瀬戸保健所の食品営業案内','https://www.pref.aichi.jp/soshiki/seto-hc/food-safety.html'],
 foodAichi:['愛知県：食品営業許可の手続・書類','https://www.pref.aichi.jp/site/gyoute/2040.html'],
 foodNational:['厚生労働省：食品営業許可・届出','https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/shokuhin/kigu/index_00010.html'],
 hygiene:['厚生労働省：HACCPに沿った衛生管理','https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/shokuhin/haccp/'],
 fire:['瀬戸市消防本部：建築物・消防用設備等の届出','https://www.city.seto.aichi.jp/docs/2019/04/25/00100/'],
 payroll:['国税庁：給与支払事務所等の届出','https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/gensen/annai/1648_11.htm'],
 labor:['厚生労働省：労働保険・雇用保険の手続','https://www.mhlw.go.jp/content/11909000/001654692.pdf'],
 insuranceSeto:['瀬戸市：国民健康保険・国民年金の手続','https://www.city.seto.aichi.jp/bunya/kokuminhoken/index.html'],
 books:['国税庁：個人で事業を行っている方の記帳等','https://www.nta.go.jp/taxes/shiraberu/shinkoku/kojin_jigyo/index.htm'],
};
const holidays={
 2026:'01-01 01-12 02-11 02-23 03-20 04-29 05-03 05-04 05-05 05-06 07-20 08-11 09-21 09-22 09-23 10-12 11-03 11-23',
 2027:'01-01 01-11 02-11 02-23 03-21 03-22 04-29 05-03 05-04 05-05 07-19 08-11 09-20 09-23 10-11 11-03 11-23',
};
const weekdays=['日','月','火','水','木','金','土'];
const date=(y,m,d)=>new Date(Date.UTC(y,m-1,d));
const iso=d=>d.toISOString().slice(0,10);
const year=d=>d.getUTCFullYear(), month=d=>d.getUTCMonth()+1, day=d=>d.getUTCDate();
function dateFrom(raw){
 if(!/^202[5678]-\d\d-\d\d$/.test(raw))return null;
 const d=new Date(raw+'T00:00:00Z');
 if(Number.isNaN(d.valueOf())||iso(d)!==raw)return null;
 return d;
}
const plusDays=(d,n)=>date(year(d),month(d),day(d)+n);
const plusMonths=(d,n)=>date(year(d),month(d)+n,Math.min(day(d),day(date(year(d),month(d)+n+1,0))));
const fmt=d=>year(d)+'年'+month(d)+'月'+day(d)+'日（'+weekdays[d.getUTCDay()]+'）';
function taxDate(base){
 let adjusted=base;
 for(let i=0;i<10;i++){
  const known=holidays[year(adjusted)];
  if(!known)return {date:base,known:false};
  const mmdd=iso(adjusted).slice(5);
  if(adjusted.getUTCDay()===0||adjusted.getUTCDay()===6||known.split(' ').includes(mmdd)||mmdd>='12-29'||mmdd<='01-03'){
   adjusted=plusDays(adjusted,1);
  }else return {date:adjusted,known:true};
 }
 throw new Error('国税の開庁日を算定できませんでした');
}
function taxText(raw){
 const result=taxDate(raw);
 if(!result.known)return '原則 '+fmt(raw)+'。対象年の祝休日・特例を所轄税務署で確認。';
 return fmt(result.date)+(iso(result.date)!==iso(raw)?'（原則日は'+fmt(raw)+'。土日・祝休日・年末年始を考慮）':'（通常の場合）');
}
const I=window.StartupIndustryRules;
for(const [key,[ja,,url]] of Object.entries(I?.sources??{}))refs[key]=[ja,url];
const phases=['契約・工事の前','店舗を使う前・開業まで','開業後の届出・申請','最初の確定申告'];
function tokyoNow(now=new Date()){
 const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(now).map(x=>[x.type,x.value]));
 return parts.year+'-'+parts.month+'-'+parts.day+'T'+parts.hour+':'+parts.minute;
}
function makePlan({region,place,industry,start,blue,staff,formType='individual',incorporated,yearEnd,hours,days,invoice,aid,incomeKind='business',now=tokyoNow()}){
 const industryRule=I?.rules[industry];
 const corp=formType!=='individual', construction=industry==='construction', business=incomeKind==='business', before2026=year(start)<=2025;
 const supportedEmployment=staff&&hours==='high'&&days==='yes', unmetEmployment=staff&&(hours==='low'||days==='no');
 const isSeto=region==='seto', isAichi=region!=='other', placeName=place?.name, cafe=industry==='cafe', tokyoWard=/^131(?:0[1-9]|1[0-9]|2[0-3])$/.test(place?.code??'');
 const foodAgency=isSeto?'瀬戸保健所 食品指導グループ（0561-82-2198）':'営業施設を管轄する保健所';
 const taxAgency=isSeto?'納税地の所轄税務署（納税地が瀬戸市の場合：尾張瀬戸税務署）':'納税地の所轄税務署';
 const phase=[[],[],[],[]];
 const add=(i,id,title,kind,when,office,detail,sources,sort='')=>phase[i].push({id,title,kind,when,office,detail,sources,sort});
 if(industry==='disability-group-home'&&I?.groupHomePlan){
  const {fields,refs}=I.groupHomePlan(place,isAichi,'ja',corp);
  add(0,'industry-disability-group-home',...fields,refs);
  if(!corp)return phase;
 }
 if(!corp){
  add(0,'notice-screen','開業届の要否を、仕事の実態で確認',business?'事業を始める場合':incomeKind==='misc'?'確認済みの雑所得のみ':'判断を保留','個人事業の手続きを進める前','納税地の所轄税務署・税理士','新しく事業所得などを生ずる事業を開始した場合が対象です。売上の多い・少ない、開業届を出したかどうかだけでは所得区分は決まりません。営利性・継続性、帳簿書類の保存等を踏まえ、迷う場合は税務署等に相談します。雑所得のみで事業開始に当たらないと確認済みなら、その活動の開業届は通常の対象ではありません。所得税の申告要否は別です。',['open','incomeClassification']);
 }
 if(cafe){
  add(0,'food-consult','物件・厨房の図面を持って保健所に相談','準備の目安','契約・工事を決める前',foodAgency,'営業内容、メニュー、厨房設備の図面を持参。許可区分と施設基準、検査・許可書の交付予定を確認します。お菓子の製造販売・卸売などを行う場合は、必要な許可が変わることがあります。',isSeto?['food','foodAichi']:isAichi?['foodAichi']:['foodNational']);
 }else if(construction){
  add(0,'construction-permit','建設業許可の要否を確認','契約前の確認','工事の請負契約・受注の前','建設業許可の窓口（営業所の所在地に応じ都道府県または国土交通省）','建築一式工事は、工事1件が税込1,500万円未満、または延べ面積150㎡未満の木造住宅工事なら軽微な工事に該当し得ます。それ以外の工事は工事1件が税込500万円未満。ちょうどの額は「未満」に入りません。併用住宅は延べ面積の半分以上が居住用。支給材料や分割契約、他法令による登録は窓口で確認。許可が必要なら、許可を受けてから請負います。',['construction']);
 }else if(industry!=='disability-group-home'){
  const fields=industryRule?.ja??I?.generic.ja??['業種固有の許可・届出を調べる','未判定','物件の契約前・受注前','所在地の自治体・業種を所管する窓口','業種名だけで許可が不要とは判断できません。'];
  add(industryRule?.phase??0,industryRule?'industry-'+industry:'industry-check',...fields,industryRule?[...industryRule.sources,...(isAichi?industryRule.local:[])]:I?['bizGuide']:[]);
 }
 if(I&&(cafe||industry==='alcohol-onsite'))add(0,'food-night','深夜営業・接待をする場合は警察の手続も確認','該当する場合','物件契約前に相談','店舗所在地を管轄する警察署','午前0時以降の酒類提供や、接待を伴う営業をする場合は、営業形態に応じて警察の許可・届出を別に確認します。通常の飲食店営業許可とは別の手続きです。',['night','nightNotice']);
 add(0,'building-check','物件の用途・消防設備を事前に確認','準備の目安','契約・工事を決める前',isSeto?'瀬戸市消防本部・建築担当窓口':'所在地の消防本部・建築担当窓口','既存店舗の引継ぎでも、用途・工事・設備に応じた手続きや防火管理者の選任が必要なことがあります。予定する使い方と工事内容を伝えて確認します。',isSeto?['fire']:[]);
 if(aid){
  const nationalClosed=now>='2026-12-15T17:00', supportClosed=now>='2026-12-05T00:00';
  const nationalBasis=corp?incorporated:business?start:null;
  const outside=nationalBasis&&(iso(nationalBasis)<'2025-12-15'||iso(nationalBasis)>'2026-12-15');
  const nationalStatus=nationalClosed?'第4回の公表日程終了':now<'2026-11-05'?'公表済み・受付開始前':outside?'入力日では第4回の期間外':supportClosed?'様式4の新規発行受付は終了':'第4回の公表日程';
  add(0,'grant-national','国：小規模事業者持続化補助金〈創業型〉第4回',nationalStatus,'様式4の発行依頼：2026年12月4日まで ／ 電子申請：2026年12月15日17:00まで','管轄の商工会・商工会議所／補助金事務局','対象となる認定市区町村の支援を受けた日と、開業日または設立日がともに2025年12月15日～2026年12月15日。'+(corp&&!incorporated?'法人は設立登記の日が別途必要です。営業開始予定日だけでは判定できません。':'')+'申請時には証明書、開業日の記載がある開業届または登記事項証明書と様式4等を用意。期間判定に使うのは実際の事業開始日・法人設立日で、開業届を提出した日ではありません。未来の開業日は対象外ですが、商品・サービスの提供開始は申請時点で未開始でも可（補助事業完了までに事業活動を開始）。交付決定前の契約・発注・支払等は原則対象外。他の国費が入る制度と同一・類似の事業は対象外です。採択と交付決定は別です（採択発表は2027年3月ごろ予定）。次回は最新公表を確認します。',['grantNation','grantRules']);
  const support=(id,city,office,detail,sources)=>add(0,id,city+'：特定創業支援等事業','相談・証明書（補助金ではない）',corp?'登録免許税の軽減を使うなら設立登記の前':'開業準備中に受講・相談の日程を確認',office,detail+(corp?' 要件を満たす株式会社・合同会社は、設立登記時に登録免許税の軽減を受けられることがあります。現行の適用期限は2027年3月31日。':'')+' 有効な証明書で日本政策金融公庫の融資利率が優遇される場合があります。持続化補助金〈創業型〉には別途、公募回の条件を満たす必要があります。',[...sources,...(corp?['grantTaxRelief']:[]),'startupLoan']);
  if(isSeto){
   support('grant-seto-support','瀬戸市','瀬戸市商工観光課 商工金融係','「せと・しごと塾」や認定の個別相談などが対象。個別相談なら1か月以上にわたり4回以上。要件を満たして市に証明書を申請します。',['grantSetoSupport']);
   add(0,'grant-seto-store','瀬戸市：中心市街地商店街空き店舗対策事業費補助金',now>='2026-10-31'?'令和8年度の公表募集期間は終了':'令和8年度の公表日程','令和8年度の公表募集：2026年10月1日〜10月30日','瀬戸市商工観光課 商工金融係','中央通・銀座通り・末広町の対象地区で、対象業種が空き店舗へ新たに出店する場合の家賃・店舗改装費の候補です。瀬戸市内ならどの物件でも対象になる制度ではありません。次回募集は未確認。募集が出たら物件の住所・業種・着手前の扱いを市に確認してください。',['grantSetoOctober','grantSetoMarket','grantSetoGuide']);
   if(['other','craft','manufacturing'].includes(industry))add(0,'grant-seto-maker','瀬戸市：ツクリテ創業支援事業費補助金','市の制度案内あり・受付状況は要確認','家賃：賃貸借契約の翌日から30日以内 ／ 改修：工事開始の10日前までに提出','瀬戸市商工観光課 ものづくり係','市内に創業用の工房を設けるツクリテ向け。認定の創業支援、指定施設での研修歴、公募展入賞等のいずれかと、出展の見込み等が必要です。家賃は月額の2分の1以内・月5万円まで（12か月分）、改修は対象費の3分の1以内・50万円まで。契約・着工前に受付状況と対象範囲を相談してください。',['grantSetoMaker']);
  }else if(region==='ama'){
   support('grant-ama-support','あま市','あま市商工観光課・あま市商工会など認定支援機関','AMA創業塾や認定機関の個別相談などで、経営・財務・人材育成・販路開拓の4分野を1か月にわたり4回以上学び、市の証明書を申請します。創業塾の次回日程や、個別相談が支援の対象になるかは窓口へ。',['grantAmaSupport']);
   const amaStatus=now>='2027-02-02'?'令和8年度の申請期限経過・次年度は要確認':iso(start)>'2027-02-28'?'入力日が令和8年度の実績報告期限より後':'令和8年度の案内あり・予算残と受付状況は要確認';
   add(0,'grant-ama','あま市：創業促進支援補助金（令和8年度）',amaStatus,'開業前に申請。令和8年度は市の閉庁日ルールに沿うと2027年2月1日（月）が申請期限の目安。','あま市 商工観光課（052-441-7118）／計画書はあま市商工会（052-442-8831）',[
    ['対象','新たに市内で開業予定の方。市外在住でも市内で開業するなら候補。既に事業開始済みの方は対象外です。認定特定創業支援の証明書、商工会への加入意思などが必要。許認可が必要なら取得見込みを確認します。'],
    ['補助額・経費','対象経費の2分の1、上限20万円。登記費用だけの場合は上限10万円。広告宣伝、市街化区域内の事業所改装、法人登記等が候補です。消費税等や、登記費用に他の経費を組み合わせた場合の上限は、市の案内と要綱で表記が異なるため算定前に市へ確認してください。'],
    ['申請から実績報告まで','商工会の助言を受けた計画書、見積書、支援の証明書などで申請。補助事業の着手と支払いは交付決定後。契約・発注や登記も先に進めず、市に順序を確認してください。支払いは交付決定の年度の2月末まで。実績報告は完了後30日以内と2月末の早い方（窓口の受付日を要確認）。開業届または登記事項証明書などは実績報告に添付します。']
   ],['grantAmaStartup','grantAmaStartupRules','grantAma2026']);
   add(2,'grant-ama-dues','あま市：創業支援補助金（商工会費）','創業促進支援補助金とは別制度','商工会加入・当年度会費を支払ったうえで、認定支援の証明書発行から1年未満に申請','あま市 商工観光課','市内で新たに事業所を設けて創業し、あま市商工会に加入した方が候補。申請する年度に支払った同年度分の会費相当額が対象で、上限は個人1万2,000円、法人1万3,000円。市税の滞納がないこと、過去に本補助金を受けていないことなどの条件があります。年度内の受付日は市へ。',['grantAmaSupport','grantAmaDuesRules']);
  }else if(region==='tsushima'){
   support('grant-tsushima-support','津島市','津島市 観光・プロモーション課','市が案内する認定講座等を受講し、所定の出席要件を満たして市へ証明書を申請します。直接相談を受けただけで証明されるとは限りません。',['grantTsushimaSupport']);
   const tsushimaStatus=now>='2027-02-01'?'令和8年度の公表日程終了':iso(start)>'2027-02-28'?'入力日では創業期限外':'公表日程内・予算残は未確認';
   add(0,'grant-tsushima','津島市：創業支援補助金（令和8年度）',tsushimaStatus,'創業予定の段階で相談・申請。市の公表締切は2027年1月31日（予算到達で早期終了）','津島市 観光・プロモーション課','既に開業届を提出した、登記した、営業を始めた場合は、申請できると決めつけず市に確認。対象事業の着手・支払は交付決定後。契約・発注の扱いも書面で先に確認します。市内市街化区域の店舗等、住民登録（実績報告時までの予定を含む場合あり）、特定創業支援等の要件があります。補助率は2分の1以内、上限60万円（対象となる津島駅西エリアは90万円）。2027年2月28日までに創業と対象経費の支払。実績報告は事業完了から30日以内または2027年2月28日の早い方。開業・登記、支援証明、該当時の許可が必要です。国・県・他自治体の制度の補助対象となる経費は、市の要綱上対象外です。',['grantTsushima','grantTsushimaRules']);
  }else if(region==='kasugai'){
   add(0,'grant-kasugai-support','春日井市：特定創業支援等事業を確認','証明書の準備','創業・申請の計画を立てる時点','春日井市・春日井商工会議所','経営・財務・人材育成・販路開拓の4分野を、市の認定計画にある創業塾等で1か月以上にわたり受講するなどの要件があります。市の証明書を受講後に申請。市の証明申請期限と、補助金ごとの対象期間は別です。',['grantKasugaiSupport']);
   add(2,'grant-kasugai','春日井市：創業事業補助金','市の案内掲載・個別要件あり','創業から5年を経過した日までに申請','春日井市 経済振興課','個人は市内に住所と事業所の両方、会社は市内に本店が必要です。市の認定を受けた特定創業支援等事業による支援を受けていることなどが要件です。事業開始後、支払済みの対象経費の証拠と開業届の写しまたは法人の登記事項証明書（発行3か月以内）を提出。対象経費の2分の1・上限30万円。対象経費や他制度との併用は市に確認します。',['grantKasugai','grantKasugaiRules','grantKasugaiSupport']);
  }else{
   support('grant-local-support','市区町村','予定地の市区町村の創業支援担当','中小企業庁の認定計画一覧から、開業予定地で対象となる講座・相談と証明書の条件を確認してください。選択した地域の独自の補助金はこのガイドでは未確認です。自治体の最新の公式案内で確認してください。',['grantDirectory',...(isAichi?['grantAichiDirectory']:[])]);
  }
  add(0,'grant-city-lookup',(place?.localName||'市区町村')+'の独自の創業補助金も探す','市区町村・制度の有無は要確認','開業・契約・発注の前','所在地の市区町村の商工担当／地元の商工会・商工会議所','創業補助、空き店舗・改装、会費支援など、自治体独自の制度がある場合があります。J-Net21で都道府県と市区町村、起業・創業を選んで探し、最終的には自治体の公式案内で、受付・対象・着手前の申請が必要かを確認してください。検索結果がなくても制度がないとは限りません。',['grantRegionalSearch','municipalityDirectory']);
  if(isAichi){
   add(0,'grant-aichi-loan','愛知県：創業等支援資金〈創業〉','融資・審査あり','開業前の資金計画時、または開業後の要件に合う場合','制度の取扱金融機関・愛知県信用保証協会等','県内で新たに開業する方などの設備・運転資金の候補です。申込時期、保証・審査、最新の利率は金融機関へ。返済が必要で、補助金ではありません。',['grantAichiLoan']);
   add(0,'grant-aichi-startup','愛知県：あいちスタートアップ起業支援金（令和8年度）','令和8年度の募集終了','令和8年度は2026年6月30日17:00締切。次回は未確認','愛知県 スタートアップ推進課','県内で技術等を使い地域課題の解決と成長を目指す事業向け。通常の開業一般を対象にするものではありません。令和8年度は補助率2分の1以内・上限200万円、交付決定後の対象経費。県が交付先を発表済みです。',['grantAichiStartup','grantAichiResult']);
  }
  add(0,'financing-consult','創業融資を事前に相談','融資・審査あり','資金計画を立て、契約・発注の前に相談','日本政策金融公庫・取引予定の金融機関','公庫の「新規開業・スタートアップ支援資金」は新たに開業する方や開業後おおむね7年以内の方の設備・運転資金の候補。創業計画書、資金繰り、見積り、物件条件を準備して相談します。融資は返済が必要で、審査があります。',['startupLoan','financing','financingFaq']);
 }
 if(corp){
  add(0,'corp-registration',formType==='kk'?'定款認証・設立登記':'定款作成・設立登記','必要','法人として事業を始める前','法務局'+(formType==='kk'?'・公証役場':''), (formType==='kk'?'株式会社の定款は公証人の認証が必要です。':'合同会社の定款には、公証人の認証は不要です。')+'定款、出資の払込み等を整え、設立登記を申請します。資金相談や見積りは、設立と並行して進められます。',['register']);
 }
 if(cafe){
  add(1,'food-manager','食品衛生責任者を選び、衛生管理を用意','必要','開業前',foodAgency,'必要な資格・養成講習を確認し、HACCPに沿った衛生管理計画と記録の用意をします。',isSeto?['food','hygiene']:['foodNational','hygiene']);
  add(1,'food-permit','飲食店営業許可を申請し、現地検査を受ける','必要','許可を受けてから営業開始',foodAgency,'図面・食品衛生責任者の資格確認書類などを準備し、申請します。必要書類・費用・検査日・手数料の納め方は管轄の保健所へ。すべての店舗に共通する「開業の何日前」という日数はここでは出しません。',isSeto?['food','foodAichi']:isAichi?['foodAichi']:['foodNational']);
 }
 if(isSeto){
  const fireTarget=plusDays(start,-7);
  add(1,'fire-start','防火対象物使用開始届','該当する場合','建築検査後、建物の使用開始の7日前まで','瀬戸市消防本部','開業予定日と建物の使用開始日が同じ場合の目安：'+fmt(fireTarget)+'。準備で先に使い始める場合は日付が異なります。該当性、閉庁日と受付は消防本部へ。',['fire']);
 }else{
  add(1,'fire-check','使用開始時の消防への届出を確認','要確認','その自治体の規定に従う','所在地の消防本部','物件の用途と使い始める予定日を、所在地を管轄する消防本部に伝え、必要な届出と提出期限を確認します。',[]);
 }
 add(1,'books','帳簿・記録の仕組みを用意','準備の目安','開業の準備段階から','事業主自身','事業用の入出金を整理し、売上・経費を記帳できる状態に。領収書、請求書、開業前の準備費用の証拠を保管します。',['books']);
 add(1,'bank','事業用の入出金口座を分ける','準備の目安','入出金を始める前を目安に','利用する金融機関','事業用口座は開業の法定条件ではありません。法人名義の口座は通常、設立登記後に金融機関が必要書類を審査します。入金や融資の受取日までに用意できるか確認。',[]);
 if(aid){
  add(1,'financing-apply','資金が必要なら、名義と書類を確認して融資申込','希望する場合','資金が必要になる前','日本政策金融公庫・取引予定の金融機関',corp?'法人で正式に申し込む場合の公庫の案内では、原則、法人登記上の本店所在地の担当支店に、履歴事項全部証明書等を用意。前段の事前相談は登記の前からできます。':'個人の公庫の申込窓口は原則として創業予定地を管轄する支店。創業前の相談と正式申込・審査は別です。個人で申込み後に法人で創業する場合は、名義や条件を先に確認します。',['financing','financingFaq']);
 }
 if(construction){
  add(1,'work-injury-owner','事業主本人の労災特別加入を確認','任意・条件あり','現場に出る前の確認を推奨','労災特別加入団体・労働保険事務組合等','建設の一人親方・中小事業主などは、従業員の通常労災とは別に、要件を満たせば特別加入できます。名目が請負でも働き方の実態が労働者なら、通常の労災保険で取り扱います。',['specialLabor','laborStatus']);
 }
 if(invoice){
  add(1,'invoice','適格請求書発行事業者の登録を検討','希望する場合','登録希望日・最初の課税期間に応じて確認','国税庁インボイス登録センター等','全員の開業要件ではありません。登録中は課税事業者となります。新規開業の課税期間の初日からの登録を希望する方法では、課税期間内に申請する必要があり、初日は原則として'+(corp?'設立日':'開業した年の1月1日')+'です。取引条件、納税・事務負担、交付予定を確認。',['invoice','invoiceNew']);
 }
 if(staff){
  add(1,'employment','雇う前に労働条件と保険の適用を確認','要確認','雇入れ前','労働基準監督署・ハローワーク・年金事務所','雇用条件の通知と、労働・社会保険の対象を確認。勤務時間、雇用期間、事業所の規模・業種などで手続きが変わります。',['labor']);
 }
 const filing=date(year(start)+1,3,15), filingSort=iso(taxDate(filing).date);
 if(corp){
  const setup=incorporated?plusMonths(incorporated,2):null;
  const relative='設立登記の日以後2か月以内';
  add(2,'corp-tax-open','法人設立届出書（国税）','必要',setup?taxText(setup):relative,'法人の納税地の所轄税務署','定款等の写しを用意。店舗の開業日ではなく設立登記の日が起点です。',['corporation'],setup?iso(taxDate(setup).date):'');
  if(blue){
   const third=incorporated?plusMonths(incorporated,3):null;
   const matched=third&&day(third)===day(incorporated);
   const first=third&&yearEnd?(yearEnd<=third?yearEnd:matched?third:null):null;
   const d=first?plusDays(first,-1):null;
   const safe=d&&d>=incorporated?d:null;
   add(2,'corp-blue','青色申告の承認申請書（法人）','希望する場合',safe?taxText(safe):'設立後3か月経過日と第1期末の早い方の前日まで','法人の納税地の所轄税務署','第1期から青色申告する場合。個人事業の3月15日・開業から2か月ルールではありません。月末で対応日がないときや極端に短い事業年度、個別の特例は税務署へ確認。',['corporation','calendar'],safe?iso(taxDate(safe).date):'');
  }
  if(tokyoWard)add(2,'corp-tokyo-wards','法人の設立・事務所設置に伴う都税の届出を確認','要確認','所管の都税事務所に確認','東京都の所管都税事務所','東京23区では市町村民税相当分も法人都民税として扱います。別の市町村にも事業所があるときの扱いや、提出書類・期限は所管の都税事務所で確認してください。',['tokyoCorporate']);
  if(!isAichi&&!tokyoWard)add(2,'corp-pref-check','法人の設立・事務所設置の地方税届出','要確認','都道府県の案内に従う',placeName?placeName+'の県税・都税などの担当窓口':'所在地の都道府県税の担当窓口','税務署への届出とは別です。所在地の都道府県で書類・期限を確認してください。',['municipalityDirectory']);
  if(isAichi)add(2,'corp-pref','法人設立・事務所等設置報告書（県税）','該当する場合','設立・事務所設置の日から2か月以内',isSeto?'東尾張県税事務所':'所轄の県税事務所','国税の設立届とは別です。支店設置や閉庁日の扱いを管轄に確認。',['corporationPref',...(isSeto?['prefectureOffice']:[])]);
  const localCorp=region==='kasugai'?['corporationKasugai']:region==='tsushima'?['corporationTsushima']:[];
  if(!tokyoWard)add(2,'corp-local','法人市民税の設立・設置の届出','該当する場合','市区町村の案内に従う',placeName?placeName+'の地方税担当窓口':'事務所がある市区町村','国税・都道府県税とは別に、法人の事業所所在地の届出先、書類、提出期日を確認します。',localCorp.length?localCorp:['municipalityDirectory']);
  add(2,'corp-soc','健康保険・厚生年金の新規適用と資格取得','該当する場合','適用要件を満たしたら速やかに','事業所を管轄する年金事務所','従業員がいなくても、役員報酬を受け常時勤務する代表者だけの法人は原則対象。無報酬などの個別事情は年金事務所に確認。',['social','soloSocial']);
 }else if(isAichi){
  const prefD=plusMonths(start,1);
  add(2,'pref','開業（廃業）事務所等設置（移転・廃止）報告書','課税対象業種の場合','事業開始から1か月以内',isSeto?'東尾張県税事務所':'事業所の所在地を管轄する県税事務所','国税の開業届とは別です。飲食店は対象業種。通常の暦上の目安：'+fmt(prefD)+'。県税窓口で閉庁日・受付期限を確認してください。',isSeto?['pref','prefTax','prefectureOffice']:['pref','prefTax'],iso(prefD));
 }else{
  add(2,'pref-check','地方税の開業報告・届出を確認','要確認','自治体に確認',placeName?placeName+'を管轄する地方税の窓口':'事業所を管轄する都道府県・市区町村','届出が必要かどうか、名称・対象・提出期限は自治体の公式案内で確認します。愛知県の「1か月以内」はこの地域に適用していません。',['municipalityDirectory']);
 }
 if(!corp&&business&&blue){
  const raw=(month(start)===1&&day(start)<=15)?date(year(start),3,15):plusMonths(start,2);
  add(2,'blue','所得税の青色申告承認申請書','希望する場合',taxText(raw),taxAgency,'開業年から青色申告する場合、1月1日〜15日の開業はその年の3月15日まで。1月16日以後は開業の日から2か月以内。実際に開業した後、開業届と別に青色申告承認申請書を先に提出できます。開業届の提出を後にしても、実際の開業日は変わりません。',['blue','calendar'],iso(taxDate(raw).date));
 }
 if(!corp&&business){
  const raw=before2026?plusMonths(start,1):filing;
  add(2,'tax-open','個人事業の開業・廃業等届出書','必要','税務署への開業届の期限：'+taxText(raw),taxAgency,[
   ['この開業日に適用されるルール',before2026?'2025年12月31日までに開業：原則、開業日から1か月以内です。':'2026年1月1日以後に開業：開業した年分の所得税の確定申告期限までです。'],
   ['変更点',before2026?'2026年1月1日以後に開業した人から新しい期限が適用されます。あなたの開業日には適用されません。':'従来の「開業から1か月以内」は、2025年12月31日までに開業した人に適用される旧ルールです。'],
   ['別の締切に注意','青色申告の承認申請、都道府県への事業開始届、補助金の締切は別です。補助金に開業届の控えが必要な場合は、税務署への提出期限まで待たず、公募日程に合わせて準備します。'],
   ['提出方法の話（別の変更）','e-Taxの統合様式は2027年1月4日（月）受付開始予定です。必要な手続きだけ選んで提出できる予定ですが、各提出期限は変わりません。期限が先に来るものは、開始を待たず現行の方法で提出してください。']
  ],before2026?['oldOpening','etax2027','etaxPlannedDate']:year(start)===2026?['open','oldOpening','tax26','etax2027','etaxPlannedDate']:['open','oldOpening','filing','etax2027','etaxPlannedDate'],iso(taxDate(raw).date));
 }
 if(staff){
  add(2,'labor','労働保険の成立届・概算保険料の申告納付','該当する場合','成立の日の翌日から起算し、成立届は10日以内・概算保険料は50日以内','事業所を管轄する労働基準監督署など','原則として労働者を1人でも雇えば労働保険を確認。基準は営業開始日ではなく保険関係の成立日です。',['labor']);
  add(2,'employment-insurance','雇用保険の事業所設置届・被保険者資格取得届',supportedEmployment?'原則対象':unmetEmployment?'入力条件では原則対象外':'条件未確認',unmetEmployment?'勤務条件が変わるときに確認':'対象なら設置は翌日から10日以内、資格取得は翌月10日まで','事業所を管轄するハローワーク','2026～2027年の原則は週20時間以上かつ31日以上の雇用見込み。学生等の例外も確認します。雇用保険の対象外でも、従業員の労災の確認は別に必要です。事業主本人の一般加入の判定ではありません。',['labor']);
  if(!corp)add(2,'individual-soc','個人事業所の健康保険・厚生年金の適用確認','業種・人数で異なる','雇入れ前に確認','事業所を管轄する年金事務所','2026～2027年は、常時5人以上の法定業種（建設業等）が原則対象。個人経営の飲食店等はこの5人基準による強制適用とは異なり、任意適用等を確認します。労災・雇用保険とは別に扱います。',['social']);
 }
 if(staff||corp){
  add(2,'payroll','給与支払事務所等の開設・移転・廃止届出書','給与を支払う場合','給与支払事務所等を開設した日から1か月以内','給与支払事務所等の所在地の所轄税務署','起算日は店舗の開業予定日ではありません。'+(corp?'役員報酬だけを支払う法人でも、給与支払事務所を設ける場合は別途確認します。':before2026?'2025年以前の開業では、開業届に給与等の支払状況を記載した場合に別提出が不要となる場合があります。':'2026年1月1日以後の開業は、給与支払の状況を開業届に記載した場合でも、別途提出が必要です。'),['nta','payroll']);
  add(2,'withholding','源泉所得税等の納付方法を確認','給与等を支払う場合','原則は支払月の翌月10日','給与支払事務所等を管轄する税務署','給与の支給人員が常時10人未満で承認を受けた場合、対象分は1～6月分を7月10日、7～12月分を翌年1月20日までに納付。申請した月の支払分に遡って適用はされません。休日は国税のルールを確認。',['withholding']);
 }
 if(!corp)add(2,'other-conditional','退職に伴う保険・年金の切替などを確認','該当する場合','退職等の事由ごとに確認',isSeto?'居住地が瀬戸市なら瀬戸市役所など':'居住地の市区町村・年金事務所など','会社を辞めて開業する場合、国民健康保険・任意継続・扶養などの選択肢と、国民年金の切替の要否を確認。開業日とは別に期限があります。取引先からインボイスを求められる場合は、登録による消費税の影響も確認します。',isSeto?['insuranceSeto','nta']:['nta']);
 phase[2].sort((a,b)=>a.sort&&b.sort?a.sort.localeCompare(b.sort):a.sort?-1:b.sort?1:0);
 if(corp){
  const d=yearEnd?plusMonths(yearEnd,2):null;
  add(3,'corp-filing','第1期の法人税の確定申告','必要',d?taxText(d):'原則、事業年度終了の日の翌日から2か月以内','法人の納税地の所轄税務署','法人市民税・法人県民税・法人事業税や、該当する場合の消費税は別途確認してください。申告期限の延長等は個別確認。',['corporationFiling']);
 }else add(3,'filing','開業年分の所得税の確定申告','申告が必要な場合',taxText(filing),taxAgency,'開業年の売上・経費を集計し、あわせて納付が必要か確認します。申告義務の有無や期限の特例は個別に確認してください。',year(start)===2026?['filing','tax26']:['filing']);
 if(!corp&&business&&blue)add(3,'pure-loss','赤字なら純損失の繰越しの要件を確認','条件を満たす場合','損失が生じた年分の申告時から','納税地の所轄税務署・税理士','その年に青色申告を行い、事業等の赤字を損益通算しても残る純損失は、原則として翌年以後3年間に繰り越せます。損失年の申告と、その後の連続した確定申告が必要です。開業届や青色申告の申請書を出しただけで適用されず、赤字の全額が自動で対象となるわけでもありません。',['loss','lossLaw']);
 return phase;
}
const $=id=>document.getElementById(id);
function make(t,content,cls){const e=document.createElement(t);if(content!=null)e.textContent=content;if(cls)e.className=cls;return e}
const form=$('form');
function load(key){try{const v=JSON.parse(localStorage.getItem(key)||'[]');return new Set(Array.isArray(v)?v.filter(x=>typeof x==='string'):[])}catch{return new Set()}}
function current(){
 const raw=$('start').value, start=dateFrom(raw), formType=$('form-type').value, corp=formType!=='individual', staff=$('staff').checked;
 if(!start||raw>'2027-12-31')return null;
 return {region:$('region').value,place:window.StartupLocation?.current(),industry:$('industry').value,start,blue:!$('blue').disabled&&$('blue').checked,staff,formType,incorporated:corp?dateFrom($('incorporated').value):null,yearEnd:corp?dateFrom($('year-end').value):null,incomeKind:corp?'business':$('income-kind').value,hours:staff?$('hours').value:'unknown',days:staff?$('days').value:'unknown',invoice:$('invoice').checked,aid:$('aid').checked};
}
function syncControls(){
 const corp=$('form-type').value!=='individual', staff=$('staff').checked;
 $('corp-fields').hidden=!corp;$('staff-fields').hidden=!staff;$('income-fields').hidden=corp;
 $('income-kind').disabled=corp;$('blue').disabled=!corp&&$('income-kind').value!=='business';
 for(const id of ['incorporated','year-end'])$(id).disabled=!corp;
 for(const id of ['hours','days'])$(id).disabled=!staff;
 const end=$('year-end'), reg=$('incorporated');
 end.setCustomValidity(corp&&reg.value&&end.value&&end.value<reg.value?'第1期の決算日は設立登記の日以後の日付を選んでください。':'');
 reg.setCustomValidity(corp&&reg.value&&$('start').value&&reg.value>$('start').value?'法人として営業開始する日以前の設立登記予定日を選んでください。':'');
}
function renderTiming(input){
 const box=$('timing'); if(!input.aid){box.hidden=true;box.replaceChildren();return}
 box.hidden=false;
 const list=make('ul');
 const regional=input.region==='ama'?'あま市の創業促進支援補助金は開業前に申請し、補助事業の着手・支払いは交付決定後です。開業届は実績報告に添付するため、国の創業型も検討するときは両方の申請順序・経費の扱いを先に確認してください。':input.region==='tsushima'?'津島市は創業する前に市へ。国の補助金で提出を急ぐ前に、市と商工会・商工会議所の双方に事情を伝えてください。津島市は他制度の補助対象経費を除きます。さらに、津島市の2027年2月28日支払期限に対し、国第4回の採択発表は同年3月ごろの予定で、交付決定はその後です。制度ごとに費目と時期を両窓口で確認します。':input.region==='kasugai'?'春日井市は創業後に、支払済みの対象経費と開業・登記の証拠で申請します。対象経費や必要書類は市の案内で確認してください。':input.region==='seto'?'瀬戸市では、制度によって証明書・物件・工事の要件が異なります。下の公式資料を見て、契約や開業を進める前に窓口へ。':'市区町村の公募は、予定地を特定して実施の有無・申請順序を公式案内で確認してください。';
 for(const line of [
  '契約・発注をする前：希望する補助金を確認し、見積り・事前相談まで進めます。交付決定前に着手できるかは制度ごとに違います。',
  '開業・登記の前：'+regional,
  '複数の補助金を検討するとき：同じ領収書・経費を重複して申請せず、経費を分けても対象事業の重複が認められるとは限りません。申請前に双方の要領と事務局で確認します。',
  '国の創業型へ申請するとき：開業または設立の証拠が必要。税法上の提出期限まで待つと間に合わない場合があります。店舗の営業許可はまた別の手続きです。',
 ])list.append(make('li',line));
 box.replaceChildren(make('h3','補助金を使うなら、先にここを確認'),list);
}
function render(){
 const input=current();
 if(!input){$('coverage').textContent='対象期間内の開業予定日を入力してください。';return}
 const {industry,region,place,blue,staff,start,formType,incorporated,yearEnd,hours,days,invoice,aid,incomeKind}=input;
 const collection=makePlan(input), total=collection.flat().length;
 const progressLocation=['seto','tsushima','kasugai'].includes(region)?region:(place?.code||place?.pref||region);
 const oldKey=['opening-checklist-v1',region,industry,iso(start),blue,staff].join(':');
 const stateKey=['opening-checklist-v2',progressLocation,industry,iso(start),blue,staff,formType,incorporated?iso(incorporated):'',yearEnd?iso(yearEnd):'',hours,days,invoice,aid,incomeKind].join(':');
 let state=load(stateKey);
 try{if(progressLocation===region&&localStorage.getItem(stateKey)===null&&formType==='individual'&&incomeKind==='business'&&!invoice&&aid&&hours==='unknown'&&days==='unknown')state=load(oldKey);}catch{}
 renderTiming(input);
 const pFlag=staff?(hours==='unknown'||days==='unknown'?'雇用あり（勤務条件は一部未定）':'雇用あり'):'雇用なし';
 const count=()=>collection.flat().filter(t=>state.has(t.id)).length;
 const update=()=>$('status').textContent='チェック済み '+count()+' / '+total+' 件';
 const summary=[place?.name||$('region').selectedOptions[0].textContent,(window.StartupIndustry?.selected()?.label??$('industry').selectedOptions[0].textContent),$('form-type').selectedOptions[0].textContent,'開業日・予定日：'+fmt(start),blue?'青色申告を希望':formType==='individual'&&incomeKind!=='business'?'所得区分：'+$('income-kind').selectedOptions[0].textContent:'青色申告は表示しない',pFlag];
 $('summary').textContent=summary.join(' ／ ');
 const placeScope=place?.name?place.name+'：':'';
 const regionNote=placeScope+(region==='seto'?'全国共通の手続きと、愛知県・瀬戸市で確認済みの手続きを表示します。':['tsushima','kasugai','ama'].includes(region)?'全国共通と、愛知県・市の確認済み情報を表示します。消防・保健所の提出先は別途確認してください。':region==='aichi'?'全国共通と愛知県の確認済みの手続きを表示します。選択した市区町村の個別手続きは未収録です。':'全国共通の手続きを表示します。この都道府県・市区町村の個別手続きや補助金は未収録です。');
 const coverage=make('p',regionNote+(industry==='construction'?' 建設業は契約前に許可の要否を確認します。':industry==='cafe'?' 通常の店内調理・提供を想定しています。':I?.rules[industry]?' 選んだ営業形態について公式資料で確認した案内があります。最終的な要否は所管窓口に確認してください。':' この業種の許認可は未判定です。'));
 const local=make('a',refs.municipalityDirectory[0]);local.href=refs.municipalityDirectory[1];local.target="_blank";local.rel="noopener noreferrer";coverage.append(document.createTextNode(' '),local);
 $('coverage').replaceChildren(coverage);
 const frag=document.createDocumentFragment();
 for(let i=0;i<collection.length;i++){
  const group=make('section',null,'group'), head=make('h3');
  head.append(make('span',String(i+1).padStart(2,'0'),'step-n'),document.createTextNode(phases[i]));
  group.append(head);
  for(const t of collection[i]){
   const card=make('article',null,'card');card.dataset.step=t.id;
   const top=make('div',null,'card-top'), label=make('label'), toggle=make('input');
   toggle.type='checkbox';toggle.checked=state.has(t.id);
   const paint=()=>card.classList.toggle('is-done',toggle.checked);paint();
   toggle.addEventListener('change',()=>{if(toggle.checked)state.add(t.id);else state.delete(t.id);paint();update();try{localStorage.setItem(stateKey,JSON.stringify([...state]))}catch{}});
   label.append(toggle,document.createTextNode(t.title));
   top.append(label,make('span',t.kind,'badge'+(t.kind==='準備の目安'||t.kind==='要確認'?' note':'')));
   const meta=make('p','窓口：'+t.office,'card-meta');
   const links=make('p',null,'card-meta');
   for(const src of t.sources){
    const a=make('a',refs[src][0]);a.href=refs[src][1];a.target="_blank";a.rel="noopener noreferrer";links.append(a);
   }
   card.append(top,make('p',t.when,'card-deadline'),meta);
   if(Array.isArray(t.detail)){
    const facts=make('dl',null,'card-facts');
    for(const [key,value] of t.detail){const row=make('div');row.append(make('dt',key),make('dd',value));facts.append(row);}
    card.append(facts);
   }else card.append(make('p',t.detail));
   if(links.hasChildNodes())card.append(links);
   group.append(card);
  }
  frag.append(group);
 }
 $('timeline').replaceChildren(frag);
 update();
}
form.addEventListener('change',syncControls);
form.addEventListener('startup:industry',()=>{syncControls();if(form.checkValidity())render()});
form.addEventListener('startup:location',()=>{syncControls();if(form.checkValidity())render()});
form.addEventListener('submit',e=>{e.preventDefault();syncControls();if(form.reportValidity())render()});
$('sample').addEventListener('click',()=>{form.reset();window.StartupIndustry?.reset();window.StartupLocation?.reset();syncControls();render()});
$('print').addEventListener('click',()=>{syncControls();if(form.reportValidity()){render();window.print()}});
syncControls();render();
