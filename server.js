const express = require('express');
const path = require('path');
const app = express();

// Serve static files from the current directory
app.use(express.static(path.join(__dirname)));

// Serve index.html for root path
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Serve individual slides
app.get('/:slide', (req, res) => {
  const slide = req.params.slide;
  res.sendFile(path.join(__dirname, `${slide}.html`), (err) => {
    if (err) {
      res.status(404).sendFile(path.join(__dirname, 'index.html'));
    }
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`OpenClaw Workshop Presentation running on port ${PORT}`);
});
