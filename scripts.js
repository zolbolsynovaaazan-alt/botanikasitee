// 10 модуль, әр модульде 10 өсімдік
const plants = {};

// Модуль 1
plants[1] = [
  {name:"Қызылбөрік", latin:"Papaver rhoeas", description:"Қызылбөрік – дала және шөлейт аймақтарда өсетін көпжылдық шөптесін өсімдік.", habitat:"Қазақстанның оңтүстік және батыс өңірлері, Орта Азия", characteristics:"Сабағы тік, жапырақтары жіңішке, ұсақ қызғылт не қызыл реңді гүлшоғыры болады", uses:"Мал азығы ретінде, халық медицинасында өт айдаушы ретінде", image:"images/papaver_rhoeas.jpg"},
  {name:"Жусан", latin:"Artemisia vulgaris", description:"Жусан – хош иісті, эфир майы мол, кең таралған шөл-бөктер өсімдігі.", habitat:"Қазақстанның барлық аймағы, әсіресе шөлейт пен дала", characteristics:"Бұташықты сабағы, сұр-жасыл жапырақтары, ұсақ сары гүлдері бар", uses:"Дәрілік (ас қорытуды жақсарту, микробқа қарсы), мал азығы, эфир майы", image:"images/artemisia_vulgaris.jpg"},
  {name:"Түймедақ", latin:"Bellis perennis", description:"Түймедақ – дәрілік өсімдік, жағымды хош иісті.", habitat:"Еуропа, Азия, Қазақстанның далалық өңірлері", characteristics:"Ақ күлтелі, сары түймелі гүлі бар; сабағы бұтақтанған; жапырағы жіңішке тілімді", uses:"Шай, тыныштандырғыш, қабынуға қарсы дәрі, косметология", image:"images/bellis_perennis.jpg"},
  {name:"Сарымсақ", latin:"Allium sativum", description:"Сарымсақ – жуа тұқымдасына жататын, көпжылдық, мәдени дақыл.", habitat:"Әлем бойынша өсіріледі; Қазақстанда барлық өңірде егіледі", characteristics:"Топталған тістері бар пиязшық, ұзынша жапырақтар, гүлдері сирек пайда болады", uses:"Тағамдық, бактерияға қарсы, иммунитет көтеру, халық медицинасында кең қолданылады", image:"images/allium_sativum.jpg"},
  {name:"Астра", latin:"Aster amellus", description:"Астра – көпжылдық немесе біржылдық сәндік өсімдік.", habitat:"Еуразия, Солтүстік Америка; бақшаларда кең өсіріледі", characteristics:"Түріне байланысты түрлі түсті гүлдері бар; гүлшоғыры себет тәрізді", uses:"Сәндік көгалдандыруда, гүл шоғын жасауға", image:"images/aster_amellus.jpg"},
  {name:"Қызғалдақ", latin:"Tulipa gesneriana", description:"Ерте көктемде гүлдейтін пиязшықты өсімдік.", habitat:"Қазақстан (әсіресе Жетісу, Оңтүстік), Орта Азия, Жерорта теңізі.", characteristics:"Ірі күлтелері бар бір гүл; жапырақтары жалпақ, түтік тәрізді; пиязшығы бар", uses:"Сәндік өсімдік, селекцияда, ландшафт дизайнында", image:"images/tulipa_gesneriana.jpg"},
  {name:"Роза", latin:"Rosa canina", description:"Роза – Бұталы, көпжылдық, хош иісті гүл өсімдігі.", habitat:"Барлық континенттерде өсіріледі", characteristics:"Тікенекті бұтақтары, ірі түрлі түсті гүлдері, қауашақ жемісі", uses:"Сәндік, парфюмерияда, раушан майын алу, шай ретінде", image:"images/rosa_canina.jpg"},
  {name:"Басқы шөп", latin:"Plantago major", description:"Басқы шөп – таулы-далалы аймақта өсетін қатты жапырақты шөп.", habitat:"Еуразияның таулы белдеулері, Қазақстанның шығыс өңірлері", characteristics:"Жіңішке қатты жапырақтар, түпталып өседі, масақты гүлшоғыры бар", uses:"Мал азығы (қатты болғандықтан аз), топырақ бекітуші өсімдік", image:"images/plantago_major.jpg"},
  {name:"Сүтті шөп", latin:"Euphorbia peplus", description:"Сүтті шөп – сүтті шырын бөлетін уытты өсімдік.", habitat:"Қазақстанның құрғақ аймақтарында жиі кездеседі", characteristics:"Сабақ кескенде ақ шырын бөледі; жапырағы мен гүлшоғыры түрге байланысты әртүрлі.", uses:"Халық медицинасында аз мөлшерде қолданылады; топырақты қорғау", image:"images/euphorbia_peplus.jpg"},
  {name:"Қызғылт шөп", latin:"Dianthus caryophyllus", description:"Қызғылт шөп - әдетте қызғылт немесе күлгін гүлді, далада өсетін шөптесін өсімдік.", habitat:"Сабағы тік, гүлдері қызғылт, жапырағы салалы", characteristics:"Қызғылт гүлдері, сәндік", uses:"Декоративті, кейбір түрлерінің дәрілік қасиеті бар", image:"images/dianthus_caryophyllus.jpg"}
];

