const express = require('express');
const path = require('path');
const bookRoutes = require('./routes/bookRoutes');

const app = express();
const PORT = 3000;

// Middleware ที่จำเป็น เพื่อให้ Express อ่านข้อมูล JSON และ Form ได้
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Middleware สำหรับให้บริการไฟล์ static (เช่น index.html) จากโฟลเดอร์ public
// *** นี่คือส่วนสำคัญที่ทำให้หน้าเว็บแสดงผล ***
app.use(express.static(path.join(__dirname, 'public')));

// กำหนดให้ API ทั้งหมดขึ้นต้นด้วย /api/books
app.use('/api/books', bookRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});