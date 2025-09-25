const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');

// GET /books -> ดึงหนังสือทั้งหมด
router.get('/', bookController.getAllBooks);

// GET /books/:id -> ดึงหนังสือรายเล่ม
router.get('/:id', bookController.getBookById);

// POST /books -> สร้างหนังสือใหม่
router.post('/', bookController.createBook);

// PUT /books/:id -> อัปเดตหนังสือ
router.put('/:id', bookController.updateBook);

// DELETE /books/:id -> ลบหนังสือ
router.delete('/:id', bookController.deleteBook);

module.exports = router;