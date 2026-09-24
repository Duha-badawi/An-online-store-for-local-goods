export type Product = {
  id: number;
  name: string;
  brand: string;
  city: string;
  type: string;
  image: keyof typeof productImages;
  note: string;
  description: string;
};

export const productImages = {
  one: require('../assets/images/local-thread-1.jpg'),
  two: require('../assets/images/local-thread-2.jpg'),
  three: require('../assets/images/local-thread-3.jpg'),
  four: require('../assets/images/local-thread-4.jpg'),
};

export const products: Product[] = [
  { id: 1, name: 'The Silt Trouser', brand: 'Vera Studio', city: 'Jerusalem', type: 'Trousers', image: 'one', note: 'Soft structure, wide stride.', description: 'A generously cut trouser in midnight twill, made in a tiny Jerusalem studio for long walks and sharper plans.' },
  { id: 2, name: 'Sunday Jacket', brand: 'Mitra', city: 'Haifa', type: 'Outerwear', image: 'two', note: 'A relaxed line in charcoal.', description: 'Mitra makes pieces with room for real life. This unlined jacket uses deadstock wool and a softened shoulder.' },
  { id: 3, name: 'Riviera Dress', brand: 'Nawa', city: 'Bethlehem', type: 'Dresses', image: 'three', note: 'Washed red, fluid shape.', description: 'A hand-finished draped dress from Bethlehem, dyed in a faded terracotta that shifts with the light.' },
  { id: 4, name: 'Cobalt Field Shirt', brand: 'Aman', city: 'Ramallah', type: 'Shirts', image: 'four', note: 'Made for layering.', description: 'Aman cuts cotton shirting with a generous gesture. This cobalt shirt has a soft collar and a considered uneven hem.' },
  { id: 5, name: 'Stone Work Pant', brand: 'Vera Studio', city: 'Jerusalem', type: 'Trousers', image: 'two', note: 'Grounded, not rigid.', description: 'A cropped work pant in a cool stone hue, designed to wear often and develop a story.' },
  { id: 6, name: 'Lightwell Coat', brand: 'Mitra', city: 'Haifa', type: 'Outerwear', image: 'one', note: 'Airy linen blend.', description: 'An easy coat in a breathable linen blend; an open invitation to throw it on and leave.' },
  { id: 7, name: 'Quarry Top', brand: 'Nawa', city: 'Bethlehem', type: 'Shirts', image: 'three', note: 'A quiet uneven edge.', description: 'A sculpted everyday top in washed cotton with a gently offset neckline.' },
  { id: 8, name: 'Blue Room Dress', brand: 'Aman', city: 'Ramallah', type: 'Dresses', image: 'four', note: 'Color with composure.', description: 'A fluid cotton dress with a strong color and no need for an occasion.' },
];

export const cities = ['All cities', 'Jerusalem', 'Ramallah', 'Haifa', 'Bethlehem'];
export const garmentTypes = ['All pieces', 'Shirts', 'Trousers', 'Dresses', 'Outerwear'];