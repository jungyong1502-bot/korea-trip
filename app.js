{
/* Korea trip app. Data (P, C, PH, IMG, REFS, D, TT, ESS, OPT, TIPS, ENTRY, PACK, FORGET, CHK) comes from data.js */
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const enc=encodeURIComponent;
const gm=q=>`https://www.google.com/maps/search/?api=1&query=${enc(q)}`;
const nv=q=>`https://map.naver.com/p/search/${enc(q)}`;
const dirl=(a,b)=>`https://www.google.com/maps/dir/?api=1&origin=${enc(a)}&destination=${enc(b)}&travelmode=transit`;
const ext=(h,t,c="btn")=>`<a class="${c}" href="${h}" target="_blank" rel="noopener">${t}</a>`;
const mapBtns=k=>{const p=P[k];return p?ext(gm(p[2]),"Google Maps")+ext(nv(p[1]||p[2]),"Naver Map"):""};
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const toast=t=>{const e=$("#toast");e.textContent=t;e.classList.add("on");clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove("on"),1500)};
const credit=k=>PH[k]?`https://commons.wikimedia.org/wiki/File:${enc(PH[k])}`:"#";
const dk=iso=>iso.replace(/-/g,"");
const T=k=>`<span data-sx='${k}'></span>`;
IMG.ski="photos/ski.jpg";
const DI=Object.fromEntries(D.map((d,i)=>[d.iso,i]));

/* ---------- icons ---------- */
const I={
home:'<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/>',
days:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
tickets:'<path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4z"/><path d="M14 6v12" stroke-dasharray="2 2"/>',
map:'<path d="m9 4-6 2v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
around:'<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M8 21l2-4M16 21l-2-4"/><circle cx="9" cy="14" r=".6"/><circle cx="15" cy="14" r=".6"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
photos:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
planb:'<path d="M12 3a9 9 0 0 1 9 9H3a9 9 0 0 1 9-9z"/><path d="M12 12v7a2 2 0 0 0 4 0"/>',
before:'<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M9 16h6"/>',
packing:'<rect x="4" y="7" width="16" height="13" rx="2"/><path d="M9 7V4h6v3M4 12h16"/>',
know:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
diary:'<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>',
ask:'<path d="M4 5h16v11H9l-5 4z"/><path d="M9 9.5a3 3 0 1 1 3 3v1"/>',
links:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
more:'<rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/>',
walk:'<circle cx="13" cy="4" r="1.6"/><path d="m10 21 2-6 3 3v3M9 11l3-3 3 3 2 1M12 8l-1 5"/>',
car:'<path d="M5 16V11l2-5h10l2 5v5z"/><path d="M5 11h14"/><circle cx="8" cy="16" r="1.6"/><circle cx="16" cy="16" r="1.6"/>',
train:'<rect x="6" y="3" width="12" height="13" rx="3"/><path d="M6 10h12M9 20l1.5-4M15 20l-1.5-4"/>',
plane:'<path d="M2 13l8-2 5-7h2l-2 7 5 1 2-2h1l-1 4 1 4h-1l-2-2-5 1 2 7h-2l-5-7-8-2z"/>'};
const ico=(k,cls="")=>`<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${I[k]||""}</svg>`;

const VIEWS=[
["Trip",[["home","Home"],["days","Day by day"],["tickets","Tickets & bookings"],["map","Trip map"]]],
["Handy",[["around","Getting around"],["sun","Weather & daylight"],["photos","Photo spots"],["planb","Backup plans"],["ask","Quick answers"]]],
["Get ready",[["before","Before you fly"],["packing","Packing"],["know","Good to know"]]],
["Keep",[["diary","Trip diary"],["links","Useful links"]]]];
const VNAME=Object.fromEntries(VIEWS.flatMap(g=>g[1]));VNAME.more="Everything";
const VSUB={home:"What's next",days:"Every stop, with times",tickets:"Codes, seats, QR",map:"All the stops",around:"T-money, trains, taxis",sun:"Sunrise, sunset, temps",photos:"Best shots and when",planb:"If things go wrong",ask:"Common questions",before:"Entry and to-dos",packing:"Must-pack list",know:"Tips and phrases",diary:"Notes for each day",links:"Apps and sites"};

/* ---------- time (all Korea time, UTC+9) ---------- */
const H=36e5,KOFF=9*H;
let preview=store.get("korea-preview","");
function nowMs(){const r=Date.now();if(!preview)return r;const k=new Date(r+KOFF);const [y,m,d]=preview.split("-").map(Number);return Date.UTC(y,m-1,d,k.getUTCHours(),k.getUTCMinutes())-KOFF}
const kst=ms=>{const k=new Date(ms+KOFF);return{iso:`${k.getUTCFullYear()}-${String(k.getUTCMonth()+1).padStart(2,"0")}-${String(k.getUTCDate()).padStart(2,"0")}`,min:k.getUTCHours()*60+k.getUTCMinutes()}};
const isoMs=iso=>{const [y,m,d]=iso.split("-").map(Number);return Date.UTC(y,m-1,d)-KOFF};
const hm=m=>{m=((Math.round(m)%1440)+1440)%1440;return `${String(Math.floor(m/60)).padStart(2,"0")}:${String(m%60).padStart(2,"0")}`};
const fmtD=(iso,o={weekday:"short",day:"numeric",month:"short"})=>new Date(isoMs(iso)+KOFF).toLocaleDateString("en-GB",{...o,timeZone:"UTC"});
const dayDiff=(a,b)=>Math.round((isoMs(b)-isoMs(a))/864e5);
const rel=ms=>{const d=ms-nowMs(),a=Math.abs(d),m=Math.round(a/6e4);let s;if(m<1)s="now";else if(m<60)s=`${m} min`;else if(m<48*60){const h=Math.floor(m/60),mm=m%60;s=`${h} h${mm?` ${mm} min`:""}`}else s=`${Math.round(m/1440)} days`;return s==="now"?"now":d>0?`in ${s}`:`${s} ago`};
const tmin=t=>{const m=/^(\d{1,2}):(\d{2})$/.exec(t||"");return m?+m[1]*60+ +m[2]:null};

/* every timed stop with its real time */
const ALLS=[];
D.forEach((d,i)=>{let last=-1,add=0;d.s.forEach((s,j)=>{let m=tmin(s.t);if(m===null)return;if(last>=0&&m+add<last-360)add+=1440;m+=add;last=m;const off=d.iso==="2026-12-24"?60:0;s._m=m;ALLS.push({i,j,s,d,ts:isoMs(d.iso)+(m+off)*6e4})})});

/* ---------- sun ---------- */
const CITY={bs:{n:"Busan",lat:35.10,lon:129.04,hi:9,lo:0},se:{n:"Seoul",lat:37.57,lon:126.98,hi:2,lo:-6}};
const rad=Math.PI/180;
function sunAt(iso,lat,lon,h0){const jd=isoMs(iso)/864e5+2440587.5+.375;const n=Math.round(jd-2451545+.0008);const J=n-lon/360;const M=(357.5291+.98560028*J)%360;const Cc=1.9148*Math.sin(M*rad)+.02*Math.sin(2*M*rad)+.0003*Math.sin(3*M*rad);const L=(M+Cc+282.9372)%360;const Jt=2451545+J+.0053*Math.sin(M*rad)-.0069*Math.sin(2*L*rad);const sd=Math.sin(L*rad)*Math.sin(23.4397*rad);const cd=Math.cos(Math.asin(sd));const cw=(Math.sin(h0*rad)-Math.sin(lat*rad)*sd)/(Math.cos(lat*rad)*cd);if(cw<-1||cw>1)return null;const w=Math.acos(cw)/rad;const toMin=j=>kst((j-2440587.5)*864e5).min;return[toMin(Jt-w/360),toMin(Jt+w/360)]}
function sunDay(iso,c){const p=CITY[c];const r=sunAt(iso,p.lat,p.lon,-.833),g=sunAt(iso,p.lat,p.lon,6),b=sunAt(iso,p.lat,p.lon,-4),cv=sunAt(iso,p.lat,p.lon,-6);return{rise:r[0],set:r[1],gm:g[0],ge:g[1],bm:b[0],be:b[1],cm:cv[0],ce:cv[1],len:r[1]-r[0]}}
const cityOf=d=>d.iso==="2026-12-24"?null:d.c;

/* ---------- passes (flights, trains) ---------- */
const PASS={
"Flight 7C2642 to Busan":{k:"plane",no:"Jeju Air 7C2642",a:["SIN","Singapore Changi","T4","00:25"],b:["PUS","Busan Gimhae","Intl","08:05"],dur:"6h 40m",date:"Fri 25 Dec",who:"All 4",meta:[["Bags","15 kg each"],["Check-in closes","about 23:25"]]},
"Flight 7C2641 to Singapore":{k:"plane",no:"Jeju Air 7C2641",a:["PUS","Busan Gimhae","Intl","17:45"],b:["SIN","Singapore Changi","T4","23:25"],dur:"6h 40m",meta:[["Check-in closes","16:45"],["Bags","15 kg each"]]},
"Jy and Royston: KTX 046 to Seoul":{k:"train",no:"KTX 046",a:["Busan","Busan Station","부산역","14:47"],b:["Seoul","Seoul Station","서울역","17:28"],dur:"2h 41m",date:"Tue 29 Dec",who:"Jy + Royston",meta:[["Coach","16"],["Seats","11C, 11D"],["Trip.com",T("KTX_TC")]],qr:T("QR_KTX046")},
"KTX 025 to Busan":{k:"train",no:"KTX 025",a:["Seoul","Seoul Station","서울역","09:58"],b:["Busan","Busan Station","부산역","12:46"],dur:"2h 48m",date:"Mon 4 Jan",who:"Jy + Royston",meta:[["Coach","18"],["Seats","13C, 13D"],["Trip.com",T("KTX_TC")]],qr:T("QR_KTX025")}};
function passHtml(p,extra=""){const tr=p.k==="train";const veh=tr?'<path d="M7 3h10a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3l2 3h-2.400l-1.500-2H8.900l-1.500 2H5l2-3a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zm-1 4v4h12V7zm2.500 7a1.300 1.300 0 1 0 0 2.600 1.300 1.300 0 0 0 0-2.600zm7 0a1.300 1.300 0 1 0 0 2.600 1.300 1.300 0 0 0 0-2.600z"/>':'<path transform="rotate(90 12 12)" d="M21 16v-2l-8-5V3.500a1.500 1.500 0 0 0-3 0V9l-8 5v2l8-2.500V19l-2 1.500V22l3.500-1 3.500 1v-1.500L13 19v-5.500z"/>';
const side=x=>`<div><b>${x[3]}</b><span>${esc(x[1])}</span><span class="ko">${esc(x[2])}</span></div>`;
return `<div class="pass${tr?" train":""}" data-name="${esc(`${p.no} · ${p.a[0]} to ${p.b[0]}`)}"><div class="phead"><div class="ptop"><span class="pill ${tr?"no":"bl"}">${ico(p.k).replace("<svg",'<svg width="15" height="15" style="stroke:currentColor;fill:none;stroke-width:1.8"')} ${esc(p.no)}</span><span class="pill ok">Booked</span></div>
<div class="route"><div class="code">${esc(p.a[0])}</div><div class="arc"><svg viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden="true"><path d="M4 36 Q100 -10 196 36" fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="2" stroke-dasharray="4 5" vector-effect="non-scaling-stroke"/></svg><span class="fly" aria-hidden="true"><i><svg viewBox="0 0 24 24">${veh}</svg></i></span><span class="pill dur">${p.dur}</span></div><div class="code">${esc(p.b[0])}</div></div>
<div class="times">${side(p.a)}${side(p.b)}</div></div>
<div class="pfoot"><div class="meta">${p.date?`<div>Date<b>${p.date}</b></div>`:""}${p.who?`<div>Who<b>${p.who}</b></div>`:""}${p.meta.map(m=>`<div>${m[0]}<b>${m[1]}</b></div>`).join("")}</div>${extra}</div></div>`}

