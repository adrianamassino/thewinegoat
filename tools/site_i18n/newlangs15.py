# -*- coding: utf-8 -*-
"""The 15 site languages of the second wave: vi id uk he bg sr mk lt lv et ka hy ms hi dv.
Same tables as newlangs.py (which appends these to its own, so every builder sees one list of languages added later).

Codes and scripts
- Serbian is published in Latin script in /sr/: <html lang="sr-Latn">, listed in every hreflang cluster as sr-Latn
  and sr (same URL). Latin is the script most Serbian readers use online and the one shared with Montenegro, where
  the same language is read in Latin. The plain sr code already matches Serbian readers in every country, Montenegro
  included, so no sr-ME is added: the site's hreflang policy (tools/seo_tech/internal_links.py hreflang_regions)
  removes a country code that points to the same URL as its language code. A Cyrillic edition can be added later as
  its own folder (sr-cyrl) without changing these URLs.
- Hebrew (he) and Dhivehi (dv, Thaana script) are right-to-left: <html dir="rtl"> like Arabic (RTL below).
- Ukrainian, Bulgarian, Macedonian (Cyrillic), Hebrew, Georgian, Armenian, Hindi and Dhivehi use the English slugs
  under their folder (as ru/el/ar/ja… do); the Latin-script languages (vi id ms lt lv et sr) have localised ASCII slugs.
- Fonts for scripts the brand fonts do not cover: tools/site_i18n/script_fonts.py (self-hosted subsets, system fonts first).

Register: informal "you" where learning apps use it, never gendered forms addressed to the reader (LANG_NOTES.json)."""

LANGS = ['vi', 'id', 'uk', 'he', 'bg', 'sr', 'mk', 'lt', 'lv', 'et', 'ka', 'hy', 'ms', 'hi', 'dv']
HREF = {'sr': 'sr-Latn'}
ALSO = {'sr': ['sr']}
RTL = {'he', 'dv'}

LNAME = {'vi': 'Tiếng Việt', 'id': 'Bahasa Indonesia', 'uk': 'Українська', 'he': 'עברית', 'bg': 'Български', 'sr': 'Srpski',
         'mk': 'Македонски', 'lt': 'Lietuvių', 'lv': 'Latviešu', 'et': 'Eesti', 'ka': 'ქართული', 'hy': 'Հայերեն',
         'ms': 'Bahasa Melayu', 'hi': 'हिन्दी', 'dv': 'ދިވެހި'}
OGLOC = {'vi': 'vi_VN', 'id': 'id_ID', 'uk': 'uk_UA', 'he': 'he_IL', 'bg': 'bg_BG', 'sr': 'sr_RS', 'mk': 'mk_MK', 'lt': 'lt_LT',
         'lv': 'lv_LV', 'et': 'et_EE', 'ka': 'ka_GE', 'hy': 'hy_AM', 'ms': 'ms_MY', 'hi': 'hi_IN', 'dv': 'dv_MV'}
START = {'vi': 'Bắt đầu miễn phí', 'id': 'Mulai gratis', 'uk': 'Почати безкоштовно', 'he': 'להתחיל בחינם', 'bg': 'Започни безплатно',
         'sr': 'Počni besplatno', 'mk': 'Започни бесплатно', 'lt': 'Pradėk nemokamai', 'lv': 'Sāc bez maksas', 'et': 'Alusta tasuta',
         'ka': 'დაიწყე უფასოდ', 'hy': 'Սկսիր անվճար', 'ms': 'Mula secara percuma', 'hi': 'मुफ़्त में शुरू करें', 'dv': 'ހިލޭ ފަށާ'}
UPDATED = {'vi': 'Cập nhật', 'id': 'Diperbarui', 'uk': 'Оновлено', 'he': 'עודכן', 'bg': 'Актуализирано', 'sr': 'Ažurirano',
           'mk': 'Ажурирано', 'lt': 'Atnaujinta', 'lv': 'Atjaunināts', 'et': 'Uuendatud', 'ka': 'განახლდა', 'hy': 'Թարմացվել է',
           'ms': 'Dikemas kini', 'hi': 'अपडेट किया गया', 'dv': 'އަޕްޑޭޓްކުރީ'}
LANGNAV = {'vi': 'Ngôn ngữ', 'id': 'Bahasa', 'uk': 'Мова', 'he': 'שפה', 'bg': 'Език', 'sr': 'Jezik', 'mk': 'Јазик', 'lt': 'Kalba',
           'lv': 'Valoda', 'et': 'Keel', 'ka': 'ენა', 'hy': 'Լեզու', 'ms': 'Bahasa', 'hi': 'भाषा', 'dv': 'ބަސް'}

