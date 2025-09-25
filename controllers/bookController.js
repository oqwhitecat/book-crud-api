// จำลองฐานข้อมูล
let books = [
  { id: 1, title: 'Book 1', author: 'Author 1' },
  { id: 2, title: 'Book 2', author: 'Author 2' }
];
let currentId = 2;

// Read: ดึงข้อมูลหนังสือทั้งหมด
exports.getAllBooks = (req, res) => {
  res.status(200).json(books);
};

// Read: ดึงข้อมูลหนังสือรายเล่ม
exports.getBookById = (req, res) => {
  const book = books.find(b => b.id === parseInt(req.params.id));
  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }
  res.status(200).json(book);
};

// Create: สร้างหนังสือใหม่
exports.createBook = (req, res) => {
  const { title, author } = req.body;
  if (!title || !author) {
    return res.status(400).json({ message: 'Title and author are required' });
  }
  currentId += 1;
  const newBook = {
    id: currentId,
    title,
    author
  };
  books.push(newBook);
  res.status(201).json(newBook);
};

// Update: ปรับปรุงข้อมูลหนังสือ
exports.updateBook = (req, res) => {
  const book = books.find(b => b.id === parseInt(req.params.id));
  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }
  const { title, author } = req.body;
  book.title = title || book.title;
  book.author = author || book.author;
  res.status(200).json(book);
};

// Delete: ลบข้อมูลหนังสือ
exports.deleteBook = (req, res) => {
  const bookIndex = books.findIndex(b => b.id === parseInt(req.params.id));
  if (bookIndex === -1) {
    return res.status(404).json({ message: 'Book not found' });
  }
  books.splice(bookIndex, 1);
  res.status(204).send(); // 204 No Content
};