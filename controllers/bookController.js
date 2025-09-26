// ใช้สำหรับจำลองฐานข้อมูลชั่วคราว
let books = [
    { id: 1, title: 'Book 1', author: 'Author 1' },
    { id: 2, title: 'Book 2', author: 'Author 2' }
];
let nextId = 3;

// GET /api/books - ดึงข้อมูลหนังสือทั้งหมด
exports.getAllBooks = (req, res) => {
    res.json(books);
};

// POST /api/books - สร้างหนังสือใหม่
exports.createBook = (req, res) => {
    const { title, author } = req.body;
    if (!title || !author) {
        return res.status(400).json({ message: 'Title and author are required' });
    }
    const newBook = { id: nextId++, title, author };
    books.push(newBook);
    res.status(201).json(newBook);
};

// PUT /api/books/:id - อัปเดตข้อมูลหนังสือ
exports.updateBook = (req, res) => {
    const id = parseInt(req.params.id);
    const { title, author } = req.body;
    const bookIndex = books.findIndex(b => b.id === id);

    if (bookIndex === -1) {
        return res.status(404).json({ message: 'Book not found' });
    }
    if (!title || !author) {
        return res.status(400).json({ message: 'Title and author are required' });
    }

    books[bookIndex] = { id, title, author };
    res.json(books[bookIndex]);
};

// DELETE /api/books/:id - ลบหนังสือ
exports.deleteBook = (req, res) => {
    const id = parseInt(req.params.id);
    const initialLength = books.length;
    books = books.filter(b => b.id !== id);

    if (books.length === initialLength) {
        return res.status(404).json({ message: 'Book not found' });
    }
    
    res.status(204).send(); // 204 No Content คือสำเร็จแต่ไม่มีข้อมูลส่งกลับ
};