/* ---------- bookings ---------- */
const HOUSE=`<details class="house"><summary>House info from the host</summary><ul class="plain">
<li><b>Wi-Fi:</b> free in every room, no password.</li>
<li><b>Power:</b> put the key card in the slot by the entrance. Take it out when you go out, and turn off the heating.</li>
<li><b>Jacuzzi:</b> once per night only. It takes about 30 min to get hot water, and a second fill runs cold. The floor gets slippery.</li>
<li><b>Laundry:</b> washing machine and dryer. Bring liquid detergent (not provided, the drum needs liquid).</li>
<li><b>Provided:</b> towels (extras in the drawer above the microwave), shampoo, body wash, toothpaste, disposable toothbrushes, kettle, microwave, fridge, pots, pans and cutlery. Not provided: drinking water, oil and seasonings.</li>
<li><b>Rubbish:</b> recycling is on the staircase between the 3rd and 4th floors.</li>
<li><b>Rules:</b> no smoking, no pets. Message the host if you might go past 11am check-out.</li>
<li><b>Host's food picks nearby:</b> B&amp;C Bakery, Lee Jae Mo Pizza, 18 Wandang, seed hotteok at BIFF Square, Seoul Kkakdugi, sashimi and eel at Jagalchi Market, Halmae Gaya milmyeon (cold wheat noodles).</li></ul></details>`;
const VOUCH=T("QR_SONGDO");
const BOOK=[
{ty:"flight",iso:"2026-12-25",t:"00:25",pass:"Flight 7C2642 to Busan",h:"Flight to Busan",st:"Booked",note:"Leaves Thu 24 Dec night (it's just after midnight). Be at Changi T4 by 10:30pm.",refs:1},
{ty:"stay",iso:"2026-12-25",t:"15:00",h:"Busan stay: Comfort Hotel Nampo",st:"Booked",at:"bstay",rows:[["Check in","Fri 25 Dec, 3pm"],["Check out","Tue 29 Dec, 11am"],["Door code",T("DOOR")],["Airbnb code",T("AIRBNB")],["Host phone",T("BHOST")],["Guests","4"],["Address","26 Gudeok-ro, Jung-gu"],["Room",T("ROOM_B")],["For the taxi","부산 중구 구덕로 26"]],note:"Door: touch the lock, two numbers and * appear. Press those two numbers, then the 6-digit code, then *. Key card in the wall slot turns the power on; take it out when you leave. 90 m from Nampo Station Exit 1 (Exit 5 has a lift), or Exit 15 of the Nampo underground mall. Room clean Sun 27 at 11am.",extra:HOUSE},
{ty:"activity",iso:"2026-12-25",t:"21:30",h:"Night yacht, Gwangalli",st:"Booked",at:"gwang",rows:[["Boarding form","Done"],["Arrive by","9:05pm (25 min before)"],["Check-in closes","21:25, no waiting"],["Sails","9:30pm, 50 minutes"],["Check-in no.",T("YACHT_NO")],["Trip.com",T("YACHT_TC")],["Guests","4 adults, under Jy's name"],["Where","부산 수영구 광안해변로54번길 222"]],note:"YachtHolic check-in counter, Gwangalli Ocean Leports Center. Show staff this QR and let them scan it (don't scan it yourself). No refund on the day or for arriving late.",extra:T("QR_YACHT")},
{ty:"activity",iso:"2026-12-26",t:"11:30",h:"Skyline Luge, Osiria",st:"Not booked",at:"luge",note:"Book luge tickets online (2 or 3 rides each, zipline optional). Weekend tickets can sell out. Luge 10am to 6pm, last tickets 5:15pm. Online tickets are valid 90 days. Zipline: anyone 18 or under needs someone 19+ to sign a consent form."},
{ty:"activity",iso:"2026-12-27",t:"18:00",h:"Songdo Marine Cable Car, Crystal Cabin round trip",st:"Booked",at:"songdo",rows:[["Trip.com",T("SONGDO_TC")],["Voucher code",T("SONGDO_CODE")],["Guests","4 adults, one code covers all"],["Last entry","7:30pm"],["Address","부산 서구 송도해변로 171"]],note:"Show this barcode at the ticket counter to get the 4 tickets.",extra:VOUCH},
{ty:"activity",iso:"2026-12-28",t:"14:00",h:"Busan Shooting Range",st:"Walk-in",at:"shoot",note:"Open 10am to 9pm daily. Bring your passport."},
{ty:"activity",iso:"2026-12-28",t:"18:30",h:"Club D Oasis Night Spa",st:"Book ahead",at:"clubd",note:"Get the Night Spa ticket online (from 4pm). The water park closes at 6pm, so at 6:30 it's spa only. Ticket desk to 8pm, outdoor hot spring to 9pm (swimwear required), jjimjilbang to 9:30pm, sauna to 10pm."},
{ty:"train",iso:"2026-12-29",t:"14:47",pass:"Jy and Royston: KTX 046 to Seoul",h:"KTX 046 to Seoul",st:"Booked",note:"Be on the platform by 14:35. No paper ticket: board and show the QR if staff ask. Both phones show the same QR. Keep the Trip.com app as a backup."},
{ty:"flight",iso:"2026-12-29",t:"17:45",pass:"Flight 7C2641 to Singapore",h:"Flight home: Zander + Jia Rui",st:"Booked",who:"Zander + Jia Rui",note:"Leave Nampo by 2pm. Booking refs are in the table at the bottom.",refs:1},
{ty:"stay",iso:"2026-12-29",t:"15:00",h:"Seoul stay: Jongno 1st Avenue Officetel",st:"Booked",at:"sstay",rows:[["Check in","Tue 29 Dec, 3pm to 10pm"],["Check out","Mon 4 Jan, 11am (we leave 9:20)"],["LiveAnywhere",T("LIVE")],["Host phone",T("SHOST")],["Guests","2"],["Address","67 Cheonggyecheon-ro, Jongno-gu"],["Room",T("ROOM_S")],["For the taxi","서울 종로구 청계천로 67 종로1번가오피스텔"]],note:"Next to Jonggak Station (Line 1) and the Cheonggyecheon stream. Seoul Station is 2 stops away."},
{ty:"activity",iso:"2026-12-30",t:"07:10",h:"Vivaldi Park ski day tour",st:"Not booked",at:"ddpstn",rows:[["Where","Trip.com 72541720, Package G (ski full package, English)"],["Meet","07:10 at Dongdaemun History & Culture Park Stn, Exit 10"],["Back","about 18:50, same place"]],note:"Vivaldi has reopened: beginner and intermediate runs were open on 23 Dec. Free cancellation until 10am Korea time on Tue 29 Dec."},
{ty:"activity",iso:"2026-12-31",t:"11:00",h:"Hanbok (optional), Gyeongbokgung",st:"Walk-in",at:"gbg",note:"No booking. Walk around the rental shops by the palace and rent one if you like the look. Wearing hanbok gets you into the palace for free."},
{ty:"train",iso:"2027-01-04",t:"09:58",pass:"KTX 025 to Busan",h:"KTX 025 to Busan",st:"Booked",note:"Same Trip.com booking as 29 Dec (the return part). Be on the platform by 09:45."},
{ty:"flight",iso:"2027-01-04",t:"17:45",pass:"Flight 7C2641 to Singapore",h:"Flight home: Jy + Royston",st:"Booked",who:"Jy + Royston",note:"Check-in closes 16:45. Booking refs are in the table at the bottom.",refs:1}];
BOOK.forEach(b=>b.ts=isoMs(b.iso)+(tmin(b.t)??0)*6e4);
const stCls=s=>s==="Booked"?"ok":s==="Walk-in"?"wk":"no";
const copyBtn=v=>{const m=/data-sx='(\w+)'/.exec(v);return m?`<span data-sx="${m[1]}" data-mode="copy"></span>`:copyB(v)};
const copyB=v=>`<button class="copy" type="button" data-copy="${esc(v)}" title="Copy">${esc(v)}</button>`;
const refTable=()=>`<table class="stack"><thead><tr><th>Name</th><th>Trip</th><th>Booking ref (PNR)</th><th>E-ticket</th></tr></thead><tbody>${REFS.map(r=>`<tr><td><b>${esc(r[0])}</b></td><td>${esc(r[1])}</td><td>${copyBtn(r[2])}</td><td>${copyBtn(r[3])}</td></tr>`).join("")}</tbody></table>`;
function bookCard(b,state=""){const p=b.pass&&PASS[b.pass];const done=state==="done";const flag=done?`<span class="pill tdone">Done</span>`:state==="next"?`<span class="pill tnext">Next up</span>`:"";
 const more=h=>h?`<details class="tkmore"><summary>More details</summary><div class="morein">${h}</div></details>`:"";
 const attrs=(c,q)=>`class="${c}bk${state?" is-"+state:""}" data-ty="${b.ty}" data-st="${b.st}" data-q="${esc(q.replace(/<[^>]*>/g," ").toLowerCase())}"`;
 const day=`<a class="btn" href="#day-${dk(b.iso)}">Open the day</a>`;
 if(p){const pp={...p,date:p.date||fmtD(b.iso,{weekday:"short",day:"numeric",month:"short"}),who:b.who||p.who};const inner=`<p class="small">${esc(b.note)}</p>${p.qr||""}<div class="btns">${day}</div>`;return `<article ${attrs("",b.h+" "+b.note+" "+p.no)}>${flag?`<div class="tflag">${flag}</div>`:""}${passHtml(pp,`<div class="pextra">${done?more(inner):inner}</div>`)}</article>`}
 const val=v=>/data-sx=/.test(v)?copyBtn(v):/^[0-9A-Z]{6,}$/.test(v)?copyBtn(v):/[가-힣]/.test(v)?`<button class="kbtn" type="button" data-copy="${esc(v)}">${esc(v)}</button>`:esc(v);
 const table=rs=>rs.length?`<table><tbody>${rs.map(r=>`<tr><th>${esc(r[0])}</th><td>${val(r[1])}</td></tr>`).join("")}</tbody></table>`:"";
 const KEY={bstay:["Check in","Check out","Door code","Room","For the taxi"],gwang:["Arrive by","Check-in closes","Where"],songdo:["Last entry","Voucher code","Address"],sstay:["Check in","Check out","LiveAnywhere","Room","For the taxi"],ddpstn:["Meet"]}[b.at];
 const rows=b.rows||[],main=done?[]:rows.filter(r=>!KEY||KEY.includes(r[0])),rest=rows.filter(r=>!main.includes(r));
 const facts=rs=>rs.length?`<dl class="facts">${rs.map(r=>`<div${/[가-힣]/.test(r[1])||r[1].length>16&&!/data-sx=/.test(r[1])?' class="wide"':""}><dt>${esc(r[0])}</dt><dd>${val(r[1])}</dd></div>`).join("")}</dl>`:"";
 const long=b.at==="bstay",note=`<p class="small bnote">${esc(b.note)}</p>`,house=b.extra===HOUSE?HOUSE:"",code=house?"":b.extra||"";
 const pl=b.at&&P[b.at];
 return `<article ${attrs("card ",b.h+" "+b.note+" "+rows.flat().join(" ")+" "+(pl?pl.join(" "):""))}><div class="wl"><span>${fmtD(b.iso)} · ${b.t}</span><span class="flags">${flag}<span class="pill ${stCls(b.st)}">${b.st}</span></span></div><h3>${esc(b.h)}</h3>${pl?`<p class="bwhere">${esc(pl[0])}</p>`:""}${facts(main)}${done||long?"":note}${done?"":code}<div class="btns">${day}${b.at?mapBtns(b.at):""}</div>${more(table(rest)+(done||long?note:"")+(done?code:"")+house)}</article>`}

/* ---------- map ---------- */
let geoP=null;const geo=()=>geoP||(geoP=fetch("geo.json").then(r=>r.json()).catch(()=>null));
const dark=()=>{const t=document.documentElement.dataset.theme;return t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches)};
function makeMap(el){if(!window.L)return null;const m=L.map(el,{zoomSnap:.25,scrollWheelZoom:false}).setView([36.3,127.8],7);m.attributionControl.setPrefix("Leaflet").addAttribution("Outlines: southkorea-maps / KOSTAT");
 geo().then(g=>{if(!g)return;const dk2=dark();L.geoJSON(g.prov,{interactive:false,style:{color:dk2?"#2b3a58":"#a9bfd8",weight:1,fillColor:dk2?"#141d31":"#f7f4ec",fillOpacity:1}}).addTo(m).bringToBack();L.geoJSON(g.city,{interactive:false,style:{color:dk2?"#34466a":"#c3d2e3",weight:.8,fillColor:dk2?"#192339":"#fffdf8",fillOpacity:1}}).addTo(m);m._lay&&m._lay.eachLayer(x=>x.bringToFront&&x.bringToFront());m._spread&&m._spread()});
 const big=L.layerGroup().addTo(m),small=L.layerGroup();
 [["Busan",35.17,129.07],["Seoul",37.57,126.98],["Vivaldi Park",37.67,127.68]].forEach(([n,a,b])=>L.tooltip({permanent:true,direction:"center",className:"lbl"}).setLatLng([a,b]).setContent(n).addTo(big));
 [["Haeundae",35.166,129.158],["Yeongdo",35.083,129.066],["Nampo",35.104,129.028],["Gwangalli",35.150,129.112],["Seomyeon",35.162,129.058],["Jongno",37.576,126.995],["Gangnam",37.498,127.028],["Hongdae",37.553,126.922],["Jamsil",37.507,127.088],["Seongsu",37.548,127.050],["Bukhansan",37.665,126.965]].forEach(([n,a,b])=>L.tooltip({permanent:true,direction:"center",className:"lbl"}).setLatLng([a,b]).setContent(n).addTo(small));
 m.on("zoomend",()=>{if(m.getZoom()>=10.5){m.removeLayer(big);small.addTo(m)}else{m.removeLayer(small);big.addTo(m)}});
 /* day maps: push numbered pins that sit on each other apart, with a thin line back to the real spot. Then move area names off the pins. */
 const lead=L.layerGroup().addTo(m);m._spread=()=>{if(!m._loaded||!m._lay||!m.getSize().x)return;lead.clearLayers();const z=m.getZoom();
  const pins=[];m._lay.eachLayer(x=>{if(!x.getIcon)return;const q=m.project(x.getLatLng(),z),el=x.getElement()?.firstChild;pins.push({x,el,q,p:q.clone(),w:(el?.offsetWidth||28)/2,fix:!el||el.classList.contains("dot")})});
  for(let n=0;n<60;n++){let hit=false;pins.forEach((a,i)=>pins.slice(i+1).forEach((b,k)=>{if(a.fix||b.fix)return;let dx=b.p.x-a.p.x,dy=b.p.y-a.p.y;const ox=a.w+b.w+1-Math.abs(dx),oy=29-Math.abs(dy);if(ox<=0||oy<=0)return;hit=true;
    if(Math.abs(dx)<1&&Math.abs(dy)<1){dx=Math.cos(i+k*2+1);dy=Math.sin(i+k*2+1)}
    if(ox<oy){const h=ox/2*(dx<0?-1:1);a.p.x-=h;b.p.x+=h}else{const h=oy/2*(dy<0?-1:1);a.p.y-=h;b.p.y+=h}}));if(!hit)break}
  /* only the drawing moves (CSS translate), so the pin's real position still works for "On map" and popups */
  pins.forEach(o=>{if(!o.el)return;const d=o.p.subtract(o.q);o.el.style.translate=`${d.x}px ${d.y}px`;const pop=o.x.getPopup();if(pop&&!o.fix)pop.options.offset=L.point(d.x,d.y-7);if(o.p.distanceTo(o.q)>8){const c=o.x.getLatLng();L.polyline([c,m.unproject(o.p,z)],{interactive:false,color:dark()?"#eef2fb":"#0e1626",weight:1.5,opacity:.7}).addTo(lead);L.circleMarker(c,{interactive:false,radius:3,weight:1,color:"#fff",fillColor:"#0e1626",fillOpacity:1}).addTo(lead)}});
  const taken=pins.map(o=>{const y=o.p.y-(o.x.getElement()?.firstChild.classList.contains("up")?26:0);return[o.p.x-o.w,y-14,o.p.x+o.w,y+14]}),left=m.project(m.getCenter(),z).x-m.getSize().x/2,right=left+m.getSize().x,top=m.project(m.getCenter(),z).y-m.getSize().y/2;taken.push([left,top,left+46,top+80]);
  [big,small].forEach(g=>{if(!m.hasLayer(g))return;g.eachLayer(t=>{const el=t.getElement();if(!el)return;t._o=t._o||t.getLatLng();const q=m.project(t._o,z),w=el.offsetWidth/2+2,h=el.offsetHeight/2;
    const at=q.x-w<left||q.x+w>right?undefined:[0,-24,24,-42,42,-60,60].find(y=>q.y+y-h>=top&&q.y+y+h<=top+m.getSize().y&&!taken.some(r=>q.x-w<r[2]&&q.x+w>r[0]&&q.y+y-h<r[3]&&q.y+y+h>r[1]));
    el.style.visibility=at===undefined?"hidden":"";if(at!==undefined)taken.push([q.x-w,q.y+at-h,q.x+w,q.y+at+h]);t.setLatLng(m.unproject([q.x,q.y+(at||0)],z))})})};
 m.on("moveend",m._spread);return m}
