const express = require('express');
const app = express();
app.use(express.json());

const CDSC = 'https://iporesult.cdsc.com.np';

const HEADERS = {
  'Content-Type': 'application/json',
  'Accept': 'application/json, text/plain, */*',
  'Origin': 'https://iporesult.cdsc.com.np',
  'Referer': 'https://iporesult.cdsc.com.np/',
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
};

// GET /companies - returns list of companies with published results
app.get('/companies', async (req, res) => {
  try {
    const r = await fetch(`${CDSC}/result/companyShares/fileUploaded`, {
      method: 'GET', headers: HEADERS,
    });
    const text = await r.text();
    const data = JSON.parse(text);
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// POST /check - body: { boid, companyShareId }
app.post('/check', async (req, res) => {
  const { boid, companyShareId } = req.body;
  if (!boid || !companyShareId) return res.status(400).json({ error: 'Missing boid or companyShareId' });
  try {
    const r = await fetch(`${CDSC}/result/companyShares/fileUploaded`, {
      method: 'POST', headers: HEADERS,
      body: JSON.stringify({ boid, companyShareId }),
    });
    const text = await r.text();
    const data = JSON.parse(text);
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/', (_, res) => res.send('Nepal IPO Proxy OK'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Proxy running on ${PORT}`));
