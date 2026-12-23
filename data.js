const P={
changi:["Changi Airport Terminal 4","","Changi Airport Terminal 4"],
pus:["Gimhae International Airport","김해국제공항","Gimhae International Airport"],
bstay:["Comfort Hotel Nampo, 26 Gudeok-ro","부산 중구 구덕로 26","26 Gudeok-ro, Jung-gu, Busan"],
nampo:["Nampo Station","남포역","Nampo Station Busan"],
biff:["BIFF Square","BIFF광장","BIFF Square Busan"],
jagal:["Jagalchi Fish Market","자갈치시장","Jagalchi Market Busan"],
mipo:["Blueline Park Mipo station","해운대블루라인파크 미포정거장","Haeundae Blueline Park Mipo Station"],
cheong:["Cheongsapo","청사포","Cheongsapo Busan"],
luge:["Skyline Luge Busan (Osiria)","스카이라인루지 부산","Skyline Luge Busan"],
xsky:["BUSAN X the SKY","부산엑스더스카이","BUSAN X the SKY"],
hbeach:["Haeundae Beach","해운대해수욕장","Haeundae Beach"],
igidae:["Igidae Coastal Walk start (Dongsaengmal)","이기대 동생말","Igidae Dongsaengmal"],
oryuk:["Oryukdo Skywalk","오륙도 스카이워크","Oryukdo Skywalk"],
clubd:["Club D Oasis (LCT, Haeundae)","클럽디오아시스","Club D Oasis Busan"],
gwang:["Gwangalli Beach","광안리해수욕장","Gwangalli Beach"],
seomyeon:["Seomyeon","서면역","Seomyeon Station Busan"],
taejong:["Taejongdae Park","태종대","Taejongdae Busan"],
huin:["Huinnyeoul Culture Village","흰여울문화마을","Huinnyeoul Culture Village"],
shoot:["Busan Shooting Range (Seomyeon)","부산실탄사격장","부산실탄사격장 서면"],
songdo:["Songdo Marine Cable Car","송도해상케이블카","Songdo Marine Cable Car"],
hwang:["Hwangnyeongsan Observatory","황령산 전망대","Hwangnyeongsan Observatory Busan"],
bsn:["Busan Station","부산역","Busan Station"],
gupo:["Gupo Station","구포역","Gupo Station Busan"],
ssn:["Seoul Station","서울역","Seoul Station"],
sstay:["Jongno 1st Avenue Officetel, 67 Cheonggyecheon-ro","서울 종로구 청계천로 67","67 Cheonggyecheon-ro, Jongno-gu, Seoul"],
jonggak:["Jonggak Station","종각역","Jonggak Station"],
bosingak:["Bosingak Pavilion","보신각","Bosingak Seoul"],
gwangjang:["Gwangjang Market","광장시장","Gwangjang Market Seoul"],
cgc:["Cheonggyecheon Stream","청계천","Cheonggyecheon Plaza"],
vivaldi:["Vivaldi Park Ski World","비발디파크 스키월드","Vivaldi Park Ski World"],
eobi:["Eobi Ice Valley","어비계곡","Eobi Valley Gapyeong"],
ddpstn:["Dongdaemun History & Culture Park Stn, Exit 10","동대문역사문화공원역 10번 출구","Dongdaemun History and Culture Park Station"],
siloam:["Siloam Sauna (jjimjilbang)","실로암사우나","Siloam Sauna Seoul Station"],
gbg:["Gyeongbokgung Palace","경복궁","Gyeongbokgung Palace"],
seochon:["Seochon","서촌","Seochon Village Seoul"],
ikseon:["Ikseon-dong","익선동","Ikseon-dong Hanok Street"],
jamsilhg:["Seokchon Lake, west lake (Seoho)","석촌호수 서호","Seokchon Lake West Lake Seoul"],
lwt:["Lotte World Tower","롯데월드타워","Lotte World Tower"],
coex:["Starfield Library, COEX","별마당도서관","Starfield Library COEX"],
hongdae:["Hongdae (Hongik Univ. Station)","홍대입구역","Hongik University Station"],
gupabal:["Gupabal Station","구파발역","Gupabal Station"],
baegun:["Baegundae peak, Bukhansan","백운대","Baegundae Peak Bukhansan"],
bukhan:["Bukhansanseong trailhead","북한산성탐방지원센터","Bukhansanseong Trail Information Center"],
seongsu:["Seongsu","성수역","Seongsu Station"],
ttuk:["Ttukseom Hangang Park sled hill","뚝섬한강공원 눈썰매장","Ttukseom Hangang Park"],
ddp:["Dongdaemun Design Plaza (DDP)","동대문디자인플라자","Dongdaemun Design Plaza"],
namsancc:["Namsan Cable Car (lower station)","남산케이블카","Namsan Cable Car"],
nseoul:["N Seoul Tower","N서울타워","N Seoul Tower"],
myeongdong:["Myeongdong street food","명동거리","Myeongdong Shopping Street"],
euljiro:["Euljiro (Hipjiro) alleys","을지로","Euljiro 3-ga Station"],
lotteworld:["Lotte World","롯데월드","Lotte World Adventure"]
};

/* lat, lon of each place */
const C={luge:[35.1965,129.2120],pus:[35.1795,128.9382],bstay:[35.0985,129.0330],nampo:[35.0977,129.0347],biff:[35.0988,129.0283],jagal:[35.0966,129.0306],mipo:[35.1587,129.1716],cheong:[35.1606,129.1920],xsky:[35.1608,129.1690],clubd:[35.1612,129.1683],hbeach:[35.1587,129.1604],igidae:[35.1347,129.1194],oryuk:[35.1004,129.1243],gwang:[35.1532,129.1186],seomyeon:[35.1578,129.0600],taejong:[35.0530,129.0870],huin:[35.0782,129.0450],shoot:[35.1565,129.0595],songdo:[35.0763,129.0236],hwang:[35.1570,129.0820],bsn:[35.1151,129.0422],gupo:[35.2096,128.9970],ssn:[37.5547,126.9707],sstay:[37.5687,126.9858],jonggak:[37.5702,126.9831],bosingak:[37.5698,126.9836],gwangjang:[37.5700,126.9996],cgc:[37.5694,126.9780],vivaldi:[37.6460,127.6820],eobi:[37.6236,127.5089],ddpstn:[37.5651,127.0079],siloam:[37.5544,126.9695],gbg:[37.5796,126.9770],seochon:[37.5800,126.9700],ikseon:[37.5743,126.9897],jamsilhg:[37.5080,127.0985],lwt:[37.5126,127.1025],coex:[37.5100,127.0600],hongdae:[37.5572,126.9245],gupabal:[37.6366,126.9187],bukhan:[37.6593,126.9483],baegun:[37.6587,126.9778],seongsu:[37.5446,127.0557],ttuk:[37.5294,127.0699],ddp:[37.5665,127.0092],namsancc:[37.5576,126.9845],nseoul:[37.5512,126.9882],myeongdong:[37.5636,126.9850],euljiro:[37.5663,126.9920],lotteworld:[37.5111,127.0980]};
/* Wikimedia Commons photo for a place */
const PH={hbeach:"Haeundae_Beach_May_2024.jpg",baegun:"Bukhansan_(북한산).jpg",pus:"Gimhae_International_Airport.jpg",nampo:"Nampo-Dong_Christmas_Lights_in_Busan.jpg",biff:"BIFF_Square_at_night.jpg",jagal:"Jagalchi_Fish_Market_at_Morning.jpg",mipo:"Sky_Capsule_train_at_Haeundae_Blueline_Park,_Busan.jpg",xsky:"Haeundae_Beach_May_2024.jpg",gwang:"Gwangan_Bridge1.jpg",seomyeon:"Seomyeon,_Busan.jpg",taejong:"Korea-Busan-Taejongdae-03.jpg",huin:"Huinnyeoul_Culture_Village.jpg",songdo:"Busan_-_Songdo_beach.jpg",bsn:"KTX-Sancheon.jpg",ssn:"Seoul-station-20181122-072342.jpg",sstay:"Cheonggyecheon_stream_at_sunrise_with_trees_in_Seoul.jpg",gwangjang:"Gwangjang_Market,_Seoul_01.jpg",gbg:"Korea_Spring_of_Insadong_23_(13326968084).jpg",ikseon:"Ikseon-dong_익선동_October_1_2020_3.jpg",lwt:"Lotte_World_Tower_Fireworks_01.jpg",coex:"Starfield_Library.jpg",hongdae:"Hongdae_Party_District_at_Night,_Seoul.jpg",bukhan:"Bukhansan_(북한산).jpg",seongsu:"Seoul,_Seongdong_District,_Seongsu_(Yeonmujang-gil).jpg",ttuk:"Ttukseom_Hangang_Park_20260416_2.jpg",ddp:"Dongdaemun_Design_Plaza_at_night,_Seoul,_Korea.jpg",x_:""};
const IMG={};["biff", "bsn", "bukhan", "coex", "ddp", "gbg", "gwang", "gwangjang", "hongdae", "huin", "ikseon", "jagal", "lwt", "mipo", "nampo", "pus", "seomyeon", "seongsu", "songdo", "ssn", "sstay", "taejong", "xsky"].forEach(k=>IMG[k]=`photos/${k}.jpg`);IMG.hbeach=IMG.xsky;delete IMG.xsky;const usedImg={};
const REFS=[
["Jy","Out 25 Dec · back 4 Jan","<span data-sx='PNR_JY'></span>","<span data-sx='ET_JY'></span>"],
["Royston","Out 25 Dec · back 4 Jan","<span data-sx='PNR_RO'></span>","<span data-sx='ET_RO'></span>"],
["Zander","Out 25 Dec · back 29 Dec","<span data-sx='PNR_ZA'></span>","<span data-sx='ET_ZA'></span>"],
["Jia Rui","Out 25 Dec · back 29 Dec","<span data-sx='PNR_JR'></span>","<span data-sx='ET_JR'></span>"]];
const ALL="All 4",TWO="Jy + Royston",ZJ="Zander + Jia Rui";

