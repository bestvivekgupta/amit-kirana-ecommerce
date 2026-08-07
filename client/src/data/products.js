import Bread from "../assets/b.avif";
import Masala from "../assets/b.avif";

const products = [
  {
    id: 1,
    name: "Sandwich Bread",
    brand: "Britannia",
    weight: "400 g",
    price: 45,
    mrp: 55,
    discount: 18,
    rating: 4.5,
    reviews: 2356,
    stock: true,
    category: "Bread",
    image: Bread,
    images: [Bread],
    description:
      "Fresh and soft sandwich bread made with premium quality ingredients.",
  },

  {
    id: 2,
    name: "Kitchen King Masala",
    brand: "Everest",
    weight: "100 g",
    price: 65,
    mrp: 80,
    discount: 19,
    rating: 4.6,
    reviews: 1800,
    stock: true,
    category: "Masala",
    image: Masala,
    images: [Masala],
    description:
      "Premium quality kitchen king masala for everyday cooking.",
  },
];

export default products;