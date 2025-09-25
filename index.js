const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware สำหรับแปลง JSON body
app.use(express.json());

// เรียกใช้งาน Routes
const bookRoutes = require('./routes/bookRoutes');
app.use('/books', bookRoutes);

// Endpoint พื้นฐาน
app.get('/', (req, res) => {
  res.send('Welcome to Book CRUD API');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});