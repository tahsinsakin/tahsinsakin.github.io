/* GreenPick v18 — hiper-yerel hasat: kendin topla + Pazar Kutusu (demo) */
{
const KEY = "greenpick.v18";
const T = {
  tr: {
    tabNear: "Yakınında", tabBox: "Kutu", tabTickets: "Biletler", tabProfile: "Profil",
    demo: "Deneme sürümü, ödemeler gerçek değil.", loc: "Ayrancı, Çankaya (deneme konumu)", locBtn: "Değiştir",
    nearTitle: "Bugün bahçelerde ne var?", nearLede: "Komşu bahçelerde olgunlaşanlar. Saatini seç, sepetini kap, gel kendin topla.",
    all: "Tümü", inRadius: "{r} içinde", further: "Biraz yol ister",
    emptyFeed: "Bu üründen şu an olgunlaşan yok. Bildirimin açık kalsın, ilk toplanan sana haber versin.",
    away: "ötende", left: "~{kg} kg kaldı", updated: "{who}, {m} dk önce baktı", from: "sepeti {p}",
    st_bol: "Bol bol", st_az: "Azalıyor", st_son: "Son kasalar", vegan: "Hayvansal girdi yok (çiftçi beyanı)", fav: "Çiftliği favorile",
    notifTitle: "{d} ötende {p} toplanmaya hazır", notifSub: "{f}, yaklaşık {kg} kg var. Sepeti {p}.",
    farmer: "Çiftçi", basket: "Sepet seç", basketS: "Küçük", basketM: "Orta", basketL: "Büyük",
    basketSn: "~1 kg", basketMn: "~2 kg", basketLn: "~4 kg", slot: "Saat dilimi", slotLeft: "{n} yer", full: "Dolu",
    guarantee: "Gittiğinde ürün kalmamışsa paran geri, üstüne 25 ₺ de bizden.",
    escrow: "Paran bizde durur, sen kapıda biletini gösterince çiftçiye geçer.",
    needConsent: "Devam etmek için yukarıdaki kutuyu işaretle: sözleşmeyi okuduğunu onaylaman gerekiyor.", consent: "Ön bilgilendirme formunu ve mesafeli satış sözleşmesini okudum, kabul ediyorum.", legalLink: "Sözleşme metinlerini oku",
    pay: "{p} öde, bileti al", payNote: "Demo: gerçek kart bilgisi istenmez, para çekilmez.", credit: "{c} kredi düşüldü",
    soldOut: "Bu ilan tükendi.", tickets: "Biletlerim", ticket: "Hasat Bileti", noTickets: "Henüz biletin yok. Bugün bahçelerde ne var, bir bak.",
    goNear: "Yakınındaki hasada bak", active: "Aktif", used: "Kullanıldı", refunded: "İade edildi", past: "Geçmiş",
    exact: "Tam konum", gate: "Giriş", directions: "Yol tarifi", apple: "Apple Haritalar", google: "Google Haritalar",
    scan: "Kapıda okut (demo)", scanned: "Bilet okutuldu. İyi hasatlar!", refund: "Ürün bitmişti, iade al",
    refundedMsg: "{p} iade edildi ve 25 ₺ kredi eklendi.", share: "Arkadaşına gönder", shared: "Bilet bilgisi kopyalandı.",
    showGate: "Bu kodu kapıda çiftçiye göster.", walletCredit: "Kredin: {c}", demoQr: "Demo QR",
    boxTitle: "Pazar Kutusu", boxLede: "Sevdiğin çiftlik ne topladıysa, pazar sabahı kapında.",
    pickFarm: "Çiftlik", size: "Kutu boyu", sizeS: "Küçük", sizeM: "Orta", sizeL: "Büyük", sizeSn: "1–2 kişi", sizeMn: "3–4 kişi", sizeLn: "5+ kişi",
    plan: "Plan", weekly: "Her pazar", weeklyN: "Abonelik", flex: "Esnek", flexN: "Sadece seçtiğim hafta",
    defaultBox: "Bu hafta kutuda ne var?", subscribe: "Her pazar gelsin, haftalık {p}", order: "Sadece bu pazar, {p}",
    boxConsent: "Aboneliği istediğim an uygulamadan iptal edebileceğimi biliyorum; ön bilgilendirme ve mesafeli satış metinlerini kabul ediyorum.",
    nextDelivery: "Sonraki teslimat", delWindow: "{d} pazar, 09:00 ile 12:00 arası", cutoff: "Değişiklik için kalan süre", cutoffAt: "Cuma 21:00'de kapanır",
    locked: "Bu haftanın kutusu hazırlanıyor; değişiklikler gelecek haftaya geçer.",
    swap: "Değiştir", swapped: "{a} yerine {b} geldi", skip: "Bu haftayı atla", unskip: "Atlamayı geri al", skipped: "Bu hafta atlandı. Ücret alınmayacak.",
    pause: "Duraklat", resume: "Devam ettir", paused: "Abonelik duraklatıldı.", cancel: "Aboneliği iptal et", cancelSure: "Evet, iptal et",
    cancelled: "Abonelik iptal edildi. Kendi kendine yeniden başlamaz; onay e-postası gönderilir (demo).", keep: "Vazgeç",
    profile: "Profil", guest: "Misafir kullanıcı", lang: "Dil", notifs: "Bildirimler", products: "Hangi ürünler?", radius: "Yarıçap",
    delivery: "Bildirim sıklığı", instant: "Anında", instantN: "Favori çiftlik + seçtiğin ürünler", digest: "Günlük özet", digestN: "Her sabah 08:00",
    quiet: "Sessiz saatler (22:00–08:00)", enablePush: "Telefon bildirimlerini aç", pushOk: "Bildirim izni verildi. Örnek bildirim gönderildi.",
    pushNo: "İzin verilmedi. Ayarlar'dan açabilirsin.", pushNA: "Bu tarayıcı bildirim desteklemiyor. iPhone'da önce Paylaş → Ana Ekrana Ekle.",
    farmerMode: "Bahçen mi var? Hasadını duyur", about: "GreenPick nedir?", how: "Kendin topla nasıl çalışır", boxInfo: "Pazar Kutusu", forFarmers: "Çiftçiler için", legal: "KVKK ve sözleşmeler",
    reset: "Demo verilerini sıfırla", resetDone: "Demo verileri sıfırlandı.",
    locTitle: "Konum", locLede: "Konumunu yalnızca yakındaki hasadı göstermek için kullanırız. İstersen semtini yaz.",
    useGps: "Konumumu kullan", gpsOk: "Konum alındı. Demo mesafeler korunuyor.", gpsNo: "Konum alınamadı. Semtini yazabilirsin.", district: "Semt / ilçe", save: "Kaydet",
    notifList: "Bildirimler", noNotifs: "Henüz bildirim yok.",
    fTitle: "Hasat ilanı aç", fLede: "Üç adım: ürün, yarıçap, miktar. Yayınlayınca yarıçaptaki herkese bildirim gider.",
    fStep1: "Ne olgunlaştı?", fStep2: "Kime haber verelim?", fStep3: "Ne kadar var, kaç kişi gelsin?", reach: "~{n} kişiye bildirim gider",
    reachNote: "Demo tahmin: yarıçaptaki bildirim açık GreenPick kullanıcıları.", kg: "Hazır miktar (kg)", cap: "Saat başı kişi",
    prices: "Sepet fiyatları (₺)", slots: "Bugün açık saatler", note: "Toplayıcılara not", notePh: "Ör. arka kapıdan girin, eldiven bizde.",
    publish: "Yayınla", published: "İlanın yayında. ~{n} kişiye bildirim gitti.", myListings: "Yayındaki ilanların", markDone: "Bitti olarak işaretle",
    doneMsg: "İlan kapatıldı. Kullanılmamış biletlere otomatik iade gider.", yourGarden: "Senin bahçen", pickProduct: "Önce ürünü seç.",
    p_cilek: "çilek", p_domates: "domates", p_yesillik: "yeşillik", p_fasulye: "taze fasulye", p_maydanoz: "maydanoz",
    P_cilek: "Çilek", P_domates: "Domates", P_yesillik: "Yeşillik", P_fasulye: "Taze fasulye", P_maydanoz: "Maydanoz",
    back: "Geri", today: "bugün", days: "g", hours: "sa", mins: "dk", foot: "© 2026 Tahsin Sakin. GreenPick deneme sürümü."
  },
  en: {
    tabNear: "Nearby", tabBox: "Box", tabTickets: "Tickets", tabProfile: "Profile",
    demo: "Trial version, payments aren't real.", loc: "Ayrancı, Çankaya (trial location)", locBtn: "Change",
    nearTitle: "What's ripe in the gardens today?", nearLede: "Neighbourhood gardens with something ready. Pick a time, grab a basket, come and pick.",
    all: "All", inRadius: "Within {r}", further: "Worth the trip",
    emptyFeed: "Nothing ready for this crop right now. Keep alerts on and we'll tell you.",
    away: "away", left: "~{kg} kg left", updated: "{who} checked {m} min ago", from: "basket {p}",
    st_bol: "Plenty", st_az: "Getting low", st_son: "Last crates", vegan: "No animal inputs (farmer's word)", fav: "Favourite this farm",
    notifTitle: "{p} ready to pick {d} away", notifSub: "{f}, about {kg} kg. Baskets from {p}.",
    farmer: "Farmer", basket: "Choose a basket", basketS: "Small", basketM: "Medium", basketL: "Large",
    basketSn: "~1 kg", basketMn: "~2 kg", basketLn: "~4 kg", slot: "Time slot", slotLeft: "{n} spots", full: "Full",
    guarantee: "Can't find it, money back: if the crop is gone, one tap refunds you plus ₺25 credit.",
    escrow: "Your payment is held and released to the farmer when your ticket is scanned at the gate.",
    needConsent: "Tick the box above to continue: you need to confirm you've read the agreement.", consent: "I have read and accept the pre-contract information and the distance sales agreement.", legalLink: "Read the documents",
    pay: "Pay {p}, get ticket", payNote: "Demo: no card details, no money taken.", credit: "{c} credit applied",
    soldOut: "This listing is sold out.", tickets: "My tickets", ticket: "Harvest Ticket", noTickets: "No tickets yet. Browse the harvest near you.",
    goNear: "See harvest nearby", active: "Active", used: "Used", refunded: "Refunded", past: "Past",
    exact: "Exact location", gate: "Entrance", directions: "Directions", apple: "Apple Maps", google: "Google Maps",
    scan: "Scan at the gate (demo)", scanned: "Ticket scanned. Happy picking!", refund: "Crop was gone, refund me",
    refundedMsg: "{p} refunded and ₺25 credit added.", share: "Send to a friend", shared: "Ticket details copied.",
    showGate: "Show this code to the farmer at the gate.", walletCredit: "Your credit: {c}", demoQr: "Demo QR",
    boxTitle: "Sunday Box", boxLede: "Seasonal produce from your favourite farm, at your door every Sunday morning.",
    pickFarm: "Farm", size: "Box size", sizeS: "Small", sizeM: "Medium", sizeL: "Large", sizeSn: "1–2 people", sizeMn: "3–4 people", sizeLn: "5+ people",
    plan: "Plan", weekly: "Every Sunday", weeklyN: "Subscription", flex: "Flex", flexN: "Only weeks I choose",
    defaultBox: "What's in the box this week?", subscribe: "Every Sunday, {p} a week", order: "Just this Sunday, {p}",
    boxConsent: "I know I can cancel any time in the app; I accept the pre-contract information and distance sales agreement.",
    nextDelivery: "Next delivery", delWindow: "Sunday {d}, between 09:00 and 12:00", cutoff: "Time left to make changes", cutoffAt: "Closes Friday 21:00",
    locked: "This week's box is being packed; changes apply from next week.",
    swap: "Swap", swapped: "{b} instead of {a}", skip: "Skip this week", unskip: "Undo skip", skipped: "This week is skipped. You won't be charged.",
    pause: "Pause", resume: "Resume", paused: "Subscription paused.", cancel: "Cancel subscription", cancelSure: "Yes, cancel",
    cancelled: "Subscription cancelled. It will not restart on its own; a confirmation email is sent (demo).", keep: "Keep it",
    profile: "Profile", guest: "Guest user", lang: "Language", notifs: "Alerts", products: "Which crops?", radius: "Radius",
    delivery: "Alert frequency", instant: "Instant", instantN: "Favourite farms + chosen crops", digest: "Daily digest", digestN: "Every morning 08:00",
    quiet: "Quiet hours (22:00–08:00)", enablePush: "Turn on phone notifications", pushOk: "Permission granted. A sample alert was sent.",
    pushNo: "Permission denied. You can enable it in Settings.", pushNA: "This browser can't show notifications. On iPhone, first Share → Add to Home Screen.",
    farmerMode: "Got a garden? Announce your harvest", about: "What is GreenPick?", how: "How pick-your-own works", boxInfo: "Sunday Box", forFarmers: "For farmers", legal: "Privacy and terms",
    reset: "Reset demo data", resetDone: "Demo data reset.",
    locTitle: "Location", locLede: "We only use your location to show harvest nearby. You can type your district instead.",
    useGps: "Use my location", gpsOk: "Location received. Demo distances are kept.", gpsNo: "Couldn't get location. Type your district instead.", district: "District", save: "Save",
    notifList: "Alerts", noNotifs: "No alerts yet.",
    fTitle: "Post a harvest", fLede: "Three steps: crop, radius, amount. Everyone in the radius is alerted when you publish.",
    fStep1: "What's ripe?", fStep2: "Who should we tell?", fStep3: "How much is there, how many can come?", reach: "~{n} people will be alerted",
    reachNote: "Demo estimate: GreenPick users with alerts on inside the radius.", kg: "Ready amount (kg)", cap: "People per hour",
    prices: "Basket prices (₺)", slots: "Open hours today", note: "Note for pickers", notePh: "E.g. use the back gate, gloves provided.",
    publish: "Publish", published: "You're live. ~{n} people alerted.", myListings: "Your live listings", markDone: "Mark as picked out",
    doneMsg: "Listing closed. Unused tickets are refunded automatically.", yourGarden: "Your garden", pickProduct: "Choose a crop first.",
    p_cilek: "strawberries", p_domates: "tomatoes", p_yesillik: "greens", p_fasulye: "green beans", p_maydanoz: "parsley",
    P_cilek: "Strawberries", P_domates: "Tomatoes", P_yesillik: "Greens", P_fasulye: "Green beans", P_maydanoz: "Parsley",
    back: "Back", today: "today", days: "d", hours: "h", mins: "min", foot: "© 2026 Tahsin Sakin. GreenPick trial version."
  }
};
const STROKE = 'stroke="#20231F" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
const ICON = {
  cilek: `<path d="M16 28.5c-6-5-10-9.6-10-13.8 0-4.2 4.2-6.2 10-6.2s10 2 10 6.2c0 4.2-4 8.8-10 13.8z" fill="#D93A2C" ${STROKE}/><path d="M16 9.2c-1-2.3-2.8-3.4-5.3-3 .9 1.6 2 2.4 3.4 2.8-1.9.2-3.6 1-4.6 2.7 2.3.6 4.5.1 6.5-1.4 2 1.5 4.2 2 6.5 1.4-1-1.7-2.7-2.5-4.6-2.7 1.4-.4 2.5-1.2 3.4-2.8-2.5-.4-4.3.7-5.3 3z" fill="#3E8E4A" ${STROKE}/><g fill="#FFE3A3"><ellipse cx="11.5" cy="15" rx=".8" ry="1.1"/><ellipse cx="16.5" cy="14" rx=".8" ry="1.1"/><ellipse cx="21" cy="15.5" rx=".8" ry="1.1"/><ellipse cx="13.5" cy="19.5" rx=".8" ry="1.1"/><ellipse cx="18.8" cy="20" rx=".8" ry="1.1"/><ellipse cx="16" cy="24.2" rx=".8" ry="1.1"/></g>`,
  domates: `<path d="M16 27.5c-6.6 0-11.2-3.5-11.2-9.2 0-5.4 4.6-9 11.2-9s11.2 3.6 11.2 9c0 5.7-4.6 9.2-11.2 9.2z" fill="#D9432F" ${STROKE}/><path d="M16 9.6l-3.8-3.1.9 3.5-4.1.6 4.4 1.6L16 15l2.6-2.8 4.4-1.6-4.1-.6.9-3.5z" fill="#3E8E4A" ${STROKE}/><path d="M9.6 17.6c.4-1.9 1.8-3.1 3.4-3.5" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" opacity=".75"/>`,
  yesillik: `<path d="M8.4 27.6C7 19.8 10 12.6 18 7.4c2.3 6.4 1 14-8 19.6" fill="#4F9A4A" ${STROKE}/><path d="M13.8 27.6c2.2-6.8 7-10.8 13.4-11.8-1 6.2-5.4 11-12.6 12" fill="#86BE5E" ${STROKE}/><path d="M9.4 26.4c1.8-5.4 4.6-10.2 8-15M15.2 26.6c3-3 6.2-5.6 10-8.6" fill="none" ${STROKE} opacity=".55"/>`,
  fasulye: `<path d="M5.6 23.4c4.4-.8 7.4-3.8 10.3-8.6 2.8-4.7 5.8-8 10.6-9.3 1.2 4.6-.6 9.3-4.8 13.4-4.4 4.3-9.8 6.8-16.1 4.5z" fill="#86BE5E" ${STROKE}/><g fill="#C2E39A" stroke="#20231F" stroke-width="1.1"><ellipse cx="11.6" cy="20.2" rx="2" ry="1.7"/><ellipse cx="16.4" cy="15.6" rx="2" ry="1.7"/><ellipse cx="21" cy="11" rx="2" ry="1.7"/></g><path d="M26.5 5.5c.8-1.2 1.6-1.8 2.6-2" fill="none" ${STROKE}/>`,
  maydanoz: `<path d="M16 29V14.5M16 20.5l-5.6-6M16 18.2l5.6-5" fill="none" stroke="#3E7A3A" stroke-width="1.6" stroke-linecap="round"/><g fill="#5FA24E" ${STROKE}><path d="M7.6 13.8c-2-1-1.9-3.9.1-4.7 1-2 3.9-1.9 4.7 0 2 .1 2.8 2.9.9 4-1 2-3.9 1.9-5.7.7z"/><path d="M19.3 11.2c-1-2 .1-4.1 2.2-4 1-2.1 3.9-1.2 3.9.9 2.1 1 1 4-1 4.1-1.1 2-4 1-5.1-1z"/><path d="M13 8.4c-1-2 .9-4.1 3-3.1 2-1 4 1 3 3.1 1 2-1 3.4-3 3.1-2.1 1-4-1.1-3-3.1z"/></g>`
};
const ico = (p, cls) => `<svg viewBox="0 0 32 32" aria-hidden="true"${cls ? ` class="${cls}"` : ""}>${ICON[p] || ICON.yesillik}</svg>`;
const PRODUCTS = ["cilek", "domates", "yesillik", "fasulye", "maydanoz"];
const IMG = { cilek: "strawberries.jpg", domates: "tomatoes.jpg", yesillik: "greens.jpg", fasulye: "green-beans.jpg", maydanoz: "parsley.jpg" };

/* Demo verisi: kurgusal bahçeler, Ankara çevresi */
const SEED = [
  { id: "dikmen-cilek", p: "cilek", farm: "Dikmen Vadisi Bahçesi", who: "Ayşe Kaya", m: 300, st: "bol", kg: 18, upd: 12, img: "strawberries.jpg", price: [90, 160, 280], lat: 39.8892, lng: 32.8461, gate: { tr: "Vadi yolu 14, yeşil bahçe kapısı", en: "Vadi Rd 14, green garden gate" }, note: { tr: "Kasalar kapının yanında. Dalında yemek serbest!", en: "Crates by the gate. Tasting on the plant is free!" }, slots: [["10:00–11:00", 6, 2], ["11:00–12:00", 6, 5], ["16:00–17:00", 6, 6], ["17:00–18:00", 6, 6]] },
  { id: "incek-domates", p: "domates", farm: "İncek Bostanı", who: "Mehmet Demir", m: 850, st: "az", kg: 9, upd: 34, img: "tomatoes.jpg", price: [70, 120, 210], lat: 39.8270, lng: 32.7395, gate: { tr: "Bostan sokak sonu, ahşap kapı", en: "End of Bostan St, wooden gate" }, note: { tr: "Domatesleri saplarıyla koparın lütfen.", en: "Please pick tomatoes with the stem." }, slots: [["09:00–10:00", 4, 1], ["17:00–18:00", 4, 3]] },
  { id: "oran-yesillik", p: "yesillik", farm: "Oran Hobi Bahçeleri", who: "Zeynep Arslan", m: 1200, st: "bol", kg: 25, upd: 5, img: "greens.jpg", price: [45, 80, 140], lat: 39.8550, lng: 32.8290, gate: { tr: "Parsel 7, mavi tabela", en: "Plot 7, blue sign" }, note: { tr: "Makas ve poşet bizden.", en: "Scissors and bags provided." }, slots: [["08:00–09:00", 8, 8], ["18:00–19:00", 8, 4]] },
  { id: "golbasi-fasulye", p: "fasulye", farm: "Gölbaşı Ekoloji Çiftliği", who: "Hasan ve Elif Yıldız", m: 4800, st: "bol", kg: 40, upd: 58, img: "green-beans.jpg", price: [60, 110, 190], lat: 39.7920, lng: 32.8060, gate: { tr: "Mogan yolu 3. km, çiftlik tabelası", en: "Mogan road km 3, farm sign" }, note: { tr: "Otopark girişte. Çocuklar için gölgelik var.", en: "Parking at the entrance. Shaded area for kids." }, slots: [["10:00–12:00", 10, 7], ["14:00–16:00", 10, 10]] },
  { id: "mogan-cilek", p: "cilek", farm: "Mogan Çilek Tarlası", who: "Kemal Öz", m: 6500, st: "son", kg: 3, upd: 20, img: "strawberries-2.jpg", price: [85, 150, 260], lat: 39.7760, lng: 32.7900, gate: { tr: "Göl kenarı, sarı kapı", en: "Lakeside, yellow gate" }, note: { tr: "Son sıralar kaldı, erken gelin.", en: "Last rows left, come early." }, slots: [["09:00–10:00", 5, 1]] }
];
const FARMS = [
  { id: "golbasi", name: "Gölbaşı Ekoloji Çiftliği", who: "Hasan ve Elif Yıldız", km: 4.8, img: "farm-sunrise.jpg", items: ["domates", "fasulye", "yesillik", "maydanoz", "kabak", "salatalik"] },
  { id: "incek", name: "İncek Bostanı", who: "Mehmet Demir", km: 0.85, img: "farm-anatolia.jpg", items: ["domates", "biber", "yesillik", "maydanoz", "patlican", "fasulye"] }
];
const ITEM = { domates: ["Domates", "Tomatoes"], fasulye: ["Taze fasulye", "Green beans"], yesillik: ["Yeşillik demeti", "Greens bunch"], maydanoz: ["Maydanoz", "Parsley"], kabak: ["Kabak", "Courgette"], salatalik: ["Salatalık", "Cucumber"], biber: ["Biber", "Peppers"], patlican: ["Patlıcan", "Aubergine"], pirasa: ["Pırasa", "Leek"], havuc: ["Havuç", "Carrot"] };
const ALT = ["pirasa", "havuc", "biber", "kabak", "salatalik", "patlican"];
const BOXP = [350, 520, 750];

const fresh = () => ({ lang: "tr", favs: ["dikmen-cilek"], tickets: [], credit: 0, notifs: [], sub: null, prefs: { products: ["cilek", "domates", "yesillik"], radius: 2000, mode: "instant", quiet: true }, mine: [], demoHidden: false, district: "", sold: {} });
let S = fresh();
try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(fresh(), JSON.parse(raw)); } catch (e) {}
const qs = new URLSearchParams(location.search).get("lang");
if (qs === "en" || qs === "tr") S.lang = qs;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

