const API_URL = '/books';

const bookForm = document.getElementById('bookForm');
const bookIdInput = document.getElementById('bookId');
const titleInput = document.getElementById('title');
const authorInput = document.getElementById('author');
const categoryInput = document.getElementById('category');
const yearInput = document.getElementById('year');
const isbnInput = document.getElementById('isbn');
const statusInput = document.getElementById('status');
const formTitle = document.getElementById('formTitle');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');
const searchInput = document.getElementById('searchInput');
const statusFilter = document.getElementById('statusFilter');
const tableBody = document.getElementById('booksTableBody');
const totalCount = document.getElementById('totalCount');
const availableCount = document.getElementById('availableCount');
const issuedCount = document.getElementById('issuedCount');
const toast = document.getElementById('toast');

let booksList = [];
let toastTimer = null;

function notify(message, type = 'success') {
  toast.textContent = message;
  toast.className = `toast ${type}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 3000);
}

function escapeHtml(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function updateStats(list) {
  totalCount.textContent = list.length;
  availableCount.textContent = list.filter((b) => b.status === 'Available').length;
  issuedCount.textContent = list.filter((b) => b.status === 'Issued').length;
}

function renderTable(list) {
  if (list.length === 0) {
    tableBody.innerHTML = '<tr><td colspan="8" class="empty">No matching books found.</td></tr>';
    return;
  }

  tableBody.innerHTML = list
    .map((book) => {
      const badgeClass = book.status === 'Available' ? 'available' : 'issued';
      return `
        <tr>
          <td>#${escapeHtml(book.id)}</td>
          <td><strong>${escapeHtml(book.title)}</strong></td>
          <td>${escapeHtml(book.author)}</td>
          <td>${escapeHtml(book.category)}</td>
          <td>${escapeHtml(book.year)}</td>
          <td>${escapeHtml(book.isbn)}</td>
          <td><span class="badge ${badgeClass}">${escapeHtml(book.status)}</span></td>
          <td>
            <div class="row-actions">
              <button class="btn sm edit" onclick="editBook(${book.id})">Edit</button>
              <button class="btn sm delete" onclick="deleteBook(${book.id})">Delete</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join('');
}

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  const status = statusFilter.value;

  const filtered = booksList.filter((book) => {
    const matchesStatus = status === 'All' || book.status === status;
    const matchesQuery =
      !query ||
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query) ||
      book.category.toLowerCase().includes(query);
    return matchesStatus && matchesQuery;
  });

  renderTable(filtered);
}

async function loadBooks() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error('Could not load books.');
    booksList = await res.json();
    updateStats(booksList);
    applyFilters();
  } catch (error) {
    notify(error.message, 'error');
    tableBody.innerHTML = '<tr><td colspan="8" class="empty">Unable to load books.</td></tr>';
  }
}

function resetForm() {
  bookForm.reset();
  bookIdInput.value = '';
  formTitle.textContent = 'Add Book';
  submitBtn.textContent = 'Save Book';
  cancelBtn.classList.add('hidden');
}

function editBook(id) {
  const book = booksList.find((item) => item.id === id);
  if (!book) return;

  bookIdInput.value = book.id;
  titleInput.value = book.title;
  authorInput.value = book.author;
  categoryInput.value = book.category;
  yearInput.value = book.year;
  isbnInput.value = book.isbn === 'N/A' ? '' : book.isbn;
  statusInput.value = book.status;

  formTitle.textContent = `Edit Book #${book.id}`;
  submitBtn.textContent = 'Update Book';
  cancelBtn.classList.remove('hidden');
  titleInput.focus();
}

bookForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const payload = {
    title: titleInput.value.trim(),
    author: authorInput.value.trim(),
    category: categoryInput.value.trim() || 'General',
    year: yearInput.value ? Number(yearInput.value) : new Date().getFullYear(),
    isbn: isbnInput.value.trim() || 'N/A',
    status: statusInput.value
  };

  const editingId = bookIdInput.value;

  try {
    const res = await fetch(editingId ? `${API_URL}/${editingId}` : API_URL, {
      method: editingId ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Request failed.');

    notify(editingId ? 'Book updated.' : 'Book added.');
    resetForm();
    await loadBooks();
  } catch (error) {
    notify(error.message, 'error');
  }
});

async function deleteBook(id) {
  if (!confirm(`Delete book #${id}?`)) return;

  try {
    const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Could not delete book.');

    notify('Book deleted.');
    if (Number(bookIdInput.value) === id) resetForm();
    await loadBooks();
  } catch (error) {
    notify(error.message, 'error');
  }
}

cancelBtn.addEventListener('click', resetForm);
searchInput.addEventListener('input', applyFilters);
statusFilter.addEventListener('change', applyFilters);

loadBooks();