const mkI=(t,cls)=>L.divIcon({className:"",html:`<div class="mk ${cls}">${t}</div>`,iconSize:[28,28],iconAnchor:[14,14]});
function drawDay(m,i){if(!m)return[];if(m._lay)m._lay.remove();const lay=m._lay=L.layerGroup().addTo(m);setTimeout(()=>lay.eachLayer(x=>x.bringToFront&&x.bringToFront()),0);const d=D[i],cls=d.c==="se"?"se":"",pts=[],seen={},mk=[];
 d.s.forEach((s,j)=>{const c=C[s.at];if(!c){mk.push(null);return}if(seen[s.at]){mk.push(seen[s.at]);return}pts.push(c);const stay=/stay$/.test(s.at);
  const p=P[s.at];const x=L.marker(c,{icon:mkI(stay?"Stay":j+1,stay?"stay":cls),title:p[0]}).addTo(lay).bindPopup(`<b>${esc(s.t)} · ${esc(s.h)}</b><br>${esc(p[0])}${p[1]?`<br><span class="ko">${esc(p[1])}</span>`:""}<br><a href="${gm(p[2])}" target="_blank" rel="noopener">Google Maps</a> · <a href="${nv(p[1]||p[2])}" target="_blank" rel="noopener">Naver</a>`,{maxWidth:220,minWidth:0,autoPanPadding:[8,8]});
  x.on("click",()=>hl(i,j));seen[s.at]=x;mk.push(x)});
 /* a day that sets off from the stay but never lists it as a stop still shows where it starts */
 d.s.forEach(s=>{const k=s.from,c=C[k];if(!c||!C[s.at]||seen[k]||!/stay$/.test(k))return;pts.push(c);seen[k]=L.marker(c,{icon:mkI("Stay","stay"),title:P[k][0]}).addTo(lay).bindPopup(`<b>Your stay</b><br>${esc(P[k][0])}`,{maxWidth:220,minWidth:0,autoPanPadding:[8,8]})});
 d.s.forEach(s=>{if(s.from&&C[s.from]&&C[s.at])L.polyline([C[s.from],C[s.at]],{color:d.c==="se"?"#d7263d":"#1f4fd8",weight:3,opacity:.75,dashArray:"6 8"}).addTo(lay)});
 if(d.iso==="2026-12-24")m.setView([35.6,128.6],6.5,{animate:false});else if(pts.length)m.fitBounds(L.latLngBounds(pts),{maxZoom:13,paddingTopLeft:[76,36],paddingBottomRight:[36,36],animate:false});
 m._spread();return mk}
function drawAll(m){if(!m)return;if(m._lay)m._lay.remove();const lay=m._lay=L.layerGroup().addTo(m);const seen={};
 D.forEach((d,i)=>d.s.forEach((s,j)=>{const c=C[s.at];if(!c||seen[s.at])return;seen[s.at]=1;const stay=/stay$/.test(s.at);L.marker(c,{icon:mkI(stay?"Stay":"",stay?"stay up":d.c==="se"?"dot se":"dot"),title:P[s.at][0],zIndexOffset:stay?1000:0}).addTo(lay).bindPopup(`<b>${esc(P[s.at][0])}</b><br>${esc(d.nav)} · ${esc(s.t)} ${esc(s.h)}<br><a href="#day-${dk(d.iso)}">Open the day</a>`,{maxWidth:220,minWidth:0,autoPanPadding:[8,8]})}));
 L.polyline([C.bsn,C.ssn],{color:"#0e1626",weight:2,opacity:.5,dashArray:"2 8"}).addTo(lay).bindTooltip("KTX, about 2 h 45 min");
 m.fitBounds(L.latLngBounds(Object.keys(seen).map(k=>C[k])),{maxZoom:7,paddingTopLeft:[24,44],paddingBottomRight:[24,24],animate:false});m._spread()}

/* ---------- shell ---------- */
$("#sidenav").innerHTML=VIEWS.map(g=>`<h5>${g[0]}</h5>${g[1].map(([k,n])=>`<a class="nv" href="#${k}" data-v="${k}">${ico(k)}${n}</a>`).join("")}`).join("");
$("#btab").innerHTML=[["home","Home"],["days","Days"],["tickets","Tickets"],["map","Map"],["more","More"]].map(([k,n])=>`<a href="#${k}" data-v="${k}">${ico(k)}${n}</a>`).join("");
$("#pv").innerHTML=`<option value="">Real date</option>`+D.map(d=>`<option value="${d.iso}">Pretend: ${d.nav}</option>`).join("");$("#pv").value=preview;
$("#pv").addEventListener("change",e=>{preview=e.target.value;store.set("korea-preview",preview);tick();route(true)});

function tick(){const n=nowMs(),k=kst(n);const t0=isoMs("2026-12-25"),t1=isoMs("2027-01-04")+864e5;let s;
 if(n<t0){const dd=dayDiff(k.iso,"2026-12-25");s=dd<=1?(k.iso==="2026-12-24"?"Flying out tonight":"1 day to go"):`${dd} days to go`}else if(n<t1){s=`Day ${dayDiff("2026-12-25",k.iso)+1} of 11 · ${D[DI[k.iso]]?.c==="se"?"Seoul":"Busan"}`}else s="Trip done";
 $("#clock").innerHTML=`<i></i><b>${hm(k.min)}</b> Korea${preview?`<span class="pt"> (pretend)</span>`:""}<small>${s}</small>`}
tick();setInterval(tick,30000);

/* ---------- home ---------- */
const SLIDES=["gwang","hbeach","huin","lwt","gbg","hongdae","songdo","bukhan","nampo","seongsu"];
const NAMEK={gwang:"Gwangan Bridge, Busan",hbeach:"Haeundae, Busan",huin:"Huinnyeoul Village, Busan",lwt:"Lotte World Tower, Seoul",gbg:"Near Gyeongbokgung, Seoul",hongdae:"Hongdae at night, Seoul",songdo:"Songdo, Busan",bukhan:"Bukhansan, Seoul",nampo:"Nampo lights, Busan",seongsu:"Seongsu, Seoul"};
const ALERTS=[
{a:"2026-12-20",e:"2026-12-22",t:"Night yacht: free cancellation ends tonight, 11:59pm Korea time.",go:"tickets"},
{a:"2026-12-20",e:"2026-12-25",t:"Korea arrival card is paper this time (the online one is down). Pack a pen.",go:"before"},
{a:"2026-12-20",e:"2026-12-29",t:"Ski day (Wed 30) isn't booked yet. Vivaldi has reopened, so book the tour.",go:"tickets"},
{a:"2026-12-20",e:"2026-12-26",t:"Book Skyline Luge tickets online for Sat 26, 11:30am.",go:"tickets"},
{a:"2026-12-20",e:"2026-12-28",t:"Book the Club D Oasis Night Spa ticket online for Mon 28.",go:"tickets"},
{a:"2026-12-23",e:"2026-12-24",t:"Be at Changi T4 by 10:30pm on Thu 24. Flight 7C2642 leaves 00:25.",go:"day-20261224"},
{a:"2026-12-24",e:"2026-12-25",t:"Message the Busan host about bags and the door code.",go:"tickets"},
{a:"2026-12-26",e:"2026-12-29",t:"Zander + Jia Rui: SG Arrival Card, within 3 days before flying home.",go:"before"},
{a:"2026-12-27",e:"2026-12-27",t:"Out of the room by 11am: the host cleans today.",go:"day-20261227"},
{a:"2026-12-28",e:"2026-12-29",t:"Check out by 11am on Tue 29. Zander + Jia Rui leave Nampo by 2pm, KTX 046 at 14:47.",go:"day-20261229"},
{a:"2026-12-31",e:"2026-12-31",t:"Leave for Seokchon Lake by 9:30pm. Fireworks at 23:54.",go:"day-20261231"},
{a:"2027-01-01",e:"2027-01-04",t:"Jy + Royston: SG Arrival Card, within 3 days before flying home.",go:"before"},
{a:"2027-01-03",e:"2027-01-04",t:"Pack tonight. Leave the stay 9:20am for KTX 025 at 09:58.",go:"day-20270104"}];
function nextStop(){const n=nowMs();return ALLS.find(x=>x.ts>=n-10*6e4)}
/* home extras: countdown, snow, scroll-in effects. homeStop() ends all of them when you leave Home */
let cdT=null,hoIO=[],titleDone=false,routeDone=false;const counted=new Set();
function homeStop(){clearInterval(cdT);cdT=null;hoIO.forEach(o=>o.disconnect());hoIO=[]}
addEventListener("korea:view",e=>{if(e.detail.view!=="home")homeStop()});
const FLIGHT=ALLS.find(x=>/^Flight /.test(x.s.h));
const cdTarget=n=>FLIGHT&&n<FLIGHT.ts?FLIGHT:ALLS.find(x=>x.ts>n);
const cdKey=n=>{const a=nextStop(),b=cdTarget(n);return `${a?a.i+"-"+a.s._m:""}|${b?b.i+"-"+b.s._m:""}`};
const cdParts=ms=>{const t=Math.max(0,Math.ceil(ms/1000));return [Math.floor(t/86400),Math.floor(t/3600)%24,Math.floor(t/60)%60,t%60].map(v=>String(v).padStart(2,"0"))};
function cdHtml(n,ns){const t=cdTarget(n);if(!t)return"";const fl=t===FLIGHT&&n<t.ts;
 const lab=fl?"Flight to Busan leaves in":t===ns?"Starts in":`Then ${t.s.t} · ${t.s.h}`;
 const sr=`Countdown to ${t.s.h}, ${fmtD(t.d.iso)} ${t.s.t}${t.d.iso==="2026-12-24"?" Singapore time":""}`;
 return `<div class="cd"><div class="cdl" aria-hidden="true">${esc(lab)}</div><span class="vh">${esc(sr)}</span><div class="cdg" aria-hidden="true">${cdParts(t.ts-n).map((v,i)=>`<div class="cdu"><b data-u="${i}">${[...v].map(c=>`<i>${c}</i>`).join("")}</b><span>${["days","hrs","min","sec"][i]}</span></div>`).join("")}</div></div>`}
function nextHtml(n){const ns=nextStop();if(!ns)return `<div class="wl"><span>Next up</span></div><div class="big">All done</div>`;
 return `<div class="wl"><span>Next up · ${fmtD(ns.d.iso)}</span><span class="nrel">${rel(ns.ts)}</span></div><div class="ntime">${esc(ns.s.t)}</div><div class="big">${esc(ns.s.h)}</div><p class="nwhere">${esc(P[ns.s.at]?.[0]||"")}${TT[ns.d.iso+"|"+ns.s.h]?` · ${esc(TT[ns.d.iso+"|"+ns.s.h])}`:""}</p>${cdHtml(n,ns)}${ns.s.fix?`<div class="late"><b>Don't be late</b>${ns.s.fix}</div>`:""}<div class="btns"><a class="btn go" href="#day-${dk(ns.d.iso)}" data-stop="${ns.i}-${ns.j}">Open the day</a>${ns.s.from&&P[ns.s.from]&&P[ns.s.at]?ext(dirl(P[ns.s.from][2],P[ns.s.at][2]),"Directions"):""}${mapBtns(ns.s.at)}</div>`}
const nextCls=()=>nextStop()?.d.c==="se"?"se":"bs";
function countdown(){clearInterval(cdT);let key=cdKey(nowMs());
 cdT=setInterval(()=>{const card=$("#v-home .next");if(cur_v!=="home"||!card){homeStop();return}if(document.hidden)return;
  const n=nowMs(),k=cdKey(n);if(k!==key){key=k;const had=card.contains(document.activeElement);card.innerHTML=nextHtml(n);card.classList.remove("bs","se");card.classList.add(nextCls());if(had)card.querySelector(".go")?.focus({preventScroll:true});return}
  const ns=nextStop(),r=card.querySelector(".nrel");if(ns&&r&&r.textContent!==rel(ns.ts))r.textContent=rel(ns.ts);
  const t=cdTarget(n);if(!t)return;const v=cdParts(t.ts-n);
  card.querySelectorAll("[data-u]").forEach(b=>{const s=v[+b.dataset.u];while(b.children.length<s.length)b.appendChild(document.createElement("i"));while(b.children.length>s.length)b.lastChild.remove();
   [...s].forEach((c,j)=>{const d=b.children[j];if(d.textContent===c)return;d.textContent=c;if(FX.on())d.animate([{transform:"translateY(-60%)",opacity:0},{transform:"none",opacity:1}],{duration:320,easing:"cubic-bezier(.2,.8,.2,1)"})})})},1000)}
/* snow: three layers of soft dots, each a repeating tile the size of the hero */
const SNOW=[0,1,2].map(l=>{let q=l*97+13;const r=()=>(q=(q*73+41)%1009)/1009;return `<i style="background-image:${Array.from({length:14},()=>{const z=(1.3+l*.6+r()).toFixed(1);return `radial-gradient(${z}px ${z}px at ${(r()*96+2).toFixed(1)}% ${(r()*94+3).toFixed(1)}%,rgb(255 255 255/${(.5+l*.15).toFixed(2)}) 35%,transparent)`}).join(",")}"></i>`}).join("");
/* route: progress is 0 (not left) to 4 (home) */
const ROUTE=[["Singapore","Thu 24 Dec, night flight","",FLIGHT?FLIGHT.ts:0],["Busan","25 to 29 Dec · all 4","",isoMs("2026-12-25")+(8*60+5)*6e4],["Seoul","29 Dec to 4 Jan · Jy + Royston","se",isoMs("2026-12-29")+(17*60+28)*6e4],["Busan","4 Jan · airport only","",isoMs("2027-01-04")+(12*60+46)*6e4],["Home","4 Jan, 23:25","",isoMs("2027-01-05")+25*6e4]];
function routeHtml(n){let p=0;for(let i=0;i<4;i++){const a=ROUTE[i][3],b=ROUTE[i+1][3];p+=Math.max(0,Math.min(1,(n-a)/(b-a)))}
 return `<ol class="rt${FX.on()&&!routeDone?" pre":""}">${ROUTE.map((r,i)=>`<li class="${r[2]}${n>=r[3]?" done":""}" style="--i:${i};--f:${Math.max(0,Math.min(1,p-i)).toFixed(3)}">${i<4?"<u></u><s></s>":""}<b>${r[0]}</b><span>${r[1]}</span></li>`).join("")}</ol>`}
function countUp(el){const to=+el.dataset.count,key=el.dataset.k;if(counted.has(key)||!to)return;counted.add(key);let t0=null;
 const step=t=>{if(!el.isConnected)return;t0??=t;const k=Math.min(1,(t-t0)/700);el.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(step)};el.textContent="0";requestAnimationFrame(step);setTimeout(()=>{el.textContent=to},1200)}
function homeFx(){const root=$("#v-home"),mv=FX.on();root.classList.toggle("mv",mv);if(!mv||!window.IntersectionObserver)return;
 const once=(els,fn,opt)=>{const o=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;o.unobserve(e.target);fn(e.target)}),opt);els.forEach(el=>o.observe(el));hoIO.push(o)};
 once(root.querySelectorAll(".rt"),el=>{routeDone=true;el.classList.remove("pre")},{threshold:.2});
 once(root.querySelectorAll(".pbar"),el=>{el.classList.remove("pre");const c=el.parentElement.querySelector("[data-count]");c&&countUp(c)},{threshold:.5});
 /* rise in: cards are never hidden beforehand, the animation only plays as they arrive */
 const first=new WeakSet();const rise=new IntersectionObserver(es=>es.forEach(e=>{const f=!first.has(e.target);first.add(e.target);if(!e.isIntersecting)return;rise.unobserve(e.target);if(!f)e.target.animate([{opacity:.2,transform:"translateY(26px)"},{opacity:1,transform:"none"}],{duration:520,easing:"cubic-bezier(.2,.8,.2,1)"})}),{rootMargin:"0px 0px 30px 0px"});
 root.querySelectorAll(".hgrid>*").forEach(el=>rise.observe(el));hoIO.push(rise);
 const hero=root.querySelector(".hero"),ho=new IntersectionObserver(es=>hero.classList.toggle("off",!es[es.length-1].isIntersecting));ho.observe(hero);hoIO.push(ho)}