// Модуль 2
plants[2] = [
  {name:"Қарағай", latin:"Pinus sylvestris", description:"Қарағай – қылқан жапырақты, ұзақ өмір сүретін ағаш, фитонцид бөлетін таза ауа қалыптастырады.", habitat:"Солтүстік жарты шар; Қазақстанда – Шығыс, Солтүстік және Борлық аймақтар.", characteristics:"Ине тәрізді жапырақ, қоңыр қабық, сопақша бүрлері бар; биіктігі 20–40 м", uses:"Құрылыс, медицина (қарағай шайыры), эфир майы, сәндік көгалдандыру", image:"images/pinus_sylvestris.jpg"},
  {name:"Бөрікшөп", latin:"Digitalis purpurea", description:"Бөрікшөп – хош иісті көпжылдық шөп, халық медицинасында белгілі.", habitat:"Еуропа, Ресей, Қазақстанның орманды-дала аймақтары", characteristics:"Ашық сары түйме тәрізді гүлшоғыры, тілімделген жапырақтар, биіктігі 50–120 см", uses:"Құрт-құмырсқаларға қарсы, асқорытуға арналған дәрілік шикізат", image:"images/digitalis_purpurea.jpg"},
  {name:"Шырша", latin:"Abies alba", description:"Шырша – қылқан жапырақты, мәңгі жасыл ағаш.", habitat:"Солтүстік Еуразия, таулы аймақтар; Қазақстанда – Алтай, Жоңғар Алатауы", characteristics:"Ұзын конус пішінді тәж; төртқырлы қылқандары; ірі салбыраған бүрлері", uses:"Ағаш өңдеу, эфир майлары, жаңа жылдық безендіру, орман жамылғысы", image:"images/abies_alba.jpg"},
  {name:"Сексеуіл", latin:"Calligonum comosum", description:"Шөлге бейімделген аласа ағаш-бұта, топырақты бекітетін маңызды өсімдік.", habitat:"Қазақстанның Мойынқұм, Үстірт, Бетпақдала, Арал маңы шөлдері", characteristics:"Жапырағы редукцияланған, өркендері жасыл; тамыр жүйесі өте терең", uses:"Отын, құм көшкінін тоқтату, шөл экожүйесін сақтау", image:"images/calligonum_comosum.jpg"},
  {name:"Қарақат", latin:"Ribes nigrum", description:"Қарақат – жемісті бұта, дәруменге бай жидегі бар.", habitat:"Еуропа, Азия; Қазақстанда – бақтарда өсіріледі", characteristics:"Жапырағы үш-лобатты, қара жеміс шоғыры бар, бұтасы 1–2 м", uses:"Тағамдық мақсатта, витаминді сусындар, емдік (иммунитет көтеру)", image:"images/ribes_nigrum.jpg"},
  {name:"Алмұрт", latin:"Pyrus communis", description:"Алмұрт – жеміс беретін ағаш, ауыл шаруашылығында маңызды.", habitat:"Еуропа, Кавказ, Орталық Азия; Қазақстанда — оңтүстік-батыс өңірлер", characteristics:"Биіктігі 10–15 м; жұмыртқа тәрізді жемістер; жай жапырақты", uses:"Тағамдық, шырын, тосап, халық медицинасында несеп айдаушы ретінде", image:"images/pyrus_communis.jpg"},
  {name:"Бидай", latin:"Triticum aestivum", description:"Бидай – дәнді дақыл, адамзаттың негізгі азық көзі.", habitat:"Барлық құрлықта өсіріледі; Қазақстан — ең ірі өндірушілердің бірі", characteristics:"Масақ түзетін сабақты өсімдік; дәні қатты және жұмсақ сорттарға бөлінеді", uses:"Астық, нан, тағам", image:"images/triticum_aestivum.jpg"},
  {name:"Көгершін шөп", latin:"Chenopodium album", description:"Көгершін шөп – жерге жайыла өсетін арамшөп, төзімді өсімдік.", habitat:"Барлық Еуразия, соның ішінде Қазақстан ауылдық және қалалық жерлер", characteristics:"Жіңішке тармақты сабақ, майда жапырақ, ұсақ гүл", uses:"Халық медицинасында қабынуға қарсы, асқорытуға жақсы", image:"images/chenopodium_album.jpg"},
  {name:"Мия", latin:"Malus domestica", description:"Тамыры тәтті көпжылдық шөп – атақты дәрілік өсімдік", habitat:"Қазақстанның оңтүстік өңірлері, Орта Азия, Кавказ", characteristics:"Биіктігі 1–1,5 м; күрделі жапырақтар; күлгін гүлдер; қуатты тамыр жүйесі", uses:"Жөтелге қарсы дәрілер, қабынуға қарсы, тамыр сығындысы тағам өнеркәсібінде", image:"images/malus_domestica.jpg"},
  {name:"Жүгері", latin:"Zea mays", description:"Жүгері – жоғары өнімді дәнді дақыл, мал азығы және тағамдық шикізат.", habitat:"Барлық жылы аймақтар; Қазақстанда оңтүстік және батыс өңірлерде", characteristics:"Биік сабақты, ірі жапырақты; собық түзеді, дәндері түрлі түсті", uses:"Тағам (ұн, жарма, май), мал азығы, крахмал және биоэтанол өндірісі", image:"images/zea_mays.jpg"}
];

