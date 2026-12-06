(() => {
  "use strict";
  const data = window.STARTUP_LOCATIONS, root = document.getElementById("location-picker");
  if (!data || !root) return;
  const english = document.documentElement.lang === "en";
  const t = (ja, en) => english ? en : ja;
  const get = id => document.getElementById(id);
  const pref = get("loc-pref"), city = get("loc-city"), legacy = get("region"), query = get("loc-query"), matches = get("loc-matches"), count = get("loc-count"), status = get("loc-status");
  const expansion=get("loc-map-panel"), host=get("loc-map"), mapStatus=get("loc-map-status"), confirm=get("loc-map-confirm"), centerButton=get("loc-map-center");
  const known={"23204":"seto","23208":"tsushima","23206":"kasugai","23237":"ama"};
  const enKnown={"23204":"Seto","23208":"Tsushima","23206":"Kasugai","23237":"Ama"};
  const sample="23204", mic="https://www.soumu.go.jp/main_content/000925835.xlsx";
  const placeLabel = (code) => {
    const raw=data.places[code]?.[0];
    return english && enKnown[code] ? enKnown[code]+" ("+raw+")" : raw;
  };
  const prefLabel = code => data.prefectures[code]?.[english?1:0];
  const fullLabel = code => [prefLabel(code.slice(0,2)),placeLabel(code)].filter(Boolean).join(english?" / ":" ");
  const norm = s => s.normalize("NFKC").toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/[\s,、/・-]+/g,"");
  const all=Object.entries(data.places).sort(([a],[b])=>a.localeCompare(b)).map(([code,[name,kana]]) => {
    const [p,e,k]=data.prefectures[code.slice(0,2)];
    return {code, terms:[p+name,k+kana,name+p,kana+k,e,e+name,enKnown[code]||""].filter(Boolean).map(norm)};
  });
  for (const code of Object.keys(data.prefectures).sort()) pref.add(new Option(prefLabel(code),code));
  function fillCities(p, code) {
    city.replaceChildren(new Option(t("市区町村は未定","Municipality not decided"),""));
    for (const row of all) if (row.code.startsWith(p)) city.add(new Option(placeLabel(row.code),row.code));
    city.value=code || "";
  }
  function current() {
    const p=pref.value, c=city.value;
    const bucket=c&&known[c] ? known[c] : p==="23"?"aichi":"other";
    return {pref:p,code:c,bucket,name:c?fullLabel(c):prefLabel(p),localName:c?placeLabel(c):null};
  }
  let map=null, mapLoading=null, candidate=null, pin=null, positionController=null, reverseController=null;
  function clearCandidate() {
    reverseController?.abort();reverseController=null;candidate=null;confirm.disabled=true;
    if (pin && map) {map.removeLayer(pin);pin=null;}
  }
  function changed({emit=true,pan=true}={}) {
    const selected=current();
    legacy.value=selected.bucket;
    status.textContent=t("選択中：","Selected: ")+selected.name;
    if (emit) root.dispatchEvent(new Event("startup:location",{bubbles:true}));
    if (pan && map && expansion.open) moveToSelection();
  }
  function setPlace(code,opts) {
    if (!data.places[code]) return false;
    pref.value=code.slice(0,2);fillCities(pref.value,code);changed(opts);return true;
  }
  pref.addEventListener("change",()=>{fillCities(pref.value,"");changed();});
  city.addEventListener("change",()=>changed());
  function found() {
    const terms=query.value.trim().split(/\s+/).map(norm).filter(Boolean);
    return terms.length?all.filter(row=>terms.every(q=>row.terms.some(s=>s.includes(q)))):[];
  }
  function hideSearch() {count.textContent="";matches.replaceChildren();}
  function chooseSearch(code) {
    if(setPlace(code)) {query.value="";hideSearch();city.focus();}
  }
  query.addEventListener("input",()=>{
    hideSearch();
    if(!query.value.trim()) return;
    const rows=found();
    count.textContent=rows.length?t(rows.length+"件。都道府県名も見て選んでください。",rows.length+" matches. Check the prefecture name."):t("見つかりません。市・区・町・村を省いて試してください。","No results. Try a shorter municipality name.");
    for (const {code} of rows.slice(0,15)) {
      const b=document.createElement("button");b.type="button";b.textContent=fullLabel(code);
      b.addEventListener("click",()=>chooseSearch(code));matches.append(b);
    }
    if(rows.length>15)count.textContent+=t(" 最初の15件を表示しています。"," Showing the first 15.");
  });
  query.addEventListener("keydown",e=>{
    if(e.key==="Escape"){query.value="";hideSearch();}
    if(e.key==="Enter"){e.preventDefault();if(!e.isComposing){const rows=found();if(rows.length===1)chooseSearch(rows[0].code);else matches.firstElementChild?.focus();}}
  });
  async function requestJSON(url,controller) {
    const timeout=setTimeout(()=>controller.abort(),8000);
    try {
      const r=await fetch(url,{signal:controller.signal,referrerPolicy:"no-referrer",credentials:"omit"});
      if(!r.ok) throw Error("map code "+r.status);
      return await r.json();
    } finally {clearTimeout(timeout);}
  }
  async function moveToSelection() {
    clearCandidate();
    positionController?.abort();positionController=null;
    const selected=current();
    if(selected.code===sample){map.setView([35.22374,137.084045],12);mapStatus.textContent=t("地図をタップして市区町村を確認できます。","Tap the map to look up a municipality.");return;}
    const c=positionController=new AbortController();
    const name=data.prefectures[selected.pref][0]+(data.places[selected.code]?.[0]??"");
    mapStatus.textContent=t("地図の表示位置を確認しています…","Finding the area on the map…");
    try {
      const res=await requestJSON("https://msearch.gsi.go.jp/address-search/AddressSearch?q="+encodeURIComponent(name),c);
      if(positionController!==c)return;
      const exact=res.find(r=>norm(r.properties?.title??"")===norm(name));
      const xy=(exact??(res.length===1?res[0]:null))?.geometry?.coordinates;
      if(!Array.isArray(xy)||!xy.slice(0,2).every(Number.isFinite))throw Error("unknown center");
      map.setView([xy[1],xy[0]],selected.code?12:8);
      mapStatus.textContent=t("地図をタップして市区町村を確認できます。","Tap the map to look up a municipality.");
    } catch {if(positionController===c) mapStatus.textContent=t("選択地域へ移動できません。地図を動かすか、上の一覧・検索をご利用ください。","Could not center the map here. Pan the map or use the list and search above.");}
  }
  async function pickPoint(latlng) {
    positionController?.abort();positionController=null;
    clearCandidate();
    const {lat,lng}=latlng;
    if (map.getZoom()<8) {map.setView(latlng,8);mapStatus.textContent=t("拡大しました。市区町村の場所をもう一度選んでください。","Zoomed in. Choose the location again.");return;}
    const c=reverseController=new AbortController();
    mapStatus.textContent=t("この地点の市区町村を調べています…","Looking up the municipality…");
    try {
      const url="https://mreversegeocoder.gsi.go.jp/reverse-geocoder/LonLatToAddress?lat="+lat.toFixed(4)+"&lon="+lng.toFixed(4);
      const res=await requestJSON(url,c);
      if(reverseController!==c)return;
      const raw=String(res?.results?.muniCd??"");
      const cd=raw==="04423"||raw==="4423"?"04216":/^\d{4,5}$/.test(raw)?raw.padStart(5,"0"):"";
      if(!data.places[cd]) {mapStatus.textContent=t("この地点の市区町村を確認できません。陸地を選ぶか、一覧・検索をご利用ください。","No municipality was found at this point. Select a land area or use the list and search.");return;}
      candidate=cd;
      pin=L.circleMarker(latlng,{radius:9,weight:3,color:"#7b3149",fillColor:"#fff",fillOpacity:0.88,interactive:false}).addTo(map);
      mapStatus.textContent=t("候補：","Map result: ")+fullLabel(cd)+t("。「この地域を選ぶ」で確定します。",". Apply this municipality to use it.");
      confirm.disabled=false;
    } catch {if(reverseController===c)mapStatus.textContent=t("地図の照会に失敗しました。もう一度試すか、一覧・検索で選んでください。","The map lookup failed. Try again or use the list and search.");}
  }
  function loadMap() {
    if (window.L) return Promise.resolve();
    if (!mapLoading) mapLoading=new Promise((resolve,reject)=>{
      const styles=document.createElement("link");styles.rel="stylesheet";styles.href=new URL(english?"../vendor/leaflet/leaflet.css":"vendor/leaflet/leaflet.css",document.baseURI).href;
      const script=document.createElement("script");script.src=new URL(english?"../vendor/leaflet/leaflet.js":"vendor/leaflet/leaflet.js",document.baseURI).href;
      script.addEventListener("load",resolve,{once:true});script.addEventListener("error",reject,{once:true});
      document.head.append(styles,script);
    });
    return mapLoading;
  }
  expansion.addEventListener("toggle",async ()=>{
    if(!expansion.open)return;
    try{
      await loadMap();if(!expansion.open)return;
      if(!map){
        map=L.map(host,{scrollWheelZoom:true,minZoom:5,maxZoom:18,maxBounds:[[20,120],[47,154]],maxBoundsViscosity:0.85}).setView([35.22374,137.084045],12);
        map.attributionControl?.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener noreferrer">Leaflet</a>');
        const tiles=L.tileLayer("https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png",{minZoom:5,maxZoom:18,referrerPolicy:"no-referrer",attribution:'<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener noreferrer">地理院タイル / GSI</a>'}).addTo(map);
        tiles.on("tileerror",()=>{get("loc-tile-warning").hidden=false;});
        map.on("click",e=>pickPoint(e.latlng));
        centerButton.disabled=false;
      }
      map.invalidateSize(); await moveToSelection();
    }catch{mapStatus.textContent=t("地図を読み込めません。一覧・検索をご利用ください。","The map did not load. Use the list and search above.");}
  });
  centerButton.addEventListener("click",()=>{if(map)pickPoint(map.getCenter());});
  confirm.addEventListener("click",()=>{
    if(candidate&&setPlace(candidate,{pan:false})){
      expansion.open=false;clearCandidate();city.focus();
    }
  });
  function reset() {pref.value=sample.slice(0,2);fillCities(pref.value,sample);query.value="";hideSearch();changed({emit:false});}
  legacy.form.addEventListener("reset",()=>{queueMicrotask(reset);});
  window.StartupLocation={current:()=>legacy.value===current().bucket?current():null,reset,source:mic};
  reset();root.hidden=false;
})();