const $ = (id) => document.getElementById(id);
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const t = (k, vars) => { let s = (T[S.lang] && T[S.lang][k]) || T.tr[k] || k; if (vars) for (const v in vars) s = s.split("{" + v + "}").join(vars[v]); return s; };
const cap = (x) => x.charAt(0).toLocaleUpperCase(S.lang === "tr" ? "tr-TR" : "en-GB") + x.slice(1);
const L = (o) => (o && typeof o === "object" ? o[S.lang] || o.tr : o);
const tl = (n) => (S.lang === "tr" ? n.toLocaleString("tr-TR") + " ₺" : "₺" + n.toLocaleString("en-GB"));
const dist = (m) => (m < 1000 ? m + " m" : (m / 1000).toLocaleString(S.lang === "tr" ? "tr-TR" : "en-GB", { maximumFractionDigits: 1 }) + " km");
const live = (msg) => { $("live").textContent = ""; setTimeout(() => { $("live").textContent = msg; }, 30); };

function listings() {
  const all = S.mine.concat(SEED);
  return all.map((l) => {
    const sold = S.sold[l.id] || {};
    return Object.assign({}, l, { kg: Math.max(0, l.kg - (sold.kg || 0)), slots: l.slots.map((s, i) => [s[0], s[1], Math.max(0, s[2] - ((sold.slots || {})[i] || 0))]) });
  }).filter((l) => !l.closed);
}
const byId = (id) => listings().find((l) => l.id === id);

