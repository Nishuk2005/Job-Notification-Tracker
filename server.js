const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.static('design-system'));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'design-system', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`KodNest Premium Build System running at http://localhost:${PORT}`);
});