# home, faq, more spirits guides, start Spirits 1, open the app, start free, updated, in short, show the answer, answer, why
UI = {
 'vi': ('Trang chủ', 'Câu hỏi thường gặp', 'Thêm hướng dẫn về rượu mạnh', 'Bắt đầu Spirits Cấp độ 1 miễn phí', 'Mở ứng dụng', 'Bắt đầu miễn phí', 'Cập nhật', 'Tóm tắt', 'Xem đáp án', 'Đáp án:', 'Vì sao:'),
 'id': ('Beranda', 'Pertanyaan umum', 'Panduan spirits lainnya', 'Mulai Spirits Level 1 gratis', 'Buka aplikasi', 'Mulai gratis', 'Diperbarui', 'Singkatnya', 'Lihat jawaban', 'Jawaban:', 'Alasannya:'),
 'uk': ('Головна', 'Часті запитання', 'Більше посібників про міцні напої', 'Почати Spirits рівень 1 безкоштовно', 'Відкрити застосунок', 'Почати безкоштовно', 'Оновлено', 'Коротко', 'Показати відповідь', 'Відповідь:', 'Чому:'),
 'he': ('דף הבית', 'שאלות נפוצות', 'עוד מדריכים על משקאות חריפים', 'להתחיל את Spirits רמה 1 בחינם', 'לפתוח את האפליקציה', 'להתחיל בחינם', 'עודכן', 'בקצרה', 'להצגת התשובה', 'תשובה:', 'למה:'),
 'bg': ('Начало', 'Често задавани въпроси', 'Още ръководства за спиртни напитки', 'Започни Spirits ниво 1 безплатно', 'Отвори приложението', 'Започни безплатно', 'Актуализирано', 'Накратко', 'Покажи отговора', 'Отговор:', 'Защо:'),
 'sr': ('Početna', 'Česta pitanja', 'Još vodiča o žestokim pićima', 'Počni Spirits nivo 1 besplatno', 'Otvori aplikaciju', 'Počni besplatno', 'Ažurirano', 'Ukratko', 'Prikaži odgovor', 'Odgovor:', 'Zašto:'),
 'mk': ('Почетна', 'Чести прашања', 'Уште водичи за жестоки пијалаци', 'Започни Spirits ниво 1 бесплатно', 'Отвори ја апликацијата', 'Започни бесплатно', 'Ажурирано', 'Накратко', 'Прикажи го одговорот', 'Одговор:', 'Зошто:'),
 'lt': ('Pradžia', 'Dažni klausimai', 'Daugiau gidų apie spiritinius gėrimus', 'Pradėk Spirits 1 lygį nemokamai', 'Atidaryti programėlę', 'Pradėk nemokamai', 'Atnaujinta', 'Trumpai', 'Rodyti atsakymą', 'Atsakymas:', 'Kodėl:'),
 'lv': ('Sākums', 'Biežāk uzdotie jautājumi', 'Vairāk ceļvežu par stiprajiem dzērieniem', 'Sāc Spirits 1. līmeni bez maksas', 'Atvērt lietotni', 'Sāc bez maksas', 'Atjaunināts', 'Īsumā', 'Rādīt atbildi', 'Atbilde:', 'Kāpēc:'),
 'et': ('Avaleht', 'Korduma kippuvad küsimused', 'Veel juhendeid kangete jookide kohta', 'Alusta Spirits 1. taset tasuta', 'Ava rakendus', 'Alusta tasuta', 'Uuendatud', 'Lühidalt', 'Näita vastust', 'Vastus:', 'Miks:'),
 'ka': ('მთავარი', 'ხშირად დასმული კითხვები', 'მეტი გზამკვლევი სპირტიან სასმელებზე', 'დაიწყე Spirits-ის დონე 1 უფასოდ', 'აპის გახსნა', 'დაიწყე უფასოდ', 'განახლდა', 'მოკლედ', 'პასუხის ჩვენება', 'პასუხი:', 'რატომ:'),
 'hy': ('Գլխավոր', 'Հաճախ տրվող հարցեր', 'Ավելի շատ ուղեցույցներ թունդ խմիչքների մասին', 'Սկսիր Spirits մակարդակ 1-ը անվճար', 'Բացել հավելվածը', 'Սկսիր անվճար', 'Թարմացվել է', 'Համառոտ', 'Ցույց տալ պատասխանը', 'Պատասխան՝', 'Ինչու՝'),
 'ms': ('Laman utama', 'Soalan lazim', 'Lagi panduan tentang spirit', 'Mula Spirits Tahap 1 secara percuma', 'Buka aplikasi', 'Mula secara percuma', 'Dikemas kini', 'Ringkasnya', 'Tunjukkan jawapan', 'Jawapan:', 'Sebabnya:'),
 'hi': ('होम', 'अक्सर पूछे जाने वाले सवाल', 'स्पिरिट्स पर और गाइड', 'Spirits लेवल 1 मुफ़्त में शुरू करें', 'ऐप खोलें', 'मुफ़्त में शुरू करें', 'अपडेट किया गया', 'संक्षेप में', 'जवाब दिखाएँ', 'जवाब:', 'क्यों:'),
 'dv': ('މައި ޞަފްޙާ', 'ގިނައިން ކުރެވޭ ސުވާލުތައް', 'ސްޕިރިޓްސްއާ ބެހޭ އިތުރު ގައިޑުތައް', 'Spirits ލެވެލް 1 ހިލޭ ފަށާ', 'އެޕް ހުޅުވާ', 'ހިލޭ ފަށާ', 'އަޕްޑޭޓްކުރީ', 'ކުރުކޮށް', 'ޖަވާބު ދައްކާ', 'ޖަވާބު:', 'ސަބަބު:'),
}
MORE = {'vi': 'Thêm công cụ ôn thi WSET', 'id': 'Alat lain untuk persiapan WSET kamu', 'uk': 'Більше інструментів для підготовки до WSET',
        'he': 'עוד כלים להכנה ל-WSET', 'bg': 'Още инструменти за подготовка за WSET', 'sr': 'Još alata za pripremu za WSET',
        'mk': 'Уште алатки за подготовка за WSET', 'lt': 'Daugiau įrankių pasiruošti WSET', 'lv': 'Vairāk rīku gatavošanās WSET eksāmenam',
        'et': 'Veel tööriistu WSET-i eksamiks valmistumiseks', 'ka': 'მეტი ინსტრუმენტი WSET-ისთვის მოსამზადებლად',
        'hy': 'Ավելի շատ գործիքներ WSET-ին պատրաստվելու համար', 'ms': 'Lagi alat untuk persediaan WSET anda',
        'hi': 'WSET की तैयारी के लिए और टूल', 'dv': 'WSET އަށް ތައްޔާރުވުމަށް އިތުރު ޓޫލްތައް'}

