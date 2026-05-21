import { Restaurant } from "../types/navigation";

export const restaurants: Restaurant[] = [
  {
    id: "123",
    name: "Basil & Spice",
    cuisine: "Italian, Mediterranean",
    rating: 4.8,
    deliveryTime: "25-30 min",
    priceRange: "$$",
    image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=900&q=80",
    tags: ["Pasta", "Salads", "Wine"],
    menu: [
      {
        id: "m1",
        name: "Truffle Mushroom Pizza",
        description: "Hand-stretched with ricotta and parmesan.",
        price: 16,
        image: "https://images.unsplash.com/photo-1548365328-5b7fbf0e23c0?auto=format&fit=crop&w=900&q=80"
      },
      {
        id: "m2",
        name: "Lemon Herb Chicken",
        description: "Roasted chicken with citrus garlic glaze.",
        price: 18,
        image: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=900&q=80"
      },
      {
        id: "m3",
        name: "Garden Arugula Salad",
        description: "Fresh greens, tomato, citrus dressing.",
        price: 12,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80"
      }
    ]
  },
  {
    id: "234",
    name: "Taco Moto",
    cuisine: "Mexican",
    rating: 4.6,
    deliveryTime: "18-22 min",
    priceRange: "$$",
    image: "https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=900&q=80",
    tags: ["Tacos", "Burritos", "Fresh"],
    menu: [
      {
        id: "m4",
        name: "Carne Asada Taco",
        description: "Grilled steak, pico, cilantro, lime.",
        price: 14,
        image: "https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?auto=format&fit=crop&w=900&q=80"
      },
      {
        id: "m5",
        name: "Chipotle Chicken Bowl",
        description: "Rice, beans, corn salsa, crema.",
        price: 15,
        image: "https://images.unsplash.com/photo-1523986371872-9d3ba2e2f0e2?auto=format&fit=crop&w=900&q=80"
      },
      {
        id: "m6",
        name: "Street Corn Salad",
        description: "Roasted corn, cotija, lime dressing.",
        price: 11,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80"
      }
    ]
  },
  {
    id: "345",
    name: "Sushi Corner",
    cuisine: "Japanese",
    rating: 4.9,
    deliveryTime: "30-35 min",
    priceRange: "$$$",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
    tags: ["Sushi", "Ramen", "Seafood"],
    menu: [
      {
        id: "m7",
        name: "Salmon Nigiri",
        description: "Fresh salmon over seasoned rice.",
        price: 18,
        image: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=900&q=80"
      },
      {
        id: "m8",
        name: "Spicy Tuna Roll",
        description: "Crispy roll with house-made sauce.",
        price: 16,
        image: "https://images.unsplash.com/photo-1523986371872-9d3ba2e2f0e2?auto=format&fit=crop&w=900&q=80"
      },
      {
        id: "m9",
        name: "Miso Ramen",
        description: "Rich broth, noodles, scallions, egg.",
        price: 17,
        image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=80"
      }
    ]
  }
];