function renderHome(){const n=nowMs(),k=kst(n),ti=DI[k.iso];homeStop();
 const sub=n<isoMs("2026-12-25")?`${dayDiff(k.iso,"2026-12-25")<=1?"Almost time":dayDiff(k.iso,"2026-12-25")+" days to go"} · 24 Dec to 4 Jan`:n<isoMs("2027-01-05")?`Day ${dayDiff("2026-12-25",k.iso)+1} · ${D[ti]?.h||""}`:"That's a wrap. Hope it was good";
 const al=ALERTS.filter(a=>k.iso<=a.e&&dayDiff(k.iso,a.a)<=3);
 const nb=BOOK.filter(b=>b.pass&&b.ts>=n-30*6e4)[0];
 const chk=store.get("korea-chk",{}),pk=store.get("korea-pack",{});const cd=CHK.filter((_,i)=>chk["c"+i]).length,pd=PACK.filter((_,i)=>pk["p"+i]).length;
 const sd=cityOf(D[ti]||D[1])||"bs",sdi=(D[ti]||D[1]).iso,sn=sunDay(sdi,sd);
 const todayStops=ti!=null?D[ti].s.filter(s=>s.t):[];
 const reveal=!titleDone&&FX.on();titleDone=true;
 const bar=(v,of)=>`<div class="bar pbar${FX.on()?" pre":""}"><i style="--p:${of?v/of:0}"></i></div>`;
 $("#v-home").innerHTML=`<div class="hero"><div class="slides" id="slides">${SLIDES.map(s=>`<figure class="slide" style="margin:0"><img src="${IMG[s]}" alt="${esc(NAMEK[s])}" ${s===SLIDES[0]?"":'loading="lazy"'}><figcaption>${esc(NAMEK[s])} · <a href="${credit(s)}" target="_blank" rel="noopener">Wikimedia Commons</a></figcaption></figure>`).join("")}</div>
 <div class="snow" aria-hidden="true">${SNOW}</div>
 <div class="htit"><h1 aria-label="Korea 한국"><span class="lt${reveal?" in":""}" aria-hidden="true">${[..."Korea"].map((c,i)=>`<i style="--i:${i}">${c}</i>`).join("")}</span><span class="stamp" aria-hidden="true">한국</span></h1><p class="glasst">${esc(sub)}</p></div>
 <button class="sarrow l" type="button" data-sl="-1" aria-label="Previous photo">‹</button><button class="sarrow r" type="button" data-sl="1" aria-label="Next photo">›</button>
 <div class="dots">${SLIDES.map((_,i)=>`<button type="button" data-dot="${i}" aria-label="Photo ${i+1}" class="${i?"":"on"}"></button>`).join("")}</div></div>
 <div class="hgrid">
 <div class="card next w8 ${nextCls()}">${nextHtml(n)}</div>
 <div class="card heads w4"><div class="wl"><span>Heads-up</span><span>${al.length}</span></div>${al.length?al.slice(0,4).map(a=>`<a class="alert" href="#${a.go}" style="text-decoration:none;color:inherit"><span class="d">${fmtD(a.e,{month:"short"})}<b>${fmtD(a.e,{day:"numeric"})}</b></span><span style="font-size:15px">${esc(a.t)}</span></a>`).join(""):`<p class="small">Nothing urgent right now.</p>`}</div>
 ${nb?`<div class="w6"><div class="wl" style="padding:0 4px"><span>Next ticket</span><a href="#tickets">All tickets</a></div>${passHtml({...PASS[nb.pass],date:PASS[nb.pass].date||fmtD(nb.iso),who:nb.who||PASS[nb.pass].who})}</div>`:""}
 <div class="card w6"><div class="wl"><span>${ti!=null?"Today":"First day"} · ${CITY[sd].n}</span><a href="#sun">Weather</a></div><div style="display:flex;gap:20px;align-items:flex-end;flex-wrap:wrap"><div><div class="temp">${CITY[sd].lo}° to ${CITY[sd].hi}°C</div><div class="small">Typical for late Dec, not a forecast</div></div><div class="sunrow" style="gap:22px;margin:0"><div><span>Sunrise</span><b>${hm(sn.rise)}</b></div><div><span>Sunset</span><b>${hm(sn.set)}</b></div><div><span>Golden hour</span><b>${hm(sn.ge)}</b></div></div></div>
 ${todayStops.length?`<div class="keyt" style="margin-top:14px">${todayStops.slice(0,6).map(s=>`<div><b>${esc(s.t)}</b><span>${esc(s.h)}</span></div>`).join("")}</div>`:""}</div>
 <div class="card w4"><div class="wl"><span>Before you fly</span><a href="#before">Open</a></div><div class="big"><span class="cnt" data-k="chk" data-count="${cd}">${cd}</span> of ${CHK.length}</div>${bar(cd,CHK.length)}<p class="small" style="margin:0">${CHK.find((_,i)=>!chk["c"+i])?esc("Next: "+CHK.find((_,i)=>!chk["c"+i])):"All done"}</p></div>
 <div class="card w4"><div class="wl"><span>Packing</span><a href="#packing">Open</a></div><div class="big"><span class="cnt" data-k="pack" data-count="${pd}">${pd}</span> of ${PACK.length}</div>${bar(pd,PACK.length)}<p class="small" style="margin:0">Ticks save on this phone.</p></div>
 <div class="card w4"><div class="wl"><span>Quick answers</span><a href="#ask">More</a></div>${QA.slice(0,4).map((q,i)=>`<a class="btn" style="margin:0 6px 8px 0" href="#ask" data-qa="${i}">${esc(q[0])}</a>`).join("")}</div>
 <div class="card w12"><div class="wl"><span>The route</span><a href="#map">Map</a></div>${routeHtml(n)}
 <div class="keyt" style="margin-top:18px">${[["Fri 25, 00:25","Fly SIN T4 to Busan, land 08:05 (all 4)"],["Fri 25, 3pm","Check in, Busan"],["Fri 25, 9:05pm","Meet for the night yacht at Gwangalli"],["Sun 27, ~6pm","Songdo cable car at night"],["Tue 29, 11am","Check out, Busan"],["Tue 29, 14:47","KTX 046 to Seoul (Jy + Royston)"],["Tue 29, 17:45","Zander + Jia Rui fly home"],["Wed 30, 07:10","Ski tour meet (if booked)"],["Thu 31, 23:54","New Year fireworks, Seokchon Lake"],["Mon 4, 09:58","KTX 025 to Busan"],["Mon 4, 17:45","Jy + Royston fly home"]].map(r=>`<div><b>${r[0]}</b><span>${r[1]}</span></div>`).join("")}</div></div>
 </div>`;
 slider();countdown();homeFx()}
let slT=null;
function slider(){const sc=$("#slides");if(!sc)return;const n=SLIDES.length;const cur=()=>Math.round(sc.scrollLeft/sc.clientWidth);const go=i=>{i=(i+n)%n;sc.scrollTo({left:i*sc.clientWidth,behavior:"smooth"})};
 const fig=sc.children;setTimeout(()=>fig[cur()]?.classList.add("on"),60);
 sc.addEventListener("scroll",()=>{const c=cur();for(let i=0;i<fig.length;i++)fig[i].classList.toggle("on",i===c);document.querySelectorAll("[data-dot]").forEach((b,i)=>b.classList.toggle("on",i===c))},{passive:true});
 document.querySelectorAll("[data-sl]").forEach(b=>b.addEventListener("click",()=>{go(cur()+ +b.dataset.sl);auto()}));
 document.querySelectorAll("[data-dot]").forEach(b=>b.addEventListener("click",()=>{go(+b.dataset.dot);auto()}));
 const auto=()=>{clearInterval(slT);if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;slT=setInterval(()=>{if(cur_v!=="home"){clearInterval(slT);return}go(cur()+1)},5500)};auto()}

/* ---------- days ---------- */
let dayI=1,dmap=null,dmk=[];
const STAY={bs:"bstay",se:"sstay"};
const legIcon=t=>/flight/i.test(t)?"plane":/walk|right outside|right there|short walk/i.test(t)&&!/taxi|line|subway|bus/i.test(t)?"walk":/line|subway|train|ktx|cable|light rail|bus/i.test(t)&&!/taxi/i.test(t.split(",")[0])?"train":"car";
function foodCard(iso){const f=typeof FOOD!=="undefined"&&FOOD[iso];if(!f)return"";const late=f.r.some(r=>/^Normally/i.test(r[3]));return `<details class="card food" style="padding:14px 18px;margin-top:14px"><summary><h3 style="display:inline">Food ideas</h3> <span class="tag">Ideas, not booked</span></summary><div class="small" style="margin:6px 0 4px">Places near today's stops. Nothing here is decided: pick on the day.</div><ul class="plain fl">${f.r.map(r=>`<li><div class="small" style="color:var(--mute)">${r[0]}</div><div>${r[1]}</div><div class="small">${r[2]}</div><div class="small" style="color:var(--mute)">${r[3]}</div></li>`).join("")}</ul>${f.n.map(n=>`<p class="small">${n}</p>`).join("")}${late?`<p class="small"><b>"Normally open"</b> means usual hours only, not checked for this date. Check Naver Map that morning, especially around 31 Dec and 1 Jan.</p>`:""}</details>`}
/* day page motion: all of it is off for reduced motion, and torn down when the page isn't showing */
const moving=()=>typeof FX!=="undefined"&&FX.on();
let dayIO=null,picIO=null,dayT=null,dayOff=null,growBtn=null,vtN=0;
function daysOff(){clearInterval(dayT);dayT=null;dayIO&&dayIO.disconnect();picIO&&picIO.disconnect();dayIO=picIO=null;dayOff&&dayOff();dayOff=null}
function daysOn(){const v=$("#v-days"),mv=moving();v.classList.toggle("mv",mv);const hero=v.querySelector(".dhero");swipe(hero);nowMark();
 dayT=setInterval(()=>{if(cur_v!=="days")return daysOff();nowMark()},6e4);
 if(!mv||!window.IntersectionObserver)return;
 const hit=io=>es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("hit");io().unobserve(e.target)}});
 dayIO=new IntersectionObserver(hit(()=>dayIO),{rootMargin:"0px 0px -18% 0px"});v.querySelectorAll(".tl .dot").forEach(x=>dayIO.observe(x));
 picIO=new IntersectionObserver(hit(()=>picIO));v.querySelectorAll(".stopimg").forEach(x=>picIO.observe(x));
 if(!window.CSS?.supports?.("animation-timeline","view()"))dayOff=fillLine(v.querySelector(".tl"))}
/* older browsers: grow the line from cached row positions, one write per row that changed */
function fillLine(ol){if(!ol)return null;let rows=[],raf=0;
 const draw=()=>{raf=0;const y=scrollY+innerHeight*.82;rows.forEach(r=>{const p=Math.max(0,Math.min(1,(y-r.top)/r.h)).toFixed(3);if(p!==r.p){r.p=p;r.el.style.setProperty("--p",p)}})};
 const on=()=>{raf=raf||requestAnimationFrame(draw)};
 const measure=()=>{rows=[...ol.children].map(el=>{const b=el.getBoundingClientRect();return{el,top:b.top+scrollY,h:b.height||1,p:null}});on()};
 const ro=window.ResizeObserver?new ResizeObserver(measure):null;ro?ro.observe(document.body):measure();
 addEventListener("scroll",on,{passive:true});addEventListener("resize",measure);
 return()=>{ro&&ro.disconnect();cancelAnimationFrame(raf);removeEventListener("scroll",on);removeEventListener("resize",measure)}}
