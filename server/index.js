const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(cors({ origin: true, credentials: true }));

app.get('/', (req, res) => {
  res.send('Hello from Express server!');
});

// Sets an HTTP-only cookie for .stanislawmedvedev.ru and its subdomains
// Example: GET /set-cookie?name=session&value=token123
app.get('/set-cookie', (req, res) => {
  const name = req.query.name || 'session';
  const value = req.query.value || 'example-token';
  const maxAge = Number(req.query.maxAge) || 7 * 24 * 60 * 60 * 1000; // 7 days

  res.cookie(name, value, {
    httpOnly: true,
    domain: '.stanislawmedvedev.ru',
    secure: true,
    sameSite: 'None',
    maxAge
  });

  res.json({ success: true, name, domain: '.stanislawmedvedev.ru' });
});

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