function qr(code) {
  let h = 0; for (const c of code) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const n = 25, cells = [];
  const finder = (x, y) => { cells.push(`<rect x="${x}" y="${y}" width="7" height="7"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3"/>`); };
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const inF = (x < 8 && y < 8) || (x > 16 && y < 8) || (x < 8 && y > 16);
    if (inF) continue;
    h = (h * 1103515245 + 12345) >>> 0;
    if ((h >>> 16) & 1) cells.push(`<rect x="${x}" y="${y}" width="1" height="1"/>`);
  }
  finder(0, 0); finder(18, 0); finder(0, 18);
  return `<svg class="qr" viewBox="0 0 25 25" role="img" aria-label="${esc(t("demoQr"))} ${esc(code)}" shape-rendering="crispEdges"><g fill="#1A2E1C">${cells.join("")}</g></svg>`;
}

/* ---------- Görünümler ---------- */
function card(l, big) {
  const favOn = S.favs.includes(l.id);
  const d = dist(l.m), sp = d.split(" ");
  const stamp = l.mineFlag ? `<span class="stamp mine">${esc(t("yourGarden"))}</span>` : `<span class="stamp"><span>${esc(sp[0])}<small>${esc(sp[1] || "")}</small></span></span>`;
  return `<article class="hcard${big ? " big" : ""}">
    <a class="cardlink" href="#h-${esc(l.id)}">
      <div class="photo"><img src="./img/${esc(l.img)}" alt="" loading="lazy" width="1200" height="900"/>${stamp}
        <span class="tag">${esc(t("P_" + l.p))}<small>${esc(t("from", { p: tl(l.price[0]) }))}</small></span></div>
      <div class="body">
        <p class="name">${ico(l.p)}${esc(l.mineFlag ? t("yourGarden") : l.farm)}</p>
        <p class="meta">${esc(t("updated", { who: l.who.split(" ")[0], m: l.upd }))}</p>
        <span class="status ${l.st === "az" ? "low" : l.st === "son" ? "last" : ""}"><i aria-hidden="true"></i>${esc(t("st_" + l.st))}, ${esc(t("left", { kg: l.kg }))}</span>
      </div>
    </a>
    <button class="fav" type="button" data-fav="${esc(l.id)}" aria-pressed="${favOn}" aria-label="${esc(t("fav"))}: ${esc(l.farm)}"><svg viewBox="0 0 24 24" fill="${favOn ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.6c-4.9-3.3-8.4-6.5-8.4-10.6 0-2.7 2-4.7 4.5-4.7 1.7 0 3 .9 3.9 2.3.9-1.4 2.2-2.3 3.9-2.3 2.5 0 4.5 2 4.5 4.7 0 4.1-3.5 7.3-8.4 10.6z"/></svg></button>
  </article>`;
}