// Модуль 3
plants[3] = [
  {name:"Қарақұмық", latin:"Fagopyrum esculentum", description:"Дәнді дақылға жатпайтын, бірақ дәні тағамдық мақсатта қолданылатын біржылдық өсімдік.", habitat:"Қытай, Ресей, Қазақстанның солтүстік және шығыс өңірлері", characteristics:"Сабаны қуысты, жапырағы жүрек тәрізді, гүлдері ақ немесе қызғылт, үш қырлы дән түзеді", uses:"Тағам (қарақұмық жармасы), диеталық өнім, ара шаруашылығына нектар көзі", image:"images/fagopyrum_esculentum.jpg"},
  {name:"Сәбіз", latin:"Daucus carota", description:"Қызғылт-сары тамыры бар екіжылдық көкөніс дақылы", habitat:"Барлық құрлықтарда өсіріледі; Қазақстанда оңтүстік пен орталық аймақтарда кең таралған", characteristics:"Ұзынша етті тамыр, қауырсынды жапырақ, гүлшоғыры шатыр тәрізді", uses:"Тағам, дәрумен көзі (А, В, С), диетология, косметология", image:"images/daucus_carota.jpg"},
  {name:"Қызанақ", latin:"Solanum lycopersicum", description:"Жемісі шырынды болатын біржылдық көкөніс дақылы", habitat:"Барлық жылы аймақтар; Қазақстанда жылыжай және ашық егістіктерде өсіріледі", characteristics:"Бұтақтанған сабақ, жай жапырақ, сары гүл, жидек типті жеміс (қызыл, сары, қызғылт)", uses:"Тағамдық мақсатта, шырын, паста, салаттар, консервілеу", image:"images/solanum_lycopersicum.jpg"},
  {name:"Қызылша", latin:"Beta vulgaris", description:"Тамыржемісті көкөніс және техникалық (қант қызылшасы) дақыл", habitat:"Еуропа, ТМД елдері, Қазақстанның алқаптары", characteristics:"Домалақ не цилиндр пішінді тамыржеміс, ірі жалпақ жапырақтар", uses:"Тағам (borsch, салат), қант өндірісі, мал азығы, дәрумен көзі", image:"images/beta_vulgaris.jpg"},
  {name:"Шомыр", latin:"Capsicum annuum", description:"Тамыржемісті, тез пісетін көкөніс дақылы", habitat:"Азия және Еуропа; Қазақстанда барлық бақтарда өсіріледі", characteristics:"Жұмыр немесе ұзынша қызыл, ақ, күлгін түсті тамыр; жапырағы қауырсынды тілімденген", uses:"Тағам (салат, көкөніс), ас қорытуға пайдалы, дәрумен көзі", image:"images/capsicum_annuum.jpg"},
  {name:"Қырыққабат", latin:"Brassica oleracea", description:"Жапырақтан тұратын тығыз басты көкөніс", habitat:"Барлық елдер; Қазақстанның оңтүстік және орталық аймақтары", characteristics:"Ірі жапырақтардан құралған «бас», биіктігі 40–60 см", uses:"Тағам, тұздау, диетология, дәрумен көзі, шырын медицинада қолданылады", image:"images/brassica_oleracea.jpg"},
  {name:"Бұршақ", latin:"Phaseolus vulgaris", description:"Дәнді-бұршақты, ақуызға бай дақыл", habitat:"Еуразия, Қазақстанның егістік алқаптары", characteristics:"Өрмелегіш сабақты шөп, бұршаққап ішінде бірнеше дәні бар", uses:"Тағам, мал азығы, консервілеу, топыраққа азот жинаушы", image:"images/phaseolus_vulgaris.jpg"},
  {name:"Базилик", latin:"Ocimum basilicum", description:"Хош иісті жапырақтары бар дәмдік-тәтір өсімдік", habitat:"Жерорта теңізі, Үндістан; Қазақстанда бақша дақылы ретінде өсіріледі", characteristics:"Жасыл немесе күлгін жапырақтар, масақ гүлшоғыры, хош иісті майлар көп", uses:"Тағамдық дәмдеуіш, шай, эфир майы, антисептикалық халық медицинасы", image:"images/ocimum_basilicum.jpg"},
  {name:"Кинза", latin:"Coriandrum sativum", description:"Хош иісті дәмдік және дәрілік өсімдік", habitat:"Азия, Таяу Шығыс; Қазақстанда бақшалық аймақтарда кең өседі", characteristics:"Жапырағы тілімді, гүлдері ақ-қызғылт, жемісі – дөңгелек кориандр дәні", uses:"Тағам (жасыл шөп, дәмдеуіш), эфир майы, ас қорытуға пайдалы", image:"images/coriandrum_sativum.jpg"},
  {name:"Ақжелкен", latin:"Petroselinum crispum", description:"Хош иісті жапырақты көкөніс және дәрілік өсімдік", habitat:"Жерорта теңізі; Қазақстанда жаздық бақтарда өсіріледі", characteristics:"Жапырақтары тілімденген, сабақтары тік, тамыры жіңішке; ақжелкен тамырлы сорттары да бар", uses:"Тағамдық жасыл, дәмдеуіш, дәрумен көзі, несеп айдаушы халық медицинасында", image:"images/petroselinum_crispum.jpg"}
];

