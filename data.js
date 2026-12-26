/* The twelve watches, in clock order starting at XII. Wording follows the shop's own posts.
   tone = the deep version of the dial colour that the hero takes on. */
window.WATCHES = [
  { n: 'XII',  brand: 'Sergio Tacchini',    kind: 'm', tone: '#121316', ar: 'كرونوغراف بسوار ستيل وإطار تاكيميتر', en: 'Chronograph, steel bracelet, tachymeter bezel' },
  { n: 'I',    brand: 'Freelook',           kind: 'w', tone: '#0b2218', ar: 'مينا أخضر وسوار ذهبي وإطار مرصّع',    en: 'Green dial, gold bracelet, stone set bezel' },
  { n: 'II',   brand: 'Santa Barbara Polo', kind: 'm', tone: '#0b1730', ar: 'أسود وروز غولد بسير سيليكون أزرق',    en: 'Black and rose gold, blue silicone strap', wide: true },
  { n: 'III',  brand: 'Daniel Klein',       kind: 'w', tone: '#2c1a16', ar: 'فضي وروز غولد بإطار مرصّع بالفصوص',   en: 'Silver and rose gold, stone set bezel' },
  { n: 'IV',   brand: 'Santa Barbara Polo', kind: 'm', tone: '#0c0c0d', ar: 'أسود بالكامل بسوار ستانلس ستيل',      en: 'All black, stainless steel bracelet' },
  { n: 'V',    brand: 'Freelook Snake',     kind: 'w', tone: '#2b2007', ar: 'سوار ملتف على شكل حنش، فضي وذهبي',    en: 'Coiled snake bracelet in silver and gold', big: true },
  { n: 'VI',   brand: 'Sergio Tacchini',    kind: 'm', tone: '#0a1d2b', ar: 'كرونوغراف أخضر، ضد الماء والصدأ',     en: 'Green chronograph, water and rust resistant' },
  { n: 'VII',  brand: 'Freelook',           kind: 'w', tone: '#2d1a0f', ar: 'مينا بلون الصدف وأرقام رومانية',      en: 'Pearl toned dial, Roman numerals' },
  { n: 'VIII', brand: 'Bigotti',            kind: 'm', tone: '#10211b', ar: 'مينا أخضر وسير جلد أخضر',              en: 'Green dial, green leather strap' },
  { n: 'IX',   brand: 'Bigotti',            kind: 'w', tone: '#17233d', ar: 'مينا أزرق سماوي وإطار ذهبي',          en: 'Sky blue dial, gold bezel' },
  { n: 'X',    brand: 'Bigotti',            kind: 'm', tone: '#0c1440', ar: 'كرونوغراف بمينا أزرق وسير جلد بني',   en: 'Chronograph, blue dial, brown leather strap' },
  { n: 'XI',   brand: 'Daniel Klein',       kind: 'w', tone: '#17171b', ar: 'مينا أبيض وإطار مرصّع، فضي وذهبي',    en: 'White dial, stone set bezel, silver and gold' }
];

/* Text the code composes, in both languages. */
window.DYN = {
  ar: {
    other: 'ساعة أخرى أو لم أقرّر بعد', order: 'طلب هذه الساعة', orderFor: 'طلب ساعة ', sep: '، ',
    hello: 'السلام عليكم، أرغب في الاستفسار عن ساعات أبناء القريتلي.',
    openBuy: 'السلام عليكم، أرغب في طلب ساعة من أبناء القريتلي.',
    openFix: 'السلام عليكم، ساعتي تحتاج إلى خدمة لديكم.',
    endBuy: 'أرجو إفادتي بالسعر والتوفر.', endFix: 'أرجو إفادتي بالتكلفة والوقت اللازم.',
    l: { watch: 'الساعة', gift: 'تغليف هدية', yes: 'نعم', service: 'الخدمة', make: 'الماركة', city: 'المدينة', name: 'الاسم', notes: 'ملاحظات' },
    open: 'المحل مفتوح الآن، ويغلق 10:30 مساءً', shut: 'المحل مغلق الآن، ويفتح {t}',
    at: { today10: '10 صباحًا', today17: '5 مساءً', next10: 'غدًا 10 صباحًا', next17: 'غدًا 5 مساءً' }
  },
  en: {
    other: 'Another watch, or undecided', order: 'Order this watch', orderFor: 'Order the ', sep: ', ',
    hello: 'Hello, I would like to ask about your watches.',
    openBuy: 'Hello, I would like to order a watch from Abnaa Al Gritli.',
    openFix: 'Hello, my watch needs a service at your shop.',
    endBuy: 'Could you tell me the price and availability?', endFix: 'Could you tell me the cost and how long it takes?',
    l: { watch: 'Watch', gift: 'Gift wrapping', yes: 'yes', service: 'Service', make: 'Brand', city: 'City', name: 'Name', notes: 'Notes' },
    open: 'Open now, closes at 10:30 pm', shut: 'Closed now, opens {t}',
    at: { today10: 'at 10 am', today17: 'at 5 pm', next10: 'tomorrow at 10 am', next17: 'tomorrow at 5 pm' }
  }
};

