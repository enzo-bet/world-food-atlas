// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  dish: { n: "Dishes", count: 552, min: 12, person: 0, f: ["Ingredients", "Cuisine", "Course"] },
  soup: { n: "Soups, salads and sandwiches", count: 518, min: 8, person: 0, f: ["Ingredients", "Cuisine", "Course"] },
  noodle: { n: "Pasta, noodles, rice and dumplings", count: 385, min: 8, person: 0, f: ["Ingredients", "Cuisine", "Course"] },
  cuisine: { n: "Cuisines of the world", count: 120, min: 8, person: 0, f: ["Part of"] },
  bread: { n: "Breads, pastries and pies", count: 743, min: 8, person: 0, f: ["Ingredients", "Cuisine", "Course"] },
  dessert: { n: "Desserts, cakes and sweets", count: 1018, min: 8, person: 0, f: ["Ingredients", "Cuisine", "Course"] },
  cheese: { n: "Cheese and dairy", count: 455, min: 8, person: 0, f: ["Made from", "Region"] },
  meat: { n: "Sausages and cured meats", count: 120, min: 6, person: 0, f: ["Ingredients", "Cuisine", "Course"] },
  sauce: { n: "Sauces, condiments and fermented foods", count: 617, min: 8, person: 0, f: ["Ingredients", "Cuisine", "Course"] },
  snack: { n: "Snacks and street food", count: 364, min: 8, person: 0, f: ["Ingredients", "Cuisine", "Course"] },
  drink: { n: "Coffee, tea and soft drinks", count: 279, min: 8, person: 0, f: ["Ingredients", "Made by"] },
  alcohol: { n: "Wine, beer, spirits and cocktails", count: 601, min: 8, person: 0, f: ["Ingredients", "Region"] },
  restaurant: { n: "Restaurants and food chains", count: 315, min: 6, person: 0, f: ["Founded by", "Headquarters", "Cuisine"] },
  chef: { n: "Chefs and cooks", count: 133, min: 12, person: 1, f: ["Known for", "Awards"] }
};