/* days: iso, label, city (bs/se), who, title, intro, stops */
/* stop: t, end, h, what, at (place key), from (place key for directions), how, tag */
const D=[
{iso:"2026-12-24",nav:"Thu 24",c:"bs",who:ALL,h:"Fly out tonight",p:"The flight leaves just after midnight, so it is technically Fri 25. Eat dinner first and take it easy.",s:[
{fix:"Be at Changi T4 by 10:30pm. Flight 7C2642 leaves at 00:25 and check-in closes about 1 hour before.",t:"22:30",h:"Meet at Changi Terminal 4",what:"Jeju Air flies from T4, the newest terminal. Check in and drop bags (15 kg each). <br><b>Booking refs (PNR):</b> Jy <span data-sx='PNR_JY'></span>, Royston <span data-sx='PNR_RO'></span>, Zander <span data-sx='PNR_ZA'></span>, Jia Rui <span data-sx='PNR_JR'></span>. Show your passport at the counter.",at:"changi"},
{t:"00:25",h:"Flight 7C2642 to Busan",what:"About 6.5 hours overnight on Jeju Air, a budget airline: food and water are paid on board, so bring snacks. Try to sleep. The crew hands out paper Korea arrival cards: fill yours in on the plane with your own pen (the online version is down).",tag:"Booked"}]},

{iso:"2026-12-25",nav:"Fri 25",c:"bs",who:ALL,h:"Land in Busan, night yacht",p:"Christmas Day. An easy day after the red-eye, then a yacht on the water at night. Busan is Korea's second city, a seaside port with beaches, cliffs and seafood. Around 0 to 9°C and windy by the water.",s:[
{t:"08:05",h:"Land at Gimhae Airport",what:"Busan's airport, west of the city. Immigration, bags, then buy a T-money card at a convenience store (it pays for the subway and buses).",at:"pus",tag:"Booked"},
{t:"09:30",end:"10:30",h:"Get to our Busan stay",what:"Comfort Hotel Nampo, room <span data-sx='ROOM_B'></span>. Check-in is 3pm, but we can leave bags at the room door before then. <br><b>Airbnb code:</b> <span data-sx='AIRBNB'></span>. Address to show the taxi: 부산 중구 구덕로 26. Door code comes from the host in the Airbnb app the day before.",at:"bstay",from:"pus",how:"<b>Taxi:</b> 35 to 45 min, easiest with 4 people and bags. <b>Train, about 1 hour:</b> Busan-Gimhae Light Rail to Sasang, Line 2 (green) to Seomyeon, Line 1 (orange) to Nampo. Exit 1 is nearest; Exit 5 has a lift for suitcases."},
{t:"10:30",end:"15:00",h:"Brunch and wander Nampo",what:"Nampo is Busan's old downtown, right outside our door: covered shopping streets, street food and cafés. Nap at a café if needed.",at:"nampo"},
{t:"15:00",h:"Check in, shower, rest",what:"Door code: <span data-sx='DOOR'></span>. Touch the lock: two numbers and * appear. Press those two numbers, then the 6-digit code, then *. Put the key card in the slot by the door to turn the power on. Wi-Fi is free, no password.",at:"bstay"},
{t:"18:30",end:"20:15",h:"BIFF Square and Gwangbok-ro lights",what:"BIFF Square is a street-food strip named after the Busan film festival: snack your way through dinner and try ssiat hotteok, a sweet pancake stuffed with seeds. Gwangbok-ro next to it usually has big Christmas lights.",at:"biff",from:"bstay",how:"5 to 10 min walk."},
{fix:"Leave BIFF Square by 8:15pm to make the 9:05pm yacht meeting. Gwangbok-ro is closed to cars 3pm to 10pm today, so catch the taxi on the main road by Jagalchi Station.",t:"20:15",h:"Head to Gwangalli",what:"Gwangalli is the beach facing Gwangan Bridge, a long suspension bridge that lights up at night. Aim to reach the meeting point by 9:05pm.",at:"gwang",from:"biff",how:"<b>Taxi:</b> 25 to 30 min from the main road by Jagalchi Station (Christmas traffic, leave on time). <b>Subway:</b> Line 1 to Seomyeon, Line 2 to Gwangan, then a 10 min walk, about 45 min, so only if you leave by 8:15."},
{fix:"BOOKED. Be at the YachtHolic check-in counter by 9:05pm. Check-in closes 21:25 and the yacht leaves without latecomers.",t:"21:30",end:"22:30",h:"Night yacht",what:"YachtHolic: a 50-minute night cruise past the lit-up bridge, with a fireworks show. <b>Boarding declaration form: done.</b><br>Go to the <b>YachtHolic check-in counter at Gwangalli Ocean Leports Center</b> (부산 수영구 광안해변로54번길 222). Arrive by 9:05pm (25 min before). Check-in closes 21:25, and the yacht leaves without anyone who turns up later. Show staff this QR (don't scan it yourself):<br><span data-sx='QR_YACHT'></span><br>Check-in no. <span data-sx='YACHT_NO'></span> · Trip.com booking <span data-sx='YACHT_TC'></span>, 4 adults, under Jy's name. No refund on the day or for arriving late.",at:"gwang",tag:"Booked"},
{t:"22:45",h:"Home to Nampo",what:"Back around 11:15pm. Long first day, so sleep in tomorrow.",at:"bstay",from:"gwang",how:"Taxi 25 to 30 min."}]},

{iso:"2026-12-26",nav:"Sat 26",c:"bs",who:ALL,h:"Luge, Haeundae coast and drone show",p:"The busiest Busan day, on the east side of the city. It runs one way, from the far north-east back toward the city: the luge at Osiria, clams in Cheongsapo, Haeundae Beach, then Gwangalli for dinner and the drone show, and a night out in Seomyeon on the way home. Leave around 10:30 after the late yacht night.",s:[
{t:"10:30",h:"Taxi to Skyline Luge, Osiria",what:"Start at the far end and work back toward the city all day, so there's no doubling back.",at:"luge",from:"bstay",how:"<b>Taxi:</b> about 50 min, easiest for 4. <b>Train:</b> Line 1 to Seomyeon, Line 2 to Centum City, then the Donghae Line to Osiria Station and a 10 min walk, about 1 h 20 min."},
{fix:"Walk-in: buy luge tickets at the counter. Last tickets 5:15pm, and weekend queues can be long, so get there early.",t:"11:30",end:"13:30",h:"Skyline Luge (+ optional zipline)",what:"A luge is a gravity-powered go-kart sled: you ride a chairlift up and steer it down a long winding track with banked corners, braking as much or as little as you like. Do 2 or 3 rides. The zipline is on the same site if you want one more thing (11am to 6pm, 25 to 120 kg; anyone 18 or under needs someone 19+ with them to sign a consent form). Luge open 10am to 6pm. Online tickets are valid for 90 days, not tied to a date.",at:"luge",tag:"Walk-in"},
{t:"14:00",end:"15:15",h:"Grilled clam lunch in Cheongsapo",what:"Cheongsapo is a little fishing village on the coast before Haeundae, with a red-and-white lighthouse pair. Grilled clams (jogae-gui) are the local thing, or a sea-view café.",at:"cheong",from:"luge",how:"Taxi about 20 min."},
{t:"15:30",end:"17:15",h:"Haeundae Beach and cafés",what:"Busan's most famous beach. Walk the sand, warm up in a café, and wander Gunam-ro, the food street leading off the beach.",at:"hbeach",from:"cheong",how:"Taxi about 10 min."},
{t:"17:30",end:"18:45",h:"Dinner at Gwangalli",what:"Gwangalli is the beach facing Gwangan Bridge, a long suspension bridge that lights up at night. Lots of restaurants and bars on the front.",at:"gwang",from:"hbeach",how:"Taxi about 15 min, or Line 2 to Gwangan Station (about 20 min) and walk 10 min."},
{t:"19:00",h:"Drone show from the beach",what:"The free Gwangalli M Drone Light Show runs on Saturday nights, with hundreds of drones drawing pictures over the sea (about 12 min). Watch from the sand, no ticket needed. On 26 Dec Busan lists shows at 7pm and 9pm (Santa &amp; Friends). It can be cancelled for wind or rain, so check on the day.",at:"gwang"},
{t:"21:00",end:"23:30",h:"Night out in Seomyeon",what:"Seomyeon is Busan's main nightlife area: neon side streets, pocha tent bars, arcades, coin karaoke and late-night food like tteokbokki and fried chicken.",at:"seomyeon",from:"gwang",how:"Taxi about 20 min."},
{t:"23:30",h:"Home to Nampo",what:"",at:"bstay",from:"seomyeon",how:"Taxi 15 to 20 min. The subway stops around midnight."}]},

{iso:"2026-12-27",nav:"Sun 27",c:"bs",who:ALL,h:"Yeongdo cliffs, sea sunset, night cable car",p:"Late start. The host cleans the room at 11am, so be out by then. Yeongdo is the island just across the bridge from Nampo.",s:[
{fix:"Be out of the room by 11am: the host comes to clean.",t:"11:00",h:"Out the door (room clean at 11)",what:"Grab brunch in Nampo on the way.",at:"bstay"},
{t:"11:45",end:"14:30",h:"Taejongdae Park",what:"Sea cliffs and a lighthouse at the tip of Yeongdo. The Danubi road train is suspended for safety checks; a free loop bus runs instead (Wed to Sun, 9:30am to 5:30pm, free tickets at the ticket office, first come first served). Otherwise it's a 3.8 km loop on foot.",at:"taejong",from:"bstay",how:"Taxi 15 to 20 min, or bus 8 or 66 from Nampo, about 30 min."},
{t:"15:15",end:"17:45",h:"Huinnyeoul Culture Village + sunset",what:"White cliffside houses and tiny cafés above the sea, often compared to Santorini. Its coastal path faces west over the sea and the anchored ships, one of Busan's best sunset spots. Grab a window seat in a café or stand on the path for sunset around 5:20pm.",at:"huin",from:"taejong",how:"Taxi about 10 min."},
{fix:"BOOKED. Leave Huinnyeoul by 5:45pm. Last entry is 7:30pm, and it can close early in bad weather, so aim to be there by 6pm.",t:"18:00",end:"19:15",h:"Songdo Marine Cable Car at night",what:"A cable car over the sea to a small island park, with Busan's coast lit up below. We're on the glass-floor Crystal Cabin, round trip. The Songdo Cloud Trail, a curvy walkway over the waves, is by the bottom station. Last entry 7:30pm. Show this voucher at the ticket counter to get the 4 tickets (one code covers all 4):<br><span data-sx='QR_SONGDO'></span>",at:"songdo",from:"huin",how:"Taxi about 10 to 15 min round the harbour.",tag:"Booked"},
{t:"19:30",h:"Dinner at Jagalchi Fish Market",what:"Korea's biggest seafood market, by the harbour. Pick seafood downstairs and they cook it for you upstairs. Agree the price before they cook.",at:"jagal",from:"songdo",how:"Taxi about 10 min. From the market it's a 5 min walk home."},
{t:"21:00",h:"Walk home to Nampo",what:"Straight home from the market. Early-ish night.",at:"bstay",from:"jagal",how:"About 5 min on foot."}]},

{iso:"2026-12-28",nav:"Mon 28",c:"bs",who:ALL,h:"Sunset, spa night and lights",p:"Zander and Jia Rui's last full day, built around nature and views. A slow day that moves one way: a slow morning, the shooting range in Seomyeon, sunset in the middle of the city, then a warm spa and lights by the beach in the east.",s:[
{t:"11:30",h:"Slow morning, brunch in Nampo",what:"Late start. Start packing: tomorrow is check-out.",at:"nampo"},
{t:"14:00",end:"15:00",h:"Busan Shooting Range",what:"A live-fire indoor range in a basement in Seomyeon: fire real pistols (famous movie guns too) at paper targets, with an instructor beside you the whole time. Staff speak English. Walk-in, open 10am to 9pm daily. Bring your passport.",at:"shoot",from:"bstay",how:"<b>Subway:</b> Line 1 (orange) from Nampo to Seomyeon, about 20 min. <b>Taxi:</b> 15 to 20 min.",tag:"Walk-in"},
{t:"15:00",end:"16:15",h:"Wander Seomyeon",what:"Seomyeon is Busan's busy downtown: shops, underground malls and cafés. Grab a coffee before the sunset.",at:"seomyeon",from:"shoot",how:"Right there."},
{t:"16:30",end:"17:45",h:"Hwangnyeongsan sunset",what:"A mountain in the middle of Busan. A taxi drives almost to the top, where a lookout shows the whole city. Sunset is around 5:20pm.",at:"hwang",from:"seomyeon",how:"Taxi about 15 min from Seomyeon. Some drivers refuse to go up, so ask the driver to wait for the ride down, or book it with Kakao T."},
{t:"18:30",end:"21:00",h:"Club D Oasis spa",what:"A big Korean spa inside the LCT tower at the end of Haeundae Beach, with warm baths and a jjimjilbang (heated rest rooms). The water park part closes at 6pm, so by 6:30 it's the spa only, On 28 Dec: ticket desk to 8pm, outdoor hot spring to 9pm, jjimjilbang to 9:30pm, sauna to 10pm. Walk-in: pay at the ticket desk (open to 8pm). <b>Bring swimwear:</b> it's required for the outdoor hot spring.",at:"clubd",from:"hwang",how:"Taxi about 25 min down the hill and east.",tag:"Walk-in"},
{t:"21:00",end:"22:30",h:"Farewell dinner + Haeundae Light Festival",what:"Eat on Gunam-ro, the street leading to the beach, then walk the free light installations along the sand (6 to 11pm, until 10 Jan).",at:"hbeach",from:"clubd",how:"5 to 10 min walk."},
{t:"22:30",h:"Home to Nampo",what:"",at:"bstay",from:"hbeach",how:"Taxi 35 to 45 min."}]},

{iso:"2026-12-29",nav:"Tue 29",c:"bs",who:"Split day",h:"Two fly home, two go to Seoul",p:"A lazy last morning together, then the group splits.",s:[
{fix:"Check out by 11am.",t:"10:30",h:"Sleep in, pack, check out by 11",what:"Check-out is 11am. Leave the bags at the room door.",at:"bstay",who:ALL},
{t:"11:00",h:"Last Nampo brunch together",what:"A lazy goodbye brunch. Pick the bags up from the room door before 2pm.",at:"nampo",from:"bstay",how:"Right outside the door.",who:ALL},
{fix:"Leave Nampo by 2pm. Jeju Air check-in closes at 4:45pm.",t:"14:00",h:"Zander and Jia Rui: leave for Gimhae",what:"Leave Nampo by 2pm to reach the airport around 3pm. Jeju Air's check-in counter closes at 16:45, 1 hour before the flight, so don't cut it close.",at:"pus",from:"bstay",how:"Taxi 35 to 45 min, or about 1 h by subway and light rail.",who:ZJ},
{fix:"BOOKED. The train leaves at 14:47 sharp. Be on the platform by 14:35.",t:"14:47",end:"17:28",h:"Jy and Royston: KTX 046 to Seoul",what:"KTX is Korea's bullet train, the one from \"Train to Busan\". KTX 046 leaves Busan Station at 14:47 and reaches Seoul Station at 17:28 (about 2 h 40 min, direct). Coach 16, seats 11C and 11D. Be on the platform 10 min early: big bags go in the racks at the end of the carriage. <br><b>Trip.com booking <span data-sx='KTX_TC'></span>.</b> No paper ticket: board directly and show this QR if staff ask.<br><span data-sx='QR_KTX046'></span><br><span class=\"small\">Jy and Royston's screenshots show the exact same QR code, so it may be one code for the whole booking. Keep the Trip.com app as a backup, logged in on both phones if you can.</span>",at:"bsn",from:"bstay",how:"Line 1 from Nampo, 2 stops (about 5 min), or a 10 min taxi. All 4 leave Nampo together around 2pm with the bags.",who:TWO,tag:"Booked"},
{t:"17:45",h:"Flight 7C2641 to Singapore",what:"Lands at Changi T4 at 23:25. Fill in the SG Arrival Card before flying. <br><b>Booking refs:</b> Zander <span data-sx='PNR_ZA'></span>, Jia Rui <span data-sx='PNR_JR'></span>.",at:"pus",who:ZJ,tag:"Booked"},
{t:"18:00",end:"18:30",h:"Check in to our Seoul stay",what:"Jongno 1st Avenue Officetel, <span data-sx='ROOM_S'></span>. Check-in is 3pm to 10pm, so there's plenty of buffer if the train is late. <br><b>LiveAnywhere booking:</b> <span data-sx='LIVE'></span>. Address for the taxi: 서울 종로구 청계천로 67. Host: <span data-sx='SHOST'></span>.",at:"sstay",from:"ssn",how:"Line 1 from Seoul Station to Jonggak, 2 stops (about 5 min). Taxi about 10 min.",who:TWO},
{t:"19:00",h:"Dinner at Gwangjang Market",what:"Seoul's famous old food market: bindaetteok (crispy mung-bean pancakes), mayak gimbap and noodles at long shared counters. Walk back along Cheonggyecheon, a lit-up stream that runs right past our building. Early night: ski pickup tomorrow.",at:"gwangjang",from:"sstay",how:"20 min walk along the stream, or Line 1 two stops to Jongno 5-ga.",who:TWO}]},

{iso:"2026-12-30",nav:"Wed 30",c:"se",who:TWO,h:"First ski day at Vivaldi Park",p:"<b>Vivaldi has reopened:</b> on 23 Dec its beginner and intermediate runs were open, 9am to 5:30pm. The ski tour is booked. If the slopes shut again, the backup is a ski day tour to Elysian Gangchon. Seoul is the capital: mountains inside the city, futuristic buildings, late-night food. Around -6 to 2°C. Today is an early, big day on a guided tour: bus, skis, lift pass, ski clothes, a beginner lesson and an English-speaking guide are all included. We've never skied, so it's beginner slopes all day.",s:[
{t:"06:40",h:"Leave the stay",what:"Eat something first. Wear Heattech under normal clothes; the tour lends ski jackets and pants. Bring gloves, a beanie, sunglasses, sunscreen and some cash for a helmet or goggles rental and lunch. Easiest is a taxi (about 10 min): show the driver 동대문역사문화공원역 10번 출구 (Dongdaemun History & Culture Park Stn, Exit 10).",at:"sstay"},
{fix:"The tour bus leaves at 07:10 sharp. Set two alarms.",t:"07:10",h:"Meet the guide: Dongdaemun History & Culture Park Stn, Exit 10",what:"Vivaldi Park day tour, <b>booked</b>: Trip.com booking <span data-sx='SKI_TC'></span>, 2 adults, G-B: SKI Full Package ENG. Show the booking at the meeting point. Be there on time: the bus doesn't wait.",at:"ddpstn",from:"sstay",tag:"Booked"},
{t:"On the way",h:"Eobi Ice Valley (40 min stop)",what:"A mountain valley where waterfalls freeze into walls of blue ice. Good for photos. The ice may still be forming in late December.",at:"eobi"},
{t:"11:40",end:"16:30",h:"Skiing at Vivaldi Park",what:"One of Korea's biggest ski resorts, about 2 hours east of Seoul. It starts with a 1-hour beginner lesson: how to put skis on, stop (the \"pizza\" wedge) and turn. Then ski the beginner slopes on your own. Lunch at the resort is on us, not included. Take breaks: first days are tiring.",at:"vivaldi"},
{t:"18:50",h:"Back at Dongdaemun",what:"The bus drops us at the same exit. Dongdaemun has late-night food and the lit-up DDP building right there.",at:"ddpstn",from:"vivaldi",how:"About 2 h on the tour bus."},
{t:"19:15",end:"20:30",h:"Home to shower and change",what:"Drop the ski stuff, hot shower, warm clothes.",at:"sstay",from:"ddpstn",how:"Taxi about 10 min, or Line 2 to Euljiro 1-ga (2 stops) and a short walk."},
{t:"20:45",h:"Hongdae street night",what:"Hongdae stays busy until late. Seoul's student area: Korean fried chicken for dinner, street buskers and dance crews, claw-machine arcades, photo booths (Life4Cuts) and a coin noraebang (small karaoke booths you pay per song). Thu 31 is a long night too, so pace yourselves.",at:"hongdae",from:"sstay",how:"Line 2 from Euljiro 1-ga to Hongik Univ., about 25 min. The subway stops around midnight, then it's a 20 min taxi home."}]},

{iso:"2026-12-31",nav:"Thu 31",c:"se",who:TWO,h:"Hanbok, Hipjiro, New Year fireworks",p:"Late start after skiing, and a long night ahead.",s:[
{t:"10:30",h:"Head to Gyeongbokgung",what:"Rental shops line the streets near the palace.",at:"gbg",from:"sstay",how:"Taxi about 10 min, or Line 3 from Jongno 3-ga to Gyeongbokgung Station (about 15 min with the walk)."},
{t:"11:00",end:"13:00",h:"Optional: hanbok around Gyeongbokgung",what:"No booking: walk past the rental shops by the palace and rent one if you find a look you like. Hanbok is traditional Korean dress, rented for 2 to 4 hours. Wearing one gets you into Gyeongbokgung, the main royal palace, for free. Pick padded hanbok or a fur shawl and wear Heattech underneath.",at:"gbg",tag:"Walk-in"},
{t:"13:00",end:"14:30",h:"Coffee in Seochon, still in hanbok",what:"Seochon is a quiet old neighbourhood of cafés right beside the palace, good for more photos before returning the hanbok.",at:"seochon"},
{t:"15:00",end:"18:00",h:"Return the hanbok, back to the stay to rest",what:"Nap. It's a late night.",at:"sstay"},
{t:"18:30",end:"21:00",h:"Dinner in Euljiro (\"Hipjiro\")",what:"Old printing-shop alleys a 10 min walk from our stay, now full of hidden bars, retro cafés and the famous Nogari Alley, where people sit on plastic stools outside eating dried fish and chicken. Fun, cheap and lively on NYE.",at:"euljiro",from:"sstay",how:"10 min walk, or 1 stop on Line 2."},
{fix:"Leave by 9:30pm. Be at Seokchon Lake by 10:30 to 11pm before the crowds close in. Fireworks at 23:54.",t:"21:30",h:"Leave for Jamsil",what:"Dress very warm. The famous Bosingak bell-ringing is right next to our stay, but it's a huge crush at midnight, so we only drop by afterwards.",at:"jamsilhg",from:"sstay",how:"Line 2 from Euljiro 1-ga or Euljiro 3-ga to Jamsil, about 35 min. Exit 2 or 3, then about a 5 min walk to the west lake (Seoho), past Lotte World. The map pin is the west lake, not the tower. Jamsil Station gets packed, so give yourselves time. Going home: last year the subway ran until about 2am, Jonggak Station was skipped from 11pm to 1am, and roads by our stay were closed overnight. Get off at Jongno 3-ga or City Hall if Jonggak is skipped."},
{t:"23:54",h:"Lotte World Tower fireworks",what:"Seoul's tallest tower (555 m) puts on about 16 minutes of fireworks and lights from the tower itself. We watch from Seokchon Lake, right at the foot of the tower, so it's all directly overhead with the fireworks reflected in the water. Find a spot on the lakeside path by 10:30 to 11pm. Go to the <b>west lake (Seoho)</b>, the one with the Lotte World castle: part of the east lake is closed, and the tower complex itself shuts at 10pm.",at:"jamsilhg"},
{t:"00:30",h:"Head back toward the stay",what:"Seoul usually runs the subway later than normal on New Year's Eve, but check the last Line 2 train from Jamsil Station on the day (Naver Map or the station boards) so you don't get stuck.",at:"jonggak",from:"jamsilhg",how:"Line 2 to Euljiro 1-ga, about 35 min, then a 5 min walk. Taxis are very hard to get right after midnight."},
{t:"01:15",h:"Optional: drop by Bosingak",what:"Bosingak is the old bell pavilion where Seoul rings in the New Year on TV. By 1am the bell ringing is over, but the streets around it are usually still busy with people celebrating. It's a 5 min walk from our stay, so just look and head home whenever.",at:"bosingak",from:"jonggak",how:"Right outside Jonggak Station, a few minutes' walk."},
{t:"01:45",h:"Home",what:"",at:"sstay",from:"bosingak",how:"5 min walk."}]},

{iso:"2027-01-01",nav:"Fri 1",c:"se",who:TWO,h:"Gangnam, gear shopping, early night",p:"Nothing before noon. The free Seoul Hiking Tourism Center (gear rental) is closed today, 1 Jan, so we shop for tomorrow's hike instead. Some small restaurants close on New Year's Day; malls stay open.",s:[
{t:"13:00",end:"15:00",h:"COEX and Starfield Library",what:"COEX is a giant underground mall in Gangnam. In the middle is Starfield Library, a two-storey wall of bookshelves (free, very photogenic). Outside, the big curved screen shows the famous 3D \"wave\".",at:"coex",from:"sstay",how:"Line 2 from Euljiro 1-ga to Samseong, about 35 min."},
{t:"15:00",end:"17:30",h:"Hike gear shopping, same building",what:"Get kitted out for tomorrow's Bukhansan hike without leaving COEX. <b>Heads up:</b> Hyundai Department Store (Trade Center), the one with the hiking brands, is listed as closed on 1 Jan, but the COEX mall itself should be open. So <b>buy the crampons by Thu 31 Dec</b> at any outdoor shop (The North Face, K2, Black Yak, Nepa). <b>In the mall today:</b> Uniqlo for cheap Heattech, Nike and sports shops. <b>Still to get:</b> hot packs (핫팩); Daiso or Olive Young often have them. New Year's Day is a holiday, so check opening hours that morning on Naver Map; big malls usually stay open.",at:"coex",tag:"Shopping"},
{t:"18:30",h:"Easy dinner, early night",what:"Hike tomorrow at 7:45am, so no clubbing tonight. Eat somewhere near the stay (Ikseon-dong or the Jongno pocha tent bars) and sleep early.",at:"ikseon",from:"coex",how:"Line 2 back to Euljiro 1-ga, about 35 min, then a short walk."}]},

{iso:"2027-01-02",nav:"Sat 2",c:"se",who:TWO,h:"Bukhansan hike, then Hongdae night",p:"Early start, big day, then a big night out. Baegundae (836 m) is the top of Bukhansan, a national park inside Seoul, with a view over the whole city. Entry is free. Medium to hard: an easy valley path, then steep stone steps, then a short steep granite climb holding steel cables. No climbing experience needed. About 4 km each way, 4.5 to 5.5 hours in total with breaks.",s:[
{t:"Day before",h:"Buy crampons and snacks",what:"Bought by Thu 31 Dec (the hiking department store at COEX is closed on 1 Jan): clip-on crampons (아이젠, aijen) from a hiking shop. The top rocks are often icy in January and crampons are a must. Also get gloves with grip for the cables, and hot packs.",at:"sstay"},
{t:"07:45",h:"Leave for the trailhead",what:"Eat breakfast first. Buy gimbap and water near Gupabal Station: there's nothing to buy on the upper trail. Bring about 1.5 L of water each.",at:"bukhan",from:"sstay",how:"Line 3 from Jongno 3-ga to Gupabal (about 25 min), Exit 1, then bus 704 to Bukhansanseong (about 15 min)."},
{t:"08:30",h:"Start at Bukhansanseong Visitor Center",what:"Toilets here, the last proper ones. Put on layers you can take off: you'll warm up fast climbing, but the summit is windy and can feel like -10°C.",at:"bukhan"},
{t:"08:30",end:"11:30",h:"Climb to Baegundae peak",what:"About 2.5 to 3 hours up. The first hour is a gentle valley path. Then steady steep steps to Baegunbongammun, a stone gate in the old fortress wall. The last 20 to 30 min is steep bare granite with steel cables and handrails. Put crampons on here. Saturdays are busy, so expect queues on the cables. In winter the trail is open for entry 4am to 4pm.",at:"baegun",from:"bukhan",how:"Follow signs for 백운대 (Baegundae) the whole way. Download the route offline in Naver Map first."},
{t:"11:30",h:"Summit, photos, quick snack",what:"Keep it short, it's cold up top. Drinking alcohol is banned on national park peaks and shelters, so skip the makgeolli up there.",at:"baegun"},
{t:"12:00",end:"14:00",h:"Head back down the same way",what:"About 2 hours. Going down the icy rock is the trickiest part, so go slowly and keep crampons on until the steps. Turn-back rule: if you're not at the top by 12:30, turn around anyway. Sunset is about 5:25pm and you want to be off the mountain well before. No torch needed on this schedule, but have your phone torch and a charged power bank just in case.",at:"bukhan"},
{t:"15:30",end:"19:30",h:"Home: shower, nap, eat something",what:"Legs will be done. Hot shower, a proper nap and a snack, because tonight is the big one.",at:"sstay"},
{t:"20:00",h:"Night out: Hongdae clubs on a Saturday",what:"Saturday is Hongdae's biggest club night. Dinner first (samgyeopsal, Korean pork BBQ, is a good post-hike refuel), then the busking street, arcades and a pocha (tent bar) for a drink. Clubs fill up from about 11pm and go until morning. Bring your passport: it's checked at the door. Sun 3 starts late, at noon.",at:"hongdae",from:"sstay",how:"Line 2 from Euljiro 1-ga to Hongik Univ., about 25 min. Taxi home about 20 min; the subway stops around midnight."}]},

{iso:"2027-01-03",nav:"Sun 3",c:"se",who:TWO,h:"Seongsu, snow sledding, Namsan at night",p:"Last full day, and a fun one. It moves one way, east to west, ending a short taxi from home. Leave space in the bags: 15 kg checked each.",s:[
{t:"12:00",end:"14:30",h:"Seongsu",what:"Late start after last night. Seoul's trendy area of old factories turned into cafés, pop-up stores and fashion shops (Musinsa and more). Brunch here.",at:"seongsu",from:"sstay",how:"Line 2 from Euljiro 1-ga to Seongsu, about 20 min."},
{t:"15:00",end:"17:00",h:"Sledding at Ttukseom Hangang Park",what:"A winter snow sled hill by the Han River. Silly fun, and there are tube slides too. Opening was pushed back to 31 Dec by warm weather and could move again, so check before going. Open 9am to 5pm, slopes shut 12 to 1pm, tickets on site only.",at:"ttuk",from:"seongsu",how:"Taxi about 10 min, or Line 7 to Jayang Station (자양역, the old name was Ttukseom Resort), Exit 2, then about a 5 min walk. Address: 서울 광진구 자양동 112."},
{t:"17:45",end:"18:15",h:"Ride the Namsan Cable Car up",what:"A 3 minute cable car up Namsan, the mountain in the middle of Seoul, just as the city lights come on. Queues can be 30 to 60 min, so go straight there. Runs 10am to 11pm (last round-trip ticket 10:30pm); wind can stop it.",at:"namsancc",from:"ttuk",how:"Taxi about 25 min to the lower station. By subway: Line 2 and Line 4 to Myeongdong, about 35 min. From Myeongdong Stn Exit 4, the free Oreumi glass elevator goes up to the station."},
{t:"18:15",end:"19:45",h:"N Seoul Tower night view",what:"The tower on top of Namsan. The free terrace at the base already has a 360° view of Seoul at night, and it's where couples hang love locks. Paying for the observatory up top is optional.",at:"nseoul",from:"namsancc",how:"Cable car top station, then a 5 min walk up."},
{t:"20:00",end:"21:30",h:"Dinner: Myeongdong street food",what:"Ride the cable car down and walk into Myeongdong, Seoul's busiest shopping street. At night it fills with food stalls: tornado potatoes, grilled cheese lobster, hotteok, strawberry skewers. Snack your way through dinner.",at:"myeongdong",from:"nseoul",how:"Cable car down, then a 10 min walk downhill."},
{t:"21:30",h:"Home, pack, sleep",what:"Early train tomorrow.",at:"sstay",from:"myeongdong",how:"Taxi about 10 min, or a 20 min walk."}]},

{iso:"2027-01-04",nav:"Mon 4",c:"se",who:TWO,h:"KTX to Busan and fly home",p:"An early-ish start for the 09:58 train, then straight to the airport with about 3 hours of buffer before check-in closes at 16:45.",s:[
{t:"08:00",h:"Breakfast, pack, check the room",what:"Official check-out is 11am. Don't forget chargers and passports.",at:"sstay"},
{fix:"Leave the stay by 9:20am.",t:"09:20",h:"Check out, go to Seoul Station",what:"Be at the platform 10 min before the train.",at:"ssn",from:"sstay",how:"Line 1 from Jonggak, 2 stops, or a 10 min taxi."},
{fix:"BOOKED. The train leaves at 09:58 sharp. Be on the platform by 09:45.",t:"09:58",end:"12:46",h:"KTX 025 to Busan",what:"Leaves Seoul Station 09:58, reaches Busan Station 12:46. Coach 18, seats 13C and 13D. <br><b>Trip.com booking <span data-sx='KTX_TC'></span></b> (same booking as the 29 Dec train, Return tab). No paper ticket: board directly and show this QR if staff ask.<br><span data-sx='QR_KTX025'></span><br><span class=\"small\">Jy and Royston's screenshots show the same QR, so keep the Trip.com app as a backup on both phones.</span>",at:"ssn",tag:"Booked"},
{t:"13:15",h:"Busan Station to Gimhae Airport",what:"Arrive around 1:45pm. Check in, drop bags, then lunch airside.",at:"pus",from:"bsn",how:"Taxi about 45 min (easiest with bags). Or Line 1 to Seomyeon, Line 2 to Sasang, light rail to the airport, about 1 hour."},
{t:"17:45",h:"Flight 7C2641 to Singapore",what:"Check-in closes 16:45. Lands at Changi T4 at 23:25. Fill in the SG Arrival Card within 3 days before. <br><b>Booking refs:</b> Jy <span data-sx='PNR_JY'></span>, Royston <span data-sx='PNR_RO'></span>.",at:"pus",tag:"Booked"}]}
];