// Модуль 4
plants[4] = [
  {name:"Лаванда", latin:"Lavandula angustifolia", description:"Хош иісті көпжылдық бұта, эфир майына бай, кеңінен қолданылатын өсімдік", habitat:"Жерорта теңізі, Франция, Испания; Қазақстанда — оңтүстік аймақтарда өсіріледі", characteristics:"Көмескі күлгін түсті масақ гүлдері, жіңішке сызықты жапырақтар, бұталы сабақ", uses:"Парфюмерия, эфир майы, шай, тыныштандырғыш, декор", image:"images/lavandula_angustifolia.jpg"},
  {name:"Мелисса", latin:"Melissa officinalis", description:"«Лимон шөбі» деп аталатын хош иісті дәрілік өсімдік", habitat:"Еуропа, Жерорта теңізі; Қазақстанда бақшада өсіріледі", characteristics:"Жұмсақ тісті жапырақ, майда ақ гүл, биіктігі 50–80 см", uses:"Шай, тыныштандырғыш, ұйқыны реттеу, ас қорытуға пайдалы", image:"images/melissa_officinalis.jpg"},
  {name:"Жусан-түймек", latin:"Artemisia absinthium", description:"Хош иісті жапырағы бар жартылай бұталы өсімдік", habitat:"Сібір, Моңғолия, Қазақстанның құрғақ далалары", characteristics:"Жапырақтары жіңішке, ұзынша; жасыл түсті; гүлдері ұсақ себет", uses:"Тағамдық дәмдеуіш (тархун), медицинада ас қорытуға жақсы", image:"images/artemisia_absinthium.jpg"},
  {name:"Майоран", latin:"Origanum majorana", description:"Хош иісті эфир майлы шөп, дәмдеуіш ретінде танымал", habitat:"Жерорта теңізі; жылы аймақтарда өсіріледі", characteristics:"Ұсақ сопақша жапырақ, ақшыл гүлдер, бұталы пішін", uses:"Тағамдық дәмдеуіш, эфир майы, тыныштандырғыш, антисептик", image:"images/origanum_majorana.jpg"},
  {name:"Ромашка", latin:"Matricaria chamomilla", description:"Дәрілік, хош иісті өсімдік", habitat:"Еуропа, Азия; Қазақстанның далалық өңірлері", characteristics:"Ақ жапырақты гүл, сары түймесі бар; сабағы бұтақтанған; жапырағы тілімді.", uses:"Чай, тыныштандырғыш, қабынуға қарсы, косметология", image:"images/matricaria_chamomilla.jpg"},
  {name:"Тимьян", latin:"Thymus vulgaris", description:"Хош иісті дәрілік өсімдік, антисептикалық қасиеті күшті", habitat:"Жерорта теңізі; Қазақстанда құрғақ далалық аймақтарда өседі (жабайы түрлері)", characteristics:"Ұсақ жапырақтар, күлгін гүлдер, жатаған сабақ", uses:"Жөтелге қарсы шай, дәмдеуіш, эфир майы", image:"images/thymus_vulgaris.jpg"},
  {name:"Розмарин", latin:"Rosmarinus officinalis", description:"Витаминді, хош иісті көпжылдық бұталы өсімдік", habitat:"Жерорта теңізі, жылы аймақтар", characteristics:"Инедей жапырақ, көкшіл гүл, бұталы сабақ", uses:"Тағамдық дәмдеуіш, эфир майы, есте сақтауды жақсартушы ретінде", image:"images/rosmarinus_officinalis.jpg"},
  {name:"Шалфей", latin:"Salvia officinalis", description:"Емдік, хош иісті жапырақты өсімдік", habitat:"Жерорта теңізі, Еуропа; Қазақстанда бақша өсімдігі", characteristics:"Сұрғылт-жасыл барқытты жапырақ, көкшіл гүл шоғыры", uses:"Жара емдеу, антисептик, шай, дәмдеуіш", image:"images/salvia_officinalis.jpg"},
  {name:"Мята", latin:"Mentha spicata", description:"Жағымды menthol иісті көпжылдық өсімдік", habitat:"Еуропа, Азия; Қазақстанда ылғалды жерлер мен бақтарда өседі", characteristics:"Жұмсақ жасыл жапырақ, қою күлгін гүл, иісті эфир майы бар", uses:"Шай, ас қорытуға, салқындатқыш, медицинада тыныштандырғыш", image:"images/mentha_spicata.jpg"},
  {name:"Базилик", latin:"Ocimum basilicum", description:"Хош иісті жапырақтарымен ерекшеленетін дәмдік өсімдік.", habitat:"Бақтар", characteristics:"Жасыл/күлгін жапырақ, масақ гүлдері ақ немесе қызғылт", uses:"Дәмдеуіш, салат, эфир майы, антисептикалық шай", image:"images/ocimum_basilicum_2.jpg"}
];

