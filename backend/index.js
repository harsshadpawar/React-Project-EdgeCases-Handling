import express from "express";

const app = express();

const port = process.env.PORT || 3000;

app.get("/api/products", (req, res) => {
  const products = [
    {
      id: 1,
      name: "Walnut Dining Table",
      price: 899.99,
      image: "https://example.com/images/walnut-dining-table.jpg",
    },
    {
      id: 2,
      name: "Oak Bookshelf",
      price: 349.5,
      image: "https://example.com/images/oak-bookshelf.jpg",
    },
    {
      id: 3,
      name: "Cherry Wood Coffee Table",
      price: 279.99,
      image: "https://example.com/images/cherry-coffee-table.jpg",
    },
    {
      id: 4,
      name: "Maple Cutting Board",
      price: 45.75,
      image: "https://example.com/images/maple-cutting-board.jpg",
    },
    {
      id: 5,
      name: "Pine Bedframe",
      price: 599.0,
      image: "https://example.com/images/pine-bedframe.jpg",
    },
    {
      id: 6,
      name: "Teak Outdoor Chair",
      price: 225.5,
      image: "https://example.com/images/teak-outdoor-chair.jpg",
    },
    {
      id: 7,
      name: "Cedar Chest",
      price: 329.99,
      image: "https://example.com/images/cedar-chest.jpg",
    },
    {
      id: 8,
      name: "Bamboo Kitchen Utensil Set",
      price: 32.99,
      image: "https://example.com/images/bamboo-utensil-set.jpg",
    },
    {
      id: 9,
      name: "Mahogany Desk",
      price: 749.0,
      image: "https://example.com/images/mahogany-desk.jpg",
    },
    {
      id: 10,
      name: "Acacia Wood Serving Bowl",
      price: 59.95,
      image: "https://example.com/images/acacia-serving-bowl.jpg",
    },
  ];

  //http://localhost:3000/api/products?search=wooden

  if (req.query.search) {
    const filterproducts = products.filter((products) =>
      products.name.includes(req.query.search)
    );
    res.send(filterproducts);
    return;
  }

  setTimeout(() => {
    res.send(products);
  }, 3000);
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

export default app;