/* travel time to each stop from the stop before */
const TT={
"2026-12-24|Flight 7C2642 to Busan":"6 h 40 min flight",
"2026-12-25|Get to our Busan stay":"35 to 45 min by taxi, or about 1 h by train",
"2026-12-25|Brunch and wander Nampo":"Right outside the door",
"2026-12-25|Check in, shower, rest":"Right outside the door",
"2026-12-25|BIFF Square and Gwangbok-ro lights":"5 to 10 min walk",
"2026-12-25|Head to Gwangalli":"25 to 30 min by taxi, or about 45 min by subway",
"2026-12-25|Night yacht":"Short walk to the pier",
"2026-12-25|Home to Nampo":"25 to 30 min by taxi",
"2026-12-26|Taxi to Skyline Luge, Osiria":"About 50 min by taxi",
"2026-12-26|Skyline Luge (+ optional zipline)":"Right there",
"2026-12-26|Grilled clam lunch in Cheongsapo":"About 20 min by taxi",
"2026-12-26|Haeundae Beach and cafés":"About 10 min by taxi",
"2026-12-26|Dinner at Gwangalli":"About 15 min by taxi",
"2026-12-26|Drone show from the beach":"Right there on the beach",
"2026-12-26|Night out in Seomyeon":"About 20 min by taxi",
"2026-12-26|Home to Nampo":"15 to 20 min by taxi",
"2026-12-27|Taejongdae Park":"15 to 20 min by taxi",
"2026-12-27|Huinnyeoul Culture Village + sunset":"About 10 min by taxi",
"2026-12-27|Songdo Marine Cable Car at night":"10 to 15 min by taxi",
"2026-12-27|Walk home to Nampo":"About 5 min walk",
"2026-12-27|Dinner at Jagalchi Fish Market":"About 10 min by taxi",
"2026-12-28|Slow morning, brunch in Nampo":"Right outside the door",
"2026-12-28|Busan Shooting Range":"15 to 20 min by taxi, or 20 min on Line 1",
"2026-12-28|Wander Seomyeon":"Right there",
"2026-12-28|Hwangnyeongsan sunset":"About 15 min by taxi",
"2026-12-28|Club D Oasis spa":"About 25 min by taxi",
"2026-12-28|Farewell dinner + Haeundae Light Festival":"5 to 10 min walk",
"2026-12-28|Home to Nampo":"35 to 45 min by taxi",
"2026-12-29|Last Nampo brunch together":"Right outside the door",
"2026-12-29|Zander and Jia Rui: leave for Gimhae":"35 to 45 min by taxi to the airport",
"2026-12-29|Jy and Royston: KTX 046 to Seoul":"5 min to Busan Station on Line 1 (2 stops), then about 2 h 40 min on the KTX",
"2026-12-29|Check in to our Seoul stay":"5 min on Line 1, or 10 min by taxi",
"2026-12-29|Dinner at Gwangjang Market":"20 min walk along the stream, or 2 stops on Line 1",
"2026-12-30|Meet the guide: Dongdaemun History & Culture Park Stn, Exit 10":"About 10 min by taxi, or 3 stops on Line 2 from Euljiro 1-ga",
"2026-12-30|Eobi Ice Valley (40 min stop)":"About 1.5 h on the tour bus",
"2026-12-30|Skiing at Vivaldi Park":"About 1 h on the tour bus",
"2026-12-30|Back at Dongdaemun":"About 2 h on the tour bus",
"2026-12-30|Home to shower and change":"About 10 min by taxi",
"2026-12-30|Hongdae street night":"About 25 min on Line 2",
"2026-12-31|Head to Gyeongbokgung":"10 min by taxi, or 15 min by subway",
"2026-12-31|Optional: hanbok around Gyeongbokgung":"Rental shops are a few minutes' walk from the palace",
"2026-12-31|Coffee in Seochon, still in hanbok":"5 min walk",
"2026-12-31|Return the hanbok, back to the stay to rest":"10 to 15 min by taxi",
"2026-12-31|Dinner in Euljiro (\"Hipjiro\")":"10 min walk",
"2026-12-31|Leave for Jamsil":"About 45 min: walk, Line 2 to Jamsil, walk",
"2026-12-31|Lotte World Tower fireworks":"Watch from the west lake path, no need to move",
"2026-12-31|Head back toward the stay":"About 35 min on Line 2",
"2026-12-31|Optional: drop by Bosingak":"A few minutes' walk",
"2026-12-31|Home":"5 min walk",
"2027-01-01|COEX and Starfield Library":"About 35 min on Line 2",
"2027-01-01|Hike gear shopping, same building":"Same building",
"2027-01-01|Easy dinner, early night":"About 35 min on Line 2",
"2027-01-02|Leave for the trailhead":"About 45 min: Line 3, then bus 704",
"2027-01-02|Climb to Baegundae peak":"2.5 to 3 h hiking up",
"2027-01-02|Head back down the same way":"About 2 h hiking down",
"2027-01-02|Home: shower, nap, eat something":"About 1 h back by bus and subway",
"2027-01-02|Night out: Hongdae clubs on a Saturday":"About 25 min on Line 2",
"2027-01-03|Seongsu":"About 20 min on Line 2",
"2027-01-03|Sledding at Ttukseom Hangang Park":"About 10 min by taxi",
"2027-01-03|Ride the Namsan Cable Car up":"About 25 min by taxi",
"2027-01-03|N Seoul Tower night view":"3 min cable car, then a 5 min walk",
"2027-01-03|Dinner: Myeongdong street food":"Cable car down, then 10 min walk",
"2027-01-03|Home, pack, sleep":"About 10 min by taxi",
"2027-01-04|Check out, go to Seoul Station":"5 min on Line 1, or 10 min by taxi",
"2027-01-04|KTX 025 to Busan":"2 h 48 min on the KTX",
"2027-01-04|Busan Station to Gimhae Airport":"About 45 min by taxi, or about 1 h by train",
"2027-01-04|Flight 7C2641 to Singapore":"6 h 40 min flight"};
const ESS=[
{h:"Flight there",big:"Fri 25 Dec, 00:25",b:`<p>Jeju Air <b>7C2642</b>, Singapore Changi T4 to Busan Gimhae, lands <b>08:05</b>. All 4 of us.</p><p class="small">Be at T4 by about 10:30pm on Thu 24 Dec. 15 kg checked bag each.</p>`},
{h:"Flights home",big:"7C2641, 17:45",b:`<dl class="kv"><dt>Tue 29 Dec</dt><dd>Zander, Jia Rui</dd><dt>Mon 4 Jan</dt><dd>Jy, Royston</dd></dl><p class="small">Busan Gimhae to Changi T4, lands 23:25. Be at the airport by 15:15.</p>`},
{h:"KTX trains",big:"2 rides",b:`<dl class="kv"><dt>Tue 29 Dec</dt><dd>KTX 046, Busan Stn 14:47 to Seoul Stn 17:28. Coach 16, seats 11C/D. Trip.com <span data-sx='KTX_TC'></span>, QR on the Tue 29 day</dd><dt>Mon 4 Jan</dt><dd>KTX 025, Seoul Stn 09:58 to Busan Stn 12:46. Coach 18, seats 13C/D. Same Trip.com booking, QR on the Mon 4 day</dd></dl><p class="small">Jy and Royston. Both booked on Trip.com; the tickets are in the Trip.com app.</p>`},
{h:"Night yacht, Fri 25 Dec",big:"Sails 9:30pm",b:`<p><b>YachtHolic, Gwangalli</b>, 4 adults<br>Trip.com booking <b><span data-sx='YACHT_TC'></span></b></p><p>Meet 9:05pm. Show the e-confirmation at the meeting point.</p><p class="small">Check-in closes 9:25pm. Free cancellation has ended.</p>`,at:"gwang"},
{h:"Time difference",big:"Korea is 1 hour ahead",b:`<p>When it's 12 noon in Singapore, it's 1pm in Korea. All times on this page are Korea time, except the flight out of Changi.</p><p class="small">Money: Korea uses the won (₩). Cards work almost everywhere; keep some cash for T-money top-ups and street food.</p>`},
{h:"Songdo cable car, Sun 27 Dec",big:"Last entry 7:30pm",b:`<p><b>Crystal Cruise round trip, 4 adults</b><br>Trip.com booking <span data-sx='SONGDO_TC'></span><br>171 Songdo Haebyeon-ro, Seo-gu <span class="ko">(부산 서구 송도해변로 171)</span></p><p>Show this voucher at the ticket counter. One code covers all 4 of us.</p><span data-sx='QR_SONGDO'></span><p class="small">Anyone with this code can use the tickets, so don't post it anywhere else. Open 9am to 8pm in December; it can close early in bad weather.</p>`,at:"songdo"},
{h:"Busan stay, 25 to 29 Dec",big:"In 3pm, out 11am",b:`<p><b>Comfort Hotel Nampo</b>, room <span data-sx='ROOM_B'></span><br>26 Gudeok-ro, Jung-gu <span class="ko">(부산 중구 구덕로 26)</span></p><p>Airbnb code <b><span data-sx='AIRBNB'></span></b>, 4 guests. In Fri 25 Dec 3pm, out Tue 29 Dec 11am.</p><p class="small">Nampo Station Exit 1; Exit 5 has a lift. Bags can be left at the room door before check-in and after check-out. Door details come the day before. Room clean on Sun 27 at 11am. Bring liquid laundry detergent.</p>`,at:"bstay"},
{h:"Seoul stay, 29 Dec to 4 Jan",big:"In 3 to 10pm, out 11am",b:`<p><b>Jongno 1st Avenue Officetel</b>, <span data-sx='ROOM_S'></span><br>67 Cheonggyecheon-ro, Jongno-gu <span class="ko">(서울 종로구 청계천로 67)</span></p><p>LiveAnywhere booking <b><span data-sx='LIVE'></span></b>. Host: <span data-sx='SHOST'></span>.</p><p class="small">Next to Jonggak Station (Line 1) and the Cheonggyecheon stream, right in the old centre. Seoul Station is 2 stops away. Arrive before 10pm on 29 Dec.</p>`,at:"sstay"}
];

