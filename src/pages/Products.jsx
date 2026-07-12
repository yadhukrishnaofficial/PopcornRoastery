import ProductHero from "../components/product/ProductHero";
import ProductSectionGrid from "../components/product/ProductSectionGrid";

// Data Arrays matching content configurations
const popcorns = [
  {
    name: "Caramel Popcorn",
    description: "Rich caramel. Unforgettable crunch.",
    image: "/caramel-popcorn.png",
  },
  {
    name: "Cheese Popcorn",
    description: "Bold, cheesy, addictive.",
    image: "/cheese-popcorn.png",
  },
  {
    name: "Butter Salt Popcorn",
    description: "Classic. Buttery. Timeless.",
    image: "/butter-popcorn.png",
  },
  {
    name: "Sweet Corn",
    description: "Lightly sweet. Forever loved.",
    image: "/sweet-popcorn.png",
  },
];

const iceCreams = [
  {
    name: "Soft Ice Cream",
    description: "Creamy soft serve, perfected.",
    image: "/icecream-soft.png",
  },
  {
    name: "Ice Cream Sundae",
    description: "Layered indulgence.",
    image: "/icecream-sundae.png",
  },
  {
    name: "Soft Ice Cream Sundae",
    description: "Soft serve meets caramel popcorn.",
    image: "/icecream-mix.png",
  },
];

const cottonCandies = [
  {
    name: "Cotton Candy",
    description: "Fluffy, sweet, nostalgic.",
    image: "/cotton-candy.png",
  },
];

// Added New Requested Category
const slushes = [
  {
    name: "Blue Raspberry Slush",
    description: "Electric, ice-cold refreshing berry burst.",
    image: "/images/slush-blue.jpg",
  },
  {
    name: "Classic Strawberry Slush",
    description: "Sweet, frozen crimson refreshment.",
    image: "/images/slush-strawberry.jpg",
  },
];

export default function Products() {
  return (
    <div className="bg-[#FCF9F3] min-h-screen">
      {/* 1. Header Hero */}
      <ProductHero />

      {/* 2. Popcorn Category */}
      <ProductSectionGrid
        title="Popcorn"
        subtitle="Hand-glazed, kettle popped, irresistibly crisp."
        countText="04 items"
        tagLabel="Popcorn"
        items={popcorns}
      />

      {/* 3. Ice Cream Category */}
      <ProductSectionGrid
        title="Ice Cream"
        subtitle="Silky soft serve and decadent layered sundaes."
        countText="03 items"
        tagLabel="Ice Cream"
        items={iceCreams}
      />

      {/* 4. Cotton Candy Category */}
      <ProductSectionGrid
        title="Cotton Candy"
        subtitle="Pastel clouds of fluffy nostalgia."
        countText="01 item"
        tagLabel="Cotton Candy"
        items={cottonCandies}
      />

      {/* 5. New Slush Category */}
      <ProductSectionGrid
        title="Slush"
        subtitle="Ice-cold, refreshing fruit flavor dynamic slushies."
        countText="02 items"
        tagLabel="Slush"
        items={slushes}
      />
    </div>
  );
}
