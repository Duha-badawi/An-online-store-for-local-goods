export type ProductImage = {
  source: keyof typeof productImages;
  label: string;
  kind: 'full' | 'detail-crop';
  focus?: 'top' | 'center' | 'bottom';
};

export type ProductComment = {
  id: string;
  author: string;
  text: string;
  isSample: true;
};

export type Product = {
  id: number;
  name: string;
  brand: string;
  city: string;
  type: string;
  price: number;
  images: ProductImage[];
  note: string;
  description: string;
  sellerNotes: string[];
  comments: ProductComment[];
};

export const productImages = {
  one: require('../assets/images/heritage-1.jpg'),
  two: require('../assets/images/heritage-2.jpg'),
  three: require('../assets/images/heritage-3.jpg'),
  four: require('../assets/images/heritage-4.jpg'),
  five: require('../assets/images/heritage-5.jpg'),
  six: require('../assets/images/heritage-6.jpg'),
  seven: require('../assets/images/heritage-7.jpg'),
  eight: require('../assets/images/heritage-8.jpg'),
  nine: require('../assets/images/heritage-9.jpg'),
  ten: require('../assets/images/heritage-10.jpg'),
  eleven: require('../assets/images/heritage-11.jpg'),
  twelve: require('../assets/images/heritage-12.jpg'),
  thirteen: require('../assets/images/heritage-13.jpg'),
  fourteen: require('../assets/images/heritage-14.jpg'),
  fifteen: require('../assets/images/heritage-15.jpg'),
  sixteen: require('../assets/images/heritage-16.jpg'),
  seventeen: require('../assets/images/heritage-17.jpg'),
  eighteen: require('../assets/images/heritage-18.jpg'),
  nineteen: require('../assets/images/heritage-19.jpg'),
  twenty: require('../assets/images/heritage-20.jpg'),
  twentyOne: require('../assets/images/heritage-21.jpg'),
  twentyTwo: require('../assets/images/heritage-22.jpg'),
  twentyThree: require('../assets/images/heritage-23.jpg'),
  twentyFour: require('../assets/images/heritage-24.jpg'),
  twentyFive: require('../assets/images/heritage-25.jpg'),
  twentySix: require('../assets/images/heritage-26.jpg'),
  twentySeven: require('../assets/images/heritage-27.jpg'),
  twentyEight: require('../assets/images/heritage-28.jpg'),
  agal: require('../assets/images/category-agal.jpg'),
  qumbaz: require('../assets/images/category-qumbaz.jpg'),
  blouse: require('../assets/images/category-blouse.jpg'),
  trousers: require('../assets/images/category-trousers.jpg'),
  skirt: require('../assets/images/category-skirt.jpg'),
  bag: require('../assets/images/category-bag.jpg'),
  jacket: require('../assets/images/category-jacket.jpg'),
  vest: require('../assets/images/category-vest.jpg'),
};

