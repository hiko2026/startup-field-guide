"use strict";
const $=id=>document.getElementById(id);
const I=window.StartupIndustryRules;
const ref={
 etaxPlannedDate:["National Tax Agency · Planned e-Tax acceptance date","https://www.e-tax.nta.go.jp/topics/2026/topics_20261125_shiyo.htm"],
 tokyoCorporate:["Tokyo Metropolitan Tax Bureau · Tax offices for the 23 wards","https://www.tax.metro.tokyo.lg.jp/jimusho/jimusho"],
 localDirectory:["J-LIS · Official local government websites","https://www.j-lis.go.jp/spd/map-search/cms_1069.html"],
 old:["National Tax Agency · Former opening notice rule","https://www.nta.go.jp/publication/pamph/koho/kurashi/pdf/22.pdf"],
 opening:["National Tax Agency · Sole proprietor opening notice","https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/shinkoku/annai/04.htm"],
 income:["National Tax Agency · Business vs. miscellaneous income","https://www.nta.go.jp/law/tsutatsu/kihon/shotoku/kaisei/221007/pdf/02.pdf"],
 blue:["National Tax Agency · Apply for blue return status","https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/shinkoku/annai/09.htm"],
 return:["National Tax Agency · Income tax return","https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2020.htm"],
 books:["National Tax Agency · Sole proprietor bookkeeping","https://www.nta.go.jp/taxes/shiraberu/shinkoku/kojin_jigyo/index.htm"],
 registration:["Ministry of Justice · Company registration","https://www.moj.go.jp/MINJI/minji06_00144.html"],
 corp:["National Tax Agency · New company notifications","https://www.nta.go.jp/taxes/shiraberu/taxanswer/hojin/5100.htm"],
 corpReturn:["National Tax Agency · Corporate tax deadlines","https://www.nta.go.jp/publication/pamph/hojin/aramashi2024/pdf/01.pdf"],
 aichi:["Aichi · Individual business tax opening report","https://www.pref.aichi.jp/soshiki/zeimu/0000041887.html"],
 aichiCorp:["Aichi · Corporate establishment report","https://www.pref.aichi.jp/soshiki/zeimu/0000041892.html"],
 permit:["Ministry of Health, Labour and Welfare · Food permits","https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/shokuhin/kigu/index_00010.html"],
 aichiFood:["Aichi · Food permit forms and instructions","https://www.pref.aichi.jp/site/gyoute/2040.html"],
 setoFood:["Aichi · Seto Public Health Center food guidance","https://www.pref.aichi.jp/soshiki/seto-hc/food-safety.html"],
 fire:["Seto Fire Department · Building use notifications","https://www.city.seto.aichi.jp/docs/2019/04/25/00100/"],
 construction:["Ministry of Land, Infrastructure, Transport and Tourism · Construction licenses","https://www.mlit.go.jp/totikensangyo/const/1_6_bt_000080.html"],
 aichiConstruction:["Aichi · Construction license forms and instructions","https://www.pref.aichi.jp/site/kensetsugyo-fudosangyo/dl-page-kyoka.html"],
 labor:["Ministry of Health, Labour and Welfare · Employment and labor insurance","https://www.mhlw.go.jp/content/11909000/001654692.pdf"],
 payroll:["National Tax Agency · Establishment of a payroll office","https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/gensen/annai/1648_11.htm"],
 social:["Japan Pension Service · Employer registration","https://www.nenkin.go.jp/service/kounen/tekiyo/jigyosho/20150311.html"],
 grant:["Startup subsidy Round 4 · Application schedule","https://r6.jizokukahojokin.info/sogyo/oubo4.php"],
 grantRules:["Startup subsidy Round 4 · Guidelines, version 9","https://r6.jizokukahojokin.info/sogyo/doc/r6_koubover9_sogyo4.pdf"],
 amaStartup:["Ama · Startup promotion grant and forms","https://www.city.ama.aichi.jp/bussiness/sangyo/1003795/1010256.html"],
 amaRules:["Ama · Startup promotion grant rules (PDF)","https://www.city.ama.aichi.jp/_res/projects/default_project/_page_/001/010/256/yokou414.pdf"],
 amaSupport:["Ama · Certified startup support and chamber dues grant","https://www.city.ama.aichi.jp/bussiness/sangyo/1003795/1003798.html"],
 amaDues:["Ama · Chamber membership dues grant rules (PDF)","https://www.city.ama.aichi.jp/_res/projects/default_project/_page_/001/003/798/youkou2.0.pdf"],
 municipalGrantSearch:["SMRJ J-Net21 · Search by prefecture and municipality","https://j-net21.smrj.go.jp/snavi2/results.php"],
 tsushima:["Tsushima · Municipal startup subsidy rules","https://www.city.tsushima.lg.jp/shisei/shigotokanren/sougyousienhozyokin.html"],
 kasugai:["Kasugai · Municipal startup subsidy rules","https://www.city.kasugai.lg.jp/business/kigyo/1009878/1019695.html"],
 setoSupport:["Seto · Municipal certified startup support","https://www.city.seto.aichi.jp/docs/2018/05/11/00103/"],
 setoStore:["Seto · October 2026 municipal bulletin (PDF)","https://www.city.seto.aichi.jp/docs/2026/09/17/00708042702/files/a4.pdf"],
 setoMaker:["Seto · Workshop startup grant","https://www.city.seto.aichi.jp/docs/2018/01/17/00022/"],
 locality:["Small and Medium Enterprise Agency · Certified municipal startup support directory","https://www.chusho.meti.go.jp/keiei/chiiki/sougyo_keikaku.html"],
 aichiLocal:["Aichi · Local support directory","https://www.pref.aichi.jp/site/service/shien.html"],
 aichiLoan:["Aichi · Business financing rules","https://www.pref.aichi.jp/soshiki/kinyu/yuusi-yoko.html"],
 aichiStartup:["Aichi · FY2026 startup subsidy call","https://www.pref.aichi.jp/press-release/startup-hojokin2026.html"],
 startupLoan:["Japan Finance Corporation · Startup financing program","https://www.jfc.go.jp/n/finance/search/01_sinkikaigyou_m.html"],
 loan:["Japan Finance Corporation · Startup loan process","https://www.jfc.go.jp/n/finance/flow/tetsudukij_c.html"],
 invoice:["National Tax Agency · Qualified invoice issuer registration","https://www.nta.go.jp/taxes/shiraberu/zeimokubetsu/shohi/keigenzeiritsu/invoice_shinsei.htm"],
 setoCorp:["Seto · Municipal corporate tax forms","https://www.city.seto.aichi.jp/docs/2010/11/10/01505/index.html"],
 tsushimaCorp:["Tsushima · Municipal corporate tax forms","https://www.city.tsushima.lg.jp/kurashi/zeikin/shizei/houjinshiminzei/houjintodokedesyo.html"],
 kasugaiCorp:["Kasugai · Municipal corporate tax forms","https://www.city.kasugai.lg.jp/kurashi/1027725/shinsei/shinsei/zeikin/houjinsetsuritsu.html"],
 employment:["Hello Work · Employment insurance forms","https://hoken.hellowork.mhlw.go.jp/static/ichiran.html"],
};
const node=(tag,content)=>{const v=document.createElement(tag);if(content)v.textContent=content;return v};
const link=(url,txt)=>{const a=node("a",txt);a.href=url;if(/^https?:/i.test(url)){a.target="_blank";a.rel="noopener noreferrer"}return a};
function date(s){if(!/^\d{4}-\d\d-\d\d$/.test(s))return null; const d=new Date(s+"T00:00:00Z");return !Number.isNaN(+d)&&d.toISOString().slice(0,10)===s?d:null}
const dt=(y,m,d)=>new Date(Date.UTC(y,m,d));
const y=d=>d.getUTCFullYear(),m=d=>d.getUTCMonth(), day=d=>d.getUTCDate();
const dateText=d=>new Intl.DateTimeFormat("en-US",{timeZone:"UTC",year:"numeric",month:"long",day:"numeric"}).format(d);
const plusMonths=(d,n)=>dt(y(d),m(d)+n,Math.min(day(d),day(dt(y(d),m(d)+n+1,0))));
const plusDays=(d,n)=>dt(y(d),m(d),day(d)+n);
const ordinary=d=>"Ordinary date: "+dateText(d);
const setup=$("setup");
function sync(){
 const corporate=$("structure").value!=="sole";
 $("activity-wrap").hidden=corporate;$("activity").disabled=corporate;
 $("reg-wrap").hidden=!corporate;$("registration").disabled=!corporate;
}
function plan(){
 const start=date($("start").value);
 if(!start)return;
 const region=$("region").value,industry=$("industry").value,structure=$("structure").value,corp=structure!=="sole",business=$("activity").value==="business",aichi=region!=="other",seto=region==="seto",pre26=y(start)<2026,filing=dt(y(start)+1,2,15),reg=date($("registration").value);
 const groups=["Before committing to a site or order","Before opening","After starting or incorporating","First tax return"].map(t=>({t,c:[]}));
 const add=(i,title,when,what,...sources)=>groups[i].c.push({title,when,what,sources});
 if(industry==="disability-group-home"&&I?.groupHomePlan){
  const {fields,refs}=I.groupHomePlan(window.StartupLocation?.current(),aichi,'en',corp);
  add(0,fields[0],fields[2],fields[1]+'. '+fields[4]+' Contact: '+fields[3]+'.',...refs);
  if(!corp)return {groups,start};
 }
 if(corp)add(0,"Prepare articles and register your company","Before operating as a corporation",structure==="kk"?"A KK generally requires notarized articles of incorporation. Confirm capital payment, registration and required attachments with the Legal Affairs Bureau.":"A GK does not need notarization of its articles. Confirm capital contributions, registration and required attachments with the Legal Affairs Bureau.","registration");
 if(industry==="food"){
  add(0,"Take your kitchen layout to the public health center","Before signing a lease or ordering work","Show the premises, planned menu and kitchen layout. Confirm permit category, layout standards and inspection timing. Food manufacturing or wholesale may require a separate permit.",seto?"setoFood":aichi?"aichiFood":"permit");
  add(1,"Arrange food hygiene controls, apply and pass inspection","Obtain the permit before operating","Choose the required food sanitation manager and prepare hygiene controls and records under HACCP-based rules. Ask the public health center what it needs and when inspection is available.",seto?"setoFood":aichi?"aichiFood":"permit");
 } else if(industry==="construction"){
  add(0,"Check whether a construction license is required","Before accepting or signing a contract","For general building work, the minor-work exception generally applies below ¥15 million per contract (tax included) or to a wooden residential project below 150 m² under the stated conditions. For other construction, the threshold is below ¥5 million (tax included). The exact amount is not below the threshold. Ask the licensing authority about mixed-use buildings, client-supplied materials and contract splitting.","construction",...(aichi?["aichiConstruction"]:[]));
  } else if(industry!=="disability-group-home"){
  const rule=I?.rules[industry], fields=rule?.en??I?.generic.en??['Check industry-specific permits','Not assessed','Before signing','Local authority','Ask the local authority which licences apply.'];
  add(rule?.phase??0,fields[0],fields[2],fields[1]+'. '+fields[4]+' Contact: '+fields[3]+'.',...(rule?[...rule.sources,...(aichi?rule.local:[])]:I?['bizGuide']:[]));
 }
 if(I&&(industry==="food"||industry==="alcohol-onsite"))add(0,"Check separate police procedures for late-night or entertainment service","Before committing to premises","Alcohol service after midnight or customer entertainment can trigger a separate police notification or licence. Ask the local police based on the actual hours and services.","night","nightNotice");
 if(seto)add(1,"Check the fire department building-use notice","If applicable, at least 7 days before first use","For your planned date, if it is also the first date of building use, the seven-day reference date is "+dateText(plusDays(start,-7))+". Confirm applicability and office closures with Seto Fire Department.","fire");
 else add(1,"Check fire and building-use notices","Before first use; ask the local authority","Tell the local fire authority how the property will be used and when you will first use it. Confirm which notices are needed and when to file them.");
 if($("aid").checked){
  add(0,"National small business sustainability subsidy · Startup track, Round 4","Form 4 request by December 4, 2026; online submission by December 15, 2026, 5 p.m. Japan time","The qualifying support date and actual start or incorporation date must both fall from December 15, 2025 to December 15, 2026. Obtain the municipality's certificate and proof of actual start or incorporation before applying. Starting to sell may wait until the subsidized project ends; a future opening date on a notice does not qualify. Award selection is not a grant decision. Orders, contracts and payments made before the grant decision are generally excluded. These are published Round 4 dates, not a confirmation that applications are still open.","grant","grantRules");
  if(region==="ama"){
   add(0,"Ama · Get the certified startup support certificate","Begin before applying for the city grant","Complete qualifying support such as the AMA Startup School or accredited consultations. Ask Ama about current options and eligibility.","amaSupport");
   add(0,"Ama · Startup promotion grant (FY2026)","Apply before starting. Expected deadline under the city’s office-closure rule: February 1, 2027; confirm availability and budget.","For new businesses in Ama with the support certificate and intent to join the chamber. Half of eligible costs up to ¥200,000, or up to ¥100,000 if applying only for incorporation expenses. Advertising, eligible premises renovation and incorporation may qualify. Confirm VAT and the cap when combining costs: the summary and rules differ. Start and pay after grant approval. Costs must be paid by the end of February; report within 30 days of completion or by the end of February, whichever is earlier. The opening notice or certificate of incorporation is submitted with the report.","amaStartup","amaRules");
   add(2,"Ama · Chamber dues grant","After joining and paying this fiscal year’s dues, and before one year passes from certificate issuance","A separate grant for new Ama businesses that join the chamber. The ceiling is ¥12,000 for sole proprietors or ¥13,000 for companies. Ask the city about filing dates and detailed rules.","amaSupport","amaDues");
  }
  else if(region==="tsushima")add(0,"Tsushima startup grant","Consult and apply before starting. Published deadline: January 31, 2027; earlier if funds run out.","Eligible business location and residence, qualifying startup support and other rules apply. Start grant-funded work and pay eligible bills only after the grant decision. The published opening and payment deadline is February 28, 2027. Verify contract timing with the city first.","tsushima");
  else if(region==="kasugai")add(2,"Kasugai startup grant","Apply by the date five years after opening.","This is for eligible businesses that have already started. Sole proprietors need both a home address and a business location in Kasugai. Companies need their registered head office in Kasugai. Recognized startup support and evidence of eligible costs already paid are also required. Check eligible costs and documents with the city.","kasugai");
  else if(seto){
   add(0,"Seto · Certified municipal startup support","Contact the city before registering a company if you want tax relief","Seto's designated individual consultations require at least four sessions over at least one month; designated training is another route. A qualifying municipal certificate is not itself a grant. It can help with eligible registration-tax relief or a reduced Japan Finance Corporation loan rate.","setoSupport","startupLoan");
   add(0,"Seto · Vacant-store subsidy in central shopping districts","Published autumn 2026 application window closed October 30; no following call verified","The program concerns rent or refurbishment when opening in eligible vacant shops in three designated central shopping districts. Not all Seto locations or industries qualify.","setoStore");
   if(["other","craft","manufacturing"].includes(industry))add(0,"Seto · Workshop startup grant","Rent: within 30 days, counted from the day after signing the lease. Refurbishment: submit at least 10 days before work begins.","For qualifying makers setting up a workshop in Seto. The city describes eligible training, startup support or exhibition experience, plus expected exhibition activity. Ask the city about current availability before committing.","setoMaker");
  }else add(0,"Find your municipality's certified startup support","Check the exact municipality before registration or committing to costs","Use the official directory to find recognized mentoring and certificate requirements. The guide does not yet assess named grants for the selected municipality.","locality",...(aichi?["aichiLocal"]:[]));
  add(0,"Check independent municipal startup grants","Before starting, signing a contract, or ordering work","Search J-Net21 by prefecture and municipality, then confirm any matches with the local government. A missing result does not establish that no grant is available.","municipalGrantSearch","localDirectory");
  if(aichi){
   add(0,"Aichi · Startup support financing","Ask participating lenders while planning business expenses","This is a repayable loan, not a subsidy. Eligible startup equipment or operating costs may be financed, subject to lender and guarantee approval.","aichiLoan");
   add(0,"Aichi · Startup subsidy, fiscal 2026","Applications closed June 30, 2026; no later call verified","Aichi published this program for qualifying high-growth projects that use technology or similar approaches to solve regional problems. It is not a general startup grant.","aichiStartup");
  }
  add(0,"Discuss an optional startup loan","Before committing to lease, equipment or other major costs","Prepare your business plan, cash flow estimate and quotes. Early consultation is separate from a formal application and approval.","startupLoan","loan");
 }
 add(1,"Set up bookkeeping","From the preparation stage","Separate business transactions. Keep receipts, invoices and supporting documents for initial expenses.","books");
 if($("invoice").checked)add(1,"Check qualified invoice registration","Before choosing a registration date","It is not required for every startup. Registration affects consumption tax obligations. Check business needs and effective date with the tax office.","invoice");
 if(corp){
  add(2,"Submit the national corporate establishment notification",reg?ordinary(plusMonths(reg,2)):"Within two months of establishment","Use the company establishment date, not the date your shop opens. Check requirements at the tax office responsible for the corporation.","corp");
  if($("blue").checked)add(2,"Apply for corporate blue return status","Day before the earlier of the three-month point after establishment and the first fiscal year-end","Confirm the precise date with the tax office, especially for a short first fiscal year.","corp");
  if(aichi)add(2,"File the Aichi corporate establishment report","Within two months of establishment or opening the office","This is separate from the national and municipal notifications.","aichiCorp");
  const tokyoWard=/^131(?:0[1-9]|1[0-9]|2[0-3])$/.test(window.StartupLocation?.current()?.code??"");
  if(tokyoWard)add(2,"Check Tokyo metropolitan corporate tax notifications","Confirm with the metropolitan tax office","In Tokyo’s 23 wards, the municipal corporate inhabitant-tax component is handled as metropolitan tax. Confirm the filing office, documents and deadlines.","tokyoCorporate");
  else add(2,"Check municipal corporate tax notification","Check local deadlines","Ask the city where the office is located about its notice and documents.",...({seto:["setoCorp"],tsushima:["tsushimaCorp"],kasugai:["kasugaiCorp"]}[region]??[]));
  add(2,"Confirm employer health insurance and pension enrollment","When coverage applies","A one-person company may be subject to coverage if its full-time representative receives director pay. Verify with the Japan Pension Service.","social");
  add(3,"File the first corporate tax return","Generally within two months of the first fiscal year-end","Confirm the corporate fiscal year-end and separate prefectural, municipal and consumption tax obligations.","corpReturn");
 } else {
  if(business){
   add(2,"File the sole proprietor opening notice",ordinary(pre26?plusMonths(start,1):filing),pre26?"For openings through 2025, the national deadline was generally one month from starting.":"Rule change: openings through December 31, 2025 generally had one month to file. For openings from January 1, 2026, use the national income tax filing deadline for the opening year. The blue return application, prefectural notice and grant application each have their own deadlines. The combined e-Tax form is scheduled to open on January 4, 2027. It does not change filing deadlines. If an earlier deadline applies, use a currently available filing method without waiting.",pre26?"old":"opening","etaxPlannedDate");
   if($("blue").checked)add(2,"Apply for blue return status",ordinary(m(start)===0&&day(start)<=15?dt(y(start),2,15):plusMonths(start,2)),"For first-year blue return status, a January 1–15 start generally means March 15 that year. For later starts, apply within two months of actual opening. This is separate from the opening notice.","blue");
  }else add(2,"Verify how income is classified","Ask the tax office if uncertain","If the activity generates only confirmed miscellaneous income, do not use the business opening notice and blue return deadlines as though it were business income. Classification is not determined by revenue alone.","income");
  if(aichi)add(2,"Check the Aichi business opening report","For taxable business types: within one month of starting","The prefectural report is separate from the national opening notice. The prefecture lists restaurant operation as a taxable business type. Confirm your case, as well as the filing office and closure dates.","aichi");
  else add(2,"Check local opening notifications","Ask your prefecture and city","The Aichi one-month rule is not applied here.");
  add(3,"Check the first individual income tax return",ordinary(filing),"If required, file the income tax return for the opening year. Verify any consumption tax obligations separately.","return");
 }
 if($("staff").checked){
  add(1,"Prepare employment terms and verify insurance coverage","Before hiring","Confirm working conditions documents and applicability of workers’ compensation, employment insurance and social insurance. The rules use employee hours, expected employment length and other exceptions.","labor","social");
  add(2,"Check worker insurance establishment and estimated premiums","10 days for the establishment notice and 50 days for estimated premiums, counted from the day after insurance is established","Consult the local Labour Standards Inspection Office about the date the insurance relationship starts, and Hello Work about whether and when employment insurance notices apply.","labor","employment");
 }
 if($("staff").checked||corp)add(2,"Check the payroll office notification","When applicable, within one month of opening the payroll office","Not necessarily the same date as opening the business. For sole proprietors opening in 2026 or later, the payroll office notice is separate even when payroll information is included in the opening notice.","payroll");
 return {groups,start};
}
for(const [key,[,en,url]] of Object.entries(I?.sources??{}))ref[key]=[en,url];
function draw(focus){
 const p=plan();if(!p)return;
 const {groups,start}=p;
 $("summary").textContent=[window.StartupLocation?.current()?.name||$("region").selectedOptions[0].text,(window.StartupIndustry?.selected()?.label??$("industry").selectedOptions[0].text),$("structure").selectedOptions[0].text].concat(dateText(start)).join(" · ");
 const area=$("region").value, coverage=$("en-coverage");
 if(coverage) {
   coverage.textContent=(area==="other"?"National procedures are shown. Specific local procedures and grants are not verified for this location. ":area==="aichi"?"National procedures and verified Aichi Prefecture coverage are shown. Municipal procedures are not yet verified for this location. ":"National procedures and selected, verified Aichi and municipal guidance are shown. ");
   coverage.append(link(ref.localDirectory[1],ref.localDirectory[0]+" (Japanese)"));
 }
 $("timeline").replaceChildren(...groups.map(({t,c})=>{
  const s=node("section");s.append(node("h3",t));
  for(const {title,when,what,sources} of c){
   const article=node("article"),d=node("p",when);d.className="date";
   article.append(node("h4",title),d,node("p",what));
   for(const k of sources){const [label,url]=ref[k],p=node("p");p.append(link(url,label+" (official guidance in Japanese)"));article.append(p)}
   s.append(article);
  }
  return s;
 }));
 if(focus)$("results").focus();
}
Object.assign(ref,{"nagoyaTax":["Nagoya · Municipal corporate tax · New office or closure notice","https://www.city.nagoya.jp/jigyou/zei/1037360/1011928/1011930.html"],"nagoyaFood":["Nagoya · Food business permit application","https://www.city.nagoya.jp/kenkofukushi/eisei/1014927/1015056/1015059/1015064.html"],"nagoyaFoodNotice":["Nagoya · Food business notification","https://www.city.nagoya.jp/kenkofukushi/eisei/1014927/1015056/1015059/1015063.html"],"nagoyaFire":["Nagoya · Fire department building-use notification","https://www.city.nagoya.jp/bousai/shoubou/1013208/1011202/1011392/1011398.html"],"nagoyaSupport":["Nagoya · Certified startup support · Certificate application","https://www.city.nagoya.jp/jigyou/sangyou/1026356/1035070/1026821/1026822.html"],"nagoyaLaundry":["Nagoya · Laundry premises opening notice","https://www.city.nagoya.jp/jigyou/eisei/1034658/1011434/1033961.html"],"nagoyaTherapy":["Nagoya · Therapy practice opening notifications","https://www.city.nagoya.jp/jigyou/eisei/1034658/1011504/"],"nagoyaPharmacy":["Nagoya · Pharmacy opening permit application","https://www.city.nagoya.jp/jigyou/eisei/1034658/1011523/1011524.html"]});
const forms=[
 ["Nagoya","nagoya","Municipal corporate tax · New office or closure notice","nagoyaTax"],
 ["Nagoya","nagoya","Food business permit application","nagoyaFood"],
 ["Nagoya","nagoya","Food business notification","nagoyaFoodNotice"],
 ["Nagoya","nagoya","Fire department building-use notification","nagoyaFire"],
 ["Nagoya","nagoya","Certified startup support · Certificate application","nagoyaSupport"],
 ["Nagoya","nagoya","Laundry premises opening notice","nagoyaLaundry"],
 ["Nagoya","nagoya","Therapy practice opening notifications","nagoyaTherapy"],
 ["Nagoya","nagoya","Pharmacy opening permit application","nagoyaPharmacy"],

 ["National","national","Sole proprietor opening / closure notice","opening","https://www.nta.go.jp/taxes/tetsuzuki/shinsei/annai/shinkoku/pdf/r06/05.pdf"],
 ["National","national","Blue return approval application","blue"],
 ["National","national","Corporate establishment notification","corp","https://www.nta.go.jp/law/tsutatsu/kobetsu/hojin/010705/pdf/HOZ600.pdf"],
 ["National","national","Payroll office notification","payroll"],
 ["National","national","Employment insurance establishment and enrollment forms","employment"],
 ["Aichi Prefecture","aichi","Individual business opening report","aichi","https://www.pref.aichi.jp/uploaded/attachment/358698.pdf"],
 ["Aichi Prefecture","aichi","Corporate establishment / office opening report","aichiCorp","https://www.pref.aichi.jp/uploaded/attachment/360011.pdf"],
 ["Aichi Prefecture","aichi","Food business permit application","aichiFood"],
 ["Aichi Prefecture","aichi","Construction license applications","aichiConstruction"],
 ["Seto","seto","Fire department building-use notifications","fire"],
 ["Seto","seto","Municipal corporate tax notifications","setoCorp"],
 ["Ama","ama","Startup promotion grant application, plan and completion report","amaStartup"],
 ["Ama","ama","Chamber membership dues grant application","amaSupport"],
 ["Tsushima","tsushima","Municipal corporate tax and sole proprietor forms","tsushimaCorp"],
 ["Kasugai","kasugai","Municipal corporate establishment / changes form","kasugaiCorp","https://www.city.kasugai.lg.jp/_res/projects/default_project/_page_/001/009/659/2-202104houjinsetsuritsuidotodokedesho.pdf"]
];
function showForms(){
 const q=$("form-query").value.trim().toLowerCase(),area=$("form-area").value;
 const list=forms.filter(([issuer,a,title])=>(!area||a===area)&&(!q||q.split(/\s+/).every(v=>(issuer+" "+title).toLowerCase().includes(v))));
 $("form-count").textContent=list.length+" matching "+(list.length===1?"entry":"entries")+(list.length?".":". Try a different search or consult the Japanese directory.");
 $("form-results").replaceChildren(...list.map(([issuer,,title,k,file])=>{
  const a=node("article");a.append(node("h3",title),node("p",issuer),link(file??ref[k][1],file?"Download official form in Japanese (PDF)":"Official form in Japanese — issuing authority page"));
  if(file){const p=node("p");p.append(link(ref[k][1],"Official instructions in Japanese"));a.append(p);}
  return a;
 }));
}
$("structure").addEventListener("change",sync);
setup.addEventListener("startup:industry",()=>{if(setup.checkValidity())draw(false)});
setup.addEventListener("startup:location",()=>{if(setup.checkValidity())draw(false)});
setup.addEventListener("submit",e=>{e.preventDefault();draw(true)});
setup.addEventListener("reset",()=>setTimeout(()=>{sync();draw(false)},0));
$("print").addEventListener("click",()=>window.print());
$("form-query").addEventListener("input",showForms);
$("form-area").addEventListener("change",showForms);
sync();draw(false);showForms();
