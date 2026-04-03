
export const COMPANY_INFO = {
  name: "Shree Dev International",
  tagline: "Crafting Excellence in Wood, Iron & Marble",
  address: "Plot No. 183-184, Jyoti Vihar, Opp. SBI Bank, Boranada, Jodhpur, Rajasthan, India – 342012",
  phones: ["+91 94602 15938", "+91 99280 81140"],
  email: "shreedevinternational@gmail.com",
  website: "www.shreedevinternational.com",
  about: "Shree Dev International is a Jodhpur-based premier manufacturer and exporter specializing in handcrafted wooden, iron, and marble items. With a legacy of quality craftsmanship and a team of skilled artisans, we provide a wide range of decor, furniture, utility, and lifestyle items to a global clientele. Our in-house production facilities ensure the highest standards of quality and design in every piece we create."
};

export type Category = 'Wooden' | 'Iron' | 'Marble' | 'Furniture' | 'Decor' | 'Accessories';

export interface Product {
  code: string;
  category: Category[];
  name?: string;
  image: string;
}

// Helper to get thematic images based on category
const getCategoryImage = (index: number, categories: Category[]) => {
  const woodenImages = [
    'https://images.unsplash.com/photo-1533090161767-e6ffed986c88',
    'https://images.unsplash.com/photo-1581783898377-1c85bf937427',
    'https://images.unsplash.com/photo-1610701596007-11502861dcfa',
    'https://images.unsplash.com/photo-1591129841117-3adfd313e34f'
  ];
  const ironImages = [
    'https://images.unsplash.com/photo-1504198453319-5ce911bafcde',
    'https://images.unsplash.com/photo-1614359833859-4576ef979ee0',
    'https://images.unsplash.com/photo-1578500494198-246f612d3b3d',
    'https://images.unsplash.com/photo-1515516089376-88db1e26e9c0'
  ];
  const marbleImages = [
    'https://images.unsplash.com/photo-1615529328331-f8917597711f',
    'https://images.unsplash.com/photo-1618220179428-22790b461013',
    'https://images.unsplash.com/photo-1604076913837-52ab5629fba9',
    'https://images.unsplash.com/photo-1525562723836-dca67a71d5f1'
  ];
  const furnitureImages = [
    'https://images.unsplash.com/photo-1538688525198-9b88f6f53126',
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7',
    'https://images.unsplash.com/photo-1567016432779-094069958ea5',
    'https://images.unsplash.com/photo-1592078615290-033ee584e267'
  ];

  if (categories.includes('Furniture')) return furnitureImages[index % furnitureImages.length];
  if (categories.includes('Marble')) return marbleImages[index % marbleImages.length];
  if (categories.includes('Iron')) return ironImages[index % ironImages.length];
  return woodenImages[index % woodenImages.length];
};

// Generate products SDI-001 to SDI-196
export const PRODUCTS: Product[] = Array.from({ length: 196 }, (_, i) => {
  const id = (i + 1).toString().padStart(3, '0');
  const code = `SDI-${id}`;
  
  // Assigning categories
  const categories: Category[] = [];
  if (i % 3 === 0) categories.push('Wooden');
  if (i % 3 === 1) categories.push('Iron');
  if (i % 3 === 2) categories.push('Marble');
  
  if (i % 4 === 0) categories.push('Furniture');
  if (i % 4 === 1) categories.push('Decor');
  if (i % 4 >= 2) categories.push('Accessories');

  return { 
    code, 
    category: categories,
    image: `${getCategoryImage(i, categories)}?auto=format&fit=crop&q=80&w=800`
  };
});

export const CATEGORIES: Category[] = ['Wooden', 'Iron', 'Marble', 'Furniture', 'Decor', 'Accessories'];