const baseProducts: Product[] = [
  {
    id: 1,
    name: 'The Silt Trouser',
    brand: 'Vera Studio',
    city: 'Jerusalem',
    type: 'Trousers',
    price: 148,
    images: [
      { source: 'one', label: 'Full catalog view', kind: 'full' },
      { source: 'one', label: 'Detail crop · upper construction', kind: 'detail-crop', focus: 'top' },
      { source: 'one', label: 'Detail crop · fabric and finish', kind: 'detail-crop', focus: 'bottom' },
    ],
    note: 'Soft structure, wide stride.',
    description: 'A generously cut trouser in midnight twill, made in a tiny Jerusalem studio for long walks and sharper plans.',
    sellerNotes: ['Demo seller note: generous through the leg.', 'Demo seller note: midnight twill with a soft hand.'],
    comments: [{ id: 'sample-1', author: 'Sample comment', text: 'How does the rise compare with the studio’s other trousers?', isSample: true }],
  },
  {
    id: 2,
    name: 'Sunday Jacket',
    brand: 'Mitra',
    city: 'Haifa',
    type: 'Outerwear',
    price: 220,
    images: [
      { source: 'two', label: 'Full catalog view', kind: 'full' },
      { source: 'two', label: 'Detail crop · collar and shoulder', kind: 'detail-crop', focus: 'top' },
      { source: 'two', label: 'Detail crop · hem and texture', kind: 'detail-crop', focus: 'bottom' },
    ],
    note: 'A relaxed line in charcoal.',
    description: 'Mitra makes pieces with room for real life. This unlined jacket uses deadstock wool and a softened shoulder.',
    sellerNotes: ['Demo seller note: unlined construction.', 'Demo seller note: designed with a relaxed shoulder.'],
    comments: [],
  },
  {
    id: 3,
    name: 'Riviera Dress',
    brand: 'Nawa',
    city: 'Bethlehem',
    type: 'Dresses',
    price: 184,
    images: [
      { source: 'three', label: 'Full catalog view', kind: 'full' },
      { source: 'three', label: 'Detail crop · neckline and drape', kind: 'detail-crop', focus: 'top' },
      { source: 'three', label: 'Detail crop · color and movement', kind: 'detail-crop', focus: 'bottom' },
    ],
    note: 'Washed red, fluid shape.',
    description: 'A hand-finished draped dress from Bethlehem, dyed in a faded terracotta that shifts with the light.',
    sellerNotes: ['Demo seller note: hand-finished draped shape.', 'Demo seller note: faded terracotta tone may shift in different light.'],
    comments: [],
  },
  {
    id: 4,
    name: 'Cobalt Field Shirt',
    brand: 'Aman',
    city: 'Ramallah',
    type: 'Shirts',
    price: 126,
    images: [
      { source: 'four', label: 'Full catalog view', kind: 'full' },
      { source: 'four', label: 'Detail crop · collar', kind: 'detail-crop', focus: 'top' },
      { source: 'four', label: 'Detail crop · uneven hem', kind: 'detail-crop', focus: 'bottom' },
    ],
    note: 'Made for layering.',
    description: 'Aman cuts cotton shirting with a generous gesture. This cobalt shirt has a soft collar and a considered uneven hem.',
    sellerNotes: ['Demo seller note: generous cut intended for layering.', 'Demo seller note: soft collar and uneven hem.'],
    comments: [],
  },
  {
    id: 5,
    name: 'Stone Work Pant',
    brand: 'Vera Studio',
    city: 'Jerusalem',
    type: 'Trousers',
    price: 142,
    images: [
      { source: 'five', label: 'Full catalog view', kind: 'full' },
      { source: 'five', label: 'Detail crop · waist and construction', kind: 'detail-crop', focus: 'top' },
      { source: 'five', label: 'Detail crop · cropped hem', kind: 'detail-crop', focus: 'bottom' },
    ],
    note: 'Grounded, not rigid.',
    description: 'A cropped work pant in a cool stone hue, designed to wear often and develop a story.',
    sellerNotes: ['Demo seller note: cropped workwear-inspired shape.', 'Demo seller note: fabric is intended to soften with wear.'],
    comments: [],
  },
  {
    id: 6,
    name: 'Lightwell Coat',
    brand: 'Mitra',
    city: 'Haifa',
    type: 'Outerwear',
    price: 238,
    images: [
      { source: 'six', label: 'Full catalog view', kind: 'full' },
      { source: 'six', label: 'Detail crop · shoulder line', kind: 'detail-crop', focus: 'top' },
      { source: 'six', label: 'Detail crop · linen-blend texture', kind: 'detail-crop', focus: 'bottom' },
    ],
    note: 'Airy linen blend.',
    description: 'An easy coat in a breathable linen blend; an open invitation to throw it on and leave.',
    sellerNotes: ['Demo seller note: breathable linen-blend construction.', 'Demo seller note: easy open shape.'],
    comments: [],
  },
  {
    id: 7,
    name: 'Quarry Top',
    brand: 'Nawa',
    city: 'Bethlehem',
    type: 'Shirts',
    price: 118,
    images: [
      { source: 'seven', label: 'Full catalog view', kind: 'full' },
      { source: 'seven', label: 'Detail crop · offset neckline', kind: 'detail-crop', focus: 'top' },
      { source: 'seven', label: 'Detail crop · washed cotton edge', kind: 'detail-crop', focus: 'bottom' },
    ],
    note: 'A quiet uneven edge.',
    description: 'A sculpted everyday top in washed cotton with a gently offset neckline.',
    sellerNotes: ['Demo seller note: washed cotton fabrication.', 'Demo seller note: gently offset neckline.'],
    comments: [],
  },
  {
    id: 8,
    name: 'Blue Room Dress',
    brand: 'Aman',
    city: 'Ramallah',
    type: 'Dresses',
    price: 176,
    images: [
      { source: 'eight', label: 'Full catalog view', kind: 'full' },
      { source: 'eight', label: 'Detail crop · neckline', kind: 'detail-crop', focus: 'top' },
      { source: 'eight', label: 'Detail crop · drape and color', kind: 'detail-crop', focus: 'bottom' },
    ],
    note: 'Color with composure.',
    description: 'A fluid cotton dress with a strong color and no need for an occasion.',
    sellerNotes: ['Demo seller note: fluid cotton shape.', 'Demo seller note: saturated cobalt color.'],
    comments: [],
  },
  {
    id: 9,
    name: 'Olive Courtyard Set',
    brand: 'Saha Atelier',
    city: 'Tulkarm',
    type: 'Shirts',
    price: 162,
    images: [
      { source: 'nine', label: 'Full catalog view', kind: 'full' },
      { source: 'nine', label: 'Detail crop · woven overshirt', kind: 'detail-crop', focus: 'top' },
      { source: 'nine', label: 'Detail crop · trouser drape', kind: 'detail-crop', focus: 'bottom' },
    ],
    note: 'Handwoven layers in field olive.',
    description: 'A tactile utility overshirt and easy trouser pairing, cut in Tulkarm with a soft structure and generous movement.',
    sellerNotes: ['Demo seller note: handwoven overshirt texture.', 'Demo seller note: relaxed layering proportions.'],
    comments: [],
  },
  {
    id: 10,
    name: 'Citrus Shade Dress',
    brand: 'Saha Atelier',
    city: 'Tulkarm',
    type: 'Dresses',
    price: 198,
    images: [
      { source: 'ten', label: 'Full catalog view', kind: 'full' },
      { source: 'ten', label: 'Detail crop · wrap neckline', kind: 'detail-crop', focus: 'top' },
      { source: 'ten', label: 'Detail crop · indigo drape', kind: 'detail-crop', focus: 'bottom' },
    ],
    note: 'Deep indigo, quietly detailed.',
    description: 'A fluid indigo wrap dress finished with restrained red stitching at the cuff, made for long afternoons and evening walks.',
    sellerNotes: ['Demo seller note: adjustable wrap construction.', 'Demo seller note: subtle stitched cuff detail.'],
    comments: [],
  },
];