let filter = "all";
function viewNear() {
  const ls = listings().filter((l) => filter === "all" || l.p === filter).sort((a, b) => a.m - b.m);
  const inR = ls.filter((l) => l.m <= S.prefs.radius), out = ls.filter((l) => l.m > S.prefs.radius);
  const top = S.notifs.find((n) => !n.read);
  const banner = top ? `<a class="banner" href="#h-${esc(top.id)}">${ico(top.p)}<span><b>${esc(notifText(top).title)}</b><span>${esc(notifText(top).sub)}</span></span></a>` : "";
  const chips = ["all"].concat(PRODUCTS).map((p) => `<button class="chip${p === "all" ? " noicon" : ""}" type="button" data-filter="${p}" aria-pressed="${filter === p}">${p === "all" ? esc(t("all")) : ico(p) + esc(t("P_" + p))}</button>`).join("");
  return `${banner}<h2>${esc(t("nearTitle"))}</h2><p class="lede">${esc(t("nearLede"))}</p>
    <div class="chips" role="group" aria-label="${esc(t("products"))}">${chips}</div>
    ${ls.length ? "" : `<p class="empty">${esc(t("emptyFeed"))}</p>`}
    ${inR.length ? `<h3>${esc(t("inRadius", { r: dist(S.prefs.radius) }))}</h3>${card(inR[0], true)}${inR.length > 1 ? `<div class="grid2 mt24">${inR.slice(1).map((l) => card(l)).join("")}</div>` : ""}` : ""}
    ${out.length ? `<h3>${esc(t("further"))}</h3><div class="grid2">${out.map((l) => card(l)).join("")}</div>` : ""}
    <a class="btn ghost mt24" href="#ciftci">${esc(t("farmerMode"))}</a>
    ${footer()}`;
}
function notifText(n) {
  const l = byId(n.id) || SEED.find((s) => s.id === n.id) || S.mine.find((s) => s.id === n.id);
  if (!l) return { title: "", sub: "" };
  return { title: cap(t("notifTitle", { d: dist(l.m), p: t("p_" + l.p) })), sub: t("notifSub", { f: l.farm, kg: l.kg, p: tl(l.price[0]) }) };
}
function footer() {
  return `<p class="foot"><a href="./hakkinda/">${esc(t("about"))}</a><a href="./kendin-topla/">${esc(t("how"))}</a><a href="./pazar-kutusu/">${esc(t("boxInfo"))}</a><a href="./ciftciler-icin/">${esc(t("forFarmers"))}</a><a href="./hakkinda/#yasal">${esc(t("legal"))}</a><br>${esc(t("foot"))}</p>`;
}

function viewDetail(l) {
  if (!l) return `<p class="err">${esc(t("soldOut"))}</p>`;
  const sizes = ["S", "M", "L"].map((s, i) => `<input type="radio" name="size" id="sz${s}" value="${i}" ${i === 1 ? "checked" : ""}><label for="sz${s}">${esc(t("basket" + s))}<b class="nw">${esc(tl(l.price[i]))}</b><span>${esc(t("basket" + s + "n"))}</span></label>`).join("");
  const firstOpen = l.slots.findIndex((s) => s[2] > 0);
  const slots = l.slots.map((s, i) => `<input type="radio" name="slot" id="sl${i}" value="${i}" ${s[2] === 0 ? "disabled" : ""} ${i === firstOpen ? "checked" : ""}><label for="sl${i}">${esc(s[0])}<span>${s[2] ? esc(t("slotLeft", { n: s[2] })) : esc(t("full"))}</span></label>`).join("");
  const off = firstOpen < 0 || l.kg <= 0;
  return `<div class="hero"><img src="./img/${esc(l.img)}" alt="" width="1200" height="825"/><span class="tag">${esc(t("P_" + l.p))}<small>${esc(t("from", { p: tl(l.price[0]) }))}</small></span></div>
    <div class="row"><h3 class="ptitle">${ico(l.p)}${esc(t("P_" + l.p))}</h3><span class="price big">${esc(dist(l.m))} ${esc(t("away"))}</span></div>
    <span class="status ${l.st === "az" ? "low" : l.st === "son" ? "last" : ""}"><i aria-hidden="true"></i>${esc(t("st_" + l.st))}, ${esc(t("left", { kg: l.kg }))}</span><p class="meta">${esc(t("updated", { who: l.who.split(" ")[0], m: l.upd }))}</p>
    <div class="panel mt16"><div class="farmer"><span class="avatar" aria-hidden="true">${esc(l.who.charAt(0))}</span><div><b>${esc(l.farm)}</b><p class="meta">${esc(t("farmer"))}: ${esc(l.who)}</p></div></div>
      <p class="handnote">“${esc(L(l.note))}”</p><span class="badge">${esc(t("vegan"))}</span></div>
    <form id="buy" novalidate>
      <fieldset><legend>${esc(t("basket"))}</legend><div class="seg">${sizes}</div></fieldset>
      <fieldset><legend>${esc(cap(t("today")))}, ${esc(t("slot").toLocaleLowerCase(S.lang === "tr" ? "tr-TR" : "en-GB"))}</legend><div class="seg slots">${slots}</div></fieldset>
      <p class="ok">${esc(t("guarantee"))}</p><p class="note">${esc(t("escrow"))}</p>
      ${S.credit ? `<p class="fine">${esc(t("walletCredit", { c: tl(S.credit) }))}</p>` : ""}
      <label class="check" id="consent-row"><input type="checkbox" id="consent" aria-describedby="consent-err" ${off ? "disabled" : ""}><span>${esc(t("consent"))}</span></label><p class="fine"><a class="textlink" href="./hakkinda/#yasal">${esc(t("legalLink"))}</a></p>
      <p class="err" id="consent-err" role="alert" hidden></p>
      <button class="btn" id="paybtn" type="submit" ${off ? "disabled" : ""}>${esc(off ? t("soldOut") : t("pay", { p: tl(l.price[1]) }))}</button>
      <p class="fine">${esc(t("payNote"))}</p>
    </form>`;
}