// Модуль 5
plants[5] = [
  {name:"Қарақат", latin:"Ribes nigrum", description:"Жидегі дәруменге бай көпжылдық бұта", habitat:"Еуропа, Азия; Қазақстанда бақша өсімдігі ретінде кең таралған", characteristics:"Биіктігі 1–2 м; үш лобты жапырақ, қара түсті жидек шоғыры", uses:"Тағам (жидек, шырын), витаминді сусындар, иммунитет көтеру", image:"images/ribes_nigrum.jpg"},
  {name:"Алмұрт", latin:"Pyrus communis", description:"Жемісі шырынды, қантқа бай жемісті ағаш", habitat:"Европа, Кавказ, Орта Азия; Қазақстанда оңтүстік өңірлерде өсіріледі", characteristics:"Биіктігі 10–15 м; жапырақтары сопақша; алмұрт пішінді жеміс", uses:"Тағам (жаңа, тосап, шырын), диеталық өнім", image:"images/pear_pyrus.jpg"},
  {name:"Шие", latin:"Prunus avium", description:"Жидекті жеміс ағашы, ашқылтым дәмді", habitat:"Еуропа, Кавказ; Қазақстанның оңтүстік аймақтары", characteristics:"Биіктігі 3–6 м; дөңгелек тәж, майда тісті жапырақ; қызыл жемістер", uses:"Тағам (компот, джем), кондитерлік өнеркәсіп, дәрумен көзі", image:"images/prunus_avium.jpg"},
  {name:"Алма", latin:"Malus domestica", description:"Ең кең таралған жеміс ағаштарының бірі", habitat:"Еуропа, Азия, Солтүстік Америка; Қазақстанда — Жетісу, Алмалы өңірі", characteristics:"Биіктігі 5–10 м; ақ-қызғылт гүлдер; әртүрлі сортты алмалар", uses:"Тағам, шырын, кептірілген алма, дәрумен көзі, медицинада (қабынуға қарсы)", image:"images/malus_domestica.jpg"},
  {name:"Жүзім", latin:"Vitis vinifera", description:"Жемісі тәтті, өрмелегіш лиана тәрізді көпжылдық өсімдік", habitat:"Жерорта теңізі, Кавказ; Қазақстанның оңтүстік өңірлері", characteristics:"Жүрек тәрізді жапырақ, сабақ ұзын тармақты, шоқ жүзім түзеді", uses:"Тағам (жаңа, мейіз), шарап жасау, сусын, шырын", image:"images/vitis_vinifera.jpg"},
  {name:"Қара бидай", latin:"Secale cereale", description:"Суыққа төзімді дәнді дақыл", habitat:"Еуропа, Ресей, Қазақстанның солтүстік өңірлері", characteristics:"Биік сабақты, масақ түзеді, дәні сопақша", uses:"Нан, ұн, мал азығы, жарма, спирт өндірісі", image:"images/secale_cereale.jpg"},
  {name:"Жүгері", latin:"Zea mays", description:"Жылу сүйгіш дәнді дақыл, биік өнімді өсімдік", habitat:"Америкадан шыққан; Қазақстанда оңтүстік және батыс өңірлер", characteristics:"Биік сабақ (2–3 м), ірі жапырақ, собықтағы дәндер", uses:"Тағам, мал азығы, май, крахмал, биоэтанол", image:"images/zea_mays.jpg"},
  {name:"Бұршақ", latin:"Phaseolus vulgaris", description:"Ақуызға бай бұршақты дақыл", habitat:"Еуразия; Қазақстанда егістік және бақша өсімдігі", characteristics:"Өрмелегіш сабақ, бұршаққап ішінде бірнеше дән", uses:"Тағам, консерві, мал азығы, топырақтың азотын байыту", image:"images/phaseolus_vulgaris_2.jpg"},
  {name:"Соя", latin:"Glycine max", description:"Ақуыз және майға бай бұршақ тұқымдас дақыл", habitat:"Қытай, АҚШ; Қазақстанның оңтүстік өңірлері", characteristics:"Күрделі жапырақты, сабақ тік, бұршақ ішінде 2–4 тұқым", uses:"Соя майы, соя сүті, тофу, мал азығы, диеталық өнім", image:"images/glycine_max.jpg"},
  {name:"Арпа", latin:"Hordeum vulgare", description:"Ашық алқаптарда өсетін дәнді дақыл", habitat:"Еуразия, Қазақстанның далалық және егістік аймақтары", characteristics:"Масақ түзеді, дәндері сопақша, сабақ биік", uses:"Тағам (арпа жармасы), мал азығы, сыра өндірісі", image:"images/hordeum_vulgare.jpg"}
];

// Модуль 6
plants[6] = [
  {name:"Күріш", latin:"Oryza sativa", description:"Ылғалды жерде өсетін біржылдық дәнді дақыл", habitat:"Қазақстанның оңтүстігі, Азия елдері", characteristics:"Сабағы тік, жапырағы таспа тәрізді, масақты гүлшоғыры бар", uses:"Негізгі азық-түлік дақылы", image:"images/oryza_sativa.jpg"},
  {name:"Соя бұршағы", latin:"Glycine soja", description:": Біржылдық бұршақ тұқымдас өсімдік", habitat:"Қытай, Шығыс Азия, Қазақстанның оңтүстігі", characteristics:"Сабағы бұтақталған, жапырағы үшқұлақты", uses:"Ақуызға бай тағам, мал азығы", image:"images/glycine_soja.jpg"},
  {name:"Қарақұмық", latin:"Avena sativa", description:"Біржылдық шөптесін өсімдік", habitat:"Еуразия", characteristics:"Сабағы жіңішке, гүлдері ақ немесе қызғылт", uses:"Тағамдық, балды өсімдік", image:"images/avena_sativa.jpg"},
  {name:"Қара бұршақ", latin:"Phaseolus vulgaris", description:"Біржылдық бұршақ тұқымдас", habitat:"Орталық Америка, Қазақстан", characteristics:"Өрмелегіш сабақты, бұршаққапты", uses:"Азықтық, диеталық тағам", image:"images/phaseolus_vulgaris_3.jpg"},
  {name:"Қызыл бұршақ", latin:"Vigna angularis", description:"Дәнді дақыл.", habitat:"Бақтар, егістік", characteristics:"Қызыл дәнді, өрмелі сабақ", uses:"Тағам", image:"images/vigna_angularis.jpg"},
  {name:"Тары", latin:"Panicum miliaceum", description:"Дәнді дақыл.", habitat:"Егістік алқаптар", characteristics:"Шуақты сабақ, дәнді", uses:"Астық, тағам", image:"images/panicum_miliaceum.jpg"},
  {name:"Соя", latin:"Glycine max", description:"Дәнді дақыл.", habitat:"Егістік алқаптар", characteristics:"Күріш тәрізді дәндер", uses:"Тағам, азық", image:"images/glycine_max_2.jpg"},
  {name:"Жүгері", latin:"Zea mays", description:"Дәнді дақыл.", habitat:"Егістік алқаптар", characteristics:"Ұзын сабақты, дәнді", uses:"Тағам, азық", image:"images/zea_mays_2.jpg"},
  {name:"Бидай", latin:"Triticum aestivum", description:"Дәнді дақыл.", habitat:"Егістік алқаптар", characteristics:"Ұзын сабақты, дәнді", uses:"Астық, тағам", image:"images/triticum_aestivum_2.jpg"},
  {name:"Жүгері", latin:"Zea mays", description:"Дәнді дақыл.", habitat:"Егістік алқаптар", characteristics:"Ұзын сабақты, дәнді", uses:"Тағам, азық", image:"images/zea_mays_3.jpg"}
];