# guide directory: heading, then the categories in CATS order (tools/seo_tech/internal_links.py)
GUIDEDIR = {
 'vi': ['Tất cả hướng dẫn WSET', 'WSET Cấp độ 1', 'WSET Cấp độ 2', 'WSET Cấp độ 3', 'WSET Diploma', 'Câu hỏi luyện tập', 'Đề thi thử', 'Hướng dẫn học', 'Cách vượt qua kỳ thi WSET', 'WSET Spirits', 'Trường và đơn vị đào tạo WSET', 'Thêm hướng dẫn'],
 'id': ['Semua panduan WSET', 'WSET Level 1', 'WSET Level 2', 'WSET Level 3', 'WSET Diploma', 'Soal latihan', 'Ujian simulasi', 'Panduan belajar', 'Cara lulus ujian WSET', 'WSET Spirits', 'Sekolah dan penyelenggara WSET', 'Panduan lainnya'],
 'uk': ['Усі посібники WSET', 'WSET рівень 1', 'WSET рівень 2', 'WSET рівень 3', 'WSET Diploma', 'Тренувальні запитання', 'Пробні іспити', 'Навчальні посібники', 'Як скласти іспити WSET', 'WSET Spirits', 'Школи та провайдери WSET', 'Більше посібників'],
 'he': ['כל המדריכים ל-WSET', 'WSET רמה 1', 'WSET רמה 2', 'WSET רמה 3', 'WSET Diploma', 'שאלות תרגול', 'מבחני דמה', 'מדריכי לימוד', 'איך עוברים את מבחני WSET', 'WSET Spirits', 'בתי ספר וספקי קורסים של WSET', 'עוד מדריכים'],
 'bg': ['Всички ръководства за WSET', 'WSET ниво 1', 'WSET ниво 2', 'WSET ниво 3', 'WSET Diploma', 'Въпроси за упражнение', 'Пробни изпити', 'Учебни ръководства', 'Как да вземеш изпитите на WSET', 'WSET Spirits', 'Училища и доставчици на WSET', 'Още ръководства'],
 'sr': ['Svi WSET vodiči', 'WSET nivo 1', 'WSET nivo 2', 'WSET nivo 3', 'WSET Diploma', 'Pitanja za vežbu', 'Probni ispiti', 'Vodiči za učenje', 'Kako položiti WSET ispite', 'WSET Spirits', 'WSET škole i provajderi', 'Još vodiča'],
 'mk': ['Сите водичи за WSET', 'WSET ниво 1', 'WSET ниво 2', 'WSET ниво 3', 'WSET Diploma', 'Прашања за вежбање', 'Пробни испити', 'Водичи за учење', 'Како да ги положиш испитите на WSET', 'WSET Spirits', 'Училишта и даватели на WSET', 'Уште водичи'],
 'lt': ['Visi WSET gidai', 'WSET 1 lygis', 'WSET 2 lygis', 'WSET 3 lygis', 'WSET Diploma', 'Praktiniai klausimai', 'Bandomieji egzaminai', 'Mokymosi gidai', 'Kaip išlaikyti WSET egzaminus', 'WSET Spirits', 'WSET mokyklos ir mokymų teikėjai', 'Daugiau gidų'],
 'lv': ['Visi WSET ceļveži', 'WSET 1. līmenis', 'WSET 2. līmenis', 'WSET 3. līmenis', 'WSET Diploma', 'Prakses jautājumi', 'Izmēģinājuma eksāmeni', 'Mācību ceļveži', 'Kā nokārtot WSET eksāmenus', 'WSET Spirits', 'WSET skolas un mācību sniedzēji', 'Vairāk ceļvežu'],
 'et': ['Kõik WSET-i juhendid', 'WSET 1. tase', 'WSET 2. tase', 'WSET 3. tase', 'WSET Diploma', 'Harjutusküsimused', 'Proovieksamid', 'Õppejuhendid', 'Kuidas WSET-i eksamid sooritada', 'WSET Spirits', 'WSET-i koolid ja koolitajad', 'Veel juhendeid'],
 'ka': ['WSET-ის ყველა გზამკვლევი', 'WSET დონე 1', 'WSET დონე 2', 'WSET დონე 3', 'WSET Diploma', 'სავარჯიშო კითხვები', 'საცდელი გამოცდები', 'სასწავლო გზამკვლევები', 'როგორ ჩავაბაროთ WSET-ის გამოცდები', 'WSET Spirits', 'WSET-ის სკოლები და პროვაიდერები', 'მეტი გზამკვლევი'],
 'hy': ['WSET-ի բոլոր ուղեցույցները', 'WSET մակարդակ 1', 'WSET մակարդակ 2', 'WSET մակարդակ 3', 'WSET Diploma', 'Վարժական հարցեր', 'Փորձնական քննություններ', 'Ուսումնական ուղեցույցներ', 'Ինչպես հանձնել WSET-ի քննությունները', 'WSET Spirits', 'WSET-ի դպրոցներ և դասընթացավարներ', 'Ավելի շատ ուղեցույցներ'],
 'ms': ['Semua panduan WSET', 'WSET Tahap 1', 'WSET Tahap 2', 'WSET Tahap 3', 'WSET Diploma', 'Soalan latihan', 'Peperiksaan percubaan', 'Panduan belajar', 'Cara lulus peperiksaan WSET', 'WSET Spirits', 'Sekolah dan penyedia WSET', 'Lagi panduan'],
 'hi': ['सभी WSET गाइड', 'WSET लेवल 1', 'WSET लेवल 2', 'WSET लेवल 3', 'WSET Diploma', 'अभ्यास प्रश्न', 'मॉक परीक्षाएँ', 'स्टडी गाइड', 'WSET परीक्षाएँ कैसे पास करें', 'WSET Spirits', 'WSET स्कूल और प्रदाता', 'और गाइड'],
 'dv': ['WSET ގެ ހުރިހާ ގައިޑެއް', 'WSET ލެވެލް 1', 'WSET ލެވެލް 2', 'WSET ލެވެލް 3', 'WSET Diploma', 'ޕްރެކްޓިސް ސުވާލުތައް', 'މޮކް އިމްތިޙާނުތައް', 'ދިރާސާ ގައިޑުތައް', 'WSET އިމްތިޙާނުތަކުން ފާސްވާނެ ގޮތް', 'WSET Spirits', 'WSET ސްކޫލުތަކާއި ޕްރޮވައިޑަރުން', 'އިތުރު ގައިޑުތައް'],
}
SCHOOL_LABEL = {'vi': 'Dành cho trường học', 'id': 'Untuk sekolah', 'uk': 'Для шкіл', 'he': 'לבתי ספר', 'bg': 'За училища', 'sr': 'Za škole',
                'mk': 'За училишта', 'lt': 'Mokykloms', 'lv': 'Skolām', 'et': 'Koolidele', 'ka': 'სკოლებისთვის', 'hy': 'Դպրոցների համար',
                'ms': 'Untuk sekolah', 'hi': 'स्कूलों के लिए', 'dv': 'ސްކޫލުތަކަށް'}
