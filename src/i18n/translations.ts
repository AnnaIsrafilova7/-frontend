export type Lang = "en" | "az";

const en = {
  "nav.home": "Home",
  "nav.destinations": "Destinations",
  "nav.gallery": "Gallery",
  "nav.guide": "Travel Guide",
  "nav.contact": "Contact",
  "nav.menu": "Menu",

  "auth.login": "Login",
  "auth.register": "Register",
  "auth.logout": "Logout",
  "auth.favorites": "Favorites",
  "auth.admin": "Admin",
  "auth.adminPanel": "Admin panel",

  "common.loading": "Loading...",
"footer.rights": "© 2026 Explore Sheki. Graduation project by Anna Israfilova.",

  "hero.subtitle": "Discover the beauty of Azerbaijan",
  "hero.cta": "Explore Destinations",

  "about.label": "ABOUT SHEKI",
  "about.title": "A Timeless City",
  "about.text":
    "Sheki is a historical gem of Azerbaijan, known for its rich culture, stunning architecture and breathtaking nature.",
  "about.more": "Learn More",

  "pop.title": "Popular Destinations",
  "pop.viewAll": "View All",
  "gal.title": "Gallery",
  "gal.viewAll": "View Gallery",

  "card.fav": "Add to favorites",

  "dest.title": "Destinations",
  "dest.subtitle": "Places to visit in Sheki",
  "dest.search": "Search places...",
  "dest.empty": "Nothing found.",

  "fav.title": "My Favorites",
  "fav.empty": "You haven't added anything yet.",
  "fav.browse": "Browse places",

  "guide.title": "Travel Guide",
  "guide.subtitle": "Short tips for those planning a trip to Sheki.",
  "guide.t1.title": "When to go?",
  "guide.t1.text": "April-June and September-October have mild weather and are the best time to explore the city.",
  "guide.t2.title": "How to get there?",
  "guide.t2.text": "You can travel from Baku to Sheki by bus, minibus or train. The trip takes about 5-6 hours.",
  "guide.t3.title": "What to taste?",
  "guide.t3.text": "Sheki piti, Sheki halva and local sweets are famous. Do not miss the halva.",
  "guide.t4.title": "Where to stay?",
  "guide.t4.text": "The historic centre has caravanserai hotels and small family guesthouses. Book ahead in summer.",

  "contact.title": "Contact",
  "contact.subtitle": "Have a question or suggestion? Write to us.",
  "contact.name": "Your name",
  "contact.email": "Email",
  "contact.message": "Your message",
  "contact.send": "Send",
  "contact.sending": "Sending...",
  "contact.success": "Your message has been sent. Thank you!",

  "login.title": "Login",
  "login.email": "Email",
  "login.password": "Password",
  "login.submit": "Sign in",
  "login.wait": "Please wait...",
  "login.noAccount": "Don't have an account?",
  "login.signup": "Register",
  "login.error": "Could not sign in. Unable to reach the server.",

  "register.title": "Register",
  "register.name": "Name",
  "register.password": "Password (at least 6 characters)",
  "register.submit": "Create account",
  "register.hasAccount": "Already have an account?",
  "register.signin": "Sign in",
  "register.short": "Password must be at least 6 characters.",
  "register.error": "Could not register. Unable to reach the server.",

  "notfound.text": "This page was not found.",
    "notfound.home": "Home page",

  "hero.tag": "Discover Azerbaijan",
  "stats.places": "Places to visit",
  "stats.unesco": "UNESCO World Heritage",
  "stats.baku": "from Baku",

  "why.label": "WHY SHEKI",
  "why.title": "What you will find in Sheki",
  "why.sub": "A small city in the foothills of the Greater Caucasus, easy to explore on foot in a few days.",
  "why.c1.title": "History",
  "why.c1.text": "The Khan's Palace, caravanserais and old churches in one historic centre.",
  "why.c2.title": "Crafts",
  "why.c2.text": "Shebeke windows, kalagayi silk scarves and local silk work.",
  "why.c3.title": "Nature",
  "why.c3.text": "Forested mountains of the Greater Caucasus right behind the city.",
  "why.c4.title": "Food",
  "why.c4.text": "Sheki piti and Sheki halva are the dishes to try first.",

  "pop.label": "PLACES",
  "gal.label": "PHOTOS",

  "about.l1": "Historic centre listed by UNESCO",
  "about.l2": "Khan's Palace with shebeke windows and murals",
  "about.l3": "Old caravanserais used by Silk Road merchants",
  "about.l4": "Mountains and forest minutes from the city",

  "cta.title": "Planning a trip to Sheki?",
  "cta.text": "Create an account to save the places you like.",
  "cta.button": "Create account",
};

export type TKey = keyof typeof en;

