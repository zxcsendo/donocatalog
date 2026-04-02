const express = require('express');
const axios   = require('axios');
const app     = express();

app.use(express.static(__dirname));

app.get('/roblox/*', async (req, res) => {
  const qs     = req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
  const target = 'https://' + req.path.replace('/roblox/', '') + qs;
  try {
    const r = await axios.get(target, {
      headers: { 'Accept': 'application/json', 'User-Agent': 'Mozilla/5.0' }
    });
    res.json(r.data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.listen(3005, () => console.log('✅ DonoCatalog running at http://localhost:3005'));