LV_HEAD = {'vi': 'Hướng dẫn đầy đủ theo từng cấp độ', 'id': 'Panduan lengkap, level demi level', 'uk': 'Повні посібники, рівень за рівнем',
           'he': 'המדריכים המלאים, רמה אחר רמה', 'bg': 'Пълните ръководства, ниво по ниво', 'sr': 'Kompletni vodiči, nivo po nivo',
           'mk': 'Целосните водичи, ниво по ниво', 'lt': 'Išsamūs gidai, lygis po lygio', 'lv': 'Pilnie ceļveži, līmenis pa līmenim',
           'et': 'Täielikud juhendid, tase taseme kaupa', 'ka': 'სრული გზამკვლევები, დონიდან დონემდე', 'hy': 'Ամբողջական ուղեցույցները՝ մակարդակ առ մակարդակ',
           'ms': 'Panduan lengkap, tahap demi tahap', 'hi': 'पूरी गाइड, लेवल-दर-लेवल', 'dv': 'ފުރިހަމަ ގައިޑުތައް، ލެވެލް ލެވެލަށް'}
LV_N = {'vi': 'Cấp độ {n}', 'id': 'Level {n}', 'uk': 'Рівень {n}', 'he': 'רמה {n}', 'bg': 'Ниво {n}', 'sr': 'Nivo {n}', 'mk': 'Ниво {n}',
        'lt': '{n} lygis', 'lv': '{n}. līmenis', 'et': '{n}. tase', 'ka': 'დონე {n}', 'hy': 'Մակարդակ {n}', 'ms': 'Tahap {n}', 'hi': 'लेवल {n}',
        'dv': 'ލެވެލް {n}'}