// Модуль 7
plants[7] = [
  {name:"Лаванда", latin:"Lavandula angustifolia", description:"Көпжылдық хош иісті шала бұта", habitat:"Жерорта теңізі, мәдени түрде өсіріледі", characteristics:"Жапырағы жіңішке, гүлдері күлгін", uses:"Дәрілік, косметикалық", image:"images/lavandula_angustifolia_2.jpg"},
  {name:"Мелисса", latin:"Melissa officinalis", description:"Көпжылдық дәрілік өсімдік", habitat:"Еуропа, Қазақстан", characteristics:"Жапырағы жұмыр, лимон иісті", uses:"Шай, дәрілік мақсат", image:"images/melissa_officinalis_2.jpg"},
  {name:"Жусан-түймек", latin:"Artemisia absinthium", description:"Дәрілік шөп.", habitat:"Дала, шөлейт аймақ", characteristics:"Сұрғылт жасыл жапырақ, күшті иіс", uses:"Жүйке тыныштандыру", image:"images/artemisia_absinthium_2.jpg"},
  {name:"Майоран", latin:"Origanum majorana", description:"Дәмдеу шөп.", habitat:"Бақтар", characteristics:"Кішкентай жасыл жапырақтар", uses:"Тағам, салат", image:"images/origanum_majorana_2.jpg"},
  {name:"Ромашка", latin:"Matricaria chamomilla", description:": Біржылдық дәрілік өсімдік", habitat:"Еуразия", characteristics:"Себет гүлді, ақ күлтежапырақты", uses:"Қабынуға қарсы", image:"images/matricaria_chamomilla_2.jpg"},
  {name:"Тимьян", latin:"Thymus vulgaris", description:"Көпжылдық хош иісті шөп", habitat:"Еуропа, Азия", characteristics:"Сабағы төселгіш, гүлдері күлгін", uses:"Тағам, дәрілік", image:"images/thymus_vulgaris_2.jpg"},
  {name:"Розмарин", latin:"Rosmarinus officinalis", description:"Мәңгі жасыл шала бұта", habitat:"Жерорта теңізі", characteristics:"Сабақтары қатты, жасыл ине тәрізді жапырақ", uses:"Тағам, дәрілік", image:"images/rosmarinus_officinalis_2.jpg"},
  {name:"Шалфей", latin:"Salvia officinalis", description:"Көпжылдық хош иісті, дәрілік шөптесін өсімдік", habitat:"Жерорта теңізі, Қазақстанда мәдени түрде өсіріледі", characteristics:"Сабағы тік, жапырағы сопақша, гүлдері көкшіл-күлгін", uses:"Антисептик, қабынуға қарсы дәрі", image:"images/salvia_officinalis_2.jpg"},
  {name:"Мята", latin:"Mentha spicata", description:"Көпжылдық хош иісті дәрілік өсімдік", habitat:"Еуропа, Азия, Қазақстан", characteristics:"Сабағы төртқырлы, жапырағы сопақша", uses:"Асқорытуға, тыныштандыруға", image:"images/mentha_spicata_2.jpg"},
  {name:"Базилик", latin:"Ocimum basilicum", description:"Біржылдық дәмдеуіш өсімдік", habitat:"Оңтүстік Азия", characteristics:"Сабағы бұтақталған, жапырағы хош иісті", uses:"Тағам, дәрілік, дәмдеу", image:"images/ocimum_basilicum_3.jpg"}
];

