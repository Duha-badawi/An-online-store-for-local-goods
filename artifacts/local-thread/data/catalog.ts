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
  one: require('../assets/images/local-thread-1.jpg'),
  two: require('../assets/images/local-thread-2.jpg'),
  three: require('../assets/images/local-thread-3.jpg'),
  four: require('../assets/images/local-thread-4.jpg'),
  five: require('../assets/images/local-thread-5.jpg'),
  six: require('../assets/images/local-thread-6.jpg'),
  seven: require('../assets/images/local-thread-7.jpg'),
  eight: require('../assets/images/local-thread-8.jpg'),
  nine: require('../assets/images/local-thread-9.jpg'),
  ten: require('../assets/images/local-thread-10.jpg'),
};

export const products: Product[] = [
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

export const westBankCities = ['Ramallah', 'Bethlehem', 'Tulkarm', 'Jenin', 'Hebron', 'Qalqilya'];
export const cities = ['All cities', ...westBankCities];
export const garmentTypes = ['All pieces', 'Shirts', 'Trousers', 'Dresses', 'Outerwear'];