ABOUT = {'vi': 'Giới thiệu', 'id': 'Tentang kami', 'uk': 'Про нас', 'he': 'אודות', 'bg': 'За нас', 'sr': 'O nama', 'mk': 'За нас',
         'lt': 'Apie mus', 'lv': 'Par mums', 'et': 'Meist', 'ka': 'ჩვენ შესახებ', 'hy': 'Մեր մասին', 'ms': 'Tentang kami',
         'hi': 'हमारे बारे में', 'dv': 'އަހަރެމެންނާ ބެހޭ'}
PH_LABEL = {'vi': 'Nguồn ảnh', 'id': 'Kredit foto', 'uk': 'Автори фотографій', 'he': 'קרדיט לתמונות', 'bg': 'Автори на снимките',
            'sr': 'Autori fotografija', 'mk': 'Автори на фотографиите', 'lt': 'Nuotraukų autoriai', 'lv': 'Fotoattēlu autori',
            'et': 'Fotode autorid', 'ka': 'ფოტოების ავტორები', 'hy': 'Լուսանկարների հեղինակներ', 'ms': 'Kredit foto', 'hi': 'फ़ोटो क्रेडिट',
            'dv': 'ފޮޓޯގެ ކްރެޑިޓް'}
PHOTO = {'vi': 'Ảnh', 'id': 'Foto', 'uk': 'Фото', 'he': 'צילום', 'bg': 'Снимка', 'sr': 'Fotografija', 'mk': 'Фотографија', 'lt': 'Nuotrauka',
         'lv': 'Foto', 'et': 'Foto', 'ka': 'ფოტო', 'hy': 'Լուսանկար', 'ms': 'Foto', 'hi': 'फ़ोटो', 'dv': 'ފޮޓޯ'}
PARTNER = {'vi': 'Chương trình đối tác', 'id': 'Program kemitraan', 'uk': 'Партнерська програма', 'he': 'תוכנית שותפים',
           'bg': 'Партньорска програма', 'sr': 'Partnerski program', 'mk': 'Партнерска програма', 'lt': 'Partnerių programa',
           'lv': 'Partneru programma', 'et': 'Partnerprogramm', 'ka': 'პარტნიორული პროგრამა', 'hy': 'Գործընկերային ծրագիր',
           'ms': 'Program rakan kongsi', 'hi': 'पार्टनर प्रोग्राम', 'dv': 'ޕާޓްނަރ ޕްރޮގްރާމް'}