const az: Record<TKey, string> = {
  "nav.home": "Ana səhifə",
  "nav.destinations": "Məkanlar",
  "nav.gallery": "Qalereya",
  "nav.guide": "Səyahət bələdçisi",
  "nav.contact": "Əlaqə",
  "nav.menu": "Menyu",

  "auth.login": "Giriş",
  "auth.register": "Qeydiyyat",
  "auth.logout": "Çıxış",
  "auth.favorites": "Favoritlər",
  "auth.admin": "Admin",
  "auth.adminPanel": "Admin panel",

  "common.loading": "Yüklənir...",
  "footer.rights": "© 2026 Explore Sheki. Anna İsrafilova tərəfindən hazırlanmış diplom işi.",

  "hero.subtitle": "Azərbaycanın gözəlliyini kəşf edin",
  "hero.cta": "Məkanlara bax",

  "about.label": "ŞƏKİ HAQQINDA",
  "about.title": "Zamansız şəhər",
  "about.text":
    "Şəki Azərbaycanın tarixi incisidir, zəngin mədəniyyəti, möhtəşəm memarlığı və füsunkar təbiəti ilə tanınır.",
  "about.more": "Daha çox",

  "pop.title": "Məşhur məkanlar",
  "pop.viewAll": "Hamısına bax",
  "gal.title": "Qalereya",
  "gal.viewAll": "Qalereyaya bax",

  "card.fav": "Favoritlərə əlavə et",

  "dest.title": "Məkanlar",
  "dest.subtitle": "Şəkidə gəzməli yerlər",
  "dest.search": "Məkan axtar...",
  "dest.empty": "Heç nə tapılmadı.",

  "fav.title": "Favoritlərim",
  "fav.empty": "Hələ heç nə əlavə etməmisiniz.",
  "fav.browse": "Məkanlara bax",

  "guide.title": "Səyahət bələdçisi",
  "guide.subtitle": "Şəki səyahətinə hazırlaşanlar üçün qısa məsləhətlər.",
  "guide.t1.title": "Nə vaxt getməli?",
  "guide.t1.text": "Aprel-iyun və sentyabr-oktyabr aylarında hava mülayim olur, şəhəri gəzmək üçün ən yaxşı vaxtdır.",
  "guide.t2.title": "Necə getməli?",
  "guide.t2.text": "Bakıdan Şəkiyə avtobus, mikroavtobus və qatarla getmək olar. Yol təxminən 5-6 saat çəkir.",
  "guide.t3.title": "Nə dadmalı?",
  "guide.t3.text": "Şəki piti, Şəki halvası və yerli şirniyyatlar məşhurdur. Halvanı mütləq dadın.",
  "guide.t4.title": "Harada qalmalı?",
  "guide.t4.text": "Tarixi mərkəzdə karvansaray otelləri və kiçik ailə mehmanxanaları var. Yayda əvvəlcədən sifariş etmək məsləhətdir.",

  "contact.title": "Əlaqə",
  "contact.subtitle": "Sualınız və ya təklifiniz var? Yazın.",
  "contact.name": "Adınız",
  "contact.email": "Email",
  "contact.message": "Mesajınız",
  "contact.send": "Göndər",
  "contact.sending": "Göndərilir...",
  "contact.success": "Mesajınız göndərildi. Təşəkkür edirik!",

  "login.title": "Giriş",
  "login.email": "Email",
  "login.password": "Şifrə",
  "login.submit": "Daxil ol",
  "login.wait": "Gözləyin...",
  "login.noAccount": "Hesabınız yoxdur?",
  "login.signup": "Qeydiyyat",
  "login.error": "Giriş alınmadı. Serverə qoşulmaq mümkün olmadı.",

  "register.title": "Qeydiyyat",
  "register.name": "Ad",
  "register.password": "Şifrə (ən azı 6 simvol)",
  "register.submit": "Qeydiyyatdan keç",
  "register.hasAccount": "Artıq hesabınız var?",
  "register.signin": "Daxil ol",
  "register.short": "Şifrə ən azı 6 simvol olmalıdır.",
  "register.error": "Qeydiyyat alınmadı. Serverə qoşulmaq mümkün olmadı.",

  "notfound.text": "Bu səhifə tapılmadı.",
    "notfound.home": "Ana səhifə",

  "hero.tag": "Azərbaycanı kəşf et",
  "stats.places": "Gəzməli məkan",
  "stats.unesco": "UNESCO Dünya İrsi",
  "stats.baku": "Bakıdan",

  "why.label": "NİYƏ ŞƏKİ",
  "why.title": "Şəkidə nələr var",
  "why.sub": "Böyük Qafqazın ətəyində kiçik şəhər, bir neçə günə piyada gəzmək olar.",
  "why.c1.title": "Tarix",
  "why.c1.text": "Xan sarayı, karvansaraylar və qədim kilsələr bir tarixi mərkəzdə.",
  "why.c2.title": "Sənətkarlıq",
  "why.c2.text": "Şəbəkə pəncərələr, kəlağayı və yerli ipək məmulatı.",
  "why.c3.title": "Təbiət",
  "why.c3.text": "Şəhərin arxasında Böyük Qafqazın meşəli dağları.",
  "why.c4.title": "Mətbəx",
  "why.c4.text": "Şəki piti və Şəki halvası ilk dadılası yeməklərdir.",

  "pop.label": "MƏKANLAR",
  "gal.label": "FOTOLAR",

  "about.l1": "UNESCO siyahısındakı tarixi mərkəz",
  "about.l2": "Şəbəkə pəncərələri və divar rəsmləri ilə Xan sarayı",
  "about.l3": "İpək Yolu tacirlərinin istifadə etdiyi qədim karvansaraylar",
  "about.l4": "Şəhərdən dəqiqələr aralıda dağ və meşə",

  "cta.title": "Şəkiyə səfər planlaşdırırsınız?",
  "cta.text": "Bəyəndiyiniz məkanları saxlamaq üçün hesab yaradın.",
  "cta.button": "Hesab yarat",
};

export const translations: Record<Lang, Record<TKey, string>> = { en, az };
