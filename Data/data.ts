import image from "next/image";

export type Category = "All Products" | "Arabica" | "Robusta" | "Blend";

export type Product = {
  id: number;
  name: string;
  category: Exclude<Category, "All Products">;
  origin: string;
  process: string;
  weight: string;
  description: string;
  price: number;
  badge: string;
  badgeStyle: string;
  image: string;
};

export const categories: Category[] = [
  "All Products",
  "Arabica",
  "Robusta",
  "Blend",
];

export const products: Product[] = [
  {
    id: 1,
    name: "Arabica Gayo Wet-Hulled",
    category: "Arabica",
    origin: "Aceh",
    process: "Wet-Hulled",
    weight: "1 kg",
    description:
      "Rich flavor with smooth acidity, perfect for true coffee lovers.",
    price: 275000,
    badge: "Best Seller",
    badgeStyle: "bg-[#f1dfbd] text-[#63452d]",
    image: "/images/product/arabica-gayo-wet-hulled.png",
  },
  {
    id: 2,
    name: "Robusta Dampit",
    category: "Robusta",
    origin: "Malang",
    process: "Natural",
    weight: "1 kg",
    description:
      "Bold character with strong body and distinctive local character.",
    price: 175000,
    badge: " Barista Pick",
    badgeStyle: "bg-[#ead7c5] text-[#63452d]",
    image: "/images/product/robusta-dampit.png",
  },
  {
    id: 3,
    name: "Arabica Kintamani Full Wash",
    category: "Arabica",
    origin: "Bali",
    process: "Full Wash",
    weight: "1 kg",
    description:
      "Bright notes with a clean finish from the highlands of Kintamani.",
    price: 285000,
    badge: "Unique Origin",
    badgeStyle: "bg-[#e3e8d2] text-[#526044]",
    image: "/images/product/arabica-kintamani-full-wash.png",
  },
  {
    id: 4,
    name: "Classic Espresso Blend 50/50",
    category: "Blend",
    origin: "Flores × Temanggung",
    process: "50% Arabica / 50% Robusta",
    weight: "1 kg",
    description:
      "Balanced blend for a rich espresso experience with a smooth finish.",
    price: 195000,
    badge: "Premium Selection",
    badgeStyle: "bg-[#3b281e] text-[#fff4e8]",
    image: "/images/product/classic-espresso-blend.png",
  },
  {
  id: 5,
  name: "Arabica Gayo Natural",
  category: "Arabica",
  origin: "Aceh",
  process: "Natural",
  weight: "1 kg",
  description:
    "Sweet fruity notes with a rich aroma and a smooth finish.",
  price: 295000,
  badge: "Specialty Origin",
  badgeStyle: "bg-[#e3e8d2] text-[#526044]",
  image: "/images/product/arabica-gayo-natural.png",
},
{
  id: 6,
  name: "Arabica Toraja Kalosi",
  category: "Arabica",
  origin: "South Sulawesi",
  process: "Semi-Washed",
  weight: "1 kg",
  description:
    "Deep earthy character with a smooth body and warm spice notes.",
  price: 265000,
  badge: "Single Origin",
  badgeStyle: "bg-[#f1dfbd] text-[#63452d]",
  image: "/images/product/arabica-toraja-kalosi.png",
},
{
  id: 7,
  name: "Arabica Mandailing",
  category: "Arabica",
  origin: "North Sumatra",
  process: "Wet-Hulled",
  weight: "1 kg",
  description:
    "Full-bodied coffee with earthy notes and a smooth chocolate finish.",
  price: 255000,
  badge: "Rich & Smooth",
  badgeStyle: "bg-[#ead7c5] text-[#63452d]",
  image: "/images/product/arabica-mandailing.png",
},
{
  id: 8,
  name: "Arabica Java Preanger",
  category: "Arabica",
  origin: "West Java",
  process: "Full Wash",
  weight: "1 kg",
  description:
    "A balanced cup with gentle acidity and sweet caramel notes.",
  price: 265000,
  badge: "Local Favorite",
  badgeStyle: "bg-[#e3e8d2] text-[#526044]",
  image: "/images/product/arabica-java-preanger.png",
},
{
  id: 9,
  name: "Arabica Flores Bajawa",
  category: "Arabica",
  origin: "Flores, East Nusa Tenggara",
  process: "Full Wash",
  weight: "1 kg",
  description:
    "Sweet chocolate notes with a gentle fruity aroma and clean finish.",
  price: 275000,
  badge: "Premium Origin",
  badgeStyle: "bg-[#f1dfbd] text-[#63452d]",
  image: "/images/product/arabica-flores-bajawa.png",
},
{
  id: 10,
  name: "Robusta Lampung",
  category: "Robusta",
  origin: "Lampung",
  process: "Natural",
  weight: "1 kg",
  description:
    "Strong body with bold earthy notes and a rich coffee aroma.",
  price: 155000,
  badge: "Daily Brew",
  badgeStyle: "bg-[#ead7c5] text-[#63452d]",
  image: "/images/product/robusta-lampung.png",
},
{
  id: 11,
  name: "Fine Robusta Temanggung",
  category: "Robusta",
  origin: "Central Java",
  process: "Natural",
  weight: "1 kg",
  description:
    "Distinctive robusta character with a strong body and chocolate notes.",
  price: 185000,
  badge: "Fine Selection",
  badgeStyle: "bg-[#f1dfbd] text-[#63452d]",
  image: "/images/product/fine-robusta-temanggung.png",
},
{
  id: 12,
  name: "Robusta Flores",
  category: "Robusta",
  origin: "Flores, East Nusa Tenggara",
  process: "Natural",
  weight: "1 kg",
  description:
    "Bold and smooth with earthy flavors and a pleasant roasted aroma.",
  price: 165000,
  badge: "Local Selection",
  badgeStyle: "bg-[#e3e8d2] text-[#526044]",
  image: "/images/product/robusta-flores.png",
},
{
  id: 13,
  name: "80/20 Milk Blend",
  category: "Blend",
  origin: "Indonesia",
  process: "80% Arabica / 20% Robusta",
  weight: "1 kg",
  description:
    "A smooth and balanced blend made for delicious milk-based coffee.",
  price: 225000,
  badge: "Milk Coffee Choice",
  badgeStyle: "bg-[#ead7c5] text-[#63452d]",
  image: "/images/product/80-20-milk-blend.png",
},
{
  id: 14,
  name: "Premium Espresso Blend 70/30",
  category: "Blend",
  origin: "Indonesia",
  process: "70% Arabica / 30% Robusta",
  weight: "1 kg",
  description:
    "A rich espresso blend with balanced sweetness and a full body.",
  price: 235000,
  badge: "Espresso Choice",
  badgeStyle: "bg-[#3b281e] text-[#fff4e8]",
  image: "/images/product/premium-espresso-blend.png",
},
{
  id: 15,
  name: "100% Arabica Blend",
  category: "Blend",
  origin: "Indonesian Origins",
  process: "100% Arabica",
  weight: "1 kg",
  description:
    "A carefully selected Arabica blend with a balanced and aromatic profile.",
  price: 275000,
  badge: "Premium Selection",
  badgeStyle: "bg-[#f1dfbd] text-[#63452d]",
  image: "/images/product/100-arabica-blend.png",
},
];
