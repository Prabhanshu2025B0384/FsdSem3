const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const books = [
  {
    id: 1,
    title: 'The Pragmatic Programmer',
    author: 'David Thomas & Andrew Hunt',
    category: 'Software Engineering',
    year: 2019,
    isbn: '978-0135957059',
    status: 'Available'
  },
  {
    id: 2,
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    category: 'Databases',
    year: 2017,
    isbn: '978-1449373320',
    status: 'Issued'
  },
  {
    id: 3,
    title: 'Eloquent JavaScript',
    author: 'Marijn Haverbeke',
    category: 'JavaScript',
    year: 2018,
    isbn: '978-1593279509',
    status: 'Available'
  },
  {
    id: 4,
    title: 'Deep Work',
    author: 'Cal Newport',
    category: 'Productivity',
    year: 2016,
    isbn: '978-1455586691',
    status: 'Available'
  }
];

let nextBookId = books.length + 1;

app.get('/books', (req, res) => {
  res.status(200).json(books);
});

app.post('/books', (req, res) => {
  const { title, author, category, year, isbn, status } = req.body;

  if (!title || !author) {
    return res.status(400).json({ error: 'Book title and author are required.' });
  }

  const newBook = {
    id: nextBookId++,
    title: String(title).trim(),
    author: String(author).trim(),
    category: category ? String(category).trim() : 'General',
    year: year ? Number(year) : new Date().getFullYear(),
    isbn: isbn ? String(isbn).trim() : 'N/A',
    status: status === 'Issued' ? 'Issued' : 'Available'
  };

  books.push(newBook);
  res.status(201).json(newBook);
});

app.put('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((book) => book.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `Book with ID ${id} not found.` });
  }

  const { title, author, category, year, isbn, status } = req.body;
  const current = books[index];

  const updatedBook = {
    ...current,
    title: title !== undefined ? String(title).trim() : current.title,
    author: author !== undefined ? String(author).trim() : current.author,
    category: category !== undefined ? String(category).trim() : current.category,
    year: year !== undefined ? Number(year) : current.year,
    isbn: isbn !== undefined ? String(isbn).trim() : current.isbn,
    status: status !== undefined ? (status === 'Issued' ? 'Issued' : 'Available') : current.status
  };

  books[index] = updatedBook;
  res.status(200).json(updatedBook);
});

app.delete('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((book) => book.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `Book with ID ${id} not found.` });
  }

  const [removed] = books.splice(index, 1);
  res.status(200).json({ message: 'Book deleted.', book: removed });
});

app.listen(PORT, () => {
  console.log(`Library Management System running at http://localhost:${PORT}`);
});