# conversion buttons in the guides (tools/seo_tech/cta.py); no gendered forms addressed to the reader
CTA = {
 'vi': {'test': 'Làm bài kiểm tra', 'start': 'Bắt đầu miễn phí', 'signup': 'Đăng ký ngay',
        'a': 'Bạn đã sẵn sàng đến đâu? Kiểm tra trình độ với một bài test nhanh.',
        'b': 'Áp dụng ngay những gì vừa đọc: câu hỏi kèm giải thích, theo nhịp độ của riêng bạn.',
        'c': 'Sẵn sàng bắt đầu? Tạo tài khoản và theo một lộ trình học xây dựng quanh ngày thi của bạn.',
        'unit': 'Chọn học phần', 'd': 'Chọn học phần Diploma bạn đang ôn và học với bài giảng, câu hỏi và bài trả lời viết.'},
 'id': {'test': 'Ikuti tes', 'start': 'Mulai gratis', 'signup': 'Daftar sekarang',
        'a': 'Seberapa siap kamu? Cek levelmu dengan tes singkat.',
        'b': 'Praktikkan apa yang baru kamu baca: soal dengan penjelasan, sesuai ritmemu.',
        'c': 'Siap mulai? Buat akun dan ikuti rencana belajar yang disusun berdasarkan tanggal ujianmu.',
        'unit': 'Pilih unitmu', 'd': 'Pilih unit Diploma yang sedang kamu persiapkan, lalu pelajari lewat materi, soal, dan jawaban tertulis.'},
 'uk': {'test': 'Пройти тест', 'start': 'Почати безкоштовно', 'signup': 'Зареєструватися',
        'a': 'Де ти зараз у підготовці? Перевір свій рівень коротким тестом.',
        'b': 'Закріпи щойно прочитане на практиці: запитання з поясненнями, у власному темпі.',
        'c': 'Можна починати? Створи акаунт і рухайся за навчальним планом, складеним під дату твого іспиту.',
        'unit': 'Обери модуль', 'd': 'Обери модуль Diploma, до якого готуєшся, і вивчай його з уроками, запитаннями та письмовими відповідями.'},
 'he': {'test': 'לעשות את המבחן', 'start': 'להתחיל בחינם', 'signup': 'להרשמה עכשיו',
        'a': 'איפה אתם עומדים? בדקו את הרמה שלכם במבחן קצר.',
        'b': 'מתרגלים את מה שקראתם: שאלות עם הסברים, בקצב שלכם.',
        'c': 'אפשר להתחיל? פתחו חשבון ועקבו אחרי תוכנית לימוד שבנויה סביב תאריך המבחן שלכם.',
        'unit': 'בחירת יחידה', 'd': 'בחרו את יחידת ה-Diploma שאליה אתם מתכוננים ולמדו אותה עם שיעורים, שאלות ותשובות כתובות.'},
 'bg': {'test': 'Направи теста', 'start': 'Започни безплатно', 'signup': 'Регистрирай се',
        'a': 'Докъде стигна подготовката ти? Провери нивото си с кратък тест.',
        'b': 'Приложи прочетеното на практика: въпроси с обяснения, в твоето темпо.',
        'c': 'Да започваме? Създай профил и следвай учебен план, съобразен с датата на изпита ти.',
        'unit': 'Избери модул', 'd': 'Избери модула от Diploma, за който се готвиш, и го учи с уроци, въпроси и писмени отговори.'},
 'sr': {'test': 'Uradi test', 'start': 'Počni besplatno', 'signup': 'Registruj se',
        'a': 'Gde si trenutno? Proveri svoj nivo kratkim testom.',
        'b': 'Pretvori pročitano u praksu: pitanja sa objašnjenjima, svojim tempom.',
        'c': 'Možemo da počnemo? Otvori nalog i prati plan učenja prilagođen datumu tvog ispita.',
        'unit': 'Izaberi modul', 'd': 'Izaberi Diploma modul za koji se pripremaš i uči ga uz lekcije, pitanja i pisane odgovore.'},
 'mk': {'test': 'Направи го тестот', 'start': 'Започни бесплатно', 'signup': 'Регистрирај се',
        'a': 'Каде си сега? Провери го своето ниво со краток тест.',
        'b': 'Примени го прочитаното во пракса: прашања со објаснувања, со свое темпо.',
        'c': 'Да почнеме? Отвори профил и следи план за учење прилагоден на датумот на твојот испит.',
        'unit': 'Избери модул', 'd': 'Избери го модулот од Diploma за кој се подготвуваш и учи го со лекции, прашања и писмени одговори.'},
 'lt': {'test': 'Atlik testą', 'start': 'Pradėk nemokamai', 'signup': 'Užsiregistruok',
        'a': 'Kur esi dabar? Pasitikrink savo lygį trumpu testu.',
        'b': 'Pritaikyk ką tik perskaitytą praktiškai: klausimai su paaiškinimais, savo tempu.',
        'c': 'Pradedame? Susikurk paskyrą ir laikykis mokymosi plano, sudaryto pagal tavo egzamino datą.',
        'unit': 'Pasirink modulį', 'd': 'Pasirink Diploma modulį, kuriam ruošiesi, ir mokykis su pamokomis, klausimais ir rašytiniais atsakymais.'},
 'lv': {'test': 'Izpildi testu', 'start': 'Sāc bez maksas', 'signup': 'Reģistrējies',
        'a': 'Kur tu esi pašlaik? Pārbaudi savu līmeni ar īsu testu.',
        'b': 'Izmēģini izlasīto praksē: jautājumi ar skaidrojumiem, tavā tempā.',
        'c': 'Sākam? Izveido kontu un seko mācību plānam, kas veidots pēc tava eksāmena datuma.',
        'unit': 'Izvēlies moduli', 'd': 'Izvēlies Diploma moduli, kuram gatavojies, un apgūsti to ar nodarbībām, jautājumiem un rakstiskām atbildēm.'},
 'et': {'test': 'Tee test', 'start': 'Alusta tasuta', 'signup': 'Registreeru kohe',
        'a': 'Kui valmis sa oled? Kontrolli oma taset kiire testiga.',
        'b': 'Pane just loetu proovile: küsimused koos selgitustega, omas tempos.',
        'c': 'Valmis alustama? Loo konto ja järgi õppeplaani, mis on koostatud sinu eksamikuupäeva järgi.',
        'unit': 'Vali moodul', 'd': 'Vali Diploma moodul, milleks valmistud, ja õpi seda tundide, küsimuste ja kirjalike vastuste abil.'},
 'ka': {'test': 'გაიარე ტესტი', 'start': 'დაიწყე უფასოდ', 'signup': 'დარეგისტრირდი ახლავე',
        'a': 'რამდენად მზად ხარ? შეამოწმე შენი დონე მოკლე ტესტით.',
        'b': 'წაკითხული პრაქტიკაში გამოიყენე: კითხვები განმარტებებით, შენი ტემპით.',
        'c': 'დავიწყოთ? შექმენი ანგარიში და მიჰყევი სასწავლო გეგმას, რომელიც შენი გამოცდის თარიღზეა მორგებული.',
        'unit': 'აირჩიე მოდული', 'd': 'აირჩიე Diploma-ს მოდული, რომლისთვისაც ემზადები, და ისწავლე გაკვეთილებით, კითხვებით და წერითი პასუხებით.'},
 'hy': {'test': 'Անցիր թեստը', 'start': 'Սկսիր անվճար', 'signup': 'Գրանցվիր հիմա',
        'a': 'Որքանո՞վ ես պատրաստ։ Ստուգիր մակարդակդ կարճ թեստով։',
        'b': 'Կիրառիր նոր կարդացածդ՝ հարցեր բացատրություններով, քո տեմպով։',
        'c': 'Սկսե՞նք։ Ստեղծիր հաշիվ և հետևիր ուսումնական պլանին, որը կառուցված է քո քննության օրվա շուրջ։',
        'unit': 'Ընտրիր մոդուլը', 'd': 'Ընտրիր Diploma-ի այն մոդուլը, որին պատրաստվում ես, և սովորիր այն դասերով, հարցերով ու գրավոր պատասխաններով։'},
 'ms': {'test': 'Ambil ujian', 'start': 'Mula secara percuma', 'signup': 'Daftar sekarang',
        'a': 'Sejauh mana anda bersedia? Semak tahap anda dengan ujian ringkas.',
        'b': 'Praktikkan apa yang baru anda baca: soalan berserta penjelasan, mengikut rentak anda sendiri.',
        'c': 'Sedia untuk bermula? Cipta akaun dan ikuti pelan belajar yang dibina berdasarkan tarikh peperiksaan anda.',
        'unit': 'Pilih unit anda', 'd': 'Pilih unit Diploma yang sedang anda sediakan dan pelajarinya melalui pelajaran, soalan dan jawapan bertulis.'},
 'hi': {'test': 'टेस्ट दें', 'start': 'मुफ़्त में शुरू करें', 'signup': 'अभी साइन अप करें',
        'a': 'आपकी तैयारी कहाँ तक पहुँची? एक छोटे टेस्ट से अपना लेवल जाँचें।',
        'b': 'अभी जो पढ़ा, उसका अभ्यास करें: व्याख्या के साथ प्रश्न, अपनी रफ़्तार से।',
        'c': 'शुरुआत करें? अपना अकाउंट बनाएँ और अपनी परीक्षा की तारीख़ के हिसाब से बने स्टडी प्लान का पालन करें।',
        'unit': 'अपनी यूनिट चुनें', 'd': 'अपनी तैयारी वाली Diploma यूनिट चुनें और उसे पाठों, प्रश्नों और लिखित उत्तरों के साथ पढ़ें।'},
 'dv': {'test': 'ޓެސްޓް ހައްދަވާ', 'start': 'ހިލޭ ފަށާ', 'signup': 'މިހާރު ސައިން އަޕް ކުރައްވާ',
        'a': 'ތިބާ ކިހާ ތައްޔާރެއް؟ ކުރު ޓެސްޓަކުން ލެވެލް ބައްލަވާ.',
        'b': 'މިހާރު ކިޔުނު ކަންތައް ޕްރެކްޓިސް ކުރައްވާ: ޝަރަހަކާއެކު ސުވާލުތައް، ތިބާގެ އަމިއްލަ ރޭވުމަށް.',
        'c': 'ފަށަން ތައްޔާރުތަ؟ އެކައުންޓެއް ހައްދަވައި، އިމްތިޙާނުގެ ތާރީޚާ ގުޅުވައިގެން ހަދާފައިވާ ދިރާސާ ޕްލޭނަށް ތަބާވެލައްވާ.',
        'unit': 'ޔުނިޓް ޚިޔާރުކުރައްވާ', 'd': 'ތައްޔާރުވަމުން ގެންދަވާ Diploma ޔުނިޓް ޚިޔާރުކޮށް، ފިލާވަޅުތަކާއި ސުވާލުތަކާއި ލިޔެގެން ދޭ ޖަވާބުތަކުން ދިރާސާކުރައްވާ.'},
}
# trust line (tools/geo/sitewide.py): never "official", never a claim of affiliation
VERIFIED = {
 'vi': 'Nội dung đã được kiểm chứng và cập nhật thường xuyên theo đặc tả kỳ thi hiện hành.',
 'id': 'Konten telah diverifikasi dan diperbarui secara berkala sesuai spesifikasi ujian terkini.',
 'uk': 'Зміст перевірено, він регулярно оновлюється відповідно до чинних специфікацій іспиту.',
 'he': 'התוכן נבדק ומתעדכן באופן קבוע בהתאם למפרטי הבחינה העדכניים.',
 'bg': 'Съдържанието е проверено и се актуализира редовно според текущите спецификации на изпита.',
 'sr': 'Sadržaj je proveren i redovno se ažurira prema važećim specifikacijama ispita.',
 'mk': 'Содржината е проверена и редовно се ажурира според важечките спецификации на испитот.',
 'lt': 'Turinys patikrintas ir reguliariai atnaujinamas pagal galiojančias egzamino specifikacijas.',
 'lv': 'Saturs ir pārbaudīts un regulāri atjaunināts atbilstoši spēkā esošajām eksāmena specifikācijām.',
 'et': 'Sisu on kontrollitud ja seda uuendatakse regulaarselt vastavalt kehtivatele eksaminõuetele.',
 'ka': 'შინაარსი გადამოწმებულია და რეგულარულად ახლდება გამოცდის მოქმედი სპეციფიკაციების მიხედვით.',
 'hy': 'Բովանդակությունը ստուգված է և պարբերաբար թարմացվում է քննության գործող պահանջներին համապատասխան։',
 'ms': 'Kandungan telah disemak dan dikemas kini secara berkala mengikut spesifikasi peperiksaan semasa.',
 'hi': 'सामग्री की जाँच की गई है और इसे मौजूदा परीक्षा विनिर्देशों के अनुसार नियमित रूप से अपडेट किया जाता है।',
 'dv': 'މި މައުލޫމާތު ޗެކްކޮށް، މިހާރު ހިނގާ އިމްތިޙާނުގެ ތަފްޞީލުތަކާ އެއްގޮތަށް ގަވާއިދުން އަޕްޑޭޓް ކުރެވޭ.',
}
VERIFIED_SHORT = {
 'vi': 'Đã kiểm chứng · theo đặc tả kỳ thi hiện hành', 'id': 'Terverifikasi · sesuai spesifikasi ujian terkini',
 'uk': 'Перевірено · за чинними специфікаціями іспиту', 'he': 'נבדק · לפי מפרטי הבחינה העדכניים',
 'bg': 'Проверено · по текущите спецификации на изпита', 'sr': 'Provereno · prema važećim specifikacijama ispita',
 'mk': 'Проверено · според важечките спецификации', 'lt': 'Patikrinta · pagal galiojančias specifikacijas',
 'lv': 'Pārbaudīts · atbilstoši spēkā esošajām specifikācijām', 'et': 'Kontrollitud · kehtivate eksaminõuete järgi',
 'ka': 'გადამოწმებულია · მოქმედი სპეციფიკაციებით', 'hy': 'Ստուգված է · գործող պահանջներով',
 'ms': 'Disemak · mengikut spesifikasi semasa', 'hi': 'जाँचा गया · मौजूदा विनिर्देशों के अनुसार',
 'dv': 'ޗެކްކުރެވިފައި · މިހާރުގެ ތަފްޞީލުތަކާ އެއްގޮތަށް',
}
# "official" in these languages, for the banned-wording checks
BANNED = (r'chính thức|\bresmi\b|\brasmi|רשמי|офіційн|официал|официјал|zvaničn|oficial|oficiāl|ametlik|ოფიციალურ|'
          r'պաշտոնական|आधिकारिक|ऑफ़िशियल|ऑफिशियल|ރަސްމީ')
