const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const products = [
  { id: 1, name: 'Mechanical Keyboard', category: 'Electronics', price: 4200, quantity: 14 },
  { id: 2, name: 'Wireless Mouse', category: 'Electronics', price: 1500, quantity: 30 },
  { id: 3, name: 'Canvas Backpack', category: 'Accessories', price: 2100, quantity: 18 },
  { id: 4, name: 'Study Desk Lamp', category: 'Furniture', price: 1850, quantity: 12 },
  { id: 5, name: 'Water Bottle', category: 'Accessories', price: 650, quantity: 40 }
];

let nextProductId = products.length + 1;

function parseId(rawId) {
  const id = Number(rawId);
  return Number.isInteger(id) && id > 0 ? id : null;
}

app.get('/', (req, res) => {
  res.json({
    message: 'Product Management REST API',
    endpoints: [
      'GET /products',
      'GET /products/category/:category',
      'GET /products/:id',
      'POST /products',
      'PUT /products/:id',
      'DELETE /products/:id'
    ]
  });
});

app.get('/products', (req, res) => {
  res.status(200).json({ count: products.length, products });
});

app.get('/products/category/:category', (req, res) => {
  const category = req.params.category.trim();
  const matches = products.filter(
    (item) => item.category.toLowerCase() === category.toLowerCase()
  );

  if (matches.length === 0) {
    return res.status(404).json({
      error: `No products found in category "${category}".`
    });
  }

  res.status(200).json({ category, count: matches.length, products: matches });
});

app.get('/products/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({
      error: `Invalid product ID "${req.params.id}". Expected a positive integer.`
    });
  }

  const product = products.find((item) => item.id === id);
  if (!product) {
    return res.status(404).json({ error: `Product with ID ${id} not found.` });
  }

  res.status(200).json(product);
});

app.post('/products', (req, res) => {
  const { name, category, price, quantity } = req.body;

  if (!name || !category || price === undefined || quantity === undefined) {
    return res.status(400).json({
      error: 'Fields name, category, price, and quantity are all required.'
    });
  }

  if (typeof price !== 'number' || Number.isNaN(price) || price < 0) {
    return res.status(400).json({ error: 'Price must be a non-negative number.' });
  }

  if (typeof quantity !== 'number' || Number.isNaN(quantity) || quantity < 0) {
    return res.status(400).json({ error: 'Quantity must be a non-negative number.' });
  }

  const newProduct = {
    id: nextProductId++,
    name: String(name).trim(),
    category: String(category).trim(),
    price,
    quantity
  };

  products.push(newProduct);
  res.status(201).json({ message: 'Product added.', product: newProduct });
});

app.put('/products/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({
      error: `Invalid product ID "${req.params.id}". Expected a positive integer.`
    });
  }

  const index = products.findIndex((item) => item.id === id);
  if (index === -1) {
    return res.status(404).json({ error: `Product with ID ${id} not found.` });
  }

  const { name, category, price, quantity } = req.body;

  if (price !== undefined && (typeof price !== 'number' || Number.isNaN(price) || price < 0)) {
    return res.status(400).json({ error: 'Price must be a non-negative number.' });
  }

  if (quantity !== undefined && (typeof quantity !== 'number' || Number.isNaN(quantity) || quantity < 0)) {
    return res.status(400).json({ error: 'Quantity must be a non-negative number.' });
  }

  const current = products[index];
  const updated = {
    ...current,
    name: name !== undefined ? String(name).trim() : current.name,
    category: category !== undefined ? String(category).trim() : current.category,
    price: price !== undefined ? price : current.price,
    quantity: quantity !== undefined ? quantity : current.quantity
  };

  products[index] = updated;
  res.status(200).json({ message: 'Product updated.', product: updated });
});

app.delete('/products/:id', (req, res) => {
  const id = parseId(req.params.id);
  if (!id) {
    return res.status(400).json({
      error: `Invalid product ID "${req.params.id}". Expected a positive integer.`
    });
  }

  const index = products.findIndex((item) => item.id === id);
  if (index === -1) {
    return res.status(404).json({ error: `Product with ID ${id} not found.` });
  }

  const [deleted] = products.splice(index, 1);
  res.status(200).json({ message: 'Product deleted.', product: deleted });
});

app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} not found.` });
});

app.listen(PORT, () => {
  console.log(`Product Management API running at http://localhost:${PORT}`);
});