const OPT=[
["Jangsan hike","Busan","A proper hill behind Haeundae with views over the beach and city, about 2 to 3 hours.","Jangsan Busan"],
["Haedong Yonggungsa","Busan","A temple built on rocks right above the waves; the setting is the reason to go.","Haedong Yonggungsa"],
["Lotte World Tower Seoul Sky","Seoul","An observatory on floors 117 to 123 with a glass floor 500 m up.","Seoul Sky Lotte World Tower"],
["N Seoul Tower","Seoul","A tower on Namsan hill with a 360° view of the city lights.","N Seoul Tower"],
["Myeongdong","Seoul","The main street for cosmetics shops and street-food stalls, 10 min from our stay.","Myeongdong"],
["Noryangjin Fish Market","Seoul","Pick live seafood downstairs and have it cooked upstairs.","Noryangjin Fish Market"],
["Seoul Plaza ice rink","Seoul","An outdoor rink in front of City Hall, 10 min walk from our stay.","Seoul Plaza"],
["Yeouido Hangang Park","Seoul","Riverside park; try the convenience-store ramyeon machines by the river.","Yeouido Hangang Park"]
];

const TIPS=[
["Maps","Naver Map or KakaoMap work best for walking and driving. Google Maps does transit only. Tap the Korean name on any stop to copy it for a taxi driver."],
["Taxis","Kakao T is the taxi app. Show the driver the Korean address. Taxis are easy split four ways."],
["Weather","Busan about 0 to 9°C and windy. Seoul about -6 to 2°C, colder on cold snaps; the ski slope -10 to -15°C. Heattech, fleece, puffer, gloves, beanie."],
["Plugs","Korea uses 220V round two-pin plugs (Type C/F). Singapore plugs need an adapter."],
["Drones","Most of Seoul is no-fly, and so is the area near Gimhae Airport. Fines are big."],
["Shoes","No snow boots needed: grippy waterproof sneakers or hiking shoes. Crampons for Bukhansan."]
];