const additionalOutfits: Array<{
  id: number; city: string; name: string; type: string; price: number;
  brand: string; source: keyof typeof productImages; note: string; description: string;
}> = [
  { id: 11, city: 'Jenin', name: 'Orchard Linen Shirt', type: 'Shirts', price: 112, brand: 'Orchard Studio', source: 'eleven', note: 'Soft sage, easy linen.', description: 'Sample outfit: a sage green linen button-front shirt paired with ivory trousers.' },
  { id: 12, city: 'Jenin', name: 'Harvest Pleated Trousers', type: 'Trousers', price: 138, brand: 'Orchard Studio', source: 'twelve', note: 'Rust tones, relaxed tailoring.', description: 'Sample outfit: rust brown wide-leg pleated trousers styled with a cream knit polo.' },
  { id: 13, city: 'Hebron', name: 'Stonework Wool Jacket', type: 'Outerwear', price: 224, brand: 'Stonework Atelier', source: 'thirteen', note: 'Warm wool, defined shape.', description: 'Sample outfit: a burgundy cropped wool jacket paired with black straight-leg trousers.' },
  { id: 14, city: 'Hebron', name: 'Cypress Belted Dress', type: 'Dresses', price: 184, brand: 'Stonework Atelier', source: 'fourteen', note: 'Forest green, fluid movement.', description: 'Sample outfit: a forest green long-sleeve belted dress styled with tan flats.' },
  { id: 15, city: 'Qalqilya', name: 'Citrus Stripe Shirt', type: 'Shirts', price: 106, brand: 'Citrus House', source: 'fifteen', note: 'Sunlit stripes in cotton.', description: 'Sample outfit: a pale yellow and white striped cotton shirt paired with navy chinos.' },
  { id: 16, city: 'Qalqilya', name: 'Garden Sand Coat', type: 'Outerwear', price: 218, brand: 'Citrus House', source: 'sixteen', note: 'A light layer for every day.', description: 'Sample outfit: a sand beige belted trench coat layered over a black outfit.' },
];

baseProducts.push(...additionalOutfits.map(({ source, ...outfit }): Product => ({
  ...outfit,
  images: [
    { source, label: 'AI-generated sample outfit', kind: 'full' },
    { source, label: 'Detail crop · upper styling', kind: 'detail-crop', focus: 'top' },
    { source, label: 'Detail crop · lower styling', kind: 'detail-crop', focus: 'bottom' },
  ],
  sellerNotes: [
    'Demo seller note: this outfit and brand are illustrative, not a real listing.',
    'Sample price applies to the named garment; styling accessories are not included.',
  ],
  comments: [],
})));