function viewTicket(k) {
  if (!k) return `<p class="empty">${esc(t("noTickets"))}</p>`;
  const l = SEED.concat(S.mine).find((x) => x.id === k.id) || {};
  const ap = `https://maps.apple.com/?daddr=${l.lat},${l.lng}`, gm = `https://www.google.com/maps/dir/?api=1&destination=${l.lat},${l.lng}`;
  const stCls = k.status === "active" ? "ok" : k.status === "used" ? "note" : "warn";
  return `<div class="ticket">
      <p class="fine mt0">${esc(t("ticket"))}, ${esc(t(k.status).toLocaleLowerCase(S.lang === "tr" ? "tr-TR" : "en-GB"))}</p>
      ${qr(k.code)}<code>${esc(k.code)}</code><p class="fine">${esc(t("showGate"))}</p>
      <div class="tline"><span>${esc(t("P_" + l.p))}</span><b>${esc(t("basket" + "SML"[k.size]))}</b></div>
      <div class="tline"><span>${esc(t("slot"))}</span><b>${esc(t("today"))} ${esc(k.slot)}</b></div>
      <div class="tline"><span>${esc(l.farm || "")}</span><b>${esc(tl(k.paid))}</b></div>
      <div class="tline"><span>${esc(t("gate"))}</span><b>${esc(L(l.gate) || "")}</b></div>
    </div>
    <h3>${esc(t("directions"))}</h3>
    <div class="split"><a class="btn dark" href="${ap}" target="_blank" rel="noopener">${esc(t("apple"))}</a><a class="btn ghost" href="${gm}" target="_blank" rel="noopener">${esc(t("google"))}</a></div>
    <p class="${stCls}">${esc(k.status === "active" ? t("escrow") : k.status === "used" ? t("scanned") : t("refundedMsg", { p: tl(k.paid) }))}</p>
    ${k.status === "active" ? `<button class="btn" type="button" data-scan="${esc(k.code)}">${esc(t("scan"))}</button>
      <button class="btn ghost" type="button" data-share="${esc(k.code)}">${esc(t("share"))}</button>
      <button class="btn danger" type="button" data-refund="${esc(k.code)}">${esc(t("refund"))}</button>` : ""}`;
}

function viewTickets() {
  const act = S.tickets.filter((k) => k.status === "active"), past = S.tickets.filter((k) => k.status !== "active");
  const row = (k) => { const l = SEED.concat(S.mine).find((x) => x.id === k.id) || {}; return `<a class="panel cardlink" href="#bilet-${esc(k.code)}"><div class="row"><b>${esc(t("P_" + l.p))}, ${esc(l.farm || "")}</b><span class="badge m0">${esc(t(k.status))}</span></div><p class="meta">${esc(cap(t("today")))} ${esc(k.slot)}, ${esc(tl(k.paid))}</p></a>`; };
  return `<h2>${esc(t("tickets"))}</h2>${S.credit ? `<p class="ok">${esc(t("walletCredit", { c: tl(S.credit) }))}</p>` : ""}
    ${S.tickets.length ? "" : `<p class="empty">${esc(t("noTickets"))}</p><a class="btn" href="#yakin">${esc(t("goNear"))}</a>`}
    ${act.length ? `<h3>${esc(t("active"))}</h3><div class="stack">${act.map(row).join("")}</div>` : ""}
    ${past.length ? `<h3>${esc(t("past"))}</h3><div class="stack">${past.map(row).join("")}</div>` : ""}${footer()}`;
}

function nextTimes(now) {
  const d = new Date(now), day = d.getDay();
  const fri = new Date(d); fri.setDate(d.getDate() + ((5 - day + 7) % 7)); fri.setHours(21, 0, 0, 0);
  const sun = new Date(d); sun.setDate(d.getDate() + ((7 - day) % 7)); sun.setHours(12, 0, 0, 0);
  if (sun < d) sun.setDate(sun.getDate() + 7);
  let locked = false;
  if (fri < d || (day === 6) || (day === 0 && d < sun)) { locked = true; }
  const cut = new Date(fri); if (cut < d) cut.setDate(cut.getDate() + 7);
  return { cut, sun, locked };
}
function left(ms) { const m = Math.max(0, Math.floor(ms / 60000)); const d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), mm = m % 60; return (d ? d + " " + t("days") + " " : "") + h + " " + t("hours") + " " + mm + " " + t("mins"); }
let boxDraft = { farm: "golbasi", size: 1, plan: "weekly" }, cancelAsk = false;
function viewBox() {
  const name = (k) => (ITEM[k] || [k, k])[S.lang === "tr" ? 0 : 1];
  if (!S.sub) {
    const f = FARMS.find((x) => x.id === boxDraft.farm);
    const farms = FARMS.map((x) => `<input type="radio" name="bfarm" id="bf-${x.id}" value="${x.id}" ${x.id === boxDraft.farm ? "checked" : ""}><label for="bf-${x.id}">${esc(x.name)}<span>${esc(x.who)}, ${esc(dist(Math.round(x.km * 1000)))}</span></label>`).join("");
    const sizes = ["S", "M", "L"].map((s, i) => `<input type="radio" name="bsize" id="bs${s}" value="${i}" ${i === boxDraft.size ? "checked" : ""}><label for="bs${s}">${esc(t("size" + s))}<b class="nw">${esc(tl(BOXP[i]))}</b><span>${esc(t("size" + s + "n"))}</span></label>`).join("");
    const plans = [["weekly", "weeklyN"], ["flex", "flexN"]].map(([p, n]) => `<input type="radio" name="bplan" id="bp-${p}" value="${p}" ${p === boxDraft.plan ? "checked" : ""}><label for="bp-${p}">${esc(t(p))}<span>${esc(t(n))}</span></label>`).join("");
    const items = f.items.slice(0, 3 + boxDraft.size * 1 + 1);
    return `<div class="hero"><img src="./img/${esc(f.img)}" alt="" width="1200" height="750"/></div><h2>${esc(t("boxTitle"))}</h2><p class="lede">${esc(t("boxLede"))}</p>
      <form id="boxform" novalidate>
        <fieldset><legend>${esc(t("pickFarm"))}</legend><div class="seg">${farms}</div></fieldset>
        <fieldset><legend>${esc(t("size"))}</legend><div class="seg">${sizes}</div></fieldset>
        <fieldset><legend>${esc(t("plan"))}</legend><div class="seg">${plans}</div></fieldset>
        <h3>${esc(t("defaultBox"))}</h3><div class="panel">${items.map((k) => `<div class="boxitem"><span>${esc(name(k))}</span></div>`).join("")}</div>
        <p class="note">${esc(t("cutoffAt"))}. ${esc(t("delWindow", { d: nextTimes(Date.now()).sun.toLocaleDateString(S.lang === "tr" ? "tr-TR" : "en-GB", { day: "numeric", month: "long" }) }))}</p>
        <label class="check" id="bconsent-row"><input type="checkbox" id="bconsent" aria-describedby="bconsent-err"><span>${esc(t("boxConsent"))}</span></label><p class="fine"><a class="textlink" href="./hakkinda/#yasal">${esc(t("legalLink"))}</a></p>
        <p class="err" id="bconsent-err" role="alert" hidden></p>
        <button class="btn" id="bstart" type="submit">${esc(boxDraft.plan === "weekly" ? t("subscribe", { p: tl(BOXP[boxDraft.size]) }) : t("order", { p: tl(BOXP[boxDraft.size]) }))}</button>
        <p class="fine">${esc(t("payNote"))}</p>
      </form>${footer()}`;
  }
  const sub = S.sub, f = FARMS.find((x) => x.id === sub.farm), nt = nextTimes(Date.now());
  const date = nt.sun.toLocaleDateString(S.lang === "tr" ? "tr-TR" : "en-GB", { day: "numeric", month: "long" });
  const state = sub.cancelled ? `<p class="warn">${esc(t("cancelled"))}</p>` : sub.paused ? `<p class="warn">${esc(t("paused"))}</p>` : sub.skip ? `<p class="warn">${esc(t("skipped"))}</p>` : "";
  const editable = !nt.locked && !sub.cancelled && !sub.paused && !sub.skip;
  return `<h2>${esc(t("boxTitle"))}</h2>
    <div class="panel"><div class="farmer"><span class="avatar" aria-hidden="true">${esc(f.who.charAt(0))}</span><div><b>${esc(f.name)}</b><p class="meta">${esc(t("size" + "SML"[sub.size]))} kutu, ${esc(tl(BOXP[sub.size]))}, ${esc(t(sub.plan).toLocaleLowerCase(S.lang === "tr" ? "tr-TR" : "en-GB"))}</p></div></div></div>
    ${state}
    ${sub.cancelled ? `<button class="btn" type="button" id="bnew">${esc(t("subscribe", { p: tl(BOXP[sub.size]) }))}</button>` : `
    <h3>${esc(t("nextDelivery"))}</h3><p class="mt0"><b>${esc(t("delWindow", { d: date }))}</b></p>
    <p class="${nt.locked ? "warn" : "note"}">${nt.locked ? esc(t("locked")) : `${esc(t("cutoff"))}: <span class="count" id="countdown">${esc(left(nt.cut - Date.now()))}</span>. ${esc(t("cutoffAt"))}`}</p>
    <h3>${esc(t("defaultBox"))}</h3><div class="panel">${sub.items.map((k, i) => `<div class="boxitem"><span>${esc(name(k))}</span>${editable ? `<button class="textlink" type="button" data-swap="${i}" aria-label="${esc(t("swap"))}: ${esc(name(k))}">${esc(t("swap"))}</button>` : ""}</div>`).join("")}</div>
    <button class="btn ${sub.skip ? "" : "ghost"}" type="button" id="bskip">${esc(sub.skip ? t("unskip") : t("skip"))}</button>
    <div class="split"><button class="btn ghost" type="button" id="bpause">${esc(sub.paused ? t("resume") : t("pause"))}</button>
    ${cancelAsk ? `<button class="btn danger" type="button" id="bcancel2">${esc(t("cancelSure"))}</button>` : `<button class="btn danger" type="button" id="bcancel">${esc(t("cancel"))}</button>`}</div>
    ${cancelAsk ? `<button class="btn ghost" type="button" id="bkeep">${esc(t("keep"))}</button>` : ""}`}${footer()}`;
}