// Модуль 8
plants[8] = [
  {name:"Алмұрт", latin:"Pyrus communis", description:"Жеміс ағашы.", habitat:"Еуропа", characteristics:"Жемісі тәтті, жапырағы үлкен, гүлі ақ ", uses:"Тағам, шырын", image:"images/pyrus_communis_2.jpg"},
  {name:"Алма", latin:"Malus domestica", description:"Жеміс ағашы.", habitat:"Азия, Қазақстан", characteristics:"Шырынды жеміс, жапырағы жұмыр", uses:"Тағам, шырын", image:"images/malus_domestica_2.jpg"},
  {name:"Шие", latin:"Prunus avium", description:"Қызыл жеміс бұтасы", habitat:"Еуропа", characteristics:"Ақ гүлдер, қызыл жеміс", uses:"Тағам, шырын", image:"images/prunus_avium_2.jpg"},
  {name:"Жүзім", latin:"Vitis vinifera", description:"Жеміс өсімдігі.", habitat:"Жерорта теңізі", characteristics:"Сабаққа ілінетін өрмелі", uses:"Тағам, шарап, шырыны", image:"images/vitis_vinifera_2.jpg"},
  {name:"Қара бидай", latin:"Secale cereale", description:"Біржылдық дәнді дақыл.", habitat:"Еуропа", characteristics:"Ұзын сабақты, дәнді", uses:"Астық, нан, тағам", image:"images/secale_cereale_2.jpg"},
  {name:"Жүгері", latin:"Zea mays", description:"Дәнді дақыл.", habitat:"Егістік алқаптар", characteristics:"Ұзын сабақты, дәнді", uses:"Тағам, азық", image:"images/zea_mays_4.jpg"},
  {name:"Бұршақ", latin:"Phaseolus vulgaris", description:"Дәнді көкөніс.", habitat:"Бақтар", characteristics:"Жасыл жапырақ, ұзын сабақ", uses:"Тағам, салат", image:"images/phaseolus_vulgaris_4.jpg"},
  {name:"Соя", latin:"Glycine max", description:"Дәнді дақыл.", habitat:"Егістік алқаптар", characteristics:"Күріш тәрізді дәндер", uses:"Тағам, азық", image:"images/glycine_max_2.jpg"},
  {name:"Арпа", latin:"Hordeum vulgare", description:"Дәнді дақыл.", habitat:"Егістік алқаптар", characteristics:"Ұзын сабақ, дәнді", uses:"Астық, тағам", image:"images/hordeum_vulgare_2.jpg"},
  {name:"Күріш", latin:"Oryza sativa", description:"Дәнді дақыл.", habitat:"Суық/ылғалды жерлер", characteristics:"Ұзын сабақты, дәнді", uses:"Астық, тағам", image:"images/oryza_sativa_2.jpg"}
];

// Модуль 9
plants[9] = [
  {name:"Лаванда", latin:"Lavandula angustifolia", description:"Көпжылдық хош иісті, эфир майлы шала бұта", habitat:"Жерорта теңізі аймағы, Қазақстанда мәдени түрде өсіріледі", characteristics:"Сабағы тік, жапырақтары жіңішке, гүлдері масақ тәрізді, күлгін түсті", uses:"Декоративті, хош иіс", image:"images/lavandula_angustifolia_3.jpg"},
  {name:"Мелисса", latin:"Melissa officinalis", description:"Емдік шөп.", habitat:"Бақтар, жылыжай", characteristics:"Жасыл жапырақ, лимон иісі", uses:"Шай, дәрілік мақсат", image:"images/melissa_officinalis_3.jpg"},
  {name:"Жусан-түймек", latin:"Artemisia absinthium", description:"Дәрілік шөп.", habitat:"Дала, шөлейт аймақ", characteristics:"Сұрғылт жасыл жапырақ, күшті иіс", uses:"Дәрілік, алкоголь өндірісінде", image:"images/artemisia_absinthium_3.jpg"},
  {name:"Майоран", latin:"Origanum majorana", description:"Дәмдеу шөп.", habitat:"Бақтар", characteristics:"Кішкентай жасыл жапырақтар", uses:"Тағам, салат", image:"images/origanum_majorana_3.jpg"},
  {name:"Ромашка", latin:"Matricaria chamomilla", description:"Дәрілік гүл.", habitat:"Дала, бақ", characteristics:"Ақ гүл, сары ортасы бар", uses:"Шай, емдік", image:"images/matricaria_chamomilla_3.jpg"},
  {name:"Тимьян", latin:"Thymus vulgaris", description:"Емдік және дәмдеу өсімдігі.", habitat:"Бақтар", characteristics:"Жасыл кіші жапырақ", uses:"Тағам, дәрілік", image:"images/thymus_vulgaris_3.jpg"},
  {name:"Розмарин", latin:"Rosmarinus officinalis", description:"Хош иісті өсімдік.", habitat:"Жерорта теңізі, жылы климатта өсіріледі", characteristics:"Сабақтары қатты, жасыл ине тәрізді жапырақ", uses:"Тағам, дәрілік", image:"images/rosmarinus_officinalis_3.jpg"},
  {name:"Шалфей", latin:"Salvia officinalis", description:"Дәрілік шөп.", habitat:"Бақтар", characteristics:"Қалың жасыл жапырақтар, көк гүлдер", uses:"Дәрілік, тағам", image:"images/salvia_officinalis_3.jpg"},
  {name:"Мята", latin:"Mentha spicata", description:"Хош иісті шөп.", habitat:"Бақтар, ылғалды жерлер", characteristics:"Жасыл жапырақ, иісі күшті", uses:"Шай, дәмдеу", image:"images/mentha_spicata_3.jpg"},
  {name:"Базилик", latin:"Ocimum basilicum", description:"Дәмдеу өсімдігі.", habitat:"Бақтар", characteristics:"Жасыл жапырақ, хош иісті", uses:"Тағам, дәмдеу", image:"images/ocimum_basilicum_4.jpg"}
];