const heritageStyles = [
  ['ثوب الرمان', 'أسود بتطريز أحمر قرمزي'],
  ['ثوب المساء', 'كحلي بتطريز مرجاني وعاجي'],
  ['ثوب الدار', 'خمري بتطريز ذهبي وعاجي'],
  ['ثوب الياسمين', 'عاجي بتطريز أحمر وأسود'],
  ['ثوب البنفسج', 'بنفسجي داكن بتطريز وردي وذهبي'],
  ['ثوب البحر', 'بترولي بتطريز نحاسي وكريمي'],
  ['ثوب السرو', 'أسود بتطريز ذهبي وزمردي'],
  ['ثوب السنابل', 'كريمي بتطريز خمري وأخضر'],
  ['ثوب الزيتون', 'زيتي بتطريز أحمر وكريمي'],
  ['ثوب الغروب', 'نيلي بتطريز برتقالي وأحمر'],
  ['ثوب الحكاية', 'أسود بتطريز أحمر وأخضر'],
  ['ثوب اللوز', 'عاجي بتطريز خمري ونيلي'],
  ['ثوب الكرمة', 'خمري داكن بتطريز ذهبي وأسود'],
  ['ثوب البستان', 'أخضر داكن بتطريز أحمر وذهبي'],
  ['ثوب الورد', 'كحلي بتطريز وردي وكريمي'],
  ['ثوب الأرض', 'طوبي بتطريز أسود وعاجي'],
];

// Stable IDs retain the existing saved items and cart quantities.
export const products: Product[] = baseProducts.map((product, index) => {
  const [name, note] = heritageStyles[index];
  const source = product.images[0].source;
  return {
    ...product,
    name,
    note,
    type: 'أثواب تراثية',
    description: `ثوب فلسطيني تراثي ${note}، بأكمام طويلة وتطريز هندسي على الصدر والأكمام والتنورة. صورة مولّدة لعارضة فلسطينية ضمن كتالوج تجريبي، وليست صورة لمنتج معروض للبيع.`,
    images: [
      { source, label: 'صورة مولّدة · الثوب كاملاً', kind: 'full' },
      { source, label: 'قصاصة من الصورة · تطريز الصدر', kind: 'detail-crop', focus: 'top' },
      { source, label: 'قصاصة من الصورة · تطريز التنورة', kind: 'detail-crop', focus: 'bottom' },
    ],
    sellerNotes: [
      'تصميم تجريبي مستوحى من التراث الفلسطيني؛ الصور مولّدة بالذكاء الاصطناعي.',
      'المدينة للتصفية التجريبية، ولا تعني توثيق منشأ الثوب أو نسبة نقشته إلى مدينة بعينها.',
      'السعر توضيحي للثوب فقط، ولا يشمل الإكسسوارات. لا تتوفر مشتريات فعلية.',
    ],
    comments: [],
  };
});

export const westBankCities = ['Ramallah', 'Bethlehem', 'Tulkarm', 'Jenin', 'Hebron', 'Qalqilya'];
const newHeritageStyles: Array<{ name: string; note: string; source: keyof typeof productImages }> = [
  { name: 'ثوب الزهر', note: 'عاجي بتطريز أزرق', source: 'seventeen' },
  { name: 'ثوب العنبر', note: 'أسود بتطريز برتقالي ومغرة', source: 'eighteen' },
  { name: 'ثوب القمر', note: 'برقوقي بتطريز فضي وليلكي', source: 'nineteen' },
  { name: 'ثوب الرمل', note: 'رملي بتطريز قرمزي وأسود', source: 'twenty' },
  { name: 'ثوب الروضة', note: 'زمردي بتطريز عاجي ونحاسي', source: 'twentyOne' },
  { name: 'ثوب الفيروز', note: 'خمري بتطريز فيروزي وكريمي', source: 'twentyTwo' },
  { name: 'ثوب القمح', note: 'كحلي بزخارف قمح ذهبية', source: 'twentyThree' },
  { name: 'ثوب الليلك', note: 'كريمي بتطريز بنفسجي', source: 'twentyFour' },
  { name: 'ثوب الندى', note: 'فحمي بتطريز وردي وأخضر', source: 'twentyFive' },
  { name: 'ثوب الزعفران', note: 'زعفراني بتطريز خمري وأخضر', source: 'twentySix' },
  { name: 'ثوب السماء', note: 'أزرق رمادي بتطريز أبيض وأحمر', source: 'twentySeven' },
  { name: 'ثوب المشمش', note: 'بني داكن بتطريز مشمشي وذهبي', source: 'twentyEight' },
];
products.push(...newHeritageStyles.map((style, index): Product => ({
  id: 17 + index,
  name: style.name,
  brand: 'Heritage Studio · Demo',
  city: westBankCities[index % westBankCities.length],
  type: 'أثواب تراثية',
  price: 160 + index * 6,
  note: style.note,
  description: `ثوب فلسطيني تراثي ${style.note}، بتطريز على الصدر والأكمام والتنورة. صورة مولّدة لتصميم تجريبي وليست منتجًا للبيع.`,
  images: [
    { source: style.source, label: 'صورة مولّدة · الثوب كاملاً', kind: 'full' },
    { source: style.source, label: 'قصاصة من الصورة · تطريز الصدر', kind: 'detail-crop', focus: 'top' },
    { source: style.source, label: 'قصاصة من الصورة · تطريز التنورة', kind: 'detail-crop', focus: 'bottom' },
  ],
  sellerNotes: [
    'تصميم وصورة مولّدان للتجربة فقط. السعر توضيحي ولا تتوفر مشتريات فعلية.',
    'المدينة للتصفية التجريبية وليست توثيقًا لمنشأ التطريز.',
  ],
  comments: [],
})));

