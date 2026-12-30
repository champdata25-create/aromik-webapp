/* AROMIK — Fragrantica data provider.
   Replaces the claude.ai "sample" capability used by the UI (index.html): window.claude.use("sample").json(prompt, {images})
   returns the same JSON schema, but the data comes from Fragrantica (search via its Algolia index, perfume pages via the
   native hidden browser) plus on-device OCR for photos. Optional AI (Gemini / Claude key in the profile) rewrites the texts.
   Everything is wrapped in one function so no global names collide with the UI script. */
(function () {
  "use strict";
  const NATIVE = !!(window.Android && typeof Android.fragLoad === "function");
  const DICT = window.AR_DICT;
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const arr = a => Array.isArray(a) ? a.filter(Boolean) : (a ? [a] : []);
  const LANG = () => { const l = document.documentElement.lang || ""; return /^ru/i.test(l) ? "ru" : /^en/i.test(l) ? "en" : "uz"; };
  const UI = k => { try { if (typeof T === "function") return T(k); } catch (e) {} return k; };
  const uiToast = m => { try { if (typeof toast === "function") toast(m); } catch (e) {} };

  /* ------------------------------------------------------------------ strings of the provider */
  const S = {
    uz: { gW: "Ayollar uchun", gM: "Erkaklar uchun", gU: "Unisex",
      L: ["Juda zaif", "Zaif", "O'rtacha", "Uzoq davom etadi", "Juda uzoq"], LH: ["30 daq – 1 soat", "1–2 soat", "3–6 soat", "7–12 soat", "12+ soat"],
      P: ["Yengil", "O'rtacha", "Kuchli", "Juda kuchli"], SH: ["Teriga yaqin turadi, deyarli iz qoldirmaydi.", "Qo'l uzunligida seziladi, yumshoq va nozik iz qoldiradi.", "2 metrgacha seziladi, atrofdagilar e'tiborini tortadi.", "Butun xonani to'ldiradi, juda kuchli iz qoldiradi."],
      seasons: ["Qish", "Bahor", "Yoz", "Kuz"], day: "Kunduzgi", night: "Kechki", dayNight: "Kunduzgi va kechki",
      occD: "Ofis va kundalik", occN: "Kechki tadbirlar", occF: "Sport va sayr", occW: "Sovuq kunlar", occS: "Romantik uchrashuvlar", occR: "Rasmiy tadbirlar",
      cau1: "Shleyfi kuchli — ofisda 1–2 purkash yetarli.", cau2: "Chidamliligi past — kun davomida qayta purkash kerak.", cau3: "Juda shirin — issiq havoda og'ir tuyulishi mumkin.", cau4: "Allergiya bo'lsa, avval bilak terisida sinab ko'ring.",
      n1: "Atirni quyoshdan uzoqda, salqin joyda saqlang.", n2: "Puls nuqtalariga (bilak, bo'yin) purkang, ishqalamang.", n3: "Namlangan teriga purkalganda ifor uzoqroq turadi.", n4: "Birinchi marta — bir purkash bilan sinab ko'ring.",
      adv1: "Uzoq davom etadi", adv2: "Kuchli shleyf", adv3: "Yuqori reyting", adv4: "Mashhur tanlov", adv5: "Universal ifor", adv6: "Yangi chiqarilgan", adv7: "Yengil kundalik", adv8: "Fragrantica tasdiqlagan",
      descT: "{name} — {brand} brendining {gender} {family} ifori{year}.{perf} Yuqori notalar: {top}; yurak notalari: {heart}; asosiy notalar: {base}.",
      descOnly: "{name} — {brand} brendining {gender} ifori{year}.{perf}",
      gW2: "ayollar uchun", gM2: "erkaklar uchun", gU2: "unisex", yearT: ", {y}-yilda chiqarilgan", perfT: " Parfumer: {p}.", and: " va ",
      stats: "Fragrantica reytingi {r}/5 ({v} ovoz). Ovozlar bo'yicha: {g}; mavsum: {s}.", src: "Manba: Fragrantica ({v} ovoz).", alts: "Boshqa variantlar", similar: "O'xshash atirlar", noVotes: "Chidamlilik/shleyf bo'yicha ovozlar yuklanmadi.",
      notFound: "Fragrantica bazasida mos atir topilmadi. Atir nomini qidiruvga yozib ko'ring.", ocrFail: "Suratdan yozuv o'qilmadi. Flakon old tomonini yorug'da, yaqindan suratga oling.",
      fragFail: "Fragrantica sahifasi yuklanmadi. Internetni tekshirib, qayta urinib ko'ring.", busy: "Oldingi so'rov hali tugamadi — biroz kuting.",
      act: "Faollashtirish", notPaid: "AI xizmati uchun to'lov qilinmagan", actT: "Atirlarni aniqlash va tahlil qilish faqat faollashtirilgan qurilmada ishlaydi. Quyidagi qurilma kodini sotuvchiga yuboring va olingan faollashtirish kodini kiriting.", actState: "Faollashtirish holati", actYes: "faol", actNo: "to'lov qilinmagan", actPend: "kutilmoqda", later: "Keyinroq", check: "Tekshirish", pendT: "Faollashtirish kutilmoqda", pendB: "Qurilma ro'yxatga olindi. Sotuvchi tasdiqlashi bilan ilova to'liq ishlaydi — «Tekshirish»ni bosing. Qurilma kodi:", revB: "Bu qurilma uchun to'lov tasdiqlanmagan. Sotuvchiga qurilma kodini yuboring:", offT: "Internet kerak", offB: "Faollashtirishni tekshirish uchun internetga ulaning va «Tekshirish»ni bosing. Qurilma kodi:", orCode: "yoki faollashtirish kodini kiriting", devCode: "Qurilma kodi", copy: "Nusxalash", send: "Yuborish", actPh: "Faollashtirish kodi", actBad: "Kod noto'g'ri. Qayta tekshiring.", actOk: "Faollashtirildi ✓", copied: "Nusxalandi",
      aiT: "AI tavsif (ixtiyoriy)", aiKey: "API kalit", aiProv: "Provayder", aiVision: "Suratni AI bilan aniqlash (OCR o'rniga)", aiOn: "AI tavsif va faktlar", save: "Saqlash", diag: "Diagnostika", clear: "Keshni tozalash", off: "o'chirilgan", on: "yoqilgan",
      challenge: "Fragrantica tekshiruvi — ekrandagi tasdiqni bosing" },
    ru: { gW: "Для женщин", gM: "Для мужчин", gU: "Унисекс",
      L: ["Очень слабая", "Слабая", "Средняя", "Стойкий", "Очень стойкий"], LH: ["30 мин – 1 час", "1–2 часа", "3–6 часов", "7–12 часов", "12+ часов"],
      P: ["Лёгкая", "Умеренная", "Сильная", "Очень сильная"], SH: ["Держится близко к коже, почти без следа.", "Ощущается на расстоянии руки, мягкий деликатный шлейф.", "Ощущается до 2 метров, привлекает внимание окружающих.", "Заполняет всю комнату, очень сильный шлейф."],
      seasons: ["Зима", "Весна", "Лето", "Осень"], day: "Дневной", night: "Вечерний", dayNight: "Дневной и вечерний",
      occD: "Офис и повседневно", occN: "Вечерние мероприятия", occF: "Спорт и прогулки", occW: "Холодные дни", occS: "Романтические свидания", occR: "Официальные мероприятия",
      cau1: "Сильный шлейф — в офисе достаточно 1–2 распылений.", cau2: "Низкая стойкость — в течение дня придётся обновлять.", cau3: "Очень сладкий — в жару может показаться тяжёлым.", cau4: "При склонности к аллергии сначала проверьте на запястье.",
      n1: "Храните аромат вдали от солнца, в прохладном месте.", n2: "Наносите на пульсирующие точки (запястья, шея), не растирайте.", n3: "На увлажнённой коже аромат держится дольше.", n4: "В первый раз — попробуйте одно распыление.",
      adv1: "Долгая стойкость", adv2: "Сильный шлейф", adv3: "Высокий рейтинг", adv4: "Популярный выбор", adv5: "Универсальный", adv6: "Новинка", adv7: "Лёгкий повседневный", adv8: "Подтверждено Fragrantica",
      descT: "{name} — {gender} {family} аромат бренда {brand}{year}.{perf} Верхние ноты: {top}; ноты сердца: {heart}; базовые ноты: {base}.",
      descOnly: "{name} — {gender} аромат бренда {brand}{year}.{perf}",
      gW2: "женский", gM2: "мужской", gU2: "унисекс", yearT: ", выпущен в {y} году", perfT: " Парфюмер: {p}.", and: " и ",
      stats: "Рейтинг Fragrantica {r}/5 ({v} голосов). По голосам: {g}; сезон: {s}.", src: "Источник: Fragrantica ({v} голосов).", alts: "Другие варианты", similar: "Похожие ароматы", noVotes: "Голоса по стойкости/шлейфу не загрузились.",
      notFound: "В базе Fragrantica подходящий аромат не найден. Попробуйте ввести название в поиск.", ocrFail: "Не удалось прочитать надпись на фото. Снимите лицевую сторону флакона при хорошем свете.",
      fragFail: "Страница Fragrantica не загрузилась. Проверьте интернет и повторите.", busy: "Предыдущий запрос ещё выполняется — подождите.",
      act: "Активация", notPaid: "Не оплачен ИИ", actT: "Распознавание и анализ ароматов работают только на активированном устройстве. Отправьте код устройства продавцу и введите полученный код активации.", actState: "Статус активации", actYes: "активно", actNo: "ИИ не оплачен", actPend: "ожидает", later: "Позже", check: "Проверить", pendT: "Ожидает активации", pendB: "Устройство зарегистрировано. Как только продавец подтвердит оплату, приложение заработает — нажмите «Проверить». Код устройства:", revB: "Оплата для этого устройства не подтверждена. Отправьте продавцу код устройства:", offT: "Нужен интернет", offB: "Для проверки активации подключитесь к интернету и нажмите «Проверить». Код устройства:", orCode: "или введите код активации", devCode: "Код устройства", copy: "Копировать", send: "Отправить", actPh: "Код активации", actBad: "Код неверный. Проверьте ещё раз.", actOk: "Активировано ✓", copied: "Скопировано",
      aiT: "AI-описание (опционально)", aiKey: "API-ключ", aiProv: "Провайдер", aiVision: "Распознавать фото через AI (вместо OCR)", aiOn: "AI-описание и факты", save: "Сохранить", diag: "Диагностика", clear: "Очистить кеш", off: "выкл", on: "вкл",
      challenge: "Проверка Fragrantica — нажмите подтверждение на экране" },
    en: { gW: "For women", gM: "For men", gU: "Unisex",
      L: ["Very weak", "Weak", "Moderate", "Long lasting", "Eternal"], LH: ["30 min – 1 h", "1–2 h", "3–6 h", "7–12 h", "12+ h"],
      P: ["Soft", "Moderate", "Strong", "Enormous"], SH: ["Sits close to the skin, leaves almost no trail.", "Noticed within arm's length, a soft delicate trail.", "Noticed up to 2 metres, draws attention.", "Fills the whole room, a very strong trail."],
      seasons: ["Winter", "Spring", "Summer", "Fall"], day: "Daytime", night: "Evening", dayNight: "Day and evening",
      occD: "Office and everyday", occN: "Evening events", occF: "Sport and walks", occW: "Cold days", occS: "Romantic dates", occR: "Formal events",
      cau1: "Strong sillage — 1–2 sprays are enough for the office.", cau2: "Low longevity — you will need to reapply during the day.", cau3: "Very sweet — may feel heavy in hot weather.", cau4: "If you are prone to allergies, test on the wrist first.",
      n1: "Store away from sunlight in a cool place.", n2: "Spray on pulse points (wrists, neck); don't rub.", n3: "On moisturised skin the scent lasts longer.", n4: "First time — try a single spray.",
      adv1: "Long lasting", adv2: "Strong sillage", adv3: "Highly rated", adv4: "Popular choice", adv5: "Versatile", adv6: "New release", adv7: "Light everyday", adv8: "Fragrantica verified",
      descT: "{name} is a {family} fragrance {gender} by {brand}{year}.{perf} Top notes: {top}; heart notes: {heart}; base notes: {base}.",
      descOnly: "{name} is a fragrance {gender} by {brand}{year}.{perf}",
      gW2: "for women", gM2: "for men", gU2: "for women and men", yearT: ", launched in {y}", perfT: " Perfumer: {p}.", and: " and ",
      stats: "Fragrantica rating {r}/5 ({v} votes). By votes: {g}; season: {s}.", src: "Source: Fragrantica ({v} votes).", alts: "Other matches", similar: "Similar fragrances", noVotes: "Longevity/sillage votes did not load.",
      notFound: "No matching fragrance found in the Fragrantica database. Try typing the name into search.", ocrFail: "Couldn't read the label. Shoot the front of the bottle up close in good light.",
      fragFail: "The Fragrantica page did not load. Check your connection and try again.", busy: "The previous request is still running — please wait.",
      act: "Activation", notPaid: "AI not paid for", actT: "Fragrance identification and analysis work only on an activated device. Send the device code below to the seller and enter the activation code you receive.", actState: "Activation status", actYes: "active", actNo: "AI not paid", actPend: "pending", later: "Later", check: "Check", pendT: "Awaiting activation", pendB: "The device is registered. Once the seller confirms payment the app will work — tap “Check”. Device code:", revB: "Payment for this device is not confirmed. Send the device code to the seller:", offT: "Internet required", offB: "Connect to the internet and tap “Check” to verify activation. Device code:", orCode: "or enter an activation code", devCode: "Device code", copy: "Copy", send: "Send", actPh: "Activation code", actBad: "Wrong code. Please check again.", actOk: "Activated ✓", copied: "Copied",
      aiT: "AI description (optional)", aiKey: "API key", aiProv: "Provider", aiVision: "Identify photos with AI (instead of OCR)", aiOn: "AI description and facts", save: "Save", diag: "Diagnostics", clear: "Clear cache", off: "off", on: "on",
      challenge: "Fragrantica check — tap the confirmation on screen" }
  };
  const t = k => { const l = S[LANG()] || S.uz; return l[k] !== undefined ? l[k] : (S.uz[k] !== undefined ? S.uz[k] : k); };
  const TRAITS = {
    uz: { sweet: "Shirinlik", floral: "Gullilik", fruity: "Mevalilik", vanilla: "Vanillilik", woody: "Yog'ochlilik", musky: "Mushklilik", citrus: "Sitruslilik", powdery: "Pudralilik", fresh: "Salqinlik", aquatic: "Dengizlilik", marine: "Dengizlilik", "warm spicy": "Issiq ziravorlilik", "fresh spicy": "Salqin ziravorlilik", "soft spicy": "Yumshoq ziravorlilik", amber: "Amberlilik", green: "Yashillik", aromatic: "Aromatiklik", leather: "Charmlilik", smoky: "Tutunlilik", tobacco: "Tamakilik", oud: "Udlilik", rose: "Atirgullik", earthy: "Tuproqlilik", lavender: "Lavandalik", honey: "Asallik", caramel: "Karamellik", coconut: "Kokoslik", almond: "Bodomlik", cinnamon: "Dolchinlik", animalic: "Hayvoniylik", balsamic: "Balzamlik", herbal: "Giyohlilik", mossy: "Moxlilik", iris: "Irislilik", violet: "Binafshalik", nutty: "Yong'oqlilik", cherry: "Giloslik", tropical: "Tropiklik", "white floral": "Oq gullilik", "yellow floral": "Sariq gullilik", ozonic: "Ozonlilik", salty: "Sho'rlik", metallic: "Metallik", aldehydic: "Aldegidlik", lactonic: "Sutlilik", cacao: "Kakaolik", coffee: "Qahvalik", rum: "Romlilik", whiskey: "Viskilik", wine: "Sharoblilik", patchouli: "Pachulilik", tuberose: "Tuberozalik", conifer: "Ignabarglilik", camphor: "Kamforalik", anis: "Arpabodiyonlik", beeswax: "Mumlilik", mineral: "Minerallik", soapy: "Sovunlilik", champagne: "Shampanlik", cannabis: "Kanabislik", plum: "Olxo'rilik", peach: "Shaftolilik", pear: "Noklik", apple: "Olmalik" },
    ru: { sweet: "Сладость", floral: "Цветочность", fruity: "Фруктовость", vanilla: "Ванильность", woody: "Древесность", musky: "Мускусность", citrus: "Цитрусовость", powdery: "Пудровость", fresh: "Свежесть", aquatic: "Водность", marine: "Морская нота", "warm spicy": "Тёплые пряности", "fresh spicy": "Свежие пряности", "soft spicy": "Мягкие пряности", amber: "Амбровость", green: "Зелень", aromatic: "Ароматичность", leather: "Кожаность", smoky: "Дымность", tobacco: "Табачность", oud: "Удовость", rose: "Розовость", earthy: "Землистость", lavender: "Лавандовость", honey: "Медовость", caramel: "Карамельность", coconut: "Кокосовость", almond: "Миндальность", cinnamon: "Коричность", animalic: "Анималистичность", balsamic: "Бальзамичность", herbal: "Травянистость", mossy: "Мшистость", iris: "Ирисовость", violet: "Фиалковость", nutty: "Ореховость", cherry: "Вишнёвость", tropical: "Тропичность", "white floral": "Белые цветы", "yellow floral": "Жёлтые цветы", ozonic: "Озоновость", salty: "Солёность", metallic: "Металличность", aldehydic: "Альдегидность", lactonic: "Молочность", cacao: "Шоколадность", coffee: "Кофейность", rum: "Ромовость", whiskey: "Виски", wine: "Винность", patchouli: "Пачули", tuberose: "Тубероза", conifer: "Хвойность", camphor: "Камфорность", anis: "Анисовость", beeswax: "Восковость", mineral: "Минеральность", soapy: "Мыльность", champagne: "Шампанское", cannabis: "Каннабис", plum: "Сливовость", peach: "Персиковость", pear: "Грушевость", apple: "Яблочность" },
    en: { sweet: "Sweetness", floral: "Florality", fruity: "Fruitiness", vanilla: "Vanilla", woody: "Woodiness", musky: "Muskiness", citrus: "Citrus", powdery: "Powderiness", fresh: "Freshness", aquatic: "Aquatic", marine: "Marine", "warm spicy": "Warm spice", "fresh spicy": "Fresh spice", "soft spicy": "Soft spice", amber: "Amber", green: "Greenness", aromatic: "Aromatic", leather: "Leather", smoky: "Smokiness", tobacco: "Tobacco", oud: "Oud", rose: "Rose", earthy: "Earthiness", lavender: "Lavender", honey: "Honey", caramel: "Caramel", coconut: "Coconut", almond: "Almond", cinnamon: "Cinnamon", animalic: "Animalic", balsamic: "Balsamic", herbal: "Herbal", mossy: "Mossy", iris: "Iris", violet: "Violet", nutty: "Nutty", cherry: "Cherry", tropical: "Tropical", "white floral": "White floral", "yellow floral": "Yellow floral", ozonic: "Ozonic", salty: "Salty", metallic: "Metallic", aldehydic: "Aldehydic", lactonic: "Lactonic", cacao: "Cacao", coffee: "Coffee", rum: "Rum", whiskey: "Whiskey", wine: "Wine", patchouli: "Patchouli", tuberose: "Tuberose", conifer: "Conifer", camphor: "Camphor", anis: "Anise", beeswax: "Beeswax", mineral: "Mineral", soapy: "Soapy", champagne: "Champagne", cannabis: "Cannabis", plum: "Plum", peach: "Peach", pear: "Pear", apple: "Apple" }
  };

  /* ------------------------------------------------------------------ storage & state */
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} if (NATIVE && /^aromik_ai/.test(k)) { try { Android.setPref(k, v); } catch (e) {} } }
  };
  const AI = { prov: store.get("aromik_ai_prov", "gemini"), key: store.get("aromik_ai_key", ""), vision: store.get("aromik_ai_vision", "0") === "1", text: store.get("aromik_ai_text", "1") === "1", model: store.get("aromik_ai_model", "") };
  if (NATIVE && !AI.key) { try { const k = Android.getPref("aromik_ai_key"); if (k) { AI.key = k; AI.prov = Android.getPref("aromik_ai_prov") || AI.prov; } } catch (e) {} }
  const DIAG = { last: "", lastErr: "", fragMs: 0 };
  let LAST = null; // {schema, alts, similar, hit}

  /* ------------------------------------------------------------------ native bridge */
  const pend = {}; let seq = 0;
  const nid = () => "r" + (++seq) + "_" + Date.now();
  const wait = (id, ms) => new Promise((ok, bad) => { pend[id] = { ok, t: setTimeout(() => { delete pend[id]; bad(new Error("timeout")); }, ms) }; });
  const settle = (id, v) => { const p = pend[id]; if (!p) return; delete pend[id]; clearTimeout(p.t); p.ok(v); };
  let LIC = null;
  window.AROMIK = {
    onLicense(id, st) { LIC = st; if (id) settle(id, st); try { refreshActivation(); } catch (e) {} },
    onFrag(id, data) { settle(id, data); },
    onHttp(id, status, text) { settle(id, { status, text }); },
    onOcr(id, res) { settle(id, res); },
    onFragChallenge(on) { if (on) uiToast(t("challenge")); },
    back() { return backPress(); }
  };
  function fragLoad(url) {
    if (!NATIVE) {
      const t0 = Date.now();
      return fetch("/api/frag?url=" + encodeURIComponent(url))
        .then(r => r.json())
        .then(d => { DIAG.fragMs = Date.now() - t0; DIAG.last = url.replace(/^https?:\/\/www\./, "") + " → " + (d && d.ok ? "ok" : (d && d.error)) + " (" + DIAG.fragMs + " ms)"; return d; });
    }
    const id = nid(), p = wait(id, 55000), t0 = Date.now();
    Android.fragLoad(id, url);
    return p.then(d => { DIAG.fragMs = Date.now() - t0; DIAG.last = url.replace(/^https?:\/\/www\./, "") + " → " + (d && d.ok ? "ok" : (d && d.error)) + " (" + DIAG.fragMs + " ms)"; return d; });
  }
  function http(method, url, headers, body) {
    if (NATIVE) { const id = nid(), p = wait(id, 45000); Android.http(id, method, url, JSON.stringify(headers || {}), body || ""); return p; }
    return fetch(url, { method, headers, body: body || undefined }).then(async r => ({ status: r.status, text: await r.text() }));
  }
  function licStatus() { try { return NATIVE && Android.licenseStatus ? JSON.parse(Android.licenseStatus()) : { mode: "code" }; } catch (e) { return { mode: "code" }; } }
  function licenseCheck() {
    if (!NATIVE || typeof Android.licenseCheck !== "function") return Promise.resolve(null);
    const id = nid(), p = wait(id, 25000); Android.licenseCheck(id); return p.catch(() => null);
  }
  const blobToB64 = blob => new Promise((ok, bad) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(",")[1]); r.onerror = bad; r.readAsDataURL(blob); });
  function ocr(blob) {
    if (!NATIVE) {
      return new Promise((resolve, reject) => {
        const run = () => window.Tesseract.recognize(blob, "eng").then(r => {
          const text = (r && r.data && r.data.text) || "";
          const lines = ((r && r.data && r.data.lines) || []).map(l => ({
            t: (l.text || "").trim(),
            h: l.bbox ? Math.max(1, (l.bbox.y1 || 0) - (l.bbox.y0 || 0)) : 20,
            w: l.bbox ? Math.max(1, (l.bbox.x1 || 0) - (l.bbox.x0 || 0)) : 100,
            y: l.bbox ? (l.bbox.y0 || 0) : 0
          })).filter(l => l.t);
          resolve({ text, lines });
        }).catch(reject);
        if (window.Tesseract) return run();
        const s = document.createElement("script");
        s.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";
        s.onload = run;
        s.onerror = () => reject(new Error("ocr_load_failed"));
        document.head.appendChild(s);
      });
    }
    return blobToB64(blob).then(b64 => { const id = nid(), p = wait(id, 30000); Android.ocr(id, b64); return p; });
  }

  /* ------------------------------------------------------------------ search (Fragrantica's Algolia index) */
  const ALG = { appId: "FGVI612DFZ", key: "ODU1MTE3MWJjYzBkM2UxMTQwNzgyNTkzYjY0Nzc5YTc2NWNmOTE1M2ZjZWZjNzBjOGQzZTc0OGFlNDFmYTAxZXZhbGlkVW50aWw9MTc5MzY3NjkzMA==", validUntil: 1793676930 };
  try { const k = JSON.parse(store.get("aromik_alg", "null")); if (k && k.key && k.validUntil > ALG.validUntil) Object.assign(ALG, k); } catch (e) {}
  function saveKey(k) { if (k && k.key && k.validUntil && k.validUntil > (ALG.validUntil || 0)) { ALG.key = k.key; ALG.validUntil = k.validUntil; if (k.appId) ALG.appId = k.appId; store.set("aromik_alg", JSON.stringify({ key: ALG.key, validUntil: ALG.validUntil, appId: ALG.appId })); } }
  async function refreshKey() { try { const d = await fragLoad("https://www.fragrantica.com/search/"); if (d && d.key) { saveKey(d.key); return true; } } catch (e) {} return false; }
  const STOP = /^(eau|de|la|le|du|des|les|parfum|parfums|perfume|perfumes|toilette|cologne|edp|edt|edc|extrait|natural|spray|vaporisateur|vaporisador|ml|fl|oz|e|net|wt|paris|france|italy|made|in|new|original|the|and|&|of|by|collection|concentree|concentrée|fragrance|fragrances|flacon|bottle|%|vol|alcohol|alcool|alc|denat|aqua|water|parfumee|parfumée|pour|for|with|духи|туалетная|парфюмерная|вода|мл)$/i;
  const tokenize = s => String(s || "").replace(/[^\p{L}\p{N}'’&\s-]/gu, " ").split(/\s+/).map(w => w.replace(/^[-'’]+|[-'’]+$/g, "")).filter(Boolean);
  const clean = s => tokenize(s).filter(w => w.length > 1 && !/^\d+([.,]\d+)?$/.test(w) && !STOP.test(w));
  const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’']/g, "'");
  async function algolia(query, hits = 12) {
    if (!NATIVE) {
      const r = await fetch("/api/search?q=" + encodeURIComponent(query) + "&hits=" + hits);
      if (!r.ok) throw new Error("search " + r.status);
      const j = await r.json();
      return j.hits || [];
    }
    const url = `https://${ALG.appId}-dsn.algolia.net/1/indexes/*/queries`;
    const body = JSON.stringify({ requests: [{ indexName: "fragrantica_perfumes", query, params: `hitsPerPage=${hits}&attributesToHighlight=[]&attributesToRetrieve=id,naslov,dizajner,godina,spol,rating,votes,slug,thumbnail,picture,collection` }] });
    const hdr = { "x-algolia-application-id": ALG.appId, "x-algolia-api-key": ALG.key, "content-type": "application/json" };
    let r = await http("POST", url, hdr, body);
    if (r.status === 403 || r.status === 401) { if (await refreshKey()) { hdr["x-algolia-api-key"] = ALG.key; r = await http("POST", url, hdr, body); } }
    if (r.status !== 200) throw new Error("algolia " + r.status);
    const j = JSON.parse(r.text); return (j.results && j.results[0] && j.results[0].hits) || [];
  }
  const NAME_STOP = /^(eau|de|la|le|du|des|les|pour|the|a|an|d|l|et|and|for|by)$/i;
  function score(hit, qTokens, fullTokens) {
    const hw = tokenize(norm(hit.naslov)).filter(w => !NAME_STOP.test(w)), bw = tokenize(norm(hit.dizajner)).filter(w => !NAME_STOP.test(w));
    const full = new Set(fullTokens.map(norm)), q = new Set(qTokens.map(norm));
    let matched = 0, extra = 0; hw.forEach(w => { if (full.has(w) || q.has(w)) matched++; else extra++; });
    let brand = 0; bw.forEach(w => { if (full.has(w) || q.has(w)) brand++; });
    const qInName = [...q].filter(w => hw.includes(w) || bw.includes(w)).length;
    return 2 * matched - 0.9 * extra + (brand ? Math.min(2, 1 + brand * 0.5) : 0) + 0.6 * qInName + 0.35 * Math.log10((hit.votes || 0) + 1) + (norm(hit.naslov) === [...q].filter(w => !bw.includes(w)).join(" ") ? 1.5 : 0);
  }
  function rank(hits, qTokens, fullTokens) { const seen = new Set(); return hits.filter(h => h && h.id && !seen.has(h.id) && seen.add(h.id)).map(h => ({ h, s: score(h, qTokens, fullTokens) })).sort((a, b) => b.s - a.s); }
  async function searchBest(queries, fullTokens) {
    let best = null, all = [];
    for (const q of queries) {
      if (!q) continue;
      const hits = await algolia(q, 12);
      const rk = rank(hits, clean(q), fullTokens);
      rk.forEach(x => { if (!all.some(y => y.h.id === x.h.id)) all.push(x); });
      if (rk[0] && (!best || rk[0].s > best.s)) best = rk[0];
      if (best && best.s >= 5.5) break;
    }
    all.sort((a, b) => b.s - a.s);
    return { best, all };
  }
  function ocrQueries(res) {
    const lines = arr(res && res.lines).map(l => ({ t: String(l.t || ""), h: +l.h || 0 })).filter(l => clean(l.t).length).sort((a, b) => b.h - a.h);
    const big = lines.slice(0, 3).map(l => clean(l.t).slice(0, 4).join(" ")).filter(Boolean), qs = [];
    if (big.length >= 2) qs.push(big.slice(0, 2).join(" "));
    const allWords = []; lines.forEach(l => clean(l.t).forEach(w => { if (!allWords.some(x => norm(x) === norm(w))) allWords.push(w); }));
    qs.push(allWords.slice(0, 7).join(" ")); big.forEach(b => qs.push(b)); if (big.length >= 3) qs.push(big[0] + " " + big[2]);
    return { queries: [...new Set(qs.map(q => q.trim()).filter(q => q.length > 2))].slice(0, 5), full: tokenize(String(res && res.text || "")).filter(w => w.length > 1) };
  }

  /* ------------------------------------------------------------------ perfume page (hidden browser) + cache */
  const pageUrl = hit => `https://www.fragrantica.${LANG() === "ru" ? "ru" : "com"}/perfume/${hit.slug}-${hit.id}.html`;
  const swapDomain = url => url.replace(/fragrantica\.(com|ru)/, "fragrantica." + (LANG() === "ru" ? "ru" : "com"));
  const CACHE_TTL = 7 * 864e5, CACHE_VER = 2;
  function cacheGet(id) { try { const c = JSON.parse(store.get("aromik_pc_" + LANG() + "_" + id, "null")); if (c && c.v === CACHE_VER && c.t && Date.now() - c.t < CACHE_TTL && c.d) return c.d; } catch (e) {} return null; }
  function cacheSet(id, d) {
    try {
      let idx = JSON.parse(store.get("aromik_pcidx", "[]")); const key = LANG() + "_" + id; idx = idx.filter(k => k !== key); idx.push(key);
      while (idx.length > 60) localStorage.removeItem("aromik_pc_" + idx.shift());
      store.set("aromik_pcidx", JSON.stringify(idx)); store.set("aromik_pc_" + key, JSON.stringify({ v: CACHE_VER, t: Date.now(), d }));
    } catch (e) {}
  }
  let chain = Promise.resolve();
  function loadPage(url) {
    const id = (url.match(/-(\d+)\.html/) || [])[1]; const c = id && cacheGet(id); if (c) return Promise.resolve(c);
    const job = chain.then(() => fragLoad(url)).then(d => { if (d && d.key) saveKey(d.key); if (d && d.ok && d.id && d.rendered !== false) cacheSet(d.id, d); return d; });
    chain = job.catch(() => {}); return job;
  }

  /* ------------------------------------------------------------------ Fragrantica data → UI schema */
  const fmtN = n => (n == null || isNaN(n)) ? "" : Number(n).toLocaleString(LANG() === "en" ? "en-US" : "ru-RU");
  function heroColor(c) {
    const m = String(c || "").match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/); let r, g, b;
    if (m) { r = +m[1]; g = +m[2]; b = +m[3]; } else if (/^#[0-9a-f]{6}$/i.test(c)) { r = parseInt(c.slice(1, 3), 16); g = parseInt(c.slice(3, 5), 16); b = parseInt(c.slice(5, 7), 16); } else return "#a8742a";
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    if (lum > 0.58) { const k = 0.45; r = Math.round(r * k + 60 * (1 - k)); g = Math.round(g * k + 40 * (1 - k)); b = Math.round(b * k + 20 * (1 - k)); }
    return "#" + [r, g, b].map(x => Math.max(0, Math.min(255, x)).toString(16).padStart(2, "0")).join("");
  }
  function concentration(name) {
    const n = norm(name);
    if (/extrait|extract/.test(n)) return "Extrait de Parfum"; if (/eau de parfum|\bedp\b/.test(n)) return "Eau de Parfum (EDP)";
    if (/eau de toilette|\bedt\b/.test(n)) return "Eau de Toilette (EDT)"; if (/eau de cologne|\bedc\b|cologne/.test(n)) return "Eau de Cologne";
    if (/elixir/.test(n)) return "Elixir"; if (/\bparfum\b|\bperfume\b/.test(n)) return "Parfum"; if (/intense/.test(n)) return "Intense"; return "";
  }
  const wavg = v => { const s = v.reduce((a, b) => a + b, 0); return s ? v.reduce((a, b, i) => a + b * (i + 1), 0) / s : 0; };
  const argmax = v => v.reduce((m, x, i) => x > v[m] ? i : m, 0);
  const trait = (accEn, L) => (TRAITS[L] && TRAITS[L][accEn]) || null;
  function toSchema(d, hit, alts, confKey) {
    const L = LANG(), ruPage = d.lang === "ru";
    const nm = n => (L === "ru" && ruPage) ? n.name : DICT.noteName(n.name, L);
    const notes = k => arr(d.notes && d.notes[k]).map(n => ({ name: nm(n), emoji: DICT.emojiFor(n.name), img: n.img }));
    let top = notes("top"), heart = notes("middle"), base = notes("base"); const other = notes("other");
    if (!top.length && !heart.length && !base.length && other.length) { heart = other; }
    const accRaw = arr(d.accords);
    const accEn = a => { const k = norm(a.name); if (DICT._accords.en[k]) return k; const row = DICT._accords.ru[k]; return row ? row[0] : k; };
    const acc = accRaw.slice(0, 8).map(a => ({ en: accEn(a), name: DICT.accordName(a.name, L), pct: a.pct, color: a.color }));
    const famArr = acc.slice(0, 3).map(a => a.name.toLowerCase());
    const fam = acc.slice(0, 3).map(a => a.name).join(" · ");
    const name = d.name || (hit && (hit.naslov || hit.name)) || "", brand = d.brand || (hit && (hit.dizajner || hit.brand)) || "";
    const g = d.gender || (hit && hit.spol === "female" ? "women" : hit && hit.spol === "male" ? "men" : hit && hit.spol === "unisex" ? "unisex" : "");
    const gender = g === "women" ? t("gW") : g === "men" ? t("gM") : g === "unisex" ? t("gU") : "";
    const year = d.year || (hit && hit.godina ? String(hit.godina) : "");
    const V = d.vote || {};
    let longIdx = -1, sillIdx = -1, chid = "", proy = "", shleyf = "";
    if (V.longevity && V.longevity.length === 5 && V.longevity.some(x => x)) { longIdx = Math.max(0, Math.min(4, Math.round(wavg(V.longevity)) - 1)); chid = t("LH")[longIdx] + " · " + t("L")[longIdx]; }
    if (V.sillage && V.sillage.length === 4 && V.sillage.some(x => x)) { sillIdx = Math.max(0, Math.min(3, Math.round(wavg(V.sillage)) - 1)); proy = t("P")[sillIdx]; shleyf = t("SH")[sillIdx]; }
    let seasonTxt = "", dayTxt = "";
    if (V.season && V.season.length === 4 && V.season.some(x => x)) { const mx = Math.max(...V.season); seasonTxt = t("seasons").filter((_, i) => V.season[i] >= mx * 0.72).join(", "); }
    if (V.time && V.time.length === 2 && V.time.some(x => x)) { const [dy, nt] = V.time; dayTxt = dy > nt * 1.3 ? t("day") : nt > dy * 1.3 ? t("night") : t("dayNight"); }
    const accAll = acc.map(a => a.en).join(" ");
    const fresh = /fresh|citrus|aquatic|marine|green|ozonic/.test(accAll), sweet = /sweet|vanilla|caramel|honey|lactonic/.test(accAll), warm = /warm spicy|amber|oud|leather|smoky|tobacco/.test(accAll);
    const occ = [];
    if (V.time && V.time.length === 2 && V.time[1] > V.time[0] * 1.15) occ.push(t("occN")); else occ.push(t("occD"));
    if (fresh) occ.push(t("occF")); if (warm) occ.push(t("occW")); if (sweet && !fresh) occ.push(t("occS")); if (occ.length < 4 && /woody|leather|aromatic/.test(accAll)) occ.push(t("occR"));
    const caut = []; if (sillIdx >= 2) caut.push(t("cau1")); if (longIdx >= 0 && longIdx <= 1) caut.push(t("cau2")); if (sweet && acc[0] && /sweet|vanilla/.test(acc[0].en) && acc[0].pct >= 90) caut.push(t("cau3")); caut.push(t("cau4"));
    const adv = []; if (longIdx >= 3) adv.push(t("adv1")); if (sillIdx >= 2) adv.push(t("adv2")); if (+d.rating >= 4) adv.push(t("adv3")); if ((d.votes || 0) >= 5000) adv.push(t("adv4")); if (g === "unisex") adv.push(t("adv5")); if (year && +year >= new Date().getFullYear() - 1) adv.push(t("adv6")); if (fresh && longIdx >= 0 && longIdx <= 2) adv.push(t("adv7")); adv.push(t("adv8"));
    const perf = arr(d.perfumers), list = a => a.map(n => n.name).join(", ") || "—";
    let tavsif;
    if (L === "uz" || !d.description) {
      const famTxt = famArr.length > 1 ? famArr.slice(0, -1).join(", ") + t("and") + famArr[famArr.length - 1] : (famArr[0] || "");
      const gTxt = g === "women" ? t("gW2") : g === "men" ? t("gM2") : t("gU2");
      tavsif = ((top.length || heart.length || base.length) ? t("descT") : t("descOnly")).replace("{name}", name).replace("{brand}", brand).replace("{gender}", gTxt).replace("{family}", famTxt).replace("{year}", year ? t("yearT").replace("{y}", year) : "").replace("{perf}", perf.length ? t("perfT").replace("{p}", perf.join(", ")) : "").replace("{top}", list(top)).replace("{heart}", list(heart)).replace("{base}", list(base)).replace(/\s{2,}/g, " ").replace(/\s+,/g, ",");
    } else tavsif = d.description;
    const gVote = (V.gender && V.gender.length === 5) ? [t("gW"), t("gW"), t("gU"), t("gM"), t("gM")][argmax(V.gender)] : (gender || "—");
    const stats = d.rating ? t("stats").replace("{r}", d.rating).replace("{v}", fmtN(d.votes)).replace("{g}", gVote).replace("{s}", seasonTxt || "—") : "";
    const xar = acc.slice(0, 6).map(a => ({ nomi: trait(a.en, L) || a.name, foiz: Math.max(0, Math.min(100, Math.round(a.pct))) }));
    const altNames = arr(alts).slice(0, 5).map(h => h.naslov + " (" + h.dizajner + ")");
    let izoh = t("src").replace("{v}", fmtN(d.votes || 0));
    if (!chid && d.rendered === false) izoh += " " + t("noVotes");
    const schema = {
      aniqlandi: true, ishonch: confKey, hero_rang: acc[0] ? heroColor(acc[0].color) : "#a8742a",
      nomi: name, brend: brand, tavsif, afzalliklar: adv.slice(0, 4),
      yuqori: top.map(n => n.name), yurak: heart.map(n => n.name), asos: base.map(n => n.name),
      emoji_yuqori: top.map(n => n.emoji), emoji_yurak: heart.map(n => n.emoji), emoji_asos: base.map(n => n.emoji),
      img_yuqori: top.map(n => n.img || ""), img_yurak: heart.map(n => n.img || ""), img_asos: base.map(n => n.img || ""),
      konsentratsiya: concentration(name), chidamlilik: chid, proyeksiya: proy, shleyf, hajm: "", yil: year,
      tavsiya: occ.slice(0, 4), ehtiyot: caut.slice(0, 3), eslatmalar: [t("n1"), t("n2"), t("n3"), t("n4")],
      oila: fam, mavsum: seasonTxt, holat: dayTxt, jins: gender, davlat: DICT.country(brand, L), ilhom: "", parfumer: perf.join(", "), dizayn: "",
      fakt: (L !== "uz" && d.story) ? (d.story.length > 600 ? d.story.slice(0, 600).replace(/\s+\S*$/, "") + "…" : d.story) : stats,
      xarakter: xar, izoh,
      // extras used by the provider itself
      url: d.url, rasm: d.image || (hit && (hit.picture || hit.thumbnail)) || "", id: d.id, rating: d.rating, votes: d.votes,
      variantlar: arr(alts).slice(0, 5).map(h => ({ nomi: h.naslov, brend: h.dizajner, yil: h.godina, rasm: h.thumbnail })),
      oxshash: arr(d.similar).slice(0, 8).map(s => ({ nomi: s.name, url: s.url })),
      _story: d.story || "", _desc: d.description || "", _notesRaw: { top: arr(d.notes && d.notes.top).map(n => n.name), middle: arr(d.notes && d.notes.middle).map(n => n.name), base: arr(d.notes && d.notes.base).map(n => n.name) }, _acc: accRaw.map(a => a.name + " " + a.pct + "%")
    };
    if (altNames.length) schema.izoh += " " + t("alts") + ": " + altNames.join(", ") + ".";
    return schema;
  }

  /* ------------------------------------------------------------------ optional AI */
  const aiModel = () => AI.model || (AI.prov === "claude" ? "claude-haiku-5-5" : "gemini-2.0-flash");
  async function aiCall(prompt, imageB64) {
    if (AI.prov === "claude") {
      const content = []; if (imageB64) content.push({ type: "image", source: { type: "base64", media_type: "image/jpeg", data: imageB64 } }); content.push({ type: "text", text: prompt });
      const r = await http("POST", "https://api.anthropic.com/v1/messages", { "x-api-key": AI.key, "anthropic-version": "2023-06-01", "content-type": "application/json" }, JSON.stringify({ model: aiModel(), max_tokens: 1800, messages: [{ role: "user", content }] }));
      if (r.status !== 200) throw new Error("claude " + r.status + " " + String(r.text).slice(0, 100));
      const j = JSON.parse(r.text); return (j.content || []).map(c => c.text || "").join("");
    }
    const parts = [{ text: prompt }]; if (imageB64) parts.push({ inline_data: { mime_type: "image/jpeg", data: imageB64 } });
    const r = await http("POST", `https://generativelanguage.googleapis.com/v1beta/models/${aiModel()}:generateContent?key=${encodeURIComponent(AI.key)}`, { "content-type": "application/json" }, JSON.stringify({ contents: [{ parts }], generationConfig: { temperature: 0.4, responseMimeType: "application/json" } }));
    if (r.status !== 200) throw new Error("gemini " + r.status + " " + String(r.text).slice(0, 100));
    const j = JSON.parse(r.text); return (((j.candidates || [])[0] || {}).content || { parts: [] }).parts.map(p => p.text || "").join("");
  }
  const jsonOf = s => { const m = String(s || "").match(/\{[\s\S]*\}/); return m ? JSON.parse(m[0]) : null; };
  async function aiIdentify(blob) {
    return jsonOf(await aiCall(`You are a perfume expert. The photo shows a perfume bottle or box. Identify it. Return ONLY JSON: {"brand":"...","name":"...","concentration":"EDP/EDT/Parfum/Extrait or empty","confidence":"high|medium|low"}. If unreadable return {"brand":"","name":"","concentration":"","confidence":"low"}.`, await blobToB64(blob)));
  }
  const LANGN = { uz: "O'zbek tilida (lotin yozuvi)", ru: "на русском языке", en: "in English" };
  async function aiEnrich(sch) {
    const L = LANG();
    const facts = { name: sch.nomi, brand: sch.brend, year: sch.yil, gender: sch.jins, accords: sch._acc, notes: sch._notesRaw, perfumers: sch.parfumer, longevity: sch.chidamlilik, sillage: sch.proyeksiya, season: sch.mavsum, time: sch.holat, rating: sch.rating, votes: sch.votes, description: sch._desc, story: sch._story };
    const untr = L === "uz" ? [...sch._notesRaw.top, ...sch._notesRaw.middle, ...sch._notesRaw.base].filter(n => DICT.noteName(n, "uz") === n) : [];
    const prompt = `Sen professional parfyumeriya eksperti (parfumer, atir kolleksioneri)san. Quyida Fragrantica'dan olingan ANIQ ma'lumotlar bor (JSON). Faqat shu faktlarga tayan: notalar, yil, brend va boshqalarni O'ZGARTIRMA va to'qima. Javobni faqat JSON ko'rinishida, barcha matn qiymatlari ${LANGN[L]} bo'lsin.
Ma'lumotlar: ${JSON.stringify(facts)}
${untr.length ? `Quyidagi nota nomlarini ${LANGN[L]} tarjima qil (kalit — original nom): ${JSON.stringify(untr)}` : ""}
Format:
{"tavsif":"2-3 gaplik boy, jozibali, hashamatli uslubdagi tavsif (notalar va akkordlarga tayanib)",
 "afzalliklar":["4 ta qisqa (2-4 so'z) sotuv ustunligi"],
 "tavsiya":["4 ta: kimlarga va qanday holatlarga mos (2-4 so'z)"],
 "ehtiyot":["2-3 ta: kimlarga mos emas yoki ehtiyot bo'lish kerak"],
 "eslatmalar":["4 ta muhim eslatma: saqlash, purkash miqdori, teri sinovi va h.k."],
 "fakt":"1-2 gap qiziqarli fakt (nom ma'nosi, brend merosi, ilhom). Faqat ishonchli bilganingni yoz; bilmasang bo'sh qoldir",
 "ilhom":"nimadan ilhomlangan (bilsang, aks holda bo'sh)",
 "dizayn":"flakon dizayni haqida 1 gap (bilsang, aks holda bo'sh)",
 "davlat":"ishlab chiqarilgan davlat (bilsang, aks holda bo'sh)",
 "notalar":{"original nom":"tarjima"}}`;
    const out = jsonOf(await aiCall(prompt)); if (!out) return;
    const str = v => String(v || "").trim();
    if (out.tavsif) sch.tavsif = str(out.tavsif);
    if (arr(out.afzalliklar).length) sch.afzalliklar = arr(out.afzalliklar).map(str).slice(0, 4);
    if (arr(out.tavsiya).length) sch.tavsiya = arr(out.tavsiya).map(str).slice(0, 4);
    if (arr(out.ehtiyot).length) sch.ehtiyot = arr(out.ehtiyot).map(str).slice(0, 3);
    if (arr(out.eslatmalar).length) sch.eslatmalar = arr(out.eslatmalar).map(str).slice(0, 4);
    if (out.fakt) sch.fakt = str(out.fakt); if (out.ilhom) sch.ilhom = str(out.ilhom); if (out.dizayn) sch.dizayn = str(out.dizayn);
    if (out.davlat && !sch.davlat) sch.davlat = str(out.davlat);
    if (out.notalar && typeof out.notalar === "object") {
      const tr = out.notalar; const map = (names, raw) => names.map((n, i) => tr[raw[i]] ? str(tr[raw[i]]) : n);
      sch.yuqori = map(sch.yuqori, sch._notesRaw.top); sch.yurak = map(sch.yurak, sch._notesRaw.middle); sch.asos = map(sch.asos, sch._notesRaw.base);
    }
  }

  /* ------------------------------------------------------------------ the "sample" capability used by the UI */
  const fail = (code, msg) => { const e = new Error(msg || code); e.code = code; return e; };
  async function analyze(prompt, opts) {
    if (NATIVE && !activated()) {
      const st = licStatus();
      if (st.mode === "server") await licenseCheck();
      if (!activated()) { setTimeout(() => showActivation(), 400); const st2 = licStatus(); const pend = st2.mode === "server" && st2.status === "pending"; return { aniqlandi: false, ishonch: "past", izoh: pend ? t("pendT") + ". " + t("pendB") + " " + (st2.device || "") : t("notPaid") + ". " + t("actT") }; }
    }
    const img = opts && opts.images && opts.images[0];
    let hit = null, alts = [], confKey = "yuqori";
    if (img) {
      let queries = [], full = [];
      if (AI.key && AI.vision) { try { const idr = await aiIdentify(img); if (idr && (idr.name || idr.brand)) { queries = [[idr.brand, idr.name].filter(Boolean).join(" ")]; full = tokenize(queries[0] + " " + (idr.concentration || "")); } } catch (e) { DIAG.lastErr = "ai: " + e; } }
      if (!queries.length) {
        const res = await ocr(img).catch(e => { DIAG.lastErr = "ocr: " + e; return null; });
        if (!res || res.error || !res.text) return { aniqlandi: false, ishonch: "past", izoh: t("ocrFail") };
        const oq = ocrQueries(res); queries = oq.queries; full = oq.full;
        if (!queries.length) return { aniqlandi: false, ishonch: "past", izoh: t("ocrFail") };
      }
      const r = await searchBest(queries, full).catch(e => { DIAG.lastErr = "search: " + e; throw fail("other"); });
      if (!r.best) return { aniqlandi: false, ishonch: "past", izoh: t("notFound") };
      hit = r.best.h; alts = r.all.slice(1, 6).map(x => x.h); confKey = r.best.s >= 5 ? "yuqori" : r.best.s >= 3 ? "o'rta" : "past";
    } else {
      const m = String(prompt || "").match(/«([^»]+)»/); const q = m ? m[1].trim() : String(prompt || "").slice(0, 80);
      const r = await searchBest([clean(q).join(" ") || q], tokenize(q)).catch(e => { DIAG.lastErr = "search: " + e; throw fail("other"); });
      if (!r.best) return { aniqlandi: false, ishonch: "past", izoh: t("notFound") };
      hit = r.best.h; alts = r.all.slice(1, 6).map(x => x.h); confKey = r.best.s >= 4 ? "yuqori" : r.best.s >= 2.5 ? "o'rta" : "past";
    }
    const d = await loadPage(pageUrl(hit));
    if (!d || !d.ok) { DIAG.lastErr = "frag: " + (d && d.error); return { aniqlandi: false, ishonch: "past", izoh: d && d.error === "busy" ? t("busy") : t("fragFail") }; }
    const sch = toSchema(d, hit, alts, confKey);
    if (AI.key && AI.text) { try { await aiEnrich(sch); } catch (e) { DIAG.lastErr = "ai: " + e; } }
    LAST = sch;
    // show the official bottle photo when the user searched by name
    if (!img && sch.rasm) { try { photoUrl = sch.rasm; } catch (e) {} }
    return sch;
  }
  const sample = { json: (prompt, opts) => analyze(prompt, opts || {}) };
  window.claude = { use: async k => { if (k === "sample") return sample; if (k === "user") return { me: async () => null }; throw fail("unsupported"); } };

  /* ------------------------------------------------------------------ device activation */
  function activated() { if (!NATIVE || typeof Android.isActivated !== "function") return true; try { return Android.isActivated() === true || Android.isActivated() === "true" || Android.isActivated() === 1; } catch (e) { return true; } }
  function showActivation() {
    if (activated() || $("arAct")) return;
    let code = ""; try { code = Android.deviceCode(); } catch (e) {}
    if (!document.getElementById("arActCss")) {
    const st = document.createElement("style"); st.textContent = `#arAct{position:fixed;inset:0;z-index:999;display:flex;align-items:center;justify-content:center;padding:22px;background:radial-gradient(700px 500px at 80% -10%,rgba(214,168,80,.25),transparent 60%),#14100f;color:#f1e8eb;font-family:'Jost',system-ui,sans-serif}
#arAct .bx{width:min(100%,400px);padding:26px 22px;border-radius:26px;background:linear-gradient(160deg,rgba(255,255,255,.1),rgba(255,255,255,.03));border:1px solid rgba(214,168,80,.45);box-shadow:0 20px 60px rgba(0,0,0,.5);text-align:center}
#arAct h2{margin:0 0 8px;font:600 24px 'Playfair Display',Georgia,serif;color:#f2d68e}#arAct p{margin:0 0 16px;font-size:14px;line-height:1.55;color:#c9bdb0}
#arAct .cd{margin:6px 0 14px;padding:14px;border-radius:16px;background:rgba(0,0,0,.35);border:1px dashed rgba(214,168,80,.6);font:700 26px/1.1 ui-monospace,Menlo,monospace;letter-spacing:3px;color:#fff}
#arAct small{display:block;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#a8742a;margin-bottom:6px}
#arAct .row{display:flex;gap:10px;margin-bottom:16px}#arAct .row button{flex:1;padding:12px;border-radius:14px;border:1px solid rgba(214,168,80,.5);background:rgba(255,255,255,.06);color:#f2d68e;font:500 14px 'Jost',system-ui}
#arAct input{width:100%;box-sizing:border-box;padding:14px;border-radius:14px;border:1px solid rgba(214,168,80,.5);background:rgba(255,255,255,.08);color:#fff;font:600 20px ui-monospace,Menlo,monospace;letter-spacing:2px;text-align:center;text-transform:uppercase;outline:none}
#arAct .go{width:100%;margin-top:12px;padding:15px;border:0;border-radius:999px;background:linear-gradient(100deg,#f1d68a,#d6a84f 45%,#b98430);color:#2a1c06;font:600 16px 'Jost',system-ui}#arAct .err{min-height:18px;margin-top:10px;font-size:13px;color:#ff9b8a}
#arAct .x{position:absolute;top:10px;right:12px;width:36px;height:36px;border:0;border-radius:50%;background:rgba(255,255,255,.08);color:#c9bdb0;font-size:18px}#arAct .bx{position:relative}#arAct .later{margin-top:10px;background:none;border:0;color:#a8742a;font:500 14px 'Jost',system-ui}`;
      st.id = "arActCss"; document.head.appendChild(st);
    }
    const box = document.createElement("div"); box.id = "arAct";
    const st = licStatus(), srv = st.mode === "server";
    const head = () => { const s2 = licStatus(); if (s2.mode !== "server") return [t("notPaid"), t("actT")]; if (s2.status === "pending") return [t("pendT"), t("pendB")]; if (s2.status === "revoked" || s2.status === "denied") return [t("notPaid"), t("revB")]; return [t("offT"), t("offB")]; };
    const [h2, p] = head();
    box.innerHTML = `<div class="bx"><button type="button" class="x" id="arX" aria-label="close">✕</button><h2 id="arH">${esc(h2)}</h2><p id="arP">${esc(p)}</p><small>${esc(t("devCode"))}</small><div class="cd" id="arDev">${esc(code || "—")}</div>
      <div class="row"><button type="button" id="arCopy">${esc(t("copy"))}</button><button type="button" id="arSend">${esc(t("send"))}</button>${srv ? `<button type="button" id="arChk">${esc(t("check"))}</button>` : ""}</div>
      ${srv ? `<small>${esc(t("orCode"))}</small>` : ""}<input id="arIn" placeholder="${esc(t("actPh"))}" autocomplete="off" autocapitalize="characters" maxlength="14"><button type="button" class="go" id="arGo">${esc(t("act"))}</button><div class="err" id="arErr"></div>
      <button type="button" class="later" id="arLater">${esc(t("later"))}</button></div>`;
    document.body.appendChild(box);
    let polls = 0; const finish = () => { uiToast(t("actOk")); box.remove(); try { if (typeof lastRun !== "undefined" && lastRun && typeof run === "function") run(lastRun.kind, lastRun.src); } catch (e) {} };
    const check = async () => { if (!box.isConnected) return; if ($("arChk")) $("arChk").disabled = true; await licenseCheck(); if ($("arChk")) $("arChk").disabled = false; if (activated()) { finish(); return; } refreshActivation(); if (licStatus().status === "pending" && polls++ < 30) setTimeout(check, 20000); };
    if (srv) { $("arChk").onclick = check; if (st.status === "pending") setTimeout(check, 20000); }
    window.__arRefresh = () => { if (!box.isConnected) return; const [a, b] = head(); $("arH").textContent = a; $("arP").textContent = b; };
    $("arX").onclick = $("arLater").onclick = () => box.remove();
    const msg = "AROMIK — " + t("devCode") + ": " + code;
    $("arCopy").onclick = async () => { try { await navigator.clipboard.writeText(code); } catch (e) {} uiToast(t("copied")); };
    $("arSend").onclick = () => { try { Android.share(msg); } catch (e) {} };
    $("arGo").onclick = () => {
      const v = $("arIn").value.trim(); let ok = false;
      try { const r = Android.activate(v); ok = r === true || r === "true" || r === 1; } catch (e) {}
      if (ok) finish(); else $("arErr").textContent = t("actBad");
    };
  }

  function refreshActivation() { try { if (window.__arRefresh) window.__arRefresh(); } catch (e) {} }

  /* ------------------------------------------------------------------ hooks into the UI once it is loaded */
  function backPress() {
    try {
      if (!$("sheet").classList.contains("hidden")) { if (typeof closeSheet === "function") closeSheet(); else $("sheet").classList.add("hidden"); return 1; }
      if (!document.body.classList.contains("in")) return 0;
      if (["scan", "res", "cat"].some(id => !$(id).classList.contains("hidden"))) { if (typeof show === "function") show("home"); return 1; }
    } catch (e) {}
    return 0;
  }
  function afterRender(d) {
    try {
      const last = document.querySelector("#rvP > section:last-child .rv-in"); if (!last || !d || d.aniqlandi === false) return;
      const a = last.querySelector('a.rv-gb[href*="google.com/search"]'); if (a && d.url) a.href = d.url;
      const chips = (title, items, fn) => { if (!items.length) return ""; return `<div class="rv-tx rv-g"><div class="rv-bh">${esc(title)}</div><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:6px">${items.map((x, i) => `<button type="button" class="ar-chip" data-k="${fn}" data-i="${i}">${esc(x.nomi)}${x.brend ? ` <small>· ${esc(x.brend)}</small>` : ""}</button>`).join("")}</div></div>`; };
      const html = chips(t("alts"), arr(d.variantlar), "alt") + chips(t("similar"), arr(d.oxshash), "sim");
      if (!html) return;
      const wrap = document.createElement("div"); wrap.innerHTML = html;
      const anchor = last.querySelector(".rv-ac"); if (anchor) anchor.before(...wrap.childNodes); else last.append(...wrap.childNodes);
      last.querySelectorAll(".ar-chip").forEach(b => b.onclick = () => {
        const it = (b.dataset.k === "alt" ? d.variantlar : d.oxshash)[+b.dataset.i]; if (!it) return;
        const q = b.dataset.k === "alt" ? (it.brend + " " + it.nomi) : it.nomi.replace(/\s+(Lattafa Perfumes|Dior|Chanel)$/, "");
        try { if (typeof run === "function") run("txt", q); } catch (e) {}
      });
    } catch (e) {}
  }
  function profileRows() {
    const sh = $("shIn"); if (!sh || sh.querySelector("#arAi")) return;
    const row = (id, label, sub) => `<button class="li" id="${id}">${label}<span style="display:block;font-size:12px;opacity:.65">${esc(sub)}</span></button>`;
    const div = document.createElement("div");
    const act = activated(), ls = licStatus(), pend = !act && ls.mode === "server" && ls.status === "pending";
    div.innerHTML = (NATIVE ? row("arLic", (act ? "✅ " : pend ? "⏳ " : "🔒 ") + t("actState"), (act ? t("actYes") : pend ? t("actPend") : t("actNo")) + " · " + (ls.device || "")) : "") + row("arAi", "✨ " + t("aiT"), AI.key ? (AI.prov === "claude" ? "Claude" : "Gemini") + " · " + (AI.text ? t("on") : t("off")) : t("off")) + row("arDg", "🛠 " + t("diag"), DIAG.last || "—");
    const out = sh.querySelector("#shOut"); if (out) out.before(...div.childNodes); else sh.append(...div.childNodes);
    $("arAi").onclick = openAi; $("arDg").onclick = openDiag;
    if ($("arLic")) $("arLic").onclick = () => { if (!activated()) { closeSheetSafe(); showActivation(); } };
  }
  function openSheetHtml(h) { try { if (typeof openSheet === "function") return openSheet(h); } catch (e) {} $("shIn").innerHTML = h; $("sheet").classList.remove("hidden"); }
  function closeSheetSafe() { try { if (typeof closeSheet === "function") return closeSheet(); } catch (e) {} $("sheet").classList.add("hidden"); }
  function openAi() {
    openSheetHtml(`<h3>✨ ${esc(t("aiT"))}</h3>
      <label class="ar-lbl">${esc(t("aiProv"))}</label><select id="aiProv" class="ar-inp"><option value="gemini"${AI.prov === "gemini" ? " selected" : ""}>Google Gemini</option><option value="claude"${AI.prov === "claude" ? " selected" : ""}>Anthropic Claude</option></select>
      <label class="ar-lbl">${esc(t("aiKey"))}</label><input id="aiKey" class="ar-inp" value="${esc(AI.key)}" placeholder="AIza… / sk-ant-…" autocomplete="off">
      <label class="ar-lbl">Model</label><input id="aiModel" class="ar-inp" value="${esc(AI.model)}" placeholder="${AI.prov === "claude" ? "claude-haiku-5-5" : "gemini-2.0-flash"}">
      <label class="ar-chk"><input type="checkbox" id="aiText"${AI.text ? " checked" : ""}> ${esc(t("aiOn"))}</label>
      <label class="ar-chk"><input type="checkbox" id="aiVision"${AI.vision ? " checked" : ""}> ${esc(t("aiVision"))}</label>
      <button type="button" class="li" id="aiSave" style="text-align:center;font-weight:700;color:#a8742a">${esc(t("save"))}</button>`);
    $("aiSave").onclick = () => {
      AI.prov = $("aiProv").value; AI.key = $("aiKey").value.trim(); AI.model = $("aiModel").value.trim(); AI.text = $("aiText").checked; AI.vision = $("aiVision").checked;
      store.set("aromik_ai_prov", AI.prov); store.set("aromik_ai_key", AI.key); store.set("aromik_ai_model", AI.model); store.set("aromik_ai_text", AI.text ? "1" : "0"); store.set("aromik_ai_vision", AI.vision ? "1" : "0");
      closeSheetSafe(); uiToast("✓");
    };
  }
  function openDiag() {
    let info = ""; try { info = NATIVE ? Android.appInfo() : "web"; } catch (e) {}
    let dev = ""; try { dev = NATIVE && Android.deviceCode ? Android.deviceCode() : ""; } catch (e) {}
    openSheetHtml(`<h3>🛠 ${esc(t("diag"))}</h3><p class="mu" style="word-break:break-all;line-height:1.6">${esc(info)}<br>${esc(t("devCode"))}: ${esc(dev || "—")}<br>lang: ${LANG()}<br>algolia key until: ${new Date(ALG.validUntil * 1000).toLocaleDateString()}<br>last: ${esc(DIAG.last || "—")}<br>error: ${esc(DIAG.lastErr || "—")}<br>cache: ${(() => { try { return JSON.parse(store.get("aromik_pcidx", "[]")).length; } catch (e) { return 0; } })()}</p><button type="button" class="li" id="dgClr">${esc(t("clear"))}</button>`);
    $("dgClr").onclick = () => { try { JSON.parse(store.get("aromik_pcidx", "[]")).forEach(k => localStorage.removeItem("aromik_pc_" + k)); store.set("aromik_pcidx", "[]"); } catch (e) {} closeSheetSafe(); uiToast("✓"); };
  }
  function install() {
    const st = document.createElement("style"); st.textContent = `.ar-chip{all:unset;padding:7px 12px;border-radius:99px;background:rgba(255,255,255,.55);border:1px solid color-mix(in srgb,var(--ac) 35%,transparent);color:#3a2a14;font:500 13px 'Roboto Flex','Roboto',system-ui,sans-serif;cursor:pointer}.ar-chip small{opacity:.6}
.ar-inp{display:block;width:100%;box-sizing:border-box;margin:6px 0 10px;padding:12px 14px;border:1px solid rgba(170,130,60,.35);border-radius:14px;background:#fff;font:15px 'Roboto Flex','Roboto',system-ui,sans-serif;color:#2b2012}
.ar-lbl{display:block;font:600 12px 'Roboto Flex','Roboto',system-ui,sans-serif;letter-spacing:.5px;text-transform:uppercase;color:#a8742a;margin-top:6px}
.ar-chk{display:flex;gap:10px;align-items:center;margin:8px 0;font:14px 'Roboto Flex','Roboto',system-ui,sans-serif;color:#3a2a14}.ar-chk input{width:20px;height:20px;accent-color:#a8742a}`;
    document.head.appendChild(st);
    if (typeof window.render === "function") { const orig = window.render; window.render = function (d) { const r = orig.apply(this, arguments); try { afterRender(d); } catch (e) {} return r; }; }
    const prof = $("nProf"); if (prof && prof.onclick) { const orig = prof.onclick; prof.onclick = function () { const r = orig.apply(this, arguments); try { profileRows(); } catch (e) {} return r; }; }
    // guest / Telegram sign-in when the UI asks the shell for Google sign-in and no native method exists
    if (!NATIVE && !window.Android) window.Android = {
      googleSignIn() {
        var u = window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.initDataUnsafe && window.Telegram.WebApp.initDataUnsafe.user;
        var name = u ? ([u.first_name, u.last_name].filter(Boolean).join(" ") || u.username || "Telegram User") : "Mehmon";
        var email = u && u.username ? "@" + u.username : "";
        var id = u ? "tg_" + u.id : "guest";
        if (window.onGoogleAccount) window.onGoogleAccount({ email: email, name: name, id: id });
      }
    };
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", install); else install();
  const _thumbC = {};
  let _catLoad = null;
  function loadCatalogThumbs() {
    if (NATIVE) return Promise.resolve();
    if (!_catLoad) {
      _catLoad = fetch("/api/catalog").then(r => r.ok ? r.json() : {}).then(m => {
        if (m && typeof m === "object") Object.assign(_thumbC, m);
      }).catch(() => {});
    }
    return _catLoad;
  }
  async function thumb(name, brand) {
    const key = ((brand||"") + "|" + (name||"")).toLowerCase();
    if (key in _thumbC) return _thumbC[key];
    await loadCatalogThumbs();
    if (key in _thumbC) return _thumbC[key];
    try {
      const q = ((name||"") + " " + (brand||"")).trim();
      const hits = await algolia(q, 6);
      if (!NATIVE && hits && hits[0]) {
        return _thumbC[key] = hits[0].thumbnail || hits[0].picture || "";
      }
      const rk = rank(hits, clean(q), tokenize(q));
      const h = rk[0] && rk[0].h;
      return _thumbC[key] = (h && (h.thumbnail || h.picture)) || "";
    } catch (e) { return _thumbC[key] = ""; }
  }
  window.AR_FRAG = { analyze, thumb, toSchema, clean, rank, ocrQueries, tokenize, DIAG, AI, showActivation, activated, get last() { return LAST; } };
})();