const ENTRY=[
["Korea arrival card: paper this time","The online e-Arrival Card site is down for maintenance from 14 Dec to 6 Jan, so it can't be done online. Fill in the paper arrival card on the plane or at Gimhae arrivals. Bring a pen, and have your passport, the flight number (7C2642) and the Busan stay address ready: 26 Gudeok-ro, Jung-gu, Busan (부산 중구 구덕로 26)."],
["No K-ETA needed","Singapore passports are exempt from the K-ETA, so there's nothing else to apply for. Your passport should be valid for at least 6 months."],
["Smart Entry: skip it","You can only register in person at Incheon Airport, and we land at Gimhae in Busan. We just use the normal immigration queue."],
["T-money card: buy the physical card","The T-money app only works on Android phones with Korean SIMs, so it's not for us. Buy a card at the GS25, CU or 7-Eleven in Gimhae arrivals and top it up with cash at the counter or a subway machine (cash only)."],
["Where T-money works","Subway, buses and most taxis in both Busan and Seoul, plus convenience stores. Tap in and tap out on the subway and buses, or you pay extra."],
["Singapore Arrival Card","Fill it in on the ICA site within 3 days before flying home: by 26 Dec for Zander and Jia Rui, by 1 Jan for Jy and Royston."]
];
const PACK=["Passport (6+ months valid)","Phone, charger and a power bank (cabin bag only, keep it on you, not in the overhead bin)","Plug adapter for Korea's round two-pin Type C/F sockets","A travel card such as YouTrip or Trust, plus a bank card with overseas use turned on","Some Korean won in cash","Heattech top and bottom","Fleece or sweater, and a warm puffer jacket","Beanie, gloves, neck warmer, wool socks","Grippy waterproof sneakers or hiking shoes","Sunglasses (snow glare on the ski day)","Lip balm and moisturiser (cold air is very dry)","Your own medicine","Small daypack","Liquid laundry detergent (Busan stay)","A pen for the paper arrival card"];
const FORGET=[
"<b>Data:</b> sort an eSIM or roaming before you fly. Maps, taxis and translation all need it.",
"<b>Apps to download at home:</b> Naver Map, KakaoMap, Kakao T (taxis), Papago (translator, better than Google for Korean) and Korail Talk or Trip.com for the KTX.",
"<b>Taxi from the airport with 4 big bags:</b> a normal Korean taxi's boot is small, so you may need 2 taxis, or a large \"jumbo\" taxi on Kakao T.",
"<b>Night yacht, Fri 25:</b> meet 9:05pm at Gwangalli for the 9:30 sailing. Booked, and the boarding form is done. Check-in closes 21:25.",
"<b>Vivaldi Park ski tour:</b> free cancellation ends at 10am the day before (Tue 29, while you're still in Busan). Meet 07:10 sharp at Dongdaemun History & Culture Park Stn, Exit 10. Bring cash for helmet or goggles rental and lunch.",
"<b>Split day on 29 Dec:</b> Zander and Jia Rui go to the airport on their own, so agree the taxi time the night before.",
"<b>Last trains:</b> subways stop around midnight. After that it's taxis, which are hard to get right after big events.",
"<b>New Year's Day:</b> it's a public holiday, so some small shops and restaurants close. Malls stay open.",
"<b>Emergency numbers:</b> police 112, ambulance and fire 119, and the Korea Travel Hotline 1330 for English help on anything.",
"<b>Screenshots:</b> keep this page, your booking refs and the Korean addresses saved offline in case data drops."
];
const CHK=[
"Pack a pen for the paper Korea arrival card (the online one is down until 6 Jan)",
"eSIM or roaming sorted",
"Travel insurance",
"Download Naver Map, Kakao T and Papago",
"Club D Oasis spa, Mon 28: walk-in, nothing to book (bring swimwear)",
"Vivaldi Park ski tour for Wed 30: booked (Trip.com, G-B ski full package, English)",
"Message the Busan host about early check-in",
"SG Arrival Card within 3 days before flying home",
"Skyline Luge, Sat 26: walk-in, nothing to book",
"Buy clip-on crampons for the hike by Thu 31 Dec (COEX hiking store is closed 1 Jan)"
];