function viewProfile() {
  const chips = PRODUCTS.map((p) => `<button class="chip" type="button" data-pref="${p}" aria-pressed="${S.prefs.products.includes(p)}">${ico(p)}${esc(t("P_" + p))}</button>`).join("");
  const modes = [["instant", "instantN"], ["digest", "digestN"]].map(([m, n]) => `<input type="radio" name="pmode" id="pm-${m}" value="${m}" ${S.prefs.mode === m ? "checked" : ""}><label for="pm-${m}">${esc(t(m))}<span>${esc(t(n))}</span></label>`).join("");
  const langs = [["tr", "Türkçe"], ["en", "English"]].map(([c, n]) => `<input type="radio" name="plang" id="pl-${c}" value="${c}" ${S.lang === c ? "checked" : ""}><label for="pl-${c}">${n}</label>`).join("");
  return `<h2>${esc(t("profile"))}</h2><div class="panel"><div class="farmer"><span class="avatar" aria-hidden="true">M</span><div><b>${esc(t("guest"))}</b><p class="meta">${esc(S.district || t("loc"))}</p></div></div></div>
    <fieldset><legend>${esc(t("lang"))}</legend><div class="seg">${langs}</div></fieldset>
    <h3>${esc(t("notifs"))}</h3>
    <p class="fine mt0">${esc(t("products"))}</p><div class="chips wrap" role="group" aria-label="${esc(t("products"))}">${chips}</div>
    <label class="l" for="rad">${esc(t("radius"))}: <span id="radv">${esc(dist(S.prefs.radius))}</span></label>
    <input type="range" id="rad" min="250" max="5000" step="250" value="${S.prefs.radius}" aria-valuetext="${esc(dist(S.prefs.radius))}">
    <fieldset><legend>${esc(t("delivery"))}</legend><div class="seg">${modes}</div></fieldset>
    <label class="switch"><span>${esc(t("quiet"))}</span><input type="checkbox" id="quiet" ${S.prefs.quiet ? "checked" : ""}></label>
    <button class="btn dark" type="button" id="push">${esc(t("enablePush"))}</button><p id="pushmsg" role="status"></p>
    <a class="btn mt24" href="#ciftci">${esc(t("farmerMode"))}</a>
    <button class="btn ghost" type="button" id="reset">${esc(t("reset"))}</button>${footer()}`;
}