/* "you are here": only while the viewed day is the one happening */
function nowMark(){const v=$("#v-days"),ol=v.querySelector(".tl");if(!ol)return;const d=D[dayI],n=nowMs(),k=kst(n),mine=ALLS.filter(x=>x.i===dayI),end=mine[mine.length-1];
 const live=k.iso===d.iso||!!(end&&end.s._m>=1440&&n>isoMs(d.iso)&&n<=end.ts+H);
 let mark=ol.querySelector(".nowli"),chip=$("#jnow");mark&&mark.remove();ol.querySelectorAll(".done,.upnext").forEach(x=>x.classList.remove("done","upnext"));
 if(!live){chip&&chip.remove();return}
 const rows=[...ol.children],stops=rows.filter(x=>x.dataset.j),past=x=>x.dataset.ts&&+x.dataset.ts<=n;
 let cur=-1;stops.forEach((x,i)=>{if(past(x))cur=i});const nxt=stops.find(x=>+x.dataset.ts>n);
 stops.forEach((x,i)=>{if(i<cur||(i===cur&&x.dataset.end&&+x.dataset.end<=n)){x.classList.add("done");const l=x.previousElementSibling;l&&l.classList.contains("leg")&&l.classList.add("done")}});
 rows.forEach(x=>{if(x.classList.contains("sun")&&past(x))x.classList.add("done")});
 if(nxt)nxt.classList.add("upnext");
 let at=rows.find(x=>+x.dataset.ts>n)||null;if(at&&at.previousElementSibling?.classList.contains("leg"))at=at.previousElementSibling;
 const off=d.iso==="2026-12-24"?60:0;
 if(!mark){mark=document.createElement("li");mark.className="nowli"}
 mark.innerHTML=`<div class="tm">${hm(k.min-off)}</div><div class="dot"></div><div class="it"><span>Now${off?" · Singapore time":""}</span></div>`;ol.insertBefore(mark,at);mark.classList.toggle("se",(at||rows[rows.length-1]).classList.contains("se"));
 if(!chip){chip=document.createElement("button");chip.type="button";chip.className="chip";chip.id="jnow";chip.innerHTML="<i></i>Jump to now";chip.addEventListener("click",()=>$("#v-days .nowli")?.scrollIntoView({block:"center",behavior:moving()?"smooth":"auto"}));v.querySelector(".chips").prepend(chip)}}
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&cur_v==="days")nowMark()});
/* drag the day photo sideways for the next or previous day */
function swipe(el){if(!el)return;let id=null,x0=0,y0=0,t0=0,dx=0,on=false;
 el.addEventListener("dragstart",e=>e.preventDefault());
 el.addEventListener("pointerdown",e=>{if(!e.isPrimary||e.button||e.target.closest("a,button"))return;id=e.pointerId;x0=e.clientX;y0=e.clientY;t0=e.timeStamp;dx=0;on=false});
 el.addEventListener("pointermove",e=>{if(e.pointerId!==id)return;dx=e.clientX-x0;const dy=e.clientY-y0;
  if(!on){if(Math.hypot(dx,dy)<10)return;if(Math.abs(dx)<Math.abs(dy)*1.2){id=null;return}on=true;try{el.setPointerCapture(id)}catch(x){}el.classList.add("drag")}
  if(moving())el.style.translate=`${dx*((dx>0?dayI===0:dayI===D.length-1)?.12:.55)}px 0`});
 const up=e=>{if(e.pointerId!==id)return;id=null;if(!on)return;el.classList.remove("drag");const to=D[dayI+(dx<0?1:-1)];
  if(e.type==="pointerup"&&to&&(Math.abs(dx)>70||(Math.abs(dx)>35&&e.timeStamp-t0<250)))location.hash="day-"+dk(to.iso);else el.style.translate=""};
 el.addEventListener("pointerup",up);el.addEventListener("pointercancel",up)}
/* switching day: photo and title morph (or grow out of the tapped date), else a short slide */
function dayMove(was,seq,draw,after){const v=$("#v-days"),dir=dayI>was?"f":"b",grow=growBtn&&+growBtn.dataset.day===dayI&&growBtn.isConnected?growBtn:null;growBtn=null;
 v.classList.remove("sl-f","sl-b");
 if(!moving()){draw();after();return}
 if(!document.startViewTransition){draw();void v.offsetWidth;v.classList.add("sl-"+dir);setTimeout(()=>{if(seq===rSeq)v.classList.remove("sl-"+dir)},450);after();return}
 const root=document.documentElement,my=++vtN,name=(q,n)=>{const e=typeof q==="string"?v.querySelector(q):q;e&&(e.style.viewTransitionName=n)};
 const unname=()=>v.querySelectorAll('[style*="view-transition-name"]').forEach(e=>e.style.viewTransitionName="");
 const both=()=>{name(".dhero","dayhero");name(".dhero h2","daytitle")};
 unname();root.dataset.vt=grow?"grow":dir;grow?name(grow,"dayhero"):both();
 const vt=document.startViewTransition(()=>{if(seq!==rSeq)return;unname();draw();both();const im=v.querySelector(".dhero>img");return im?.decode&&Promise.race([im.decode().catch(()=>{}),new Promise(r=>setTimeout(r,200))])});
 vt.ready.catch(()=>{});vt.updateCallbackDone.catch(()=>{});
 vt.finished.catch(()=>{}).then(()=>{if(my===vtN){unname();delete root.dataset.vt}if(seq===rSeq)after()})}
function renderDays(){daysOff();const wasX=$("#dpick")?.scrollLeft;const d=D[dayI],k=kst(nowMs()),c=cityOf(d),sn=c?sunDay(d.iso,c):null;const hero=HERO[d.iso];const used={};
 const items=[];d.s.forEach((s,j)=>{const tt=TT[d.iso+"|"+s.h];items.push({k:"stop",s,j,tt})});
 if(sn){[["rise",sn.rise,"Sunrise",`Golden light until ${hm(sn.gm)}`],["set",sn.set,"Sunset",`Golden hour from ${hm(sn.ge)} · blue hour until ${hm(sn.be)}`]].forEach(([t,m,h,sub])=>{const at=items.findIndex(x=>x.k==="stop"&&x.s._m!=null&&x.s._m>m);const it={k:"sun",t,m,h,sub};if(at<0)items.push(it);else items.splice(at,0,it)})}
 const at_=m=>isoMs(d.iso)+(m+(d.iso==="2026-12-24"?60:0))*6e4;
 const fx=d.s.map((s,j)=>[s,j]).filter(x=>x[0].fix);
 const bk=BOOK.filter(b=>b.iso===d.iso||(b.ty==="stay"&&false));
 const stayK=d.iso==="2026-12-24"?null:d.iso==="2026-12-29"?"sstay":STAY[d.c];
 const sb=BOOK.find(b=>b.at===stayK&&b.ty==="stay");
 $("#v-days").innerHTML=`<h1 class="ph">Day by day</h1><p>11 days in Korea, plus the night flight out. Tap a day.</p>
 <div class="dpick" id="dpick">${D.map((x,i)=>`<button type="button" data-day="${i}" class="${x.c} ${i===dayI?"on":""} ${x.iso===k.iso?"today":""}" aria-label="${fmtD(x.iso,{weekday:"long",day:"numeric",month:"long"})}"><small>${fmtD(x.iso,{weekday:"short"})}</small><b>${fmtD(x.iso,{day:"numeric"})}</b><small>${fmtD(x.iso,{month:"short"})}</small></button>`).join("")}</div>
 <div class="dhero">${hero&&IMG[hero]?`<img src="${IMG[hero]}" alt="" draggable="false">`:""}
 <div class="tg"><span>${fmtD(d.iso,{weekday:"short",day:"numeric",month:"short"})}</span><span>${dayI?`Day ${dayI} of 11`:"Departure night"}</span></div>
 <div><h2>${esc(d.h)}</h2><div class="tg" style="margin-bottom:12px"><span>${dayI?(d.c==="se"?"Seoul":d.iso==="2026-12-29"?"Busan → Seoul":"Busan"):"Singapore"}</span><span>${esc(d.who)}</span>${sn?`<span>Sun ${hm(sn.rise)} to ${hm(sn.set)}</span>`:""}${c?`<span>${CITY[c].lo}° to ${CITY[c].hi}°C typical</span>`:""}</div><p>${d.p}</p>${!IMG[hero]?"":PH[hero]?`<a class="cr" href="${credit(hero)}" target="_blank" rel="noopener">Photo: Wikimedia Commons</a>`:`<span class="cr">Illustration, not the real resort</span>`}</div></div>
 ${fx.length?`<div class="fixbar"><b>Fixed times today</b>${fx.map(([s,j])=>`<a href="#day-${dk(d.iso)}" data-stop="${dayI}-${j}"><span>${esc(s.t)}</span><em>${esc(s.h)}</em><i aria-hidden="true">›</i></a>`).join("")}</div>`:""}
 <div class="chips"><a class="chip" href="#tickets">Tickets${bk.length?` <b>${bk.length}</b>`:""}</a><button class="chip" type="button" id="jmap">Day map</button><a class="chip" href="#sun">Weather</a><a class="chip" href="#diary">Diary</a><button class="chip" type="button" data-day="${Math.max(0,dayI-1)}" ${dayI?"":"disabled"}>‹ Prev day</button><button class="chip" type="button" data-day="${Math.min(D.length-1,dayI+1)}" ${dayI<D.length-1?"":"disabled"}>Next day ›</button></div>
 <div class="g2"><div class="card" style="padding:14px 18px"><h3 style="padding:6px 0 0">Day timeline</h3><ol class="tl">${items.map(x=>{
  if(x.k==="sun")return `<li class="sun ${x.t}${d.c==="se"?" se":""}" data-ts="${isoMs(d.iso)+x.m*6e4}"><div class="tm">${hm(x.m)}</div><div class="dot"></div><div class="it"><h4>${x.h}</h4><div class="small">${x.sub}</div></div></li>`;
  const s=x.s,j=x.j,p=P[s.at],ps=PASS[s.h];let pic="";if(IMG[s.at]&&!used[s.at]&&s.at!==hero){used[s.at]=1;pic=`<div class="stopimg"><img src="${IMG[s.at]}" alt="${esc(p[0])}" loading="lazy"><a href="${credit(s.at)}" target="_blank" rel="noopener">Wikimedia Commons</a></div>`}
  const se=d.iso==="2026-12-29"?C[s.at]?.[0]>36.5:d.c==="se",timed=tmin(s.t)!==null,em=tmin(s.end);
  const leg=x.tt?`<li class="leg${se?" se":""}"><div class="tm"></div><div class="dot"></div><div class="it"><span class="legp">${ico(legIcon(x.tt))}${esc(x.tt)}${s.from&&P[s.from]&&p?` · <a href="${dirl(P[s.from][2],p[2])}" target="_blank" rel="noopener">Directions</a>`:""}</span></div></li>`:"";
  return leg+`<li id="s${dayI}-${j}" data-j="${j}" data-ts="${timed?at_(s._m):""}" data-end="${timed&&em!==null?at_(s._m+(em-s._m%1440+1440)%1440):""}" class="stop${se?" se":""}${s.fix?" fixed":""}${ps?" passli":""}"><div class="tm">${esc(s.t)}${s.end?`<small>to ${esc(s.end)}</small>`:""}</div><div class="dot"></div><div class="it">
  ${s.fix?`<div class="late"><b>DON'T BE LATE</b>${s.fix}</div>`:""}<h4>${esc(s.h)} ${s.tag?`<span class="pill ${s.tag==="Booked"?"ok":/walk/i.test(s.tag)||s.tag==="Shopping"?"wk":"no"}">${esc(s.tag)}</span>`:""}${s.who&&s.who!==d.who?`<span class="pill bl">${esc(s.who)}</span>`:""}</h4>
  ${ps?`<div style="margin:6px 0 10px">${passHtml({...ps,date:ps.date||fmtD(d.iso),who:s.who||ps.who||d.who})}</div>`:""}
  <p>${s.what}</p>${s.how&&s.from?`<div class="getthere"><b>Getting there from ${esc(P[s.from][0])}:</b> ${s.how}</div>`:""}
  ${p&&p[1]?`<div class="taxi">Show the driver: <button class="kbtn" type="button" data-copy="${esc(p[1])}">${esc(p[1])}</button></div>`:""}
  <div class="btns">${C[s.at]?`<button class="btn onmap" type="button" data-j="${j}">On map</button>`:""}${p?mapBtns(s.at):""}</div>${pic}</div></li>`}).join("")}</ol></div>${foodCard(d.iso)}
 <div class="dside"><div class="card" style="padding:14px"><div class="wl" style="padding:2px 4px"><span>Day map</span><span>Numbers match the stops</span></div><div class="mapbox" id="dmap"></div></div>
 <div class="card"><h3>Day notes</h3><dl class="notes">
 <dt>Where we sleep</dt><dd>${stayK?`${esc(P[stayK][0])}<br><button class="kbtn" type="button" data-copy="${esc(P[stayK][1])}" style="margin-top:6px">${esc(P[stayK][1])}</button>${sb?`<br><span class="small">${esc(sb.rows[0][1])} · out ${esc(sb.rows[1][1])}</span>`:""}`:"On the plane"}</dd>
 <dt>Who</dt><dd>${esc(d.who)}</dd>
 <dt>Getting around</dt><dd>${!dayI?"Changi Airport T4 has its own shuttle from T2: allow extra time.":d.c==="bs"?"Subway Line 1 (orange) runs under Nampo. With 4 people a taxi often costs about the same as the subway and saves time. Use Kakao T.":"Jonggak (Line 1) is next door. Euljiro 1-ga (Line 2) and Jongno 3-ga (Lines 1, 3, 5) are a short walk. Tap T-money in and out."}</dd>
 ${bk.length?`<dt>Bookings today</dt><dd>${bk.map(b=>`<div style="margin-top:4px">${esc(b.t)} ${esc(b.h)} <span class="pill ${stCls(b.st)}">${b.st}</span></div>`).join("")}</dd>`:""}
 ${sn?`<dt>Daylight</dt><dd>Sunrise ${hm(sn.rise)}, sunset ${hm(sn.set)}. Dark by about ${hm(sn.ce)}.</dd>`:""}
 </dl></div></div></div>`;
 const dp=$("#dpick"),pk=$("#dpick .on");if(pk){const x=pk.offsetLeft-(dp.clientWidth-pk.offsetWidth)/2;if(wasX!=null&&moving()&&!document.documentElement.dataset.vt){dp.scrollLeft=wasX;dp.scrollTo({left:x,behavior:"smooth"})}else dp.scrollLeft=x}
 dp.addEventListener("click",e=>{growBtn=e.target.closest("button[data-day]")});
 if(dmap){dmap._animatingZoom=false;dmap.remove();dmap=null}
 dmap=makeMap($("#dmap"));if(dmap&&matchMedia("(pointer:coarse)").matches)dmap.dragging.disable();dmk=drawDay(dmap,dayI);daysOn()}
