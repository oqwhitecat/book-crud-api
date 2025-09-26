const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');

// กำหนดเส้นทางต่างๆ ให้เรียกใช้ฟังก์ชันที่ถูกต้องจาก Controller
router.get('/', bookController.getAllBooks);
router.post('/', bookController.createBook);
router.put('/:id', bookController.updateBook);
router.delete('/:id', bookController.deleteBook);

module.exports = router;