// Модуль 10
plants[10] = [
  {name:"Қызыл гүл", latin:"Hibiscus rosa-sinensis", description:"Декоративті гүл.", habitat:"Бақтар, жылыжай", characteristics:"Қызыл гүлдері бар, ірі жапырақ", uses:"Декоративті", image:"images/hibiscus_rosa_sinensis.jpg"},
  {name:"Жасыл ағаш", latin:"Ficus benjamina", description:"Бақ өсімдігі.", habitat:"Бақтар, үйлер", characteristics:"Жасыл жапырақ, тез өседі", uses:"Декоративті", image:"images/ficus_benjamina.jpg"},
  {name:"Орхидея", latin:"Phalaenopsis", description:"Хош иісті гүл.", habitat:"Бақтар, жылыжай", characteristics:"Түсті гүлдер, сәндік", uses:"Декоративті", image:"images/phalaenopsis.jpg"},
  {name:"Кактус", latin:"Cactaceae", description:"Шөлге төзімді өсімдік.", habitat:"Шөлейт, жылыжай", characteristics:"Ине тәрізді жапырақтар, су сақтайды", uses:"Декоративті, колекция", image:"images/cactaceae.jpg"},
  {name:"Бамбук", latin:"Bambusoideae", description:"Жылдам өсетін ағаш тәрізді өсімдік.", habitat:"Бақтар, жылыжай", characteristics:"Ұзын сабақ, жасыл жапырақ", uses:"Декоративті, құрылыс", image:"images/bambusoideae.jpg"},
  {name:"Фикус", latin:"Ficus lyrata", description:"Үлкен жапырақты бақ өсімдігі.", habitat:"Үй, бақ", characteristics:"Ірі жапырақ, тез өседі", uses:"Декоративті", image:"images/ficus_lyrata.jpg"},
  {name:"Папоротник", latin:"Nephrolepis exaltata", description:"Көпжылдық өсімдік.", habitat:"Азия, Еуропа", characteristics:"Иіліп өсу, жасыл жапырақ", uses:"Декоративті, ауа тазарту", image:"images/nephrolepis_exaltata.jpg"},
  {name:"Кливия", latin:"Clivia miniata", description:"Декоративті гүл.", habitat:"Бақтар, үйлер", characteristics:"Қызыл-жасыл гүлдер", uses:"Декоративті", image:"images/clivia_minata.jpg"},
  {name:"Гортензия", latin:"Hydrangea macrophylla", description:"Көпжылдық гүл.", habitat:"Бақтар", characteristics:"Күлгін, көк гүлдер", uses:"Декоративті", image:"images/hydrangea_macrophylla.jpg"},
  {name:"Монстера", latin:"Monstera deliciosa", description:"Үлкен жапырақты үй өсімдігі.", habitat:"Үй, жылыжай", characteristics:"Ірі жапырақтар, сәндік", uses:"Декоративті", image:"images/monstera_deliciosa.jpg"}
];

// Прогресс және викторина коды бұрынғы scripts.js сияқты
let progress = 0;
let completedModules = 0;

function showModule(moduleNumber) {
  const modulePlants = plants[moduleNumber];
  const container = document.getElementById('module-content');
  container.innerHTML = "";

  modulePlants.forEach(plant => {
    const plantDiv = document.createElement('div');
    plantDiv.className = "plant";
    plantDiv.innerHTML = `
      <h3>${plant.name} (${plant.latin})</h3>
      <p><strong>Сипаттама:</strong> ${plant.description}</p>
      <p><strong>Таралу аймағы:</strong> ${plant.habitat}</p>
      <p><strong>Морфология:</strong> ${plant.characteristics}</p>
      <p><strong>Қолданылуы:</strong> ${plant.uses}</p>
      <img src="${plant.image}" alt="${plant.name}">
    `;
    container.appendChild(plantDiv);
  });

  // Прогресс есептеу
  completedModules++;
  progress = Math.round((completedModules / 10) * 100);
  document.getElementById('progress').innerText = progress + "%";
}

// Викторина
const quiz = [
  {question:"Қарағайдың ғылыми атауы қандай?", options:["Pinus sylvestris","Triticum aestivum","Papaver rhoeas"], answer:0},
  {question:"Жусан қандай өсімдік?", options:["Ағаш","Шөптесін","Дәнді дақыл"], answer:1},
  {question:"Қызылбөрік қай ортада өседі?", options:["Дала","Тайга","Тундра"], answer:0}
];

function loadQuiz() {
  const quizContainer = document.getElementById('quiz-content');
  quizContainer.innerHTML = "";
  document.getElementById('quiz-result').innerHTML = "";

  quiz.forEach((q,index)=>{
    const div = document.createElement('div');
    div.innerHTML = `<p><strong>${index+1}. ${q.question}</strong></p>`;
    q.options.forEach((opt,i)=>{
      div.innerHTML += `<button onclick="checkAnswer(${index},${i})">${opt}</button> `;
    });
    quizContainer.appendChild(div);
  });
}

let score = 0;

function checkAnswer(qIndex,optIndex){
  const question = quiz[qIndex];
  if(optIndex === question.answer){
    score++;
    alert("Дұрыс!");
  } else {
    alert("Қате. Дұрыс жауабы: " + question.options[question.answer]);
  }
  if(qIndex === quiz.length-1){
    document.getElementById('quiz-result').innerText = `Сіз ${score} / ${quiz.length} дұрыс жауап бердіңіз. (${Math.round((score/quiz.length)*100)}%)`;
  }
}

loadQuiz();
