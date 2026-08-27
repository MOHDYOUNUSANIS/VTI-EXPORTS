export interface LeatherDetails {
  slug: string;
  name: string;
  category: string;
  description: string;
  grain: string;
  finish: string;
  temper: string;
  thickness: string;
  bestFor: string[];
  image: string;
}

// A list of all 43 sub leathers
const rawLeathers = [
  // COW LEATHER
  {
    name: "Cow Brush Off",
    category: "Cow Leather",
    description: "Premium cow brush off leather with a unique dual-tone color effect that reveals a lighter tone underneath when polished.",
    grain: "Smooth Top Grain",
    finish: "Brush Off / Polished Finish",
    temper: "Medium",
    thickness: "1.2 - 1.4 mm",
    bestFor: ["Classic Dress Shoes", "Premium Belts", "High-End Wallets"],
    image: "/images/cow/1.jpg"
  },
  {
    name: "Cow Nubuck Brown",
    category: "Cow Leather",
    description: "Rich brown cow nubuck leather with a premium sanded velvet texture that responds beautifully to touch.",
    grain: "Buffed Top Grain",
    finish: "Velvety Nubuck Finish",
    temper: "Medium Soft",
    thickness: "1.2 - 1.4 mm",
    bestFor: ["Premium Footwear", "Upholstery", "Bags"],
    image: "/images/cow/2.jpg"
  },
  {
    name: "Cow Nubuck Tan",
    category: "Cow Leather",
    description: "Warm tan cow nubuck leather offering a beautiful suede-like matte texture and rich natural hand feel.",
    grain: "Buffed Top Grain",
    finish: "Matte Nubuck Finish",
    temper: "Medium Soft",
    thickness: "1.2 - 1.4 mm",
    bestFor: ["Boots", "Wallets", "Premium Accessories"],
    image: "/images/cow/3.jpg"
  },
  {
    name: "Cow Soho",
    category: "Cow Leather",
    description: "Olive colored cow Soho leather with a sleek semi-aniline glaze, built for comfort and style.",
    grain: "Smooth Soho Grain",
    finish: "Glazed Semi-Aniline",
    temper: "Medium Soft",
    thickness: "1.2 - 1.4 mm",
    bestFor: ["Footwear", "Premium Bags", "Lifestyle Goods"],
    image: "/images/cow/4.jpg"
  },
  {
    name: "Cow Nubuck Olive",
    category: "Cow Leather",
    description: "Unique olive green cow nubuck leather, featuring a premium velvety texture and rugged aesthetic.",
    grain: "Sanded Top Grain",
    finish: "Velvet Matte Finish",
    temper: "Medium Soft",
    thickness: "1.2 - 1.4 mm",
    bestFor: ["Designer Boots", "Cases", "Small Leather Goods"],
    image: "/images/cow/5.jpg"
  },
  {
    name: "Cow Milled Floter",
    category: "Cow Leather",
    description: "Classic black cow milled floter leather, featuring a pronounced natural pebble grain texture and buttery soft feel.",
    grain: "Milled Pebble Grain",
    finish: "Soft Aniline Finish",
    temper: "Soft & Supple",
    thickness: "1.2 - 1.4 mm",
    bestFor: ["Handbags", "Casual Footwear", "Jackets"],
    image: "/images/cow/6.jpg"
  },
  {
    name: "Cow Nano Imp",
    category: "Cow Leather",
    description: "Tan cow nano imp leather with advanced stain and water resistance for daily outdoor durability.",
    grain: "Fine Sealed Grain",
    finish: "Waterproof Protective Finish",
    temper: "Medium",
    thickness: "1.2 - 1.4 mm",
    bestFor: ["Outdoor Gear", "Bags", "Duty Accessories"],
    image: "/images/cow/7.jpg"
  },
  {
    name: "Cow New Booty Imp",
    category: "Cow Leather",
    description: "Cognac colored cow new booty imp leather, designed for high-performance footwear and premium bags.",
    grain: "Smooth Aniline Grain",
    finish: "Waxed Protective Finish",
    temper: "Medium Firm",
    thickness: "1.2 - 1.4 mm",
    bestFor: ["Premium Riding Boots", "Backpacks", "Travel Cases"],
    image: "/images/cow/8.jpg"
  },
  {
    name: "Cow Oily NDM",
    category: "Cow Leather",
    description: "Brown cow oily natural dry milled leather combining a rich oily pull-up finish with a soft milled feel.",
    grain: "Oily Milled Grain",
    finish: "Hot Stuffed Oils",
    temper: "Medium Soft",
    thickness: "1.2 - 1.4 mm",
    bestFor: ["Vintage Briefcases", "Ranger Boots", "Journals"],
    image: "/images/cow/9.jpg"
  },
  {
    name: "Cow Milled Chennai",
    category: "Cow Leather",
    description: "Booty black cow milled Chennai leather, featuring a premium textured grain and robust durability.",
    grain: "Chennai Milled Grain",
    finish: "Semi-Aniline Glaze",
    temper: "Medium Soft",
    thickness: "1.2 - 1.4 mm",
    bestFor: ["Formal Shoes", "Travel Bags", "Belts"],
    image: "/images/cow/10.jpg"
  },
  {
    name: "Cow Annaline 11",
    category: "Cow Leather",
    description: "Premium black cow aniline leather dyed purely with soluble dyes, allowing the natural grain structure to shine.",
    grain: "100% Full Top Grain",
    finish: "Pure Aniline Finish",
    temper: "Soft & Pliant",
    thickness: "1.2 - 1.4 mm",
    bestFor: ["Luxury Small Goods", "Fine Footwear", "Wallets"],
    image: "/images/cow/11.jpg"
  },
  {
    name: "Cow Nappa Black",
    category: "Cow Leather",
    description: "Buttery soft black cow nappa leather, highly flexible with a beautiful tight natural grain structure.",
    grain: "Tight Micro Grain",
    finish: "Semi-Aniline Finish",
    temper: "Buttery Soft",
    thickness: "1.2 - 1.4 mm",
    bestFor: ["Premium Gloves", "Lightweight Handbags", "Clothing"],
    image: "/images/collection-2.jpg"
  },
  {
    name: "Cow Annaline 13",
    category: "Cow Leather",
    description: "Classic black cow aniline leather designed for luxury goods, retaining natural marks and scars.",
    grain: "Full Grain Aniline",
    finish: "Pure Aniline Finish",
    temper: "Soft",
    thickness: "1.2 - 1.4 mm",
    bestFor: ["Premium Satchels", "Luxury Shoes", "Accessories"],
    image: "/images/cow/13.jpg"
  },
  {
    name: "Cow Nappa Tan",
    category: "Cow Leather",
    description: "Supple tan cow nappa leather featuring a smooth finish and excellent durability for everyday wear.",
    grain: "Tight Smooth Grain",
    finish: "Protected Nappa Finish",
    temper: "Soft & Supple",
    thickness: "1.2 - 1.4 mm",
    bestFor: ["Casual Shoes", "Premium Bags", "Luxury Accents"],
    image: "/images/cow/14.jpg"
  },
  {
    name: "Cow Smooth Waxy",
    category: "Cow Leather",
    description: "Dark brown cow smooth waxy leather with a slick wax coating that develops a unique vintage patina.",
    grain: "Smooth Waxed Grain",
    finish: "Wax-Bloomed Finish",
    temper: "Medium Firm",
    thickness: "1.2 - 1.4 mm",
    bestFor: ["Vintage Footwear", "Belts", "Messenger Bags"],
    image: "/images/cow/16.jpg"
  },
  {
    name: "Cow Glazed",
    category: "Cow Leather",
    description: "Bright yellow cow glazed leather polished under high pressure for a glass-like shine and vibrant look.",
    grain: "High-Gloss Glazed Grain",
    finish: "Polished Glaze Finish",
    temper: "Medium",
    thickness: "1.2 - 1.4 mm",
    bestFor: ["Statement Handbags", "Bold Footwear", "Wallets"],
    image: "/images/cow/17.jpg"
  },
  {
    name: "Cow Waxy Imp",
    category: "Cow Leather",
    description: "Olive green cow waxy imp leather with a rich wax finish that highlights deep pull-up tones when flexed.",
    grain: "Full Grain Pull-Up",
    finish: "Heavy Waxes & Oils",
    temper: "Medium Firm",
    thickness: "1.2 - 1.4 mm",
    bestFor: ["Outdoor Boots", "Duffel Bags", "Watch Straps"],
    image: "/images/cow/19.jpg"
  },
  {
    name: "Cow Cloud",
    category: "Cow Leather",
    description: "Green cow cloud leather featuring a unique cloud-like mottled finish and extremely soft hand feel.",
    grain: "Mottled Micro Grain",
    finish: "Cloud Matte Finish",
    temper: "Very Soft",
    thickness: "1.2 - 1.4 mm",
    bestFor: ["Designer Accessories", "Linings", "Apparel"],
    image: "/images/cow/20.jpg"
  },
  {
    name: "Cow Sky Tumble Milled",
    category: "Cow Leather",
    description: "Imported navy blue cow sky tumble milled leather, tumbled for maximum softness and a beautiful irregular grain.",
    grain: "Tumbled Pebble Grain",
    finish: "Semi-Aniline Finish",
    temper: "Soft & Supple",
    thickness: "1.2 - 1.4 mm",
    bestFor: ["Comfort Footwear", "Bags", "Upholstery"],
    image: "/images/cow/21.jpg"
  },
  {
    name: "Cow Milled Nubuck",
    category: "Cow Leather",
    description: "Tan cow milled nubuck leather with a dual textured effect combining a soft milled pebble with a buffed velvet nap.",
    grain: "Milled & Buffed Grain",
    finish: "Velvet Pebble Finish",
    temper: "Soft",
    thickness: "1.2 - 1.4 mm",
    bestFor: ["Casual Shoes", "Premium Purses", "Belts"],
    image: "/images/cow/22.jpg"
  },
  {
    name: "Cow Hard Waxy J",
    category: "Cow Leather",
    description: "Tan cow hard waxy J leather, highly firm and structured with a protective gloss coating.",
    grain: "Smooth Firm Grain",
    finish: "Hard Waxy Finish",
    temper: "Firm",
    thickness: "1.2 - 1.4 mm",
    bestFor: ["Structured Bags", "Holsters", "Cases"],
    image: "/images/cow/23.jpg"
  },
  {
    name: "Cow Crazy",
    category: "Cow Leather",
    description: "Black cow crazy horse style leather with a rich distressed wax finish that scratches and wears to a unique vintage patina.",
    grain: "Sanded & Heavily Waxed",
    finish: "Distressed Matte Finish",
    temper: "Medium",
    thickness: "1.2 - 1.4 mm",
    bestFor: ["Travel Bags", "Watch Straps", "Rustic Accents"],
    image: "/images/cow/24.jpg"
  },
  {
    name: "Cow Milled Nubuck Oily",
    category: "Cow Leather",
    description: "Navy blue cow milled nubuck oily leather, featuring a premium oiled velvet surface and rich color depth.",
    grain: "Oily Nubuck Grain",
    finish: "Wax Stuffed Nubuck",
    temper: "Medium Soft",
    thickness: "1.2 - 1.4 mm",
    bestFor: ["Luxury Boots", "Bags", "Premium Accessories"],
    image: "/images/cow/27.jpg"
  },
  {
    name: "Cow Brush Off Grey",
    category: "Cow Leather",
    description: "Grey cow brush off leather with a distinct two-tone shade effect, offering premium styling and texture.",
    grain: "Polished Grain",
    finish: "Brush Off Lacquered",
    temper: "Medium",
    thickness: "1.3 - 1.5 mm",
    bestFor: ["Dress Shoes", "Formal Belts", "Small Leather Goods"],
    image: "/images/cow/28.jpg"
  },
  {
    name: "Cow Ranger",
    category: "Cow Leather",
    description: "Brown cow ranger leather built for high durability, weather protection, and heavy wear resistance.",
    grain: "Full Grain Ranger",
    finish: "Oil-Sealed Finish",
    temper: "Medium Firm",
    thickness: "1.2 - 1.4 mm",
    bestFor: ["Work Boots", "Outdoor Backpacks", "Heavy Belts"],
    image: "/images/cow/29.jpg"
  },
  {
    name: "Cow Crust Nappa",
    category: "Cow Leather",
    description: "Black cow crust nappa leather ready for customized patinas, offering high tensile strength and fine raw texture.",
    grain: "Raw Nappa Grain",
    finish: "Unfinished Raw Crust",
    temper: "Soft to Medium",
    thickness: "1.2 - 1.4 mm",
    bestFor: ["Custom Patina Bootmakers", "Bespoke Wallets", "Crafting"],
    image: "/images/cow/30.jpg"
  },
  {
    name: "Cow Crust Burnish",
    category: "Cow Leather",
    description: "Black cow crust burnish leather with a thick grain structure, optimized for custom hand-burnishing and patinas.",
    grain: "Burnished Top Grain",
    finish: "Burnishable Finish",
    temper: "Medium Firm",
    thickness: "1.4 - 1.6 mm",
    bestFor: ["Bespoke Footwear", "Luxury Cases", "Accents"],
    image: "/images/cow/31.jpg"
  },
  {
    name: "Cow DDM Milled",
    category: "Cow Leather",
    description: "Black cow dry drum milled (DDM) leather, offering maximum flexibility and a rich organic pebble grain texture.",
    grain: "Dry Drum Milled Grain",
    finish: "Soft Matte Finish",
    temper: "Very Soft",
    thickness: "1.2 - 1.4 mm",
    bestFor: ["Handbags", "Casual Loafers", "Apparel"],
    image: "/images/cow/32.jpg"
  },

  // BUFF LEATHER
  {
    name: "Buff Nubuck",
    category: "Buff Leather",
    description: "Premium buffed buffalo nubuck leather with a soft velvety texture and a rich touch finish. Highly durable and stylish.",
    grain: "Buffed Top Grain",
    finish: "Velvet Nap / Honey Finish",
    temper: "Medium Soft",
    thickness: "1.8 - 2.0 mm",
    bestFor: ["Premium Boots", "Durable Bags", "Outdoor Footwear"],
    image: "/images/buff/1.jpg"
  },
  {
    name: "Buff Waxy",
    category: "Buff Leather",
    description: "Buffalo waxy leather characterized by a rich, glossy surface that gains character and patina with usage.",
    grain: "Full Grain Waxy",
    finish: "Glossy Wax Finish",
    temper: "Medium",
    thickness: "1.8 - 2.0 mm",
    bestFor: ["Travel Cases", "Belts", "Structured Bags"],
    image: "/images/buff/2.jpg"
  },
  {
    name: "Buff Ranger Oily",
    category: "Buff Leather",
    description: "Oily buffalo leather designed for rugged wear, showing beautiful oil pull-up highlights.",
    grain: "Ranger Oily Grain",
    finish: "Oil Pull-Up Finish",
    temper: "Medium Firm",
    thickness: "1.2 - 1.4 mm",
    bestFor: ["Outdoor Gear", "Wallets", "Heavy Bags"],
    image: "/images/buff/3.jpg"
  },
  {
    name: "Buff Crunch",
    category: "Buff Leather",
    description: "Classic crunch leather with a rich pull-up effect that shows distinct color transitions when bent or flexed.",
    grain: "Natural Grain with Crunch Texture",
    finish: "Waxed Crunch Finish",
    temper: "Medium",
    thickness: "1.8 - 2.0 mm",
    bestFor: ["Bags", "Footwear", "Premium Accents"],
    image: "/images/buff/4.jpg"
  },
  {
    name: "Buff Suede",
    category: "Buff Leather",
    description: "Navy blue buffalo suede leather featuring a soft, structural nap for premium clothing and accessories.",
    grain: "Dense Inner Split Nap",
    finish: "Brushed Suede Finish",
    temper: "Soft",
    thickness: "1.6 - 1.8 mm",
    bestFor: ["Premium Shoes", "Jackets", "Fashion Accessories"],
    image: "/images/buff/5.jpg"
  },
  {
    name: "Buff Sabana",
    category: "Buff Leather",
    description: "Grey buffalo sabana leather with a unique matte texture, offering excellent flexibility and hand feel.",
    grain: "Fine Smooth Grain",
    finish: "Matte Sabana Finish",
    temper: "Soft",
    thickness: "1.2 - 1.4 mm",
    bestFor: ["Bags", "Shoes", "Upholstery"],
    image: "/images/buff/7.jpg"
  },
  {
    name: "Buff Nubuck Grey",
    category: "Buff Leather",
    description: "Premium grey buffed nubuck leather featuring a velvety texture and refined aesthetic.",
    grain: "Sanded Top Grain",
    finish: "Matte Nubuck Finish",
    temper: "Medium Soft",
    thickness: "1.2 - 1.4 mm",
    bestFor: ["Luxury Footwear", "Wallets", "Small Leather Goods"],
    image: "/images/buff/8.jpg"
  },
  {
    name: "Buff Soho",
    category: "Buff Leather",
    description: "Brown buffalo Soho leather with a refined semi-aniline glaze, built for comfort and style.",
    grain: "Smooth Soho Grain",
    finish: "Glazed Semi-Aniline",
    temper: "Medium",
    thickness: "1.2 - 1.4 mm",
    bestFor: ["Footwear", "Apparel", "Premium Accessories"],
    image: "/images/buff/9.jpg"
  },
  {
    name: "Buff Shrunk",
    category: "Buff Leather",
    description: "Brown buffalo shrunk leather featuring a pronounced, pebbled grain texture from natural shrinking process.",
    grain: "Shrunk Pebble Grain",
    finish: "Natural Shrunk Finish",
    temper: "Soft",
    thickness: "1.4 - 1.6 mm",
    bestFor: ["Structured Footwear", "Bags", "Rugged Accessories"],
    image: "/images/buff/10.jpg"
  },

  // GOAT LEATHER
  {
    name: "Goat Oily Suede",
    category: "Goat Leather",
    description: "Premium goat oily suede leather with a velvety texture and enhanced weather resistance from natural oil treatment.",
    grain: "Velvety Suede Split",
    finish: "Oily Suede Finish",
    temper: "Soft & Supple",
    thickness: "1.0 - 1.2 mm",
    bestFor: ["Premium Casual Shoes", "Jackets", "Luxury Handbags"],
    image: "/images/goat/1.jpg"
  },
  {
    name: "Goat Suede Black",
    category: "Goat Leather",
    description: "Rich black goat suede leather with an ultra-fine, silky nap, offering exceptional soft texture and flexibility.",
    grain: "Fine Suede Nap",
    finish: "Silky Suede Finish",
    temper: "Extremely Soft",
    thickness: "1.0 - 1.2 mm",
    bestFor: ["Designer Heels", "Luxury Jackets", "Premium Linings"],
    image: "/images/goat/2.jpg"
  },
  {
    name: "Goat Nubuck",
    category: "Goat Leather",
    description: "Brown goat nubuck leather featuring a delicate brushed surface that reacts beautifully to touch, offering a luxurious velvet feel.",
    grain: "Buffed Top Grain",
    finish: "Matte Nubuck Finish",
    temper: "Soft & Pliant",
    thickness: "1.0 - 1.2 mm",
    bestFor: ["Luxury Wallets", "Fine Trimmings", "Premium Apparel"],
    image: "/images/goat/3.jpg"
  },
  {
    name: "Goat Suede Tan",
    category: "Goat Leather",
    description: "Beautiful tan goat suede leather with a short, dense velvety texture that feels lightweight and luxurious.",
    grain: "Fine Suede Nap",
    finish: "Silky Suede Finish",
    temper: "Extremely Soft",
    thickness: "1.0 - 1.2 mm",
    bestFor: ["Moccasins", "Fashion Vestments", "Bags"],
    image: "/images/goat/4.jpg"
  },
  {
    name: "Goat Chicago Pullup",
    category: "Goat Leather",
    description: "Navy blue goat Chicago pull-up leather saturated with rich waxes that highlight beautiful color variations when bent.",
    grain: "Full Grain Pull-Up",
    finish: "Waxed Pull-Up Finish",
    temper: "Medium Soft",
    thickness: "1.0 - 1.2 mm",
    bestFor: ["Vintage Footwear", "Travel Accessories", "Small Leather Goods"],
    image: "/images/goat/5.jpg"
  },
  {
    name: "Goat Chicago",
    category: "Goat Leather",
    description: "Classic tan goat Chicago leather with a clean, smooth glazed finish for a premium lifestyle aesthetic.",
    grain: "Smooth Glazed Grain",
    finish: "Aniline Glaze Finish",
    temper: "Medium Soft",
    thickness: "1.0 - 1.2 mm",
    bestFor: ["Dress Shoes", "Wallets", "Premium Belts"],
    image: "/images/goat/6.jpg"
  },
  {
    name: "Goat Milled Glaze",
    category: "Goat Leather",
    description: "Vibrant red goat milled glaze leather featuring a natural pebbled grain from dry milling, polished to a gorgeous glaze shine.",
    grain: "Milled Pebble Grain",
    finish: "High-Gloss Glaze Finish",
    temper: "Soft",
    thickness: "1.0 - 1.2 mm",
    bestFor: ["Statement Handbags", "Bold Accessories", "Luxury Shoes"],
    image: "/images/goat/7.jpg"
  },
  {
    name: "Goat Nappa",
    category: "Goat Leather",
    description: "Classic brown goat nappa leather, celebrated for its buttery softness, high tensile strength, and tight natural grain pattern.",
    grain: "Fine Tight Pebble Grain",
    finish: "Semi-Aniline Finish",
    temper: "Buttery Soft",
    thickness: "1.0 - 1.2 mm",
    bestFor: ["Premium Gloves", "Lightweight Handbags", "Wallets"],
    image: "/images/goat/8.jpg"
  },
  {
    name: "Goat Shrunken",
    category: "Goat Leather",
    description: "Tan goat shrunken leather showing a highly pronounced, textured pebble grain achieved through natural shrinking process.",
    grain: "Shrunken Pebble Grain",
    finish: "Natural Shrunken Finish",
    temper: "Soft & Durable",
    thickness: "1.0 - 1.2 mm",
    bestFor: ["Structured Bags", "Unique Footwear", "Strap Accents"],
    image: "/images/goat/9.jpg"
  },

  // HARNESS LEATHER
  {
    name: "Harness Natural",
    category: "Harness Leather",
    description: "Harness Natural is a heavy, vegetable-tanned leather left undyed. It patinas rapidly, absorbing environmental oils to darken into a rich, deep caramel shade.",
    grain: "Smooth Full Grain",
    finish: "Natural Veg-Tanned",
    temper: "Very Firm",
    thickness: "3.5 - 4.5 mm",
    bestFor: ["Heavy Utility Belts", "Saddle Crafting", "Lifetime Straps"],
    image: "/images/lookbook-1.jpg"
  },
  {
    name: "Harness Oily",
    category: "Harness Leather",
    description: "Impregnated with high-grade tallow and marine waxes, this harness leather is completely weather-proof and built to withstand harsh outdoor friction.",
    grain: "Slick Waxed Grain",
    finish: "Hot-Stuffed Oils & Tallow",
    temper: "Stiff & Sturdy",
    thickness: "3.8 - 4.5 mm",
    bestFor: ["Horse Harnesses", "Heavy-Duty Gun Holsters", "Dog Leashes"],
    image: "/images/lookbook-1.jpg"
  },
  {
    name: "Harness Pull-Up",
    category: "Harness Leather",
    description: "A thick, load-bearing leather loaded with rich waxes that migrate when flexed, creating spectacular vintage pull-up highlights along stress points.",
    grain: "Full Grain Pull-Up",
    finish: "Aniline Oil Finish",
    temper: "Firm",
    thickness: "3.2 - 4.0 mm",
    bestFor: ["Premium Pet Collars", "High-End Briefcase Straps", "Heavy Cases"],
    image: "/images/lookbook-1.jpg"
  },
  {
    name: "Harness Veg-Tanned",
    category: "Harness Leather",
    description: "Traditional oak-bark vegetable tanned leather. It has an aromatic smell, incredible tensile strength, and zero synthetic polymers, remaining 100% organic.",
    grain: "Raw Veg Grain",
    finish: "Unsealed Tannin Finish",
    temper: "Extremely Firm",
    thickness: "4.0 - 5.0 mm",
    bestFor: ["Equestrian Equipment", "Armor & Tool Belts", "Bespoke Footwear Soles"],
    image: "/images/lookbook-1.jpg"
  },
  {
    name: "Harness Drum Dyed",
    category: "Harness Leather",
    description: "Dyed completely through the cross-section in rotating drums, ensuring that any scratches or scrapes show the same rich color underneath.",
    grain: "Fully Penetrated Grain",
    finish: "Drum-Dyed Matte",
    temper: "Firm",
    thickness: "3.5 - 4.2 mm",
    bestFor: ["Professional Gun Belts", "Outdoor Saddlery", "Heavy Straps"],
    image: "/images/lookbook-1.jpg"
  },
  {
    name: "Harness Waxy",
    category: "Harness Leather",
    description: "Finished with a heavy wax coating that blooms with a white haze over time. Brushing the leather melts the wax back in for a beautiful, renewed sheen.",
    grain: "Wax-Bloomed Full Grain",
    finish: "Wax Coated",
    temper: "Firm",
    thickness: "3.5 - 4.0 mm",
    bestFor: ["Classic Bridles", "Premium Portfolio Cases", "Watch Boxes"],
    image: "/images/lookbook-1.jpg"
  },
  {
    name: "Harness Bridle",
    category: "Harness Leather",
    description: "English-style bridle leather, meticulously hand-finished with tallow on both the grain and flesh sides to create a completely smooth, friction-free finish.",
    grain: "Ultra-Slick Glazed Grain",
    finish: "Tallow-Stuffed Glaze",
    temper: "Firm but Pliant",
    thickness: "3.8 - 4.5 mm",
    bestFor: ["Premium Bridles & Reins", "Luxury Dress Belts", "High-End Luggage"],
    image: "/images/lookbook-1.jpg"
  },
  {
    name: "Harness Saddle Leather",
    category: "Harness Leather",
    description: "Designed specifically to endure the intense friction of saddle seats. Highly resistant to stretching, moisture, and sweat.",
    grain: "Dense Full Grain",
    finish: "Polished Protective Oil",
    temper: "Stiff",
    thickness: "4.0 - 4.8 mm",
    bestFor: ["Saddles", "Heavy Straps", "Desktop Writing Pads"],
    image: "/images/lookbook-1.jpg"
  },
  {
    name: "Harness Finished",
    category: "Harness Leather",
    description: "Harness leather equipped with a highly polished synthetic topcoat that prevents all moisture penetration and resists color fading.",
    grain: "Lacquered Full Grain",
    finish: "Waterproof Topcoat",
    temper: "Very Firm",
    thickness: "3.5 - 4.2 mm",
    bestFor: ["Police/Duty Belts", "Heavy Industrial Straps", "Cases"],
    image: "/images/lookbook-1.jpg"
  },
  {
    name: "Harness Embossed",
    category: "Harness Leather",
    description: "Heavy harness leather embossed under heat with distinct textures (like pebble or saffiano) for a modern, scratch-resistant styling.",
    grain: "Embossed Texture",
    finish: "Heat-Set Acrylic Finish",
    temper: "Stiff",
    thickness: "3.2 - 3.8 mm",
    bestFor: ["Structured Bags", "Travel Cases", "Heavy Accent Panels"],
    image: "/images/lookbook-1.jpg"
  },
  {
    name: "Harness Antique Finish",
    category: "Harness Leather",
    description: "Hand-rubbed with dark, contrasting pigments to create a beautiful, two-tone vintage look that emphasizes the natural contours and depth of the hide.",
    grain: "Two-Tone Rubbed Grain",
    finish: "Antiqued Patina Finish",
    temper: "Firm",
    thickness: "3.5 - 4.0 mm",
    bestFor: ["Vintage Furniture Trim", "Equestrian Accents", "Bespoke Belts"],
    image: "/images/lookbook-1.jpg"
  }
];

// Helper to convert names to URL slugs (e.g. "Cow Semi-Aniline" -> "cow-semi-aniline")
export function getSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const leatherDatabase: LeatherDetails[] = rawLeathers.map((item) => ({
  ...item,
  slug: getSlug(item.name),
  image: item.image
}));

export function getLeatherBySlug(slug: string): LeatherDetails | undefined {
  return leatherDatabase.find((item) => item.slug === slug);
}