const HERO={"2026-12-24":"pus","2026-12-25":"gwang","2026-12-26":"hbeach","2026-12-27":"taejong","2026-12-28":"seomyeon","2026-12-29":"bsn","2026-12-30":"ski","2026-12-31":"lwt","2027-01-01":"coex","2027-01-02":"bukhan","2027-01-03":"seongsu","2027-01-04":"ssn"};
function hl(i,j){document.querySelectorAll(".tl>li.hl").forEach(x=>x.classList.remove("hl"));const li=document.getElementById(`s${i}-${j}`);if(li){li.classList.add("hl");return li}}
function focusStop(j){const li=hl(dayI,j);if(li)li.scrollIntoView({block:"center",behavior:moving()?"smooth":"auto"})}

/* ---------- tickets ---------- */
let tf="all";
function renderTickets(){const n=nowMs();const groups={};BOOK.slice().sort((a,b)=>a.ts-b.ts).forEach(b=>(groups[b.iso]=groups[b.iso]||[]).push(b));const k=kst(n).iso;
 const endOf=b=>{if(b.ty==="stay")return isoMs(b.iso<"2026-12-29"?"2026-12-29":"2027-01-04")+11*H;const d=b.pass&&/(\d+)h (\d+)m/.exec(PASS[b.pass].dur);return b.ts+(d?+d[1]*H+d[2]*6e4:(b.at==="ddpstn"?12:3)*H)};
 const nx=BOOK.slice().sort((a,b)=>a.ts-b.ts).find(b=>b.ts>=n-30*6e4&&endOf(b)>n);const st=b=>endOf(b)<=n?"done":b===nx?"next":"";
 $("#v-tickets").innerHTML=`<h1 class="ph">Tickets & bookings</h1><p>Every code, seat and QR in one place. Tap a code to copy it.</p><div class="card lockstate" style="margin-bottom:14px"></div>
 <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px"><input class="search" id="tq" type="search" placeholder="Find a booking" style="flex:1 1 260px" aria-label="Find a booking"></div>
 <div class="chips" id="tfil">${[["all","All"],["flight","Flights"],["train","Trains"],["stay","Stays"],["activity","Activities"],["todo","Still to book"]].map(([v,t])=>`<button type="button" class="chip ${tf===v?"on":""}" data-tf="${v}">${t}${v==="todo"?` <b>${BOOK.filter(b=>b.st!=="Booked"&&b.st!=="Walk-in").length}</b>`:""}</button>`).join("")}</div>
 <div id="tlist">${Object.entries(groups).map(([iso,bs])=>{const dd=dayDiff(k,iso);return `<section class="tg" data-g><div class="wl" style="font-size:15px;margin:22px 4px 10px"><b style="color:var(--ink);font:700 19px var(--disp)">${dd===0?"Today":dd===1?"Tomorrow":fmtD(iso,{weekday:"long"})}</b><span>${fmtD(iso,{day:"numeric",month:"short"})}${dd>1?` · in ${dd} days`:dd<0&&bs.every(b=>st(b)==="done")?" · done":""}</span></div><div class="grid">${bs.map(b=>bookCard(b,st(b))).join("")}</div></section>`}).join("")}</div>
 <div class="card tempty" id="tempty" hidden><b>Nothing here</b><p class="small">No booking matches that. Try another word, or show everything.</p><button type="button" class="btn pri" id="tall">Show all</button></div>
 <div class="card" style="margin-top:22px"><h3>Flight booking refs for everyone</h3><p class="small" style="margin-top:0">Show your passport at the Jeju Air counter. The PNR is what they ask for.</p>${refTable()}</div>`;
 const apply=anim=>{const q=($("#tq").value||"").toLowerCase().trim();const shown=[];document.querySelectorAll("#tlist .bk").forEach(e=>{const okT=tf==="all"||(tf==="todo"?!/Booked|Walk-in/.test(e.dataset.st):e.dataset.ty===tf);const hid=[...e.querySelectorAll("details.tkmore")].map(d=>[d,d.textContent.toLowerCase()]);const okQ=!q||e.dataset.q.includes(q)||hid.some(x=>x[1].includes(q));e.style.display=okT&&okQ?"":"none";if(okT&&okQ)shown.push(e);
  hid.forEach(([d,t])=>{const hit=q.length>1&&t.includes(q);if(hit&&!d.open){d.open=true;d.dataset.auto="1"}else if(!hit&&d.dataset.auto){d.open=false;delete d.dataset.auto}})});
  document.querySelectorAll("#tlist [data-g]").forEach(g=>g.style.display=[...g.querySelectorAll(".bk")].some(e=>e.style.display!=="none")?"":"none");$("#tempty").hidden=shown.length>0;
  if(anim&&FX.on())shown.slice(0,6).forEach((e,i)=>e.animate([{opacity:0,transform:"translateY(12px)"},{opacity:1,transform:"none"}],{duration:300,delay:i*40,easing:"cubic-bezier(.2,.8,.2,1)",fill:"backwards"}))};
 const pick=v=>{tf=v;document.querySelectorAll("#tfil .chip").forEach(c=>c.classList.toggle("on",c.dataset.tf===v));apply(true)};
 $("#tq").addEventListener("input",()=>apply());
 $("#tfil").addEventListener("click",e=>{const b=e.target.closest("[data-tf]");if(b)pick(b.dataset.tf)});
 $("#tall").addEventListener("click",()=>{$("#tq").value="";pick("all")});apply()}

/* ---------- trip map ---------- */
let bmap=null,mdi=-1;
function renderMap(){$("#v-map").innerHTML=`<h1 class="ph">Trip map</h1><p>Blue is Busan, red is Seoul. Pick a day to see its stops in order and the way between them.</p>
 <div class="chips scroll" style="flex-wrap:nowrap" id="mchips"><button type="button" class="chip ${mdi<0?"on":""}" data-md="-1">Whole trip</button>${D.map((d,i)=>`<button type="button" class="chip ${mdi===i?"on":""}" data-md="${i}">${esc(d.nav)}</button>`).join("")}</div>
 <div class="bigmap" id="bmap"></div><p class="small" id="mcap"></p>`;
 if(bmap){bmap.remove();bmap=null}bmap=makeMap($("#bmap"));if(bmap)bmap.scrollWheelZoom.enable();showM();
 const row=$("#mchips"),edge=()=>{row.classList.toggle("ml",row.scrollLeft>4);row.classList.toggle("mr",row.scrollLeft+row.clientWidth<row.scrollWidth-4)};
 const centre=(c,behavior)=>row.scrollTo({left:c.offsetLeft-(row.clientWidth-c.offsetWidth)/2,behavior});
 row.addEventListener("scroll",edge,{passive:true});if(window.ResizeObserver)new ResizeObserver(edge).observe(row);centre(row.querySelector(".on"),"auto");edge();
 row.addEventListener("click",e=>{const b=e.target.closest("[data-md]");if(!b)return;mdi=+b.dataset.md;document.querySelectorAll("#mchips .chip").forEach(c=>c.classList.toggle("on",c===b));centre(b,moving()?"smooth":"auto");showM();
  /* short phone screens: if the map runs under the bottom bar, bring the dates and map up */
  if(matchMedia("(max-width:900px)").matches&&$("#bmap").getBoundingClientRect().bottom>innerHeight-84)scrollBy({top:row.getBoundingClientRect().top-$(".top").offsetHeight-2,behavior:moving()?"smooth":"auto"})})}
function showM(){if(!bmap)return;if(mdi<0){drawAll(bmap);$("#mcap").textContent="Every place on the trip. Tap a pin for the day it's on."}else{drawDay(bmap,mdi);const d=D[mdi];$("#mcap").innerHTML=`${esc(d.nav)}: ${esc(d.h)} · <a href="#day-${dk(d.iso)}">Open the day</a>`}}

/* ---------- getting around ---------- */
function renderAround(){const legs=[];D.forEach((d,i)=>d.s.forEach((s,j)=>{const t=TT[d.iso+"|"+s.h];if(t&&s.from&&P[s.from])legs.push({d,i,j,s,t})}));
 const G=[["T-money card",ENTRY[3][1]+" "+ENTRY[4][1]],["Subway",`Both cities have easy, cheap subways with English signs. Lines have numbers and colours: in Busan, Line 1 (orange) runs right under our Nampo stay. In Seoul, Jonggak (Line 1) is next door and Euljiro 1-ga (Line 2, the green loop) is a short walk. Trains stop around midnight.`],["Taxis",TIPS[1][1]+" With 4 people, a taxi is often about the same as the subway. After midnight on big nights, taxis are very hard to get."],["KTX bullet train",`Two rides for Jy and Royston, both booked (KTX 046 on 29 Dec, KTX 025 on 4 Jan). No paper ticket: board and show the QR on the Tickets page if staff ask. Big bags go in racks at the end of the carriage.`],["Airport to Nampo",`Taxi 35 to 45 min, easiest with bags (you may need 2 normal taxis or one large "jumbo" one on Kakao T). By train about 1 hour: light rail to Sasang, Line 2 to Seomyeon, Line 1 to Nampo.`],["Maps",TIPS[0][1]]];
 $("#v-around").innerHTML=`<h1 class="ph">Getting around</h1><p>How we move, and how long every journey on the trip takes.</p>
 <div class="grid topics">${G.map((g,n)=>`<div class="card"><i class="badge" aria-hidden="true">${ico(["tickets","train","car","train","plane","map"][n])}</i><h3>${g[0]}</h3><p style="margin:0">${g[1]}</p></div>`).join("")}</div>
 <div class="card" style="margin-top:18px"><h3>Every journey on the trip</h3><p class="small" style="margin-top:0">${legs.length} trips between stops. Tap Directions for live transit times.</p>
 <table class="stack legs"><thead><tr><th>Day</th><th>From</th><th>To</th><th>How long</th><th></th></tr></thead><tbody>${legs.map((l,n)=>(n&&legs[n-1].d===l.d?"":`<tr class="dayrow"><th colspan="5">${fmtD(l.d.iso,{weekday:"long",day:"numeric",month:"short"})}</th></tr>`)+`<tr><td><a href="#day-${dk(l.d.iso)}" data-stop="${l.i}-${l.j}">${esc(l.d.nav)}</a> · ${esc(l.s.t)}</td><td>${esc(P[l.s.from][0])}</td><td>${esc(P[l.s.at]?.[0]||l.s.h)}</td><td>${esc(l.t)}</td><td>${P[l.s.at]?ext(dirl(P[l.s.from][2],P[l.s.at][2]),"Directions"):""}</td></tr>`).join("")}</tbody></table></div>`}

/* ---------- weather & daylight ---------- */
function renderSun(){const k=kst(nowMs()).iso;const days=D.slice(1);
 $("#v-sun").innerHTML=`<h1 class="ph">Weather & daylight</h1><p>Sunrise and sunset are worked out on your phone for each day, no signal needed. Temperatures are the usual range for late December, not a forecast: check Naver Weather the day before.</p>
 <div class="grid">${[["bs","Busan","Windy by the sea. Coats, not snow gear."],["se","Seoul","Properly cold. Heattech, puffer, gloves, beanie."],["sk","Vivaldi Park slopes","-10 to -15°C on the slope. Goggles and gloves."]].map(([c,n,t])=>`<div class="card tempc t-${c}"><div class="wl"><span>${n}</span></div><div class="temp">${c==="sk"?"-15° to -10°C":`${CITY[c].lo}° to ${CITY[c].hi}°C`}</div><p class="small" style="margin:6px 0 0">${t}</p></div>`).join("")}</div>
 <h2 style="font-size:26px;margin:28px 0 12px">Day by day</h2>
 <div class="sun">${days.map(d=>{const c=cityOf(d),s=sunDay(d.iso,c);const pct=m=>((m-300)/(1260-300)*100).toFixed(1);return `<div class="card sunc" ${d.iso===k?'style="outline:3px solid var(--blue)"':""}><h3>${esc(d.nav)} <span>${d.iso===k?"Today · ":""}${CITY[c].n}</span></h3>
 <div class="lbw" aria-hidden="true"><div class="lightbar"><i style="left:${pct(s.cm)}%;width:${pct(s.rise)-pct(s.cm)}%;background:#4b5fa8"></i><i style="left:${pct(s.rise)}%;width:${pct(s.gm)-pct(s.rise)}%;background:#ffb347"></i><i style="left:${pct(s.gm)}%;width:${pct(s.ge)-pct(s.gm)}%;background:#8fc6ff"></i><i style="left:${pct(s.ge)}%;width:${pct(s.set)-pct(s.ge)}%;background:#ff8c5a"></i><i style="left:${pct(s.set)}%;width:${pct(s.ce)-pct(s.set)}%;background:#7b4397"></i></div>${d.iso===k?`<b class="nowm" hidden></b>`:""}</div>
 <div class="sunrow"><div><span>Sunrise</span><b>${hm(s.rise)}</b></div><div style="text-align:right"><span>Sunset</span><b>${hm(s.set)}</b></div></div>
 <p class="small" style="margin:8px 0 0">Golden hour ${hm(s.ge)} to ${hm(s.set)} · blue hour to ${hm(s.be)} · ${Math.floor(s.len/60)} h ${Math.round(s.len%60)} min of daylight</p></div>`}).join("")}</div>
 <p class="small">Bar runs 5am to 9pm: purple is twilight, orange is golden light, blue is full day.</p>`}