const categoryProducts: Array<{
  name: string; type: string; source: keyof typeof productImages; note: string; price: number;
}> = [
  { name: 'عقال أسود مجدول', type: 'عقال', source: 'agal', note: 'حلقتان سوداوان بتصميم تراثي', price: 28 },
  { name: 'قمباز مخطط بحزام', type: 'قمباز', source: 'qumbaz', note: 'قمباز طويل بخطوط خمرية وذهبية', price: 185 },
  { name: 'بلوزة بتطريز أحمر', type: 'بلايز', source: 'blouse', note: 'بلوزة عاجية بأكمام طويلة وتفاصيل تطريز', price: 68 },
  { name: 'بنطلون زيتي واسع', type: 'بناطيل', source: 'trousers', note: 'قصة واسعة بلون زيتي', price: 82 },
  { name: 'تنورة خمرية مطرزة', type: 'تنانير', source: 'skirt', note: 'تنورة طويلة بتطريز هندسي عند الحافة', price: 96 },
  { name: 'شنطة كتف مطرزة', type: 'شنط', source: 'bag', note: 'شنطة سوداء بلوحة تطريز حمراء', price: 54 },
  { name: 'جاكيت كحلي مطرز', type: 'جاكيتات', source: 'jacket', note: 'جاكيت بأزرار وتفاصيل تطريز قرمزية', price: 125 },
  { name: 'سترة تراثية بلا أكمام', type: 'ستر', source: 'vest', note: 'سترة سوداء بحواف مطرزة بالأحمر والكريمي', price: 88 },
];

products.push(...categoryProducts.map((item, index): Product => ({
  id: 29 + index,
  name: item.name,
  type: item.type,
  brand: 'Demo collection',
  city: westBankCities[index % westBankCities.length],
  price: item.price,
  note: item.note,
  description: `${item.note}. القطعة المسماة فقط مشمولة بالسعر التوضيحي؛ بقية الملابس والإكسسوارات للتنسيق. الصورة مولّدة لكتالوج تجريبي وليست عرض بيع فعلي.`,
  images: [
    { source: item.source, label: 'صورة مولّدة · المنتج', kind: 'full' },
    { source: item.source, label: 'قصاصة من الصورة · تفاصيل المنتج', kind: 'detail-crop', focus: 'center' },
  ],
  sellerNotes: ['منتج ومحل تجريبيان، ولا تتوفر مشتريات فعلية.', 'الصورة مولّدة بالذكاء الاصطناعي والسعر توضيحي.'],
  comments: [],
})));

// One illustrative seller per city; these names do not imply real affiliations.
const demoShopsByCity: Record<string, string> = {
  Ramallah: 'دار الزيتون · تجريبي',
  Bethlehem: 'خيوط الدار · تجريبي',
  Tulkarm: 'دار البرتقال · تجريبي',
  Jenin: 'خيوط المرج · تجريبي',
  Hebron: 'دار الكرمة · تجريبي',
  Qalqilya: 'خيوط البستان · تجريبي',
};
products.forEach(product => {
  product.brand = demoShopsByCity[product.city] ?? `${product.brand} · تجريبي`;
});

export const shops = Object.values(demoShopsByCity);
export const cities = ['All cities', ...westBankCities];
export const garmentTypes = ['All pieces', 'أثواب تراثية', ...categoryProducts.map(item => item.type)];