/* food ideas, researched 23 Dec (no prices) */
const FOOD={"2026-12-25": {"r": [["Brunch, 10:30", "<b>18 Wandang</b> 18번완당집, BIFF-gwangjang-ro 31 (host's tip)", "Light soup with tiny, paper-thin wontons. Gentle after a red-eye", "Listed open 10:30 to 20:00, break 15:45 to 16:15"], ["Brunch backup", "<b>Halmae Gaya Milmyeon</b> 할매 가야밀면, Gwangbok-ro 56-14 (host's tip)", "Cold chewy wheat noodles, a Busan dish. Hot noodle soups and dumplings in winter too", "Listed open 10:30 to 21:30, but some visitors say it shuts around 8pm"], ["Dinner, 18:30", "<b>BIFF Square street stalls</b> BIFF광장", "Snack dinner, already in the plan", "Stalls have no fixed hours"], ["Dessert or warm-up", "<b>B&amp;C Bakery</b> 비엔씨제과 광복점, Gwangbok-ro 39beon-gil 6 (host's tip)", "Old Busan bakery, known for red bean and lotus root bread", "Listed open to 21:00"]], "n": []}, "2026-12-26": {"r": [["Breakfast to go, 10:00", "<b>B&amp;C Bakery</b> 비엔씨제과 광복점", "Grab bread before the 10:30 taxi", "Listed open from 10:00"], ["Lunch, 14:00", "<b>Suminine</b> 수민이네, Cheongsapo-ro 58beon-gil 118", "Clams and scallops you grill at the table. Finish with ramyeon", "Normally open Sat 11:30 to 05:00. Rated only 3.3/5, so go for the setting"], ["Dinner, 17:30, cheap", "<b>Darijip</b> 다리집, Namcheonbada-ro 10beon-gil 70", "Fat rice cakes in sweet-spicy sauce (tteokbokki) with fried squid", "Listed open 11:30 to 20:50, last order 20:30"], ["Dinner, 17:30, treat", "<b>Eonyang Bulgogi Busanjip</b> 언양불고기 부산집, Namcheonbada-ro 32", "Thin marinated beef grilled over charcoal. In the Michelin Guide", "Normally open daily 11:00 to 21:30"], ["Late food in Seomyeon", "<b>Songjeong 3-dae Gukbap</b> 송정3대국밥, Seomyeon-ro 68beon-gil 33", "Pork and rice soup, Busan's comfort food", "Normally open 24 hours, all year"]], "n": ["Both dinner places are at the Namcheon end of Gwangalli, so finish by about 18:40 to walk to the drone show."]}, "2026-12-27": {"r": [["Brunch, 11:00", "<b>Anabrin</b> 아나브린, Junggu-ro 44beon-gil 19-1", "Western brunch café: big breakfast plates, shakshuka, pasta", "Listed open 08:00 to 17:00, last order 16:30"], ["Lunch by Taejongdae (optional, 14:30)", "<b>Taejongdae Jjamppong</b> 태종대 짬뽕, Taejong-ro 805", "Spicy seafood noodle soup, plus sweet and sour pork", "Normally open Sun 09:30 to 21:30"], ["Snack at Huinnyeoul", "<b>Huinnyeoul Jeompang</b> 흰여울점빵, Huinnyeoul-gil 121", "Tiny shop on the cliff lane selling ramyeon and toast", "Hours aren't published, so treat it as a bonus"], ["Dinner, 19:30", "<b>Hanwol Hoetjip</b> 한월횟집, inside Jagalchi Market, Jagalchihaean-ro 27, 1F", "Sashimi, grilled fish and fish stew", "Normally open Sun to 21:30, last order 21:00. See warning"], ["Dinner backup", "<b>Hadong Namhae Kkomjangeo</b> 하동남해꼼장어, Jagalchihaean-ro 61", "Hagfish (an eel-like fish) grilled in spicy sauce, or grilled clams. Finish with fried rice", "Normally open daily 10:00 to 23:00"]], "n": ["<b>Not Lee Jae Mo Pizza today:</b> it closes on Sundays, so it's on Mon 28.", "<b>Jagalchi warning:</b> the main market building is in a dispute between the merchants and the city, and it shut for three days in November. Nothing confirms it's open on 27 Dec. If it's shut, use the backup on the street outside."]}, "2026-12-28": {"r": [["Brunch, 11:30", "<b>Lee Jae Mo Pizza</b> 이재모피자 본점, Gwangbokjungang-ro 31 (host's tip)", "Busan's cult pizza place: thick, very cheesy crust. Expect a queue, so go before 11:30 if you can", "Listed open 10:00 to 21:00, last order 20:20"], ["Farewell dinner, 21:00", "<b>Subyeon Choego Dwaeji Gukbap</b> 수변최고돼지국밥 해운대점, Gunam-ro 39", "Pork and rice soup, plus sliced pork platters to share. On the street to the beach", "Normally open 24 hours"]], "n": ["Eomyongbaek 엄용백돼지국밥 nearby is a smarter version, but last order is 20:00, so it only works before the spa."]}, "2026-12-29": {"r": [["Last brunch, 11:00", "<b>Anabrin</b> 아나브린", "Western brunch café (as Sunday)", "Listed open 10:00 to 17:00"], ["Cheap brunch instead", "<b>Obok Sikdang</b> 오복식당, Jagalchi-ro 23beon-gil 6", "Grilled mackerel with rice, soup and side dishes", "Normally open Tue 03:00 to 18:30. Closed Wed, and too early for Sunday's dinner"], ["Train snacks", "<b>B&amp;C Bakery, Busan Station</b> 비엔씨 부산역점, 2F", "Bread for the KTX", "Normally open daily 08:00 to 22:00"], ["Dinner, 19:00", "<b>Soonhee-ne Bindaetteok</b> 순희네 빈대떡, Gwangjang Market, Jong-ro 32-gil 5", "Crispy mung bean pancakes, fried to order", "Listed open 10:00 to 21:00, last order 20:30. One blog says it sometimes skips Tuesdays"], ["Dinner add-on or backup", "<b>Buchon Yukhoe</b> 부촌육회 본점, Jong-ro 200-12", "Seasoned raw beef, or raw beef on rice. Skip if raw meat isn't your thing", "Listed open to 21:30, last order 21:00"]], "n": []}, "2026-12-30": {"r": [["Breakfast, about 06:00", "<b>Mucheong Gamjatang</b> 무청감자탕 종로점, Jong-ro 10-gil 16", "Hot pork-bone soup with rice, a short walk from the stay. Or a convenience store", "Normally open 24 hours"], ["Dinner, 20:45", "<b>Outdark</b> 아웃닭 홍대점, Wausan-ro 17-gil 19", "Korean fried chicken with seasoned fries", "Normally open Wed 16:00 to 01:00"], ["Dinner backup", "<b>BBQ Chicken</b> BBQ치킨 홍대반가점, Eoulmadang-ro 131-1", "Big fried chicken chain", "Normally open 11:00 to 06:00"]], "n": []}, "2026-12-31": {"r": [["Lunch, 13:00", "<b>Tosokchon</b> 토속촌 삼계탕, Jahamun-ro 5-gil 5", "Whole small chicken stuffed with rice in ginseng soup. Very warming after hanbok photos. Expect a queue", "Normally open daily 10:00 to 22:00, last order 21:00"], ["Coffee", "<b>Staff Picks</b> 스태픽스, Sajik-ro 9-gil 22", "Café in Seochon with cakes and a morning plate", "Normally open 10:00 to 20:30"], ["Dinner, 18:30", "<b>Eunjujeong</b> 은주정, Changgyeonggung-ro 8-gil 32", "Pork belly plus a bubbling kimchi stew, wrapped in lettuce", "Normally open Thu to 22:00, last order 21:30"], ["Dinner backup", "<b>Mucheong Gamjatang</b> 무청감자탕 종로점", "Pork-bone soup, by the stay", "Normally open 24 hours"]], "n": []}, "2027-01-01": {"r": [["Lunch, 13:00", "<b>Sotnaeum</b> 솥내음 스타필드 코엑스몰점, COEX B1", "Rice cooked in its own hot pot, topped with steak, eel or abalone", "Normally open all year 10:30 to 22:00, break 15:00 to 16:00"], ["Dinner, 18:30", "<b>Ikseondon</b> 익선돈 본점, Donhwamun-ro 11ga-gil 21", "Pork belly grilled at the table", "Normally open 15:00 to 23:00, last order 22:00. New Year's Day not confirmed"], ["Dinner backup", "<b>Mucheong Gamjatang</b> 무청감자탕 종로점", "Pork-bone soup", "Normally open 24 hours"]], "n": []}, "2027-01-02": {"r": [["Breakfast, 07:00", "<b>Mucheong Gamjatang</b> 무청감자탕 종로점", "Pork-bone soup with rice", "Normally open 24 hours"], ["Hike lunch to carry", "<b>Gimbap Nara</b> 김밥나라 진관점, Jingwan 2-ro 15-46 (Gupabal area)", "Rice and fillings rolled in seaweed, easy to carry", "Normally opens 08:00, which is tight. Buying gimbap at a convenience store by the stay is safer"], ["Dinner, 20:00", "<b>Supgil Jeongyukjeom</b> 숲길정육점, Donggyo-ro 256 (Yeonnam-dong)", "Thick pork belly and pork jowl, grilled at the table", "Normally open 13:00 to 22:30"], ["Dinner backup", "<b>Saebyeok Sutbul Garden</b> 새벽숯불가든, Donggyo-ro 25-gil 49", "Jeju black pork over charcoal", "Normally open 17:00 to 22:30, last order 21:45"]], "n": []}, "2027-01-03": {"r": [["Brunch, 12:00", "<b>Sosumnan Seongsu Gamjatang</b> 소문난성수감자탕, Yeonmujang 7-gil 4", "Famous pork-bone and potato stew. Single bowls available", "Normally open 24 hours, all year"], ["Or bakery brunch", "<b>Onion Seongsu</b> 어니언 성수점, Achasan-ro 9-gil 8", "Bakery café in a bare old factory", "Normally open Sun 09:00 to 22:00"], ["Dinner, 20:00", "<b>Myeongdong Kyoja</b> 명동교자 본점, Myeongdong 10-gil 29", "Thick noodle soup and juicy dumplings. Eat here first, then snack at the street stalls", "Normally open to 21:00, last order 20:30. If you're late, just do the stalls"]], "n": []}, "2027-01-04": {"r": [["Breakfast, 08:00", "<b>Imun Seolleongtang</b> 이문설렁탕, Ujeongguk-ro 38-13", "Milky beef-bone soup with rice, near the stay", "Normally opens 08:00"], ["Lunch, about 13:00", "<b>B&amp;C Bakery, Busan Station</b> 비엔씨 부산역점, 2F", "Bread to take in the taxi. The airport's own food options weren't checked", "Normally open daily 08:00 to 22:00"]], "n": []}};