/* ---------- photo spots ---------- */
const SHOT={gwang:["Night","Gwangan Bridge lit up from the sand or the yacht. Long exposure if you can hold still."],hbeach:["Late afternoon","The long beach with the LCT towers behind."],huin:["Sunset, ~5:20pm","Stairs and white walls, ships on the sea at golden hour."],taejong:["Midday","Cliff edge and lighthouse, sun on the rocks."],songdo:["Dusk","From the glass-floor cabin, the coast lighting up."],jagal:["Evening","The fish stalls and the harbour lights."],biff:["Evening","Steam from the street food stalls."],nampo:["After dark","The Christmas light tunnels on Gwangbok-ro."],seomyeon:["Night","The neon side streets."],pus:["Morning","The first selfie in Korea."],bsn:["Before boarding","The KTX nose on the platform."],ssn:["Arrival","The old domed station building."],sstay:["Night","Cheonggyecheon stream lit up, a minute from the stay."],gwangjang:["Dinner time","The pancake griddles and long counters."],gbg:["11am to 1pm","In hanbok at the palace gates and courtyards."],ikseon:["Evening","Lanterns in the tiny hanok alleys."],lwt:["23:54 on NYE","Fireworks off the tower, reflected in Seokchon Lake."],coex:["Afternoon","Look up at the two-storey book wall."],hongdae:["After 9pm","Busking crowds and neon."],bukhan:["Late morning","From Baegundae peak, all of Seoul below."],seongsu:["Afternoon","Red-brick warehouse cafés and pop-up stores."],ddp:["Night","The silver curves of the plaza lit up."]};
function renderPhotos(){const where={};D.forEach(d=>d.s.forEach(s=>{if(!where[s.at])where[s.at]=d}));Object.entries(HERO).forEach(([iso,k])=>{if(!where[k])where[k]=D[DI[iso]]});where.ddp=D[DI["2026-12-30"]];
 const keys=Object.keys(SHOT).filter(k=>IMG[k]).sort((a,b)=>(where[a]?.iso||"9").localeCompare(where[b]?.iso||"9"));
 $("#v-photos").innerHTML=`<h1 class="ph">Photo spots</h1><p>The shot to get at each place, and the best time for it.</p>
 <div class="gal">${keys.map(k=>`<figure><div class="shot"><img src="${IMG[k]}" alt="${esc(P[k]?.[0]||NAMEK[k]||k)}" loading="lazy"></div><figcaption><h3>${esc(P[k]?.[0]||NAMEK[k])}</h3><div class="when"><span class="pill wk">${esc(SHOT[k][0])}</span>${where[k]?`<a class="pill bl" href="#day-${dk(where[k].iso)}" style="text-decoration:none">${esc(where[k].nav)}</a>`:""}</div><p style="margin:6px 0 4px;font-size:15px">${esc(SHOT[k][1])}</p><a class="small" href="${credit(k)}" target="_blank" rel="noopener">Photo: Wikimedia Commons</a></figcaption></figure>`).join("")}</div>`}

/* ---------- plan B ---------- */
const PLANB=[
["Ski slopes shut again","Wed 30","Vivaldi reopened by 23 Dec after a mild-weather closure. If it shuts again, book a ski day tour to Elysian Gangchon instead (open since late November), or take a lazy day in Seoul. Hongdae at night as planned."],
["Strong wind or rain on the yacht","Fri 25","Yachts can cancel in bad weather; Trip.com refunds if the operator cancels. Backup: watch Gwangan Bridge light up from the Gwangalli sand, then a café on the beachfront."],
["Drone show cancelled","Sat 26","It's weather-dependent. The bridge lights still run every night, so dinner with the view is still worth it."],
["Cable car closes early","Sun 27","Songdo can stop early in strong wind. Go straight from Huinnyeoul so you're there by 6pm. If it's closed, walk the Songdo Cloud Trail over the waves by the bottom station."],
["Taejongdae bus not running","Sun 27","The free loop bus only runs Wed to Sun, 9:30am to 5:30pm. If it's not running, it's a 3.8 km walk around the loop, or spend longer at Huinnyeoul."],
["Club D Oasis hours change","Mon 28","Check that day's spa hours in the morning. If it closes early, go before the sunset instead: the water park is open until 6pm."],
["Too packed at Seokchon Lake","Thu 31","Arrive by 10:30 to 11pm. If the lake path is full, walk to Jamsil Hangang Park by the river: the tower is still in full view."],
["Icy or bad weather on the hike","Sat 2","Wear crampons on the top rocks. Turn back by 12:30 whatever happens. In heavy snow or rain, skip the summit and do the lower valley path only."],
["Tired, or a very cold day","Any day","Stay close to home: Cheonggyecheon walk, a jjimjilbang (Korean bathhouse and sauna) or Myeongdong shopping. Nothing on the plan is worth being miserable for."]];
function renderPlanB(){$("#v-planb").innerHTML=`<h1 class="ph">Backup plans</h1><p>What to do if something on the plan falls through.</p>
 <div class="grid">${PLANB.map(p=>`<div class="card pb"><span class="when">${/\d/.test(p[1])?esc(p[1]).replace(" "," <b>")+"</b>":"Any <b>day</b>"}</span><h3>${esc(p[0])}</h3><p style="margin:0">${esc(p[2])}</p></div>`).join("")}</div>
 <h2 style="font-size:26px;margin:30px 0 12px">Spare time ideas</h2><div class="grid">${OPT.map(o=>`<div class="card spare${o[1]==="Seoul"?" se":""}"><div class="wl"><span class="pill ${o[1]==="Seoul"?"no":"bl"}">${esc(o[1])}</span></div><h3>${esc(o[0])}</h3><p style="margin:0">${esc(o[2])}</p><div class="btns">${ext(gm(o[3]),"Google Maps")}${ext(nv(o[3]),"Naver Map")}</div></div>`).join("")}</div>`}

/* ---------- before you fly ---------- */
const ticks=(list,key,pre)=>{const sv=store.get(key,{}),n=list.filter((_,i)=>sv[pre+i]).length,w=key==="korea-pack"?"packed":"done";return `<div class="prog${n===list.length?" full":""}"><p role="status"><b>${n} of ${list.length}</b> ${w}</p><div class="pbar" aria-hidden="true"><i style="transform:scaleX(${n/list.length})"></i></div></div><ul class="ticks" data-key="${key}">${list.map((c,i)=>`<li><label><input type="checkbox" id="${pre}${i}" ${sv[pre+i]?"checked":""}><svg class="tk" viewBox="0 0 24 24" aria-hidden="true"><path pathLength="1" d="M6 12.5l4 4 8-9"/></svg><span>${c}</span></label></li>`).join("")}</ul>`};
function renderBefore(){$("#v-before").innerHTML=`<h1 class="ph">Before you fly</h1><p>Entry rules for Singapore passports, and the to-do list.</p>
 <div class="g2"><div class="grid" style="grid-template-columns:minmax(0,1fr)">${ENTRY.map(e=>`<div class="card"><h3>${e[0]}</h3><p style="margin:0">${e[1]}</p></div>`).join("")}</div>
 <div class="card dside"><h3>To-do list</h3><p class="small" style="margin-top:0">Ticks save on this phone only.</p>${ticks(CHK,"korea-chk","c")}</div></div>`}
function renderPacking(){$("#v-packing").innerHTML=`<h1 class="ph">Packing</h1><p>The must-haves for a Korean winter, and the stuff people forget.</p>
 <div class="g2"><div class="card"><h3>Must pack</h3><p class="small" style="margin-top:0">15 kg checked bag each. Power banks in your cabin bag.</p>${ticks(PACK,"korea-pack","p")}</div>
 <div class="card"><h3>Easy to forget</h3><ul class="plain">${FORGET.map(f=>`<li>${f}</li>`).join("")}</ul></div></div>`}

/* ---------- good to know ---------- */
const PHR=[["안녕하세요","annyeong-haseyo","Hello"],["감사합니다","gamsa-hamnida","Thank you"],["이거 주세요","igeo juseyo","This one, please"],["여기로 가 주세요","yeogiro ga juseyo","Please take me here (show the address)"],["화장실 어디예요?","hwajangsil eodiyeyo?","Where's the toilet?"],["카드 돼요?","kadeu dwaeyo?","Can I pay by card?"],["안 맵게 해 주세요","an maepge hae juseyo","Not spicy, please"],["포장해 주세요","pojang-hae juseyo","To take away, please"],["계산해 주세요","gyesan-hae juseyo","The bill, please"],["사진 찍어 주실 수 있어요?","sajin jjigeo jusil su isseoyo?","Could you take our photo?"]];
function renderKnow(){$("#v-know").innerHTML=`<h1 class="ph">Good to know</h1><p>Tips, emergency numbers and a few Korean phrases.</p>
 <div class="grid"><div class="card sosc"><h3>Emergency</h3><div class="soss">${[["112","Police"],["119","Ambulance and fire"],["1330","Korea Travel Hotline, English help with anything, 24 hours"]].map(([n,t])=>`<a class="sos" href="tel:${n}"><b>${n}</b><span>${t}</span></a>`).join("")}</div><p class="small">Tap a number to call.</p></div>
 <div class="card"><h3>Time difference</h3><p style="margin:0">Korea is <b>1 hour ahead</b> of Singapore. Every time on this site is Korea time, except the flight out of Changi.</p><p class="small">Korea uses the won (₩). Cards work almost everywhere; keep some cash for T-money top-ups and street food.</p></div>
 ${TIPS.map(t=>`<div class="card"><h3>${esc(t[0])}</h3><p style="margin:0">${esc(t[1])}</p></div>`).join("")}<div class="card"><h3>Gyms near the Busan stay</h3><ul class="plain" style="margin:0"><li>OSung Fitness Nampo (오성피트니스 남포점), Bosu-daero 27, 2F, 24 h</li><li>Motion Up Fitness Nampo (모션업 피트니스 남포동점), Gwangbokjungang-ro 32-1, 4F, 24 h</li><li>Health Boy Gym Nampo (헬스보이짐 남포점), Wise Park 5F</li><li>OK Fitness Nampo, Haegwan-ro 19-1, 2F, to 1am</li></ul><p class="small">Day passes: ask at the desk. Anytime Fitness keyfobs only work at its Seoul clubs, such as Gangnam.</p></div></div>
 <div class="card" style="margin-top:18px"><h3>Korean phrases</h3><p class="small" style="margin-top:0">Tap the Korean to copy it, or just show the screen.</p>${PHR.map(p=>`<div class="phrase"><div><button class="kbtn" type="button" data-copy="${esc(p[0])}" style="border:0;padding:0;font-size:20px">${esc(p[0])}</button><div class="r">${esc(p[1])}</div></div><div style="text-align:right;align-self:center">${esc(p[2])}</div></div>`).join("")}</div>`}

/* ---------- diary ---------- */
function renderDiary(){const dv=store.get("korea-diary",{});const n=D.slice(1).filter(d=>(dv[d.iso]||"").trim()).length;
 $("#v-diary").innerHTML=`<h1 class="ph">Trip diary</h1><p>A few lines a day: what you ate, what was funny, what you'd do again. ${n} of 11 days written. Saved on this phone only, so copy it somewhere at the end.</p>
 <div class="grid diary" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,360px),1fr))">${D.slice(1).map(d=>`<div class="card${(dv[d.iso]||"").trim()?" wrote":""}"><div class="wl"><span>${fmtD(d.iso,{weekday:"short",day:"numeric",month:"short"})}</span><a href="#day-${dk(d.iso)}">The plan</a></div><h3>${esc(d.h)}</h3><label for="dy-${dk(d.iso)}" class="small">Notes</label><textarea id="dy-${dk(d.iso)}" data-iso="${d.iso}" placeholder="What happened today?">${esc(dv[d.iso]||"")}</textarea></div>`).join("")}</div>
 <div class="btns"><button class="btn pri" type="button" id="dcopy">Copy the whole diary</button></div>`;
 $("#v-diary").addEventListener("input",e=>{const t=e.target.closest("textarea");if(!t)return;const v=store.get("korea-diary",{});v[t.dataset.iso]=t.value;store.set("korea-diary",v)});
 $("#dcopy").addEventListener("click",()=>{const v=store.get("korea-diary",{});const txt=D.slice(1).filter(d=>v[d.iso]).map(d=>`${fmtD(d.iso,{weekday:"long",day:"numeric",month:"long"})}: ${d.h}\n${v[d.iso]}`).join("\n\n");navigator.clipboard?.writeText(txt).then(()=>toast("Diary copied")).catch(()=>toast("Couldn't copy"))})}

/* ---------- quick answers ---------- */
const QA=[
["What's next?",()=>{const s=nextStop();if(!s)return"<p>The trip's done.</p>";const tt=TT[s.d.iso+"|"+s.s.h];return `<p><b>${esc(s.s.t)} on ${fmtD(s.d.iso,{weekday:"long",day:"numeric",month:"short"})}: ${esc(s.s.h)}</b> (${rel(s.ts)}).</p>${s.s.fix?`<p>${s.s.fix}</p>`:""}${tt?`<p>Getting there: ${esc(tt)}.</p>`:""}<p><a href="#day-${dk(s.d.iso)}" data-stop="${s.i}-${s.j}">Open the day</a></p>`}],
["What's on tomorrow?",()=>{const k=kst(nowMs()).iso;const t=D.find(d=>dayDiff(k,d.iso)===1)||D.find(d=>d.iso>k);if(!t)return"<p>Nothing left on the plan.</p>";return `<p><b>${fmtD(t.iso,{weekday:"long",day:"numeric",month:"short"})}: ${esc(t.h)}</b></p><ul class="plain">${t.s.map(s=>`<li>${esc(s.t)} · ${esc(s.h)}</li>`).join("")}</ul><p><a href="#day-${dk(t.iso)}">Open the day</a></p>`}],
["What's still not booked?",()=>`<ul class="plain">${BOOK.filter(b=>!/Booked|Walk-in/.test(b.st)).map(b=>`<li><b>${esc(b.h)}</b>, ${fmtD(b.iso)} ${esc(b.t)}. ${esc(b.note)}</li>`).join("")}</ul><p>Walk-in, no booking needed: shooting range, hanbok.</p>`],
["How do we get to the stay?",()=>`<p><b>Busan, from Gimhae Airport:</b> taxi 35 to 45 min, or about 1 hour by light rail, Line 2 and Line 1 to Nampo (Exit 1, or Exit 5 for the lift). Show the driver <button class="kbtn" type="button" data-copy="부산 중구 구덕로 26">부산 중구 구덕로 26</button></p><p><b>Seoul, from Seoul Station:</b> Line 1 to Jonggak, 2 stops, or a 10 min taxi. Show the driver <button class="kbtn" type="button" data-copy="서울 종로구 청계천로 67">서울 종로구 청계천로 67</button></p>`],
["When do we check in and out?",()=>`<p><b>Busan:</b> in Fri 25 Dec 3pm, out Tue 29 Dec 11am. Bags can wait at the room door. Room clean Sun 27 at 11am.</p><p><b>Seoul:</b> in Tue 29 Dec 3pm to 10pm, out Mon 4 Jan by 11am (we leave 9:20 for the train).</p>`],
["Where are our booking codes?",()=>`<p>All on the <a href="#tickets">Tickets page</a>. The main ones: Busan Airbnb ${copyBtn(T("AIRBNB"))}, Seoul LiveAnywhere ${copyBtn(T("LIVE"))}, KTX on Trip.com ${copyBtn(T("KTX_TC"))}.</p>${refTable()}`],
["When's the next train or flight?",()=>{const b=BOOK.find(x=>x.pass&&x.ts>=nowMs());return b?`<p><b>${esc(b.h)}</b>, ${fmtD(b.iso,{weekday:"long",day:"numeric",month:"short"})} at ${esc(b.t)} (${rel(b.ts)}).</p>${passHtml({...PASS[b.pass],date:PASS[b.pass].date||fmtD(b.iso),who:b.who||PASS[b.pass].who})}`:"<p>No more trains or flights.</p>"}],
["What if the weather is bad?",()=>`<p>Every weather-dependent thing has a backup on the <a href="#planb">Backup plans</a> page: yacht, drone show, cable car, ski day, hike and NYE.</p>`],
["What should I pack?",()=>`<p>Passport, phone and power bank in your cabin bag, plug adapter (round two-pin), Heattech, a warm puffer, gloves and beanie, grippy shoes. The full list with ticks is on the <a href="#packing">Packing page</a>.</p>`]];
let qai=0;
function renderAsk(){$("#v-ask").innerHTML=`<h1 class="ph">Quick answers</h1><p>Tap a question. Answers come straight from the plan, so they work offline.</p>
 <div class="ask" id="askb">${QA.map((q,i)=>`<button type="button" class="chip ${i===qai?"on":""}" data-q="${i}">${esc(q[0])}</button>`).join("")}</div><div class="ans" id="ans"></div>`;
 const show=()=>{$("#ans").innerHTML=`<div class="q">${esc(QA[qai][0])}</div><div class="bub">${QA[qai][1]()}</div>`;document.querySelectorAll("#askb .chip").forEach((c,i)=>c.classList.toggle("on",i===qai))};
 $("#askb").addEventListener("click",e=>{const b=e.target.closest("[data-q]");if(!b)return;qai=+b.dataset.q;show()});show()}