let fDraft = { p: "", r: 1000, kg: 10, cap: 6, price: [80, 140, 240], slots: [1, 2], note: "" };
const SLOTS = ["08:00–09:00", "10:00–11:00", "12:00–13:00", "16:00–17:00", "18:00–19:00"];
const reachN = (r) => Math.max(3, Math.round(Math.PI * (r / 1000) ** 2 * 76));
function radiusSvg(r) {
  const R = 20 + (r / 3000) * 100;
  const dots = []; let h = 7;
  for (let i = 0; i < 60; i++) { h = (h * 9301 + 49297) % 233280; const a = (h / 233280) * Math.PI * 2; h = (h * 9301 + 49297) % 233280; const d = Math.sqrt(h / 233280) * 128; const x = 140 + Math.cos(a) * d, y = 140 + Math.sin(a) * d; dots.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" fill="${d <= R ? "#C46A2B" : "#B9C4B5"}"/>`); }
  return `<svg class="radius" viewBox="0 0 280 280" aria-hidden="true"><rect width="280" height="280" rx="20" fill="#EAF3E4"/><circle cx="140" cy="140" r="${R.toFixed(1)}" fill="rgba(47,107,79,.14)" stroke="#2F6B4F" stroke-width="2" stroke-dasharray="6 5"/>${dots.join("")}<circle cx="140" cy="140" r="9" fill="#1A2E1C"/><path d="M140 129c3 2 4.5 4.6 4 7.4-2-.6-3.4-2-4-3.8-.6 1.8-2 3.2-4 3.8-.5-2.8 1-5.4 4-7.4z" fill="#C5E1A5"/></svg>`;
}
function viewFarmer() {
  const chips = PRODUCTS.map((p) => `<button class="chip" type="button" data-fp="${p}" aria-pressed="${fDraft.p === p}">${ico(p)}${esc(t("P_" + p))}</button>`).join("");
  const slots = SLOTS.map((s, i) => `<button class="chip" type="button" data-fs="${i}" aria-pressed="${fDraft.slots.includes(i)}">${s}</button>`).join("");
  const mine = S.mine.filter((m) => !m.closed);
  return `<p class="lede">${esc(t("fLede"))}</p>
    <h3>${esc(t("fStep1"))}</h3><div class="chips wrap" role="group" aria-label="${esc(t("fStep1"))}">${chips}</div>
    <h3>${esc(t("fStep2"))}</h3><div id="radbox">${radiusSvg(fDraft.r)}</div>
    <p class="reach" id="reach">${esc(t("reach", { n: reachN(fDraft.r) }))}</p><p class="fine center">${esc(t("reachNote"))}</p>
    <label class="l" for="frad">${esc(t("radius"))}: <span id="fradv">${esc(dist(fDraft.r))}</span></label>
    <input type="range" id="frad" min="250" max="3000" step="250" value="${fDraft.r}" aria-valuetext="${esc(dist(fDraft.r))}">
    <h3>${esc(t("fStep3"))}</h3>
    <div class="split"><div><label class="l" for="fkg">${esc(t("kg"))}</label><input type="number" id="fkg" inputmode="numeric" min="1" value="${fDraft.kg}"></div>
    <div><label class="l" for="fcap">${esc(t("cap"))}</label><input type="number" id="fcap" inputmode="numeric" min="1" value="${fDraft.cap}"></div></div>
    <fieldset><legend>${esc(t("prices"))}</legend><div class="split three">${["S", "M", "L"].map((s, i) => `<div><label class="l mt0" for="fpr${i}">${esc(t("basket" + s))}</label><input type="number" id="fpr${i}" inputmode="numeric" min="1" value="${fDraft.price[i]}"></div>`).join("")}</div></fieldset>
    <p class="fine">${esc(t("slots"))}</p><div class="chips wrap" role="group" aria-label="${esc(t("slots"))}">${slots}</div>
    <label class="l" for="fnote">${esc(t("note"))}</label><input type="text" id="fnote" placeholder="${esc(t("notePh"))}" value="${esc(fDraft.note)}">
    <p id="fmsg" role="status"></p>
    <button class="btn" type="button" id="fpub">${esc(t("publish"))}</button>
    ${mine.length ? `<h3>${esc(t("myListings"))}</h3><div class="stack">${mine.map((m) => `<div class="panel"><div class="row"><b>${esc(t("P_" + m.p))}, ${esc(dist(m.r))}</b><span class="price">${esc(tl(m.price[0]))}+</span></div><button class="btn ghost" type="button" data-close="${esc(m.id)}">${esc(t("markDone"))}</button></div>`).join("")}</div>` : ""}`;
}

function viewNotifs() {
  if (!S.notifs.length) return `<p class="empty">${esc(t("noNotifs"))}</p>`;
  return `<div class="stack">${S.notifs.map((n) => { const x = notifText(n); return `<a class="panel cardlink" href="#h-${esc(n.id)}"><b>${esc(x.title)}</b><p class="meta">${esc(x.sub)}</p></a>`; }).join("")}</div>`;
}
function viewLoc() {
  return `<p class="lede">${esc(t("locLede"))}</p><button class="btn" type="button" id="gps">${esc(t("useGps"))}</button><p id="gpsmsg" role="status"></p>
    <label class="l" for="dist">${esc(t("district"))}</label><input type="text" id="dist" autocomplete="address-level2" value="${esc(S.district)}" placeholder="Çankaya, Ankara">
    <button class="btn ghost" type="button" id="distsave">${esc(t("save"))}</button>`;
}

/* ---------- Yönlendirme ---------- */
let lastTab = "yakin", timer = null, opener = null, openerSel = null;
function render() {
  const h = (location.hash || "#yakin").slice(1);
  document.documentElement.lang = S.lang;
  document.querySelectorAll("[data-t]").forEach((el) => { el.textContent = t(el.dataset.t); });
  $("lang").textContent = S.lang === "tr" ? "EN" : "TR";
  $("lang").setAttribute("aria-label", S.lang === "tr" ? "Switch to English" : "Türkçeye geç"); $("lang").setAttribute("lang", S.lang === "tr" ? "en" : "tr");
  $("loc-text").textContent = S.district || t("loc"); $("loc-btn").textContent = t("locBtn");
  $("demo").hidden = S.demoHidden; $("demo-text").textContent = t("demo");
  const unread = S.notifs.filter((n) => !n.read).length;
  $("bell-dot").hidden = !unread; $("bell-dot").textContent = unread;
  const act = S.tickets.filter((k) => k.status === "active").length;
  $("tix-dot").hidden = !act; $("tix-dot").textContent = act;
  clearInterval(timer);

  const bg = [document.querySelector(".skip"), document.querySelector(".top"), $("main"), document.querySelector(".tabbar")];
  const sheet = (title, html) => {
    if ($("sheet").hidden && document.activeElement && document.activeElement !== document.body) { opener = document.activeElement; openerSel = opener.id ? "#" + opener.id : opener.getAttribute("href") ? `[href="${opener.getAttribute("href")}"]` : null; }
    bg.forEach((el) => el.setAttribute("inert", "")); $("sheet-title").textContent = title; $("sheet-body").innerHTML = html; $("sheet").hidden = false; $("sheet-body").scrollTop = 0; $("sheet-back").focus();
  };
  if (h.startsWith("h-")) { const l = byId(h.slice(2)); sheet(l ? l.farm : t("soldOut"), viewDetail(l)); bindDetail(l); markRead(h.slice(2)); return; }
  if (h.startsWith("bilet-")) { const k = S.tickets.find((x) => x.code === h.slice(6)); sheet(t("ticket"), viewTicket(k)); return; }
  if (h === "ciftci") { sheet(t("fTitle"), viewFarmer()); bindFarmer(); return; }
  if (h === "bildirimler") { sheet(t("notifList"), viewNotifs()); S.notifs.forEach((n) => (n.read = true)); save(); $("bell-dot").hidden = true; return; }
  if (h === "konum") { sheet(t("locTitle"), viewLoc()); bindLoc(); return; }
  const wasOpen = !$("sheet").hidden;
  $("sheet").hidden = true; bg.forEach((el) => el.removeAttribute("inert"));
  const tab = ["yakin", "kutu", "biletler", "profil"].includes(h) ? h : "yakin";
  lastTab = tab;
  document.querySelectorAll(".tabbar a").forEach((a) => a.toggleAttribute("aria-current", a.dataset.tab === tab) || (a.dataset.tab === tab && a.setAttribute("aria-current", "page")));
  document.querySelectorAll(".tabbar a").forEach((a) => { if (a.dataset.tab === tab) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  const main = $("main");
  main.innerHTML = tab === "yakin" ? viewNear() : tab === "kutu" ? viewBox() : tab === "biletler" ? viewTickets() : viewProfile();
  if (tab === "kutu") bindBox();
  if (tab === "profil") bindProfile();
  if (wasOpen) { const back = opener && document.body.contains(opener) ? opener : (openerSel && document.querySelector(openerSel)); (back || $("main")).focus(); opener = null; }
  document.title = (tab === "yakin" ? "GreenPick — " + t("nearTitle") : "GreenPick — " + t({ kutu: "boxTitle", biletler: "tickets", profil: "profile" }[tab]));
}
function markRead(id) { let ch = false; S.notifs.forEach((n) => { if (n.id === id && !n.read) { n.read = true; ch = true; } }); if (ch) save(); }
function go(hash) { if (location.hash === hash) render(); else location.hash = hash; }

/* ---------- Etkileşimler ---------- */
function needConsent(box, errId, rowId) {
  const err = $(errId), row = $(rowId);
  err.textContent = t("needConsent"); err.hidden = false;
  box.setAttribute("aria-invalid", "true"); row.classList.add("missing");
  row.scrollIntoView({ block: "center", behavior: "smooth" }); box.focus({ preventScroll: true });
}
function clearConsent(box, errId, rowId) { if (box.checked) { $(errId).hidden = true; box.removeAttribute("aria-invalid"); $(rowId).classList.remove("missing"); } }
function bindDetail(l) {
  if (!l) return;
  const f = $("buy"), btn = $("paybtn"), c = $("consent");
  const price = () => l.price[+f.querySelector("[name=size]:checked").value];
  const upd = () => { const p = price(); const use = Math.min(S.credit, p); btn.textContent = t("pay", { p: tl(p - use) }) + (use ? " (" + t("credit", { c: tl(use) }) + ")" : ""); };
  f.addEventListener("change", (e) => { upd(); if (e.target === c) clearConsent(c, "consent-err", "consent-row"); }); upd();
  f.addEventListener("submit", (e) => {
    e.preventDefault(); if (btn.disabled) return;
    if (!c.checked) { needConsent(c, "consent-err", "consent-row"); return; }
    const size = +f.querySelector("[name=size]:checked").value, si = +f.querySelector("[name=slot]:checked").value;
    const p = price(), use = Math.min(S.credit, p); S.credit -= use;
    const code = "GP-" + Math.random().toString(36).slice(2, 6).toUpperCase();
    S.tickets.unshift({ code, id: l.id, size, slot: l.slots[si][0], paid: p - use, status: "active" });
    const sold = S.sold[l.id] || (S.sold[l.id] = { kg: 0, slots: {} });
    sold.kg += [1, 2, 4][size]; sold.slots[si] = (sold.slots[si] || 0) + 1;
    save(); go("#bilet-" + code);
  });
}
function bindBox() {
  const f = $("boxform");
  if (f) {
    const btn = $("bstart");
    f.addEventListener("change", (e) => {
      if (e.target.name === "bfarm") boxDraft.farm = e.target.value;
      if (e.target.name === "bsize") boxDraft.size = +e.target.value;
      if (e.target.name === "bplan") boxDraft.plan = e.target.value;
      if (e.target.id === "bconsent") { clearConsent(e.target, "bconsent-err", "bconsent-row"); return; }
      const keep = $("bconsent").checked; render(); $("bconsent").checked = keep;
      const el = document.querySelector(`[name=${e.target.name}]:checked`); if (el) el.focus();
    });
    f.addEventListener("submit", (e) => { e.preventDefault(); const bc = $("bconsent"); if (!bc.checked) { needConsent(bc, "bconsent-err", "bconsent-row"); return; } const fm = FARMS.find((x) => x.id === boxDraft.farm); S.sub = { farm: fm.id, size: boxDraft.size, plan: boxDraft.plan, items: fm.items.slice(0, 4 + boxDraft.size), skip: false, paused: false, cancelled: false }; save(); render(); live(t("boxTitle")); });
    return;
  }
  const s = S.sub;
  const cd = $("countdown");
  if (cd) timer = setInterval(() => { cd.textContent = left(nextTimes(Date.now()).cut - Date.now()); }, 30000);
  document.querySelectorAll("[data-swap]").forEach((b) => b.addEventListener("click", () => {
    const i = +b.dataset.swap, cur = s.items[i]; const opts = ALT.filter((a) => !s.items.includes(a));
    if (!opts.length) return; s.items[i] = opts[0]; save(); render();
    const name = (k) => (ITEM[k] || [k, k])[S.lang === "tr" ? 0 : 1]; live(t("swapped", { a: name(cur), b: name(opts[0]) }));
    const nb = document.querySelector(`[data-swap="${i}"]`); if (nb) nb.focus();
  }));
  const on = (id, fn) => { const el = $(id); if (el) el.addEventListener("click", () => { fn(); save(); render(); const again = $(id) || $("bskip"); if (again) again.focus(); }); };
  on("bskip", () => { s.skip = !s.skip; live(s.skip ? t("skipped") : t("unskip")); });
  on("bpause", () => { s.paused = !s.paused; });
  on("bcancel", () => { cancelAsk = true; });
  on("bkeep", () => { cancelAsk = false; });
  on("bcancel2", () => { cancelAsk = false; s.cancelled = true; live(t("cancelled")); });
  on("bnew", () => { s.cancelled = false; s.paused = false; s.skip = false; });
}
function bindProfile() {
  $("rad").addEventListener("input", (e) => { S.prefs.radius = +e.target.value; $("radv").textContent = dist(S.prefs.radius); e.target.setAttribute("aria-valuetext", dist(S.prefs.radius)); save(); });
  document.querySelectorAll("[name=pmode]").forEach((r) => r.addEventListener("change", () => { S.prefs.mode = r.value; save(); }));
  document.querySelectorAll("[name=plang]").forEach((r) => r.addEventListener("change", () => { S.lang = r.value; save(); render(); const el = $("pl-" + S.lang); if (el) el.focus(); }));
  $("quiet").addEventListener("change", (e) => { S.prefs.quiet = e.target.checked; save(); });
  $("push").addEventListener("click", askPush);
  $("reset").addEventListener("click", () => { const lang = S.lang; S = fresh(); S.lang = lang; save(); render(); live(t("resetDone")); setTimeout(seedNotif, 800); });
}
function askPush() {
  const msg = $("pushmsg"); const show = (k, cls) => { if (msg) { msg.textContent = t(k); msg.className = cls; } };
  try {
    if (!("Notification" in window)) return show("pushNA", "warn");
    Notification.requestPermission().then((p) => {
      if (p !== "granted") return show("pushNo", "warn");
      show("pushOk", "ok");
      const l = SEED[0], title = "GreenPick", body = cap(t("notifTitle", { d: dist(l.m), p: t("p_" + l.p) }));
      if (navigator.serviceWorker && navigator.serviceWorker.ready) navigator.serviceWorker.ready.then((r) => r.showNotification(title, { body, icon: "./icon-180.png", data: { url: "./#h-" + l.id } })).catch(() => { try { new Notification(title, { body }); } catch (e) {} });
      else new Notification(title, { body });
    }).catch(() => show("pushNA", "warn"));
  } catch (e) { show("pushNA", "warn"); }
}
function bindFarmer() {
  const body = $("sheet-body");
  body.querySelectorAll("[data-fp]").forEach((b) => b.addEventListener("click", () => {
    fDraft.p = b.dataset.fp; const preset = SEED.find((s) => s.p === fDraft.p); if (preset) fDraft.price = preset.price.slice();
    body.querySelectorAll("[data-fp]").forEach((x) => x.setAttribute("aria-pressed", x === b)); [0, 1, 2].forEach((i) => { $("fpr" + i).value = fDraft.price[i]; });
  }));
  body.querySelectorAll("[data-fs]").forEach((b) => b.addEventListener("click", () => {
    const i = +b.dataset.fs; fDraft.slots = fDraft.slots.includes(i) ? fDraft.slots.filter((x) => x !== i) : fDraft.slots.concat(i).sort(); b.setAttribute("aria-pressed", fDraft.slots.includes(i));
  }));
  $("frad").addEventListener("input", (e) => { fDraft.r = +e.target.value; $("fradv").textContent = dist(fDraft.r); e.target.setAttribute("aria-valuetext", dist(fDraft.r)); $("radbox").innerHTML = radiusSvg(fDraft.r); $("reach").textContent = t("reach", { n: reachN(fDraft.r) }); });
  ["fkg", "fcap"].forEach((id) => $(id).addEventListener("input", (e) => { fDraft[id.slice(1)] = Math.max(1, +e.target.value || 1); }));
  [0, 1, 2].forEach((i) => $("fpr" + i).addEventListener("input", (e) => { fDraft.price[i] = Math.max(1, +e.target.value || 1); }));
  $("fnote").addEventListener("input", (e) => { fDraft.note = e.target.value.slice(0, 140); });
  $("fpub").addEventListener("click", () => {
    const msg = $("fmsg");
    if (!fDraft.p) { msg.className = "err"; msg.textContent = t("pickProduct"); body.querySelector("[data-fp]").focus(); return; }
    const id = "benim-" + Date.now().toString(36);
    const sl = (fDraft.slots.length ? fDraft.slots : [1]).map((i) => [SLOTS[i], fDraft.cap, fDraft.cap]);
    S.mine.unshift({ id, p: fDraft.p, farm: t("yourGarden"), who: t("guest"), mineFlag: true, m: 0, r: fDraft.r, st: "bol", kg: fDraft.kg, upd: 0, img: IMG[fDraft.p], price: fDraft.price.slice(), lat: 39.9001, lng: 32.8550, gate: { tr: S.district || "Bahçe kapısı", en: S.district || "Garden gate" }, note: { tr: fDraft.note || "Hoş geldiniz!", en: fDraft.note || "Welcome!" }, slots: sl });
    save(); const n = reachN(fDraft.r); fDraft = { p: "", r: 1000, kg: 10, cap: 6, price: [80, 140, 240], slots: [1, 2], note: "" };
    render(); const m2 = $("fmsg"); m2.className = "ok"; m2.textContent = t("published", { n }); m2.scrollIntoView({ block: "center" });
  });
  body.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => {
    const m = S.mine.find((x) => x.id === b.dataset.close); if (m) m.closed = true;
    S.tickets.forEach((k) => { if (k.id === b.dataset.close && k.status === "active") { k.status = "refunded"; S.credit += 25; } });
    save(); render(); const m2 = $("fmsg"); m2.className = "ok"; m2.textContent = t("doneMsg");
  }));
}
function bindLoc() {
  $("gps").addEventListener("click", () => {
    const m = $("gpsmsg");
    try { navigator.geolocation.getCurrentPosition(() => { m.className = "ok"; m.textContent = t("gpsOk"); }, () => { m.className = "warn"; m.textContent = t("gpsNo"); }, { timeout: 8000 }); }
    catch (e) { m.className = "warn"; m.textContent = t("gpsNo"); }
  });
  $("distsave").addEventListener("click", () => { S.district = $("dist").value.trim().slice(0, 60); save(); go("#" + lastTab); });
}

document.addEventListener("click", (e) => {
  const fav = e.target.closest("[data-fav]");
  if (fav) { e.preventDefault(); const id = fav.dataset.fav; S.favs = S.favs.includes(id) ? S.favs.filter((x) => x !== id) : S.favs.concat(id); save(); fav.setAttribute("aria-pressed", S.favs.includes(id)); fav.querySelector("svg").setAttribute("fill", S.favs.includes(id) ? "currentColor" : "none"); return; }
  const fl = e.target.closest("[data-filter]");
  if (fl) { filter = fl.dataset.filter; render(); const nb = document.querySelector(`[data-filter="${filter}"]`); if (nb) nb.focus(); return; }
  const pr = e.target.closest("[data-pref]");
  if (pr) { const p = pr.dataset.pref; S.prefs.products = S.prefs.products.includes(p) ? S.prefs.products.filter((x) => x !== p) : S.prefs.products.concat(p); save(); pr.setAttribute("aria-pressed", S.prefs.products.includes(p)); return; }
  const sc = e.target.closest("[data-scan]");
  if (sc) { const k = S.tickets.find((x) => x.code === sc.dataset.scan); k.status = "used"; save(); render(); live(t("scanned")); return; }
  const rf = e.target.closest("[data-refund]");
  if (rf) { const k = S.tickets.find((x) => x.code === rf.dataset.refund); k.status = "refunded"; S.credit += k.paid + 25; save(); render(); live(t("refundedMsg", { p: tl(k.paid) })); return; }
  const sh = e.target.closest("[data-share]");
  if (sh) {
    const k = S.tickets.find((x) => x.code === sh.dataset.share), l = SEED.concat(S.mine).find((x) => x.id === k.id);
    const text = `GreenPick ${t("ticket")} ${k.code}\n${l.farm}, ${t("today")} ${k.slot}\nhttps://maps.apple.com/?daddr=${l.lat},${l.lng}`;
    const done = () => live(t("shared"));
    try { if (navigator.share) { navigator.share({ title: "GreenPick", text }).catch(() => {}); } else navigator.clipboard.writeText(text).then(done, done); } catch (err) { done(); }
  }
});
$("lang").addEventListener("click", () => { S.lang = S.lang === "tr" ? "en" : "tr"; save(); render(); $("lang").focus(); });
$("bell").addEventListener("click", () => go("#bildirimler"));
$("loc-btn").addEventListener("click", () => go("#konum"));
$("demo-x").addEventListener("click", () => { S.demoHidden = true; save(); render(); });
$("sheet-back").addEventListener("click", () => { if (history.length > 1 && document.referrer !== "x") history.back(); setTimeout(() => { if (!$("sheet").hidden) go("#" + lastTab); }, 120); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("sheet").hidden) go("#" + lastTab); });
window.addEventListener("hashchange", render);

function seedNotif() {
  if (S.notifs.some((n) => n.id === SEED[0].id)) return;
  const l = SEED[0];
  if (!S.prefs.products.includes(l.p) || l.m > S.prefs.radius) return;
  S.notifs.unshift({ id: l.id, p: l.p, read: false }); save();
  if ((location.hash || "#yakin") === "#yakin") render();
  live(notifText(S.notifs[0]).title);
}
render();
setTimeout(seedNotif, 1500);
if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js?v=gp19").catch(() => {});
}