/* English for everything written in index.html. */
window.EN = {
  title: 'Abnaa Al Gritli Watches: original watches with a two year warranty',
  skip: 'Skip to content', notice: 'A proposed design, not the shop’s official site.',
  navLabel: 'Main', brand: 'Abnaa Al Gritli Watches', menu: 'Menu',
  navWatches: 'Watches', navWorkshop: 'Repairs', navOrder: 'Order', navVisit: 'The shop',
  cta: 'Order on WhatsApp',
  h1a: 'Original watches,', h1b: 'two year warranty',
  heroSub: 'International brands for men and women, from the Abnaa Al Gritli shop in Ben Ashour, Tripoli. Gift wrapping is free, and delivery reaches every city in Libya.',
  prev: 'Previous watch', next: 'Next watch', ringLabel: 'Choose a watch from the bezel',
  heroAll: 'See all the watches', ringHint: 'Turn the bezel or pick a numeral to see another watch.',
  watchesH: 'Twelve watches from the shop',
  watchesP: 'Photos and descriptions come from the shop’s Facebook page, December 2026. There are more models in store, and price and availability are confirmed on WhatsApp.',
  filterLabel: 'Filter watches', fAll: 'All', fWomen: 'Women', fMen: 'Men',
  tagLabel: 'After the sale',
  tagline: 'You buy a good watch once. After that it needs a battery, a bracelet that fits, and hands that know it. All of that is here, in the same place.',
  shopH: 'Care for every part of the watch',
  p1h: 'Inspection and adjustment', p1p: 'The watch is checked closely before any work starts, so you know what it really needs.',
  p2h: 'Service and repair', p2p: 'For every type of watch, by specialist technicians, with a warranty on the work.',
  p3h: 'Battery', p3p: 'Original batteries fitted and replaced for every type of watch.',
  p4h: 'Bracelet and fit', p4p: 'Straps and bracelets changed, and links adjusted to your wrist.',
  shopB: 'Ask about a repair',
  giftH: 'The wrapping is part of the gift', giftP: 'Every watch is wrapped with care inside the shop, free of charge, and leaves ready to give.',
  giftP2: 'If the gift is for another city, delivery is available everywhere in Libya.', giftB: 'Prepare a gift order',
  altGift: 'An open gift box from the shop holding a watch, a birthday card and dried roses',
  orderH: 'Your order in one message', orderP: 'The details are gathered into a WhatsApp message that asks for price and availability. You can read it here before sending.',
  msgLabel: 'Your message', fNeed: 'What do you need?', needBuy: 'Buy a watch', needFix: 'Repair, battery or strap',
  fWatch: 'Watch', fGift: 'Gift wrapping (free)', fService: 'Service',
  svc_repair: 'Service and repair', svc_battery: 'Battery replacement', svc_strap: 'New strap or bracelet', svc_size: 'Bracelet resizing',
  fMake: 'Watch brand', fCity: 'City', fName: 'Name', fNotes: 'Notes', optional: '(optional)',
  privacy: 'WhatsApp opens with the message ready. This site stores no data.',
  visitH: 'Ben Ashour, next to Shell Al Hadaeq',
  satThu: 'Saturday to Thursday', satThuT: '10 am to 10:30 pm', fri: 'Friday', friT: '5 pm to 10:30 pm',
  hoursSrc: 'Hours as listed on Google Maps. They may change on holidays.',
  map: 'Location on the map', fbPage: 'The shop on Facebook',
  altShop: 'The Abnaa Al Gritli Watches storefront in Ben Ashour at sunset',
  faqH: 'Before you order',
  q1: 'How much are they?', a1: 'The shop does not publish prices on its page and answers in messages instead. The form above asks for price and availability along with the watch name.',
  q2: 'Are the watches original?', a2: 'Yes, the shop sells them as original with a two year warranty. Some models, such as Bigotti and Santa Barbara Polo, come with the box and all accessories.',
  q3: 'What does the warranty cover?', a3: 'It lasts two years according to the shop’s posts. Confirm exactly what it covers when you buy.',
  q4: 'Do you deliver outside Tripoli?', a4: 'Yes, to every city in Libya. Delivery cost and time are not published, so it helps to mention your city in the message.',
  q5: 'I bought my watch elsewhere. Can you repair it?', a5: 'The shop advertises repairs, batteries and straps for every type of watch. Mentioning the brand and the fault speeds up the answer.',
  q6: 'Are the watches water resistant?', a6: 'Several models are described as water and rust resistant, including the Freelook range. The rating differs between models, so ask before you swim with one.',
  endH: 'Which one is yours?', endP: 'One message is enough to learn the price and availability.',
  legal: 'An unofficial proposal. The name, logo and photos belong to Abnaa Al Gritli, and brand names belong to their owners. This site collects no data and uses no trackers.'
};