/* ---------- links ---------- */
const LINKS=[["SG Arrival Card (ICA)","Within 3 days before flying home.","https://eservices.ica.gov.sg/sgarrivalcard/"],["Trip.com","KTX, yacht, cable car and ski tour bookings.","https://www.trip.com"],["Airbnb","Busan stay messages and door code.","https://www.airbnb.com.sg"],["Jeju Air","Flights 7C2642 and 7C2641, online check-in.","https://www.jejuair.net"],["Naver Map","Best map in Korea for walking and transit.","https://map.naver.com"],["Kakao T","Taxi app.","https://www.kakaomobility.com"],["Papago","Translator, good with Korean menus (camera mode).","https://papago.naver.com"],["Visit Korea","Official tourism site, events and opening times.","https://english.visitkorea.or.kr"],["Korea weather (KMA)","Official forecast, in English.","https://www.weather.go.kr/w/eng/"]];
function renderLinks(){$("#v-links").innerHTML=`<h1 class="ph">Useful links</h1><p>Apps to download at home, and the sites we booked on.</p><div class="grid">${LINKS.map(l=>`<a class="card" href="${l[2]}" target="_blank" rel="noopener" style="text-decoration:none;color:inherit;display:block"><i class="badge" aria-hidden="true">${esc(l[0][0])}</i><h3>${esc(l[0])} ↗</h3><p class="small" style="margin:0">${esc(l[1])}</p></a>`).join("")}</div>`}
function renderMore(){$("#v-more").innerHTML=`<h1 class="ph">Everything</h1><p>All parts of the trip app.</p>${VIEWS.map((g,n)=>`<section class="mg mg-${n}"><h2>${g[0]}</h2><div class="more">${g[1].map(([k,n])=>`<a class="card" href="#${k}"><i class="badge">${ico(k)}</i><div><b>${n}</b><span>${VSUB[k]||""}</span></div></a>`).join("")}</div></section>`).join("")}`}

/* ---------- search ---------- */
const IDX=[...D.flatMap((d,i)=>d.s.map((s,j)=>({l:`${s.h}`,sub:`${d.nav} · ${s.t} · ${P[s.at]?.[0]||""}`,q:`${s.h} ${P[s.at]?.join(" ")||""} ${d.nav} ${String(s.what).replace(/<[^>]+>/g," ")}`.toLowerCase(),go:`day-${dk(d.iso)}`,st:`${i}-${j}`}))),
 ...BOOK.map(b=>({l:b.h,sub:`Booking · ${fmtD(b.iso)} · ${b.st}`,q:`${b.h} ${b.note} ${(b.rows||[]).flat().join(" ")}`.toLowerCase(),go:"tickets"})),
 ...VIEWS.flatMap(g=>g[1]).map(([k,n])=>({l:n,sub:"Page",q:(n+" "+(VSUB[k]||"")).toLowerCase(),go:k}))];
function openS(){$("#modal").classList.add("on");$("#q").value="";doS();setTimeout(()=>$("#q").focus(),30)}
function closeS(){$("#modal").classList.remove("on")}
function doS(){const q=$("#q").value.toLowerCase().trim();const r=q?IDX.filter(x=>q.split(/\s+/).every(w=>x.q.includes(w))).slice(0,30):IDX.filter(x=>x.sub==="Page");$("#sres").innerHTML=r.length?r.map(x=>`<a href="#${x.go}" ${x.st?`data-stop="${x.st}"`:""}>${esc(x.l)}<small>${esc(x.sub)}</small></a>`).join(""):`<p class="small" style="padding:12px">Nothing found.</p>`}
$("#sbtn").addEventListener("click",openS);$("#q").addEventListener("input",doS);
$("#modal").addEventListener("click",e=>{if(e.target.id==="modal"||e.target.closest("a"))closeS()});
addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();openS()}else if(e.key==="Escape")closeS();else if(cur_v==="home"&&(e.key==="ArrowRight"||e.key==="ArrowLeft")&&!/input|textarea|select/i.test(document.activeElement.tagName)){const b=document.querySelector(`[data-sl="${e.key==="ArrowRight"?1:-1}"]`);b&&b.click()}});

/* ---------- global clicks ---------- */
let pendingStop=null;
document.addEventListener("click",e=>{
 const c=e.target.closest("[data-copy]");if(c){const t=c.dataset.copy;navigator.clipboard?.writeText(t).then(()=>toast("Copied: "+t)).catch(()=>toast("Couldn't copy"));return}
 const st=e.target.closest("[data-stop]");if(st){const [i,j]=st.dataset.stop.split("-").map(Number);pendingStop=[i,j];if(cur_v==="days"&&dayI===i){e.preventDefault();focusStop(j);pendingStop=null}}
 const dy=e.target.closest("button[data-day]");if(dy){location.hash="day-"+dk(D[+dy.dataset.day].iso);return}
 const om=e.target.closest(".onmap");if(om){const j=+om.dataset.j,m=dmk[j];hl(dayI,j);const box=$("#dmap");if(innerWidth<=980)box.scrollIntoView({block:"center",behavior:"smooth"});if(m&&dmap){dmap.setView(m.getLatLng(),14);setTimeout(()=>m.openPopup(),300)}}
 const jm=e.target.closest("#jmap");if(jm)$("#dmap").scrollIntoView({block:"center",behavior:"smooth"});
 const qa=e.target.closest("[data-qa]");if(qa)qai=+qa.dataset.qa;
});
document.addEventListener("change",e=>{const u=e.target.closest(".ticks");if(!u)return;const k=u.dataset.key,v=store.get(k,{});v[e.target.id]=e.target.checked;store.set(k,v)});


/* ---------- locked codes: AES-GCM, key from the passcode (PBKDF2) ---------- */
let SEC=null;const LOCK=`<button type="button" class="lockc" data-unlock>Locked · tap to unlock</button>`;const PIN=`<form class="pin" autocomplete="off"><input type="password" inputmode="numeric" pattern="[0-9]*" placeholder="Passcode" aria-label="Trip passcode" class="search"><button class="btn pri" type="submit">Unlock</button><span class="small pmsg" role="status"></span></form>`;
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
let encP=null;const enc_=()=>encP||(encP=fetch("secrets.enc.json",{cache:"no-cache"}).then(r=>r.json()));
async function unlock(pw){const e=await enc_();const c=crypto.subtle;const base=await c.importKey("raw",new TextEncoder().encode(pw),"PBKDF2",false,["deriveKey"]);const key=await c.deriveKey({name:"PBKDF2",salt:b64(e.s),iterations:e.it,hash:"SHA-256"},base,{name:"AES-GCM",length:256},false,["decrypt"]);const pt=await c.decrypt({name:"AES-GCM",iv:b64(e.i)},key,b64(e.c));return JSON.parse(new TextDecoder().decode(pt))}
function fill(){document.querySelectorAll("[data-sx]").forEach(el=>{const v=SEC&&SEC[el.dataset.sx];const f=v?"1":"0";if(el.dataset.f===f)return;el.dataset.f=f;el.innerHTML=!v?LOCK:el.dataset.mode==="copy"||!/</.test(v)?copyB(v):v});document.querySelectorAll(".lockstate").forEach(el=>{const st=SEC?"1":"0";if(el.dataset.f===st)return;el.dataset.f=st;el.innerHTML=SEC?`Codes unlocked on this phone. <button type="button" class="btn" data-relock>Lock again</button>`:`Booking codes, QR codes and the door code are locked. Enter the trip passcode from the group chat:${PIN}`});const lb=$("#lbtn");if(lb)lb.classList.toggle("open",!!SEC)}
const fo=new MutationObserver(()=>{if(fo._p)return;fo._p=1;requestAnimationFrame(()=>{fo._p=0;fill()})});fo.observe(document.body,{childList:true,subtree:true});
async function doUnlock(f){const i=f.querySelector("input"),m=f.querySelector(".pmsg"),pw=i.value.trim();if(!pw){i.focus();return}m.textContent="Checking…";try{SEC=await unlock(pw);try{localStorage.setItem("korea-pass",pw)}catch(x){}fill();toast("Unlocked")}catch(x){m.textContent=window.crypto?.subtle?"Wrong passcode. Check the group chat.":"This browser can't unlock codes. Open the link in Safari or Chrome."}}
document.addEventListener("submit",e=>{const f=e.target.closest("form.pin");if(f){e.preventDefault();doUnlock(f)}});
$("#lbtn").addEventListener("click",()=>{if(SEC)return toast("Codes are unlocked");const go=()=>{const i=document.querySelector("#v-tickets .lockstate input");if(i){i.scrollIntoView({block:"center"});i.focus()}};if(cur_v==="tickets")go();else{location.hash="#tickets";setTimeout(go,120)}});
document.addEventListener("click",e=>{const ub=e.target.closest("[data-unlock]");if(ub){e.preventDefault();const t=document.createElement("span");t.innerHTML=PIN;const f=t.firstChild;ub.replaceWith(f);f.querySelector("input").focus()}if(e.target.closest("[data-relock]")){SEC=null;try{localStorage.removeItem("korea-pass")}catch(x){}document.querySelectorAll("[data-sx]").forEach(el=>delete el.dataset.f);fill();toast("Locked")}});
{let pw=null,fromLink=false;const km=location.hash.match(/^#k=([^&]+)/);if(km){pw=decodeURIComponent(km[1]);fromLink=true;history.replaceState(null,"",location.pathname+location.search+"#home")}else{try{pw=localStorage.getItem("korea-pass")}catch(x){}}if(pw)unlock(pw).then(s=>{SEC=s;if(fromLink){try{localStorage.setItem("korea-pass",pw)}catch(x){}toast("Unlocked")}fill()}).catch(()=>{try{localStorage.removeItem("korea-pass")}catch(x){}})}

/* ---------- router ---------- */
const R={home:renderHome,days:renderDays,tickets:renderTickets,map:renderMap,around:renderAround,sun:renderSun,photos:renderPhotos,planb:renderPlanB,before:renderBefore,packing:renderPacking,know:renderKnow,diary:renderDiary,ask:renderAsk,links:renderLinks,more:renderMore};
let cur_v="",rSeq=0;
function route(force){let h=location.hash.slice(1)||"home";let v=h;const was=dayI,seq=++rSeq,ps=pendingStop;pendingStop=null;
 if(/^day-\d{8}$/.test(h)){v="days";const iso=h.slice(4,8)+"-"+h.slice(8,10)+"-"+h.slice(10);if(DI[iso]!=null)dayI=DI[iso]}
 else if(h==="days"){const k=kst(nowMs()).iso;dayI=DI[k]??(k>"2027-01-04"?D.length-1:k<"2026-12-24"?1:1)}
 if(!R[v])v="home";
 const ORD=["home","days","tickets","map"],oi=ORD.indexOf(cur_v),ni=ORD.indexOf(v),mn=$("#main");mn.dataset.dir=cur_v===v?"same":oi<0||ni<0?(v==="more"?"f":"up"):ni>oi?"f":"b";
 document.querySelectorAll(".view").forEach(x=>{const on=x.id==="v-"+v;if(on&&cur_v!==v){x.classList.remove("on");void x.offsetWidth}x.classList.toggle("on",on)});
 document.querySelectorAll("[data-v]").forEach(a=>a.classList.toggle("on",a.dataset.v===v||(v!=="home"&&v!=="days"&&v!=="tickets"&&v!=="map"&&a.dataset.v==="more"&&a.closest("#btab"))));
 $("#crumb").innerHTML=`Korea / <b>${esc(VNAME[v])}${v==="days"?` · ${esc(D[dayI].nav)}`:""}</b>`;
 document.title=`${VNAME[v]} · Korea trip 2026`;
 const from=cur_v;cur_v=v;if(v!=="days"){daysOff();delete document.documentElement.dataset.vt}
 const stop=ps&&v==="days"&&ps[0]===dayI?ps[1]:null;
 const draw=()=>{R[v]();dispatchEvent(new CustomEvent("korea:view",{detail:{view:v,from,same:from===v}}));if(stop===null&&!force)scrollTo({top:0})};
 const after=()=>{if(stop!==null)setTimeout(()=>focusStop(stop),60)};
 if(from==="days"&&v==="days"&&dayI!==was)dayMove(was,seq,draw,after);else{draw();after()}}
addEventListener("hashchange",()=>route());
route();

/* export rows for copy-as-markdown */
addEventListener("claude:export",e=>e.detail?.setRows&&e.detail.setRows(".tl",ALLS.map(x=>({Day:x.d.nav,Time:x.s.t,Stop:x.s.h,Place:P[x.s.at]?.[0]||"","Travel time":TT[x.d.iso+"|"+x.s.h]||""}))));
}
